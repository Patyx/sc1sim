"""LoRa packet physics: framing constants, airtime, packet error rate (phase 11).

Framing is NOT a setting (owner's decision, phase 11): the downlink is assumed
to be already optimised for payload, so these are named constants, not
parameters. Change them here if the real firmware differs.
"""
from __future__ import annotations

import math

# ---- framing (fixed; see module docstring) ---------------------------------
LORA_MAX_PAYLOAD_BYTES = 255   # largest LoRa PHY payload (SX126x register limit)
LORA_EXPLICIT_HEADER = True    # explicit PHY header (length, CR, CRC flag in the packet)
LORA_CRC_ON = True             # 16-bit payload CRC appended
LORA_PREAMBLE_SYMBOLS = 8      # shortest sensible preamble: the LoRaWAN default, reliably detected at SF7..SF12
FRAGMENT_ADDR_BYTES = 4        # item id (2 B) + fragment index (2 B) in each packet, so the ground can
                               # report missing fragments for the simple retransmit
DATA_BYTES_PER_PACKET = LORA_MAX_PAYLOAD_BYTES - FRAGMENT_ADDR_BYTES   # 251 B of item data per packet
LDRO_SYMBOL_TIME = 16e-3       # s: Semtech rule, low-data-rate optimisation when a symbol is longer
PREAMBLE_SYNC_SYMBOLS = 4.25   # sync word + start-of-frame added to the programmed preamble (Semtech AN1200.13)


def symbol_time(sf: int, bw: float) -> float:
    """LoRa symbol duration 2^SF / BW (s)."""
    return (1 << sf) / bw


def ldro_needed(sf: int, bw: float) -> bool:
    return symbol_time(sf, bw) > LDRO_SYMBOL_TIME


def airtime(sf: int, bw: float, cr: int, payload_bytes: int, *,
            preamble: int = LORA_PREAMBLE_SYMBOLS, explicit_header: bool = LORA_EXPLICIT_HEADER,
            crc: bool = LORA_CRC_ON, ldro: bool = False) -> float:
    """Time on air of one LoRa packet (s), Semtech SX126x datasheet / AN1200.13:

        T = (n_preamble + 4.25) Ts + n_payload Ts
        n_payload = 8 + max(ceil((8 PL - 4 SF + 28 + 16 CRC - 20 IH) / (4 (SF - 2 DE))) (CR + 4), 0)

    ``cr`` = 1..4 for 4/5..4/8; IH = 1 for implicit header; DE = 1 with low-data-rate
    optimisation."""
    ts = symbol_time(sf, bw)
    ih = 0 if explicit_header else 1
    de = 1 if ldro else 0
    num = 8 * payload_bytes - 4 * sf + 28 + 16 * (1 if crc else 0) - 20 * ih
    n_pay = 8 + max(math.ceil(num / (4.0 * (sf - 2 * de))) * (cr + 4), 0)
    return (preamble + PREAMBLE_SYNC_SYMBOLS) * ts + n_pay * ts


def packet_airtime(sf: int, bw: float, cr: int, data_bytes: int, ldro_auto: bool = True) -> float:
    """Airtime of a downlink packet carrying ``data_bytes`` of item data (plus the
    fragment address), with the fixed framing above."""
    return airtime(sf, bw, cr, data_bytes + FRAGMENT_ADDR_BYTES, ldro=ldro_auto and ldro_needed(sf, bw))


def per_from_margin(margin_db: float, width_db: float) -> float:
    """Packet error rate vs SNR margin: a steep logistic centred on 0 dB margin.
    ``width_db`` = margin range over which the PER falls from 90 % to 10 %."""
    k = 2.0 * math.log(9.0) / max(width_db, 1e-6)
    x = k * margin_db
    if x > 50.0:
        return 0.0
    if x < -50.0:
        return 1.0
    return 1.0 / (1.0 + math.exp(x))
