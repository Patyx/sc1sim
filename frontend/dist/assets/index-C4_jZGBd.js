(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=n(s);fetch(s.href,r)}})();var Av={exports:{}},Su={},Rv={exports:{}},qe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var el=Symbol.for("react.element"),lS=Symbol.for("react.portal"),cS=Symbol.for("react.fragment"),uS=Symbol.for("react.strict_mode"),dS=Symbol.for("react.profiler"),hS=Symbol.for("react.provider"),fS=Symbol.for("react.context"),pS=Symbol.for("react.forward_ref"),mS=Symbol.for("react.suspense"),gS=Symbol.for("react.memo"),vS=Symbol.for("react.lazy"),Im=Symbol.iterator;function _S(t){return t===null||typeof t!="object"?null:(t=Im&&t[Im]||t["@@iterator"],typeof t=="function"?t:null)}var Cv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Pv=Object.assign,Nv={};function Fa(t,e,n){this.props=t,this.context=e,this.refs=Nv,this.updater=n||Cv}Fa.prototype.isReactComponent={};Fa.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Fa.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Lv(){}Lv.prototype=Fa.prototype;function sp(t,e,n){this.props=t,this.context=e,this.refs=Nv,this.updater=n||Cv}var rp=sp.prototype=new Lv;rp.constructor=sp;Pv(rp,Fa.prototype);rp.isPureReactComponent=!0;var Um=Array.isArray,Dv=Object.prototype.hasOwnProperty,ap={current:null},Iv={key:!0,ref:!0,__self:!0,__source:!0};function Uv(t,e,n){var i,s={},r=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(r=""+e.key),e)Dv.call(e,i)&&!Iv.hasOwnProperty(i)&&(s[i]=e[i]);var o=arguments.length-2;if(o===1)s.children=n;else if(1<o){for(var l=Array(o),c=0;c<o;c++)l[c]=arguments[c+2];s.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)s[i]===void 0&&(s[i]=o[i]);return{$$typeof:el,type:t,key:r,ref:a,props:s,_owner:ap.current}}function xS(t,e){return{$$typeof:el,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function op(t){return typeof t=="object"&&t!==null&&t.$$typeof===el}function yS(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Fm=/\/+/g;function Xu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?yS(""+t.key):e.toString(36)}function vc(t,e,n,i,s){var r=typeof t;(r==="undefined"||r==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(r){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case el:case lS:a=!0}}if(a)return a=t,s=s(a),t=i===""?"."+Xu(a,0):i,Um(s)?(n="",t!=null&&(n=t.replace(Fm,"$&/")+"/"),vc(s,e,n,"",function(c){return c})):s!=null&&(op(s)&&(s=xS(s,n+(!s.key||a&&a.key===s.key?"":(""+s.key).replace(Fm,"$&/")+"/")+t)),e.push(s)),1;if(a=0,i=i===""?".":i+":",Um(t))for(var o=0;o<t.length;o++){r=t[o];var l=i+Xu(r,o);a+=vc(r,e,n,l,s)}else if(l=_S(t),typeof l=="function")for(t=l.call(t),o=0;!(r=t.next()).done;)r=r.value,l=i+Xu(r,o++),a+=vc(r,e,n,l,s);else if(r==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function fl(t,e,n){if(t==null)return t;var i=[],s=0;return vc(t,i,"","",function(r){return e.call(n,r,s++)}),i}function SS(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Pn={current:null},_c={transition:null},MS={ReactCurrentDispatcher:Pn,ReactCurrentBatchConfig:_c,ReactCurrentOwner:ap};function Fv(){throw Error("act(...) is not supported in production builds of React.")}qe.Children={map:fl,forEach:function(t,e,n){fl(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return fl(t,function(){e++}),e},toArray:function(t){return fl(t,function(e){return e})||[]},only:function(t){if(!op(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};qe.Component=Fa;qe.Fragment=cS;qe.Profiler=dS;qe.PureComponent=sp;qe.StrictMode=uS;qe.Suspense=mS;qe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=MS;qe.act=Fv;qe.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Pv({},t.props),s=t.key,r=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(r=e.ref,a=ap.current),e.key!==void 0&&(s=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)Dv.call(e,l)&&!Iv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var c=0;c<l;c++)o[c]=arguments[c+2];i.children=o}return{$$typeof:el,type:t.type,key:s,ref:r,props:i,_owner:a}};qe.createContext=function(t){return t={$$typeof:fS,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:hS,_context:t},t.Consumer=t};qe.createElement=Uv;qe.createFactory=function(t){var e=Uv.bind(null,t);return e.type=t,e};qe.createRef=function(){return{current:null}};qe.forwardRef=function(t){return{$$typeof:pS,render:t}};qe.isValidElement=op;qe.lazy=function(t){return{$$typeof:vS,_payload:{_status:-1,_result:t},_init:SS}};qe.memo=function(t,e){return{$$typeof:gS,type:t,compare:e===void 0?null:e}};qe.startTransition=function(t){var e=_c.transition;_c.transition={};try{t()}finally{_c.transition=e}};qe.unstable_act=Fv;qe.useCallback=function(t,e){return Pn.current.useCallback(t,e)};qe.useContext=function(t){return Pn.current.useContext(t)};qe.useDebugValue=function(){};qe.useDeferredValue=function(t){return Pn.current.useDeferredValue(t)};qe.useEffect=function(t,e){return Pn.current.useEffect(t,e)};qe.useId=function(){return Pn.current.useId()};qe.useImperativeHandle=function(t,e,n){return Pn.current.useImperativeHandle(t,e,n)};qe.useInsertionEffect=function(t,e){return Pn.current.useInsertionEffect(t,e)};qe.useLayoutEffect=function(t,e){return Pn.current.useLayoutEffect(t,e)};qe.useMemo=function(t,e){return Pn.current.useMemo(t,e)};qe.useReducer=function(t,e,n){return Pn.current.useReducer(t,e,n)};qe.useRef=function(t){return Pn.current.useRef(t)};qe.useState=function(t){return Pn.current.useState(t)};qe.useSyncExternalStore=function(t,e,n){return Pn.current.useSyncExternalStore(t,e,n)};qe.useTransition=function(){return Pn.current.useTransition()};qe.version="18.3.1";Rv.exports=qe;var ye=Rv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ES=ye,wS=Symbol.for("react.element"),TS=Symbol.for("react.fragment"),bS=Object.prototype.hasOwnProperty,AS=ES.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,RS={key:!0,ref:!0,__self:!0,__source:!0};function Ov(t,e,n){var i,s={},r=null,a=null;n!==void 0&&(r=""+n),e.key!==void 0&&(r=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)bS.call(e,i)&&!RS.hasOwnProperty(i)&&(s[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)s[i]===void 0&&(s[i]=e[i]);return{$$typeof:wS,type:t,key:r,ref:a,props:s,_owner:AS.current}}Su.Fragment=TS;Su.jsx=Ov;Su.jsxs=Ov;Av.exports=Su;var m=Av.exports,kv={exports:{}},qn={},Bv={exports:{}},zv={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(k,F){var G=k.length;k.push(F);e:for(;0<G;){var Z=G-1>>>1,se=k[Z];if(0<s(se,F))k[Z]=F,k[G]=se,G=Z;else break e}}function n(k){return k.length===0?null:k[0]}function i(k){if(k.length===0)return null;var F=k[0],G=k.pop();if(G!==F){k[0]=G;e:for(var Z=0,se=k.length,Re=se>>>1;Z<Re;){var K=2*(Z+1)-1,ce=k[K],_e=K+1,Le=k[_e];if(0>s(ce,G))_e<se&&0>s(Le,ce)?(k[Z]=Le,k[_e]=G,Z=_e):(k[Z]=ce,k[K]=G,Z=K);else if(_e<se&&0>s(Le,G))k[Z]=Le,k[_e]=G,Z=_e;else break e}}return F}function s(k,F){var G=k.sortIndex-F.sortIndex;return G!==0?G:k.id-F.id}if(typeof performance=="object"&&typeof performance.now=="function"){var r=performance;t.unstable_now=function(){return r.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var l=[],c=[],h=1,d=null,u=3,f=!1,v=!1,y=!1,g=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,_=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function S(k){for(var F=n(c);F!==null;){if(F.callback===null)i(c);else if(F.startTime<=k)i(c),F.sortIndex=F.expirationTime,e(l,F);else break;F=n(c)}}function w(k){if(y=!1,S(k),!v)if(n(l)!==null)v=!0,Y(M);else{var F=n(c);F!==null&&L(w,F.startTime-k)}}function M(k,F){v=!1,y&&(y=!1,p(T),T=-1),f=!0;var G=u;try{for(S(F),d=n(l);d!==null&&(!(d.expirationTime>F)||k&&!O());){var Z=d.callback;if(typeof Z=="function"){d.callback=null,u=d.priorityLevel;var se=Z(d.expirationTime<=F);F=t.unstable_now(),typeof se=="function"?d.callback=se:d===n(l)&&i(l),S(F)}else i(l);d=n(l)}if(d!==null)var Re=!0;else{var K=n(c);K!==null&&L(w,K.startTime-F),Re=!1}return Re}finally{d=null,u=G,f=!1}}var E=!1,x=null,T=-1,U=5,C=-1;function O(){return!(t.unstable_now()-C<U)}function H(){if(x!==null){var k=t.unstable_now();C=k;var F=!0;try{F=x(!0,k)}finally{F?z():(E=!1,x=null)}}else E=!1}var z;if(typeof _=="function")z=function(){_(H)};else if(typeof MessageChannel<"u"){var P=new MessageChannel,W=P.port2;P.port1.onmessage=H,z=function(){W.postMessage(null)}}else z=function(){g(H,0)};function Y(k){x=k,E||(E=!0,z())}function L(k,F){T=g(function(){k(t.unstable_now())},F)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(k){k.callback=null},t.unstable_continueExecution=function(){v||f||(v=!0,Y(M))},t.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):U=0<k?Math.floor(1e3/k):5},t.unstable_getCurrentPriorityLevel=function(){return u},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(k){switch(u){case 1:case 2:case 3:var F=3;break;default:F=u}var G=u;u=F;try{return k()}finally{u=G}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(k,F){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var G=u;u=k;try{return F()}finally{u=G}},t.unstable_scheduleCallback=function(k,F,G){var Z=t.unstable_now();switch(typeof G=="object"&&G!==null?(G=G.delay,G=typeof G=="number"&&0<G?Z+G:Z):G=Z,k){case 1:var se=-1;break;case 2:se=250;break;case 5:se=1073741823;break;case 4:se=1e4;break;default:se=5e3}return se=G+se,k={id:h++,callback:F,priorityLevel:k,startTime:G,expirationTime:se,sortIndex:-1},G>Z?(k.sortIndex=G,e(c,k),n(l)===null&&k===n(c)&&(y?(p(T),T=-1):y=!0,L(w,G-Z))):(k.sortIndex=se,e(l,k),v||f||(v=!0,Y(M))),k},t.unstable_shouldYield=O,t.unstable_wrapCallback=function(k){var F=u;return function(){var G=u;u=F;try{return k.apply(this,arguments)}finally{u=G}}}})(zv);Bv.exports=zv;var CS=Bv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var PS=ye,Yn=CS;function ae(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var Hv=new Set,Ro={};function Rr(t,e){Ma(t,e),Ma(t+"Capture",e)}function Ma(t,e){for(Ro[t]=e,t=0;t<e.length;t++)Hv.add(e[t])}var ms=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),mh=Object.prototype.hasOwnProperty,NS=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Om={},km={};function LS(t){return mh.call(km,t)?!0:mh.call(Om,t)?!1:NS.test(t)?km[t]=!0:(Om[t]=!0,!1)}function DS(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function IS(t,e,n,i){if(e===null||typeof e>"u"||DS(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Nn(t,e,n,i,s,r,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=s,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=r,this.removeEmptyString=a}var dn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){dn[t]=new Nn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];dn[e]=new Nn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){dn[t]=new Nn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){dn[t]=new Nn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){dn[t]=new Nn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){dn[t]=new Nn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){dn[t]=new Nn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){dn[t]=new Nn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){dn[t]=new Nn(t,5,!1,t.toLowerCase(),null,!1,!1)});var lp=/[\-:]([a-z])/g;function cp(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(lp,cp);dn[e]=new Nn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(lp,cp);dn[e]=new Nn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(lp,cp);dn[e]=new Nn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){dn[t]=new Nn(t,1,!1,t.toLowerCase(),null,!1,!1)});dn.xlinkHref=new Nn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){dn[t]=new Nn(t,1,!1,t.toLowerCase(),null,!0,!0)});function up(t,e,n,i){var s=dn.hasOwnProperty(e)?dn[e]:null;(s!==null?s.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(IS(e,n,s,i)&&(n=null),i||s===null?LS(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):s.mustUseProperty?t[s.propertyName]=n===null?s.type===3?!1:"":n:(e=s.attributeName,i=s.attributeNamespace,n===null?t.removeAttribute(e):(s=s.type,n=s===3||s===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var Ss=PS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,pl=Symbol.for("react.element"),Qr=Symbol.for("react.portal"),ea=Symbol.for("react.fragment"),dp=Symbol.for("react.strict_mode"),gh=Symbol.for("react.profiler"),Gv=Symbol.for("react.provider"),Vv=Symbol.for("react.context"),hp=Symbol.for("react.forward_ref"),vh=Symbol.for("react.suspense"),_h=Symbol.for("react.suspense_list"),fp=Symbol.for("react.memo"),Ns=Symbol.for("react.lazy"),Wv=Symbol.for("react.offscreen"),Bm=Symbol.iterator;function Va(t){return t===null||typeof t!="object"?null:(t=Bm&&t[Bm]||t["@@iterator"],typeof t=="function"?t:null)}var Ct=Object.assign,$u;function oo(t){if($u===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);$u=e&&e[1]||""}return`
`+$u+t}var Yu=!1;function qu(t,e){if(!t||Yu)return"";Yu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var s=c.stack.split(`
`),r=i.stack.split(`
`),a=s.length-1,o=r.length-1;1<=a&&0<=o&&s[a]!==r[o];)o--;for(;1<=a&&0<=o;a--,o--)if(s[a]!==r[o]){if(a!==1||o!==1)do if(a--,o--,0>o||s[a]!==r[o]){var l=`
`+s[a].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=a&&0<=o);break}}}finally{Yu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?oo(t):""}function US(t){switch(t.tag){case 5:return oo(t.type);case 16:return oo("Lazy");case 13:return oo("Suspense");case 19:return oo("SuspenseList");case 0:case 2:case 15:return t=qu(t.type,!1),t;case 11:return t=qu(t.type.render,!1),t;case 1:return t=qu(t.type,!0),t;default:return""}}function xh(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case ea:return"Fragment";case Qr:return"Portal";case gh:return"Profiler";case dp:return"StrictMode";case vh:return"Suspense";case _h:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case Vv:return(t.displayName||"Context")+".Consumer";case Gv:return(t._context.displayName||"Context")+".Provider";case hp:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case fp:return e=t.displayName||null,e!==null?e:xh(t.type)||"Memo";case Ns:e=t._payload,t=t._init;try{return xh(t(e))}catch{}}return null}function FS(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return xh(e);case 8:return e===dp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function qs(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function jv(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function OS(t){var e=jv(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,r=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return s.call(this)},set:function(a){i=""+a,r.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function ml(t){t._valueTracker||(t._valueTracker=OS(t))}function Xv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=jv(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Fc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function yh(t,e){var n=e.checked;return Ct({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function zm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=qs(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function $v(t,e){e=e.checked,e!=null&&up(t,"checked",e,!1)}function Sh(t,e){$v(t,e);var n=qs(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Mh(t,e.type,n):e.hasOwnProperty("defaultValue")&&Mh(t,e.type,qs(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Hm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Mh(t,e,n){(e!=="number"||Fc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var lo=Array.isArray;function ha(t,e,n,i){if(t=t.options,e){e={};for(var s=0;s<n.length;s++)e["$"+n[s]]=!0;for(n=0;n<t.length;n++)s=e.hasOwnProperty("$"+t[n].value),t[n].selected!==s&&(t[n].selected=s),s&&i&&(t[n].defaultSelected=!0)}else{for(n=""+qs(n),e=null,s=0;s<t.length;s++){if(t[s].value===n){t[s].selected=!0,i&&(t[s].defaultSelected=!0);return}e!==null||t[s].disabled||(e=t[s])}e!==null&&(e.selected=!0)}}function Eh(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(ae(91));return Ct({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Gm(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(ae(92));if(lo(n)){if(1<n.length)throw Error(ae(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:qs(n)}}function Yv(t,e){var n=qs(e.value),i=qs(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Vm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function qv(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function wh(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?qv(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var gl,Kv=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,s){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,s)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(gl=gl||document.createElement("div"),gl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=gl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Co(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var go={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},kS=["Webkit","ms","Moz","O"];Object.keys(go).forEach(function(t){kS.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),go[e]=go[t]})});function Zv(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||go.hasOwnProperty(t)&&go[t]?(""+e).trim():e+"px"}function Jv(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,s=Zv(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,s):t[n]=s}}var BS=Ct({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Th(t,e){if(e){if(BS[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(ae(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(ae(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(ae(61))}if(e.style!=null&&typeof e.style!="object")throw Error(ae(62))}}function bh(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Ah=null;function pp(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Rh=null,fa=null,pa=null;function Wm(t){if(t=il(t)){if(typeof Rh!="function")throw Error(ae(280));var e=t.stateNode;e&&(e=bu(e),Rh(t.stateNode,t.type,e))}}function Qv(t){fa?pa?pa.push(t):pa=[t]:fa=t}function e_(){if(fa){var t=fa,e=pa;if(pa=fa=null,Wm(t),e)for(t=0;t<e.length;t++)Wm(e[t])}}function t_(t,e){return t(e)}function n_(){}var Ku=!1;function i_(t,e,n){if(Ku)return t(e,n);Ku=!0;try{return t_(t,e,n)}finally{Ku=!1,(fa!==null||pa!==null)&&(n_(),e_())}}function Po(t,e){var n=t.stateNode;if(n===null)return null;var i=bu(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(ae(231,e,typeof n));return n}var Ch=!1;if(ms)try{var Wa={};Object.defineProperty(Wa,"passive",{get:function(){Ch=!0}}),window.addEventListener("test",Wa,Wa),window.removeEventListener("test",Wa,Wa)}catch{Ch=!1}function zS(t,e,n,i,s,r,a,o,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(h){this.onError(h)}}var vo=!1,Oc=null,kc=!1,Ph=null,HS={onError:function(t){vo=!0,Oc=t}};function GS(t,e,n,i,s,r,a,o,l){vo=!1,Oc=null,zS.apply(HS,arguments)}function VS(t,e,n,i,s,r,a,o,l){if(GS.apply(this,arguments),vo){if(vo){var c=Oc;vo=!1,Oc=null}else throw Error(ae(198));kc||(kc=!0,Ph=c)}}function Cr(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function s_(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function jm(t){if(Cr(t)!==t)throw Error(ae(188))}function WS(t){var e=t.alternate;if(!e){if(e=Cr(t),e===null)throw Error(ae(188));return e!==t?null:t}for(var n=t,i=e;;){var s=n.return;if(s===null)break;var r=s.alternate;if(r===null){if(i=s.return,i!==null){n=i;continue}break}if(s.child===r.child){for(r=s.child;r;){if(r===n)return jm(s),t;if(r===i)return jm(s),e;r=r.sibling}throw Error(ae(188))}if(n.return!==i.return)n=s,i=r;else{for(var a=!1,o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a){for(o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a)throw Error(ae(189))}}if(n.alternate!==i)throw Error(ae(190))}if(n.tag!==3)throw Error(ae(188));return n.stateNode.current===n?t:e}function r_(t){return t=WS(t),t!==null?a_(t):null}function a_(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=a_(t);if(e!==null)return e;t=t.sibling}return null}var o_=Yn.unstable_scheduleCallback,Xm=Yn.unstable_cancelCallback,jS=Yn.unstable_shouldYield,XS=Yn.unstable_requestPaint,Ut=Yn.unstable_now,$S=Yn.unstable_getCurrentPriorityLevel,mp=Yn.unstable_ImmediatePriority,l_=Yn.unstable_UserBlockingPriority,Bc=Yn.unstable_NormalPriority,YS=Yn.unstable_LowPriority,c_=Yn.unstable_IdlePriority,Mu=null,Wi=null;function qS(t){if(Wi&&typeof Wi.onCommitFiberRoot=="function")try{Wi.onCommitFiberRoot(Mu,t,void 0,(t.current.flags&128)===128)}catch{}}var yi=Math.clz32?Math.clz32:JS,KS=Math.log,ZS=Math.LN2;function JS(t){return t>>>=0,t===0?32:31-(KS(t)/ZS|0)|0}var vl=64,_l=4194304;function co(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function zc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,s=t.suspendedLanes,r=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~s;o!==0?i=co(o):(r&=a,r!==0&&(i=co(r)))}else a=n&~s,a!==0?i=co(a):r!==0&&(i=co(r));if(i===0)return 0;if(e!==0&&e!==i&&!(e&s)&&(s=i&-i,r=e&-e,s>=r||s===16&&(r&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-yi(e),s=1<<n,i|=t[n],e&=~s;return i}function QS(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function eM(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,s=t.expirationTimes,r=t.pendingLanes;0<r;){var a=31-yi(r),o=1<<a,l=s[a];l===-1?(!(o&n)||o&i)&&(s[a]=QS(o,e)):l<=e&&(t.expiredLanes|=o),r&=~o}}function Nh(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function u_(){var t=vl;return vl<<=1,!(vl&4194240)&&(vl=64),t}function Zu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function tl(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-yi(e),t[e]=n}function tM(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var s=31-yi(n),r=1<<s;e[s]=0,i[s]=-1,t[s]=-1,n&=~r}}function gp(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-yi(n),s=1<<i;s&e|t[i]&e&&(t[i]|=e),n&=~s}}var ut=0;function d_(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var h_,vp,f_,p_,m_,Lh=!1,xl=[],Hs=null,Gs=null,Vs=null,No=new Map,Lo=new Map,Ds=[],nM="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function $m(t,e){switch(t){case"focusin":case"focusout":Hs=null;break;case"dragenter":case"dragleave":Gs=null;break;case"mouseover":case"mouseout":Vs=null;break;case"pointerover":case"pointerout":No.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Lo.delete(e.pointerId)}}function ja(t,e,n,i,s,r){return t===null||t.nativeEvent!==r?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:r,targetContainers:[s]},e!==null&&(e=il(e),e!==null&&vp(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t)}function iM(t,e,n,i,s){switch(e){case"focusin":return Hs=ja(Hs,t,e,n,i,s),!0;case"dragenter":return Gs=ja(Gs,t,e,n,i,s),!0;case"mouseover":return Vs=ja(Vs,t,e,n,i,s),!0;case"pointerover":var r=s.pointerId;return No.set(r,ja(No.get(r)||null,t,e,n,i,s)),!0;case"gotpointercapture":return r=s.pointerId,Lo.set(r,ja(Lo.get(r)||null,t,e,n,i,s)),!0}return!1}function g_(t){var e=hr(t.target);if(e!==null){var n=Cr(e);if(n!==null){if(e=n.tag,e===13){if(e=s_(n),e!==null){t.blockedOn=e,m_(t.priority,function(){f_(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function xc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Dh(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Ah=i,n.target.dispatchEvent(i),Ah=null}else return e=il(n),e!==null&&vp(e),t.blockedOn=n,!1;e.shift()}return!0}function Ym(t,e,n){xc(t)&&n.delete(e)}function sM(){Lh=!1,Hs!==null&&xc(Hs)&&(Hs=null),Gs!==null&&xc(Gs)&&(Gs=null),Vs!==null&&xc(Vs)&&(Vs=null),No.forEach(Ym),Lo.forEach(Ym)}function Xa(t,e){t.blockedOn===e&&(t.blockedOn=null,Lh||(Lh=!0,Yn.unstable_scheduleCallback(Yn.unstable_NormalPriority,sM)))}function Do(t){function e(s){return Xa(s,t)}if(0<xl.length){Xa(xl[0],t);for(var n=1;n<xl.length;n++){var i=xl[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Hs!==null&&Xa(Hs,t),Gs!==null&&Xa(Gs,t),Vs!==null&&Xa(Vs,t),No.forEach(e),Lo.forEach(e),n=0;n<Ds.length;n++)i=Ds[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Ds.length&&(n=Ds[0],n.blockedOn===null);)g_(n),n.blockedOn===null&&Ds.shift()}var ma=Ss.ReactCurrentBatchConfig,Hc=!0;function rM(t,e,n,i){var s=ut,r=ma.transition;ma.transition=null;try{ut=1,_p(t,e,n,i)}finally{ut=s,ma.transition=r}}function aM(t,e,n,i){var s=ut,r=ma.transition;ma.transition=null;try{ut=4,_p(t,e,n,i)}finally{ut=s,ma.transition=r}}function _p(t,e,n,i){if(Hc){var s=Dh(t,e,n,i);if(s===null)od(t,e,i,Gc,n),$m(t,i);else if(iM(s,t,e,n,i))i.stopPropagation();else if($m(t,i),e&4&&-1<nM.indexOf(t)){for(;s!==null;){var r=il(s);if(r!==null&&h_(r),r=Dh(t,e,n,i),r===null&&od(t,e,i,Gc,n),r===s)break;s=r}s!==null&&i.stopPropagation()}else od(t,e,i,null,n)}}var Gc=null;function Dh(t,e,n,i){if(Gc=null,t=pp(i),t=hr(t),t!==null)if(e=Cr(t),e===null)t=null;else if(n=e.tag,n===13){if(t=s_(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Gc=t,null}function v_(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch($S()){case mp:return 1;case l_:return 4;case Bc:case YS:return 16;case c_:return 536870912;default:return 16}default:return 16}}var Os=null,xp=null,yc=null;function __(){if(yc)return yc;var t,e=xp,n=e.length,i,s="value"in Os?Os.value:Os.textContent,r=s.length;for(t=0;t<n&&e[t]===s[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===s[r-i];i++);return yc=s.slice(t,1<i?1-i:void 0)}function Sc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function yl(){return!0}function qm(){return!1}function Kn(t){function e(n,i,s,r,a){this._reactName=n,this._targetInst=s,this.type=i,this.nativeEvent=r,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(r):r[o]);return this.isDefaultPrevented=(r.defaultPrevented!=null?r.defaultPrevented:r.returnValue===!1)?yl:qm,this.isPropagationStopped=qm,this}return Ct(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=yl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=yl)},persist:function(){},isPersistent:yl}),e}var Oa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},yp=Kn(Oa),nl=Ct({},Oa,{view:0,detail:0}),oM=Kn(nl),Ju,Qu,$a,Eu=Ct({},nl,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Sp,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==$a&&($a&&t.type==="mousemove"?(Ju=t.screenX-$a.screenX,Qu=t.screenY-$a.screenY):Qu=Ju=0,$a=t),Ju)},movementY:function(t){return"movementY"in t?t.movementY:Qu}}),Km=Kn(Eu),lM=Ct({},Eu,{dataTransfer:0}),cM=Kn(lM),uM=Ct({},nl,{relatedTarget:0}),ed=Kn(uM),dM=Ct({},Oa,{animationName:0,elapsedTime:0,pseudoElement:0}),hM=Kn(dM),fM=Ct({},Oa,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),pM=Kn(fM),mM=Ct({},Oa,{data:0}),Zm=Kn(mM),gM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},vM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},_M={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function xM(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=_M[t])?!!e[t]:!1}function Sp(){return xM}var yM=Ct({},nl,{key:function(t){if(t.key){var e=gM[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=Sc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?vM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Sp,charCode:function(t){return t.type==="keypress"?Sc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?Sc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),SM=Kn(yM),MM=Ct({},Eu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Jm=Kn(MM),EM=Ct({},nl,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Sp}),wM=Kn(EM),TM=Ct({},Oa,{propertyName:0,elapsedTime:0,pseudoElement:0}),bM=Kn(TM),AM=Ct({},Eu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),RM=Kn(AM),CM=[9,13,27,32],Mp=ms&&"CompositionEvent"in window,_o=null;ms&&"documentMode"in document&&(_o=document.documentMode);var PM=ms&&"TextEvent"in window&&!_o,x_=ms&&(!Mp||_o&&8<_o&&11>=_o),Qm=" ",eg=!1;function y_(t,e){switch(t){case"keyup":return CM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function S_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var ta=!1;function NM(t,e){switch(t){case"compositionend":return S_(e);case"keypress":return e.which!==32?null:(eg=!0,Qm);case"textInput":return t=e.data,t===Qm&&eg?null:t;default:return null}}function LM(t,e){if(ta)return t==="compositionend"||!Mp&&y_(t,e)?(t=__(),yc=xp=Os=null,ta=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return x_&&e.locale!=="ko"?null:e.data;default:return null}}var DM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function tg(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!DM[t.type]:e==="textarea"}function M_(t,e,n,i){Qv(i),e=Vc(e,"onChange"),0<e.length&&(n=new yp("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var xo=null,Io=null;function IM(t){D_(t,0)}function wu(t){var e=sa(t);if(Xv(e))return t}function UM(t,e){if(t==="change")return e}var E_=!1;if(ms){var td;if(ms){var nd="oninput"in document;if(!nd){var ng=document.createElement("div");ng.setAttribute("oninput","return;"),nd=typeof ng.oninput=="function"}td=nd}else td=!1;E_=td&&(!document.documentMode||9<document.documentMode)}function ig(){xo&&(xo.detachEvent("onpropertychange",w_),Io=xo=null)}function w_(t){if(t.propertyName==="value"&&wu(Io)){var e=[];M_(e,Io,t,pp(t)),i_(IM,e)}}function FM(t,e,n){t==="focusin"?(ig(),xo=e,Io=n,xo.attachEvent("onpropertychange",w_)):t==="focusout"&&ig()}function OM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return wu(Io)}function kM(t,e){if(t==="click")return wu(e)}function BM(t,e){if(t==="input"||t==="change")return wu(e)}function zM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Mi=typeof Object.is=="function"?Object.is:zM;function Uo(t,e){if(Mi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var s=n[i];if(!mh.call(e,s)||!Mi(t[s],e[s]))return!1}return!0}function sg(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function rg(t,e){var n=sg(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=sg(n)}}function T_(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?T_(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function b_(){for(var t=window,e=Fc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Fc(t.document)}return e}function Ep(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function HM(t){var e=b_(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&T_(n.ownerDocument.documentElement,n)){if(i!==null&&Ep(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var s=n.textContent.length,r=Math.min(i.start,s);i=i.end===void 0?r:Math.min(i.end,s),!t.extend&&r>i&&(s=i,i=r,r=s),s=rg(n,r);var a=rg(n,i);s&&a&&(t.rangeCount!==1||t.anchorNode!==s.node||t.anchorOffset!==s.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(s.node,s.offset),t.removeAllRanges(),r>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var GM=ms&&"documentMode"in document&&11>=document.documentMode,na=null,Ih=null,yo=null,Uh=!1;function ag(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Uh||na==null||na!==Fc(i)||(i=na,"selectionStart"in i&&Ep(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),yo&&Uo(yo,i)||(yo=i,i=Vc(Ih,"onSelect"),0<i.length&&(e=new yp("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=na)))}function Sl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var ia={animationend:Sl("Animation","AnimationEnd"),animationiteration:Sl("Animation","AnimationIteration"),animationstart:Sl("Animation","AnimationStart"),transitionend:Sl("Transition","TransitionEnd")},id={},A_={};ms&&(A_=document.createElement("div").style,"AnimationEvent"in window||(delete ia.animationend.animation,delete ia.animationiteration.animation,delete ia.animationstart.animation),"TransitionEvent"in window||delete ia.transitionend.transition);function Tu(t){if(id[t])return id[t];if(!ia[t])return t;var e=ia[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in A_)return id[t]=e[n];return t}var R_=Tu("animationend"),C_=Tu("animationiteration"),P_=Tu("animationstart"),N_=Tu("transitionend"),L_=new Map,og="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Qs(t,e){L_.set(t,e),Rr(e,[t])}for(var sd=0;sd<og.length;sd++){var rd=og[sd],VM=rd.toLowerCase(),WM=rd[0].toUpperCase()+rd.slice(1);Qs(VM,"on"+WM)}Qs(R_,"onAnimationEnd");Qs(C_,"onAnimationIteration");Qs(P_,"onAnimationStart");Qs("dblclick","onDoubleClick");Qs("focusin","onFocus");Qs("focusout","onBlur");Qs(N_,"onTransitionEnd");Ma("onMouseEnter",["mouseout","mouseover"]);Ma("onMouseLeave",["mouseout","mouseover"]);Ma("onPointerEnter",["pointerout","pointerover"]);Ma("onPointerLeave",["pointerout","pointerover"]);Rr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Rr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Rr("onBeforeInput",["compositionend","keypress","textInput","paste"]);Rr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Rr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Rr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var uo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),jM=new Set("cancel close invalid load scroll toggle".split(" ").concat(uo));function lg(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,VS(i,e,void 0,t),t.currentTarget=null}function D_(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],s=i.event;i=i.listeners;e:{var r=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==r&&s.isPropagationStopped())break e;lg(s,o,c),r=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==r&&s.isPropagationStopped())break e;lg(s,o,c),r=l}}}if(kc)throw t=Ph,kc=!1,Ph=null,t}function _t(t,e){var n=e[zh];n===void 0&&(n=e[zh]=new Set);var i=t+"__bubble";n.has(i)||(I_(e,t,2,!1),n.add(i))}function ad(t,e,n){var i=0;e&&(i|=4),I_(n,t,i,e)}var Ml="_reactListening"+Math.random().toString(36).slice(2);function Fo(t){if(!t[Ml]){t[Ml]=!0,Hv.forEach(function(n){n!=="selectionchange"&&(jM.has(n)||ad(n,!1,t),ad(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[Ml]||(e[Ml]=!0,ad("selectionchange",!1,e))}}function I_(t,e,n,i){switch(v_(e)){case 1:var s=rM;break;case 4:s=aM;break;default:s=_p}n=s.bind(null,e,n,t),s=void 0,!Ch||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),i?s!==void 0?t.addEventListener(e,n,{capture:!0,passive:s}):t.addEventListener(e,n,!0):s!==void 0?t.addEventListener(e,n,{passive:s}):t.addEventListener(e,n,!1)}function od(t,e,n,i,s){var r=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===s||o.nodeType===8&&o.parentNode===s)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===s||l.nodeType===8&&l.parentNode===s))return;a=a.return}for(;o!==null;){if(a=hr(o),a===null)return;if(l=a.tag,l===5||l===6){i=r=a;continue e}o=o.parentNode}}i=i.return}i_(function(){var c=r,h=pp(n),d=[];e:{var u=L_.get(t);if(u!==void 0){var f=yp,v=t;switch(t){case"keypress":if(Sc(n)===0)break e;case"keydown":case"keyup":f=SM;break;case"focusin":v="focus",f=ed;break;case"focusout":v="blur",f=ed;break;case"beforeblur":case"afterblur":f=ed;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=Km;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=cM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=wM;break;case R_:case C_:case P_:f=hM;break;case N_:f=bM;break;case"scroll":f=oM;break;case"wheel":f=RM;break;case"copy":case"cut":case"paste":f=pM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=Jm}var y=(e&4)!==0,g=!y&&t==="scroll",p=y?u!==null?u+"Capture":null:u;y=[];for(var _=c,S;_!==null;){S=_;var w=S.stateNode;if(S.tag===5&&w!==null&&(S=w,p!==null&&(w=Po(_,p),w!=null&&y.push(Oo(_,w,S)))),g)break;_=_.return}0<y.length&&(u=new f(u,v,null,n,h),d.push({event:u,listeners:y}))}}if(!(e&7)){e:{if(u=t==="mouseover"||t==="pointerover",f=t==="mouseout"||t==="pointerout",u&&n!==Ah&&(v=n.relatedTarget||n.fromElement)&&(hr(v)||v[gs]))break e;if((f||u)&&(u=h.window===h?h:(u=h.ownerDocument)?u.defaultView||u.parentWindow:window,f?(v=n.relatedTarget||n.toElement,f=c,v=v?hr(v):null,v!==null&&(g=Cr(v),v!==g||v.tag!==5&&v.tag!==6)&&(v=null)):(f=null,v=c),f!==v)){if(y=Km,w="onMouseLeave",p="onMouseEnter",_="mouse",(t==="pointerout"||t==="pointerover")&&(y=Jm,w="onPointerLeave",p="onPointerEnter",_="pointer"),g=f==null?u:sa(f),S=v==null?u:sa(v),u=new y(w,_+"leave",f,n,h),u.target=g,u.relatedTarget=S,w=null,hr(h)===c&&(y=new y(p,_+"enter",v,n,h),y.target=S,y.relatedTarget=g,w=y),g=w,f&&v)t:{for(y=f,p=v,_=0,S=y;S;S=Nr(S))_++;for(S=0,w=p;w;w=Nr(w))S++;for(;0<_-S;)y=Nr(y),_--;for(;0<S-_;)p=Nr(p),S--;for(;_--;){if(y===p||p!==null&&y===p.alternate)break t;y=Nr(y),p=Nr(p)}y=null}else y=null;f!==null&&cg(d,u,f,y,!1),v!==null&&g!==null&&cg(d,g,v,y,!0)}}e:{if(u=c?sa(c):window,f=u.nodeName&&u.nodeName.toLowerCase(),f==="select"||f==="input"&&u.type==="file")var M=UM;else if(tg(u))if(E_)M=BM;else{M=OM;var E=FM}else(f=u.nodeName)&&f.toLowerCase()==="input"&&(u.type==="checkbox"||u.type==="radio")&&(M=kM);if(M&&(M=M(t,c))){M_(d,M,n,h);break e}E&&E(t,u,c),t==="focusout"&&(E=u._wrapperState)&&E.controlled&&u.type==="number"&&Mh(u,"number",u.value)}switch(E=c?sa(c):window,t){case"focusin":(tg(E)||E.contentEditable==="true")&&(na=E,Ih=c,yo=null);break;case"focusout":yo=Ih=na=null;break;case"mousedown":Uh=!0;break;case"contextmenu":case"mouseup":case"dragend":Uh=!1,ag(d,n,h);break;case"selectionchange":if(GM)break;case"keydown":case"keyup":ag(d,n,h)}var x;if(Mp)e:{switch(t){case"compositionstart":var T="onCompositionStart";break e;case"compositionend":T="onCompositionEnd";break e;case"compositionupdate":T="onCompositionUpdate";break e}T=void 0}else ta?y_(t,n)&&(T="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(T="onCompositionStart");T&&(x_&&n.locale!=="ko"&&(ta||T!=="onCompositionStart"?T==="onCompositionEnd"&&ta&&(x=__()):(Os=h,xp="value"in Os?Os.value:Os.textContent,ta=!0)),E=Vc(c,T),0<E.length&&(T=new Zm(T,t,null,n,h),d.push({event:T,listeners:E}),x?T.data=x:(x=S_(n),x!==null&&(T.data=x)))),(x=PM?NM(t,n):LM(t,n))&&(c=Vc(c,"onBeforeInput"),0<c.length&&(h=new Zm("onBeforeInput","beforeinput",null,n,h),d.push({event:h,listeners:c}),h.data=x))}D_(d,e)})}function Oo(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Vc(t,e){for(var n=e+"Capture",i=[];t!==null;){var s=t,r=s.stateNode;s.tag===5&&r!==null&&(s=r,r=Po(t,n),r!=null&&i.unshift(Oo(t,r,s)),r=Po(t,e),r!=null&&i.push(Oo(t,r,s))),t=t.return}return i}function Nr(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function cg(t,e,n,i,s){for(var r=e._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&c!==null&&(o=c,s?(l=Po(n,r),l!=null&&a.unshift(Oo(n,l,o))):s||(l=Po(n,r),l!=null&&a.push(Oo(n,l,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var XM=/\r\n?/g,$M=/\u0000|\uFFFD/g;function ug(t){return(typeof t=="string"?t:""+t).replace(XM,`
`).replace($M,"")}function El(t,e,n){if(e=ug(e),ug(t)!==e&&n)throw Error(ae(425))}function Wc(){}var Fh=null,Oh=null;function kh(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Bh=typeof setTimeout=="function"?setTimeout:void 0,YM=typeof clearTimeout=="function"?clearTimeout:void 0,dg=typeof Promise=="function"?Promise:void 0,qM=typeof queueMicrotask=="function"?queueMicrotask:typeof dg<"u"?function(t){return dg.resolve(null).then(t).catch(KM)}:Bh;function KM(t){setTimeout(function(){throw t})}function ld(t,e){var n=e,i=0;do{var s=n.nextSibling;if(t.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(i===0){t.removeChild(s),Do(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=s}while(n);Do(e)}function Ws(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function hg(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var ka=Math.random().toString(36).slice(2),ki="__reactFiber$"+ka,ko="__reactProps$"+ka,gs="__reactContainer$"+ka,zh="__reactEvents$"+ka,ZM="__reactListeners$"+ka,JM="__reactHandles$"+ka;function hr(t){var e=t[ki];if(e)return e;for(var n=t.parentNode;n;){if(e=n[gs]||n[ki]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=hg(t);t!==null;){if(n=t[ki])return n;t=hg(t)}return e}t=n,n=t.parentNode}return null}function il(t){return t=t[ki]||t[gs],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function sa(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(ae(33))}function bu(t){return t[ko]||null}var Hh=[],ra=-1;function er(t){return{current:t}}function xt(t){0>ra||(t.current=Hh[ra],Hh[ra]=null,ra--)}function vt(t,e){ra++,Hh[ra]=t.current,t.current=e}var Ks={},xn=er(Ks),Fn=er(!1),Sr=Ks;function Ea(t,e){var n=t.type.contextTypes;if(!n)return Ks;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var s={},r;for(r in n)s[r]=e[r];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=s),s}function On(t){return t=t.childContextTypes,t!=null}function jc(){xt(Fn),xt(xn)}function fg(t,e,n){if(xn.current!==Ks)throw Error(ae(168));vt(xn,e),vt(Fn,n)}function U_(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var s in i)if(!(s in e))throw Error(ae(108,FS(t)||"Unknown",s));return Ct({},n,i)}function Xc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Ks,Sr=xn.current,vt(xn,t),vt(Fn,Fn.current),!0}function pg(t,e,n){var i=t.stateNode;if(!i)throw Error(ae(169));n?(t=U_(t,e,Sr),i.__reactInternalMemoizedMergedChildContext=t,xt(Fn),xt(xn),vt(xn,t)):xt(Fn),vt(Fn,n)}var ss=null,Au=!1,cd=!1;function F_(t){ss===null?ss=[t]:ss.push(t)}function QM(t){Au=!0,F_(t)}function tr(){if(!cd&&ss!==null){cd=!0;var t=0,e=ut;try{var n=ss;for(ut=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}ss=null,Au=!1}catch(s){throw ss!==null&&(ss=ss.slice(t+1)),o_(mp,tr),s}finally{ut=e,cd=!1}}return null}var aa=[],oa=0,$c=null,Yc=0,ii=[],si=0,Mr=null,as=1,os="";function ur(t,e){aa[oa++]=Yc,aa[oa++]=$c,$c=t,Yc=e}function O_(t,e,n){ii[si++]=as,ii[si++]=os,ii[si++]=Mr,Mr=t;var i=as;t=os;var s=32-yi(i)-1;i&=~(1<<s),n+=1;var r=32-yi(e)+s;if(30<r){var a=s-s%5;r=(i&(1<<a)-1).toString(32),i>>=a,s-=a,as=1<<32-yi(e)+s|n<<s|i,os=r+t}else as=1<<r|n<<s|i,os=t}function wp(t){t.return!==null&&(ur(t,1),O_(t,1,0))}function Tp(t){for(;t===$c;)$c=aa[--oa],aa[oa]=null,Yc=aa[--oa],aa[oa]=null;for(;t===Mr;)Mr=ii[--si],ii[si]=null,os=ii[--si],ii[si]=null,as=ii[--si],ii[si]=null}var Xn=null,jn=null,Et=!1,_i=null;function k_(t,e){var n=ai(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function mg(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Xn=t,jn=Ws(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Xn=t,jn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=Mr!==null?{id:as,overflow:os}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=ai(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Xn=t,jn=null,!0):!1;default:return!1}}function Gh(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Vh(t){if(Et){var e=jn;if(e){var n=e;if(!mg(t,e)){if(Gh(t))throw Error(ae(418));e=Ws(n.nextSibling);var i=Xn;e&&mg(t,e)?k_(i,n):(t.flags=t.flags&-4097|2,Et=!1,Xn=t)}}else{if(Gh(t))throw Error(ae(418));t.flags=t.flags&-4097|2,Et=!1,Xn=t}}}function gg(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Xn=t}function wl(t){if(t!==Xn)return!1;if(!Et)return gg(t),Et=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!kh(t.type,t.memoizedProps)),e&&(e=jn)){if(Gh(t))throw B_(),Error(ae(418));for(;e;)k_(t,e),e=Ws(e.nextSibling)}if(gg(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(ae(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){jn=Ws(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}jn=null}}else jn=Xn?Ws(t.stateNode.nextSibling):null;return!0}function B_(){for(var t=jn;t;)t=Ws(t.nextSibling)}function wa(){jn=Xn=null,Et=!1}function bp(t){_i===null?_i=[t]:_i.push(t)}var eE=Ss.ReactCurrentBatchConfig;function Ya(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(ae(309));var i=n.stateNode}if(!i)throw Error(ae(147,t));var s=i,r=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===r?e.ref:(e=function(a){var o=s.refs;a===null?delete o[r]:o[r]=a},e._stringRef=r,e)}if(typeof t!="string")throw Error(ae(284));if(!n._owner)throw Error(ae(290,t))}return t}function Tl(t,e){throw t=Object.prototype.toString.call(e),Error(ae(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function vg(t){var e=t._init;return e(t._payload)}function z_(t){function e(p,_){if(t){var S=p.deletions;S===null?(p.deletions=[_],p.flags|=16):S.push(_)}}function n(p,_){if(!t)return null;for(;_!==null;)e(p,_),_=_.sibling;return null}function i(p,_){for(p=new Map;_!==null;)_.key!==null?p.set(_.key,_):p.set(_.index,_),_=_.sibling;return p}function s(p,_){return p=Ys(p,_),p.index=0,p.sibling=null,p}function r(p,_,S){return p.index=S,t?(S=p.alternate,S!==null?(S=S.index,S<_?(p.flags|=2,_):S):(p.flags|=2,_)):(p.flags|=1048576,_)}function a(p){return t&&p.alternate===null&&(p.flags|=2),p}function o(p,_,S,w){return _===null||_.tag!==6?(_=gd(S,p.mode,w),_.return=p,_):(_=s(_,S),_.return=p,_)}function l(p,_,S,w){var M=S.type;return M===ea?h(p,_,S.props.children,w,S.key):_!==null&&(_.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===Ns&&vg(M)===_.type)?(w=s(_,S.props),w.ref=Ya(p,_,S),w.return=p,w):(w=Rc(S.type,S.key,S.props,null,p.mode,w),w.ref=Ya(p,_,S),w.return=p,w)}function c(p,_,S,w){return _===null||_.tag!==4||_.stateNode.containerInfo!==S.containerInfo||_.stateNode.implementation!==S.implementation?(_=vd(S,p.mode,w),_.return=p,_):(_=s(_,S.children||[]),_.return=p,_)}function h(p,_,S,w,M){return _===null||_.tag!==7?(_=xr(S,p.mode,w,M),_.return=p,_):(_=s(_,S),_.return=p,_)}function d(p,_,S){if(typeof _=="string"&&_!==""||typeof _=="number")return _=gd(""+_,p.mode,S),_.return=p,_;if(typeof _=="object"&&_!==null){switch(_.$$typeof){case pl:return S=Rc(_.type,_.key,_.props,null,p.mode,S),S.ref=Ya(p,null,_),S.return=p,S;case Qr:return _=vd(_,p.mode,S),_.return=p,_;case Ns:var w=_._init;return d(p,w(_._payload),S)}if(lo(_)||Va(_))return _=xr(_,p.mode,S,null),_.return=p,_;Tl(p,_)}return null}function u(p,_,S,w){var M=_!==null?_.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return M!==null?null:o(p,_,""+S,w);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case pl:return S.key===M?l(p,_,S,w):null;case Qr:return S.key===M?c(p,_,S,w):null;case Ns:return M=S._init,u(p,_,M(S._payload),w)}if(lo(S)||Va(S))return M!==null?null:h(p,_,S,w,null);Tl(p,S)}return null}function f(p,_,S,w,M){if(typeof w=="string"&&w!==""||typeof w=="number")return p=p.get(S)||null,o(_,p,""+w,M);if(typeof w=="object"&&w!==null){switch(w.$$typeof){case pl:return p=p.get(w.key===null?S:w.key)||null,l(_,p,w,M);case Qr:return p=p.get(w.key===null?S:w.key)||null,c(_,p,w,M);case Ns:var E=w._init;return f(p,_,S,E(w._payload),M)}if(lo(w)||Va(w))return p=p.get(S)||null,h(_,p,w,M,null);Tl(_,w)}return null}function v(p,_,S,w){for(var M=null,E=null,x=_,T=_=0,U=null;x!==null&&T<S.length;T++){x.index>T?(U=x,x=null):U=x.sibling;var C=u(p,x,S[T],w);if(C===null){x===null&&(x=U);break}t&&x&&C.alternate===null&&e(p,x),_=r(C,_,T),E===null?M=C:E.sibling=C,E=C,x=U}if(T===S.length)return n(p,x),Et&&ur(p,T),M;if(x===null){for(;T<S.length;T++)x=d(p,S[T],w),x!==null&&(_=r(x,_,T),E===null?M=x:E.sibling=x,E=x);return Et&&ur(p,T),M}for(x=i(p,x);T<S.length;T++)U=f(x,p,T,S[T],w),U!==null&&(t&&U.alternate!==null&&x.delete(U.key===null?T:U.key),_=r(U,_,T),E===null?M=U:E.sibling=U,E=U);return t&&x.forEach(function(O){return e(p,O)}),Et&&ur(p,T),M}function y(p,_,S,w){var M=Va(S);if(typeof M!="function")throw Error(ae(150));if(S=M.call(S),S==null)throw Error(ae(151));for(var E=M=null,x=_,T=_=0,U=null,C=S.next();x!==null&&!C.done;T++,C=S.next()){x.index>T?(U=x,x=null):U=x.sibling;var O=u(p,x,C.value,w);if(O===null){x===null&&(x=U);break}t&&x&&O.alternate===null&&e(p,x),_=r(O,_,T),E===null?M=O:E.sibling=O,E=O,x=U}if(C.done)return n(p,x),Et&&ur(p,T),M;if(x===null){for(;!C.done;T++,C=S.next())C=d(p,C.value,w),C!==null&&(_=r(C,_,T),E===null?M=C:E.sibling=C,E=C);return Et&&ur(p,T),M}for(x=i(p,x);!C.done;T++,C=S.next())C=f(x,p,T,C.value,w),C!==null&&(t&&C.alternate!==null&&x.delete(C.key===null?T:C.key),_=r(C,_,T),E===null?M=C:E.sibling=C,E=C);return t&&x.forEach(function(H){return e(p,H)}),Et&&ur(p,T),M}function g(p,_,S,w){if(typeof S=="object"&&S!==null&&S.type===ea&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case pl:e:{for(var M=S.key,E=_;E!==null;){if(E.key===M){if(M=S.type,M===ea){if(E.tag===7){n(p,E.sibling),_=s(E,S.props.children),_.return=p,p=_;break e}}else if(E.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===Ns&&vg(M)===E.type){n(p,E.sibling),_=s(E,S.props),_.ref=Ya(p,E,S),_.return=p,p=_;break e}n(p,E);break}else e(p,E);E=E.sibling}S.type===ea?(_=xr(S.props.children,p.mode,w,S.key),_.return=p,p=_):(w=Rc(S.type,S.key,S.props,null,p.mode,w),w.ref=Ya(p,_,S),w.return=p,p=w)}return a(p);case Qr:e:{for(E=S.key;_!==null;){if(_.key===E)if(_.tag===4&&_.stateNode.containerInfo===S.containerInfo&&_.stateNode.implementation===S.implementation){n(p,_.sibling),_=s(_,S.children||[]),_.return=p,p=_;break e}else{n(p,_);break}else e(p,_);_=_.sibling}_=vd(S,p.mode,w),_.return=p,p=_}return a(p);case Ns:return E=S._init,g(p,_,E(S._payload),w)}if(lo(S))return v(p,_,S,w);if(Va(S))return y(p,_,S,w);Tl(p,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,_!==null&&_.tag===6?(n(p,_.sibling),_=s(_,S),_.return=p,p=_):(n(p,_),_=gd(S,p.mode,w),_.return=p,p=_),a(p)):n(p,_)}return g}var Ta=z_(!0),H_=z_(!1),qc=er(null),Kc=null,la=null,Ap=null;function Rp(){Ap=la=Kc=null}function Cp(t){var e=qc.current;xt(qc),t._currentValue=e}function Wh(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function ga(t,e){Kc=t,Ap=la=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(In=!0),t.firstContext=null)}function li(t){var e=t._currentValue;if(Ap!==t)if(t={context:t,memoizedValue:e,next:null},la===null){if(Kc===null)throw Error(ae(308));la=t,Kc.dependencies={lanes:0,firstContext:t}}else la=la.next=t;return e}var fr=null;function Pp(t){fr===null?fr=[t]:fr.push(t)}function G_(t,e,n,i){var s=e.interleaved;return s===null?(n.next=n,Pp(e)):(n.next=s.next,s.next=n),e.interleaved=n,vs(t,i)}function vs(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Ls=!1;function Np(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function V_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function hs(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function js(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,it&2){var s=i.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),i.pending=e,vs(t,n)}return s=i.interleaved,s===null?(e.next=e,Pp(i)):(e.next=s.next,s.next=e),i.interleaved=e,vs(t,n)}function Mc(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,gp(t,n)}}function _g(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var s=null,r=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};r===null?s=r=a:r=r.next=a,n=n.next}while(n!==null);r===null?s=r=e:r=r.next=e}else s=r=e;n={baseState:i.baseState,firstBaseUpdate:s,lastBaseUpdate:r,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Zc(t,e,n,i){var s=t.updateQueue;Ls=!1;var r=s.firstBaseUpdate,a=s.lastBaseUpdate,o=s.shared.pending;if(o!==null){s.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?r=c:a.next=c,a=l;var h=t.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==a&&(o===null?h.firstBaseUpdate=c:o.next=c,h.lastBaseUpdate=l))}if(r!==null){var d=s.baseState;a=0,h=c=l=null,o=r;do{var u=o.lane,f=o.eventTime;if((i&u)===u){h!==null&&(h=h.next={eventTime:f,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var v=t,y=o;switch(u=e,f=n,y.tag){case 1:if(v=y.payload,typeof v=="function"){d=v.call(f,d,u);break e}d=v;break e;case 3:v.flags=v.flags&-65537|128;case 0:if(v=y.payload,u=typeof v=="function"?v.call(f,d,u):v,u==null)break e;d=Ct({},d,u);break e;case 2:Ls=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,u=s.effects,u===null?s.effects=[o]:u.push(o))}else f={eventTime:f,lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(c=h=f,l=d):h=h.next=f,a|=u;if(o=o.next,o===null){if(o=s.shared.pending,o===null)break;u=o,o=u.next,u.next=null,s.lastBaseUpdate=u,s.shared.pending=null}}while(!0);if(h===null&&(l=d),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=h,e=s.shared.interleaved,e!==null){s=e;do a|=s.lane,s=s.next;while(s!==e)}else r===null&&(s.shared.lanes=0);wr|=a,t.lanes=a,t.memoizedState=d}}function xg(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],s=i.callback;if(s!==null){if(i.callback=null,i=n,typeof s!="function")throw Error(ae(191,s));s.call(i)}}}var sl={},ji=er(sl),Bo=er(sl),zo=er(sl);function pr(t){if(t===sl)throw Error(ae(174));return t}function Lp(t,e){switch(vt(zo,e),vt(Bo,t),vt(ji,sl),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:wh(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=wh(e,t)}xt(ji),vt(ji,e)}function ba(){xt(ji),xt(Bo),xt(zo)}function W_(t){pr(zo.current);var e=pr(ji.current),n=wh(e,t.type);e!==n&&(vt(Bo,t),vt(ji,n))}function Dp(t){Bo.current===t&&(xt(ji),xt(Bo))}var Tt=er(0);function Jc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var ud=[];function Ip(){for(var t=0;t<ud.length;t++)ud[t]._workInProgressVersionPrimary=null;ud.length=0}var Ec=Ss.ReactCurrentDispatcher,dd=Ss.ReactCurrentBatchConfig,Er=0,Rt=null,Wt=null,en=null,Qc=!1,So=!1,Ho=0,tE=0;function pn(){throw Error(ae(321))}function Up(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Mi(t[n],e[n]))return!1;return!0}function Fp(t,e,n,i,s,r){if(Er=r,Rt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Ec.current=t===null||t.memoizedState===null?rE:aE,t=n(i,s),So){r=0;do{if(So=!1,Ho=0,25<=r)throw Error(ae(301));r+=1,en=Wt=null,e.updateQueue=null,Ec.current=oE,t=n(i,s)}while(So)}if(Ec.current=eu,e=Wt!==null&&Wt.next!==null,Er=0,en=Wt=Rt=null,Qc=!1,e)throw Error(ae(300));return t}function Op(){var t=Ho!==0;return Ho=0,t}function Ii(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return en===null?Rt.memoizedState=en=t:en=en.next=t,en}function ci(){if(Wt===null){var t=Rt.alternate;t=t!==null?t.memoizedState:null}else t=Wt.next;var e=en===null?Rt.memoizedState:en.next;if(e!==null)en=e,Wt=t;else{if(t===null)throw Error(ae(310));Wt=t,t={memoizedState:Wt.memoizedState,baseState:Wt.baseState,baseQueue:Wt.baseQueue,queue:Wt.queue,next:null},en===null?Rt.memoizedState=en=t:en=en.next=t}return en}function Go(t,e){return typeof e=="function"?e(t):e}function hd(t){var e=ci(),n=e.queue;if(n===null)throw Error(ae(311));n.lastRenderedReducer=t;var i=Wt,s=i.baseQueue,r=n.pending;if(r!==null){if(s!==null){var a=s.next;s.next=r.next,r.next=a}i.baseQueue=s=r,n.pending=null}if(s!==null){r=s.next,i=i.baseState;var o=a=null,l=null,c=r;do{var h=c.lane;if((Er&h)===h)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var d={lane:h,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(o=l=d,a=i):l=l.next=d,Rt.lanes|=h,wr|=h}c=c.next}while(c!==null&&c!==r);l===null?a=i:l.next=o,Mi(i,e.memoizedState)||(In=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){s=t;do r=s.lane,Rt.lanes|=r,wr|=r,s=s.next;while(s!==t)}else s===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function fd(t){var e=ci(),n=e.queue;if(n===null)throw Error(ae(311));n.lastRenderedReducer=t;var i=n.dispatch,s=n.pending,r=e.memoizedState;if(s!==null){n.pending=null;var a=s=s.next;do r=t(r,a.action),a=a.next;while(a!==s);Mi(r,e.memoizedState)||(In=!0),e.memoizedState=r,e.baseQueue===null&&(e.baseState=r),n.lastRenderedState=r}return[r,i]}function j_(){}function X_(t,e){var n=Rt,i=ci(),s=e(),r=!Mi(i.memoizedState,s);if(r&&(i.memoizedState=s,In=!0),i=i.queue,kp(q_.bind(null,n,i,t),[t]),i.getSnapshot!==e||r||en!==null&&en.memoizedState.tag&1){if(n.flags|=2048,Vo(9,Y_.bind(null,n,i,s,e),void 0,null),nn===null)throw Error(ae(349));Er&30||$_(n,e,s)}return s}function $_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=Rt.updateQueue,e===null?(e={lastEffect:null,stores:null},Rt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Y_(t,e,n,i){e.value=n,e.getSnapshot=i,K_(e)&&Z_(t)}function q_(t,e,n){return n(function(){K_(e)&&Z_(t)})}function K_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Mi(t,n)}catch{return!0}}function Z_(t){var e=vs(t,1);e!==null&&Si(e,t,1,-1)}function yg(t){var e=Ii();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Go,lastRenderedState:t},e.queue=t,t=t.dispatch=sE.bind(null,Rt,t),[e.memoizedState,t]}function Vo(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=Rt.updateQueue,e===null?(e={lastEffect:null,stores:null},Rt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function J_(){return ci().memoizedState}function wc(t,e,n,i){var s=Ii();Rt.flags|=t,s.memoizedState=Vo(1|e,n,void 0,i===void 0?null:i)}function Ru(t,e,n,i){var s=ci();i=i===void 0?null:i;var r=void 0;if(Wt!==null){var a=Wt.memoizedState;if(r=a.destroy,i!==null&&Up(i,a.deps)){s.memoizedState=Vo(e,n,r,i);return}}Rt.flags|=t,s.memoizedState=Vo(1|e,n,r,i)}function Sg(t,e){return wc(8390656,8,t,e)}function kp(t,e){return Ru(2048,8,t,e)}function Q_(t,e){return Ru(4,2,t,e)}function ex(t,e){return Ru(4,4,t,e)}function tx(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function nx(t,e,n){return n=n!=null?n.concat([t]):null,Ru(4,4,tx.bind(null,e,t),n)}function Bp(){}function ix(t,e){var n=ci();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Up(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function sx(t,e){var n=ci();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Up(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function rx(t,e,n){return Er&21?(Mi(n,e)||(n=u_(),Rt.lanes|=n,wr|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,In=!0),t.memoizedState=n)}function nE(t,e){var n=ut;ut=n!==0&&4>n?n:4,t(!0);var i=dd.transition;dd.transition={};try{t(!1),e()}finally{ut=n,dd.transition=i}}function ax(){return ci().memoizedState}function iE(t,e,n){var i=$s(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},ox(t))lx(e,n);else if(n=G_(t,e,n,i),n!==null){var s=An();Si(n,t,i,s),cx(n,e,i)}}function sE(t,e,n){var i=$s(t),s={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(ox(t))lx(e,s);else{var r=t.alternate;if(t.lanes===0&&(r===null||r.lanes===0)&&(r=e.lastRenderedReducer,r!==null))try{var a=e.lastRenderedState,o=r(a,n);if(s.hasEagerState=!0,s.eagerState=o,Mi(o,a)){var l=e.interleaved;l===null?(s.next=s,Pp(e)):(s.next=l.next,l.next=s),e.interleaved=s;return}}catch{}finally{}n=G_(t,e,s,i),n!==null&&(s=An(),Si(n,t,i,s),cx(n,e,i))}}function ox(t){var e=t.alternate;return t===Rt||e!==null&&e===Rt}function lx(t,e){So=Qc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function cx(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,gp(t,n)}}var eu={readContext:li,useCallback:pn,useContext:pn,useEffect:pn,useImperativeHandle:pn,useInsertionEffect:pn,useLayoutEffect:pn,useMemo:pn,useReducer:pn,useRef:pn,useState:pn,useDebugValue:pn,useDeferredValue:pn,useTransition:pn,useMutableSource:pn,useSyncExternalStore:pn,useId:pn,unstable_isNewReconciler:!1},rE={readContext:li,useCallback:function(t,e){return Ii().memoizedState=[t,e===void 0?null:e],t},useContext:li,useEffect:Sg,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,wc(4194308,4,tx.bind(null,e,t),n)},useLayoutEffect:function(t,e){return wc(4194308,4,t,e)},useInsertionEffect:function(t,e){return wc(4,2,t,e)},useMemo:function(t,e){var n=Ii();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Ii();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=iE.bind(null,Rt,t),[i.memoizedState,t]},useRef:function(t){var e=Ii();return t={current:t},e.memoizedState=t},useState:yg,useDebugValue:Bp,useDeferredValue:function(t){return Ii().memoizedState=t},useTransition:function(){var t=yg(!1),e=t[0];return t=nE.bind(null,t[1]),Ii().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=Rt,s=Ii();if(Et){if(n===void 0)throw Error(ae(407));n=n()}else{if(n=e(),nn===null)throw Error(ae(349));Er&30||$_(i,e,n)}s.memoizedState=n;var r={value:n,getSnapshot:e};return s.queue=r,Sg(q_.bind(null,i,r,t),[t]),i.flags|=2048,Vo(9,Y_.bind(null,i,r,n,e),void 0,null),n},useId:function(){var t=Ii(),e=nn.identifierPrefix;if(Et){var n=os,i=as;n=(i&~(1<<32-yi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Ho++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=tE++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},aE={readContext:li,useCallback:ix,useContext:li,useEffect:kp,useImperativeHandle:nx,useInsertionEffect:Q_,useLayoutEffect:ex,useMemo:sx,useReducer:hd,useRef:J_,useState:function(){return hd(Go)},useDebugValue:Bp,useDeferredValue:function(t){var e=ci();return rx(e,Wt.memoizedState,t)},useTransition:function(){var t=hd(Go)[0],e=ci().memoizedState;return[t,e]},useMutableSource:j_,useSyncExternalStore:X_,useId:ax,unstable_isNewReconciler:!1},oE={readContext:li,useCallback:ix,useContext:li,useEffect:kp,useImperativeHandle:nx,useInsertionEffect:Q_,useLayoutEffect:ex,useMemo:sx,useReducer:fd,useRef:J_,useState:function(){return fd(Go)},useDebugValue:Bp,useDeferredValue:function(t){var e=ci();return Wt===null?e.memoizedState=t:rx(e,Wt.memoizedState,t)},useTransition:function(){var t=fd(Go)[0],e=ci().memoizedState;return[t,e]},useMutableSource:j_,useSyncExternalStore:X_,useId:ax,unstable_isNewReconciler:!1};function gi(t,e){if(t&&t.defaultProps){e=Ct({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function jh(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Ct({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Cu={isMounted:function(t){return(t=t._reactInternals)?Cr(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=An(),s=$s(t),r=hs(i,s);r.payload=e,n!=null&&(r.callback=n),e=js(t,r,s),e!==null&&(Si(e,t,s,i),Mc(e,t,s))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=An(),s=$s(t),r=hs(i,s);r.tag=1,r.payload=e,n!=null&&(r.callback=n),e=js(t,r,s),e!==null&&(Si(e,t,s,i),Mc(e,t,s))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=An(),i=$s(t),s=hs(n,i);s.tag=2,e!=null&&(s.callback=e),e=js(t,s,i),e!==null&&(Si(e,t,i,n),Mc(e,t,i))}};function Mg(t,e,n,i,s,r,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,r,a):e.prototype&&e.prototype.isPureReactComponent?!Uo(n,i)||!Uo(s,r):!0}function ux(t,e,n){var i=!1,s=Ks,r=e.contextType;return typeof r=="object"&&r!==null?r=li(r):(s=On(e)?Sr:xn.current,i=e.contextTypes,r=(i=i!=null)?Ea(t,s):Ks),e=new e(n,r),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Cu,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=s,t.__reactInternalMemoizedMaskedChildContext=r),e}function Eg(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Cu.enqueueReplaceState(e,e.state,null)}function Xh(t,e,n,i){var s=t.stateNode;s.props=n,s.state=t.memoizedState,s.refs={},Np(t);var r=e.contextType;typeof r=="object"&&r!==null?s.context=li(r):(r=On(e)?Sr:xn.current,s.context=Ea(t,r)),s.state=t.memoizedState,r=e.getDerivedStateFromProps,typeof r=="function"&&(jh(t,e,r,n),s.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(e=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),e!==s.state&&Cu.enqueueReplaceState(s,s.state,null),Zc(t,n,s,i),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308)}function Aa(t,e){try{var n="",i=e;do n+=US(i),i=i.return;while(i);var s=n}catch(r){s=`
Error generating stack: `+r.message+`
`+r.stack}return{value:t,source:e,stack:s,digest:null}}function pd(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function $h(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var lE=typeof WeakMap=="function"?WeakMap:Map;function dx(t,e,n){n=hs(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){nu||(nu=!0,sf=i),$h(t,e)},n}function hx(t,e,n){n=hs(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var s=e.value;n.payload=function(){return i(s)},n.callback=function(){$h(t,e)}}var r=t.stateNode;return r!==null&&typeof r.componentDidCatch=="function"&&(n.callback=function(){$h(t,e),typeof i!="function"&&(Xs===null?Xs=new Set([this]):Xs.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function wg(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new lE;var s=new Set;i.set(e,s)}else s=i.get(e),s===void 0&&(s=new Set,i.set(e,s));s.has(n)||(s.add(n),t=ME.bind(null,t,e,n),e.then(t,t))}function Tg(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function bg(t,e,n,i,s){return t.mode&1?(t.flags|=65536,t.lanes=s,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=hs(-1,1),e.tag=2,js(n,e,1))),n.lanes|=1),t)}var cE=Ss.ReactCurrentOwner,In=!1;function wn(t,e,n,i){e.child=t===null?H_(e,null,n,i):Ta(e,t.child,n,i)}function Ag(t,e,n,i,s){n=n.render;var r=e.ref;return ga(e,s),i=Fp(t,e,n,i,r,s),n=Op(),t!==null&&!In?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,_s(t,e,s)):(Et&&n&&wp(e),e.flags|=1,wn(t,e,i,s),e.child)}function Rg(t,e,n,i,s){if(t===null){var r=n.type;return typeof r=="function"&&!$p(r)&&r.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=r,fx(t,e,r,i,s)):(t=Rc(n.type,null,i,e,e.mode,s),t.ref=e.ref,t.return=e,e.child=t)}if(r=t.child,!(t.lanes&s)){var a=r.memoizedProps;if(n=n.compare,n=n!==null?n:Uo,n(a,i)&&t.ref===e.ref)return _s(t,e,s)}return e.flags|=1,t=Ys(r,i),t.ref=e.ref,t.return=e,e.child=t}function fx(t,e,n,i,s){if(t!==null){var r=t.memoizedProps;if(Uo(r,i)&&t.ref===e.ref)if(In=!1,e.pendingProps=i=r,(t.lanes&s)!==0)t.flags&131072&&(In=!0);else return e.lanes=t.lanes,_s(t,e,s)}return Yh(t,e,n,i,s)}function px(t,e,n){var i=e.pendingProps,s=i.children,r=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},vt(ua,Hn),Hn|=n;else{if(!(n&1073741824))return t=r!==null?r.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,vt(ua,Hn),Hn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=r!==null?r.baseLanes:n,vt(ua,Hn),Hn|=i}else r!==null?(i=r.baseLanes|n,e.memoizedState=null):i=n,vt(ua,Hn),Hn|=i;return wn(t,e,s,n),e.child}function mx(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Yh(t,e,n,i,s){var r=On(n)?Sr:xn.current;return r=Ea(e,r),ga(e,s),n=Fp(t,e,n,i,r,s),i=Op(),t!==null&&!In?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,_s(t,e,s)):(Et&&i&&wp(e),e.flags|=1,wn(t,e,n,s),e.child)}function Cg(t,e,n,i,s){if(On(n)){var r=!0;Xc(e)}else r=!1;if(ga(e,s),e.stateNode===null)Tc(t,e),ux(e,n,i),Xh(e,n,i,s),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,c=n.contextType;typeof c=="object"&&c!==null?c=li(c):(c=On(n)?Sr:xn.current,c=Ea(e,c));var h=n.getDerivedStateFromProps,d=typeof h=="function"||typeof a.getSnapshotBeforeUpdate=="function";d||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==c)&&Eg(e,a,i,c),Ls=!1;var u=e.memoizedState;a.state=u,Zc(e,i,a,s),l=e.memoizedState,o!==i||u!==l||Fn.current||Ls?(typeof h=="function"&&(jh(e,n,h,i),l=e.memoizedState),(o=Ls||Mg(e,n,o,i,u,l,c))?(d||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=c,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,V_(t,e),o=e.memoizedProps,c=e.type===e.elementType?o:gi(e.type,o),a.props=c,d=e.pendingProps,u=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=li(l):(l=On(n)?Sr:xn.current,l=Ea(e,l));var f=n.getDerivedStateFromProps;(h=typeof f=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==d||u!==l)&&Eg(e,a,i,l),Ls=!1,u=e.memoizedState,a.state=u,Zc(e,i,a,s);var v=e.memoizedState;o!==d||u!==v||Fn.current||Ls?(typeof f=="function"&&(jh(e,n,f,i),v=e.memoizedState),(c=Ls||Mg(e,n,c,i,u,v,l)||!1)?(h||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,v,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,v,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=v),a.props=i,a.state=v,a.context=l,i=c):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),i=!1)}return qh(t,e,n,i,r,s)}function qh(t,e,n,i,s,r){mx(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return s&&pg(e,n,!1),_s(t,e,r);i=e.stateNode,cE.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=Ta(e,t.child,null,r),e.child=Ta(e,null,o,r)):wn(t,e,o,r),e.memoizedState=i.state,s&&pg(e,n,!0),e.child}function gx(t){var e=t.stateNode;e.pendingContext?fg(t,e.pendingContext,e.pendingContext!==e.context):e.context&&fg(t,e.context,!1),Lp(t,e.containerInfo)}function Pg(t,e,n,i,s){return wa(),bp(s),e.flags|=256,wn(t,e,n,i),e.child}var Kh={dehydrated:null,treeContext:null,retryLane:0};function Zh(t){return{baseLanes:t,cachePool:null,transitions:null}}function vx(t,e,n){var i=e.pendingProps,s=Tt.current,r=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(s&2)!==0),o?(r=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(s|=1),vt(Tt,s&1),t===null)return Vh(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,r?(i=e.mode,r=e.child,a={mode:"hidden",children:a},!(i&1)&&r!==null?(r.childLanes=0,r.pendingProps=a):r=Lu(a,i,0,null),t=xr(t,i,n,null),r.return=e,t.return=e,r.sibling=t,e.child=r,e.child.memoizedState=Zh(n),e.memoizedState=Kh,t):zp(e,a));if(s=t.memoizedState,s!==null&&(o=s.dehydrated,o!==null))return uE(t,e,a,i,o,s,n);if(r){r=i.fallback,a=e.mode,s=t.child,o=s.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==s?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Ys(s,l),i.subtreeFlags=s.subtreeFlags&14680064),o!==null?r=Ys(o,r):(r=xr(r,a,n,null),r.flags|=2),r.return=e,i.return=e,i.sibling=r,e.child=i,i=r,r=e.child,a=t.child.memoizedState,a=a===null?Zh(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},r.memoizedState=a,r.childLanes=t.childLanes&~n,e.memoizedState=Kh,i}return r=t.child,t=r.sibling,i=Ys(r,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function zp(t,e){return e=Lu({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function bl(t,e,n,i){return i!==null&&bp(i),Ta(e,t.child,null,n),t=zp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function uE(t,e,n,i,s,r,a){if(n)return e.flags&256?(e.flags&=-257,i=pd(Error(ae(422))),bl(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(r=i.fallback,s=e.mode,i=Lu({mode:"visible",children:i.children},s,0,null),r=xr(r,s,a,null),r.flags|=2,i.return=e,r.return=e,i.sibling=r,e.child=i,e.mode&1&&Ta(e,t.child,null,a),e.child.memoizedState=Zh(a),e.memoizedState=Kh,r);if(!(e.mode&1))return bl(t,e,a,null);if(s.data==="$!"){if(i=s.nextSibling&&s.nextSibling.dataset,i)var o=i.dgst;return i=o,r=Error(ae(419)),i=pd(r,i,void 0),bl(t,e,a,i)}if(o=(a&t.childLanes)!==0,In||o){if(i=nn,i!==null){switch(a&-a){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=s&(i.suspendedLanes|a)?0:s,s!==0&&s!==r.retryLane&&(r.retryLane=s,vs(t,s),Si(i,t,s,-1))}return Xp(),i=pd(Error(ae(421))),bl(t,e,a,i)}return s.data==="$?"?(e.flags|=128,e.child=t.child,e=EE.bind(null,t),s._reactRetry=e,null):(t=r.treeContext,jn=Ws(s.nextSibling),Xn=e,Et=!0,_i=null,t!==null&&(ii[si++]=as,ii[si++]=os,ii[si++]=Mr,as=t.id,os=t.overflow,Mr=e),e=zp(e,i.children),e.flags|=4096,e)}function Ng(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Wh(t.return,e,n)}function md(t,e,n,i,s){var r=t.memoizedState;r===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:s}:(r.isBackwards=e,r.rendering=null,r.renderingStartTime=0,r.last=i,r.tail=n,r.tailMode=s)}function _x(t,e,n){var i=e.pendingProps,s=i.revealOrder,r=i.tail;if(wn(t,e,i.children,n),i=Tt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&Ng(t,n,e);else if(t.tag===19)Ng(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(vt(Tt,i),!(e.mode&1))e.memoizedState=null;else switch(s){case"forwards":for(n=e.child,s=null;n!==null;)t=n.alternate,t!==null&&Jc(t)===null&&(s=n),n=n.sibling;n=s,n===null?(s=e.child,e.child=null):(s=n.sibling,n.sibling=null),md(e,!1,s,n,r);break;case"backwards":for(n=null,s=e.child,e.child=null;s!==null;){if(t=s.alternate,t!==null&&Jc(t)===null){e.child=s;break}t=s.sibling,s.sibling=n,n=s,s=t}md(e,!0,n,null,r);break;case"together":md(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Tc(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function _s(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),wr|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(ae(153));if(e.child!==null){for(t=e.child,n=Ys(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Ys(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function dE(t,e,n){switch(e.tag){case 3:gx(e),wa();break;case 5:W_(e);break;case 1:On(e.type)&&Xc(e);break;case 4:Lp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,s=e.memoizedProps.value;vt(qc,i._currentValue),i._currentValue=s;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(vt(Tt,Tt.current&1),e.flags|=128,null):n&e.child.childLanes?vx(t,e,n):(vt(Tt,Tt.current&1),t=_s(t,e,n),t!==null?t.sibling:null);vt(Tt,Tt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return _x(t,e,n);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),vt(Tt,Tt.current),i)break;return null;case 22:case 23:return e.lanes=0,px(t,e,n)}return _s(t,e,n)}var xx,Jh,yx,Sx;xx=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Jh=function(){};yx=function(t,e,n,i){var s=t.memoizedProps;if(s!==i){t=e.stateNode,pr(ji.current);var r=null;switch(n){case"input":s=yh(t,s),i=yh(t,i),r=[];break;case"select":s=Ct({},s,{value:void 0}),i=Ct({},i,{value:void 0}),r=[];break;case"textarea":s=Eh(t,s),i=Eh(t,i),r=[];break;default:typeof s.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Wc)}Th(n,i);var a;n=null;for(c in s)if(!i.hasOwnProperty(c)&&s.hasOwnProperty(c)&&s[c]!=null)if(c==="style"){var o=s[c];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Ro.hasOwnProperty(c)?r||(r=[]):(r=r||[]).push(c,null));for(c in i){var l=i[c];if(o=s!=null?s[c]:void 0,i.hasOwnProperty(c)&&l!==o&&(l!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(r||(r=[]),r.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(r=r||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(r=r||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Ro.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&_t("scroll",t),r||o===l||(r=[])):(r=r||[]).push(c,l))}n&&(r=r||[]).push("style",n);var c=r;(e.updateQueue=c)&&(e.flags|=4)}};Sx=function(t,e,n,i){n!==i&&(e.flags|=4)};function qa(t,e){if(!Et)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function mn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var s=t.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags&14680064,i|=s.flags&14680064,s.return=t,s=s.sibling;else for(s=t.child;s!==null;)n|=s.lanes|s.childLanes,i|=s.subtreeFlags,i|=s.flags,s.return=t,s=s.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function hE(t,e,n){var i=e.pendingProps;switch(Tp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return mn(e),null;case 1:return On(e.type)&&jc(),mn(e),null;case 3:return i=e.stateNode,ba(),xt(Fn),xt(xn),Ip(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(wl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,_i!==null&&(of(_i),_i=null))),Jh(t,e),mn(e),null;case 5:Dp(e);var s=pr(zo.current);if(n=e.type,t!==null&&e.stateNode!=null)yx(t,e,n,i,s),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(ae(166));return mn(e),null}if(t=pr(ji.current),wl(e)){i=e.stateNode,n=e.type;var r=e.memoizedProps;switch(i[ki]=e,i[ko]=r,t=(e.mode&1)!==0,n){case"dialog":_t("cancel",i),_t("close",i);break;case"iframe":case"object":case"embed":_t("load",i);break;case"video":case"audio":for(s=0;s<uo.length;s++)_t(uo[s],i);break;case"source":_t("error",i);break;case"img":case"image":case"link":_t("error",i),_t("load",i);break;case"details":_t("toggle",i);break;case"input":zm(i,r),_t("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!r.multiple},_t("invalid",i);break;case"textarea":Gm(i,r),_t("invalid",i)}Th(n,r),s=null;for(var a in r)if(r.hasOwnProperty(a)){var o=r[a];a==="children"?typeof o=="string"?i.textContent!==o&&(r.suppressHydrationWarning!==!0&&El(i.textContent,o,t),s=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(r.suppressHydrationWarning!==!0&&El(i.textContent,o,t),s=["children",""+o]):Ro.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&_t("scroll",i)}switch(n){case"input":ml(i),Hm(i,r,!0);break;case"textarea":ml(i),Vm(i);break;case"select":case"option":break;default:typeof r.onClick=="function"&&(i.onclick=Wc)}i=s,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=s.nodeType===9?s:s.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=qv(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[ki]=e,t[ko]=i,xx(t,e,!1,!1),e.stateNode=t;e:{switch(a=bh(n,i),n){case"dialog":_t("cancel",t),_t("close",t),s=i;break;case"iframe":case"object":case"embed":_t("load",t),s=i;break;case"video":case"audio":for(s=0;s<uo.length;s++)_t(uo[s],t);s=i;break;case"source":_t("error",t),s=i;break;case"img":case"image":case"link":_t("error",t),_t("load",t),s=i;break;case"details":_t("toggle",t),s=i;break;case"input":zm(t,i),s=yh(t,i),_t("invalid",t);break;case"option":s=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},s=Ct({},i,{value:void 0}),_t("invalid",t);break;case"textarea":Gm(t,i),s=Eh(t,i),_t("invalid",t);break;default:s=i}Th(n,s),o=s;for(r in o)if(o.hasOwnProperty(r)){var l=o[r];r==="style"?Jv(t,l):r==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&Kv(t,l)):r==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Co(t,l):typeof l=="number"&&Co(t,""+l):r!=="suppressContentEditableWarning"&&r!=="suppressHydrationWarning"&&r!=="autoFocus"&&(Ro.hasOwnProperty(r)?l!=null&&r==="onScroll"&&_t("scroll",t):l!=null&&up(t,r,l,a))}switch(n){case"input":ml(t),Hm(t,i,!1);break;case"textarea":ml(t),Vm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+qs(i.value));break;case"select":t.multiple=!!i.multiple,r=i.value,r!=null?ha(t,!!i.multiple,r,!1):i.defaultValue!=null&&ha(t,!!i.multiple,i.defaultValue,!0);break;default:typeof s.onClick=="function"&&(t.onclick=Wc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return mn(e),null;case 6:if(t&&e.stateNode!=null)Sx(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(ae(166));if(n=pr(zo.current),pr(ji.current),wl(e)){if(i=e.stateNode,n=e.memoizedProps,i[ki]=e,(r=i.nodeValue!==n)&&(t=Xn,t!==null))switch(t.tag){case 3:El(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&El(i.nodeValue,n,(t.mode&1)!==0)}r&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[ki]=e,e.stateNode=i}return mn(e),null;case 13:if(xt(Tt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Et&&jn!==null&&e.mode&1&&!(e.flags&128))B_(),wa(),e.flags|=98560,r=!1;else if(r=wl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!r)throw Error(ae(318));if(r=e.memoizedState,r=r!==null?r.dehydrated:null,!r)throw Error(ae(317));r[ki]=e}else wa(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;mn(e),r=!1}else _i!==null&&(of(_i),_i=null),r=!0;if(!r)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Tt.current&1?Xt===0&&(Xt=3):Xp())),e.updateQueue!==null&&(e.flags|=4),mn(e),null);case 4:return ba(),Jh(t,e),t===null&&Fo(e.stateNode.containerInfo),mn(e),null;case 10:return Cp(e.type._context),mn(e),null;case 17:return On(e.type)&&jc(),mn(e),null;case 19:if(xt(Tt),r=e.memoizedState,r===null)return mn(e),null;if(i=(e.flags&128)!==0,a=r.rendering,a===null)if(i)qa(r,!1);else{if(Xt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=Jc(t),a!==null){for(e.flags|=128,qa(r,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)r=n,t=i,r.flags&=14680066,a=r.alternate,a===null?(r.childLanes=0,r.lanes=t,r.child=null,r.subtreeFlags=0,r.memoizedProps=null,r.memoizedState=null,r.updateQueue=null,r.dependencies=null,r.stateNode=null):(r.childLanes=a.childLanes,r.lanes=a.lanes,r.child=a.child,r.subtreeFlags=0,r.deletions=null,r.memoizedProps=a.memoizedProps,r.memoizedState=a.memoizedState,r.updateQueue=a.updateQueue,r.type=a.type,t=a.dependencies,r.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return vt(Tt,Tt.current&1|2),e.child}t=t.sibling}r.tail!==null&&Ut()>Ra&&(e.flags|=128,i=!0,qa(r,!1),e.lanes=4194304)}else{if(!i)if(t=Jc(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),qa(r,!0),r.tail===null&&r.tailMode==="hidden"&&!a.alternate&&!Et)return mn(e),null}else 2*Ut()-r.renderingStartTime>Ra&&n!==1073741824&&(e.flags|=128,i=!0,qa(r,!1),e.lanes=4194304);r.isBackwards?(a.sibling=e.child,e.child=a):(n=r.last,n!==null?n.sibling=a:e.child=a,r.last=a)}return r.tail!==null?(e=r.tail,r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ut(),e.sibling=null,n=Tt.current,vt(Tt,i?n&1|2:n&1),e):(mn(e),null);case 22:case 23:return jp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Hn&1073741824&&(mn(e),e.subtreeFlags&6&&(e.flags|=8192)):mn(e),null;case 24:return null;case 25:return null}throw Error(ae(156,e.tag))}function fE(t,e){switch(Tp(e),e.tag){case 1:return On(e.type)&&jc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ba(),xt(Fn),xt(xn),Ip(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Dp(e),null;case 13:if(xt(Tt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(ae(340));wa()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return xt(Tt),null;case 4:return ba(),null;case 10:return Cp(e.type._context),null;case 22:case 23:return jp(),null;case 24:return null;default:return null}}var Al=!1,_n=!1,pE=typeof WeakSet=="function"?WeakSet:Set,be=null;function ca(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Nt(t,e,i)}else n.current=null}function Qh(t,e,n){try{n()}catch(i){Nt(t,e,i)}}var Lg=!1;function mE(t,e){if(Fh=Hc,t=b_(),Ep(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var s=i.anchorOffset,r=i.focusNode;i=i.focusOffset;try{n.nodeType,r.nodeType}catch{n=null;break e}var a=0,o=-1,l=-1,c=0,h=0,d=t,u=null;t:for(;;){for(var f;d!==n||s!==0&&d.nodeType!==3||(o=a+s),d!==r||i!==0&&d.nodeType!==3||(l=a+i),d.nodeType===3&&(a+=d.nodeValue.length),(f=d.firstChild)!==null;)u=d,d=f;for(;;){if(d===t)break t;if(u===n&&++c===s&&(o=a),u===r&&++h===i&&(l=a),(f=d.nextSibling)!==null)break;d=u,u=d.parentNode}d=f}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Oh={focusedElem:t,selectionRange:n},Hc=!1,be=e;be!==null;)if(e=be,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,be=t;else for(;be!==null;){e=be;try{var v=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(v!==null){var y=v.memoizedProps,g=v.memoizedState,p=e.stateNode,_=p.getSnapshotBeforeUpdate(e.elementType===e.type?y:gi(e.type,y),g);p.__reactInternalSnapshotBeforeUpdate=_}break;case 3:var S=e.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(ae(163))}}catch(w){Nt(e,e.return,w)}if(t=e.sibling,t!==null){t.return=e.return,be=t;break}be=e.return}return v=Lg,Lg=!1,v}function Mo(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var s=i=i.next;do{if((s.tag&t)===t){var r=s.destroy;s.destroy=void 0,r!==void 0&&Qh(e,n,r)}s=s.next}while(s!==i)}}function Pu(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function ef(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function Mx(t){var e=t.alternate;e!==null&&(t.alternate=null,Mx(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[ki],delete e[ko],delete e[zh],delete e[ZM],delete e[JM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Ex(t){return t.tag===5||t.tag===3||t.tag===4}function Dg(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Ex(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function tf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Wc));else if(i!==4&&(t=t.child,t!==null))for(tf(t,e,n),t=t.sibling;t!==null;)tf(t,e,n),t=t.sibling}function nf(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(nf(t,e,n),t=t.sibling;t!==null;)nf(t,e,n),t=t.sibling}var on=null,vi=!1;function ws(t,e,n){for(n=n.child;n!==null;)wx(t,e,n),n=n.sibling}function wx(t,e,n){if(Wi&&typeof Wi.onCommitFiberUnmount=="function")try{Wi.onCommitFiberUnmount(Mu,n)}catch{}switch(n.tag){case 5:_n||ca(n,e);case 6:var i=on,s=vi;on=null,ws(t,e,n),on=i,vi=s,on!==null&&(vi?(t=on,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):on.removeChild(n.stateNode));break;case 18:on!==null&&(vi?(t=on,n=n.stateNode,t.nodeType===8?ld(t.parentNode,n):t.nodeType===1&&ld(t,n),Do(t)):ld(on,n.stateNode));break;case 4:i=on,s=vi,on=n.stateNode.containerInfo,vi=!0,ws(t,e,n),on=i,vi=s;break;case 0:case 11:case 14:case 15:if(!_n&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){s=i=i.next;do{var r=s,a=r.destroy;r=r.tag,a!==void 0&&(r&2||r&4)&&Qh(n,e,a),s=s.next}while(s!==i)}ws(t,e,n);break;case 1:if(!_n&&(ca(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){Nt(n,e,o)}ws(t,e,n);break;case 21:ws(t,e,n);break;case 22:n.mode&1?(_n=(i=_n)||n.memoizedState!==null,ws(t,e,n),_n=i):ws(t,e,n);break;default:ws(t,e,n)}}function Ig(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new pE),e.forEach(function(i){var s=wE.bind(null,t,i);n.has(i)||(n.add(i),i.then(s,s))})}}function di(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var s=n[i];try{var r=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:on=o.stateNode,vi=!1;break e;case 3:on=o.stateNode.containerInfo,vi=!0;break e;case 4:on=o.stateNode.containerInfo,vi=!0;break e}o=o.return}if(on===null)throw Error(ae(160));wx(r,a,s),on=null,vi=!1;var l=s.alternate;l!==null&&(l.return=null),s.return=null}catch(c){Nt(s,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Tx(e,t),e=e.sibling}function Tx(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(di(e,t),Ai(t),i&4){try{Mo(3,t,t.return),Pu(3,t)}catch(y){Nt(t,t.return,y)}try{Mo(5,t,t.return)}catch(y){Nt(t,t.return,y)}}break;case 1:di(e,t),Ai(t),i&512&&n!==null&&ca(n,n.return);break;case 5:if(di(e,t),Ai(t),i&512&&n!==null&&ca(n,n.return),t.flags&32){var s=t.stateNode;try{Co(s,"")}catch(y){Nt(t,t.return,y)}}if(i&4&&(s=t.stateNode,s!=null)){var r=t.memoizedProps,a=n!==null?n.memoizedProps:r,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&r.type==="radio"&&r.name!=null&&$v(s,r),bh(o,a);var c=bh(o,r);for(a=0;a<l.length;a+=2){var h=l[a],d=l[a+1];h==="style"?Jv(s,d):h==="dangerouslySetInnerHTML"?Kv(s,d):h==="children"?Co(s,d):up(s,h,d,c)}switch(o){case"input":Sh(s,r);break;case"textarea":Yv(s,r);break;case"select":var u=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!r.multiple;var f=r.value;f!=null?ha(s,!!r.multiple,f,!1):u!==!!r.multiple&&(r.defaultValue!=null?ha(s,!!r.multiple,r.defaultValue,!0):ha(s,!!r.multiple,r.multiple?[]:"",!1))}s[ko]=r}catch(y){Nt(t,t.return,y)}}break;case 6:if(di(e,t),Ai(t),i&4){if(t.stateNode===null)throw Error(ae(162));s=t.stateNode,r=t.memoizedProps;try{s.nodeValue=r}catch(y){Nt(t,t.return,y)}}break;case 3:if(di(e,t),Ai(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Do(e.containerInfo)}catch(y){Nt(t,t.return,y)}break;case 4:di(e,t),Ai(t);break;case 13:di(e,t),Ai(t),s=t.child,s.flags&8192&&(r=s.memoizedState!==null,s.stateNode.isHidden=r,!r||s.alternate!==null&&s.alternate.memoizedState!==null||(Vp=Ut())),i&4&&Ig(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(_n=(c=_n)||h,di(e,t),_n=c):di(e,t),Ai(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!h&&t.mode&1)for(be=t,h=t.child;h!==null;){for(d=be=h;be!==null;){switch(u=be,f=u.child,u.tag){case 0:case 11:case 14:case 15:Mo(4,u,u.return);break;case 1:ca(u,u.return);var v=u.stateNode;if(typeof v.componentWillUnmount=="function"){i=u,n=u.return;try{e=i,v.props=e.memoizedProps,v.state=e.memoizedState,v.componentWillUnmount()}catch(y){Nt(i,n,y)}}break;case 5:ca(u,u.return);break;case 22:if(u.memoizedState!==null){Fg(d);continue}}f!==null?(f.return=u,be=f):Fg(d)}h=h.sibling}e:for(h=null,d=t;;){if(d.tag===5){if(h===null){h=d;try{s=d.stateNode,c?(r=s.style,typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"):(o=d.stateNode,l=d.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=Zv("display",a))}catch(y){Nt(t,t.return,y)}}}else if(d.tag===6){if(h===null)try{d.stateNode.nodeValue=c?"":d.memoizedProps}catch(y){Nt(t,t.return,y)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===t)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===t)break e;for(;d.sibling===null;){if(d.return===null||d.return===t)break e;h===d&&(h=null),d=d.return}h===d&&(h=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:di(e,t),Ai(t),i&4&&Ig(t);break;case 21:break;default:di(e,t),Ai(t)}}function Ai(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(Ex(n)){var i=n;break e}n=n.return}throw Error(ae(160))}switch(i.tag){case 5:var s=i.stateNode;i.flags&32&&(Co(s,""),i.flags&=-33);var r=Dg(t);nf(t,r,s);break;case 3:case 4:var a=i.stateNode.containerInfo,o=Dg(t);tf(t,o,a);break;default:throw Error(ae(161))}}catch(l){Nt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function gE(t,e,n){be=t,bx(t)}function bx(t,e,n){for(var i=(t.mode&1)!==0;be!==null;){var s=be,r=s.child;if(s.tag===22&&i){var a=s.memoizedState!==null||Al;if(!a){var o=s.alternate,l=o!==null&&o.memoizedState!==null||_n;o=Al;var c=_n;if(Al=a,(_n=l)&&!c)for(be=s;be!==null;)a=be,l=a.child,a.tag===22&&a.memoizedState!==null?Og(s):l!==null?(l.return=a,be=l):Og(s);for(;r!==null;)be=r,bx(r),r=r.sibling;be=s,Al=o,_n=c}Ug(t)}else s.subtreeFlags&8772&&r!==null?(r.return=s,be=r):Ug(t)}}function Ug(t){for(;be!==null;){var e=be;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:_n||Pu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!_n)if(n===null)i.componentDidMount();else{var s=e.elementType===e.type?n.memoizedProps:gi(e.type,n.memoizedProps);i.componentDidUpdate(s,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var r=e.updateQueue;r!==null&&xg(e,r,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}xg(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var h=c.memoizedState;if(h!==null){var d=h.dehydrated;d!==null&&Do(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(ae(163))}_n||e.flags&512&&ef(e)}catch(u){Nt(e,e.return,u)}}if(e===t){be=null;break}if(n=e.sibling,n!==null){n.return=e.return,be=n;break}be=e.return}}function Fg(t){for(;be!==null;){var e=be;if(e===t){be=null;break}var n=e.sibling;if(n!==null){n.return=e.return,be=n;break}be=e.return}}function Og(t){for(;be!==null;){var e=be;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Pu(4,e)}catch(l){Nt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var s=e.return;try{i.componentDidMount()}catch(l){Nt(e,s,l)}}var r=e.return;try{ef(e)}catch(l){Nt(e,r,l)}break;case 5:var a=e.return;try{ef(e)}catch(l){Nt(e,a,l)}}}catch(l){Nt(e,e.return,l)}if(e===t){be=null;break}var o=e.sibling;if(o!==null){o.return=e.return,be=o;break}be=e.return}}var vE=Math.ceil,tu=Ss.ReactCurrentDispatcher,Hp=Ss.ReactCurrentOwner,oi=Ss.ReactCurrentBatchConfig,it=0,nn=null,zt=null,un=0,Hn=0,ua=er(0),Xt=0,Wo=null,wr=0,Nu=0,Gp=0,Eo=null,Dn=null,Vp=0,Ra=1/0,is=null,nu=!1,sf=null,Xs=null,Rl=!1,ks=null,iu=0,wo=0,rf=null,bc=-1,Ac=0;function An(){return it&6?Ut():bc!==-1?bc:bc=Ut()}function $s(t){return t.mode&1?it&2&&un!==0?un&-un:eE.transition!==null?(Ac===0&&(Ac=u_()),Ac):(t=ut,t!==0||(t=window.event,t=t===void 0?16:v_(t.type)),t):1}function Si(t,e,n,i){if(50<wo)throw wo=0,rf=null,Error(ae(185));tl(t,n,i),(!(it&2)||t!==nn)&&(t===nn&&(!(it&2)&&(Nu|=n),Xt===4&&Is(t,un)),kn(t,i),n===1&&it===0&&!(e.mode&1)&&(Ra=Ut()+500,Au&&tr()))}function kn(t,e){var n=t.callbackNode;eM(t,e);var i=zc(t,t===nn?un:0);if(i===0)n!==null&&Xm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Xm(n),e===1)t.tag===0?QM(kg.bind(null,t)):F_(kg.bind(null,t)),qM(function(){!(it&6)&&tr()}),n=null;else{switch(d_(i)){case 1:n=mp;break;case 4:n=l_;break;case 16:n=Bc;break;case 536870912:n=c_;break;default:n=Bc}n=Ix(n,Ax.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function Ax(t,e){if(bc=-1,Ac=0,it&6)throw Error(ae(327));var n=t.callbackNode;if(va()&&t.callbackNode!==n)return null;var i=zc(t,t===nn?un:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=su(t,i);else{e=i;var s=it;it|=2;var r=Cx();(nn!==t||un!==e)&&(is=null,Ra=Ut()+500,_r(t,e));do try{yE();break}catch(o){Rx(t,o)}while(!0);Rp(),tu.current=r,it=s,zt!==null?e=0:(nn=null,un=0,e=Xt)}if(e!==0){if(e===2&&(s=Nh(t),s!==0&&(i=s,e=af(t,s))),e===1)throw n=Wo,_r(t,0),Is(t,i),kn(t,Ut()),n;if(e===6)Is(t,i);else{if(s=t.current.alternate,!(i&30)&&!_E(s)&&(e=su(t,i),e===2&&(r=Nh(t),r!==0&&(i=r,e=af(t,r))),e===1))throw n=Wo,_r(t,0),Is(t,i),kn(t,Ut()),n;switch(t.finishedWork=s,t.finishedLanes=i,e){case 0:case 1:throw Error(ae(345));case 2:dr(t,Dn,is);break;case 3:if(Is(t,i),(i&130023424)===i&&(e=Vp+500-Ut(),10<e)){if(zc(t,0)!==0)break;if(s=t.suspendedLanes,(s&i)!==i){An(),t.pingedLanes|=t.suspendedLanes&s;break}t.timeoutHandle=Bh(dr.bind(null,t,Dn,is),e);break}dr(t,Dn,is);break;case 4:if(Is(t,i),(i&4194240)===i)break;for(e=t.eventTimes,s=-1;0<i;){var a=31-yi(i);r=1<<a,a=e[a],a>s&&(s=a),i&=~r}if(i=s,i=Ut()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*vE(i/1960))-i,10<i){t.timeoutHandle=Bh(dr.bind(null,t,Dn,is),i);break}dr(t,Dn,is);break;case 5:dr(t,Dn,is);break;default:throw Error(ae(329))}}}return kn(t,Ut()),t.callbackNode===n?Ax.bind(null,t):null}function af(t,e){var n=Eo;return t.current.memoizedState.isDehydrated&&(_r(t,e).flags|=256),t=su(t,e),t!==2&&(e=Dn,Dn=n,e!==null&&of(e)),t}function of(t){Dn===null?Dn=t:Dn.push.apply(Dn,t)}function _E(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var s=n[i],r=s.getSnapshot;s=s.value;try{if(!Mi(r(),s))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Is(t,e){for(e&=~Gp,e&=~Nu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-yi(e),i=1<<n;t[n]=-1,e&=~i}}function kg(t){if(it&6)throw Error(ae(327));va();var e=zc(t,0);if(!(e&1))return kn(t,Ut()),null;var n=su(t,e);if(t.tag!==0&&n===2){var i=Nh(t);i!==0&&(e=i,n=af(t,i))}if(n===1)throw n=Wo,_r(t,0),Is(t,e),kn(t,Ut()),n;if(n===6)throw Error(ae(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,dr(t,Dn,is),kn(t,Ut()),null}function Wp(t,e){var n=it;it|=1;try{return t(e)}finally{it=n,it===0&&(Ra=Ut()+500,Au&&tr())}}function Tr(t){ks!==null&&ks.tag===0&&!(it&6)&&va();var e=it;it|=1;var n=oi.transition,i=ut;try{if(oi.transition=null,ut=1,t)return t()}finally{ut=i,oi.transition=n,it=e,!(it&6)&&tr()}}function jp(){Hn=ua.current,xt(ua)}function _r(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,YM(n)),zt!==null)for(n=zt.return;n!==null;){var i=n;switch(Tp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&jc();break;case 3:ba(),xt(Fn),xt(xn),Ip();break;case 5:Dp(i);break;case 4:ba();break;case 13:xt(Tt);break;case 19:xt(Tt);break;case 10:Cp(i.type._context);break;case 22:case 23:jp()}n=n.return}if(nn=t,zt=t=Ys(t.current,null),un=Hn=e,Xt=0,Wo=null,Gp=Nu=wr=0,Dn=Eo=null,fr!==null){for(e=0;e<fr.length;e++)if(n=fr[e],i=n.interleaved,i!==null){n.interleaved=null;var s=i.next,r=n.pending;if(r!==null){var a=r.next;r.next=s,i.next=a}n.pending=i}fr=null}return t}function Rx(t,e){do{var n=zt;try{if(Rp(),Ec.current=eu,Qc){for(var i=Rt.memoizedState;i!==null;){var s=i.queue;s!==null&&(s.pending=null),i=i.next}Qc=!1}if(Er=0,en=Wt=Rt=null,So=!1,Ho=0,Hp.current=null,n===null||n.return===null){Xt=1,Wo=e,zt=null;break}e:{var r=t,a=n.return,o=n,l=e;if(e=un,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,h=o,d=h.tag;if(!(h.mode&1)&&(d===0||d===11||d===15)){var u=h.alternate;u?(h.updateQueue=u.updateQueue,h.memoizedState=u.memoizedState,h.lanes=u.lanes):(h.updateQueue=null,h.memoizedState=null)}var f=Tg(a);if(f!==null){f.flags&=-257,bg(f,a,o,r,e),f.mode&1&&wg(r,c,e),e=f,l=c;var v=e.updateQueue;if(v===null){var y=new Set;y.add(l),e.updateQueue=y}else v.add(l);break e}else{if(!(e&1)){wg(r,c,e),Xp();break e}l=Error(ae(426))}}else if(Et&&o.mode&1){var g=Tg(a);if(g!==null){!(g.flags&65536)&&(g.flags|=256),bg(g,a,o,r,e),bp(Aa(l,o));break e}}r=l=Aa(l,o),Xt!==4&&(Xt=2),Eo===null?Eo=[r]:Eo.push(r),r=a;do{switch(r.tag){case 3:r.flags|=65536,e&=-e,r.lanes|=e;var p=dx(r,l,e);_g(r,p);break e;case 1:o=l;var _=r.type,S=r.stateNode;if(!(r.flags&128)&&(typeof _.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(Xs===null||!Xs.has(S)))){r.flags|=65536,e&=-e,r.lanes|=e;var w=hx(r,o,e);_g(r,w);break e}}r=r.return}while(r!==null)}Nx(n)}catch(M){e=M,zt===n&&n!==null&&(zt=n=n.return);continue}break}while(!0)}function Cx(){var t=tu.current;return tu.current=eu,t===null?eu:t}function Xp(){(Xt===0||Xt===3||Xt===2)&&(Xt=4),nn===null||!(wr&268435455)&&!(Nu&268435455)||Is(nn,un)}function su(t,e){var n=it;it|=2;var i=Cx();(nn!==t||un!==e)&&(is=null,_r(t,e));do try{xE();break}catch(s){Rx(t,s)}while(!0);if(Rp(),it=n,tu.current=i,zt!==null)throw Error(ae(261));return nn=null,un=0,Xt}function xE(){for(;zt!==null;)Px(zt)}function yE(){for(;zt!==null&&!jS();)Px(zt)}function Px(t){var e=Dx(t.alternate,t,Hn);t.memoizedProps=t.pendingProps,e===null?Nx(t):zt=e,Hp.current=null}function Nx(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=fE(n,e),n!==null){n.flags&=32767,zt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Xt=6,zt=null;return}}else if(n=hE(n,e,Hn),n!==null){zt=n;return}if(e=e.sibling,e!==null){zt=e;return}zt=e=t}while(e!==null);Xt===0&&(Xt=5)}function dr(t,e,n){var i=ut,s=oi.transition;try{oi.transition=null,ut=1,SE(t,e,n,i)}finally{oi.transition=s,ut=i}return null}function SE(t,e,n,i){do va();while(ks!==null);if(it&6)throw Error(ae(327));n=t.finishedWork;var s=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(ae(177));t.callbackNode=null,t.callbackPriority=0;var r=n.lanes|n.childLanes;if(tM(t,r),t===nn&&(zt=nn=null,un=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||Rl||(Rl=!0,Ix(Bc,function(){return va(),null})),r=(n.flags&15990)!==0,n.subtreeFlags&15990||r){r=oi.transition,oi.transition=null;var a=ut;ut=1;var o=it;it|=4,Hp.current=null,mE(t,n),Tx(n,t),HM(Oh),Hc=!!Fh,Oh=Fh=null,t.current=n,gE(n),XS(),it=o,ut=a,oi.transition=r}else t.current=n;if(Rl&&(Rl=!1,ks=t,iu=s),r=t.pendingLanes,r===0&&(Xs=null),qS(n.stateNode),kn(t,Ut()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)s=e[n],i(s.value,{componentStack:s.stack,digest:s.digest});if(nu)throw nu=!1,t=sf,sf=null,t;return iu&1&&t.tag!==0&&va(),r=t.pendingLanes,r&1?t===rf?wo++:(wo=0,rf=t):wo=0,tr(),null}function va(){if(ks!==null){var t=d_(iu),e=oi.transition,n=ut;try{if(oi.transition=null,ut=16>t?16:t,ks===null)var i=!1;else{if(t=ks,ks=null,iu=0,it&6)throw Error(ae(331));var s=it;for(it|=4,be=t.current;be!==null;){var r=be,a=r.child;if(be.flags&16){var o=r.deletions;if(o!==null){for(var l=0;l<o.length;l++){var c=o[l];for(be=c;be!==null;){var h=be;switch(h.tag){case 0:case 11:case 15:Mo(8,h,r)}var d=h.child;if(d!==null)d.return=h,be=d;else for(;be!==null;){h=be;var u=h.sibling,f=h.return;if(Mx(h),h===c){be=null;break}if(u!==null){u.return=f,be=u;break}be=f}}}var v=r.alternate;if(v!==null){var y=v.child;if(y!==null){v.child=null;do{var g=y.sibling;y.sibling=null,y=g}while(y!==null)}}be=r}}if(r.subtreeFlags&2064&&a!==null)a.return=r,be=a;else e:for(;be!==null;){if(r=be,r.flags&2048)switch(r.tag){case 0:case 11:case 15:Mo(9,r,r.return)}var p=r.sibling;if(p!==null){p.return=r.return,be=p;break e}be=r.return}}var _=t.current;for(be=_;be!==null;){a=be;var S=a.child;if(a.subtreeFlags&2064&&S!==null)S.return=a,be=S;else e:for(a=_;be!==null;){if(o=be,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Pu(9,o)}}catch(M){Nt(o,o.return,M)}if(o===a){be=null;break e}var w=o.sibling;if(w!==null){w.return=o.return,be=w;break e}be=o.return}}if(it=s,tr(),Wi&&typeof Wi.onPostCommitFiberRoot=="function")try{Wi.onPostCommitFiberRoot(Mu,t)}catch{}i=!0}return i}finally{ut=n,oi.transition=e}}return!1}function Bg(t,e,n){e=Aa(n,e),e=dx(t,e,1),t=js(t,e,1),e=An(),t!==null&&(tl(t,1,e),kn(t,e))}function Nt(t,e,n){if(t.tag===3)Bg(t,t,n);else for(;e!==null;){if(e.tag===3){Bg(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Xs===null||!Xs.has(i))){t=Aa(n,t),t=hx(e,t,1),e=js(e,t,1),t=An(),e!==null&&(tl(e,1,t),kn(e,t));break}}e=e.return}}function ME(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=An(),t.pingedLanes|=t.suspendedLanes&n,nn===t&&(un&n)===n&&(Xt===4||Xt===3&&(un&130023424)===un&&500>Ut()-Vp?_r(t,0):Gp|=n),kn(t,e)}function Lx(t,e){e===0&&(t.mode&1?(e=_l,_l<<=1,!(_l&130023424)&&(_l=4194304)):e=1);var n=An();t=vs(t,e),t!==null&&(tl(t,e,n),kn(t,n))}function EE(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Lx(t,n)}function wE(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,s=t.memoizedState;s!==null&&(n=s.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(ae(314))}i!==null&&i.delete(e),Lx(t,n)}var Dx;Dx=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Fn.current)In=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return In=!1,dE(t,e,n);In=!!(t.flags&131072)}else In=!1,Et&&e.flags&1048576&&O_(e,Yc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;Tc(t,e),t=e.pendingProps;var s=Ea(e,xn.current);ga(e,n),s=Fp(null,e,i,t,s,n);var r=Op();return e.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,On(i)?(r=!0,Xc(e)):r=!1,e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,Np(e),s.updater=Cu,e.stateNode=s,s._reactInternals=e,Xh(e,i,t,n),e=qh(null,e,i,!0,r,n)):(e.tag=0,Et&&r&&wp(e),wn(null,e,s,n),e=e.child),e;case 16:i=e.elementType;e:{switch(Tc(t,e),t=e.pendingProps,s=i._init,i=s(i._payload),e.type=i,s=e.tag=bE(i),t=gi(i,t),s){case 0:e=Yh(null,e,i,t,n);break e;case 1:e=Cg(null,e,i,t,n);break e;case 11:e=Ag(null,e,i,t,n);break e;case 14:e=Rg(null,e,i,gi(i.type,t),n);break e}throw Error(ae(306,i,""))}return e;case 0:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:gi(i,s),Yh(t,e,i,s,n);case 1:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:gi(i,s),Cg(t,e,i,s,n);case 3:e:{if(gx(e),t===null)throw Error(ae(387));i=e.pendingProps,r=e.memoizedState,s=r.element,V_(t,e),Zc(e,i,null,n);var a=e.memoizedState;if(i=a.element,r.isDehydrated)if(r={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=r,e.memoizedState=r,e.flags&256){s=Aa(Error(ae(423)),e),e=Pg(t,e,i,n,s);break e}else if(i!==s){s=Aa(Error(ae(424)),e),e=Pg(t,e,i,n,s);break e}else for(jn=Ws(e.stateNode.containerInfo.firstChild),Xn=e,Et=!0,_i=null,n=H_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(wa(),i===s){e=_s(t,e,n);break e}wn(t,e,i,n)}e=e.child}return e;case 5:return W_(e),t===null&&Vh(e),i=e.type,s=e.pendingProps,r=t!==null?t.memoizedProps:null,a=s.children,kh(i,s)?a=null:r!==null&&kh(i,r)&&(e.flags|=32),mx(t,e),wn(t,e,a,n),e.child;case 6:return t===null&&Vh(e),null;case 13:return vx(t,e,n);case 4:return Lp(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Ta(e,null,i,n):wn(t,e,i,n),e.child;case 11:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:gi(i,s),Ag(t,e,i,s,n);case 7:return wn(t,e,e.pendingProps,n),e.child;case 8:return wn(t,e,e.pendingProps.children,n),e.child;case 12:return wn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,s=e.pendingProps,r=e.memoizedProps,a=s.value,vt(qc,i._currentValue),i._currentValue=a,r!==null)if(Mi(r.value,a)){if(r.children===s.children&&!Fn.current){e=_s(t,e,n);break e}}else for(r=e.child,r!==null&&(r.return=e);r!==null;){var o=r.dependencies;if(o!==null){a=r.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(r.tag===1){l=hs(-1,n&-n),l.tag=2;var c=r.updateQueue;if(c!==null){c=c.shared;var h=c.pending;h===null?l.next=l:(l.next=h.next,h.next=l),c.pending=l}}r.lanes|=n,l=r.alternate,l!==null&&(l.lanes|=n),Wh(r.return,n,e),o.lanes|=n;break}l=l.next}}else if(r.tag===10)a=r.type===e.type?null:r.child;else if(r.tag===18){if(a=r.return,a===null)throw Error(ae(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),Wh(a,n,e),a=r.sibling}else a=r.child;if(a!==null)a.return=r;else for(a=r;a!==null;){if(a===e){a=null;break}if(r=a.sibling,r!==null){r.return=a.return,a=r;break}a=a.return}r=a}wn(t,e,s.children,n),e=e.child}return e;case 9:return s=e.type,i=e.pendingProps.children,ga(e,n),s=li(s),i=i(s),e.flags|=1,wn(t,e,i,n),e.child;case 14:return i=e.type,s=gi(i,e.pendingProps),s=gi(i.type,s),Rg(t,e,i,s,n);case 15:return fx(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,s=e.pendingProps,s=e.elementType===i?s:gi(i,s),Tc(t,e),e.tag=1,On(i)?(t=!0,Xc(e)):t=!1,ga(e,n),ux(e,i,s),Xh(e,i,s,n),qh(null,e,i,!0,t,n);case 19:return _x(t,e,n);case 22:return px(t,e,n)}throw Error(ae(156,e.tag))};function Ix(t,e){return o_(t,e)}function TE(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ai(t,e,n,i){return new TE(t,e,n,i)}function $p(t){return t=t.prototype,!(!t||!t.isReactComponent)}function bE(t){if(typeof t=="function")return $p(t)?1:0;if(t!=null){if(t=t.$$typeof,t===hp)return 11;if(t===fp)return 14}return 2}function Ys(t,e){var n=t.alternate;return n===null?(n=ai(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Rc(t,e,n,i,s,r){var a=2;if(i=t,typeof t=="function")$p(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case ea:return xr(n.children,s,r,e);case dp:a=8,s|=8;break;case gh:return t=ai(12,n,e,s|2),t.elementType=gh,t.lanes=r,t;case vh:return t=ai(13,n,e,s),t.elementType=vh,t.lanes=r,t;case _h:return t=ai(19,n,e,s),t.elementType=_h,t.lanes=r,t;case Wv:return Lu(n,s,r,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Gv:a=10;break e;case Vv:a=9;break e;case hp:a=11;break e;case fp:a=14;break e;case Ns:a=16,i=null;break e}throw Error(ae(130,t==null?t:typeof t,""))}return e=ai(a,n,e,s),e.elementType=t,e.type=i,e.lanes=r,e}function xr(t,e,n,i){return t=ai(7,t,i,e),t.lanes=n,t}function Lu(t,e,n,i){return t=ai(22,t,i,e),t.elementType=Wv,t.lanes=n,t.stateNode={isHidden:!1},t}function gd(t,e,n){return t=ai(6,t,null,e),t.lanes=n,t}function vd(t,e,n){return e=ai(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function AE(t,e,n,i,s){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Zu(0),this.expirationTimes=Zu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Zu(0),this.identifierPrefix=i,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function Yp(t,e,n,i,s,r,a,o,l){return t=new AE(t,e,n,o,l),e===1?(e=1,r===!0&&(e|=8)):e=0,r=ai(3,null,null,e),t.current=r,r.stateNode=t,r.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Np(r),t}function RE(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Qr,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function Ux(t){if(!t)return Ks;t=t._reactInternals;e:{if(Cr(t)!==t||t.tag!==1)throw Error(ae(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(On(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(ae(171))}if(t.tag===1){var n=t.type;if(On(n))return U_(t,n,e)}return e}function Fx(t,e,n,i,s,r,a,o,l){return t=Yp(n,i,!0,t,s,r,a,o,l),t.context=Ux(null),n=t.current,i=An(),s=$s(n),r=hs(i,s),r.callback=e??null,js(n,r,s),t.current.lanes=s,tl(t,s,i),kn(t,i),t}function Du(t,e,n,i){var s=e.current,r=An(),a=$s(s);return n=Ux(n),e.context===null?e.context=n:e.pendingContext=n,e=hs(r,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=js(s,e,a),t!==null&&(Si(t,s,a,r),Mc(t,s,a)),a}function ru(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function zg(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function qp(t,e){zg(t,e),(t=t.alternate)&&zg(t,e)}function CE(){return null}var Ox=typeof reportError=="function"?reportError:function(t){console.error(t)};function Kp(t){this._internalRoot=t}Iu.prototype.render=Kp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(ae(409));Du(t,e,null,null)};Iu.prototype.unmount=Kp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Tr(function(){Du(null,t,null,null)}),e[gs]=null}};function Iu(t){this._internalRoot=t}Iu.prototype.unstable_scheduleHydration=function(t){if(t){var e=p_();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Ds.length&&e!==0&&e<Ds[n].priority;n++);Ds.splice(n,0,t),n===0&&g_(t)}};function Zp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Uu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Hg(){}function PE(t,e,n,i,s){if(s){if(typeof i=="function"){var r=i;i=function(){var c=ru(a);r.call(c)}}var a=Fx(e,i,t,0,null,!1,!1,"",Hg);return t._reactRootContainer=a,t[gs]=a.current,Fo(t.nodeType===8?t.parentNode:t),Tr(),a}for(;s=t.lastChild;)t.removeChild(s);if(typeof i=="function"){var o=i;i=function(){var c=ru(l);o.call(c)}}var l=Yp(t,0,!1,null,null,!1,!1,"",Hg);return t._reactRootContainer=l,t[gs]=l.current,Fo(t.nodeType===8?t.parentNode:t),Tr(function(){Du(e,l,n,i)}),l}function Fu(t,e,n,i,s){var r=n._reactRootContainer;if(r){var a=r;if(typeof s=="function"){var o=s;s=function(){var l=ru(a);o.call(l)}}Du(e,a,t,s)}else a=PE(n,e,t,s,i);return ru(a)}h_=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=co(e.pendingLanes);n!==0&&(gp(e,n|1),kn(e,Ut()),!(it&6)&&(Ra=Ut()+500,tr()))}break;case 13:Tr(function(){var i=vs(t,1);if(i!==null){var s=An();Si(i,t,1,s)}}),qp(t,1)}};vp=function(t){if(t.tag===13){var e=vs(t,134217728);if(e!==null){var n=An();Si(e,t,134217728,n)}qp(t,134217728)}};f_=function(t){if(t.tag===13){var e=$s(t),n=vs(t,e);if(n!==null){var i=An();Si(n,t,e,i)}qp(t,e)}};p_=function(){return ut};m_=function(t,e){var n=ut;try{return ut=t,e()}finally{ut=n}};Rh=function(t,e,n){switch(e){case"input":if(Sh(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var s=bu(i);if(!s)throw Error(ae(90));Xv(i),Sh(i,s)}}}break;case"textarea":Yv(t,n);break;case"select":e=n.value,e!=null&&ha(t,!!n.multiple,e,!1)}};t_=Wp;n_=Tr;var NE={usingClientEntryPoint:!1,Events:[il,sa,bu,Qv,e_,Wp]},Ka={findFiberByHostInstance:hr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},LE={bundleType:Ka.bundleType,version:Ka.version,rendererPackageName:Ka.rendererPackageName,rendererConfig:Ka.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:Ss.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=r_(t),t===null?null:t.stateNode},findFiberByHostInstance:Ka.findFiberByHostInstance||CE,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Cl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Cl.isDisabled&&Cl.supportsFiber)try{Mu=Cl.inject(LE),Wi=Cl}catch{}}qn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=NE;qn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Zp(e))throw Error(ae(200));return RE(t,e,null,n)};qn.createRoot=function(t,e){if(!Zp(t))throw Error(ae(299));var n=!1,i="",s=Ox;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=Yp(t,1,!1,null,null,n,!1,i,s),t[gs]=e.current,Fo(t.nodeType===8?t.parentNode:t),new Kp(e)};qn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(ae(188)):(t=Object.keys(t).join(","),Error(ae(268,t)));return t=r_(e),t=t===null?null:t.stateNode,t};qn.flushSync=function(t){return Tr(t)};qn.hydrate=function(t,e,n){if(!Uu(e))throw Error(ae(200));return Fu(null,t,e,!0,n)};qn.hydrateRoot=function(t,e,n){if(!Zp(t))throw Error(ae(405));var i=n!=null&&n.hydratedSources||null,s=!1,r="",a=Ox;if(n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=Fx(e,null,t,1,n??null,s,!1,r,a),t[gs]=e.current,Fo(t),i)for(t=0;t<i.length;t++)n=i[t],s=n._getVersion,s=s(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,s]:e.mutableSourceEagerHydrationData.push(n,s);return new Iu(e)};qn.render=function(t,e,n){if(!Uu(e))throw Error(ae(200));return Fu(null,t,e,!1,n)};qn.unmountComponentAtNode=function(t){if(!Uu(t))throw Error(ae(40));return t._reactRootContainer?(Tr(function(){Fu(null,null,t,!1,function(){t._reactRootContainer=null,t[gs]=null})}),!0):!1};qn.unstable_batchedUpdates=Wp;qn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Uu(n))throw Error(ae(200));if(t==null||t._reactInternals===void 0)throw Error(ae(38));return Fu(t,e,n,!1,i)};qn.version="18.3.1-next-f1338f8080-20240426";function kx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(kx)}catch(t){console.error(t)}}kx(),kv.exports=qn;var DE=kv.exports,Bx,Gg=DE;Bx=Gg.createRoot,Gg.hydrateRoot;const ls=2e4,zx={uiScale:1,telemetryFirst:!0,smooth:!0,showHud:!0,leftW:270,rightW:350,bottomH:230,showLeft:!0,showRight:!0,showBottom:!0,rateFull:5,linkFx:!0,realistic:!1,clouds:!0,barOpacity:0,satStable:!1},Hx="sc1.ui.";function Pl(t,e){try{const n=localStorage.getItem(Hx+t);return n===null?e:JSON.parse(n)}catch{return e}}function au(t,e){try{localStorage.setItem(Hx+t,JSON.stringify(e))}catch{}}const D={connected:!1,schema:null,entities:new Map,params:new Map,channels:new Map,state:null,slow:null,events:[],selected:"sc",hovered:null,truthView:!0,chartChannels:Pl("chart",["eps.soc","thermal.t.battery","eps.p_net"]),naming:Pl("naming","id"),page:"live",overlay:"none",xray:!1,fieldLines:!1,bottomTall:Pl("bottomTall",!1),settings:{...zx,...Pl("settings",{})},tempAbsolute:!1,view:"orbit",recvAt:0,ops:null,opsAvailable:null,version:0,history:{met:new Float64Array(ls),t:new Float64Array(ls),v:[],len:0,head:0,width:0}},lf=new Set;let _d=!1;function Ei(){D.version++,!_d&&(_d=!0,requestAnimationFrame(()=>{_d=!1,lf.forEach(t=>t())}))}function Gx(t){return lf.add(t),()=>lf.delete(t)}function IE(t){return ye.useSyncExternalStore(Gx,()=>t(D))}function Ot(){return ye.useSyncExternalStore(Gx,()=>D.version)}function Jp(t){D.selected=t,Ei()}function cf(t){D.hovered!==t&&(D.hovered=t,Ei())}function Vg(t){D.truthView=t,Ei()}function uf(t){D.chartChannels=t,au("chart",t),Ei()}function Hi(t){Object.assign(D,t),t.naming&&au("naming",t.naming),t.bottomTall!==void 0&&au("bottomTall",t.bottomTall),Ei()}function jt(t){D.settings={...D.settings,...t},au("settings",D.settings),Ei()}function Wg(t){D.tempAbsolute=t,Ei()}function jg(t,e){D.ops=t,D.opsAvailable=e,Ei()}function bt(t){const e=D.channels.get(t),n=D.state;if(!e||!n)return null;const i=[];for(let s=0;s<e.size;s++)i.push(n.v[e.offset+s]??NaN);return i}function me(t){const e=bt(t);return e?e[0]:NaN}let mr=null,UE=0;const df=new Map;function FE(){return`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws`}function Vx(){mr=new WebSocket(FE()),mr.onopen=()=>{D.connected=!0,Ei()},mr.onclose=()=>{D.connected=!1,Ei(),setTimeout(Vx,1e3)},mr.onmessage=t=>OE(JSON.parse(t.data))}function xd(t){return new Promise(e=>{if(!mr||mr.readyState!==WebSocket.OPEN){e({ok:!1,error:"not connected"});return}const n=++UE;df.set(n,e),mr.send(JSON.stringify({...t,req:n}))})}const wi={setParam:(t,e)=>xd({type:"set_param",id:t,value:e}),control:t=>xd({type:"control",...t}),restart:(t={})=>xd({type:"restart",overrides:t})};function OE(t){switch(t.type){case"schema":{D.schema=t,D.entities=new Map(t.entities.map(n=>[n.id,n])),D.params=new Map(t.params.map(n=>[n.id,n])),D.channels=new Map(t.channels.map(n=>[n.id,n]));const e=D.history;e.width=t.tm_length,e.v=[];for(let n=0;n<t.tm_length;n++)e.v.push(new Float32Array(ls));e.len=0,e.head=0;break}case"state":{const e=D.state;e&&e.mission_id!==t.mission_id&&(D.history.len=0,D.events=[]),D.state=t,D.recvAt=performance.now(),kE(t);break}case"slow":D.slow=t,t.ops!==void 0&&(D.ops=t.ops??null,D.opsAvailable=!!t.ops);break;case"events":D.events=D.events.concat(t.events).slice(-2e3);break;case"params":for(const e of t.params)D.params.set(e.id,e);D.params=new Map(D.params);break;case"ack":{const e=df.get(t.req);df.delete(t.req),e==null||e(t);break}}Ei()}function kE(t){const e=D.history;if(e.width!==t.v.length)return;const n=e.len?e.met[(e.head-1+ls)%ls]:-1/0;if(t.met!==n){t.met<n&&(e.len=0),e.met[e.head]=t.met,e.t[e.head]=t.t;for(let i=0;i<e.width;i++)e.v[i][e.head]=t.v[i]??NaN;e.head=(e.head+1)%ls,e.len=Math.min(e.len+1,ls)}}function Wx(t,e=-1/0){const n=D.history;for(let i=0;i<n.len;i++){const s=(n.head-n.len+i+ls)%ls;n.met[s]>=e&&t(s,n.met[s])}}async function Tn(t,e,n){const i=await fetch(e,{method:t,headers:n!==void 0?{"Content-Type":"application/json"}:void 0,body:n!==void 0?JSON.stringify(n):void 0});if(!i.ok){let s=`${i.status}`;try{s=(await i.json()).detail??s}catch{}throw new Error(s)}return await i.json()}function BE({onClose:t}){Ot();const e=D.settings,n=(i,s,r)=>m.jsxs("label",{className:"set-row",title:r,children:[m.jsx("input",{type:"checkbox",checked:!!e[i],onChange:a=>jt({[i]:a.target.checked})})," ",s]});return m.jsxs("div",{className:"settings",onMouseLeave:t,children:[m.jsx("div",{className:"pgroup-name",children:"SETTINGS"}),m.jsxs("label",{className:"set-row",title:"Scales the whole interface",children:["UI size",m.jsx("input",{type:"range",min:.7,max:1.6,step:.05,value:e.uiScale,onChange:i=>jt({uiScale:+i.target.value})}),m.jsxs("span",{className:"num",children:[Math.round(e.uiScale*100)," %"]})]}),m.jsx("div",{className:"set-sub",children:"LAYOUT"}),n("showLeft","Left bar (systems)","Show or hide the left bar"),n("showRight","Right bar (inspector)","Show or hide the inspector"),n("showBottom","Bottom bar","Show or hide the bottom bar"),m.jsxs("label",{className:"set-row",title:"Translucent bars: the 3D view extends behind them",children:["Bar background",m.jsxs("select",{className:"vt-select",value:e.barOpacity,onChange:i=>jt({barOpacity:+i.target.value}),children:[m.jsx("option",{value:0,children:"opaque (off)"}),m.jsx("option",{value:.7,children:"70 %"}),m.jsx("option",{value:.5,children:"50 %"}),m.jsx("option",{value:.2,children:"20 %"})]})]}),m.jsx("div",{className:"dim set-note",children:"Drag a bar edge to resize it; double-click the edge for the default size."}),m.jsx("div",{className:"set-sub",children:"INSPECTOR"}),n("telemetryFirst","Telemetry above parameters","Order of the inspector sections"),m.jsxs("label",{className:"set-row",title:"Variable ids (eps.soc) or plain names everywhere",children:["Names",m.jsxs("select",{className:"vt-select",value:D.naming,onChange:i=>Hi({naming:i.target.value}),children:[m.jsx("option",{value:"name",children:"plain names"}),m.jsx("option",{value:"id",children:"variable ids"})]})]}),m.jsx("div",{className:"set-sub",children:"3D VIEWS"}),n("smooth","Smooth motion","Interpolate position, attitude and Earth rotation between telemetry snapshots"),n("showHud","Show HUD boxes","Readout boxes in the 3D views (each can also be collapsed)"),n("realistic","Realistic Earth (off = map)","Realistic: day map, night lights and haze from the textures in assets/; off: map look (also in the view toolbar)"),n("clouds","Clouds (realistic look)","Cloud layer"),n("linkFx","Animated radio link","Moving dots on the link line: downlink and uplink data flow"),m.jsxs("label",{className:"set-row",title:"Body rate drawn as a half-circle arc",children:["Rotation arc full scale",m.jsx("input",{className:"pinput set-num",type:"number",min:.1,step:.5,value:e.rateFull,onChange:i=>+i.target.value>0&&jt({rateFull:+i.target.value})})," °/s"]}),m.jsx("button",{className:"btn wide",onClick:()=>jt({...zx}),children:"RESET SETTINGS"})]})}const zE=Date.UTC(2e3,0,1,12,0,0);function HE(t){return new Date(zE+t*1e3)}function bn(t,e=!0){const n=HE(t).toISOString();return e?n.slice(0,19).replace("T"," "):n.slice(11,19)}function Ca(t){const e=t<0?"-":"+";t=Math.abs(t);const n=Math.floor(t/86400),i=Math.floor(t%86400/3600),s=Math.floor(t%3600/60),r=Math.floor(t%60);return`${e}${String(n).padStart(3,"0")}d ${_a(i)}:${_a(s)}:${_a(r)}`}function Zs(t){if(!isFinite(t))return"--";t=Math.max(0,t);const e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=Math.floor(t%60);return e>0?`${e}h${_a(n)}m`:`${_a(n)}:${_a(i)}`}function _a(t){return String(t).padStart(2,"0")}function et(t,e=4){if(t==null||!isFinite(t))return"—";const n=Math.abs(t);if(n!==0&&(n>=1e6||n<.001))return t.toExponential(Math.max(0,e-2));const i=n>=1e3?0:n>=100?1:n>=10?2:3;return t.toFixed(Math.min(i,e))}function Xg(t){return isFinite(t)?String(+t.toPrecision(6)):"—"}const jo=(t,e,n)=>t*e+n,$g=(t,e,n)=>(t-n)/e;function yd(t,e=t.value){return t.type==="float"?Xg(jo(e,t.scale,t.offset)):t.type==="vec"?e.map(n=>Xg(jo(n,t.scale,t.offset))).join(", "):String(e)}function Yg(t,e){var n;return t.kind==="bool"?e?"YES":"NO":t.kind==="enum"?((n=t.enum)==null?void 0:n[Math.round(e)])??String(e):et(jo(e,t.scale,t.disp_offset))}const at=180/Math.PI,ho=273.15,GE=["zp","zm","yp","ym","xp","xm","wing_xp","wing_xm","battery","obc","radio","camera","vat","frame","antenna"],cs=t=>{var n;const e=(n=D.params.get(t))==null?void 0:n.value;return typeof e=="number"?e:null};function Qp(t){const e=cs(`limits.t_${t}_min`),n=cs(`limits.t_${t}_max`);if(e===null||n===null)return null;const i={min:e-ho,max:n-ho};if(t==="battery"){const s=cs("limits.t_battery_chg_min"),r=cs("limits.t_battery_chg_max");s!==null&&r!==null&&(i.chgMin=s-ho,i.chgMax=r-ho)}return i}function VE(t){const e=t.match(/^thermal\.t\.(\w+)$/)??(t==="thermal.t_batt"?[t,"battery"]:null);if(e){const n=Qp(e[1]);if(!n)return[];const i=[[n.min,"min",2],[n.max,"max",2]];return n.chgMin!==void 0&&i.push([n.chgMin,"chg min",1],[n.chgMax,"chg max",1]),i}if(t==="eps.soc"){const n=cs("limits.soc_min");return n===null?[]:[[n*100,"low",2]]}if(t==="comms.margin"||t==="comms.margin_fast"||t==="comms.ul_margin"){const n=cs("limits.margin_min");return n===null?[]:[[n,"min",2]]}return[]}function Ba(t,e,n=me("gs.in_view")>.5){if(!isFinite(e))return 0;const i=t.match(/^thermal\.t\.(\w+)$/)??(t==="thermal.t_batt"?[t,"battery"]:null);if(i){const s=Qp(i[1]);if(!s)return 0;const r=e-ho,a=cs("limits.warn_band")??5;return r<s.min||r>s.max?2:r<s.min+a||r>s.max-a||s.chgMin!==void 0&&(r<s.chgMin||r>s.chgMax)?1:0}if(t==="eps.soc"){const s=cs("limits.soc_min");return s===null?0:e<s?2:e<s+.1?1:0}if(t==="comms.margin"){const s=cs("limits.margin_min");return s===null||!n?0:e<s?2:e<s+3?1:0}return 0}const jx=()=>[...GE.map(t=>`thermal.t.${t}`),"eps.soc","comms.margin"];function WE(t){let e=0;for(const n of jx()){const i=D.channels.get(n);if(!i||i.entity!==t)continue;const s=Ba(n,me(n));s>e&&(e=s)}return e}function jE(){const t=[];for(const e of jx()){if(!D.channels.has(e))continue;const n=Ba(e,me(e));n&&t.push({id:e,level:n})}return t}function XE(){Ot();const t=jE();return{red:t.filter(e=>e.level===2).length,amber:t.filter(e=>e.level===1).length,text:t.map(e=>`${e.level===2?"ALARM":"warn"}: ${e.id}`).join(`
`)}}const Ou=t=>t===2?"lv-red":t===1?"lv-amber":"",$E=["ok","warn","dark"],YE=[["live","LIVE"],["params","PARAMS"],["research","RESEARCH"]];function qE(){var v,y,g,p;Ot();const t=D.state,e=((v=D.schema)==null?void 0:v.warp_steps)??[1,10,100,1e3],n=Math.round(me("env.eclipse")),i=["SUNLIT","PENUMBRA","UMBRA"][n]??"—",s=me("gs.in_view")>.5,r=me("gs.el")*at,a=me("gs.next_aos_in"),o=me("env.sun_fraction"),l=((g=(y=D.channels.get("adcs.mode"))==null?void 0:y.enum)==null?void 0:g[Math.round(me("adcs.mode"))])??"—",c=D.ops?((p=D.ops.modes.find(_=>_.id===D.ops.mode))==null?void 0:p.name)??D.ops.mode:null,h=XE(),[d,u]=ye.useState(!1),f=D.settings;return m.jsxs("header",{className:"top",children:[m.jsxs("div",{className:"tb-left",children:[m.jsxs("div",{className:"tb-group warp first",children:[m.jsx("button",{className:"btn play"+(t!=null&&t.paused?" paused":""),title:"Pause / resume",onClick:()=>wi.control({paused:!(t!=null&&t.paused)}),children:t!=null&&t.paused?"▶ RUN":"❚❚ PAUSE"}),m.jsx("div",{className:"warp-steps",children:e.map(_=>m.jsx("button",{className:"btn step"+((t==null?void 0:t.warp)===_?" on":""),onClick:()=>wi.control({warp:_}),children:_>=1e3?`${_/1e3}k`:_},_))}),m.jsxs("div",{className:"achieved"+(t!=null&&t.lagging?" lag":""),title:"Achieved warp (1 s window)",children:[m.jsx("label",{children:"ACH"}),m.jsxs("span",{className:"num",children:[t?t.warp_achieved.toFixed(t.warp_achieved<10?1:0):"—","×"]})]})]}),m.jsxs("div",{className:"tb-group utc",children:[m.jsx("label",{children:"UTC"}),m.jsx("span",{className:"num big",children:t?bn(t.t):"—"})]}),m.jsxs("div",{className:"tb-group",title:t?`UTC ${bn(t.t)}`:"",children:[m.jsx("label",{children:"MET"}),m.jsx("span",{className:"num big",children:t?Ca(t.met):"—"})]}),m.jsxs("div",{className:"badge "+($E[n]??""),title:`Sun fraction ${(o*100).toFixed(0)} %`,children:[m.jsx("span",{className:"dot"}),i]}),m.jsxs("div",{className:"badge "+(s?"ok":""),title:"Ground station Gliwice",children:[m.jsx("span",{className:"dot"}),s?`AOS EL ${r.toFixed(0)}°`:`LOS · AOS ${Zs(a)}`]}),m.jsx("div",{className:"badge",title:c?"Spacecraft mode (sequencer)":"Active ADCS mode (no sequencer connected)",children:c?`MODE ${c.toUpperCase()}`:`ADCS ${l.toUpperCase()}`}),h.red+h.amber>0&&m.jsxs("div",{className:"badge "+(h.red?"alarm":"warn"),title:h.text,children:[m.jsx("span",{className:"dot"}),h.red?`${h.red} ALARM`:`${h.amber} WARN`]})]}),m.jsxs("div",{className:"tb-right",children:[m.jsx("div",{className:"seg",title:"Page",children:YE.map(([_,S])=>m.jsx("button",{className:D.page===_?"on":"",onClick:()=>Hi({page:_}),children:S},_))}),m.jsxs("div",{className:"seg",title:"Show variable ids or natural-language names",children:[m.jsx("button",{className:D.naming==="id"?"on":"",onClick:()=>Hi({naming:"id"}),children:"ID"}),m.jsx("button",{className:D.naming==="name"?"on":"",onClick:()=>Hi({naming:"name"}),children:"NAME"})]}),m.jsxs("div",{className:"seg",title:"Show / hide the left, bottom and right bars",children:[m.jsx("button",{className:f.showLeft?"on":"",onClick:()=>jt({showLeft:!f.showLeft}),title:"Left bar",children:"◧"}),m.jsx("button",{className:f.showBottom?"on":"",onClick:()=>jt({showBottom:!f.showBottom}),title:"Bottom bar",children:"⬓"}),m.jsx("button",{className:f.showRight?"on":"",onClick:()=>jt({showRight:!f.showRight}),title:"Right bar",children:"◨"})]}),m.jsxs("div",{className:"settings-anchor",children:[m.jsx("button",{className:"btn gear"+(d?" on":""),title:"Settings",onClick:()=>u(!d),children:"⚙"}),d&&m.jsx(BE,{onClose:()=>u(!1)})]}),m.jsx("span",{className:"brand-mark",title:"SpaceCoffee-1 mission simulator"}),m.jsx("div",{className:"conn "+(D.connected?"ok":"bad"),title:D.connected?"connected":"disconnected"})]})]})}const KE={spacecraft:"◇",group:"▤",face:"▭",wing:"◿",antenna:"⌇",subsystem:"▣",mppt:"⊡",groundstation:"⊥",orbit:"◯",environment:"☼",mission:"◷"};function ZE(){Ot();const t=[...D.entities.values()],e=new Map;for(const n of t){const i=n.parent??null;e.has(i)||e.set(i,[]),e.get(i).push(n)}return m.jsxs("div",{className:"tree",children:[m.jsx("div",{className:"panel-title",children:"ENTITIES"}),(e.get(null)??[]).map(n=>m.jsx(Xx,{e:n,kids:e,depth:0},n.id))]})}function Xx({e:t,kids:e,depth:n}){const[i,s]=ye.useState(n<2),r=e.get(t.id)??[],a=D.selected===t.id,o=D.hovered===t.id;return m.jsxs("div",{children:[m.jsxs("div",{className:"tree-row"+(a?" sel":"")+(o?" hov":""),style:{paddingLeft:6+n*12},onClick:()=>Jp(t.id),children:[m.jsx("span",{className:"twisty",onClick:l=>{l.stopPropagation(),s(!i)},children:r.length?i?"▾":"▸":""}),m.jsx("span",{className:"glyph",children:KE[t.kind]??"·"}),m.jsx("span",{className:"tree-name",children:t.name}),m.jsx("span",{className:"tree-id",children:t.id})]}),i&&r.map(l=>m.jsx(Xx,{e:l,kids:e,depth:n+1},l.id))]})}const Lt=t=>D.channels.has(t)?me(t):NaN,Ri=t=>{var e;return(e=D.params.get(t))==null?void 0:e.value},Ci=(t,e)=>{var n;return((n=D.entities.get(t))==null?void 0:n.name)??e};function $x(){var u,f;const t=Lt("eps.load_cutoff")>.5,e=v=>-(Lt(`eps.load_${v}.p_batt`)||0),n=((f=(u=D.channels.get("adcs.mode"))==null?void 0:u.enum)==null?void 0:f[Math.round(Lt("adcs.mode"))])??"?",i=String(Ri("radio.mode")??""),s=String(Ri("obc.mode")??""),r=Lt("comms.sf"),a=[{id:"obc",name:Ci("obc","OBC"),temp:"thermal.t.obc",power:e("obc"),state:t?"off":s==="light-sleep"?"standby":"active",aux:s},{id:"radio",name:Ci("radio","Radio"),temp:"thermal.t.radio",power:e("comms"),state:t||i==="off"?"off":Lt("comms.tx_frac")>.01?"active":"standby",aux:Lt("comms.link_up")>.5?`SF${isFinite(r)?r.toFixed(0):"?"} link`:i},{id:"adcs",name:Ci("adcs","ADCS"),temp:"thermal.t.frame",power:e("adcs"),state:t||n==="off"?"off":"active",aux:n,title:"temperature: frame node"},{id:"camera",name:Ci("camera","Camera"),temp:"thermal.t.camera",power:e("camera"),state:t?"off":Ri("camera.capture_duty")>0?"active":"off"},{id:"vat",name:Ci("vat","Thruster"),temp:"thermal.t.vat",power:e("vat"),state:t?"off":e("vat")<-1e-4?"active":"off",aux:Ri("vat.manual")!=="auto"?`manual ${Ri("vat.manual")}`:void 0}],o=Lt("eps.soc"),l=[{id:"eps",name:Ci("eps","EPS"),temp:"thermal.t.frame",power:Lt("eps.p_bus_in")-Lt("eps.p_load"),state:t?"off":"active",aux:`gen ${et(Lt("eps.p_bus_in")*1e3)}`,title:"power: MPPT output − total consumption (mW)"},{id:"battery",name:Ci("battery","Battery"),temp:"thermal.t.battery",power:Lt("eps.p_net"),state:t?"off":"active",aux:`${isFinite(o)?(o*100).toFixed(0):"—"} %`,title:"power: + charging, − discharging"},{id:"battery",name:"Battery heater",power:e("heater"),state:Ri("battery.heater_enabled")===!1?"off":Lt("thermal.heater_on")>.5?"active":"standby"}],c=(v,y,g)=>{const p=g.reduce((S,w)=>S+(Lt(`eps.panel_${w}.p_out`)||0),0),_=Ri(`${v}.enabled`);return{id:v,name:Ci(v,y),temp:`thermal.t.${y}`,power:p,state:_===!1?"off":p>1e-4?"active":"standby",aux:`${(Math.max(0,...g.map(S=>Lt(`illum.${S}`)||0))*(Lt("env.sun_fraction")||0)*100).toFixed(0)} % lit`}},h=[c("face.zm","zm",["zm"]),c("face.yp","yp",["yp"]),c("face.ym","ym",["ym"]),c("face.xp","xp",["xp"]),c("face.xm","xm",["xm"]),c("wing.xp","wing_xp",["wing_xp_outer","wing_xp_inner"]),c("wing.xm","wing_xm",["wing_xm_outer","wing_xm_inner"]),{id:"face.zp",name:Ci("face.zp","Z+ front"),temp:"thermal.t.zp",power:0,state:"off",aux:"no cells"}],d=[{id:"antenna",name:Ci("antenna","Antenna"),temp:"thermal.t.antenna",power:e("burn_antenna"),state:Ri("antenna.burn_on")?"active":Ri("sc.deployed")?"standby":"off",aux:Ri("sc.deployed")?"deployed":"stowed"}];return[{title:"SUBSYSTEMS",rows:a},{title:"POWER",rows:l},{title:"SOLAR PANELS",rows:h},{title:"DEPLOYABLES",rows:d}]}function JE(t){for(const e of $x())for(const n of e.rows)if(n.id===t)return n}function QE(){const[t,e]=ye.useState("sys");return m.jsxs("div",{className:"leftbar",children:[m.jsxs("div",{className:"tabs left-tabs",children:[m.jsx("button",{className:"tab"+(t==="sys"?" on":""),onClick:()=>e("sys"),children:"SYSTEMS"}),m.jsx("button",{className:"tab"+(t==="tree"?" on":""),onClick:()=>e("tree"),children:"ENTITY TREE"})]}),t==="sys"?m.jsx(ew,{}):m.jsx(ZE,{})]})}function ew(){Ot();const t=$x(),e=Lt("eps.p_net");return m.jsxs("div",{className:"overview",children:[m.jsxs("div",{className:"ov-summary",children:[m.jsxs("span",{children:["NET ",m.jsxs("b",{className:"num "+(e>=0?"pos":"neg"),children:[e>=0?"+":"",et(e*1e3)]})," mW"]}),m.jsxs("span",{className:Ou(Ba("eps.soc",Lt("eps.soc"))),children:["SOC ",m.jsx("b",{className:"num",children:(Lt("eps.soc")*100).toFixed(0)})," %"]}),m.jsxs("span",{children:["ORB AVG ",m.jsx("b",{className:"num",children:et((Lt("eps.p_gen_avg")-Lt("eps.p_cons_avg"))*1e3)})]})]}),m.jsxs("div",{className:"ov-head",children:[m.jsx("span",{children:"UNIT"}),m.jsx("span",{children:"TEMP °C"}),m.jsx("span",{children:"POWER mW"}),m.jsx("span",{children:"STATE"})]}),t.map(n=>m.jsxs("div",{children:[m.jsx("div",{className:"ov-group",children:n.title}),n.rows.map((i,s)=>m.jsx(tw,{r:i},n.title+s))]},n.title)),m.jsx("div",{className:"ov-foot dim",children:"Power: + generation / charging, − consumption (battery side). Click a row to inspect."})]})}function tw({r:t}){const e=t.temp?Lt(t.temp):NaN,n=t.temp?Ba(t.temp,e):0,i=WE(t.id),s=D.selected===t.id;return m.jsxs("div",{className:"ov-row"+(s?" sel":"")+(i===2?" row-red":i===1?" row-amber":""),onClick:()=>Jp(t.id),onMouseEnter:()=>cf(t.id),onMouseLeave:()=>cf(null),title:(t.title?t.title+`
`:"")+t.id,children:[m.jsxs("span",{className:"ov-name",children:[t.name,t.aux&&m.jsx("i",{children:t.aux})]}),m.jsx("span",{className:"num ov-t "+Ou(n),children:isFinite(e)?(e-273.15).toFixed(0):""}),m.jsx("span",{className:"num ov-p "+(t.power>5e-4?"pos":t.power<-5e-4?"neg":"zero"),children:Math.abs(t.power)<5e-4?"0":(t.power>0?"+":"−")+et(Math.abs(t.power)*1e3)}),m.jsx("span",{className:"ov-st st-"+t.state,children:t.state==="active"?"ACT":t.state==="standby"?"STBY":"OFF"})]})}const Ts={zp:"Z+ front",zm:"Z- back",yp:"Y+ top",ym:"Y- plate",xp:"X+ side",xm:"X- side",wing_xp:"Wing X+",wing_xm:"Wing X-",wing_xp_outer:"Wing X+ outer",wing_xp_inner:"Wing X+ inner",wing_xm_outer:"Wing X- outer",wing_xm_inner:"Wing X- inner",battery:"Battery",antenna:"Antenna tape",obc:"OBC",radio:"Radio",camera:"Camera",vat:"Thruster",frame:"Frame",housekeeping:"Housekeeping",adcs:"ADCS",comms:"Radio",heater:"Battery heater",burn_xp:"Wing X+ burn wire",burn_xm:"Wing X- burn wire",burn_antenna:"Antenna burn wire"};function Yx(t,e=42){let n=t.replace(/\s*\([^)]*\)/g,"").trim();if(n=n.split(/;| - |\. /)[0].trim(),n.length>e){const i=n.lastIndexOf(" ",e-1);n=n.slice(0,i>15?i:e-1)+"…"}return n}const nw=[[/^thermal\.t\.(\w+)$/,t=>`${Ts[t[1]]??t[1]} temperature`],[/^eps\.panel_(\w+)\.p_out$/,t=>`${Ts[t[1]]??t[1]} solar power`],[/^eps\.panel_(\w+)\.q_abs$/,t=>`${Ts[t[1]]??t[1]} absorbed heat`],[/^eps\.mppt_(\w+)\.p_out$/,t=>`MPPT ${Ts[t[1]]??t[1]} output`],[/^eps\.mppt_(\w+)\.p_in$/,t=>`MPPT ${Ts[t[1]]??t[1]} input`],[/^eps\.load_(\w+)\.p_batt$/,t=>`${Ts[t[1]]??t[1]} power draw`],[/^illum\.vf\.(\w+)$/,t=>`${Ts[t[1]]??t[1]} Earth view factor`],[/^illum\.(\w+)$/,t=>t[1]==="albedo_cos"?"Albedo factor":`${Ts[t[1]]??t[1]} illumination`]],qg={"eps.soc":"Battery charge","eps.p_net":"Battery net power","eps.p_bus_in":"Solar generation","eps.p_load":"Total consumption","gs.el":"Elevation","gs.az":"Azimuth","comms.margin":"Link margin","orbit.alt":"Altitude","env.sun_fraction":"Sunlight","adcs.point_err":"Pointing error","att.rate":"Body rate"};function qx(t){if(qg[t.id])return qg[t.id];for(const[e,n]of nw){const i=t.id.match(e);if(i)return n(i)}return Yx(t.description)||t.id}function Kx(t){return t.label||Yx(t.description)||t.id.slice(t.entity.length+1)}function hf(t,e,n=!1){return t?D.naming==="name"?qx(t):n?t.id.split(".").slice(1).join("."):t.id:e}function Kg(t,e=!1){var a;const n=t.match(/^(.*)\[(\d+)\]$/),i=n?n[1]:t,s=D.channels.get(i),r=hf(s,i,e);return n?`${r} [${((a=s==null?void 0:s.labels)==null?void 0:a[+n[2]])??n[2]}]`:r}function Zg(t,e=!0){return D.naming==="name"?Kx(t):e?t.id.slice(t.entity.length+1):t.id}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const em="187",xa={ROTATE:0,DOLLY:1,PAN:2},da={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},iw=0,Jg=1,sw=2,Cc=1,rw=2,fo=3,br=0,Rn=1,Bi=2,ya=0,To=1,Xo=2,Qg=3,e0=4,aw=5,Jr=100,ow=101,lw=102,cw=103,uw=104,dw=200,hw=201,fw=202,pw=203,Zx=204,Jx=205,mw=206,gw=207,vw=208,_w=209,xw=210,yw=211,Sw=212,Mw=213,Ew=214,ff=0,pf=1,mf=2,$o=3,gf=4,vf=5,_f=6,xf=7,tm=0,ww=1,Tw=2,fs=0,Qx=1,ey=2,ty=3,nm=4,ny=5,iy=6,sy=7,ry=300,Pa=301,Yo=302,Sd=303,Md=304,yf=1e3,us=1001,Sf=1002,cn=1003,bw=1004,Nl=1005,Un=1006,Ed=1007,Bs=1008,Vn=1009,ay=1010,oy=1011,qo=1012,im=1013,$i=1014,Gi=1015,Yi=1016,sm=1017,rm=1018,Na=1020,ly=35902,cy=35899,uy=1021,dy=1022,Vi=1023,Js=1026,zs=1027,hy=1028,am=1029,Ar=1030,om=1031,lm=1033,Pc=33776,Nc=33777,Lc=33778,Dc=33779,Mf=35840,Ef=35841,wf=35842,Tf=35843,bf=36196,Af=37492,Rf=37496,Cf=37488,Pf=37489,ou=37490,Nf=37491,Lf=37808,Df=37809,If=37810,Uf=37811,Ff=37812,Of=37813,kf=37814,Bf=37815,zf=37816,Hf=37817,Gf=37818,Vf=37819,Wf=37820,jf=37821,Xf=36492,$f=36494,Yf=36495,qf=36283,Kf=36284,lu=36285,Zf=36286,Aw=3200,cu=0,Rw=1,Us="",It="srgb",uu="srgb-linear",du="linear",ct="srgb",wd=7680,Cw=519,Pw=512,Nw=513,Lw=514,fy=515,Dw=516,Iw=517,py=518,my=519,gy=35044,t0="300 es",xi=2e3,Ko=2001;function Uw(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function Zo(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Fw(){const t=Zo("canvas");return t.style.display="block",t}const n0={};function hu(...t){const e="THREE."+t.shift();console.log(e,...t)}function vy(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Be(...t){t=vy(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function nt(...t){t=vy(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Ic(...t){const e=t.join(" ");e in n0||(n0[e]=!0,Be(...t))}function Ow(t,e,n){return new Promise(function(i,s){function r(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:s();break;case t.TIMEOUT_EXPIRED:setTimeout(r,n);break;default:i()}}setTimeout(r,n)})}const kw={[ff]:ff,[mf]:_f,[gf]:gf,[$o]:vf,[pf]:pf,[_f]:mf,[xf]:xf,[vf]:$o};class nr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(n);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const gn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bo=Math.PI/180,Jf=180/Math.PI;function Pr(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(gn[t&255]+gn[t>>8&255]+gn[t>>16&255]+gn[t>>24&255]+"-"+gn[e&255]+gn[e>>8&255]+"-"+gn[e>>16&15|64]+gn[e>>24&255]+"-"+gn[n&63|128]+gn[n>>8&255]+"-"+gn[n>>16&255]+gn[n>>24&255]+gn[i&255]+gn[i>>8&255]+gn[i>>16&255]+gn[i>>24&255]).toLowerCase()}function Ye(t,e,n){return Math.max(e,Math.min(n,t))}function Bw(t,e){return(t%e+e)%e}function Td(t,e,n){return(1-n)*t+n*e}function zw(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function ku(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function _y(t,e){if(e.constructor===Float32Array)return t;const n=ku(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function xy(t,e){if(e.constructor===Float32Array)return t;const n=ku(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const Hw={DEG2RAD:bo},xm=class xm{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6],this.y=s[1]*n+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=Ye(this.x,e.x,n.x),this.y=Ye(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=Ye(this.x,e,n),this.y=Ye(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),s=Math.sin(n),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xm.prototype.isVector2=!0;let Ie=xm;class qi{constructor(e=0,n=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=s}static slerpFlat(e,n,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],v=r[a+2],y=r[a+3];if(d!==y||l!==u||c!==f||h!==v){let g=l*u+c*f+h*v+d*y;g<0&&(u=-u,f=-f,v=-v,y=-y,g=-g);let p=1-o;if(g<.9995){const _=Math.acos(g),S=Math.sin(_);p=Math.sin(p*_)/S,o=Math.sin(o*_)/S,l=l*p+u*o,c=c*p+f*o,h=h*p+v*o,d=d*p+y*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+v*o,d=d*p+y*o;const _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,s,r,a){const o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],v=r[a+3];return e[n]=o*v+h*d+l*f-c*u,e[n+1]=l*v+h*u+c*d-o*f,e[n+2]=c*v+h*f+o*u-l*d,e[n+3]=h*v-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,s){return this._x=e,this._y=n,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),v=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*v,this._y=c*f*d-u*h*v,this._z=c*h*v+u*f*d,this._w=c*h*d-u*f*v;break;case"YXZ":this._x=u*h*d+c*f*v,this._y=c*f*d-u*h*v,this._z=c*h*v-u*f*d,this._w=c*h*d+u*f*v;break;case"ZXY":this._x=u*h*d-c*f*v,this._y=c*f*d+u*h*v,this._z=c*h*v+u*f*d,this._w=c*h*d-u*f*v;break;case"ZYX":this._x=u*h*d-c*f*v,this._y=c*f*d+u*h*v,this._z=c*h*v-u*f*d,this._w=c*h*d+u*f*v;break;case"YZX":this._x=u*h*d+c*f*v,this._y=c*f*d+u*h*v,this._z=c*h*v-u*f*d,this._w=c*h*d-u*f*v;break;case"XZY":this._x=u*h*d-c*f*v,this._y=c*f*d-u*h*v,this._z=c*h*v+u*f*d,this._w=c*h*d+u*f*v;break;default:Be("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],s=n[4],r=n[8],a=n[1],o=n[5],l=n[9],c=n[2],h=n[6],d=n[10],u=i+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ye(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,n/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,s=e._y,r=e._z,a=e._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-n;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,n=Math.sin(n*c)/h,this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+s*n,this._z=this._z*l+r*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(n),r*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const ym=class ym{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(i0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(i0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6]*s,this.y=r[1]*n+r[4]*i+r[7]*s,this.z=r[2]*n+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*n+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*n+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*n+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*n+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*s-o*i),h=2*(o*n-r*s),d=2*(r*i-a*n);return this.x=n+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*n+r[4]*i+r[8]*s,this.y=r[1]*n+r[5]*i+r[9]*s,this.z=r[2]*n+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=Ye(this.x,e.x,n.x),this.y=Ye(this.y,e.y,n.y),this.z=Ye(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=Ye(this.x,e,n),this.y=Ye(this.y,e,n),this.z=Ye(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,s=e.y,r=e.z,a=n.x,o=n.y,l=n.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return bd.copy(this).projectOnVector(e),this.sub(bd)}reflect(e){return this.sub(bd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(Ye(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return n*n+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const s=Math.sin(n)*e;return this.x=s*Math.sin(i),this.y=Math.cos(n)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=s,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};ym.prototype.isVector3=!0;let N=ym;const bd=new N,i0=new qi,Sm=class Sm{constructor(e,n,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c)}set(e,n,i,s,r,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=n,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],v=i[8],y=s[0],g=s[3],p=s[6],_=s[1],S=s[4],w=s[7],M=s[2],E=s[5],x=s[8];return r[0]=a*y+o*_+l*M,r[3]=a*g+o*S+l*E,r[6]=a*p+o*w+l*x,r[1]=c*y+h*_+d*M,r[4]=c*g+h*S+d*E,r[7]=c*p+h*w+d*x,r[2]=u*y+f*_+v*M,r[5]=u*g+f*S+v*E,r[8]=u*p+f*w+v*x,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return n*a*h-n*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,v=n*d+i*u+s*f;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/v;return e[0]=d*y,e[1]=(s*c-h*i)*y,e[2]=(o*i-s*a)*y,e[3]=u*y,e[4]=(h*n-s*l)*y,e[5]=(s*r-o*n)*y,e[6]=f*y,e[7]=(i*l-c*n)*y,e[8]=(a*n-i*r)*y,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,s,r,a,o){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-s*c,s*l,-s*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return Ic("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ad.makeScale(e,n)),this}rotate(e){return Ic("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ad.makeRotation(-e)),this}translate(e,n){return Ic("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ad.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<9;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Sm.prototype.isMatrix3=!0;let He=Sm;const Ad=new He,s0=new He().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),r0=new He().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Gw(){const t={enabled:!0,workingColorSpace:uu,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===ct&&(s.r=ps(s.r),s.g=ps(s.g),s.b=ps(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(s.r=Sa(s.r),s.g=Sa(s.g),s.b=Sa(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Us?du:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[uu]:{primaries:e,whitePoint:i,transfer:du,toXYZ:s0,fromXYZ:r0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:It},outputColorSpaceConfig:{drawingBufferColorSpace:It}},[It]:{primaries:e,whitePoint:i,transfer:ct,toXYZ:s0,fromXYZ:r0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:It}}}),t}const Qe=Gw();function ps(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function Sa(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Lr;class Vw{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Lr===void 0&&(Lr=Zo("canvas")),Lr.width=e.width,Lr.height=e.height;const s=Lr.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Lr}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=Zo("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ps(r[a]/255)*255;return i.putImageData(s,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ps(n[i]/255)*255):n[i]=ps(n[i]);return{data:n,width:e.width,height:e.height}}else return Be("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Ww=0;class cm{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ww++}),this.uuid=Pr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Rd(s[a].image)):r.push(Rd(s[a]))}else r=Rd(s);i.url=r}return n||(e.images[this.uuid]=i),i}}function Rd(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?Vw.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Be("Texture: Unable to serialize Texture."),{})}let jw=0;const Cd=new N;class $t extends nr{constructor(e=$t.DEFAULT_IMAGE,n=$t.DEFAULT_MAPPING,i=us,s=us,r=Un,a=Bs,o=Vi,l=Vn,c=$t.DEFAULT_ANISOTROPY,h=Us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:jw++}),this.uuid=Pr(),this.name="",this.source=new cm(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ie(0,0),this.repeat=new Ie(1,1),this.center=new Ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new He,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Cd).x}get height(){return this.source.getSize(Cd).y}get depth(){return this.source.getSize(Cd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Be(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){Be(`Texture.setValues(): property '${n}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==ry)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case yf:e.x=e.x-Math.floor(e.x);break;case us:e.x=e.x<0?0:1;break;case Sf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case yf:e.y=e.y-Math.floor(e.y);break;case us:e.y=e.y<0?0:1;break;case Sf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=ry;$t.DEFAULT_ANISOTROPY=1;const Mm=class Mm{constructor(e=0,n=0,i=0,s=1){this.x=e,this.y=n,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,s){return this.x=e,this.y=n,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*n+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*n+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*n+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,s,r;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],v=l[9],y=l[2],g=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(v-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(v+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const S=(c+1)/2,w=(f+1)/2,M=(p+1)/2,E=(h+u)/4,x=(d+y)/4,T=(v+g)/4;return S>w&&S>M?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=E/i,r=x/i):w>M?w<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(w),i=E/s,r=T/s):M<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(M),i=x/r,s=T/r),this.set(i,s,r,n),this}let _=Math.sqrt((g-v)*(g-v)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(g-v)/_,this.y=(d-y)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=Ye(this.x,e.x,n.x),this.y=Ye(this.y,e.y,n.y),this.z=Ye(this.z,e.z,n.z),this.w=Ye(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=Ye(this.x,e,n),this.y=Ye(this.y,e,n),this.z=Ye(this.z,e,n),this.w=Ye(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ye(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Mm.prototype.isVector4=!0;let At=Mm;class Xw extends nr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new At(0,0,e,n),this.scissorTest=!1,this.viewport=new At(0,0,e,n),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new $t({width:e,height:n,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=n,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const s=Object.assign({},e.textures[n].image);this.textures[n].source=new cm(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Xi extends Xw{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class yy extends $t{constructor(e=null,n=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class $w extends $t{constructor(e=null,n=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:s},this.magFilter=cn,this.minFilter=cn,this.wrapR=us,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const yu=class yu{constructor(e,n,i,s,r,a,o,l,c,h,d,u,f,v,y,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,s,r,a,o,l,c,h,d,u,f,v,y,g)}set(e,n,i,s,r,a,o,l,c,h,d,u,f,v,y,g){const p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=v,p[11]=y,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new yu().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,s=1/Dr.setFromMatrixColumn(e,0).length(),r=1/Dr.setFromMatrixColumn(e,1).length(),a=1/Dr.setFromMatrixColumn(e,2).length();return n[0]=i[0]*s,n[1]=i[1]*s,n[2]=i[2]*s,n[3]=0,n[4]=i[4]*r,n[5]=i[5]*r,n[6]=i[6]*r,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=a*h,f=a*d,v=o*h,y=o*d;n[0]=l*h,n[4]=-l*d,n[8]=c,n[1]=f+v*c,n[5]=u-y*c,n[9]=-o*l,n[2]=y-u*c,n[6]=v+f*c,n[10]=a*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,v=c*h,y=c*d;n[0]=u+y*o,n[4]=v*o-f,n[8]=a*c,n[1]=a*d,n[5]=a*h,n[9]=-o,n[2]=f*o-v,n[6]=y+u*o,n[10]=a*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,v=c*h,y=c*d;n[0]=u-y*o,n[4]=-a*d,n[8]=v+f*o,n[1]=f+v*o,n[5]=a*h,n[9]=y-u*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const u=a*h,f=a*d,v=o*h,y=o*d;n[0]=l*h,n[4]=v*c-f,n[8]=u*c+y,n[1]=l*d,n[5]=y*c+u,n[9]=f*c-v,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,v=o*l,y=o*c;n[0]=l*h,n[4]=y-u*d,n[8]=v*d+f,n[1]=d,n[5]=a*h,n[9]=-o*h,n[2]=-c*h,n[6]=f*d+v,n[10]=u-y*d}else if(e.order==="XZY"){const u=a*l,f=a*c,v=o*l,y=o*c;n[0]=l*h,n[4]=-d,n[8]=c*h,n[1]=u*d+y,n[5]=a*h,n[9]=f*d-v,n[2]=v*d-f,n[6]=o*h,n[10]=y*d+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yw,e,qw)}lookAt(e,n,i){const s=this.elements;return Bn.subVectors(e,n),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),bs.crossVectors(i,Bn),bs.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),bs.crossVectors(i,Bn)),bs.normalize(),Ll.crossVectors(Bn,bs),s[0]=bs.x,s[4]=Ll.x,s[8]=Bn.x,s[1]=bs.y,s[5]=Ll.y,s[9]=Bn.y,s[2]=bs.z,s[6]=Ll.z,s[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,s=n.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],v=i[2],y=i[6],g=i[10],p=i[14],_=i[3],S=i[7],w=i[11],M=i[15],E=s[0],x=s[4],T=s[8],U=s[12],C=s[1],O=s[5],H=s[9],z=s[13],P=s[2],W=s[6],Y=s[10],L=s[14],k=s[3],F=s[7],G=s[11],Z=s[15];return r[0]=a*E+o*C+l*P+c*k,r[4]=a*x+o*O+l*W+c*F,r[8]=a*T+o*H+l*Y+c*G,r[12]=a*U+o*z+l*L+c*Z,r[1]=h*E+d*C+u*P+f*k,r[5]=h*x+d*O+u*W+f*F,r[9]=h*T+d*H+u*Y+f*G,r[13]=h*U+d*z+u*L+f*Z,r[2]=v*E+y*C+g*P+p*k,r[6]=v*x+y*O+g*W+p*F,r[10]=v*T+y*H+g*Y+p*G,r[14]=v*U+y*z+g*L+p*Z,r[3]=_*E+S*C+w*P+M*k,r[7]=_*x+S*O+w*W+M*F,r[11]=_*T+S*H+w*Y+M*G,r[15]=_*U+S*z+w*L+M*Z,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],v=e[3],y=e[7],g=e[11],p=e[15],_=l*f-c*u,S=o*f-c*d,w=o*u-l*d,M=a*f-c*h,E=a*u-l*h,x=a*d-o*h;return n*(y*_-g*S+p*w)-i*(v*_-g*M+p*E)+s*(v*S-y*M+p*x)-r*(v*w-y*E+g*x)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return n*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=n,s[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],v=e[12],y=e[13],g=e[14],p=e[15],_=n*o-i*a,S=n*l-s*a,w=n*c-r*a,M=i*l-s*o,E=i*c-r*o,x=s*c-r*l,T=h*y-d*v,U=h*g-u*v,C=h*p-f*v,O=d*g-u*y,H=d*p-f*y,z=u*p-f*g,P=_*z-S*H+w*O+M*C-E*U+x*T;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/P;return e[0]=(o*z-l*H+c*O)*W,e[1]=(s*H-i*z-r*O)*W,e[2]=(y*x-g*E+p*M)*W,e[3]=(u*E-d*x-f*M)*W,e[4]=(l*C-a*z-c*U)*W,e[5]=(n*z-s*C+r*U)*W,e[6]=(g*w-v*x-p*S)*W,e[7]=(h*x-u*w+f*S)*W,e[8]=(a*H-o*C+c*T)*W,e[9]=(i*C-n*H-r*T)*W,e[10]=(v*E-y*w+p*_)*W,e[11]=(d*w-h*E-f*_)*W,e[12]=(o*U-a*O-l*T)*W,e[13]=(n*O-i*U+s*T)*W,e[14]=(y*S-v*M-g*_)*W,e[15]=(h*M-d*S+u*_)*W,this}scale(e){const n=this.elements,i=e.x,s=e.y,r=e.z;return n[0]*=i,n[4]*=s,n[8]*=r,n[1]*=i,n[5]*=s,n[9]*=r,n[2]*=i,n[6]*=s,n[10]*=r,n[3]*=i,n[7]*=s,n[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,s))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),s=Math.sin(n),r=1-i,a=e.x,o=e.y,l=e.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,n,s,1,0,0,0,0,1),this}compose(e,n,i){const s=this.elements,r=n._x,a=n._y,o=n._z,l=n._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,v=r*d,y=a*h,g=a*d,p=o*d,_=l*c,S=l*h,w=l*d,M=i.x,E=i.y,x=i.z;return s[0]=(1-(y+p))*M,s[1]=(f+w)*M,s[2]=(v-S)*M,s[3]=0,s[4]=(f-w)*E,s[5]=(1-(u+p))*E,s[6]=(g+_)*E,s[7]=0,s[8]=(v+S)*x,s[9]=(g-_)*x,s[10]=(1-(u+y))*x,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,n,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),n.identity(),this;let a=Dr.set(s[0],s[1],s[2]).length();const o=Dr.set(s[4],s[5],s[6]).length(),l=Dr.set(s[8],s[9],s[10]).length();r<0&&(a=-a),hi.copy(this);const c=1/a,h=1/o,d=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=d,hi.elements[9]*=d,hi.elements[10]*=d,n.setFromRotationMatrix(hi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,s,r,a,o=xi,l=!1){const c=this.elements,h=2*r/(n-e),d=2*r/(i-s),u=(n+e)/(n-e),f=(i+s)/(i-s);let v,y;if(l)v=r/(a-r),y=a*r/(a-r);else if(o===xi)v=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Ko)v=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,s,r,a,o=xi,l=!1){const c=this.elements,h=2/(n-e),d=2/(i-s),u=-(n+e)/(n-e),f=-(i+s)/(i-s);let v,y;if(l)v=1/(a-r),y=a/(a-r);else if(o===xi)v=-2/(a-r),y=-(a+r)/(a-r);else if(o===Ko)v=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=v,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let s=0;s<16;s++)if(n[s]!==i[s])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};yu.prototype.isMatrix4=!0;let ht=yu;const Dr=new N,hi=new ht,Yw=new N(0,0,0),qw=new N(1,1,1),bs=new N,Ll=new N,Bn=new N,a0=new ht,o0=new qi;class xs{constructor(e=0,n=0,i=0,s=xs.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,s=this._order){return this._x=e,this._y=n,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(n){case"XYZ":this._y=Math.asin(Ye(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ye(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ye(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ye(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ye(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ye(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Be("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return a0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(a0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return o0.setFromEuler(this),this.setFromQuaternion(o0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}xs.DEFAULT_ORDER="XYZ";class um{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Kw=0;const l0=new N,Ir=new qi,Zi=new ht,Dl=new N,Za=new N,Zw=new N,Jw=new qi,c0=new N(1,0,0),u0=new N(0,1,0),d0=new N(0,0,1),h0={type:"added"},Qw={type:"removed"},Ur={type:"childadded",child:null},Pd={type:"childremoved",child:null};class Ft extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kw++}),this.uuid=Pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ft.DEFAULT_UP.clone();const e=new N,n=new xs,i=new qi,s=new N(1,1,1);function r(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ht},normalMatrix:{value:new He}}),this.matrix=new ht,this.matrixWorld=new ht,this.matrixAutoUpdate=Ft.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new um,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ir.setFromAxisAngle(e,n),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(e,n){return Ir.setFromAxisAngle(e,n),this.quaternion.premultiply(Ir),this}rotateX(e){return this.rotateOnAxis(c0,e)}rotateY(e){return this.rotateOnAxis(u0,e)}rotateZ(e){return this.rotateOnAxis(d0,e)}translateOnAxis(e,n){return l0.copy(e).applyQuaternion(this.quaternion),this.position.add(l0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(c0,e)}translateY(e){return this.translateOnAxis(u0,e)}translateZ(e){return this.translateOnAxis(d0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Zi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Dl.copy(e):Dl.set(e,n,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Za.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Zi.lookAt(Za,Dl,this.up):Zi.lookAt(Dl,Za,this.up),this.quaternion.setFromRotationMatrix(Zi),s&&(Zi.extractRotation(s.matrixWorld),Ir.setFromRotationMatrix(Zi),this.quaternion.premultiply(Ir.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(nt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(h0),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null):nt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(Qw),Pd.child=e,this.dispatchEvent(Pd),Pd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Zi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Zi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Zi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(h0),Ur.child=e,this.dispatchEvent(Ur),Ur.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,e,Zw),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Za,Jw,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=n-r[0]*n-r[4]*i-r[8]*s,r[13]+=i-r[1]*n-r[5]*i-r[9]*s,r[14]+=s-r[2]*n-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,s=n.length;i<s;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];r(e.shapes,d)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(e.materials,this.material[l]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];s.animations.push(r(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),v=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),v.length>0&&(i.nodes=v)}return i.object=s,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ft.DEFAULT_UP=new N(0,1,0);Ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class tn extends Ft{constructor(){super(),this.isGroup=!0,this.type="Group"}}const e1={type:"move"};class Nd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new tn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new tn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new tn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let s=null,r=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const y of e.hand.values()){const g=n.getJointPose(y,i),p=this._getHandJoint(c,y);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,v=.005;c.inputState.pinching&&u>f+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=n.getPose(e.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=n.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(e1)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new tn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Sy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},As={h:0,s:0,l:0},Il={h:0,s:0,l:0};function Ld(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class ke{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=It){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.colorSpaceToWorking(this,n),this}setRGB(e,n,i,s=Qe.workingColorSpace){return this.r=e,this.g=n,this.b=i,Qe.colorSpaceToWorking(this,s),this}setHSL(e,n,i,s=Qe.workingColorSpace){if(e=Bw(e,1),n=Ye(n,0,1),i=Ye(i,0,1),n===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+n):i+n-i*n,a=2*i-r;this.r=Ld(a,r,e+1/3),this.g=Ld(a,r,e),this.b=Ld(a,r,e-1/3)}return Qe.colorSpaceToWorking(this,s),this}setStyle(e,n=It){function i(r){r!==void 0&&parseFloat(r)<1&&Be("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,n);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,n);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,n);break;default:Be("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(r,16),n);Be("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=It){const i=Sy[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Be("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ps(e.r),this.g=ps(e.g),this.b=ps(e.b),this}copyLinearToSRGB(e){return this.r=Sa(e.r),this.g=Sa(e.g),this.b=Sa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=It){return Qe.workingToColorSpace(vn.copy(this),e),Math.round(Ye(vn.r*255,0,255))*65536+Math.round(Ye(vn.g*255,0,255))*256+Math.round(Ye(vn.b*255,0,255))}getHexString(e=It){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Qe.workingColorSpace){Qe.workingToColorSpace(vn.copy(this),n);const i=vn.r,s=vn.g,r=vn.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=Qe.workingColorSpace){return Qe.workingToColorSpace(vn.copy(this),n),e.r=vn.r,e.g=vn.g,e.b=vn.b,e}getStyle(e=It){Qe.workingToColorSpace(vn.copy(this),e);const n=vn.r,i=vn.g,s=vn.b;return e!==It?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,n,i){return this.getHSL(As),this.setHSL(As.h+e,As.s+n,As.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(As),e.getHSL(Il);const i=Td(As.h,Il.h,n),s=Td(As.s,Il.s,n),r=Td(As.l,Il.l,n);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*n+r[3]*i+r[6]*s,this.g=r[1]*n+r[4]*i+r[7]*s,this.b=r[2]*n+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const vn=new ke;ke.NAMES=Sy;class dm extends Ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xs,this.environmentIntensity=1,this.environmentRotation=new xs,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const fi=new N,Ji=new N,Dd=new N,Qi=new N,Fr=new N,Or=new N,f0=new N,Id=new N,Ud=new N,Fd=new N,Od=new At,kd=new At,Bd=new At;class Wn{constructor(e=new N,n=new N,i=new N){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,s){s.subVectors(i,n),fi.subVectors(e,n),s.cross(fi);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,n,i,s,r){fi.subVectors(s,n),Ji.subVectors(i,n),Dd.subVectors(e,n);const a=fi.dot(fi),o=fi.dot(Ji),l=fi.dot(Dd),c=Ji.dot(Ji),h=Ji.dot(Dd),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,v=(a*h-o*l)*u;return r.set(1-f-v,v,f)}static containsPoint(e,n,i,s){return this.getBarycoord(e,n,i,s,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,n,i,s,r,a,o,l){return this.getBarycoord(e,n,i,s,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Qi.x),l.addScaledVector(a,Qi.y),l.addScaledVector(o,Qi.z),l)}static getInterpolatedAttribute(e,n,i,s,r,a){return Od.setScalar(0),kd.setScalar(0),Bd.setScalar(0),Od.fromBufferAttribute(e,n),kd.fromBufferAttribute(e,i),Bd.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(Od,r.x),a.addScaledVector(kd,r.y),a.addScaledVector(Bd,r.z),a}static isFrontFacing(e,n,i,s){return fi.subVectors(i,n),Ji.subVectors(e,n),fi.cross(Ji).dot(s)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,s){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,n,i,s){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),Ji.subVectors(this.a,this.b),fi.cross(Ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Wn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Wn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,s,r){return Wn.getInterpolation(e,this.a,this.b,this.c,n,i,s,r)}containsPoint(e){return Wn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Wn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,s=this.b,r=this.c;let a,o;Fr.subVectors(s,i),Or.subVectors(r,i),Id.subVectors(e,i);const l=Fr.dot(Id),c=Or.dot(Id);if(l<=0&&c<=0)return n.copy(i);Ud.subVectors(e,s);const h=Fr.dot(Ud),d=Or.dot(Ud);if(h>=0&&d<=h)return n.copy(s);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),n.copy(i).addScaledVector(Fr,a);Fd.subVectors(e,r);const f=Fr.dot(Fd),v=Or.dot(Fd);if(v>=0&&f<=v)return n.copy(r);const y=f*c-l*v;if(y<=0&&c>=0&&v<=0)return o=c/(c-v),n.copy(i).addScaledVector(Or,o);const g=h*v-f*d;if(g<=0&&d-h>=0&&f-v>=0)return f0.subVectors(r,s),o=(d-h)/(d-h+(f-v)),n.copy(s).addScaledVector(f0,o);const p=1/(g+y+u);return a=y*p,o=u*p,n.copy(i).addScaledVector(Fr,a).addScaledVector(Or,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class rl{constructor(e=new N(1/0,1/0,1/0),n=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(pi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(pi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=pi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(n===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pi):pi.fromBufferAttribute(r,a),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ul.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ul.copy(i.boundingBox)),Ul.applyMatrix4(e.matrixWorld),this.union(Ul)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ja),Fl.subVectors(this.max,Ja),kr.subVectors(e.a,Ja),Br.subVectors(e.b,Ja),zr.subVectors(e.c,Ja),Rs.subVectors(Br,kr),Cs.subVectors(zr,Br),ar.subVectors(kr,zr);let n=[0,-Rs.z,Rs.y,0,-Cs.z,Cs.y,0,-ar.z,ar.y,Rs.z,0,-Rs.x,Cs.z,0,-Cs.x,ar.z,0,-ar.x,-Rs.y,Rs.x,0,-Cs.y,Cs.x,0,-ar.y,ar.x,0];return!zd(n,kr,Br,zr,Fl)||(n=[1,0,0,0,1,0,0,0,1],!zd(n,kr,Br,zr,Fl))?!1:(Ol.crossVectors(Rs,Cs),n=[Ol.x,Ol.y,Ol.z],zd(n,kr,Br,zr,Fl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(es[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),es[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),es[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),es[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),es[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),es[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),es[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),es[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(es),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const es=[new N,new N,new N,new N,new N,new N,new N,new N],pi=new N,Ul=new rl,kr=new N,Br=new N,zr=new N,Rs=new N,Cs=new N,ar=new N,Ja=new N,Fl=new N,Ol=new N,or=new N;function zd(t,e,n,i,s){for(let r=0,a=t.length-3;r<=a;r+=3){or.fromArray(t,r);const o=s.x*Math.abs(or.x)+s.y*Math.abs(or.y)+s.z*Math.abs(or.z),l=e.dot(or),c=n.dot(or),h=i.dot(or);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Bt=new N,kl=new Ie;let t1=0;class Cn extends nr{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:t1++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=gy,this.updateRanges=[],this.gpuType=Gi,this.version=0,this._normalizationScale=e!==void 0?ku(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=n.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)kl.fromBufferAttribute(this,n),kl.applyMatrix3(e),this.setXY(n,kl.x,kl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Bt.fromBufferAttribute(this,n),Bt.applyMatrix3(e),this.setXYZ(n,Bt.x,Bt.y,Bt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Bt.fromBufferAttribute(this,n),Bt.applyMatrix4(e),this.setXYZ(n,Bt.x,Bt.y,Bt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Bt.fromBufferAttribute(this,n),Bt.applyNormalMatrix(e),this.setXYZ(n,Bt.x,Bt.y,Bt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Bt.fromBufferAttribute(this,n),Bt.transformDirection(e),this.setXYZ(n,Bt.x,Bt.y,Bt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):_y(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):xy(e,this.array)}}class My extends Cn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Ey extends Cn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class ot extends Cn{constructor(e,n,i){super(new Float32Array(e),n,i)}}const n1=new rl,Qa=new N,Hd=new N;class al{constructor(e=new N,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):n1.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Qa.subVectors(e,this.center);const n=Qa.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),s=(i-this.radius)*.5;this.center.addScaledVector(Qa,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Hd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Qa.copy(e.center).add(Hd)),this.expandByPoint(Qa.copy(e.center).sub(Hd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let i1=0;const ti=new ht,Gd=new Ft,Hr=new N,zn=new rl,eo=new rl,Qt=new N;class ft extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:i1++}),this.uuid=Pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Uw(e)?Ey:My)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new He().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,n,i){return ti.makeTranslation(e,n,i),this.applyMatrix4(ti),this}scale(e,n,i){return ti.makeScale(e,n,i),this.applyMatrix4(ti),this}lookAt(e){return Gd.lookAt(e),Gd.updateMatrix(),this.applyMatrix4(Gd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hr).negate(),this.translate(Hr.x,Hr.y,Hr.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ot(i,3))}else{const i=Math.min(e.length,n.count);for(let s=0;s<i;s++){const r=e[s];n.setXYZ(s,r.x,r.y,r.z||0)}e.length>n.count&&Be("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new rl);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,s=n.length;i<s;i++){const r=n[i];zn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qt.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(Qt),Qt.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(Qt)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&nt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new al);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){nt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),n)for(let r=0,a=n.length;r<a;r++){const o=n[r];eo.setFromBufferAttribute(o),this.morphTargetsRelative?(Qt.addVectors(zn.min,eo.min),zn.expandByPoint(Qt),Qt.addVectors(zn.max,eo.max),zn.expandByPoint(Qt)):(zn.expandByPoint(eo.min),zn.expandByPoint(eo.max))}zn.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Qt.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Qt));if(n)for(let r=0,a=n.length;r<a;r++){const o=n[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qt.fromBufferAttribute(o,c),l&&(Hr.fromBufferAttribute(e,c),Qt.add(Hr)),s=Math.max(s,i.distanceToSquared(Qt))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&nt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){nt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,s=n.normal,r=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Cn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let U=0;U<i.count;U++)o[U]=new N,l[U]=new N;const h=new N,d=new N,u=new N,f=new Ie,v=new Ie,y=new Ie,g=new N,p=new N;function _(U,C,O){c[U]=c[C]=c[O]=1,h.fromBufferAttribute(i,U),d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,O),f.fromBufferAttribute(r,U),v.fromBufferAttribute(r,C),y.fromBufferAttribute(r,O),d.sub(h),u.sub(h),v.sub(f),y.sub(f);const H=1/(v.x*y.y-y.x*v.y);isFinite(H)&&(g.copy(d).multiplyScalar(y.y).addScaledVector(u,-v.y).multiplyScalar(H),p.copy(u).multiplyScalar(v.x).addScaledVector(d,-y.x).multiplyScalar(H),o[U].add(g),o[C].add(g),o[O].add(g),l[U].add(p),l[C].add(p),l[O].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let U=0,C=S.length;U<C;++U){const O=S[U],H=O.start,z=O.count;for(let P=H,W=H+z;P<W;P+=3)_(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const w=new N,M=new N,E=new N,x=new N;function T(U){E.fromBufferAttribute(s,U),x.copy(E);const C=o[U];w.copy(C),w.sub(E.multiplyScalar(E.dot(C))).normalize(),M.crossVectors(x,C);const H=M.dot(l[U])<0?-1:1;a.setXYZW(U,w.x,w.y,w.z,H)}for(let U=0,C=i.count;U<C;++U)c[U]&&T(U);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new Cn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,d=new N;if(e)for(let u=0,f=e.count;u<f;u+=3){const v=e.getX(u+0),y=e.getX(u+1),g=e.getX(u+2);s.fromBufferAttribute(n,v),r.fromBufferAttribute(n,y),a.fromBufferAttribute(n,g),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,v),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(v,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,f=n.count;u<f;u+=3)s.fromBufferAttribute(n,u+0),r.fromBufferAttribute(n,u+1),a.fromBufferAttribute(n,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Qt.fromBufferAttribute(e,n),Qt.normalize(),e.setXYZ(n,Qt.x,Qt.y,Qt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,v=0;for(let y=0,g=l.length;y<g;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let p=0;p<h;p++)u[v++]=c[f++]}return new Cn(u,h,d)}if(this.index===null)return Be("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new ft,i=this.index.array,s=this.attributes;for(const o in s){const l=s[o],c=e(l,i);n.setAttribute(o,c)}const r=this.morphAttributes;for(const o in r){const l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,i);l.push(f)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(s[l]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const c in s){const h=s[c];this.setAttribute(c,h.clone(n))}const r=e.morphAttributes;for(const c in r){const h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class s1{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=gy,this.updateRanges=[],this.version=0,this.uuid=Pr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let s=0,r=this.stride;s<r;s++)this.array[e+s]=n.array[i+s];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=p0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[n]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=p0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function p0(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=Pr()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}const Sn=new N;class fu{constructor(e,n,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=s,this._normalizationScale=e!==void 0?ku(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)Sn.fromBufferAttribute(this,n),Sn.applyMatrix4(e),this.setXYZ(n,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Sn.fromBufferAttribute(this,n),Sn.applyNormalMatrix(e),this.setXYZ(n,Sn.x,Sn.y,Sn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Sn.fromBufferAttribute(this,n),Sn.transformDirection(e),this.setXYZ(n,Sn.x,Sn.y,Sn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this}setXYZW(e,n,i,s,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=s,this.data.array[e+3]=r,this}clone(e){if(e===void 0){hu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return new Cn(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new fu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){hu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)n.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):_y(e,this.data.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):xy(e,this.data.array)}}const Vd=new N,r1=new N,a1=new He;class rs{constructor(e=new N(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,s){return this.normal.set(e,n,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const s=Vd.subVectors(i,n).cross(r1.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const s=e.delta(Vd),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||a1.getNormalMatrix(e),s=this.coplanarPoint(Vd).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let o1=0;class Ti extends nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:o1++}),this.uuid=Pr(),this.name="",this.type="Material",this.blending=To,this.side=br,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Zx,this.blendDst=Jx,this.blendEquation=Jr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=$o,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Cw,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wd,this.stencilZFail=wd,this.stencilZPass=wd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Be(`Material: parameter '${n}' has value of undefined.`);continue}const s=this[n];if(s===void 0){Be(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const l=r[o];delete l.metadata,a.push(l)}return a}if(n){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new ke().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new rs().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ie().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ie().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const s=n.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=n[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class La extends Ti{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Gr;const to=new N,Vr=new N,Wr=new N,jr=new Ie,no=new Ie,wy=new ht,Bl=new N,io=new N,zl=new N,m0=new Ie,Wd=new Ie,g0=new Ie;class Jo extends Ft{constructor(e=new La){if(super(),this.isSprite=!0,this.type="Sprite",Gr===void 0){Gr=new ft;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new s1(n,5);Gr.setIndex([0,1,2,0,2,3]),Gr.setAttribute("position",new fu(i,3,0,!1)),Gr.setAttribute("uv",new fu(i,2,3,!1))}this.geometry=Gr,this.material=e,this.center=new Ie(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,n){e.camera===null&&nt('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Vr.setFromMatrixScale(this.matrixWorld),wy.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Wr.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Vr.multiplyScalar(-Wr.z);const i=this.material.rotation;let s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));const a=this.center;Hl(Bl.set(-.5,-.5,0),Wr,a,Vr,s,r),Hl(io.set(.5,-.5,0),Wr,a,Vr,s,r),Hl(zl.set(.5,.5,0),Wr,a,Vr,s,r),m0.set(0,0),Wd.set(1,0),g0.set(1,1);let o=e.ray.intersectTriangle(Bl,io,zl,!1,to);if(o===null&&(Hl(io.set(-.5,.5,0),Wr,a,Vr,s,r),Wd.set(0,1),o=e.ray.intersectTriangle(Bl,zl,io,!1,to),o===null))return;const l=e.ray.origin.distanceTo(to);l<e.near||l>e.far||n.push({distance:l,point:to.clone(),uv:Wn.getInterpolation(to,Bl,io,zl,m0,Wd,g0,new Ie),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const n=super.toJSON(e);return n.object.center=this.center.toArray(),n}}function Hl(t,e,n,i,s,r){jr.subVectors(t,n).addScalar(.5).multiply(i),s!==void 0?(no.x=r*jr.x-s*jr.y,no.y=s*jr.x+r*jr.y):no.copy(jr),t.copy(e),t.x+=no.x,t.y+=no.y,t.applyMatrix4(wy)}const ts=new N,jd=new N,Gl=new N,Vl=new N;class ol{constructor(e=new N,n=new N(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ts)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=ts.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(ts.copy(this.origin).addScaledVector(this.direction,n),ts.distanceToSquared(e))}distanceSqToSegment(e,n,i,s){jd.copy(e).add(n).multiplyScalar(.5),Gl.copy(n).sub(e).normalize(),Vl.copy(this.origin).sub(jd);const r=e.distanceTo(n)*.5,a=-this.direction.dot(Gl),o=Vl.dot(this.direction),l=-Vl.dot(Gl),c=Vl.lengthSq(),h=Math.abs(1-a*a);let d,u,f,v;if(h>0)if(d=a*l-o,u=a*o-l,v=r*h,d>=0)if(u>=-v)if(u<=v){const y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-v?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=v?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(jd).addScaledVector(Gl,u),f}intersectSphere(e,n){if(e.radius<0)return null;ts.subVectors(e.center,this.origin);const i=ts.dot(this.direction),s=ts.dot(ts)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,s,r,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,s=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,s=(e.min.x-u.x)*c),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,n)}intersectsBox(e){return this.intersectBox(e,ts)!==null}intersectTriangle(e,n,i,s,r){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,v=n.x-a.x,y=n.y-a.y,g=n.z-a.z,p=i.x-a.x,_=i.y-a.y,S=i.z-a.z,w=Math.abs(l),M=Math.abs(c),E=Math.abs(h);let x,T,U,C,O,H,z,P,W,Y,L,k;if(w>=M&&w>=E?(U=l,H=d,W=v,k=p,l>=0?(x=c,T=h,C=u,O=f,z=y,P=g,Y=_,L=S):(x=h,T=c,C=f,O=u,z=g,P=y,Y=S,L=_)):M>=E?(U=c,H=u,W=y,k=_,c>=0?(x=h,T=l,C=f,O=d,z=g,P=v,Y=S,L=p):(x=l,T=h,C=d,O=f,z=v,P=g,Y=p,L=S)):(U=h,H=f,W=g,k=S,h>=0?(x=l,T=c,C=d,O=u,z=v,P=y,Y=p,L=_):(x=c,T=l,C=u,O=d,z=y,P=v,Y=_,L=p)),U===0)return null;const F=x/U,G=T/U,Z=1/U,se=C-F*H,Re=O-G*H,K=z-F*W,ce=P-G*W,_e=Y-F*k,Le=L-G*k,ie=_e*ce-Le*K,we=se*Le-Re*_e,Ke=K*Re-ce*se;if(s){if(ie<0||we<0||Ke<0)return null}else if((ie<0||we<0||Ke<0)&&(ie>0||we>0||Ke>0))return null;const Te=ie+we+Ke;if(Te===0)return null;const Ve=Z*(ie*H+we*W+Ke*k);return(Te>0?Ve<0:Ve>0)?null:this.at(Ve/Te,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Da extends Ti{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.combine=tm,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const v0=new ht,lr=new ol,Wl=new al,_0=new N,jl=new N,Xl=new N,$l=new N,Xd=new N,Yl=new N,x0=new N,ql=new N;class dt extends Ft{constructor(e=new ft,n=new Da){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,n){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){Yl.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const h=o[l],d=r[l];h!==0&&(Xd.fromBufferAttribute(d,e),a?Yl.addScaledVector(Xd,h):Yl.addScaledVector(Xd.sub(n),h))}n.add(Yl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Wl.copy(i.boundingSphere),Wl.applyMatrix4(r),lr.copy(e.ray).recast(e.near),!(Wl.containsPoint(lr.origin)===!1&&(lr.intersectSphere(Wl,_0)===null||lr.origin.distanceToSquared(_0)>(e.far-e.near)**2))&&(v0.copy(r).invert(),lr.copy(e.ray).applyMatrix4(v0),!(i.boundingBox!==null&&lr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,lr)))}_computeIntersections(e,n,i){let s;const r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let v=0,y=u.length;v<y;v++){const g=u[v],p=a[g.materialIndex],_=Math.max(g.start,f.start),S=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let w=_,M=S;w<M;w+=3){const E=o.getX(w),x=o.getX(w+1),T=o.getX(w+2);s=Kl(this,p,e,i,c,h,d,E,x,T),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{const v=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let g=v,p=y;g<p;g+=3){const _=o.getX(g),S=o.getX(g+1),w=o.getX(g+2);s=Kl(this,a,e,i,c,h,d,_,S,w),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let v=0,y=u.length;v<y;v++){const g=u[v],p=a[g.materialIndex],_=Math.max(g.start,f.start),S=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let w=_,M=S;w<M;w+=3){const E=w,x=w+1,T=w+2;s=Kl(this,p,e,i,c,h,d,E,x,T),s&&(s.faceIndex=Math.floor(w/3),s.face.materialIndex=g.materialIndex,n.push(s))}}else{const v=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let g=v,p=y;g<p;g+=3){const _=g,S=g+1,w=g+2;s=Kl(this,a,e,i,c,h,d,_,S,w),s&&(s.faceIndex=Math.floor(g/3),n.push(s))}}}}function l1(t,e,n,i,s,r,a,o){let l;if(e.side===Rn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,e.side===br,o),l===null)return null;ql.copy(o),ql.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(ql);return c<n.near||c>n.far?null:{distance:c,point:ql.clone(),object:t}}function Kl(t,e,n,i,s,r,a,o,l,c){t.getVertexPosition(o,jl),t.getVertexPosition(l,Xl),t.getVertexPosition(c,$l);const h=l1(t,e,n,i,jl,Xl,$l,x0);if(h){const d=new N;Wn.getBarycoord(x0,jl,Xl,$l,d),s&&(h.uv=Wn.getInterpolatedAttribute(s,o,l,c,d,new Ie)),r&&(h.uv1=Wn.getInterpolatedAttribute(r,o,l,c,d,new Ie)),a&&(h.normal=Wn.getInterpolatedAttribute(a,o,l,c,d,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new N,materialIndex:0};Wn.getNormal(jl,Xl,$l,u.normal),h.face=u,h.barycoord=d}return h}class c1 extends $t{constructor(e=null,n=1,i=1,s,r,a,o,l,c=cn,h=cn,d,u){super(null,a,o,l,c,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const cr=new al,u1=new Ie(.5,.5),Zl=new N;class Qo{constructor(e=new rs,n=new rs,i=new rs,s=new rs,r=new rs,a=new rs){this.planes=[e,n,i,s,r,a]}set(e,n,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=xi,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],d=r[5],u=r[6],f=r[7],v=r[8],y=r[9],g=r[10],p=r[11],_=r[12],S=r[13],w=r[14],M=r[15];if(s[0].setComponents(c-a,f-h,p-v,M-_).normalize(),s[1].setComponents(c+a,f+h,p+v,M+_).normalize(),s[2].setComponents(c+o,f+d,p+y,M+S).normalize(),s[3].setComponents(c-o,f-d,p-y,M-S).normalize(),i)s[4].setComponents(l,u,g,w).normalize(),s[5].setComponents(c-l,f-u,p-g,M-w).normalize();else if(s[4].setComponents(c-l,f-u,p-g,M-w).normalize(),n===xi)s[5].setComponents(c+l,f+u,p+g,M+w).normalize();else if(n===Ko)s[5].setComponents(l,u,g,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),cr.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cr)}intersectsSprite(e){cr.center.set(0,0,0);const n=u1.distanceTo(e.center);return cr.radius=.7071067811865476+n,cr.applyMatrix4(e.matrixWorld),this.intersectsSphere(cr)}intersectsSphere(e){const n=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(n[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const s=n[i];if(Zl.x=s.normal.x>0?e.max.x:e.min.x,Zl.y=s.normal.y>0?e.max.y:e.min.y,Zl.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(Zl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const y0=new ht;class hm{constructor(){this.coordinateSystem=xi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let s=0;s<n.length;s++){const r=n[s];y0.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Qo),i[s].setFromProjectionMatrix(y0,r.coordinateSystem,r.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)n[s]===void 0&&(n[s]=new Qo),n[s].copy(i[s]);return this._count=e._count,this}clone(){return new hm().copy(this)}}class $n extends Ti{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const pu=new N,mu=new N,S0=new ht,so=new ol,Jl=new al,$d=new N,M0=new N;class ys extends Ft{constructor(e=new ft,n=new $n){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let s=1,r=n.count;s<r;s++)pu.fromBufferAttribute(n,s-1),mu.fromBufferAttribute(n,s),i[s]=i[s-1],i[s]+=pu.distanceTo(mu);e.setAttribute("lineDistance",new ot(i,1))}else Be("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,s=this.matrixWorld,r=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Jl.copy(i.boundingSphere),Jl.applyMatrix4(s),Jl.radius+=r,e.ray.intersectsSphere(Jl)===!1)return;S0.copy(s).invert(),so.copy(e.ray).applyMatrix4(S0);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,a.start),v=Math.min(h.count,a.start+a.count);for(let y=f,g=v-1;y<g;y+=c){const p=h.getX(y),_=h.getX(y+1),S=Ql(this,e,so,l,p,_,y);S&&n.push(S)}if(this.isLineLoop){const y=h.getX(v-1),g=h.getX(f),p=Ql(this,e,so,l,y,g,v-1);p&&n.push(p)}}else{const f=Math.max(0,a.start),v=Math.min(u.count,a.start+a.count);for(let y=f,g=v-1;y<g;y+=c){const p=Ql(this,e,so,l,y,y+1,y);p&&n.push(p)}if(this.isLineLoop){const y=Ql(this,e,so,l,v-1,f,v-1);y&&n.push(y)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function Ql(t,e,n,i,s,r,a){const o=t.geometry.attributes.position;if(pu.fromBufferAttribute(o,s),mu.fromBufferAttribute(o,r),n.distanceSqToSegment(pu,mu,$d,M0)>i)return;$d.applyMatrix4(t.matrixWorld);const c=e.ray.origin.distanceTo($d);if(!(c<e.near||c>e.far))return{distance:c,point:M0.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}const E0=new N,w0=new N;class gu extends ys{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let s=0,r=n.count;s<r;s+=2)E0.fromBufferAttribute(n,s),w0.fromBufferAttribute(n,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+E0.distanceTo(w0);e.setAttribute("lineDistance",new ot(i,1))}else Be("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ds extends Ti{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new ke(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const T0=new ht,Qf=new ol,ec=new al,tc=new N;class yr extends Ft{constructor(e=new ft,n=new ds){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,s=this.matrixWorld,r=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ec.copy(i.boundingSphere),ec.applyMatrix4(s),ec.radius+=r,e.ray.intersectsSphere(ec)===!1)return;T0.copy(s).invert(),Qf.copy(e.ray).applyMatrix4(T0);const o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let v=u,y=f;v<y;v++){const g=c.getX(v);tc.fromBufferAttribute(d,g),b0(tc,g,l,s,e,n,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let v=u,y=f;v<y;v++)tc.fromBufferAttribute(d,v),b0(tc,v,l,s,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const s=n[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}}function b0(t,e,n,i,s,r,a){const o=Qf.distanceSqToPoint(t);if(o<n){const l=new N;Qf.closestPointToPoint(t,l),l.applyMatrix4(i);const c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Ty extends $t{constructor(e=[],n=Pa,i,s,r,a,o,l,c,h){super(e,n,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class za extends $t{constructor(e,n,i,s,r,a,o,l,c){super(e,n,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ia extends $t{constructor(e,n,i=$i,s,r,a,o=cn,l=cn,c,h=Js,d=1){if(h!==Js&&h!==zs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:n,depth:d};super(u,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cm(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class by extends Ia{constructor(e,n=$i,i=Pa,s,r,a=cn,o=cn,l,c=Js){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,n,i,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ay extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Vt extends ft{constructor(e=1,n=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;v("z","y","x",-1,-1,i,n,e,a,r,0),v("z","y","x",1,-1,i,n,-e,a,r,1),v("x","z","y",1,1,e,i,n,s,a,2),v("x","z","y",1,-1,e,i,-n,s,a,3),v("x","y","z",1,-1,e,n,i,s,r,4),v("x","y","z",-1,-1,e,n,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ot(c,3)),this.setAttribute("normal",new ot(h,3)),this.setAttribute("uv",new ot(d,2));function v(y,g,p,_,S,w,M,E,x,T,U){const C=w/x,O=M/T,H=w/2,z=M/2,P=E/2,W=x+1,Y=T+1;let L=0,k=0;const F=new N;for(let G=0;G<Y;G++){const Z=G*O-z;for(let se=0;se<W;se++){const Re=se*C-H;F[y]=Re*_,F[g]=Z*S,F[p]=P,c.push(F.x,F.y,F.z),F[y]=0,F[g]=0,F[p]=E>0?1:-1,h.push(F.x,F.y,F.z),d.push(se/x),d.push(1-G/T),L+=1}}for(let G=0;G<T;G++)for(let Z=0;Z<x;Z++){const se=u+Z+W*G,Re=u+Z+W*(G+1),K=u+(Z+1)+W*(G+1),ce=u+(Z+1)+W*G;l.push(se,Re,ce),l.push(Re,K,ce),k+=6}o.addGroup(f,k,U),f+=k,u+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Vt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class fm extends ft{constructor(e=1,n=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:s},n=Math.max(3,n);const r=[],a=[],o=[],l=[],c=new N,h=new Ie;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=n;d++,u+=3){const f=i+d/n*s;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=n;d++)r.push(d,d+1,0);this.setIndex(r),this.setAttribute("position",new ot(a,3)),this.setAttribute("normal",new ot(o,3)),this.setAttribute("uv",new ot(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new fm(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Ui extends ft{constructor(e=1,n=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};const c=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let v=0;const y=[],g=i/2;let p=0;_(),a===!1&&(e>0&&S(!0),n>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ot(d,3)),this.setAttribute("normal",new ot(u,3)),this.setAttribute("uv",new ot(f,2));function _(){const w=new N,M=new N;let E=0;const x=(n-e)/i;for(let T=0;T<=r;T++){const U=[],C=T/r,O=C*(n-e)+e;for(let H=0;H<=s;H++){const z=H/s,P=z*l+o,W=Math.sin(P),Y=Math.cos(P);M.x=O*W,M.y=-C*i+g,M.z=O*Y,d.push(M.x,M.y,M.z),w.set(W,x,Y).normalize(),u.push(w.x,w.y,w.z),f.push(z,1-C),U.push(v++)}y.push(U)}for(let T=0;T<s;T++)for(let U=0;U<r;U++){const C=y[U][T],O=y[U+1][T],H=y[U+1][T+1],z=y[U][T+1];(e>0||U!==0)&&(h.push(C,O,z),E+=3),(n>0||U!==r-1)&&(h.push(O,H,z),E+=3)}c.addGroup(p,E,0),p+=E}function S(w){const M=v,E=new Ie,x=new N;let T=0;const U=w===!0?e:n,C=w===!0?1:-1;for(let H=1;H<=s;H++)d.push(0,g*C,0),u.push(0,C,0),f.push(.5,.5),v++;const O=v;for(let H=0;H<=s;H++){const P=H/s*l+o,W=Math.cos(P),Y=Math.sin(P);x.x=U*Y,x.y=g*C,x.z=U*W,d.push(x.x,x.y,x.z),u.push(0,C,0),E.x=W*.5+.5,E.y=Y*.5*C+.5,f.push(E.x,E.y),v++}for(let H=0;H<s;H++){const z=M+H,P=O+H;w===!0?h.push(P,P+1,z):h.push(P+1,P,z),T+=3}c.addGroup(p,T,w===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ui(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class ll extends Ui{constructor(e=1,n=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,n,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new ll(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const nc=new N,ic=new N,Yd=new N,sc=new Wn;class Ry extends ft{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){const s=Math.pow(10,4),r=Math.cos(bo*n),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u=new Map,f=[];for(let v=0;v<l;v+=3){a?(c[0]=a.getX(v),c[1]=a.getX(v+1),c[2]=a.getX(v+2)):(c[0]=v,c[1]=v+1,c[2]=v+2);const{a:y,b:g,c:p}=sc;if(y.fromBufferAttribute(o,c[0]),g.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),sc.getNormal(Yd),d[0]=`${Math.round(y.x*s)},${Math.round(y.y*s)},${Math.round(y.z*s)}`,d[1]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,d[2]=`${Math.round(p.x*s)},${Math.round(p.y*s)},${Math.round(p.z*s)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let _=0;_<3;_++){const S=(_+1)%3,w=d[_],M=d[S],E=sc[h[_]],x=sc[h[S]],T=`${w}_${M}`,U=`${M}_${w}`,C=u.get(U);C?(Yd.dot(C.normal)<=r&&(f.push(E.x,E.y,E.z),f.push(x.x,x.y,x.z)),u.set(U,null)):u.has(T)||u.set(T,{index0:c[_],index1:c[S],normal:Yd.clone()})}}for(const v of u.values())if(v){const{index0:y,index1:g}=v;nc.fromBufferAttribute(o,y),ic.fromBufferAttribute(o,g),f.push(nc.x,nc.y,nc.z),f.push(ic.x,ic.y,ic.z)}this.setAttribute("position",new ot(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Bu extends ft{constructor(e=1,n=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:s};const r=e/2,a=n/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=e/o,u=n/l,f=[],v=[],y=[],g=[];for(let p=0;p<h;p++){const _=p*u-a;for(let S=0;S<c;S++){const w=S*d-r;v.push(w,-_,0),y.push(0,0,1),g.push(S/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){const S=_+c*p,w=_+c*(p+1),M=_+1+c*(p+1),E=_+1+c*p;f.push(S,w,E),f.push(w,M,E)}this.setIndex(f),this.setAttribute("position",new ot(v,3)),this.setAttribute("normal",new ot(y,3)),this.setAttribute("uv",new ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Bu(e.width,e.height,e.widthSegments,e.heightSegments)}}class vu extends ft{constructor(e=.5,n=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:n,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);const o=[],l=[],c=[],h=[];let d=e;const u=(n-e)/s,f=new N,v=new Ie;for(let y=0;y<=s;y++){for(let g=0;g<=i;g++){const p=r+g/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),v.x=(f.x/n+1)/2,v.y=(f.y/n+1)/2,h.push(v.x,v.y)}d+=u}for(let y=0;y<s;y++){const g=y*(i+1);for(let p=0;p<i;p++){const _=p+g,S=_,w=_+i+1,M=_+i+2,E=_+1;o.push(S,w,E),o.push(w,M,E)}}this.setIndex(o),this.setAttribute("position",new ot(l,3)),this.setAttribute("normal",new ot(c,3)),this.setAttribute("uv",new ot(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new vu(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}}class gr extends ft{constructor(e=1,n=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new N,u=new N,f=[],v=[],y=[],g=[];for(let p=0;p<=i;p++){const _=[],S=p/i,w=a+S*o,M=e*Math.cos(w),E=Math.sqrt(e*e-M*M);let x=0;p===0&&a===0?x=.5/n:p===i&&l===Math.PI&&(x=-.5/n);for(let T=0;T<=n;T++){const U=T/n,C=s+U*r;d.x=-E*Math.cos(C),d.y=M,d.z=E*Math.sin(C),v.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),g.push(U+x,1-S),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<n;_++){const S=h[p][_+1],w=h[p][_],M=h[p+1][_],E=h[p+1][_+1];(p!==0||a>0)&&f.push(S,w,E),(p!==i-1||l<Math.PI)&&f.push(w,M,E)}this.setIndex(f),this.setAttribute("position",new ot(v,3)),this.setAttribute("normal",new ot(y,3)),this.setAttribute("uv",new ot(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new gr(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Ua(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const s=t[n][i];if(A0(s))s.isRenderTargetTexture?(Be("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=s.clone();else if(Array.isArray(s))if(A0(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[n][i]=r}else e[n][i]=s.slice();else e[n][i]=s}}return e}function Mn(t){const e={};for(let n=0;n<t.length;n++){const i=Ua(t[n]);for(const s in i)e[s]=i[s]}return e}function A0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function d1(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Cy(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const h1={clone:Ua,merge:Mn};var f1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,p1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ri extends Ti{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=f1,this.fragmentShader=p1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ua(e.uniforms),this.uniformsGroups=d1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?n.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[s]={type:"m4",value:a.toArray()}:n.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=n[s.value]||null;break;case"c":this.uniforms[i].value=new ke().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ie().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new At().fromArray(s.value);break;case"m3":this.uniforms[i].value=new He().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ht().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class m1 extends ri{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Py extends Ti{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ke(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cu,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class g1 extends Ti{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new ke(16777215),this.specular=new ke(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cu,this.normalScale=new Ie(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xs,this.combine=tm,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class v1 extends Ti{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Aw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class _1 extends Ti{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class zu extends $n{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}const Ao={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(R0(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!R0(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function R0(t){try{const e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class x1{constructor(e,n,i){const s=this;let r=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],v=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return v}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const y1=new x1;class cl{constructor(e){this.manager=e!==void 0?e:y1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){const i=this;return new Promise(function(s,r){i.load(e,s,n,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}cl.DEFAULT_MATERIAL_NAME="__DEFAULT";const ns={};class S1 extends Error{constructor(e,n){super(e),this.response=n}}class M1 extends cl{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,n,i,s){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=Ao.get(`file:${e}`);if(r!==void 0){this.manager.itemStart(e),setTimeout(()=>{n&&n(r),this.manager.itemEnd(e)},0);return}if(ns[e]!==void 0){ns[e].push({onLoad:n,onProgress:i,onError:s});return}ns[e]=[],ns[e].push({onLoad:n,onProgress:i,onError:s});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Be("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=ns[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,v=f!==0;let y=0;const g=new ReadableStream({start(p){_();function _(){d.read().then(({done:S,value:w})=>{if(S)p.close();else{y+=w.byteLength;const M=new ProgressEvent("progress",{lengthComputable:v,loaded:y,total:f});for(let E=0,x=h.length;E<x;E++){const T=h[E];T.onProgress&&T.onProgress(M)}p.enqueue(w),_()}},S=>{p.error(S)})}}});return new Response(g)}else throw new S1(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(v=>f.decode(v))}}}).then(c=>{Ao.add(`file:${e}`,c);const h=ns[e];delete ns[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=ns[e];if(h===void 0)throw this.manager.itemError(e),c;delete ns[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}const Xr=new WeakMap;class E1 extends cl{constructor(e){super(e)}load(e,n,i,s){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const r=this,a=Ao.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(e),setTimeout(function(){n&&n(a),r.manager.itemEnd(e)},0);else{let d=Xr.get(a);d===void 0&&(d=[],Xr.set(a,d)),d.push({onLoad:n,onError:s})}return a}const o=Zo("img");function l(){h(),n&&n(this);const d=Xr.get(this)||[];for(let u=0;u<d.length;u++){const f=d[u];f.onLoad&&f.onLoad(this)}Xr.delete(this),r.manager.itemEnd(e)}function c(d){h(),s&&s(d),Ao.remove(`image:${e}`);const u=Xr.get(this)||[];for(let f=0;f<u.length;f++){const v=u[f];v.onError&&v.onError(d)}Xr.delete(this),r.manager.itemError(e),r.manager.itemEnd(e)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Ao.add(`image:${e}`,o),r.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}}class w1 extends cl{constructor(e){super(e)}load(e,n,i,s){const r=new $t,a=new E1(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){r.image=o,r.needsUpdate=!0,n!==void 0&&n(r)},i,s),r}}class pm extends Ft{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class T1 extends pm{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const qd=new ht,C0=new N,P0=new N;class b1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ie(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new ht,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Qo,this._frameExtents=new Ie(1,1),this._viewportCount=1,this._viewports=[new At(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;C0.setFromMatrixPosition(e.matrixWorld),n.position.copy(C0),P0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(P0),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,s){qd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(qd,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;e.coordinateSystem===Ko||e.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply(qd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const rc=new N,ac=new qi,Pi=new N;class Ny extends Ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ht,this.projectionMatrix=new ht,this.projectionMatrixInverse=new ht,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(rc,ac,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,ac,Pi.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(rc,ac,Pi),Pi.x===1&&Pi.y===1&&Pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(rc,ac,Pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ps=new N,N0=new Ie,L0=new Ie;class Gn extends Ny{constructor(e=50,n=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Jf*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(bo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jf*2*Math.atan(Math.tan(bo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Ps.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z),Ps.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ps.x,Ps.y).multiplyScalar(-e/Ps.z)}getViewSize(e,n){return this.getViewBounds(e,N0,L0),n.subVectors(L0,N0)}setViewOffset(e,n,i,s,r,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(bo*.5*this.fov)/this.zoom,i=2*n,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,n-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Ly extends Ny{constructor(e=-1,n=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+n,l=s-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class A1 extends b1{constructor(){super(new Ly(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class D0 extends pm{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ft.DEFAULT_UP),this.updateMatrix(),this.target=new Ft,this.shadow=new A1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}class R1 extends pm{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}const $r=-90,Yr=1;class ep extends Ft{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new Gn($r,Yr,e,n);s.layers=this.layers,this.add(s);const r=new Gn($r,Yr,e,n);r.layers=this.layers,this.add(r);const a=new Gn($r,Yr,e,n);a.layers=this.layers,this.add(a);const o=new Gn($r,Yr,e,n);o.layers=this.layers,this.add(o);const l=new Gn($r,Yr,e,n);l.layers=this.layers,this.add(l);const c=new Gn($r,Yr,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,s,r,a,o,l]=n;for(const c of n)this.remove(c);if(e===xi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ko)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,r),e.setRenderTarget(i,1,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,s),g&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(d,u,f),e.xr.enabled=v,i.texture.needsPMREMUpdate=!0}}class C1 extends Gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const I0=new ht;class Dy{constructor(e,n,i=0,s=1/0){this.ray=new ol(e,n),this.near=i,this.far=s,this.camera=null,this.layers=new um,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):nt("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return I0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(I0),this}intersectObject(e,n=!0,i=[]){return tp(e,this,i,n),i.sort(U0),i}intersectObjects(e,n=!0,i=[]){for(let s=0,r=e.length;s<r;s++)tp(e[s],this,i,n);return i.sort(U0),i}}function U0(t,e){return t.distance-e.distance}function tp(t,e,n,i){let s=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(s=!1),s===!0&&i===!0){const r=t.children;for(let a=0,o=r.length;a<o;a++)tp(r[a],e,n,!0)}}class F0{constructor(e=1,n=0,i=0){this.radius=e,this.phi=n,this.theta=i}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Ye(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(Ye(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const O0=new N;let oc,Kd;class k0 extends Ft{constructor(e=new N(0,0,1),n=new N(0,0,0),i=1,s=16776960,r=i*.2,a=r*.2){super(),this.type="ArrowHelper",oc===void 0&&(oc=new ft,oc.setAttribute("position",new ot([0,0,0,0,1,0],3)),Kd=new ll(.5,1,5,1),Kd.translate(0,-.5,0)),this.position.copy(n),this.line=new ys(oc,new $n({color:s,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new dt(Kd,new Da({color:s,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(i,r,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{O0.set(e.z,0,-e.x).normalize();const n=Math.acos(e.y);this.quaternion.setFromAxisAngle(O0,n)}}setLength(e,n=e*.2,i=n*.2){this.line.scale.set(1,Math.max(1e-4,e-n),1),this.line.updateMatrix(),this.cone.scale.set(i,n,i),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class P1 extends nr{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function B0(t,e,n,i){const s=N1(i);switch(n){case uy:return t*e;case hy:return t*e/s.components*s.byteLength;case am:return t*e/s.components*s.byteLength;case Ar:return t*e*2/s.components*s.byteLength;case om:return t*e*2/s.components*s.byteLength;case dy:return t*e*3/s.components*s.byteLength;case Vi:return t*e*4/s.components*s.byteLength;case lm:return t*e*4/s.components*s.byteLength;case Pc:case Nc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Lc:case Dc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Ef:case Tf:return Math.max(t,16)*Math.max(e,8)/4;case Mf:case wf:return Math.max(t,8)*Math.max(e,8)/2;case bf:case Af:case Cf:case Pf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Rf:case ou:case Nf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Lf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Df:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case If:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Uf:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Ff:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Of:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case kf:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Bf:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case zf:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Hf:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Gf:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Vf:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Wf:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case jf:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Xf:case $f:case Yf:return Math.ceil(t/4)*Math.ceil(e/4)*16;case qf:case Kf:return Math.ceil(t/4)*Math.ceil(e/4)*8;case lu:case Zf:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function N1(t){switch(t){case Vn:case ay:return{byteLength:1,components:1};case qo:case oy:case Yi:return{byteLength:2,components:1};case sm:case rm:return{byteLength:2,components:4};case $i:case im:case Gi:return{byteLength:4,components:1};case ly:case cy:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:em}}));typeof window<"u"&&(window.__THREE__?Be("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=em);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Iy(){let t=null,e=!1,n=null,i=null;function s(r,a){i=t.requestAnimationFrame(s),n(r,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(s),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){n=r},setContext:function(r){t=r}}}function L1(t){const e=new WeakMap;function n(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=t.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=t.HALF_FLOAT:f=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=t.SHORT;else if(c instanceof Uint32Array)f=t.UNSIGNED_INT;else if(c instanceof Int32Array)f=t.INT;else if(c instanceof Int8Array)f=t.BYTE;else if(c instanceof Uint8Array)f=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(t.bindBuffer(c,o),d.length===0)t.bufferSubData(c,0,h);else{d.sort((f,v)=>f.start-v.start);let u=0;for(let f=1;f<d.length;f++){const v=d[u],y=d[f];y.start<=v.start+v.count+1?v.count=Math.max(v.count,y.start+y.count-v.start):(++u,d[u]=y)}d.length=u+1;for(let f=0,v=d.length;f<v;f++){const y=d[f];t.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var D1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,I1=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,U1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,F1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,O1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,k1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,B1=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,z1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,H1=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,G1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,V1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,W1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,j1=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,X1=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,$1=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Y1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,K1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Q1=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,eT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,tT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,nT=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,iT=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,sT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,aT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,oT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lT="gl_FragColor = linearToOutputTexel( gl_FragColor );",cT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,uT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,dT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,hT=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,fT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pT=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,mT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_T=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xT=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,yT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ST=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,MT=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ET=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,wT=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,TT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bT=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,AT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,RT=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,CT=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,PT=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,NT=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,LT=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,DT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,IT=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,UT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,FT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,OT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,kT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,BT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,HT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,GT=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,VT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,WT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,jT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,XT=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$T=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,YT=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,qT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,KT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,ZT=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,JT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,QT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,eb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,tb=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,nb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ib=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ab=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ob=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,lb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ub=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,db=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,pb=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,mb=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,gb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,vb=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,_b=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,xb=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,yb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Sb=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Mb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Eb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tb=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,bb=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,Ab=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Rb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Pb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Nb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Lb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Db=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ib=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ub=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ob=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Bb=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,zb=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,Hb=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Vb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,jb=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Xb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,$b=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Yb=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,qb=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Zb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jb=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Qb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,eA=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,tA=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nA=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,iA=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sA=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rA=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aA=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,oA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,lA=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,cA=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,uA=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,dA=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,$e={alphahash_fragment:D1,alphahash_pars_fragment:I1,alphamap_fragment:U1,alphamap_pars_fragment:F1,alphatest_fragment:O1,alphatest_pars_fragment:k1,aomap_fragment:B1,aomap_pars_fragment:z1,batching_pars_vertex:H1,batching_vertex:G1,begin_vertex:V1,beginnormal_vertex:W1,bsdfs:j1,iridescence_fragment:X1,bumpmap_pars_fragment:$1,clipping_planes_fragment:Y1,clipping_planes_pars_fragment:q1,clipping_planes_pars_vertex:K1,clipping_planes_vertex:Z1,color_fragment:J1,color_pars_fragment:Q1,color_pars_vertex:eT,color_vertex:tT,common:nT,defaultnormal_vertex:iT,displacementmap_pars_vertex:sT,displacementmap_vertex:rT,emissivemap_fragment:aT,emissivemap_pars_fragment:oT,colorspace_fragment:lT,colorspace_pars_fragment:cT,envmap_fragment:uT,envmap_common_pars_fragment:dT,envmap_pars_fragment:hT,envmap_pars_vertex:fT,envmap_physical_pars_fragment:wT,envmap_vertex:pT,fog_vertex:mT,fog_pars_vertex:gT,fog_fragment:vT,fog_pars_fragment:_T,gradientmap_pars_fragment:xT,lightmap_pars_fragment:yT,lights_lambert_fragment:ST,lights_lambert_pars_fragment:MT,lights_pars_begin:ET,lights_toon_fragment:TT,lights_toon_pars_fragment:bT,lights_phong_fragment:AT,lights_phong_pars_fragment:RT,lights_physical_fragment:CT,lights_physical_pars_fragment:PT,lights_fragment_begin:NT,lights_fragment_maps:LT,lights_fragment_end:DT,lightprobes_pars_fragment:IT,logdepthbuf_fragment:UT,logdepthbuf_pars_fragment:FT,logdepthbuf_pars_vertex:OT,logdepthbuf_vertex:kT,map_fragment:BT,map_pars_fragment:zT,map_particle_fragment:HT,map_particle_pars_fragment:GT,metalnessmap_fragment:VT,metalnessmap_pars_fragment:WT,morphinstance_vertex:jT,morphcolor_vertex:XT,morphnormal_vertex:$T,morphtarget_pars_vertex:YT,morphtarget_vertex:qT,normal_fragment_begin:KT,normal_fragment_maps:ZT,normal_pars_fragment:JT,normal_pars_vertex:QT,normal_vertex:eb,normalmap_pars_fragment:tb,clearcoat_normal_fragment_begin:nb,clearcoat_normal_fragment_maps:ib,clearcoat_pars_fragment:sb,iridescence_pars_fragment:rb,opaque_fragment:ab,packing:ob,premultiplied_alpha_fragment:lb,project_vertex:cb,dithering_fragment:ub,dithering_pars_fragment:db,roughnessmap_fragment:hb,roughnessmap_pars_fragment:fb,shadowmap_pars_fragment:pb,shadowmap_pars_vertex:mb,shadowmap_vertex:gb,shadowmask_pars_fragment:vb,skinbase_vertex:_b,skinning_pars_vertex:xb,skinning_vertex:yb,skinnormal_vertex:Sb,specularmap_fragment:Mb,specularmap_pars_fragment:Eb,tonemapping_fragment:wb,tonemapping_pars_fragment:Tb,transmission_fragment:bb,transmission_pars_fragment:Ab,uv_pars_fragment:Rb,uv_pars_vertex:Cb,uv_vertex:Pb,worldpos_vertex:Nb,background_vert:Lb,background_frag:Db,backgroundCube_vert:Ib,backgroundCube_frag:Ub,cube_vert:Fb,cube_frag:Ob,depth_vert:kb,depth_frag:Bb,distance_vert:zb,distance_frag:Hb,equirect_vert:Gb,equirect_frag:Vb,linedashed_vert:Wb,linedashed_frag:jb,meshbasic_vert:Xb,meshbasic_frag:$b,meshlambert_vert:Yb,meshlambert_frag:qb,meshmatcap_vert:Kb,meshmatcap_frag:Zb,meshnormal_vert:Jb,meshnormal_frag:Qb,meshphong_vert:eA,meshphong_frag:tA,meshphysical_vert:nA,meshphysical_frag:iA,meshtoon_vert:sA,meshtoon_frag:rA,points_vert:aA,points_frag:oA,shadow_vert:lA,shadow_frag:cA,sprite_vert:uA,sprite_frag:dA},Me={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new He}},envmap:{envMap:{value:null},envMapRotation:{value:new He},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new He}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new He}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new He},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new He},normalScale:{value:new Ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new He},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new He}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new He}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new He}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0},uvTransform:{value:new He}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new He},alphaMap:{value:null},alphaMapTransform:{value:new He},alphaTest:{value:0}}},Oi={basic:{uniforms:Mn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Mn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ke(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Mn([Me.common,Me.specularmap,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,Me.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Mn([Me.common,Me.envmap,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.roughnessmap,Me.metalnessmap,Me.fog,Me.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Mn([Me.common,Me.aomap,Me.lightmap,Me.emissivemap,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.gradientmap,Me.fog,Me.lights,{emissive:{value:new ke(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Mn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,Me.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Mn([Me.points,Me.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Mn([Me.common,Me.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Mn([Me.common,Me.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Mn([Me.common,Me.bumpmap,Me.normalmap,Me.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Mn([Me.sprite,Me.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new He},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new He}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:Mn([Me.common,Me.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:Mn([Me.lights,Me.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Oi.physical={uniforms:Mn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new He},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new He},clearcoatNormalScale:{value:new Ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new He},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new He},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new He},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new He},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new He},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new He},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new He},transmissionSamplerSize:{value:new Ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new He},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new He},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new He},anisotropyVector:{value:new Ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new He}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const lc={r:0,b:0,g:0},hA=new ht,Uy=new He;Uy.set(-1,0,0,0,1,0,0,0,1);function fA(t,e,n,i,s,r){const a=new ke(0);let o=s===!0?0:1,l,c,h=null,d=0,u=null;function f(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){const w=_.backgroundBlurriness>0;S=e.get(S,w)}return S}function v(_){let S=!1;const w=f(_);w===null?g(a,o):w&&w.isColor&&(g(w,1),S=!0);const M=t.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,r),(t.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function y(_,S){const w=f(S);w&&w.isCubeTexture?(c===void 0&&(c=new dt(new Vt(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:Ua(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,E,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=w,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hA.makeRotationFromEuler(S.backgroundRotation)).transpose(),w.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Uy),c.material.toneMapped=Qe.getTransfer(w.colorSpace)!==ct,(h!==w||d!==w.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,h=w,d=w.version,u=t.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):w&&w.isTexture&&(l===void 0&&(l=new dt(new Bu(2,2),new ri({name:"BackgroundMaterial",uniforms:Ua(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:br,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=w,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Qe.getTransfer(w.colorSpace)!==ct,w.matrixAutoUpdate===!0&&w.updateMatrix(),l.material.uniforms.uvTransform.value.copy(w.matrix),(h!==w||d!==w.version||u!==t.toneMapping)&&(l.material.needsUpdate=!0,h=w,d=w.version,u=t.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function g(_,S){_.getRGB(lc,Cy(t)),n.buffers.color.setClear(lc.r,lc.g,lc.b,S,r)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,S=1){a.set(_),o=S,g(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,g(a,o)},render:v,addToRenderList:y,dispose:p}}function pA(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,a=!1;function o(O,H,z,P,W){let Y=!1;const L=d(O,P,z,H);r!==L&&(r=L,c(r.object)),Y=f(O,P,z,W),Y&&v(O,P,z,W),W!==null&&e.update(W,t.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,w(O,H,z,P),W!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return t.createVertexArray()}function c(O){return t.bindVertexArray(O)}function h(O){return t.deleteVertexArray(O)}function d(O,H,z,P){const W=P.wireframe===!0;let Y=i[H.id];Y===void 0&&(Y={},i[H.id]=Y);const L=O.isInstancedMesh===!0?O.id:0;let k=Y[L];k===void 0&&(k={},Y[L]=k);let F=k[z.id];F===void 0&&(F={},k[z.id]=F);let G=F[W];return G===void 0&&(G=u(l()),F[W]=G),G}function u(O){const H=[],z=[],P=[];for(let W=0;W<n;W++)H[W]=0,z[W]=0,P[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:z,attributeDivisors:P,object:O,attributes:{},index:null}}function f(O,H,z,P){const W=r.attributes,Y=H.attributes;let L=0;const k=z.getAttributes();for(const F in k)if(k[F].location>=0){const Z=W[F];let se=Y[F];if(se===void 0&&(F==="instanceMatrix"&&O.instanceMatrix&&(se=O.instanceMatrix),F==="instanceColor"&&O.instanceColor&&(se=O.instanceColor)),Z===void 0||Z.attribute!==se||se&&Z.data!==se.data)return!0;L++}return r.attributesNum!==L||r.index!==P}function v(O,H,z,P){const W={},Y=H.attributes;let L=0;const k=z.getAttributes();for(const F in k)if(k[F].location>=0){let Z=Y[F];Z===void 0&&(F==="instanceMatrix"&&O.instanceMatrix&&(Z=O.instanceMatrix),F==="instanceColor"&&O.instanceColor&&(Z=O.instanceColor));const se={};se.attribute=Z,Z&&Z.data&&(se.data=Z.data),W[F]=se,L++}r.attributes=W,r.attributesNum=L,r.index=P}function y(){const O=r.newAttributes;for(let H=0,z=O.length;H<z;H++)O[H]=0}function g(O){p(O,0)}function p(O,H){const z=r.newAttributes,P=r.enabledAttributes,W=r.attributeDivisors;z[O]=1,P[O]===0&&(t.enableVertexAttribArray(O),P[O]=1),W[O]!==H&&(t.vertexAttribDivisor(O,H),W[O]=H)}function _(){const O=r.newAttributes,H=r.enabledAttributes;for(let z=0,P=H.length;z<P;z++)H[z]!==O[z]&&(t.disableVertexAttribArray(z),H[z]=0)}function S(O,H,z,P,W,Y,L){L===!0?t.vertexAttribIPointer(O,H,z,W,Y):t.vertexAttribPointer(O,H,z,P,W,Y)}function w(O,H,z,P){y();const W=P.attributes,Y=z.getAttributes(),L=H.defaultAttributeValues;for(const k in Y){const F=Y[k];if(F.location>=0){let G=W[k];if(G===void 0&&(k==="instanceMatrix"&&O.instanceMatrix&&(G=O.instanceMatrix),k==="instanceColor"&&O.instanceColor&&(G=O.instanceColor)),G!==void 0){const Z=G.normalized,se=G.itemSize,Re=e.get(G);if(Re===void 0)continue;const K=Re.buffer,ce=Re.type,_e=Re.bytesPerElement,Le=ce===t.INT||ce===t.UNSIGNED_INT||G.gpuType===im;if(G.isInterleavedBufferAttribute){const ie=G.data,we=ie.isInterleavedBuffer===!0?ie.stride:ie.itemSize,Ke=G.offset;if(ie.isInstancedInterleavedBuffer||ie.isInstancedBufferAttribute){for(let Te=0;Te<F.locationSize;Te++)p(F.location+Te,ie.meshPerAttribute);O.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ie.meshPerAttribute*ie.count)}else for(let Te=0;Te<F.locationSize;Te++)g(F.location+Te);t.bindBuffer(t.ARRAY_BUFFER,K);for(let Te=0;Te<F.locationSize;Te++)S(F.location+Te,se/F.locationSize,ce,Z,we*_e,(Ke+se/F.locationSize*Te)*_e,Le)}else{if(G.isInstancedBufferAttribute){for(let ie=0;ie<F.locationSize;ie++)p(F.location+ie,G.meshPerAttribute);O.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ie=0;ie<F.locationSize;ie++)g(F.location+ie);t.bindBuffer(t.ARRAY_BUFFER,K);for(let ie=0;ie<F.locationSize;ie++)S(F.location+ie,se/F.locationSize,ce,Z,se*_e,se/F.locationSize*ie*_e,Le)}}else if(L!==void 0){const Z=L[k];if(Z!==void 0)switch(Z.length){case 2:t.vertexAttrib2fv(F.location,Z);break;case 3:t.vertexAttrib3fv(F.location,Z);break;case 4:t.vertexAttrib4fv(F.location,Z);break;default:t.vertexAttrib1fv(F.location,Z)}}}}_()}function M(){U();for(const O in i){const H=i[O];for(const z in H){const P=H[z];for(const W in P){const Y=P[W];for(const L in Y)h(Y[L].object),delete Y[L];delete P[W]}}delete i[O]}}function E(O){if(i[O.id]===void 0)return;const H=i[O.id];for(const z in H){const P=H[z];for(const W in P){const Y=P[W];for(const L in Y)h(Y[L].object),delete Y[L];delete P[W]}}delete i[O.id]}function x(O){for(const H in i){const z=i[H];for(const P in z){const W=z[P];if(W[O.id]===void 0)continue;const Y=W[O.id];for(const L in Y)h(Y[L].object),delete Y[L];delete W[O.id]}}}function T(O){for(const H in i){const z=i[H],P=O.isInstancedMesh===!0?O.id:0,W=z[P];if(W!==void 0){for(const Y in W){const L=W[Y];for(const k in L)h(L[k].object),delete L[k];delete W[Y]}delete z[P],Object.keys(z).length===0&&delete i[H]}}}function U(){C(),a=!0,r!==s&&(r=s,c(r.object))}function C(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:U,resetDefaultState:C,dispose:M,releaseStatesOfGeometry:E,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:g,disableUnusedAttributes:_}}function mA(t,e,n){let i;function s(l){i=l}function r(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){h!==0&&(t.drawArraysInstanced(i,l,c,h),n.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];n.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function gA(t,e,n,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");s=t.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Vi&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const T=x===Yi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Vn&&x!==Gi&&!T&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const h=l(c);h!==c&&(Be("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Be("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&d===!0&&Be("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),v=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),g=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),_=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),w=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),M=t.getParameter(t.MAX_SAMPLES),E=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:v,maxTextureSize:y,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:w,maxSamples:M,samples:E}}function vA(t){const e=this;let n=null,i=0,s=!1,r=!1;const a=new rs,o=new He,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,f){const v=d.clippingPlanes,y=d.clipIntersection,g=d.clipShadows,p=t.get(d);if(!s||v===null||v.length===0||r&&!g)r?h(null):c();else{const _=r?0:i,S=_*4;let w=p.clippingState||null;l.value=w,w=h(v,u,S,f);for(let M=0;M!==S;++M)w[M]=n[M];p.clippingState=w,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,v){const y=d!==null?d.length:0;let g=null;if(y!==0){if(g=l.value,v!==!0||g===null){const p=f+y*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<p)&&(g=new Float32Array(p));for(let S=0,w=f;S!==y;++S,w+=4)a.copy(d[S]).applyMatrix4(_,o),a.normal.toArray(g,w),g[w+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}class mm extends Xi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new Ty(s),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new Vt(5,5,5),r=new ri({name:"CubemapFromEquirect",uniforms:Ua(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:ya});r.uniforms.tEquirect.value=n;const a=new dt(s,r),o=n.minFilter;return n.minFilter===Bs&&(n.minFilter=Un),new ep(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,s);e.setRenderTarget(r)}}const z0=256,_A=3,xA=20,Fy=256,Oy=16,yA=3,SA=new N,MA=new ke;class _u{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ep(1,10,null),this._boxMesh=new dt(new Vt(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,s=100,r={}){const{size:a=256,position:o=SA}=r,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,v=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(MA));const g=new ep(i,s,h);return g.position.copy(o),g.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=v,e.background=y,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=V0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=G0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(z0,zw(e))}_fromTexture(e,n){e.mapping===Pa||e.mapping===Yo?this._setSize(e.image.length===0?z0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=H0(e,!1,!1),i=Math.log2(e)-_A;for(let s=0;s<=i;s++)n.texture.mipmaps.push({width:e>>s,height:e>>s});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=H0(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===Pa||e.mapping===Yo?(this._cubemapMaterial===null&&(this._cubemapMaterial=V0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=G0()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=EA(),this._integrationMaterial=wA());const n=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(n/Oy);for(let a=0;a<=i;a++){const o=_u.lodToRoughness(a,i);if(a>i-yA)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(Fy*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=TA());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function H0(t,e,n){return new mm(t,{minFilter:Bs,generateMipmaps:e,type:Yi,colorSpace:uu,depthBuffer:n})}function ul(t,e,n){return new ri({name:t,uniforms:e,vertexShader:$e.cube_vert,fragmentShader:n,side:Rn,blending:ya,depthTest:!1,depthWrite:!1})}function EA(){return ul("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Fy}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function wA(){return ul("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Oy}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function TA(){return ul("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${xA}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function G0(){return ul("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function V0(){return ul("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function bA(t){let e=new WeakMap,n=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===Sd||f===Md)if(e.has(u)){const v=e.get(u).texture;return o(v,u.mapping)}else{const v=u.image;if(v&&v.height>0){const y=new mm(v.height);return y.fromEquirectangularTexture(t,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,v=f===Sd||f===Md,y=f===Pa||f===Yo;if(v||y){let g=n.get(u);const p=g!==void 0?g.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new _u(t)),g=v?i.fromEquirectangular(u,g):i.fromCubemap(u,g),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),g.texture;if(g!==void 0)return g.texture;{const _=u.image;return v&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new _u(t)),g=v?i.fromEquirectangular(u):i.fromCubemap(u),g.texture.pmremVersion=u.pmremVersion,n.set(u,g),u.addEventListener("dispose",h),g.texture):null}}}return u}function o(u,f){return f===Sd?u.mapping=Pa:f===Md&&(u.mapping=Yo),u}function l(u){let f=0;const v=6;for(let y=0;y<v;y++)u[y]!==void 0&&f++;return f===v}function c(u){const f=u.target;f.removeEventListener("dispose",c);const v=e.get(f);v!==void 0&&(e.delete(f),v.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const v=n.get(f);v!==void 0&&(n.delete(f),v.dispose())}function d(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function AA(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const s=t.getExtension(i);return e[i]=s,s}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const s=n(i);return s===null&&Ic("WebGLRenderer: "+i+" extension not supported."),s}}}function RA(t,e,n,i){const s={},r=new WeakMap,a=new FinalizationRegistry(v=>delete s[v]);function o(v){l(v.target)}function l(v){v.index!==null&&e.remove(v.index);for(const g in v.attributes)e.remove(v.attributes[g]);v.removeEventListener("dispose",o),delete s[v.id],a.unregister(v);const y=r.get(v);y&&(e.remove(y),r.delete(v)),i.releaseStatesOfGeometry(v),v.isInstancedBufferGeometry===!0&&delete v._maxInstanceCount,n.memory.geometries--}function c(v,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),n.memory.geometries++),y}function h(v){const y=v.attributes;for(const g in y)e.update(y[g],t.ARRAY_BUFFER)}function d(v){const y=v.index,g=v.attributes.position;let p=0;if(g===void 0)return;const _=y!==null?y.array.length:g.array.length/3-1,S=g.count>=65535?Ey:My,w=new S(Math.ceil(_/3)*6,1),M=w.array;if(y!==null){const x=y.array;p=y.version;for(let T=0,U=0;T<_;T+=3){const C=x[T+0],O=x[T+1],H=x[T+2];M[U++]=C,M[U++]=O,M[U++]=O,M[U++]=H,M[U++]=H,M[U++]=C}}else{p=g.version;for(let x=0,T=0;x<_;x+=3){const U=x+0,C=x+1,O=x+2;M[T++]=U,M[T++]=C,M[T++]=C,M[T++]=O,M[T++]=O,M[T++]=U}}w.version=p;const E=r.get(v);E&&e.remove(E),r.set(v,w)}function u(v){const y=r.get(v);if(y){const g=v.index;g!==null&&y.version<g.version&&d(v)}else d(v);return r.get(v)}function f(){for(const v in s){const y=s[v].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function CA(t,e,n){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,u){t.drawElements(i,u,r,d*a),n.update(u,i,1)}function c(d,u,f){f!==0&&(t.drawElementsInstanced(i,u,r,d*a,f),n.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let y=0;for(let g=0;g<f;g++)y+=u[g];n.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function PA(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(r/3);break;case t.LINES:n.lines+=o*(r/2);break;case t.LINE_STRIP:n.lines+=o*(r-1);break;case t.LINE_LOOP:n.lines+=o*r;break;case t.POINTS:n.points+=o*r;break;default:nt("WebGLInfo: Unknown draw mode:",a);break}}function s(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:s,update:i}}function NA(t,e,n){const i=new WeakMap,s=new At;function r(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let C=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",C)};var f=C;u!==void 0&&u.texture.dispose();const v=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let w=0;v===!0&&(w=1),y===!0&&(w=2),g===!0&&(w=3);let M=o.attributes.position.count*w,E=1;M>e.maxTextureSize&&(E=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const x=new Float32Array(M*E*4*d),T=new yy(x,M,E,d);T.type=Gi,T.needsUpdate=!0;const U=w*4;for(let O=0;O<d;O++){const H=p[O],z=_[O],P=S[O],W=M*E*4*O;for(let Y=0;Y<H.count;Y++){const L=Y*U;v===!0&&(s.fromBufferAttribute(H,Y),x[W+L+0]=s.x,x[W+L+1]=s.y,x[W+L+2]=s.z,x[W+L+3]=0),y===!0&&(s.fromBufferAttribute(z,Y),x[W+L+4]=s.x,x[W+L+5]=s.y,x[W+L+6]=s.z,x[W+L+7]=0),g===!0&&(s.fromBufferAttribute(P,Y),x[W+L+8]=s.x,x[W+L+9]=s.y,x[W+L+10]=s.z,x[W+L+11]=P.itemSize===4?s.w:1)}}u={count:d,texture:T,size:new Ie(M,E)},i.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let v=0;for(let g=0;g<c.length;g++)v+=c[g];const y=o.morphTargetsRelative?1:1-v;l.getUniforms().setValue(t,"morphTargetBaseInfluence",y),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:r}}function LA(t,e,n,i,s){let r=new WeakMap;function a(c){const h=s.render.frame,d=c.geometry,u=e.get(c,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:a,dispose:o}}const DA={[Qx]:"LINEAR_TONE_MAPPING",[ey]:"REINHARD_TONE_MAPPING",[ty]:"CINEON_TONE_MAPPING",[nm]:"ACES_FILMIC_TONE_MAPPING",[iy]:"AGX_TONE_MAPPING",[sy]:"NEUTRAL_TONE_MAPPING",[ny]:"CUSTOM_TONE_MAPPING"};function IA(t,e,n,i,s,r){const a=new Xi(e,n,{type:t,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new ft;h.setAttribute("position",new ot([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ot([0,2,0,0,2,0],2));const d=new m1({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new dt(h,d),f=new Ly(-1,1,1,-1,0,1);let v=null,y=null,g=!1,p,_=null,S=[],w=!1;this.setSize=function(M,E){a.setSize(M,E),o!==null&&o.setSize(M,E),l!==null&&l.setSize(M,E);for(let x=0;x<S.length;x++){const T=S[x];T.setSize&&T.setSize(M,E)}},this.setEffects=function(M){S=M,w=S.length>0&&S[0].isRenderPass===!0;const E=a.width,x=a.height;S.length>0&&o===null&&(o=new Xi(E,x,{type:Yi,depthBuffer:!1,stencilBuffer:!1}),l=new Xi(E,x,{type:Yi,depthBuffer:!1,stencilBuffer:!1}));const T=s===!0&&S.some(U=>U.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Ia(E,x),r===!0&&(c.format=zs,c.type=Na)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let U=0;U<S.length;U++){const C=S[U];C.setSize&&C.setSize(E,x),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,E){if(g||M.toneMapping===fs&&S.length===0)return!1;if(_=E,E!==null){const x=E.width,T=E.height;(a.width!==x||a.height!==T)&&this.setSize(x,T)}return w===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=fs,!0},this.hasRenderPass=function(){return w},this.end=function(M,E){M.toneMapping=p,g=!0;let x=a,T=o;for(let U=0;U<S.length;U++){const C=S[U];C.enabled!==!1&&(C.render(M,T,x,E),C.needsSwap!==!1&&(x=T,T=T===o?l:o))}if(v!==M.outputColorSpace||y!==M.toneMapping){v=M.outputColorSpace,y=M.toneMapping,d.defines={},Qe.getTransfer(v)===ct&&(d.defines.SRGB_TRANSFER="");const U=DA[y];U&&(d.defines[U]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,M.setRenderTarget(_),M.render(u,f),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const ky=new $t,By=new Ia(1,1),zy=new by(1),Hy=new yy,Gy=new $w,Vy=new Ty,W0=[],j0=[],X0=new Float32Array(16),$0=new Float32Array(9),Y0=new Float32Array(4);function Ha(t,e,n){const i=t[0];if(i<=0||i>0)return t;const s=e*n;let r=W0[s];if(r===void 0&&(r=new Float32Array(s),W0[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(r,o)}return r}function Yt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function qt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Hu(t,e){let n=j0[e];n===void 0&&(n=new Int32Array(e),j0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function UA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function FA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Yt(n,e))return;t.uniform2fv(this.addr,e),qt(n,e)}}function OA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Yt(n,e))return;t.uniform3fv(this.addr,e),qt(n,e)}}function kA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Yt(n,e))return;t.uniform4fv(this.addr,e),qt(n,e)}}function BA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Yt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),qt(n,e)}else{if(Yt(n,i))return;Y0.set(i),t.uniformMatrix2fv(this.addr,!1,Y0),qt(n,i)}}function zA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Yt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),qt(n,e)}else{if(Yt(n,i))return;$0.set(i),t.uniformMatrix3fv(this.addr,!1,$0),qt(n,i)}}function HA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Yt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),qt(n,e)}else{if(Yt(n,i))return;X0.set(i),t.uniformMatrix4fv(this.addr,!1,X0),qt(n,i)}}function GA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function VA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Yt(n,e))return;t.uniform2iv(this.addr,e),qt(n,e)}}function WA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Yt(n,e))return;t.uniform3iv(this.addr,e),qt(n,e)}}function jA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Yt(n,e))return;t.uniform4iv(this.addr,e),qt(n,e)}}function XA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function $A(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Yt(n,e))return;t.uniform2uiv(this.addr,e),qt(n,e)}}function YA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Yt(n,e))return;t.uniform3uiv(this.addr,e),qt(n,e)}}function qA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Yt(n,e))return;t.uniform4uiv(this.addr,e),qt(n,e)}}function Gu(t){return t.version===0&&(t.compareFunction=my,t.needsUpdate=!0),t}function KA(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_2D_SHADOW?r=Gu(By):r=ky,n.setTexture2D(e||r,s)}function ZA(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture3D(e||Gy,s)}function JA(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s);let r;this.type===t.SAMPLER_CUBE_SHADOW?r=Gu(zy):r=Vy,n.setTextureCube(e||r,s)}function QA(t,e,n){const i=this.cache,s=n.allocateTextureUnit();i[0]!==s&&(t.uniform1i(this.addr,s),i[0]=s),n.setTexture2DArray(e||Hy,s)}function eR(t){switch(t){case 5126:return UA;case 35664:return FA;case 35665:return OA;case 35666:return kA;case 35674:return BA;case 35675:return zA;case 35676:return HA;case 5124:case 35670:return GA;case 35667:case 35671:return VA;case 35668:case 35672:return WA;case 35669:case 35673:return jA;case 5125:return XA;case 36294:return $A;case 36295:return YA;case 36296:return qA;case 35678:case 36198:case 36298:case 36306:case 35682:return KA;case 35679:case 36299:case 36307:return ZA;case 35680:case 36300:case 36308:case 36293:return JA;case 36289:case 36303:case 36311:case 36292:return QA}}function tR(t,e){t.uniform1fv(this.addr,e)}function nR(t,e){const n=Ha(e,this.size,2);t.uniform2fv(this.addr,n)}function iR(t,e){const n=Ha(e,this.size,3);t.uniform3fv(this.addr,n)}function sR(t,e){const n=Ha(e,this.size,4);t.uniform4fv(this.addr,n)}function rR(t,e){const n=Ha(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function aR(t,e){const n=Ha(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function oR(t,e){const n=Ha(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function lR(t,e){t.uniform1iv(this.addr,e)}function cR(t,e){t.uniform2iv(this.addr,e)}function uR(t,e){t.uniform3iv(this.addr,e)}function dR(t,e){t.uniform4iv(this.addr,e)}function hR(t,e){t.uniform1uiv(this.addr,e)}function fR(t,e){t.uniform2uiv(this.addr,e)}function pR(t,e){t.uniform3uiv(this.addr,e)}function mR(t,e){t.uniform4uiv(this.addr,e)}function gR(t,e,n){const i=this.cache,s=e.length,r=Hu(n,s);Yt(i,r)||(t.uniform1iv(this.addr,r),qt(i,r));let a;this.type===t.SAMPLER_2D_SHADOW?a=Gu(By):a=ky;for(let o=0;o!==s;++o)n.setTexture2D(e[o]||a,r[o])}function vR(t,e,n){const i=this.cache,s=e.length,r=Hu(n,s);Yt(i,r)||(t.uniform1iv(this.addr,r),qt(i,r));for(let a=0;a!==s;++a)n.setTexture3D(e[a]||Gy,r[a])}function _R(t,e,n){const i=this.cache,s=e.length,r=Hu(n,s);Yt(i,r)||(t.uniform1iv(this.addr,r),qt(i,r));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=Gu(zy):a=Vy;for(let o=0;o!==s;++o)n.setTextureCube(e[o]||a,r[o])}function xR(t,e,n){const i=this.cache,s=e.length,r=Hu(n,s);Yt(i,r)||(t.uniform1iv(this.addr,r),qt(i,r));for(let a=0;a!==s;++a)n.setTexture2DArray(e[a]||Hy,r[a])}function yR(t){switch(t){case 5126:return tR;case 35664:return nR;case 35665:return iR;case 35666:return sR;case 35674:return rR;case 35675:return aR;case 35676:return oR;case 5124:case 35670:return lR;case 35667:case 35671:return cR;case 35668:case 35672:return uR;case 35669:case 35673:return dR;case 5125:return hR;case 36294:return fR;case 36295:return pR;case 36296:return mR;case 35678:case 36198:case 36298:case 36306:case 35682:return gR;case 35679:case 36299:case 36307:return vR;case 35680:case 36300:case 36308:case 36293:return _R;case 36289:case 36303:case 36311:case 36292:return xR}}class SR{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=eR(n.type)}}class MR{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=yR(n.type)}}class ER{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,n[o.id],i)}}}const Zd=/(\w+)(\])?(\[|\.)?/g;function q0(t,e){t.seq.push(e),t.map[e.id]=e}function wR(t,e,n){const i=t.name,s=i.length;for(Zd.lastIndex=0;;){const r=Zd.exec(i),a=Zd.lastIndex;let o=r[1];const l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){q0(n,c===void 0?new SR(o,t,e):new MR(o,t,e));break}else{let d=n.map[o];d===void 0&&(d=new ER(o),q0(n,d)),n=d}}}class Uc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);wR(o,l,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,n,i,s){const r=this.map[n];r!==void 0&&r.setValue(e,i,s)}setOptional(e,n,i){const s=n[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,n,i,s){for(let r=0,a=n.length;r!==a;++r){const o=n[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,s)}}static seqWithValue(e,n){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in n&&i.push(a)}return i}}function K0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const TR=37297;let bR=0;function AR(t,e){const n=t.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,n.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const Z0=new He;function RR(t){Qe._getMatrix(Z0,Qe.workingColorSpace,t);const e=`mat3( ${Z0.elements.map(n=>n.toFixed(4))} )`;switch(Qe.getTransfer(t)){case du:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return Be("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function J0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),r=(t.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+r+`

`+AR(t.getShaderSource(e),o)}else return r}function CR(t,e){const n=RR(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const PR={[Qx]:"Linear",[ey]:"Reinhard",[ty]:"Cineon",[nm]:"ACESFilmic",[iy]:"AgX",[sy]:"Neutral",[ny]:"Custom"};function NR(t,e){const n=PR[e];return n===void 0?(Be("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const cc=new N;function LR(){Qe.getLuminanceCoefficients(cc);const t=cc.x.toFixed(4),e=cc.y.toFixed(4),n=cc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function DR(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(po).join(`
`)}function IR(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function UR(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=t.getActiveAttrib(e,s),a=r.name;let o=1;r.type===t.FLOAT_MAT2&&(o=2),r.type===t.FLOAT_MAT3&&(o=3),r.type===t.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function po(t){return t!==""}function Q0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ev(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const FR=/^[ \t]*#include +<([\w\d./]+)>/gm;function np(t){return t.replace(FR,OR)}function OR(t,e){const n=$e[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return np(n)}const kR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tv(t){return t.replace(kR,BR)}function BR(t,e,n,i){let s="";for(let r=parseInt(e);r<parseInt(n);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function nv(t){let e=`precision ${t.precision} float;
	precision ${t.precision} int;
	precision ${t.precision} sampler2D;
	precision ${t.precision} samplerCube;
	precision ${t.precision} sampler3D;
	precision ${t.precision} sampler2DArray;
	precision ${t.precision} sampler2DShadow;
	precision ${t.precision} samplerCubeShadow;
	precision ${t.precision} sampler2DArrayShadow;
	precision ${t.precision} isampler2D;
	precision ${t.precision} isampler3D;
	precision ${t.precision} isamplerCube;
	precision ${t.precision} isampler2DArray;
	precision ${t.precision} usampler2D;
	precision ${t.precision} usampler3D;
	precision ${t.precision} usamplerCube;
	precision ${t.precision} usampler2DArray;
	`;return t.precision==="highp"?e+=`
#define HIGH_PRECISION`:t.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:t.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const zR={[Cc]:"SHADOWMAP_TYPE_PCF",[fo]:"SHADOWMAP_TYPE_VSM"};function HR(t){return zR[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const GR={[Yo]:"ENVMAP_MODE_REFRACTION"};function VR(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":GR[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const WR={[tm]:"ENVMAP_BLENDING_MULTIPLY",[ww]:"ENVMAP_BLENDING_MIX",[Tw]:"ENVMAP_BLENDING_ADD"};function jR(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":WR[t.combine]||"ENVMAP_BLENDING_NONE"}function XR(t,e,n,i){const s=t.getContext(),r=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=HR(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=VR(n),d=jR(n),u=DR(n),f=IR(r),v=s.createProgram();let y,g,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(po).join(`
`),y.length>0&&(y+=`
`),g=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(po).join(`
`),g.length>0&&(g+=`
`)):(y=[nv(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(po).join(`
`),g=[nv(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==fs?"#define TONE_MAPPING":"",n.toneMapping!==fs?$e.tonemapping_pars_fragment:"",n.toneMapping!==fs?NR("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,CR("linearToOutputTexel",n.outputColorSpace),LR(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(po).join(`
`)),a=np(a),a=Q0(a,n),a=ev(a,n),o=np(o),o=Q0(o,n),o=ev(o,n),a=tv(a),o=tv(o),n.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,g=["#define varying in",n.glslVersion===t0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===t0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const _=p+y+a,S=p+g+o,w=K0(s,s.VERTEX_SHADER,_),M=K0(s,s.FRAGMENT_SHADER,S);s.attachShader(v,w),s.attachShader(v,M),n.index0AttributeName!==void 0?s.bindAttribLocation(v,0,n.index0AttributeName):n.hasPositionAttribute===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(C){if(t.debug.checkShaderErrors){const O=s.getProgramInfoLog(v)||"",H=s.getShaderInfoLog(w)||"",z=s.getShaderInfoLog(M)||"",P=O.trim(),W=H.trim(),Y=z.trim();let L=!0,k=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(L=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(s,v,w,M);else{const F=J0(s,w,"vertex"),G=J0(s,M,"fragment");nt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+F+`
`+G)}else P!==""?Be("WebGLProgram: Program Info Log:",P):(W===""||Y==="")&&(k=!1);k&&(C.diagnostics={runnable:L,programLog:P,vertexShader:{log:W,prefix:y},fragmentShader:{log:Y,prefix:g}})}s.deleteShader(w),s.deleteShader(M),x=new Uc(s,v),T=UR(s,v)}let x;this.getUniforms=function(){return x===void 0&&E(this),x};let T;this.getAttributes=function(){return T===void 0&&E(this),T};let U=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=s.getProgramParameter(v,TR)),U},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=bR++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=M,this}let $R=0;class YR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const s=this._getShaderCacheForMaterial(e);return s.has(n)===!1&&(s.add(n),n.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new qR(e),n.set(e,i)),i}}class qR{constructor(e){this.id=$R++,this.code=e,this.usedTimes=0}}function KR(t){return t===Ar||t===ou||t===lu}function ZR(t,e,n,i,s,r){const a=new um,o=new YR,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function v(x,T,U,C,O,H){const z=C.fog,P=O.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,L=e.get(x.envMap||W,Y),k=u[x.type];let F=i.precision;x.precision!==null&&(F=i.getMaxPrecision(x.precision),F!==x.precision&&Be("WebGLProgram.getParameters:",x.precision,"not supported, using",F,"instead."));const G=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Z=G!==void 0?G.length:0;let se=0;P.morphAttributes.position!==void 0&&(se=1),P.morphAttributes.normal!==void 0&&(se=2),P.morphAttributes.color!==void 0&&(se=3);let Re,K,ce,_e;if(k){const Se=Oi[k];Re=Se.vertexShader,K=Se.fragmentShader}else{Re=x.vertexShader,K=x.fragmentShader;const Se=o.getVertexShaderStage(x),lt=o.getFragmentShaderStage(x);o.update(x,Se,lt),ce=Se.id,_e=lt.id}const Le=t.getRenderTarget(),ie=t.state.buffers.depth.getReversed(),we=O.isInstancedMesh===!0,Ke=O.isBatchedMesh===!0,Te=!!x.map,Ve=!!x.matcap,je=!!L,Oe=je&&L.isPMREMTexture===!0,Pt=!!x.aoMap,yt=!!x.lightMap,sn=!!x.bumpMap&&x.wireframe===!1,mt=!!x.normalMap,bi=!!x.displacementMap,Kt=!!x.emissiveMap,Zn=!!x.metalnessMap,Jn=!!x.roughnessMap,Qn=x.anisotropy>0,V=x.clearcoat>0,ei=x.diffuseRoughness>0,St=x.dispersion>0,Mt=x.retroreflectivity>0,xe=x.iridescence>0,Ht=x.sheen>0,Fe=x.transmission>0,ze=Qn&&!!x.anisotropyMap,R=V&&!!x.clearcoatMap,b=V&&!!x.clearcoatNormalMap,X=V&&!!x.clearcoatRoughnessMap,re=ei&&!!x.diffuseRoughnessMap,ne=xe&&!!x.iridescenceMap,ue=xe&&!!x.iridescenceThicknessMap,ge=Ht&&!!x.sheenColorMap,Q=Ht&&!!x.sheenRoughnessMap,ee=!!x.specularMap,he=!!x.specularColorMap,I=!!x.specularIntensityMap,te=Fe&&!!x.transmissionMap,J=Fe&&!!x.thicknessMap,fe=!!x.gradientMap,le=!!x.alphaMap,de=x.alphaTest>0,De=!!x.alphaHash,Xe=!!x.extensions;let oe=fs;x.toneMapped&&(Le===null||Le.isXRRenderTarget===!0)&&(oe=t.toneMapping);const Ue=Oe?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,We={shaderID:k,shaderType:x.type,shaderName:x.name,vertexShader:Re,fragmentShader:K,defines:x.defines,customVertexShaderID:ce,customFragmentShaderID:_e,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:F,batching:Ke,batchingColor:Ke&&O._colorsTexture!==null,instancing:we,instancingColor:we&&O.instanceColor!==null,instancingMorph:we&&O.morphTexture!==null,outputColorSpace:Le===null?t.outputColorSpace:Le.isXRRenderTarget===!0?Le.texture.colorSpace:Qe.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Te,matcap:Ve,envMap:je,envMapMode:je&&L.mapping,envMapPMREM:Oe,envMapMaxLod:Oe?Ue.length-1:null,envMapSize:Oe?Ue[0].width:null,aoMap:Pt,lightMap:yt,bumpMap:sn,normalMap:mt,displacementMap:bi,emissiveMap:Kt,normalMapObjectSpace:mt&&x.normalMapType===Rw,normalMapTangentSpace:mt&&x.normalMapType===cu,packedNormalMap:mt&&x.normalMapType===cu&&KR(x.normalMap.format),metalnessMap:Zn,roughnessMap:Jn,anisotropy:Qn,anisotropyMap:ze,clearcoat:V,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:X,diffuseRoughness:ei,diffuseRoughnessMap:re,dispersion:St,retroreflection:Mt,iridescence:xe,iridescenceMap:ne,iridescenceThicknessMap:ue,sheen:Ht,sheenColorMap:ge,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:he,specularIntensityMap:I,transmission:Fe,transmissionMap:te,thicknessMap:J,gradientMap:fe,opaque:x.transparent===!1&&x.blending===To&&x.alphaToCoverage===!1,alphaMap:le,alphaTest:de,alphaHash:De,combine:x.combine,mapUv:Te&&f(x.map.channel),aoMapUv:Pt&&f(x.aoMap.channel),lightMapUv:yt&&f(x.lightMap.channel),bumpMapUv:sn&&f(x.bumpMap.channel),normalMapUv:mt&&f(x.normalMap.channel),displacementMapUv:bi&&f(x.displacementMap.channel),emissiveMapUv:Kt&&f(x.emissiveMap.channel),metalnessMapUv:Zn&&f(x.metalnessMap.channel),roughnessMapUv:Jn&&f(x.roughnessMap.channel),anisotropyMapUv:ze&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ue&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:ee&&f(x.specularMap.channel),specularColorMapUv:he&&f(x.specularColorMap.channel),specularIntensityMapUv:I&&f(x.specularIntensityMap.channel),transmissionMapUv:te&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:le&&f(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(mt||Qn),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!P.attributes.uv&&(Te||le),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&mt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ie,skinning:O.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:se,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:H.filter(Se=>Se.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:t.shadowMap.enabled&&U.length>0,shadowMapType:t.shadowMap.type,toneMapping:oe,decodeVideoTexture:Te&&x.map.isVideoTexture===!0&&Qe.getTransfer(x.map.colorSpace)===ct,decodeVideoTextureEmissive:Kt&&x.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(x.emissiveMap.colorSpace)===ct,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Bi,flipSided:x.side===Rn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Xe&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Xe&&x.extensions.multiDraw===!0||Ke)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return We.vertexUv1s=l.has(1),We.vertexUv2s=l.has(2),We.vertexUv3s=l.has(3),l.clear(),We}function y(x){const T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(const U in x.defines)T.push(U),T.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(g(T,x),p(T,x),T.push(t.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function g(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function p(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){const T=u[x.type];let U;if(T){const C=Oi[T];U=h1.clone(C.uniforms)}else U=x.uniforms;return U}function S(x,T){let U=h.get(T);return U!==void 0?++U.usedTimes:(U=new XR(t,T,x,s),c.push(U),h.set(T,U)),U}function w(x){if(--x.usedTimes===0){const T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function M(x){o.remove(x)}function E(){o.dispose()}return{getParameters:v,getProgramCacheKey:y,getUniforms:_,acquireProgram:S,releaseProgram:w,releaseShaderCache:M,programs:c,dispose:E}}function JR(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function s(a,o,l){t.get(a)[o]=l}function r(){t=new WeakMap}return{has:e,get:n,remove:i,update:s,dispose:r}}function QR(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function iv(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function sv(){const t=[];let e=0;const n=[],i=[],s=[];function r(){e=0,n.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,v,y,g,p){let _=t[e];return _===void 0?(_={id:u.id,object:u,geometry:f,material:v,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:g,group:p},t[e]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=v,_.materialVariant=a(u),_.groupOrder=y,_.renderOrder=u.renderOrder,_.z=g,_.group=p),e++,_}function l(u,f,v,y,g,p,_){_.reversedDepth===!0&&(g=-g);const S=o(u,f,v,y,g,p);v.transmission>0?i.push(S):v.transparent===!0?s.push(S):n.push(S)}function c(u,f,v,y,g,p){const _=o(u,f,v,y,g,p);v.transmission>0?i.unshift(_):v.transparent===!0?s.unshift(_):n.unshift(_)}function h(u,f){n.length>1&&n.sort(u||QR),i.length>1&&i.sort(f||iv),s.length>1&&s.sort(f||iv)}function d(){for(let u=e,f=t.length;u<f;u++){const v=t[u];if(v.id===null)break;v.id=null,v.object=null,v.geometry=null,v.material=null,v.group=null}}return{opaque:n,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:d,sort:h}}function eC(){let t=new WeakMap;function e(i,s){const r=t.get(i);let a;return r===void 0?(a=new sv,t.set(i,[a])):s>=r.length?(a=new sv,r.push(a)):a=r[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function tC(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new N,color:new ke};break;case"SpotLight":n={position:new N,direction:new N,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new N,color:new ke,distance:0,decay:0};break;case"HemisphereLight":n={direction:new N,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":n={color:new ke,position:new N,halfWidth:new N,halfHeight:new N};break}return t[e.id]=n,n}}}function nC(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let iC=0;function sC(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function rC(t){const e=new tC,n=nC(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);const s=new N,r=new ht,a=new ht;function o(c){let h=0,d=0,u=0;for(let H=0;H<9;H++)i.probe[H].set(0,0,0);let f=0,v=0,y=0,g=0,p=0,_=0,S=0,w=0,M=0,E=0,x=0,T=0,U=0,C=0;c.sort(sC);for(let H=0,z=c.length;H<z;H++){const P=c[H],W=P.color,Y=P.intensity,L=P.distance;let k=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ar?k=P.shadow.map.texture:k=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=W.r*Y,d+=W.g*Y,u+=W.b*Y;else if(P.isLightProbe){for(let F=0;F<9;F++)i.probe[F].addScaledVector(P.sh.coefficients[F],Y);C++}else if(P.isSunLight){const F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const G=P.shadow,Z=n.get(P);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[v]=Z,i.sunShadowMap[v]=k;const se=G.getViewportCount();for(let Re=0;Re<se;Re++)i.sunShadowMatrix[y+Re]=G.getMatrix(Re),i.sunShadowCascade[y+Re]=G._cascadeData[Re];y+=se,v++}i.sun[f]=F,f++}else if(P.isDirectionalLight){const F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const G=P.shadow,Z=n.get(P);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,i.directionalShadow[g]=Z,i.directionalShadowMap[g]=k,i.directionalShadowMatrix[g]=P.shadow.matrix,M++}i.directional[g]=F,g++}else if(P.isSpotLight){const F=e.get(P);F.position.setFromMatrixPosition(P.matrixWorld),F.color.copy(W).multiplyScalar(Y),F.distance=L,F.coneCos=Math.cos(P.angle),F.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),F.decay=P.decay,i.spot[_]=F;const G=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,G.updateMatrices(P),P.castShadow&&U++),i.spotLightMatrix[_]=G.matrix,P.castShadow){const Z=n.get(P);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,i.spotShadow[_]=Z,i.spotShadowMap[_]=k,x++}_++}else if(P.isRectAreaLight){const F=e.get(P);F.color.copy(W).multiplyScalar(Y),F.halfWidth.set(P.width*.5,0,0),F.halfHeight.set(0,P.height*.5,0),i.rectArea[S]=F,S++}else if(P.isPointLight){const F=e.get(P);if(F.color.copy(P.color).multiplyScalar(P.intensity),F.distance=P.distance,F.decay=P.decay,P.castShadow){const G=P.shadow,Z=n.get(P);Z.shadowIntensity=G.intensity,Z.shadowBias=G.bias,Z.shadowNormalBias=G.normalBias,Z.shadowRadius=G.radius,Z.shadowMapSize=G.mapSize,Z.shadowCameraNear=G.camera.near,Z.shadowCameraFar=G.camera.far,i.pointShadow[p]=Z,i.pointShadowMap[p]=k,i.pointShadowMatrix[p]=P.shadow.matrix,E++}i.point[p]=F,p++}else if(P.isHemisphereLight){const F=e.get(P);F.skyColor.copy(P.color).multiplyScalar(Y),F.groundColor.copy(P.groundColor).multiplyScalar(Y),i.hemi[w]=F,w++}}S>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Me.LTC_FLOAT_1,i.rectAreaLTC2=Me.LTC_FLOAT_2):(i.rectAreaLTC1=Me.LTC_HALF_1,i.rectAreaLTC2=Me.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const O=i.hash;(O.sunLength!==f||O.directionalLength!==g||O.pointLength!==p||O.spotLength!==_||O.rectAreaLength!==S||O.hemiLength!==w||O.numSunShadows!==v||O.numDirectionalShadows!==M||O.numPointShadows!==E||O.numSpotShadows!==x||O.numSpotMaps!==T||O.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=g,i.spot.length=_,i.rectArea.length=S,i.point.length=p,i.hemi.length=w,i.sunShadow.length=v,i.sunShadowMap.length=v,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+T-U,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=C,O.sunLength=f,O.directionalLength=g,O.pointLength=p,O.spotLength=_,O.rectAreaLength=S,O.hemiLength=w,O.numSunShadows=v,O.numDirectionalShadows=M,O.numPointShadows=E,O.numSpotShadows=x,O.numSpotMaps=T,O.numLightProbes=C,i.version=iC++)}function l(c,h){let d=0,u=0,f=0,v=0,y=0,g=0;const p=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){const w=c[_];if(w.isSunLight){const M=i.sun[d];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(p),d++}else if(w.isDirectionalLight){const M=i.directional[u];M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),u++}else if(w.isSpotLight){const M=i.spot[v];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(w.matrixWorld),s.setFromMatrixPosition(w.target.matrixWorld),M.direction.sub(s),M.direction.transformDirection(p),v++}else if(w.isRectAreaLight){const M=i.rectArea[y];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(p),a.identity(),r.copy(w.matrixWorld),r.premultiply(p),a.extractRotation(r),M.halfWidth.set(w.width*.5,0,0),M.halfHeight.set(0,w.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),y++}else if(w.isPointLight){const M=i.point[f];M.position.setFromMatrixPosition(w.matrixWorld),M.position.applyMatrix4(p),f++}else if(w.isHemisphereLight){const M=i.hemi[g];M.direction.setFromMatrixPosition(w.matrixWorld),M.direction.transformDirection(p),g++}}}return{setup:o,setupView:l,state:i}}function rv(t){const e=new rC(t),n=[],i=[],s=[];function r(d){h.camera=d,n.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):n.push(d)}function o(d){i.push(d)}function l(){e.setup(n),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(n,d)}const h={lightsArray:n,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function aC(t){let e=new WeakMap;function n(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new rv(t),e.set(s,[o])):r>=a.length?(o=new rv(t),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const oC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,lC=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,cC=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],uC=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],av=new ht,ro=new N,Jd=new N;function dC(t,e,n){let i=new Qo;const s=new Ie,r=new Ie,a=new At,o=new v1,l=new _1,c={},h=n.maxTextureSize,d={[br]:Rn,[Rn]:br,[Bi]:Bi},u=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ie},radius:{value:4}},vertexShader:oC,fragmentShader:lC}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const v=new ft;v.setAttribute("position",new Cn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new dt(v,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Cc;let p=this.type;this.render=function(E,x,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;this.type===rw&&(Be("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Cc);const U=t.getRenderTarget(),C=t.getActiveCubeFace(),O=t.getActiveMipmapLevel(),H=t.state;H.setBlending(ya),H.buffers.depth.getReversed()===!0?H.buffers.color.setClear(0,0,0,0):H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);const z=p!==this.type;z&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(W=>W.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,W=E.length;P<W;P++){const Y=E[P],L=Y.shadow;if(L===void 0){Be("WebGLShadowMap:",Y,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;s.copy(L.mapSize);const k=L.getFrameExtents();s.multiply(k),r.copy(L.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/k.x),s.x=r.x*k.x,L.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/k.y),s.y=r.y*k.y,L.mapSize.y=r.y));const F=t.state.buffers.depth.getReversed();if(L.camera._reversedDepth=F,L.map===null||z===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===fo){if(Y.isPointLight){Be("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Xi(s.x,s.y,{format:Ar,type:Yi,minFilter:Un,magFilter:Un,generateMipmaps:!1}),L.map.texture.name=Y.name+".shadowMap",L.map.depthTexture=new Ia(s.x,s.y,Gi),L.map.depthTexture.name=Y.name+".shadowMapDepth",L.map.depthTexture.format=Js,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=cn,L.map.depthTexture.magFilter=cn}else Y.isPointLight?(L.map=new mm(s.x),L.map.depthTexture=new by(s.x,$i)):(L.map=new Xi(s.x,s.y),L.map.depthTexture=new Ia(s.x,s.y,$i)),L.map.depthTexture.name=Y.name+".shadowMap",L.map.depthTexture.format=Js,this.type===Cc?(L.map.depthTexture.compareFunction=F?py:fy,L.map.depthTexture.minFilter=Un,L.map.depthTexture.magFilter=Un):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=cn,L.map.depthTexture.magFilter=cn);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==s.x||L.map.height!==s.y)&&L.map.setSize(s.x,s.y);const G=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();Y.isPointLight!==!0&&L.updateMatrices(Y,T);const Z=L.camera.layers.mask&4294967294?L.camera.layers:T.layers;for(let se=0;se<G;se++){const Re=L.getCamera(se);if(Y.isPointLight){const K=L.camera,ce=L.matrix,_e=Y.distance||K.far;_e!==K.far&&(K.far=_e,K.updateProjectionMatrix()),ro.setFromMatrixPosition(Y.matrixWorld),K.position.copy(ro),Jd.copy(K.position),Jd.add(cC[se]),K.up.copy(uC[se]),K.lookAt(Jd),K.updateMatrixWorld(),ce.makeTranslation(-ro.x,-ro.y,-ro.z),av.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),L._frustum.setFromProjectionMatrix(av,K.coordinateSystem,K.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)t.setRenderTarget(L.map,se),t.clear();else{se===0&&(t.setRenderTarget(L.map),t.clear());const K=L.getViewport(se);a.set(r.x*K.x,r.y*K.y,r.x*K.z,r.y*K.w),H.viewport(a)}i=L.getFrustum(se),w(x,T,Re,Y,Z,this.type)}L.isPointLightShadow!==!0&&this.type===fo&&_(L,T),L.needsUpdate=!1}p=this.type,g.needsUpdate=!1,t.setRenderTarget(U,C,O)};function _(E,x){const T=e.update(y);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new Xi(s.x,s.y,{format:Ar,type:Yi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,t.setRenderTarget(E.mapPass),t.clear(),t.renderBufferDirect(x,null,T,u,y,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,t.setRenderTarget(E.map),t.clear(),t.renderBufferDirect(x,null,T,f,y,null)}function S(E,x,T,U){let C=null;const O=T.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(O!==void 0)C=O;else if(C=T.isPointLight===!0?l:o,t.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const H=C.uuid,z=x.uuid;let P=c[H];P===void 0&&(P={},c[H]=P);let W=P[z];W===void 0&&(W=C.clone(),P[z]=W,x.addEventListener("dispose",M)),C=W}if(C.visible=x.visible,C.wireframe=x.wireframe,U===fo?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:d[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const H=t.properties.get(C);H.light=T}return C}function w(E,x,T,U,C,O){if(E.visible===!1)return;if(E.layers.test(C)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&O===fo)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,E.matrixWorld);const P=e.update(E),W=E.material;if(Array.isArray(W)){const Y=P.groups;for(let L=0,k=Y.length;L<k;L++){const F=Y[L],G=W[F.materialIndex];if(G&&G.visible){const Z=S(E,G,U,O);E.onBeforeShadow(t,E,x,T,P,Z,F),t.renderBufferDirect(T,null,P,Z,E,F),E.onAfterShadow(t,E,x,T,P,Z,F)}}}else if(W.visible){const Y=S(E,W,U,O);E.onBeforeShadow(t,E,x,T,P,Y,null),t.renderBufferDirect(T,null,P,Y,E,null),E.onAfterShadow(t,E,x,T,P,Y,null)}}const z=E.children;for(let P=0,W=z.length;P<W;P++)w(z[P],x,T,U,C,O)}function M(E){E.target.removeEventListener("dispose",M);for(const T in c){const U=c[T],C=E.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}function hC(t,e){function n(){let I=!1;const te=new At;let J=null;const fe=new At(0,0,0,0);return{setMask:function(le){J!==le&&!I&&(t.colorMask(le,le,le,le),J=le)},setLocked:function(le){I=le},setClear:function(le,de,De,Xe,oe){oe===!0&&(le*=Xe,de*=Xe,De*=Xe),te.set(le,de,De,Xe),fe.equals(te)===!1&&(t.clearColor(le,de,De,Xe),fe.copy(te))},reset:function(){I=!1,J=null,fe.set(-1,0,0,0)}}}function i(){let I=!1,te=!1,J=null,fe=null,le=null;return{setReversed:function(de){if(te!==de){const De=e.get("EXT_clip_control");de?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),te=de;const Xe=le;le=null,this.setClear(Xe)}},getReversed:function(){return te},setTest:function(de){de?ie(t.DEPTH_TEST):we(t.DEPTH_TEST)},setMask:function(de){J!==de&&!I&&(t.depthMask(de),J=de)},setFunc:function(de){if(te&&(de=kw[de]),fe!==de){switch(de){case ff:t.depthFunc(t.NEVER);break;case pf:t.depthFunc(t.ALWAYS);break;case mf:t.depthFunc(t.LESS);break;case $o:t.depthFunc(t.LEQUAL);break;case gf:t.depthFunc(t.EQUAL);break;case vf:t.depthFunc(t.GEQUAL);break;case _f:t.depthFunc(t.GREATER);break;case xf:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}fe=de}},setLocked:function(de){I=de},setClear:function(de){le!==de&&(le=de,te&&(de=1-de),t.clearDepth(de))},reset:function(){I=!1,J=null,fe=null,le=null,te=!1}}}function s(){let I=!1,te=null,J=null,fe=null,le=null,de=null,De=null,Xe=null,oe=null;return{setTest:function(Ue){I||(Ue?ie(t.STENCIL_TEST):we(t.STENCIL_TEST))},setMask:function(Ue){te!==Ue&&!I&&(t.stencilMask(Ue),te=Ue)},setFunc:function(Ue,We,Se){(J!==Ue||fe!==We||le!==Se)&&(t.stencilFunc(Ue,We,Se),J=Ue,fe=We,le=Se)},setOp:function(Ue,We,Se){(de!==Ue||De!==We||Xe!==Se)&&(t.stencilOp(Ue,We,Se),de=Ue,De=We,Xe=Se)},setLocked:function(Ue){I=Ue},setClear:function(Ue){oe!==Ue&&(t.clearStencil(Ue),oe=Ue)},reset:function(){I=!1,te=null,J=null,fe=null,le=null,de=null,De=null,Xe=null,oe=null}}}const r=new n,a=new i,o=new s;let l={};const c=new WeakMap;let h={},d={},u={},f=new WeakMap,v=[],y=null,g=!1,p=null,_=null,S=null,w=null,M=null,E=null,x=null,T=new ke(0,0,0),U=0,C=!1,O=null,H=null,z=null,P=null,W=null;const Y=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,k=0;const F=t.getParameter(t.VERSION);F.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(F)[1]),L=k>=1):F.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(F)[1]),L=k>=2);let G=null,Z={};const se=t.getParameter(t.SCISSOR_BOX),Re=t.getParameter(t.VIEWPORT),K=new At().fromArray(se),ce=new At().fromArray(Re);function _e(I,te,J,fe){const le=new Uint8Array(4),de=t.createTexture();t.bindTexture(I,de),t.texParameteri(I,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(I,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let De=0;De<J;De++)I===t.TEXTURE_3D||I===t.TEXTURE_2D_ARRAY?t.texImage3D(te,0,t.RGBA,1,1,fe,0,t.RGBA,t.UNSIGNED_BYTE,le):t.texImage2D(te+De,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,le);return de}const Le={};Le[t.TEXTURE_2D]=_e(t.TEXTURE_2D,t.TEXTURE_2D,1),Le[t.TEXTURE_CUBE_MAP]=_e(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Le[t.TEXTURE_2D_ARRAY]=_e(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Le[t.TEXTURE_3D]=_e(t.TEXTURE_3D,t.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ie(t.DEPTH_TEST),a.setFunc($o),sn(!1),mt(Jg),ie(t.CULL_FACE),Pt(ya);function ie(I){h[I]!==!0&&(t.enable(I),h[I]=!0)}function we(I){h[I]!==!1&&(t.disable(I),h[I]=!1)}function Ke(I,te){return u[I]!==te?(t.bindFramebuffer(I,te),u[I]=te,I===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=te),I===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=te),!0):!1}function Te(I,te){let J=v,fe=!1;if(I){J=f.get(te),J===void 0&&(J=[],f.set(te,J));const le=I.textures;if(J.length!==le.length||J[0]!==t.COLOR_ATTACHMENT0){for(let de=0,De=le.length;de<De;de++)J[de]=t.COLOR_ATTACHMENT0+de;J.length=le.length,fe=!0}}else J[0]!==t.BACK&&(J[0]=t.BACK,fe=!0);fe&&t.drawBuffers(J)}function Ve(I){return y!==I?(t.useProgram(I),y=I,!0):!1}const je={[Jr]:t.FUNC_ADD,[ow]:t.FUNC_SUBTRACT,[lw]:t.FUNC_REVERSE_SUBTRACT};je[cw]=t.MIN,je[uw]=t.MAX;const Oe={[dw]:t.ZERO,[hw]:t.ONE,[fw]:t.SRC_COLOR,[Zx]:t.SRC_ALPHA,[xw]:t.SRC_ALPHA_SATURATE,[vw]:t.DST_COLOR,[mw]:t.DST_ALPHA,[pw]:t.ONE_MINUS_SRC_COLOR,[Jx]:t.ONE_MINUS_SRC_ALPHA,[_w]:t.ONE_MINUS_DST_COLOR,[gw]:t.ONE_MINUS_DST_ALPHA,[yw]:t.CONSTANT_COLOR,[Sw]:t.ONE_MINUS_CONSTANT_COLOR,[Mw]:t.CONSTANT_ALPHA,[Ew]:t.ONE_MINUS_CONSTANT_ALPHA};function Pt(I,te,J,fe,le,de,De,Xe,oe,Ue){if(I===ya){g===!0&&(we(t.BLEND),g=!1);return}if(g===!1&&(ie(t.BLEND),g=!0),I!==aw){if(I!==p||Ue!==C){if((_!==Jr||M!==Jr)&&(t.blendEquation(t.FUNC_ADD),_=Jr,M=Jr),Ue)switch(I){case To:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Xo:t.blendFunc(t.ONE,t.ONE);break;case Qg:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case e0:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:nt("WebGLState: Invalid blending: ",I);break}else switch(I){case To:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Xo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Qg:nt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case e0:nt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:nt("WebGLState: Invalid blending: ",I);break}S=null,w=null,E=null,x=null,T.set(0,0,0),U=0,p=I,C=Ue}return}le=le||te,de=de||J,De=De||fe,(te!==_||le!==M)&&(t.blendEquationSeparate(je[te],je[le]),_=te,M=le),(J!==S||fe!==w||de!==E||De!==x)&&(t.blendFuncSeparate(Oe[J],Oe[fe],Oe[de],Oe[De]),S=J,w=fe,E=de,x=De),(Xe.equals(T)===!1||oe!==U)&&(t.blendColor(Xe.r,Xe.g,Xe.b,oe),T.copy(Xe),U=oe),p=I,C=!1}function yt(I,te){I.side===Bi?we(t.CULL_FACE):ie(t.CULL_FACE);let J=I.side===Rn;te&&(J=!J),sn(J),I.blending===To&&I.transparent===!1?Pt(ya):Pt(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),a.setFunc(I.depthFunc),a.setTest(I.depthTest),a.setMask(I.depthWrite),r.setMask(I.colorWrite);const fe=I.stencilWrite;o.setTest(fe),fe&&(o.setMask(I.stencilWriteMask),o.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),o.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),Kt(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?ie(t.SAMPLE_ALPHA_TO_COVERAGE):we(t.SAMPLE_ALPHA_TO_COVERAGE)}function sn(I){O!==I&&(I?t.frontFace(t.CW):t.frontFace(t.CCW),O=I)}function mt(I){I!==iw?(ie(t.CULL_FACE),I!==H&&(I===Jg?t.cullFace(t.BACK):I===sw?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):we(t.CULL_FACE),H=I}function bi(I){I!==z&&(L&&t.lineWidth(I),z=I)}function Kt(I,te,J){I?(ie(t.POLYGON_OFFSET_FILL),(P!==te||W!==J)&&(P=te,W=J,a.getReversed()&&(te=-te,J=-J),t.polygonOffset(te,J))):we(t.POLYGON_OFFSET_FILL)}function Zn(I){I?ie(t.SCISSOR_TEST):we(t.SCISSOR_TEST)}function Jn(I){I===void 0&&(I=t.TEXTURE0+Y-1),G!==I&&(t.activeTexture(I),G=I)}function Qn(I,te,J){J===void 0&&(G===null?J=t.TEXTURE0+Y-1:J=G);let fe=Z[J];fe===void 0&&(fe={type:void 0,texture:void 0},Z[J]=fe),(fe.type!==I||fe.texture!==te)&&(G!==J&&(t.activeTexture(J),G=J),t.bindTexture(I,te||Le[I]),fe.type=I,fe.texture=te)}function V(){const I=Z[G];I!==void 0&&I.type!==void 0&&(t.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function ei(){try{t.compressedTexImage2D(...arguments)}catch(I){nt("WebGLState:",I)}}function St(){try{t.compressedTexImage3D(...arguments)}catch(I){nt("WebGLState:",I)}}function Mt(){try{t.texSubImage2D(...arguments)}catch(I){nt("WebGLState:",I)}}function xe(){try{t.texSubImage3D(...arguments)}catch(I){nt("WebGLState:",I)}}function Ht(){try{t.compressedTexSubImage2D(...arguments)}catch(I){nt("WebGLState:",I)}}function Fe(){try{t.compressedTexSubImage3D(...arguments)}catch(I){nt("WebGLState:",I)}}function ze(){try{t.texStorage2D(...arguments)}catch(I){nt("WebGLState:",I)}}function R(){try{t.texStorage3D(...arguments)}catch(I){nt("WebGLState:",I)}}function b(){try{t.texImage2D(...arguments)}catch(I){nt("WebGLState:",I)}}function X(){try{t.texImage3D(...arguments)}catch(I){nt("WebGLState:",I)}}function re(I){return d[I]!==void 0?d[I]:t.getParameter(I)}function ne(I,te){d[I]!==te&&(t.pixelStorei(I,te),d[I]=te)}function ue(I){K.equals(I)===!1&&(t.scissor(I.x,I.y,I.z,I.w),K.copy(I))}function ge(I){ce.equals(I)===!1&&(t.viewport(I.x,I.y,I.z,I.w),ce.copy(I))}function Q(I,te){let J=c.get(te);J===void 0&&(J=new WeakMap,c.set(te,J));let fe=J.get(I);fe===void 0&&(fe=t.getUniformBlockIndex(te,I.name),t.uniformBlockBinding(te,fe,fe),J.set(I,fe))}function ee(I,te,J){const le=c.get(te).get(I);l[le]!==J&&(t.bindBufferBase(t.UNIFORM_BUFFER,le,J),l[le]=J)}function he(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},d={},G=null,Z={},u={},l={},f=new WeakMap,v=[],y=null,g=!1,p=null,_=null,S=null,w=null,M=null,E=null,x=null,T=new ke(0,0,0),U=0,C=!1,O=null,H=null,z=null,P=null,W=null,K.set(0,0,t.canvas.width,t.canvas.height),ce.set(0,0,t.canvas.width,t.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ie,disable:we,bindFramebuffer:Ke,drawBuffers:Te,useProgram:Ve,setBlending:Pt,setMaterial:yt,setFlipSided:sn,setCullFace:mt,setLineWidth:bi,setPolygonOffset:Kt,setScissorTest:Zn,activeTexture:Jn,bindTexture:Qn,unbindTexture:V,compressedTexImage2D:ei,compressedTexImage3D:St,texImage2D:b,texImage3D:X,pixelStorei:ne,getParameter:re,updateUBOMapping:Q,uniformBlockBinding:ee,texStorage2D:ze,texStorage3D:R,texSubImage2D:Mt,texSubImage3D:xe,compressedTexSubImage2D:Ht,compressedTexSubImage3D:Fe,scissor:ue,viewport:ge,reset:he}}function fC(t,e,n,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ie,h=new WeakMap,d=new Set;let u;const f=new WeakMap,v=new Set,y=new FinalizationRegistry(R=>v.delete(R));let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,b){return g?new OffscreenCanvas(R,b):Zo("canvas")}function _(R,b,X){let re=1;const ne=ze(R);if((ne.width>X||ne.height>X)&&(re=X/Math.max(ne.width,ne.height)),re<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ue=Math.floor(re*ne.width),ge=Math.floor(re*ne.height);u===void 0&&(u=p(ue,ge));const Q=b?p(ue,ge):u;return Q.width=ue,Q.height=ge,Q.getContext("2d").drawImage(R,0,0,ue,ge),Be("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ue+"x"+ge+")."),Q}else return"data"in R&&Be("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function S(R){return R.generateMipmaps}function w(R){t.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?t.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function E(R,b,X,re,ne,ue=!1){if(R!==null){if(t[R]!==void 0)return t[R];Be("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let ge;re&&(ge=e.get("EXT_texture_norm16"),ge||Be("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=b;if(b===t.RED&&(X===t.FLOAT&&(Q=t.R32F),X===t.HALF_FLOAT&&(Q=t.R16F),X===t.UNSIGNED_BYTE&&(Q=t.R8),X===t.UNSIGNED_SHORT&&ge&&(Q=ge.R16_EXT),X===t.SHORT&&ge&&(Q=ge.R16_SNORM_EXT)),b===t.RED_INTEGER&&(X===t.UNSIGNED_BYTE&&(Q=t.R8UI),X===t.UNSIGNED_SHORT&&(Q=t.R16UI),X===t.UNSIGNED_INT&&(Q=t.R32UI),X===t.BYTE&&(Q=t.R8I),X===t.SHORT&&(Q=t.R16I),X===t.INT&&(Q=t.R32I)),b===t.RG&&(X===t.FLOAT&&(Q=t.RG32F),X===t.HALF_FLOAT&&(Q=t.RG16F),X===t.UNSIGNED_BYTE&&(Q=t.RG8),X===t.UNSIGNED_SHORT&&ge&&(Q=ge.RG16_EXT),X===t.SHORT&&ge&&(Q=ge.RG16_SNORM_EXT)),b===t.RG_INTEGER&&(X===t.UNSIGNED_BYTE&&(Q=t.RG8UI),X===t.UNSIGNED_SHORT&&(Q=t.RG16UI),X===t.UNSIGNED_INT&&(Q=t.RG32UI),X===t.BYTE&&(Q=t.RG8I),X===t.SHORT&&(Q=t.RG16I),X===t.INT&&(Q=t.RG32I)),b===t.RGB_INTEGER&&(X===t.UNSIGNED_BYTE&&(Q=t.RGB8UI),X===t.UNSIGNED_SHORT&&(Q=t.RGB16UI),X===t.UNSIGNED_INT&&(Q=t.RGB32UI),X===t.BYTE&&(Q=t.RGB8I),X===t.SHORT&&(Q=t.RGB16I),X===t.INT&&(Q=t.RGB32I)),b===t.RGBA_INTEGER&&(X===t.UNSIGNED_BYTE&&(Q=t.RGBA8UI),X===t.UNSIGNED_SHORT&&(Q=t.RGBA16UI),X===t.UNSIGNED_INT&&(Q=t.RGBA32UI),X===t.BYTE&&(Q=t.RGBA8I),X===t.SHORT&&(Q=t.RGBA16I),X===t.INT&&(Q=t.RGBA32I)),b===t.RGB&&(X===t.UNSIGNED_SHORT&&ge&&(Q=ge.RGB16_EXT),X===t.SHORT&&ge&&(Q=ge.RGB16_SNORM_EXT),X===t.UNSIGNED_INT_5_9_9_9_REV&&(Q=t.RGB9_E5),X===t.UNSIGNED_INT_10F_11F_11F_REV&&(Q=t.R11F_G11F_B10F)),b===t.RGBA){const ee=ue?du:Qe.getTransfer(ne);X===t.FLOAT&&(Q=t.RGBA32F),X===t.HALF_FLOAT&&(Q=t.RGBA16F),X===t.UNSIGNED_BYTE&&(Q=ee===ct?t.SRGB8_ALPHA8:t.RGBA8),X===t.UNSIGNED_SHORT&&ge&&(Q=ge.RGBA16_EXT),X===t.SHORT&&ge&&(Q=ge.RGBA16_SNORM_EXT),X===t.UNSIGNED_SHORT_4_4_4_4&&(Q=t.RGBA4),X===t.UNSIGNED_SHORT_5_5_5_1&&(Q=t.RGB5_A1)}return(Q===t.R16F||Q===t.R32F||Q===t.RG16F||Q===t.RG32F||Q===t.RGBA16F||Q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(R,b){let X;return R?b===null||b===$i||b===Na?X=t.DEPTH24_STENCIL8:b===Gi?X=t.DEPTH32F_STENCIL8:b===qo&&(X=t.DEPTH24_STENCIL8,Be("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===$i||b===Na?X=t.DEPTH_COMPONENT24:b===Gi?X=t.DEPTH_COMPONENT32F:b===qo&&(X=t.DEPTH_COMPONENT16),X}function T(R,b){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==cn&&R.minFilter!==Un?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function U(R){const b=new WeakRef(R);i.get(R).__ref=b,v.add(b),y.register(R,b,b)}function C(R){const b=i.get(R).__ref;b!==void 0&&(v.delete(b),y.unregister(b))}function O(R){z(R.target)}function H(R){P(R.target)}function z(R){R.removeEventListener("dispose",O),C(R),Y(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function P(R){R.removeEventListener("dispose",H),C(R),k(R)}function W(){for(const R of v){const b=R.deref();b!==void 0&&(b.isRenderTarget===!0?P(b):z(b))}v.clear(),d.clear()}function Y(R){const b=i.get(R);if(b.__webglInit===void 0)return;const X=R.source,re=f.get(X);if(re){const ne=re[b.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&L(R),Object.keys(re).length===0&&f.delete(X)}i.remove(R)}function L(R){const b=i.get(R);t.deleteTexture(b.__webglTexture);const X=R.source,re=f.get(X);delete re[b.__cacheKey],a.memory.textures--}function k(R){const b=i.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();const X=R.depthTexture;if(X&&X.renderTarget===R&&z(X),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(b.__webglFramebuffer[ne]))for(let ue=0;ue<b.__webglFramebuffer[ne].length;ue++)t.deleteFramebuffer(b.__webglFramebuffer[ne][ue]);else t.deleteFramebuffer(b.__webglFramebuffer[ne]);b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer[ne])}else{if(Array.isArray(b.__webglFramebuffer))for(let ne=0;ne<b.__webglFramebuffer.length;ne++)t.deleteFramebuffer(b.__webglFramebuffer[ne]);else t.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&t.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ne=0;ne<b.__webglColorRenderbuffer.length;ne++)b.__webglColorRenderbuffer[ne]&&t.deleteRenderbuffer(b.__webglColorRenderbuffer[ne]);b.__webglDepthRenderbuffer&&t.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const re=R.textures;for(let ne=0,ue=re.length;ne<ue;ne++){const ge=i.get(re[ne]);ge.__webglTexture&&(t.deleteTexture(ge.__webglTexture),a.memory.textures--),i.remove(re[ne])}i.remove(R)}let F=0;function G(){F=0}function Z(){return F}function se(R){F=R}function Re(){const R=F;return R>=s.maxTextures&&Be("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),F+=1,R}function K(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function ce(R,b){const X=i.get(R);if(R.isVideoTexture&&Ht(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){const re=R.image;if(re===null)Be("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Be("WebGLRenderer: Texture marked for update but image is incomplete");else{yt(X,R,b);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,X.__webglTexture,t.TEXTURE0+b)}function _e(R,b){const X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){yt(X,R,b);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,X.__webglTexture,t.TEXTURE0+b)}function Le(R,b){const X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){yt(X,R,b);return}n.bindTexture(t.TEXTURE_3D,X.__webglTexture,t.TEXTURE0+b)}function ie(R,b){const X=i.get(R);if(R.version>0&&X.__version!==R.version){sn(X,R,b);return}n.bindTexture(t.TEXTURE_CUBE_MAP,X.__webglTexture,t.TEXTURE0+b)}const we={[yf]:t.REPEAT,[us]:t.CLAMP_TO_EDGE,[Sf]:t.MIRRORED_REPEAT},Ke={[cn]:t.NEAREST,[bw]:t.NEAREST_MIPMAP_NEAREST,[Nl]:t.NEAREST_MIPMAP_LINEAR,[Un]:t.LINEAR,[Ed]:t.LINEAR_MIPMAP_NEAREST,[Bs]:t.LINEAR_MIPMAP_LINEAR},Te={[Pw]:t.NEVER,[my]:t.ALWAYS,[Nw]:t.LESS,[fy]:t.LEQUAL,[Lw]:t.EQUAL,[py]:t.GEQUAL,[Dw]:t.GREATER,[Iw]:t.NOTEQUAL};function Ve(R,b){if(b.type===Gi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Un||b.magFilter===Ed||b.magFilter===Nl||b.magFilter===Bs||b.minFilter===Un||b.minFilter===Ed||b.minFilter===Nl||b.minFilter===Bs)&&Be("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(R,t.TEXTURE_WRAP_S,we[b.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,we[b.wrapT]),(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)&&t.texParameteri(R,t.TEXTURE_WRAP_R,we[b.wrapR]),t.texParameteri(R,t.TEXTURE_MAG_FILTER,Ke[b.magFilter]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,Ke[b.minFilter]),b.compareFunction&&(t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,Te[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===cn||b.minFilter!==Nl&&b.minFilter!==Bs||b.type===Gi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");t.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,s.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function je(R,b){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",O),U(b));const re=b.source;let ne=f.get(re);ne===void 0&&(ne={},f.set(re,ne));const ue=K(b);if(ue!==R.__cacheKey){ne[ue]===void 0&&(ne[ue]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ne[ue].usedTimes++;const ge=ne[R.__cacheKey];ge!==void 0&&(ne[R.__cacheKey].usedTimes--,ge.usedTimes===0&&L(b)),R.__cacheKey=ue,R.__webglTexture=ne[ue].texture}return X}function Oe(R,b,X){return Math.floor(Math.floor(R/X)/b)}function Pt(R,b,X,re){const ue=R.updateRanges;if(ue.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,b.width,b.height,X,re,b.data);else{ue.sort((I,te)=>I.start-te.start);let ge=0;for(let I=1;I<ue.length;I++){const te=ue[ge],J=ue[I],fe=te.start+te.count,le=Oe(J.start,b.width,4),de=Oe(te.start,b.width,4);J.start<=fe+1&&le===de&&Oe(J.start+J.count-1,b.width,4)===le?te.count=Math.max(te.count,J.start+J.count-te.start):(++ge,ue[ge]=J)}ue.length=ge+1;const Q=n.getParameter(t.UNPACK_ROW_LENGTH),ee=n.getParameter(t.UNPACK_SKIP_PIXELS),he=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,b.width);for(let I=0,te=ue.length;I<te;I++){const J=ue[I],fe=Math.floor(J.start/4),le=Math.ceil(J.count/4),de=fe%b.width,De=Math.floor(fe/b.width),Xe=le,oe=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,de),n.pixelStorei(t.UNPACK_SKIP_ROWS,De),n.texSubImage2D(t.TEXTURE_2D,0,de,De,Xe,oe,X,re,b.data)}R.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Q),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(t.UNPACK_SKIP_ROWS,he)}}function yt(R,b,X){let re=t.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(re=t.TEXTURE_2D_ARRAY),b.isData3DTexture&&(re=t.TEXTURE_3D);const ne=je(R,b),ue=b.source;n.bindTexture(re,R.__webglTexture,t.TEXTURE0+X);const ge=i.get(ue);if(ue.version!==ge.__version||ne===!0){if(n.activeTexture(t.TEXTURE0+X),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const oe=Qe.getPrimaries(Qe.workingColorSpace),Ue=b.colorSpace===Us?null:Qe.getPrimaries(b.colorSpace),We=b.colorSpace===Us||oe===Ue?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,We)}n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment);let ee=_(b.image,!1,s.maxTextureSize);ee=Fe(b,ee);const he=r.convert(b.format,b.colorSpace),I=r.convert(b.type);let te=E(b.internalFormat,he,I,b.normalized,b.colorSpace,b.isVideoTexture);Ve(re,b);let J;const fe=b.mipmaps,le=b.isVideoTexture!==!0,de=ge.__version===void 0||ne===!0,De=ue.dataReady,Xe=T(b,ee);if(b.isDepthTexture)te=x(b.format===zs,b.type),de&&(le?n.texStorage2D(t.TEXTURE_2D,1,te,ee.width,ee.height):n.texImage2D(t.TEXTURE_2D,0,te,ee.width,ee.height,0,he,I,null));else if(b.isDataTexture)if(fe.length>0){le&&de&&n.texStorage2D(t.TEXTURE_2D,Xe,te,fe[0].width,fe[0].height);for(let oe=0,Ue=fe.length;oe<Ue;oe++)J=fe[oe],le?De&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,J.width,J.height,he,I,J.data):n.texImage2D(t.TEXTURE_2D,oe,te,J.width,J.height,0,he,I,J.data);b.generateMipmaps=!1}else le?(de&&n.texStorage2D(t.TEXTURE_2D,Xe,te,ee.width,ee.height),De&&Pt(b,ee,he,I)):n.texImage2D(t.TEXTURE_2D,0,te,ee.width,ee.height,0,he,I,ee.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){le&&de&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Xe,te,fe[0].width,fe[0].height,ee.depth);for(let oe=0,Ue=fe.length;oe<Ue;oe++)if(J=fe[oe],b.format!==Vi)if(he!==null)if(le){if(De)if(b.layerUpdates.size>0){const We=B0(J.width,J.height,b.format,b.type);for(const Se of b.layerUpdates){const lt=J.data.subarray(Se*We/J.data.BYTES_PER_ELEMENT,(Se+1)*We/J.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,Se,J.width,J.height,1,he,lt)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,ee.depth,he,J.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,oe,te,J.width,J.height,ee.depth,0,J.data,0,0);else Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else le?De&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,oe,0,0,0,J.width,J.height,ee.depth,he,I,J.data):n.texImage3D(t.TEXTURE_2D_ARRAY,oe,te,J.width,J.height,ee.depth,0,he,I,J.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{le&&de&&n.texStorage2D(t.TEXTURE_2D,Xe,te,fe[0].width,fe[0].height);for(let oe=0,Ue=fe.length;oe<Ue;oe++)J=fe[oe],b.format!==Vi?he!==null?le?De&&n.compressedTexSubImage2D(t.TEXTURE_2D,oe,0,0,J.width,J.height,he,J.data):n.compressedTexImage2D(t.TEXTURE_2D,oe,te,J.width,J.height,0,J.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):le?De&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,J.width,J.height,he,I,J.data):n.texImage2D(t.TEXTURE_2D,oe,te,J.width,J.height,0,he,I,J.data)}else if(b.isDataArrayTexture)if(le){if(de&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Xe,te,ee.width,ee.height,ee.depth),De)if(b.layerUpdates.size>0){const oe=B0(ee.width,ee.height,b.format,b.type);for(const Ue of b.layerUpdates){const We=ee.data.subarray(Ue*oe/ee.data.BYTES_PER_ELEMENT,(Ue+1)*oe/ee.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Ue,ee.width,ee.height,1,he,I,We)}b.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,he,I,ee.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,he,I,ee.data);else if(b.isData3DTexture)le?(de&&n.texStorage3D(t.TEXTURE_3D,Xe,te,ee.width,ee.height,ee.depth),De&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,he,I,ee.data)):n.texImage3D(t.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,he,I,ee.data);else if(b.isFramebufferTexture){if(de)if(le)n.texStorage2D(t.TEXTURE_2D,Xe,te,ee.width,ee.height);else{let oe=ee.width,Ue=ee.height;for(let We=0;We<Xe;We++)n.texImage2D(t.TEXTURE_2D,We,te,oe,Ue,0,he,I,null),oe>>=1,Ue>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in t){const oe=t.canvas;if(oe.hasAttribute("layoutsubtree")||oe.setAttribute("layoutsubtree","true"),ee.parentNode!==oe){oe.appendChild(ee),d.add(b),oe.onpaint=Ue=>{const We=Ue.changedElements;for(const Se of d)We.includes(Se.image)&&(Se.needsUpdate=!0)},oe.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,ee);else{const We=t.RGBA,Se=t.RGBA,lt=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,We,Se,lt,ee)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(fe.length>0){if(le&&de){const oe=ze(fe[0]);n.texStorage2D(t.TEXTURE_2D,Xe,te,oe.width,oe.height)}for(let oe=0,Ue=fe.length;oe<Ue;oe++)J=fe[oe],le?De&&n.texSubImage2D(t.TEXTURE_2D,oe,0,0,he,I,J):n.texImage2D(t.TEXTURE_2D,oe,te,he,I,J);b.generateMipmaps=!1}else if(le){if(de){const oe=ze(ee);n.texStorage2D(t.TEXTURE_2D,Xe,te,oe.width,oe.height)}De&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,he,I,ee)}else n.texImage2D(t.TEXTURE_2D,0,te,he,I,ee);S(b)&&b.mipmapsAutoUpdate===!0&&w(re),ge.__version=ue.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function sn(R,b,X){if(b.image.length!==6)return;const re=je(R,b),ne=b.source;n.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+X);const ue=i.get(ne);if(ne.version!==ue.__version||re===!0){n.activeTexture(t.TEXTURE0+X);const ge=Qe.getPrimaries(Qe.workingColorSpace),Q=b.colorSpace===Us?null:Qe.getPrimaries(b.colorSpace),ee=b.colorSpace===Us||ge===Q?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const he=b.isCompressedTexture||b.image[0].isCompressedTexture,I=b.image[0]&&b.image[0].isDataTexture,te=[];for(let Se=0;Se<6;Se++)!he&&!I?te[Se]=_(b.image[Se],!0,s.maxCubemapSize):te[Se]=I?b.image[Se].image:b.image[Se],te[Se]=Fe(b,te[Se]);const J=te[0],fe=r.convert(b.format,b.colorSpace),le=r.convert(b.type);let de=E(b.internalFormat,fe,le,b.normalized,b.colorSpace);const De=b.isVideoTexture!==!0,Xe=ue.__version===void 0||re===!0,oe=ne.dataReady;let Ue=T(b,J);Ve(t.TEXTURE_CUBE_MAP,b);let We;if(b.isDepthTexture){if(de=x(b.format===zs,b.type),Xe)if(De)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,de,J.width,J.height);else for(let Se=0;Se<6;Se++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,de,J.width,J.height,0,fe,le,null)}else if(he){De&&Xe&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Ue,de,J.width,J.height);for(let Se=0;Se<6;Se++){We=te[Se].mipmaps;for(let lt=0;lt<We.length;lt++){const Zt=We[lt];b.format!==Vi?fe!==null?De?oe&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,lt,0,0,Zt.width,Zt.height,fe,Zt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,lt,de,Zt.width,Zt.height,0,Zt.data):Be("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):De?oe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,lt,0,0,Zt.width,Zt.height,fe,le,Zt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,lt,de,Zt.width,Zt.height,0,fe,le,Zt.data)}}}else{if(We=b.mipmaps,De&&Xe){We.length>0&&Ue++;const Se=ze(te[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Ue,de,Se.width,Se.height)}for(let Se=0;Se<6;Se++)if(I){De?oe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,te[Se].width,te[Se].height,fe,le,te[Se].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,de,te[Se].width,te[Se].height,0,fe,le,te[Se].data);for(let lt=0;lt<We.length;lt++){const Ms=We[lt].image[Se].image;De?oe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,lt+1,0,0,Ms.width,Ms.height,fe,le,Ms.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,lt+1,de,Ms.width,Ms.height,0,fe,le,Ms.data)}}else{De?oe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,0,0,fe,le,te[Se]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0,de,fe,le,te[Se]);for(let lt=0;lt<We.length;lt++){const Zt=We[lt];De?oe&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,lt+1,0,0,fe,le,Zt.image[Se]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+Se,lt+1,de,fe,le,Zt.image[Se])}}}S(b)&&b.mipmapsAutoUpdate===!0&&w(t.TEXTURE_CUBE_MAP),ue.__version=ne.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function mt(R,b,X,re,ne,ue){const ge=r.convert(X.format,X.colorSpace),Q=r.convert(X.type),ee=E(X.internalFormat,ge,Q,X.normalized,X.colorSpace),he=i.get(b),I=i.get(X);if(I.__renderTarget=b,!he.__hasExternalTextures){const te=Math.max(1,b.width>>ue),J=Math.max(1,b.height>>ue);ne===t.TEXTURE_3D||ne===t.TEXTURE_2D_ARRAY?n.texImage3D(ne,ue,ee,te,J,b.depth,0,ge,Q,null):n.texImage2D(ne,ue,ee,te,J,0,ge,Q,null)}n.bindFramebuffer(t.FRAMEBUFFER,R),xe(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,re,ne,I.__webglTexture,0,Mt(b)):(ne===t.TEXTURE_2D||ne>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,re,ne,I.__webglTexture,ue),n.bindFramebuffer(t.FRAMEBUFFER,null)}function bi(R,b,X){if(t.bindRenderbuffer(t.RENDERBUFFER,R),b.depthBuffer){const re=b.depthTexture,ne=re&&re.isDepthTexture?re.type:null,ue=x(b.stencilBuffer,ne),ge=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;xe(b)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Mt(b),ue,b.width,b.height):X?t.renderbufferStorageMultisample(t.RENDERBUFFER,Mt(b),ue,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,ue,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,ge,t.RENDERBUFFER,R)}else{const re=b.textures;for(let ne=0;ne<re.length;ne++){const ue=re[ne],ge=r.convert(ue.format,ue.colorSpace),Q=r.convert(ue.type),ee=E(ue.internalFormat,ge,Q,ue.normalized,ue.colorSpace);xe(b)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,Mt(b),ee,b.width,b.height):X?t.renderbufferStorageMultisample(t.RENDERBUFFER,Mt(b),ee,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,ee,b.width,b.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Kt(R,b,X){const re=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=i.get(b.depthTexture);ne.__renderTarget=b;const ue=re?b.depthTexture.image[0]:b.depthTexture.image;(!ne.__webglTexture||ue.width!==b.width||ue.height!==b.height)&&(ue.width=b.width,ue.height=b.height,b.depthTexture.needsUpdate=!0),re?ie(b.depthTexture,0):ce(b.depthTexture,0);const ge=ne.__webglTexture,Q=Mt(b),ee=re?t.TEXTURE_CUBE_MAP_POSITIVE_X+X:t.TEXTURE_2D,he=b.depthTexture.format===zs?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(b.depthTexture.format===Js)xe(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,he,ee,ge,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,he,ee,ge,0);else if(b.depthTexture.format===zs)xe(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,he,ee,ge,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,he,ee,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zn(R){const b=i.get(R),X=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const re=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),re){const ne=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,re.removeEventListener("dispose",ne)};re.addEventListener("dispose",ne),b.__depthDisposeCallback=ne}b.__boundDepthTexture=re}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(X)for(let re=0;re<6;re++)Kt(b.__webglFramebuffer[re],R,re);else R.texture.mipmaps.length>0?Kt(b.__webglFramebuffer[0],R,0):Kt(b.__webglFramebuffer,R,0);else if(X){b.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[re]),b.__webglDepthbuffer[re]===void 0)b.__webglDepthbuffer[re]=t.createRenderbuffer(),bi(b.__webglDepthbuffer[re],R,!1);else{const ne=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=b.__webglDepthbuffer[re];t.bindRenderbuffer(t.RENDERBUFFER,ue),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,ue)}}else if(R.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=t.createRenderbuffer(),bi(b.__webglDepthbuffer,R,!1);else{const ne=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ue=b.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ue),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,ue)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Jn(R,b,X){const re=i.get(R);b!==void 0&&mt(re.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),X!==void 0&&Zn(R)}function Qn(R){const b=R.texture,X=i.get(R),re=i.get(b);R.addEventListener("dispose",H),U(R);const ne=R.textures,ue=R.isWebGLCubeRenderTarget===!0,ge=ne.length>1;if(ge||(re.__webglTexture===void 0&&(re.__webglTexture=t.createTexture()),re.__version=b.version,a.memory.textures++),ue){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let ee=0;ee<b.mipmaps.length;ee++)X.__webglFramebuffer[Q][ee]=t.createFramebuffer()}else X.__webglFramebuffer[Q]=t.createFramebuffer()}else{if(b.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<b.mipmaps.length;Q++)X.__webglFramebuffer[Q]=t.createFramebuffer()}else X.__webglFramebuffer=t.createFramebuffer();if(ge)for(let Q=0,ee=ne.length;Q<ee;Q++){const he=i.get(ne[Q]);he.__webglTexture===void 0&&(he.__webglTexture=t.createTexture(),a.memory.textures++)}if(R.samples>0&&xe(R)===!1){X.__webglMultisampledFramebuffer=t.createFramebuffer(),X.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<ne.length;Q++){const ee=ne[Q];X.__webglColorRenderbuffer[Q]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);const he=r.convert(ee.format,ee.colorSpace),I=r.convert(ee.type),te=E(ee.internalFormat,he,I,ee.normalized,ee.colorSpace,R.isXRRenderTarget===!0),J=Mt(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,J,te,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Q,t.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=t.createRenderbuffer(),bi(X.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ue){n.bindTexture(t.TEXTURE_CUBE_MAP,re.__webglTexture),Ve(t.TEXTURE_CUBE_MAP,b);for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)mt(X.__webglFramebuffer[Q][ee],R,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else mt(X.__webglFramebuffer[Q],R,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(b)?w(t.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),n.unbindTexture()}else if(ge){for(let Q=0,ee=ne.length;Q<ee;Q++){const he=ne[Q],I=i.get(he);let te=t.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(te=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(te,I.__webglTexture),Ve(te,he),mt(X.__webglFramebuffer,R,he,t.COLOR_ATTACHMENT0+Q,te,0),S(he)&&w(te)}n.unbindTexture()}else{let Q=t.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Q,re.__webglTexture),Ve(Q,b),b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)mt(X.__webglFramebuffer[ee],R,b,t.COLOR_ATTACHMENT0,Q,ee);else mt(X.__webglFramebuffer,R,b,t.COLOR_ATTACHMENT0,Q,0);S(b)?w(Q):b.mipmaps.length>0&&t.texParameteri(Q,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),n.unbindTexture()}R.depthBuffer&&Zn(R)}function V(R){const b=R.textures;for(let X=0,re=b.length;X<re;X++){const ne=b[X];if(S(ne)&&ne.mipmapsAutoUpdate===!0){const ue=M(R),ge=i.get(ne).__webglTexture;n.bindTexture(ue,ge),w(ue),n.unbindTexture()}}}const ei=[];function St(R){if(R.samples>0){if(xe(R)===!1){const b=R.textures,X=R.width,re=R.height;let ne=t.COLOR_BUFFER_BIT;const ue=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ge=i.get(R),Q=b.length>1;if(Q)for(let he=0;he<b.length;he++)n.bindFramebuffer(t.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+he,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,ge.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+he,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let he=0;he<b.length;he++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=t.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=t.STENCIL_BUFFER_BIT)),Q){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,ge.__webglColorRenderbuffer[he]);const I=i.get(b[he]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,I,0)}t.blitFramebuffer(0,0,X,re,0,0,X,re,ne,t.NEAREST),l===!0&&(ei.length=0,ei.push(t.COLOR_ATTACHMENT0+he),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ei.push(ue),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ei))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Q)for(let he=0;he<b.length;he++){n.bindFramebuffer(t.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+he,t.RENDERBUFFER,ge.__webglColorRenderbuffer[he]);const I=i.get(b[he]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,ge.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+he,t.TEXTURE_2D,I,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const b=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[b])}}}function Mt(R){return Math.min(s.maxSamples,R.samples)}function xe(R){const b=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Ht(R){const b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Fe(R,b){const X=R.colorSpace,re=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==uu&&X!==Us&&(Qe.getTransfer(X)===ct?(re!==Vi||ne!==Vn)&&Be("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):nt("WebGLTextures: Unsupported texture color space:",X)),b}function ze(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=Re,this.resetTextureUnits=G,this.getTextureUnits=Z,this.setTextureUnits=se,this.setTexture2D=ce,this.setTexture2DArray=_e,this.setTexture3D=Le,this.setTextureCube=ie,this.rebindTextures=Jn,this.setupRenderTarget=Qn,this.updateRenderTargetMipmap=V,this.updateMultisampleRenderTarget=St,this.setupDepthRenderbuffer=Zn,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=xe,this.dispose=W}function pC(t,e){function n(i,s=Us){let r;const a=Qe.getTransfer(s);if(i===Vn)return t.UNSIGNED_BYTE;if(i===sm)return t.UNSIGNED_SHORT_4_4_4_4;if(i===rm)return t.UNSIGNED_SHORT_5_5_5_1;if(i===ly)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===cy)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===ay)return t.BYTE;if(i===oy)return t.SHORT;if(i===qo)return t.UNSIGNED_SHORT;if(i===im)return t.INT;if(i===$i)return t.UNSIGNED_INT;if(i===Gi)return t.FLOAT;if(i===Yi)return t.HALF_FLOAT;if(i===uy)return t.ALPHA;if(i===dy)return t.RGB;if(i===Vi)return t.RGBA;if(i===Js)return t.DEPTH_COMPONENT;if(i===zs)return t.DEPTH_STENCIL;if(i===hy)return t.RED;if(i===am)return t.RED_INTEGER;if(i===Ar)return t.RG;if(i===om)return t.RG_INTEGER;if(i===lm)return t.RGBA_INTEGER;if(i===Pc||i===Nc||i===Lc||i===Dc)if(a===ct)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Pc)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Nc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Lc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dc)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Pc)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Nc)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Lc)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dc)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Mf||i===Ef||i===wf||i===Tf)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Mf)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ef)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===wf)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Tf)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===bf||i===Af||i===Rf||i===Cf||i===Pf||i===ou||i===Nf)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===bf||i===Af)return a===ct?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Rf)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Cf)return r.COMPRESSED_R11_EAC;if(i===Pf)return r.COMPRESSED_SIGNED_R11_EAC;if(i===ou)return r.COMPRESSED_RG11_EAC;if(i===Nf)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Lf||i===Df||i===If||i===Uf||i===Ff||i===Of||i===kf||i===Bf||i===zf||i===Hf||i===Gf||i===Vf||i===Wf||i===jf)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Lf)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Df)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===If)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Uf)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ff)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Of)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===kf)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Bf)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===zf)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Hf)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Gf)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Vf)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wf)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jf)return a===ct?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xf||i===$f||i===Yf)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Xf)return a===ct?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===$f)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Yf)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===qf||i===Kf||i===lu||i===Zf)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===qf)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Kf)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===lu)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Zf)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Na?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const mC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gC=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class vC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Ay(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new ri({vertexShader:mC,fragmentShader:gC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new dt(new Bu(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class _C extends nr{constructor(e,n){super();const i=this;let s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,v=null;const y=typeof XRWebGLBinding<"u",g=new vC,p={},_=n.getContextAttributes();let S=null,w=null;const M=[],E=[],x=new Ie;let T=null,U=null;const C=new Gn;C.viewport=new At;const O=new Gn;O.viewport=new At;const H=[C,O],z=new C1;let P=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let ce=M[K];return ce===void 0&&(ce=new Nd,M[K]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(K){let ce=M[K];return ce===void 0&&(ce=new Nd,M[K]=ce),ce.getGripSpace()},this.getHand=function(K){let ce=M[K];return ce===void 0&&(ce=new Nd,M[K]=ce),ce.getHandSpace()};function Y(K){const ce=E.indexOf(K.inputSource);if(ce===-1)return;const _e=M[ce];_e!==void 0&&(_e.update(K.inputSource,K.frame,c||a),_e.dispatchEvent({type:K.type,data:K.inputSource}))}function L(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",L),s.removeEventListener("inputsourceschange",k);for(let K=0;K<M.length;K++){const ce=E[K];ce!==null&&(E[K]=null,M[K].disconnect(ce))}P=null,W=null,g.reset();for(const K in p)delete p[K];if(e.setRenderTarget(S),f=null,u=null,d=null,s=null,w=null,Re.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),U!==null){const K=U.camera;K.fov=U.fov,K.zoom=U.zoom,K.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&Be("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Be("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(s,n)),d},this.getFrame=function(){return v},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(S=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",L),s.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await n.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let _e=null,Le=null,ie=null;_.depth&&(ie=_.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,_e=_.stencil?zs:Js,Le=_.stencil?Na:$i);const we={colorFormat:n.RGBA8,depthFormat:ie,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(we),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),w=new Xi(u.textureWidth,u.textureHeight,{format:Vi,type:Vn,depthTexture:new Ia(u.textureWidth,u.textureHeight,Le,void 0,void 0,void 0,void 0,void 0,void 0,_e),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const _e={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,n,_e),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new Xi(f.framebufferWidth,f.framebufferHeight,{format:Vi,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Re.setContext(s),Re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function k(K){for(let ce=0;ce<K.removed.length;ce++){const _e=K.removed[ce],Le=E.indexOf(_e);Le>=0&&(E[Le]=null,M[Le].disconnect(_e))}for(let ce=0;ce<K.added.length;ce++){const _e=K.added[ce];let Le=E.indexOf(_e);if(Le===-1){for(let we=0;we<M.length;we++)if(we>=E.length){E.push(_e),Le=we;break}else if(E[we]===null){E[we]=_e,Le=we;break}if(Le===-1)break}const ie=M[Le];ie&&ie.connect(_e)}}function F(K,ce){ce===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(ce.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;let ce=K.near,_e=K.far;g.texture!==null&&(g.depthNear>0&&(ce=g.depthNear),g.depthFar>0&&(_e=g.depthFar)),z.near=O.near=C.near=ce,z.far=O.far=C.far=_e,(P!==z.near||W!==z.far)&&(s.updateRenderState({depthNear:z.near,depthFar:z.far}),P=z.near,W=z.far),z.layers.mask=K.layers.mask|6,C.layers.mask=z.layers.mask&-5,O.layers.mask=z.layers.mask&-3;const Le=K.parent,ie=z.cameras;F(z,Le);for(let we=0;we<ie.length;we++)F(ie[we],Le);z.projectionMatrix.copy(C.projectionMatrix),z.projectionMatrixInverse.copy(C.projectionMatrixInverse),U===null&&K.isPerspectiveCamera&&(U={camera:K,fov:K.fov,zoom:K.zoom}),G(K,z,Le)};function G(K,ce,_e){_e===null?K.matrix.copy(ce.matrixWorld):(K.matrix.copy(_e.matrixWorld),K.matrix.invert(),K.matrix.multiply(ce.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(ce.projectionMatrix),K.projectionMatrixInverse.copy(ce.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Jf*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(K){l=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(z)},this.getCameraTexture=function(K){return p[K]};let Z=null;function se(K,ce){if(h=ce.getViewerPose(c||a),v=ce,h!==null){const _e=h.views;f!==null&&(e.setRenderTargetFramebuffer(w,f.framebuffer),e.setRenderTarget(w));let Le=!1;_e.length!==z.cameras.length&&(z.cameras.length=0,Le=!0);for(let Te=0;Te<_e.length;Te++){const Ve=_e[Te];let je=null;if(f!==null)je=f.getViewport(Ve);else{const Pt=d.getViewSubImage(u,Ve);je=Pt.viewport,Te===0&&(e.setRenderTargetTextures(w,Pt.colorTexture,Pt.depthStencilTexture),e.setRenderTarget(w))}let Oe=H[Te];Oe===void 0&&(Oe=new Gn,Oe.layers.enable(Te),Oe.viewport=new At,H[Te]=Oe),Oe.matrix.fromArray(Ve.transform.matrix),Oe.matrix.decompose(Oe.position,Oe.quaternion,Oe.scale),Oe.projectionMatrix.fromArray(Ve.projectionMatrix),Oe.projectionMatrixInverse.copy(Oe.projectionMatrix).invert(),Oe.viewport.set(je.x,je.y,je.width,je.height),Te===0&&(z.matrix.copy(Oe.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Le===!0&&z.cameras.push(Oe)}const ie=s.enabledFeatures;if(ie&&ie.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){d=i.getBinding();const Te=d.getDepthInformation(_e[0]);Te&&Te.isValid&&Te.texture&&g.init(Te,s.renderState)}if(ie&&ie.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let Te=0;Te<_e.length;Te++){const Ve=_e[Te].camera;if(Ve){let je=p[Ve];je||(je=new Ay,p[Ve]=je);const Oe=d.getCameraImage(Ve);je.sourceTexture=Oe}}}}for(let _e=0;_e<M.length;_e++){const Le=E[_e],ie=M[_e];Le!==null&&ie!==void 0&&ie.update(Le,ce,c||a)}Z&&Z(K,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),v=null}const Re=new Iy;Re.setAnimationLoop(se),this.setAnimationLoop=function(K){Z=K},this.dispose=function(){}}}const xC=new ht,Wy=new He;Wy.set(-1,0,0,0,1,0,0,0,1);function yC(t,e){function n(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Cy(t)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,_,S,w){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?r(g,p):p.isMeshLambertMaterial?(r(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(r(g,p),u(g,p),p.isMeshPhysicalMaterial&&f(g,p,w)):p.isMeshMatcapMaterial?(r(g,p),v(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),y(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,_,S):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,n(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Rn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,n(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Rn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,n(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,n(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const _=e.get(p),S=_.envMap,w=_.envMapRotation;S&&(g.envMap.value=S,g.envMapRotation.value.setFromMatrix4(xC.makeRotationFromEuler(w)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Wy),g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,_,S){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*_,g.scale.value=S*.5,p.map&&(g.map.value=p.map,n(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,n(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,n(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function u(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,_){g.ior.value=p.ior,p.diffuseRoughness>0&&(g.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Rn&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.retroreflectivity>0&&(g.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,p){p.matcap&&(g.matcap.value=p.matcap)}function y(g,p){const _=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function SC(t,e,n,i){let s={},r={};function a(_,S){const w=S.program;i.uniformBlockBinding(_,w,s[_.id])}function o(_,S){let w=s[_.id];w===void 0&&(v(_),w=l(_),s[_.id]=w,_.addEventListener("dispose",g));const M=S.program;i.updateUBOMapping(_,M);const E=e.render.frame;r[_.id]!==E&&(c(_),r[_.id]=E)}function l(_){const S=t.createBuffer(),w=_.__size,M=_.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,w,M),t.bindBuffer(t.UNIFORM_BUFFER,null),S}function c(_){const S=s[_.id],w=_.uniforms,M=_.__cache;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let E=0,x=w.length;E<x;E++){const T=w[E];if(Array.isArray(T))for(let U=0,C=T.length;U<C;U++)h(T[U],E,U,M);else h(T,E,0,M)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(_,S,w,M){if(u(_,S,w,M)===!0){const E=_.__offset,x=_.value;if(Array.isArray(x)){let T=0;for(let U=0;U<x.length;U++){const C=x[U],O=y(C,!0);d(C,_.__data,T),T+=O.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,E,_.__data)}}function d(_,S,w){typeof _=="number"||typeof _=="boolean"?S[w]=_:_.isMatrix3?(S[w]=_.elements[0],S[w+1]=_.elements[1],S[w+2]=_.elements[2],S[w+3]=0,S[w+4]=_.elements[3],S[w+5]=_.elements[4],S[w+6]=_.elements[5],S[w+7]=0,S[w+8]=_.elements[6],S[w+9]=_.elements[7],S[w+10]=_.elements[8],S[w+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-w),w):_.toArray(S,w)}function u(_,S,w,M){const E=_.value,x=S+"_"+w;if(Array.isArray(E)){M[x]===void 0&&(M[x]=[]);const T=M[x];let U=!1;for(let C=0;C<E.length;C++)f(E[C],T,C)===!0&&(U=!0);return U}return f(E,M,x)}function f(_,S,w){if(S[w]===void 0)return typeof _=="number"||typeof _=="boolean"?S[w]=_:ArrayBuffer.isView(_)?S[w]=_.slice():S[w]=_.clone(),!0;{const M=S[w];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return S[w]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(M.equals(_)===!1)return M.copy(_),!0}}return!1}function v(_){const S=_.uniforms;let w=0;const M=16;for(let x=0,T=S.length;x<T;x++){const U=Array.isArray(S[x])?S[x]:[S[x]];for(let C=0,O=U.length;C<O;C++){const H=U[C],z=Array.isArray(H.value)?H.value:[H.value],P=Array.isArray(S[x])||Array.isArray(H.value);let W=w;for(let L=0,k=z.length;L<k;L++){const F=z[L],G=y(F,P),Z=w%M,se=Z%G.boundary,Re=Z+se;w+=se,Re!==0&&M-Re<G.storage&&(w+=M-Re),L===0&&(W=w),w+=G.storage}const Y=H.type==="int"?Int32Array:H.type==="uint"?Uint32Array:Float32Array;H.__data=new Y((w-W)/Float32Array.BYTES_PER_ELEMENT),H.__offset=W}}const E=w%M;return E>0&&(w+=M-E),_.__size=w,_.__cache={},this}function y(_,S){const w={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(w.boundary=4,w.storage=4):_.isVector2?(w.boundary=8,w.storage=8):_.isVector3||_.isColor?(w.boundary=16,w.storage=12):_.isVector4?(w.boundary=16,w.storage=16):_.isMatrix3?(w.boundary=16,w.storage=48):_.isMatrix4?(w.boundary=16,w.storage=64):_.isTexture?Be("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(w.boundary=16,w.storage=_.byteLength):Be("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(w.boundary=16,w.storage=Math.ceil(w.storage/16)*16),w}function g(_){const S=_.target;S.removeEventListener("dispose",g),t.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function p(){for(const _ in s)t.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:p}}const MC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ni=null;function EC(){return Ni===null&&(Ni=new c1(MC,16,16,Ar,Yi),Ni.name="DFG_LUT",Ni.minFilter=Un,Ni.magFilter=Un,Ni.wrapS=us,Ni.wrapT=us,Ni.generateMipmaps=!1,Ni.needsUpdate=!0),Ni}class wC{constructor(e={}){const{canvas:n=Fw(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Vn}=e;this.isWebGLRenderer=!0;let v;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");v=i.getContextAttributes().alpha}else v=a;const y=f,g=new Set([lm,om,am]),p=new Set([Vn,$i,qo,Na,sm,rm]),_=new Uint32Array(4),S=new Int32Array(4),w={textures:[],min:[],max:[],resolution:[]};let M=null,E=null;const x=[],T=[];let U=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=fs,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let O=!1,H=null,z=null,P=null,W=null;this._outputColorSpace=It;let Y=0,L=0,k=null,F=-1,G=null;const Z=new At,se=new At;let Re=null;const K=new ke(0);let ce=0,_e=n.width,Le=n.height,ie=1,we=null,Ke=null;const Te=new At(0,0,_e,Le),Ve=new At(0,0,_e,Le);let je=!1;const Oe=new Qo,Pt=new hm;let yt=!1,sn=!1;const mt=new ht,bi=new N,Kt=new At,Zn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jn=!1;function Qn(){return k===null?ie:1}let V=i;function ei(A,B){return n.getContext(A,B)}let St,Mt,xe,Ht,Fe,ze,R,b,X,re,ne,ue,ge,Q,ee,he,I,te,J,fe,le,de,De;try{const A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${em}`),n.addEventListener("webglcontextlost",Ue,!1),n.addEventListener("webglcontextrestored",We,!1),n.addEventListener("webglcontextcreationerror",Se,!1),V===null){const B="webgl2";if(V=ei(B,A),V===null)throw ei(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Xe()}catch(A){throw n.removeEventListener("webglcontextlost",Ue,!1),n.removeEventListener("webglcontextrestored",We,!1),n.removeEventListener("webglcontextcreationerror",Se,!1),nt("WebGLRenderer: "+A.message),A}function Xe(){St=new AA(V),St.init(),le=new pC(V,St),Mt=new gA(V,St,e,le),xe=new hC(V,St),Mt.reversedDepthBuffer&&u&&xe.buffers.depth.setReversed(!0),z=V.createFramebuffer(),P=V.createFramebuffer(),W=V.createFramebuffer(),Ht=new PA(V),Fe=new JR,ze=new fC(V,St,xe,Fe,Mt,le,Ht),R=new bA(C),b=new L1(V),de=new pA(V,b),X=new RA(V,b,Ht,de),re=new LA(V,X,b,de,Ht),te=new NA(V,Mt,ze),ee=new vA(Fe),ne=new ZR(C,R,St,Mt,de,ee),ue=new yC(C,Fe),ge=new eC,Q=new aC(St),I=new fA(C,R,xe,re,v,l),he=new dC(C,re,Mt),De=new SC(V,Ht,Mt,xe),J=new mA(V,St,Ht),fe=new CA(V,St,Ht),Ht.programs=ne.programs,C.capabilities=Mt,C.extensions=St,C.properties=Fe,C.renderLists=ge,C.shadowMap=he,C.state=xe,C.info=Ht}y!==Vn&&(U=new IA(y,n.width,n.height,o,s,r));const oe=new _C(C,V);this.xr=oe,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const A=St.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=St.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ie},this.setPixelRatio=function(A){A!==void 0&&(ie=A,this.setSize(_e,Le,!1))},this.getSize=function(A){return A.set(_e,Le)},this.setSize=function(A,B,q=!0){if(oe.isPresenting){Be("WebGLRenderer: Can't change size while VR device is presenting.");return}_e=A,Le=B,n.width=Math.floor(A*ie),n.height=Math.floor(B*ie),q===!0&&(n.style.width=A+"px",n.style.height=B+"px"),U!==null&&U.setSize(n.width,n.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(_e*ie,Le*ie).floor()},this.setDrawingBufferSize=function(A,B,q){_e=A,Le=B,ie=q,n.width=Math.floor(A*q),n.height=Math.floor(B*q),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(y===Vn){nt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){Be("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Z)},this.getViewport=function(A){return A.copy(Te)},this.setViewport=function(A,B,q,j){A.isVector4?Te.set(A.x,A.y,A.z,A.w):Te.set(A,B,q,j),xe.viewport(Z.copy(Te).multiplyScalar(Qn()).round())},this.getScissor=function(A){return A.copy(Ve)},this.setScissor=function(A,B,q,j){A.isVector4?Ve.set(A.x,A.y,A.z,A.w):Ve.set(A,B,q,j),xe.scissor(se.copy(Ve).multiplyScalar(Qn()).round())},this.getScissorTest=function(){return je},this.setScissorTest=function(A){xe.setScissorTest(je=A)},this.setOpaqueSort=function(A){we=A},this.setTransparentSort=function(A){Ke=A},this.getClearColor=function(A){return A.copy(I.getClearColor())},this.setClearColor=function(){I.setClearColor(...arguments)},this.getClearAlpha=function(){return I.getClearAlpha()},this.setClearAlpha=function(){I.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,q=!0){let j=0;if(A){let $=!1;if(k!==null){const ve=k.texture.format;$=g.has(ve)}if($){const ve=k.texture.type,Ae=p.has(ve),pe=I.getClearColor(),Ee=I.getClearAlpha(),Ne=pe.r,Ge=pe.g,Ze=pe.b;Ae?(_[0]=Ne,_[1]=Ge,_[2]=Ze,_[3]=Ee,V.clearBufferuiv(V.COLOR,0,_)):(S[0]=Ne,S[1]=Ge,S[2]=Ze,S[3]=Ee,V.clearBufferiv(V.COLOR,0,S))}else j|=V.COLOR_BUFFER_BIT}B&&(j|=V.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(j|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&V.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),H=A},this.dispose=function(){n.removeEventListener("webglcontextlost",Ue,!1),n.removeEventListener("webglcontextrestored",We,!1),n.removeEventListener("webglcontextcreationerror",Se,!1),I.dispose(),ge.dispose(),Q.dispose(),ze.dispose(),Fe.dispose(),R.dispose(),re.dispose(),X.dispose(),de.dispose(),De.dispose(),ne.dispose(),oe.dispose(),oe.removeEventListener("sessionstart",wm),oe.removeEventListener("sessionend",Tm),ir.stop()};function Ue(A){A.preventDefault(),hu("WebGLRenderer: Context Lost."),O=!0}function We(){hu("WebGLRenderer: Context Restored."),O=!1;const A=Ht.autoReset,B=he.enabled,q=he.autoUpdate,j=he.needsUpdate,$=he.type;Xe(),Ht.autoReset=A,he.enabled=B,he.autoUpdate=q,he.needsUpdate=j,he.type=$}function Se(A){nt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function lt(A){const B=A.target;B.removeEventListener("dispose",lt),Zt(B)}function Zt(A){Ms(A),Fe.remove(A)}function Ms(A){const B=Fe.get(A).programs;B!==void 0&&(B.forEach(function(q){ne.releaseProgram(q)}),A.isShaderMaterial&&ne.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,q,j,$,ve){B===null&&(B=Zn);const Ae=$.isMesh&&$.matrixWorld.determinantAffine()<0,pe=rS(A,B,q,j,$);xe.setMaterial(j,Ae);let Ee=q.index,Ne=1;if(j.wireframe===!0){if(Ee=X.getWireframeAttribute(q),Ee===void 0)return;Ne=2}const Ge=q.drawRange,Ze=q.attributes.position;let Ce=Ge.start*Ne,Je=(Ge.start+Ge.count)*Ne;ve!==null&&(Ce=Math.max(Ce,ve.start*Ne),Je=Math.min(Je,(ve.start+ve.count)*Ne)),Ee!==null?(Ce=Math.max(Ce,0),Je=Math.min(Je,Ee.count)):Ze!=null&&(Ce=Math.max(Ce,0),Je=Math.min(Je,Ze.count));const kt=Je-Ce;if(kt<0||kt===1/0)return;de.setup($,j,pe,q,Ee);let gt,pt=J;if(Ee!==null&&(gt=b.get(Ee),pt=fe,pt.setIndex(gt)),$.isMesh)j.wireframe===!0?(xe.setLineWidth(j.wireframeLinewidth*Qn()),pt.setMode(V.LINES)):pt.setMode(V.TRIANGLES);else if($.isLine){let hn=j.linewidth;hn===void 0&&(hn=1),xe.setLineWidth(hn*Qn()),$.isLineSegments?pt.setMode(V.LINES):$.isLineLoop?pt.setMode(V.LINE_LOOP):pt.setMode(V.LINE_STRIP)}else $.isPoints?pt.setMode(V.POINTS):$.isSprite&&pt.setMode(V.TRIANGLES);if($.isBatchedMesh)if(St.get("WEBGL_multi_draw"))pt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const hn=$._multiDrawStarts,Pe=$._multiDrawCounts,yn=$._multiDrawCount,st=Ee?b.get(Ee).bytesPerElement:1,sr=Fe.get(j).currentProgram.getUniforms();for(let fn=0;fn<yn;fn++)sr.setValue(V,"_gl_DrawID",fn),pt.render(hn[fn]/st,Pe[fn])}else if($.isInstancedMesh)pt.renderInstances(Ce,kt,$.count);else if(q.isInstancedBufferGeometry){const hn=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,Pe=Math.min(q.instanceCount,hn);pt.renderInstances(Ce,kt,Pe)}else pt.render(Ce,kt)};function Em(A,B,q,j){H!==null&&A.isNodeMaterial&&H.setObject(j,A),yt===!0&&ee.setState(A,q,!1),A.transparent===!0&&A.side===Bi&&A.forceSinglePass===!1?(A.side=Rn,A.needsUpdate=!0,Ga(A,B,j),A.side=br,A.needsUpdate=!0,Ga(A,B,j),A.side=Bi):Ga(A,B,j)}this.compile=function(A,B,q=null){q===null&&(q=A),H!==null&&H.renderStart(A,B,q),E=Q.get(q),E.init(B),T.push(E),q.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(E.pushLight($),$.castShadow&&E.pushShadow($))}),A!==q&&A.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(E.pushLight($),$.castShadow&&E.pushShadow($))}),E.setupLights(),H!==null&&H.updateLights(E.state.lightsArray),sn=this.localClippingEnabled,yt=ee.init(this.clippingPlanes,sn),yt===!0&&ee.setGlobalState(this.clippingPlanes,B),H!==null&&he.render(E.state.shadowsArray,q,B);const j=new Set;return A.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const ve=$.material;if(ve)if(Array.isArray(ve))for(let Ae=0;Ae<ve.length;Ae++){const pe=ve[Ae];Em(pe,q,B,$),j.add(pe)}else Em(ve,q,B,$),j.add(ve)}),E=T.pop(),H!==null&&H.renderEnd(),j},this.compileAsync=function(A,B,q=null){const j=this.compile(A,B,q);return new Promise($=>{function ve(){if(j.forEach(function(Ae){const Ee=Fe.get(Ae).currentProgram;(Ee===void 0||Ee.isReady())&&j.delete(Ae)}),j.size===0){$(A);return}setTimeout(ve,10)}St.get("KHR_parallel_shader_compile")!==null?ve():setTimeout(ve,10)})};let Wu=null;function iS(A){Wu&&Wu(A)}function wm(){ir.stop()}function Tm(){ir.start()}const ir=new Iy;ir.setAnimationLoop(iS),typeof self<"u"&&ir.setContext(self),this.setAnimationLoop=function(A){Wu=A,oe.setAnimationLoop(A),A===null?ir.stop():ir.start()},oe.addEventListener("sessionstart",wm),oe.addEventListener("sessionend",Tm),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){nt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;H!==null&&H.renderStart(A,B);const q=oe.enabled===!0&&oe.isPresenting===!0,j=U!==null&&(k===null||q)&&U.begin(C,k);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),oe.enabled===!0&&oe.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(oe.cameraAutoUpdate===!0&&oe.updateCamera(B),B=oe.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,B,k),E=Q.get(A,T.length),E.init(B),E.state.textureUnits=ze.getTextureUnits(),T.push(E),mt.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?Pt.setFromArrayCamera(B):Oe.setFromProjectionMatrix(mt,xi,B.reversedDepth),sn=this.localClippingEnabled,yt=ee.init(this.clippingPlanes,sn),M=ge.get(A,x.length),M.init(),x.push(M),this.info.render.frame++,oe.enabled===!0&&oe.isPresenting===!0){const Ae=C.xr.getDepthSensingMesh();Ae!==null&&ju(Ae,B,-1/0,C.sortObjects)}ju(A,B,0,C.sortObjects),M.finish(),H!==null&&H.updateLights(E.state.lightsArray),C.sortObjects===!0&&M.sort(we,Ke),Jn=oe.enabled===!1||oe.isPresenting===!1||oe.hasDepthSensing()===!1,Jn&&I.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),yt===!0&&ee.beginShadows();const $=E.state.shadowsArray;if(he.render($,A,B),yt===!0&&ee.endShadows(),(j&&U.hasRenderPass())===!1){const Ae=M.opaque,pe=M.transmissive;if(E.setupLights(),B.isArrayCamera){const Ee=B.cameras;if(pe.length>0)for(let Ne=0,Ge=Ee.length;Ne<Ge;Ne++){const Ze=Ee[Ne];Am(Ae,pe,A,Ze)}Jn&&I.render(A);for(let Ne=0,Ge=Ee.length;Ne<Ge;Ne++){const Ze=Ee[Ne];bm(M,A,Ze,Ze.viewport)}}else pe.length>0&&Am(Ae,pe,A,B),Jn&&I.render(A),bm(M,A,B)}k!==null&&L===0&&(ze.updateMultisampleRenderTarget(k),ze.updateRenderTargetMipmap(k)),j&&U.end(C),A.isScene===!0&&A.onAfterRender(C,A,B),de.resetDefaultState(),F=-1,G=null,T.pop(),T.length>0?(E=T[T.length-1],ze.setTextureUnits(E.state.textureUnits),yt===!0&&ee.setGlobalState(C.clippingPlanes,E.state.camera)):E=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,H!==null&&H.renderEnd()};function ju(A,B,q,j){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)E.pushLight(A),A.castShadow&&E.pushShadow(A);else if(A.isSprite){const Ae=B.isArrayCamera?Pt:Oe;if(!A.frustumCulled||A.intersectsFrustum(Ae)){j&&Kt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(mt);const pe=re.update(A),Ee=A.material;Ee.visible&&M.push(A,pe,Ee,q,Kt.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){const Ae=B.isArrayCamera?Pt:Oe;if(!A.frustumCulled||A.intersectsFrustum(Ae)){const pe=re.update(A),Ee=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Kt.copy(A.boundingSphere.center)):(pe.boundingSphere===null&&pe.computeBoundingSphere(),Kt.copy(pe.boundingSphere.center)),Kt.applyMatrix4(A.matrixWorld).applyMatrix4(mt)),Array.isArray(Ee)){const Ne=pe.groups;for(let Ge=0,Ze=Ne.length;Ge<Ze;Ge++){const Ce=Ne[Ge],Je=Ee[Ce.materialIndex];Je&&Je.visible&&M.push(A,pe,Je,q,Kt.z,Ce,B)}}else Ee.visible&&M.push(A,pe,Ee,q,Kt.z,null,B)}}}const ve=A.children;for(let Ae=0,pe=ve.length;Ae<pe;Ae++)ju(ve[Ae],B,q,j)}function bm(A,B,q,j){const{opaque:$,transmissive:ve,transparent:Ae}=A;E.setupLightsView(q),yt===!0&&ee.setGlobalState(C.clippingPlanes,q),j&&xe.viewport(Z.copy(j)),$.length>0&&dl($,B,q),ve.length>0&&dl(ve,B,q),Ae.length>0&&dl(Ae,B,q),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function Am(A,B,q,j){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[j.id]===void 0){const Ce=St.has("EXT_color_buffer_half_float")||St.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[j.id]=new Xi(1,1,{generateMipmaps:!0,type:Ce?Yi:Vn,minFilter:Bs,samples:Math.max(4,Mt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Qe.workingColorSpace})}const ve=E.state.transmissionRenderTarget[j.id],Ae=j.viewport||Z;ve.setSize(Ae.z*C.transmissionResolutionScale,Ae.w*C.transmissionResolutionScale);const pe=C.getRenderTarget(),Ee=C.getActiveCubeFace(),Ne=C.getActiveMipmapLevel();C.setRenderTarget(ve),C.getClearColor(K),ce=C.getClearAlpha(),ce<1&&C.setClearColor(16777215,.5),C.clear(),Jn&&I.render(q);const Ge=C.toneMapping;C.toneMapping=fs;const Ze=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),E.setupLightsView(j),yt===!0&&ee.setGlobalState(C.clippingPlanes,j),dl(A,q,j),ze.updateMultisampleRenderTarget(ve),ze.updateRenderTargetMipmap(ve),St.has("WEBGL_multisampled_render_to_texture")===!1){let Ce=!1;for(let Je=0,kt=B.length;Je<kt;Je++){const gt=B[Je],{object:pt,geometry:hn,material:Pe,group:yn}=gt;if(Pe.side===Bi&&pt.layers.test(j.layers)){const st=Pe.side;Pe.side=Rn,Pe.needsUpdate=!0,Rm(pt,q,j,hn,Pe,yn),Pe.side=st,Pe.needsUpdate=!0,Ce=!0}}Ce===!0&&(ze.updateMultisampleRenderTarget(ve),ze.updateRenderTargetMipmap(ve))}C.setRenderTarget(pe,Ee,Ne),C.setClearColor(K,ce),Ze!==void 0&&(j.viewport=Ze),C.toneMapping=Ge}function dl(A,B,q){const j=B.isScene===!0?B.overrideMaterial:null;for(let $=0,ve=A.length;$<ve;$++){const Ae=A[$],{object:pe,geometry:Ee,group:Ne}=Ae;let Ge=Ae.material;Ge.allowOverride===!0&&j!==null&&(Ge=j),pe.layers.test(q.layers)&&Rm(pe,B,q,Ee,Ge,Ne)}}function Rm(A,B,q,j,$,ve){H!==null&&$.isNodeMaterial&&H.setObject(A,$),A.onBeforeRender(C,B,q,j,$,ve),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(C,B,q,j,A,ve),$.transparent===!0&&$.side===Bi&&$.forceSinglePass===!1?($.side=Rn,$.needsUpdate=!0,C.renderBufferDirect(q,B,j,$,A,ve),$.side=br,$.needsUpdate=!0,C.renderBufferDirect(q,B,j,$,A,ve),$.side=Bi):C.renderBufferDirect(q,B,j,$,A,ve),A.onAfterRender(C,B,q,j,$,ve)}function Cm(A){let B=0;for(const q of A)q.texture!==null&&B++;return B}function Ga(A,B,q){B.isScene!==!0&&(B=Zn);const j=Fe.get(A),$=E.state.lights,ve=E.state.shadowsArray,Ae=$.state.version,pe=ne.getParameters(A,$.state,ve,B,q,E.state.lightProbeGridArray),Ee=ne.getProgramCacheKey(pe);let Ne=j.programs;j.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,j.fog=B.fog;const Ge=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;j.envMap=R.get(A.envMap||j.environment,Ge),j.envMapRotation=j.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Ne===void 0&&(A.addEventListener("dispose",lt),Ne=new Map,j.programs=Ne,j.programVariants=new Map);let Ze=Ne.get(Ee);if(Ze!==void 0){if(j.currentProgram===Ze&&j.lightsStateVersion===Ae)return Nm(A,pe),Ze}else pe.uniforms=ne.getUniforms(A),H!==null&&A.isNodeMaterial&&H.build(A,q,pe),A.onBeforeCompile(pe,C),Ze=ne.acquireProgram(pe,Ee),Ne.set(Ee,Ze),j.uniforms=pe.uniforms;const Ce=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ce.clippingPlanes=ee.uniform),Nm(A,pe),j.needsLights=oS(A),j.lightsStateVersion=Ae,j.needsLights&&(Ce.ambientLightColor.value=$.state.ambient,Ce.lightProbe.value=$.state.probe,Ce.sunLights.value=$.state.sun,Ce.sunLightShadows.value=$.state.sunShadow,Ce.directionalLights.value=$.state.directional,Ce.directionalLightShadows.value=$.state.directionalShadow,Ce.spotLights.value=$.state.spot,Ce.spotLightShadows.value=$.state.spotShadow,Ce.rectAreaLights.value=$.state.rectArea,Ce.ltc_1.value=$.state.rectAreaLTC1,Ce.ltc_2.value=$.state.rectAreaLTC2,Ce.pointLights.value=$.state.point,Ce.pointLightShadows.value=$.state.pointShadow,Ce.hemisphereLights.value=$.state.hemi,Ce.sunShadowMatrix.value=$.state.sunShadowMatrix,Ce.sunShadowCascade.value=$.state.sunShadowCascade,Ce.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ce.spotLightMatrix.value=$.state.spotLightMatrix,Ce.spotLightMap.value=$.state.spotLightMap,Ce.pointShadowMatrix.value=$.state.pointShadowMatrix),j.numLightProbeGrids=Cm(E.state.lightProbeGridArray),j.currentProgram=Ze,j.uniformsList=null,Ze}function sS(A,B,q,j,$){const ve=Fe.get(A),Ae=ve.currentProgram.id+","+j+","+$;let pe=ve.programVariants.get(Ae);return pe===void 0?(pe=Ga(A,B,q),ve.programVariants.set(Ae,pe)):(ve.currentProgram=pe,ve.uniformsList=null,ve.outputColorSpace=j,ve.toneMapping=$),pe}function Pm(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=Uc.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function Nm(A,B){const q=Fe.get(A);q.outputColorSpace=B.outputColorSpace,q.batching=B.batching,q.batchingColor=B.batchingColor,q.instancing=B.instancing,q.instancingColor=B.instancingColor,q.instancingMorph=B.instancingMorph,q.skinning=B.skinning,q.morphTargets=B.morphTargets,q.morphNormals=B.morphNormals,q.morphColors=B.morphColors,q.morphTargetsCount=B.morphTargetsCount,q.numClippingPlanes=B.numClippingPlanes,q.numIntersection=B.numClipIntersection,q.vertexAlphas=B.vertexAlphas,q.vertexTangents=B.vertexTangents,q.toneMapping=B.toneMapping}function rS(A,B,q,j,$){B.isScene!==!0&&(B=Zn),ze.resetTextureUnits();const ve=B.fog,Ae=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?B.environment:null,pe=k===null?C.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Qe.workingColorSpace,Ee=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Ne=R.get(j.envMap||Ae,Ee),Ge=j.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Ze=!!q.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ce=!!q.morphAttributes.position,Je=!!q.morphAttributes.normal,kt=!!q.morphAttributes.color;let gt=fs;j.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(gt=C.toneMapping);const pt=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,hn=pt!==void 0?pt.length:0,Pe=Fe.get(j),yn=E.state.lights;if(yt===!0&&(sn===!0||A!==G)){const wt=A===G&&j.id===F;ee.setState(j,A,wt)}let st=!1,sr=!1;j.version===Pe.__version?Pe.needsLights&&Pe.lightsStateVersion!==yn.state.version||$.isBatchedMesh&&Pe.batching===!1||!$.isBatchedMesh&&Pe.batching===!0||$.isBatchedMesh&&Pe.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Pe.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Pe.instancing===!1||!$.isInstancedMesh&&Pe.instancing===!0||$.isSkinnedMesh&&Pe.skinning===!1||!$.isSkinnedMesh&&Pe.skinning===!0||$.isInstancedMesh&&Pe.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Pe.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Pe.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Pe.instancingMorph===!1&&$.morphTexture!==null||Pe.envMap!==Ne||j.fog===!0&&Pe.fog!==ve||Pe.numClippingPlanes!==void 0&&(Pe.numClippingPlanes!==ee.numPlanes||Pe.numIntersection!==ee.numIntersection)||Pe.vertexAlphas!==Ge||Pe.vertexTangents!==Ze||Pe.morphTargets!==Ce||Pe.morphNormals!==Je||Pe.morphColors!==kt||Pe.morphTargetsCount!==hn||Pe.numLightProbeGrids!==Cm(E.state.lightProbeGridArray)?st=!0:(Pe.outputColorSpace!==pe||Pe.toneMapping!==gt)&&(sr=!0):(st=!0,Pe.__version=j.version);let fn=Pe.currentProgram;(st===!0||sr===!0)&&(fn=sr===!0?sS(j,B,$,pe,gt):Ga(j,B,$),H&&j.isNodeMaterial&&H.onUpdateProgram(j,fn,Pe));let hl=!1,Es=!1,rr=!1;const tt=fn.getUniforms(),rn=Pe.uniforms;if(xe.useProgram(fn.program)&&(hl=!0,Es=!0,rr=!0),j.id!==F&&(F=j.id,Es=!0),hl||G!==A){xe.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),tt.setValue(V,"projectionMatrix",A.projectionMatrix),tt.setValue(V,"viewMatrix",A.matrixWorldInverse);const Jt=tt.map.cameraPosition;Jt!==void 0&&Jt.setValue(V,bi.setFromMatrixPosition(A.matrixWorld)),Mt.logarithmicDepthBuffer&&tt.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&tt.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),G!==A&&(G=A,Es=!0,rr=!0)}if(Pe.needsLights&&(yn.state.sunShadowMap.length>0&&tt.setValue(V,"sunShadowMap",yn.state.sunShadowMap,ze),yn.state.directionalShadowMap.length>0&&tt.setValue(V,"directionalShadowMap",yn.state.directionalShadowMap,ze),yn.state.spotShadowMap.length>0&&tt.setValue(V,"spotShadowMap",yn.state.spotShadowMap,ze),yn.state.pointShadowMap.length>0&&tt.setValue(V,"pointShadowMap",yn.state.pointShadowMap,ze)),$.isSkinnedMesh){tt.setOptional(V,$,"bindMatrix"),tt.setOptional(V,$,"bindMatrixInverse");const wt=$.skeleton;wt&&(wt.boneTexture===null&&wt.computeBoneTexture(),tt.setValue(V,"boneTexture",wt.boneTexture,ze))}$.isBatchedMesh&&(tt.setOptional(V,$,"batchingTexture"),tt.setValue(V,"batchingTexture",$._matricesTexture,ze),tt.setOptional(V,$,"batchingIdTexture"),tt.setValue(V,"batchingIdTexture",$._indirectTexture,ze),tt.setOptional(V,$,"batchingColorTexture"),$._colorsTexture!==null&&tt.setValue(V,"batchingColorTexture",$._colorsTexture,ze));const ui=q.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&te.update($,q,fn),(Es||Pe.receiveShadow!==$.receiveShadow)&&(Pe.receiveShadow=$.receiveShadow,tt.setValue(V,"receiveShadow",$.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&B.environment!==null&&(rn.envMapIntensity.value=B.environmentIntensity),rn.dfgLUT!==void 0&&(rn.dfgLUT.value=EC()),Es){if(tt.setValue(V,"toneMappingExposure",C.toneMappingExposure),Pe.needsLights&&aS(rn,rr),ve&&j.fog===!0&&ue.refreshFogUniforms(rn,ve),ue.refreshMaterialUniforms(rn,j,ie,Le,E.state.transmissionRenderTarget[A.id]),Pe.needsLights&&Pe.numLightProbeGrids>0){const wt=w;let Jt=0;for(const Ki of E.state.lightProbeGridArray)Ki.texture!==null&&(wt.textures[Jt]=Ki.texture,wt.min[Jt]=Ki.boundingBox.min,wt.max[Jt]=Ki.boundingBox.max,wt.resolution[Jt]=Ki.resolution,Jt++);for(const Ki in wt)wt[Ki].length=Jt;rn.probesSH.value=wt.textures,rn.probesMin.value=wt.min,rn.probesMax.value=wt.max,rn.probesResolution.value=wt.resolution}Uc.upload(V,Pm(Pe),rn,ze)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Uc.upload(V,Pm(Pe),rn,ze),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&tt.setValue(V,"center",$.center),tt.setValue(V,"modelViewMatrix",$.modelViewMatrix),tt.setValue(V,"normalMatrix",$.normalMatrix),tt.setValue(V,"modelMatrix",$.matrixWorld),j.uniformsGroups!==void 0){const wt=j.uniformsGroups;for(let Jt=0,Ki=wt.length;Jt<Ki;Jt++){const Dm=wt[Jt];De.update(Dm,fn),De.bind(Dm,fn)}}return fn}function aS(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function oS(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(A,B,q){const j=Fe.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Fe.get(A.texture).__webglTexture=B,Fe.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:q,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){const q=Fe.get(A);q.__webglFramebuffer=B,q.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,q=0){k=A,Y=B,L=q;let j=null,$=!1,ve=!1;if(A){const pe=Fe.get(A);if(pe.__useDefaultFramebuffer!==void 0){xe.bindFramebuffer(V.FRAMEBUFFER,pe.__webglFramebuffer),Z.copy(A.viewport),se.copy(A.scissor),Re=A.scissorTest,xe.viewport(Z),xe.scissor(se),xe.setScissorTest(Re),F=-1;return}else if(pe.__webglFramebuffer===void 0)ze.setupRenderTarget(A);else if(pe.__hasExternalTextures)ze.rebindTextures(A,Fe.get(A.texture).__webglTexture,Fe.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const Ge=A.depthTexture;if(pe.__boundDepthTexture!==Ge){if(Ge!==null&&Fe.has(Ge)&&(A.width!==Ge.image.width||A.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ze.setupDepthRenderbuffer(A)}}const Ee=A.texture;(Ee.isData3DTexture||Ee.isDataArrayTexture||Ee.isCompressedArrayTexture)&&(ve=!0);const Ne=Fe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ne[B])?j=Ne[B][q]:j=Ne[B],$=!0):A.samples>0&&ze.useMultisampledRTT(A)===!1?j=Fe.get(A).__webglMultisampledFramebuffer:Array.isArray(Ne)?j=Ne[q]:j=Ne,Z.copy(A.viewport),se.copy(A.scissor),Re=A.scissorTest}else Z.copy(Te).multiplyScalar(ie).floor(),se.copy(Ve).multiplyScalar(ie).floor(),Re=je;if(q!==0&&(j=z),xe.bindFramebuffer(V.FRAMEBUFFER,j)&&xe.drawBuffers(A,j),xe.viewport(Z),xe.scissor(se),xe.setScissorTest(Re),$){const pe=Fe.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+B,pe.__webglTexture,q)}else if(ve){const pe=B;for(let Ee=0;Ee<A.textures.length;Ee++){const Ne=Fe.get(A.textures[Ee]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Ee,Ne.__webglTexture,q,pe)}}else if(A!==null&&q!==0){const pe=Fe.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,pe.__webglTexture,q)}F=-1};function Lm(A){const B=Fe.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=Mt.textureFormatReadable(A.format),B.__typeReadable=Mt.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,q,j,$,ve,Ae,pe=0){if(!(A&&A.isWebGLRenderTarget)){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ee=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ee=Ee[Ae],Array.isArray(Ee)&&(Ee=Ee[0])),Ee){xe.bindFramebuffer(V.FRAMEBUFFER,Ee);try{const Ne=A.textures[pe],Ge=Ne.format,Ze=Ne.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+pe);const Ce=Lm(Ne);if(Ce.__formatReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){nt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-j&&q>=0&&q<=A.height-$&&V.readPixels(B,q,j,$,le.convert(Ge),le.convert(Ze),ve)}finally{const Ne=k!==null?Fe.get(k).__webglFramebuffer:null;xe.bindFramebuffer(V.FRAMEBUFFER,Ne)}}},this.readRenderTargetPixelsAsync=async function(A,B,q,j,$,ve,Ae,pe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ee=Fe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ee=Ee[Ae],Array.isArray(Ee)&&(Ee=Ee[0])),Ee)if(B>=0&&B<=A.width-j&&q>=0&&q<=A.height-$){xe.bindFramebuffer(V.FRAMEBUFFER,Ee);const Ne=A.textures[pe],Ge=Ne.format,Ze=Ne.type;A.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+pe);const Ce=Lm(Ne);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,Je),V.bufferData(V.PIXEL_PACK_BUFFER,ve.byteLength,V.STREAM_READ),V.readPixels(B,q,j,$,le.convert(Ge),le.convert(Ze),0),V.bindBuffer(V.PIXEL_PACK_BUFFER,null);const kt=k!==null?Fe.get(k).__webglFramebuffer:null;xe.bindFramebuffer(V.FRAMEBUFFER,kt);const gt=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await Ow(V,gt,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,Je),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,ve),V.bindBuffer(V.PIXEL_PACK_BUFFER,null),V.deleteBuffer(Je),V.deleteSync(gt),ve}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,q=0){const j=Math.pow(2,-q),$=Math.floor(A.image.width*j),ve=Math.floor(A.image.height*j),Ae=B!==null?B.x:0,pe=B!==null?B.y:0;ze.setTexture2D(A,0),V.copyTexSubImage2D(V.TEXTURE_2D,q,0,0,Ae,pe,$,ve),xe.unbindTexture()},this.copyTextureToTexture=function(A,B,q=null,j=null,$=0,ve=0){let Ae,pe,Ee,Ne,Ge,Ze,Ce,Je,kt;const gt=A.isCompressedTexture?A.mipmaps[ve]:A.image;if(q!==null)Ae=q.max.x-q.min.x,pe=q.max.y-q.min.y,Ee=q.isBox3?q.max.z-q.min.z:1,Ne=q.min.x,Ge=q.min.y,Ze=q.isBox3?q.min.z:0;else{const tt=Math.pow(2,-$);Ae=Math.floor(gt.width*tt),pe=Math.floor(gt.height*tt),A.isDataArrayTexture?Ee=gt.depth:A.isData3DTexture?Ee=Math.floor(gt.depth*tt):Ee=1,Ne=0,Ge=0,Ze=0}j!==null?(Ce=j.x,Je=j.y,kt=j.z):(Ce=0,Je=0,kt=0);const pt=le.convert(B.format),hn=le.convert(B.type);let Pe;B.isData3DTexture?(ze.setTexture3D(B,0),Pe=V.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(ze.setTexture2DArray(B,0),Pe=V.TEXTURE_2D_ARRAY):(ze.setTexture2D(B,0),Pe=V.TEXTURE_2D),xe.activeTexture(V.TEXTURE0),xe.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,B.flipY),xe.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),xe.pixelStorei(V.UNPACK_ALIGNMENT,B.unpackAlignment);const yn=xe.getParameter(V.UNPACK_ROW_LENGTH),st=xe.getParameter(V.UNPACK_IMAGE_HEIGHT),sr=xe.getParameter(V.UNPACK_SKIP_PIXELS),fn=xe.getParameter(V.UNPACK_SKIP_ROWS),hl=xe.getParameter(V.UNPACK_SKIP_IMAGES);xe.pixelStorei(V.UNPACK_ROW_LENGTH,gt.width),xe.pixelStorei(V.UNPACK_IMAGE_HEIGHT,gt.height),xe.pixelStorei(V.UNPACK_SKIP_PIXELS,Ne),xe.pixelStorei(V.UNPACK_SKIP_ROWS,Ge),xe.pixelStorei(V.UNPACK_SKIP_IMAGES,Ze);const Es=A.isDataArrayTexture||A.isData3DTexture,rr=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){const tt=Fe.get(A),rn=Fe.get(B),ui=Fe.get(tt.__renderTarget),wt=Fe.get(rn.__renderTarget);xe.bindFramebuffer(V.READ_FRAMEBUFFER,ui.__webglFramebuffer),xe.bindFramebuffer(V.DRAW_FRAMEBUFFER,wt.__webglFramebuffer);for(let Jt=0;Jt<Ee;Jt++)Es&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Fe.get(A).__webglTexture,$,Ze+Jt),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Fe.get(B).__webglTexture,ve,kt+Jt)),V.blitFramebuffer(Ne,Ge,Ne+Ae,Ge+pe,Ce,Je,Ce+Ae,Je+pe,V.DEPTH_BUFFER_BIT,V.NEAREST);xe.bindFramebuffer(V.READ_FRAMEBUFFER,null),xe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if($!==0||A.isRenderTargetTexture||Fe.has(A)){const tt=Fe.get(A),rn=Fe.get(B);xe.bindFramebuffer(V.READ_FRAMEBUFFER,P),xe.bindFramebuffer(V.DRAW_FRAMEBUFFER,W);for(let ui=0;ui<Ee;ui++)Es?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,tt.__webglTexture,$,Ze+ui):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,tt.__webglTexture,$),rr?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,rn.__webglTexture,ve,kt+ui):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,rn.__webglTexture,ve),$!==0?V.blitFramebuffer(Ne,Ge,Ne+Ae,Ge+pe,Ce,Je,Ce+Ae,Je+pe,V.COLOR_BUFFER_BIT,V.NEAREST):rr?V.copyTexSubImage3D(Pe,ve,Ce,Je,kt+ui,Ne,Ge,Ae,pe):V.copyTexSubImage2D(Pe,ve,Ce,Je,Ne,Ge,Ae,pe);xe.bindFramebuffer(V.READ_FRAMEBUFFER,null),xe.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else rr?A.isDataTexture||A.isData3DTexture?V.texSubImage3D(Pe,ve,Ce,Je,kt,Ae,pe,Ee,pt,hn,gt.data):B.isCompressedArrayTexture?V.compressedTexSubImage3D(Pe,ve,Ce,Je,kt,Ae,pe,Ee,pt,gt.data):V.texSubImage3D(Pe,ve,Ce,Je,kt,Ae,pe,Ee,pt,hn,gt):A.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,ve,Ce,Je,Ae,pe,pt,hn,gt.data):A.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,ve,Ce,Je,gt.width,gt.height,pt,gt.data):V.texSubImage2D(V.TEXTURE_2D,ve,Ce,Je,Ae,pe,pt,hn,gt);xe.pixelStorei(V.UNPACK_ROW_LENGTH,yn),xe.pixelStorei(V.UNPACK_IMAGE_HEIGHT,st),xe.pixelStorei(V.UNPACK_SKIP_PIXELS,sr),xe.pixelStorei(V.UNPACK_SKIP_ROWS,fn),xe.pixelStorei(V.UNPACK_SKIP_IMAGES,hl),ve===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&V.generateMipmap(Pe),xe.unbindTexture()},this.initRenderTarget=function(A){Fe.get(A).__webglFramebuffer===void 0&&ze.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?ze.setTextureCube(A,0):A.isData3DTexture?ze.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ze.setTexture2DArray(A,0):ze.setTexture2D(A,0),xe.unbindTexture()},this.resetState=function(){Y=0,L=0,k=null,xe.reset(),de.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=Qe._getDrawingBufferColorSpace(e),n.unpackColorSpace=Qe._getUnpackColorSpace()}}const ov={type:"change"},gm={type:"start"},jy={type:"end"},uc=new ol,lv=new rs,TC=Math.cos(70*Hw.DEG2RAD),Gt=new N,Ln=2*Math.PI,rt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Qd=1e-6;class Xy extends P1{constructor(e,n=null){super(e,n),this.state=rt.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:xa.ROTATE,MIDDLE:xa.DOLLY,RIGHT:xa.PAN},this.touches={ONE:da.ROTATE,TWO:da.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new qi,this._lastTargetPosition=new N,this._quat=new qi().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new F0,this._sphericalDelta=new F0,this._scale=1,this._panOffset=new N,this._rotateStart=new Ie,this._rotateEnd=new Ie,this._rotateDelta=new Ie,this._panStart=new Ie,this._panEnd=new Ie,this._panDelta=new Ie,this._dollyStart=new Ie,this._dollyEnd=new Ie,this._dollyDelta=new Ie,this._dollyDirection=new N,this._mouse=new Ie,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=AC.bind(this),this._onPointerDown=bC.bind(this),this._onPointerUp=RC.bind(this),this._onContextMenu=UC.bind(this),this._onMouseWheel=NC.bind(this),this._onKeyDown=LC.bind(this),this._onTouchStart=DC.bind(this),this._onTouchMove=IC.bind(this),this._onMouseDown=CC.bind(this),this._onMouseMove=PC.bind(this),this._interceptControlDown=FC.bind(this),this._interceptControlUp=OC.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=rt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ov),this.update(),this.state=rt.NONE}pan(e,n){this._pan(e,n),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const n=this.object.position;Gt.copy(n).sub(this.target),Gt.applyQuaternion(this._quat),this._spherical.setFromVector3(Gt),this.autoRotate&&this.state===rt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Ln:i>Math.PI&&(i-=Ln),s<-Math.PI?s+=Ln:s>Math.PI&&(s-=Ln),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(Gt.setFromSpherical(this._spherical),Gt.applyQuaternion(this._quatInverse),n.copy(this.target).add(Gt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Gt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){const o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;const c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=Gt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(uc.origin.copy(this.object.position),uc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(uc.direction))<TC?this.object.lookAt(this.target):(lv.setFromNormalAndCoplanarPoint(this.object.up,this.target),uc.intersectPlane(lv,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Qd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Qd||this._lastTargetPosition.distanceToSquared(this.target)>Qd?(this.dispatchEvent(ov),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Ln/60*this.autoRotateSpeed*e:Ln/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){Gt.setFromMatrixColumn(n,0),Gt.multiplyScalar(-e),this._panOffset.add(Gt)}_panUp(e,n){this.screenSpacePanning===!0?Gt.setFromMatrixColumn(n,1):(Gt.setFromMatrixColumn(n,0),Gt.crossVectors(this.object.up,Gt)),Gt.multiplyScalar(e),this._panOffset.add(Gt)}_pan(e,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const s=this.object.position;Gt.copy(s).sub(this.target);let r=Gt.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*r/i.clientHeight,this.object.matrix),this._panUp(2*n*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),s=e-i.left,r=n-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/n.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Ln*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._panStart.set(i,s)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,s=e.pageY-n.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),s=.5*(e.pageX+i.x),r=.5*(e.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Ln*this._rotateDelta.x/n.clientHeight),this._rotateUp(Ln*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),s=.5*(e.pageY+n.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,s=e.pageY-n.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+n.x)*.5,o=(e.pageY+n.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new Ie,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function bC(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function AC(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function RC(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(jy),this.state=rt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function CC(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case xa.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=rt.DOLLY;break;case xa.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=rt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=rt.ROTATE}break;case xa.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=rt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=rt.PAN}break;default:this.state=rt.NONE}this.state!==rt.NONE&&this.dispatchEvent(gm)}function PC(t){switch(this.state){case rt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case rt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case rt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function NC(t){this.enabled===!1||this.enableZoom===!1||this.state!==rt.NONE||(t.preventDefault(),this.dispatchEvent(gm),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(jy))}function LC(t){this.enabled!==!1&&this._handleKeyDown(t)}function DC(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case da.ROTATE:if(this.enableRotate===!1){this.state=rt.NONE;break}this._handleTouchStartRotate(t),this.state=rt.TOUCH_ROTATE;break;case da.PAN:if(this.enablePan===!1){this.state=rt.NONE;break}this._handleTouchStartPan(t),this.state=rt.TOUCH_PAN;break;default:this.state=rt.NONE}break;case 2:switch(this.touches.TWO){case da.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=rt.TOUCH_DOLLY_PAN;break;case da.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=rt.TOUCH_DOLLY_ROTATE;break;default:this.state=rt.NONE}break;default:this.state=rt.NONE}this.state!==rt.NONE&&this.dispatchEvent(gm)}function IC(t){switch(this._trackPointer(t),this.state){case rt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case rt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case rt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case rt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=rt.NONE}}function UC(t){this.enabled!==!1&&t.preventDefault()}function FC(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function OC(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const kC=7292115e-11;let dc=null,cv=-1;function BC(){const t=D.state;if(!t)return 0;if(!D.settings.smooth||t.paused)return t.t;const e=t.lagging?t.warp_achieved:t.warp,n=Math.min(.25,Math.max(0,(performance.now()-D.recvAt)/1e3));return t.t+n*e}function Vu(){const t=performance.now();if(dc&&t-cv<4)return dc;cv=t;const e=D.state,n=bt("orbit.r_eci"),i=bt("orbit.v_eci"),s=bt("att.q_bi"),r=bt("att.w_b"),a=bt("env.sun_eci"),o={t:(e==null?void 0:e.t)??0,r:new N,v:new N,q:new qi,gmst:me("env.gmst")||0,sunEci:new N(1,0,0),sunB:new N(1,0,0),nadirB:new N(0,0,1),velB:new N(1,0,0),ok:!1};if(!e||!n||!i||!s||!a||!s.every(isFinite)||!n.every(isFinite))return dc=o,o;const l=BC();o.t=l;const c=l-me("orbit.t_state"),h=new N(n[0],n[1],n[2]),d=new N(i[0],i[1],i[2]);if(isFinite(c)&&Math.abs(c)<30){const y=h.clone().multiplyScalar(-3986004418e5/h.lengthSq()/h.length());o.r.copy(h).addScaledVector(d,c).addScaledVector(y,.5*c*c),o.v.copy(d).addScaledVector(y,c)}else o.r.copy(h),o.v.copy(d);o.q.set(s[1],s[2],s[3],s[0]);const u=l-e.t;if(r&&r.every(isFinite)&&u>0){const y=new N(r[0],r[1],r[2]),g=y.length()*u;g>1e-9&&o.q.multiply(new qi().setFromAxisAngle(y.normalize(),g))}o.q.normalize();const f=e.t-(e.met%1+1)%1;o.gmst=(me("env.gmst")||0)+kC*(l-f);const v=o.q.clone().invert();return o.sunEci.set(a[0],a[1],a[2]).normalize(),o.sunB.copy(o.sunEci).applyQuaternion(v),o.nadirB.copy(o.r).negate().normalize().applyQuaternion(v),o.velB.copy(o.v).normalize().applyQuaternion(v),o.ok=!0,dc=o,o}function $y(t){var v;const e=(v=D.slow)==null?void 0:v.gs;if(!e||!t.ok)return null;const n=6378137,i=1/298.257223563,s=i*(2-i),r=Math.sin(e.lat),a=Math.cos(e.lat),o=n/Math.sqrt(1-s*r*r),l=(o+e.alt)*a*Math.cos(e.lon),c=(o+e.alt)*a*Math.sin(e.lon),h=(o*(1-s)+e.alt)*r,d=Math.cos(t.gmst),u=Math.sin(t.gmst);return new N(d*l-u*c,u*l+d*c,h).sub(t.r).applyQuaternion(t.q.clone().invert())}const eh=10;class vm{constructor(e=5){this.group=new tn,this.a=new N,this.b=new N,this.phase=0;const n=new ft().setFromPoints([new N,new N(1,0,0)]);this.line=new ys(n,new $n({color:8116367,transparent:!0,opacity:.9,depthTest:!1})),this.line.renderOrder=8;const i=()=>{const s=new ft;return s.setAttribute("position",new Cn(new Float32Array(eh*3),3)),s};this.dl=new yr(i(),new ds({color:8255999,size:e,sizeAttenuation:!1,depthTest:!1,transparent:!0})),this.ul=new yr(i(),new ds({color:16757575,size:e,sizeAttenuation:!1,depthTest:!1,transparent:!0})),this.dl.renderOrder=this.ul.renderOrder=9,this.group.add(this.line,this.dl,this.ul),this.group.visible=!1}update(e,n,i){var v;const s=me("gs.in_view")>.5;if(this.group.visible=s,!s)return;this.a.copy(e),this.b.copy(n);const r=this.line.geometry.getAttribute("position");r.setXYZ(0,e.x,e.y,e.z),r.setXYZ(1,n.x,n.y,n.z),r.needsUpdate=!0,this.line.geometry.computeBoundingSphere();const a=me("comms.margin"),o=((v=D.params.get("limits.margin_min"))==null?void 0:v.value)??0,l=me("comms.link_up")>.5,c=!l||a<o?16739179:a<o+3?16757575:8116367;this.line.material.color.setHex(c);const h=D.settings.linkFx,d=h&&l&&me("comms.tx_frac")>.05,u=h&&me("comms.ul_ok")>.5;this.dl.visible=d,this.ul.visible=u,this.phase=(this.phase+i*.5)%1;const f=(y,g,p)=>{const _=y.geometry.getAttribute("position");for(let S=0;S<eh;S++){const w=(S/eh+this.phase)%1;_.setXYZ(S,g.x+(p.x-g.x)*w,g.y+(p.y-g.y)*w,g.z+(p.z-g.z)*w)}_.needsUpdate=!0,y.geometry.computeBoundingSphere()};d&&f(this.dl,this.a,this.b),u&&f(this.ul,this.b,this.a)}}function Yy(){var n;const t=me("comms.margin"),e=((n=D.params.get("limits.margin_min"))==null?void 0:n.value)??0;return me("comms.link_up")<.5||t<e?"#ff6b6b":t<e+3?"#ffb347":"#7bd88f"}const zC="modulepreload",HC=function(t){return"/"+t},uv={},GC=function(e,n,i){let s=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),o=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));s=Promise.allSettled(n.map(l=>{if(l=HC(l),l in uv)return;uv[l]=!0;const c=l.endsWith(".css"),h=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${h}`))return;const d=document.createElement("link");if(d.rel=c?"stylesheet":zC,c||(d.as="script"),d.crossOrigin="",d.href=l,o&&d.setAttribute("nonce",o),document.head.appendChild(d),c)return new Promise((u,f)=>{d.addEventListener("load",u),d.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${l}`)))})}))}function r(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return s.then(a=>{for(const o of a||[])o.status==="rejected"&&r(o.reason);return e().catch(r)})};function VC(t){return t}function WC(t){if(t==null)return VC;var e,n,i=t.scale[0],s=t.scale[1],r=t.translate[0],a=t.translate[1];return function(o,l){l||(e=n=0);var c=2,h=o.length,d=new Array(h);for(d[0]=(e+=o[0])*i+r,d[1]=(n+=o[1])*s+a;c<h;)d[c]=o[c],++c;return d}}function jC(t,e){for(var n,i=t.length,s=i-e;s<--i;)n=t[s],t[s++]=t[i],t[i]=n}function XC(t,e){return typeof e=="string"&&(e=t.objects[e]),e.type==="GeometryCollection"?{type:"FeatureCollection",features:e.geometries.map(function(n){return dv(t,n)})}:dv(t,e)}function dv(t,e){var n=e.id,i=e.bbox,s=e.properties==null?{}:e.properties,r=qy(t,e);return n==null&&i==null?{type:"Feature",properties:s,geometry:r}:i==null?{type:"Feature",id:n,properties:s,geometry:r}:{type:"Feature",id:n,bbox:i,properties:s,geometry:r}}function qy(t,e){var n=WC(t.transform),i=t.arcs;function s(h,d){d.length&&d.pop();for(var u=i[h<0?~h:h],f=0,v=u.length;f<v;++f)d.push(n(u[f],f));h<0&&jC(d,v)}function r(h){return n(h)}function a(h){for(var d=[],u=0,f=h.length;u<f;++u)s(h[u],d);return d.length<2&&d.push(d[0]),d}function o(h){for(var d=a(h);d.length<4;)d.push(d[0]);return d}function l(h){return h.map(o)}function c(h){var d=h.type,u;switch(d){case"GeometryCollection":return{type:d,geometries:h.geometries.map(c)};case"Point":u=r(h.coordinates);break;case"MultiPoint":u=h.coordinates.map(r);break;case"LineString":u=a(h.arcs);break;case"MultiLineString":u=h.arcs.map(a);break;case"Polygon":u=l(h.arcs);break;case"MultiPolygon":u=h.arcs.map(l);break;default:return null}return{type:d,coordinates:u}}return c(e)}function $C(t,e){var n={},i={},s={},r=[],a=-1;e.forEach(function(c,h){var d=t.arcs[c<0?~c:c],u;d.length<3&&!d[1][0]&&!d[1][1]&&(u=e[++a],e[a]=c,e[h]=u)}),e.forEach(function(c){var h=o(c),d=h[0],u=h[1],f,v;if(f=s[d])if(delete s[f.end],f.push(c),f.end=u,v=i[u]){delete i[v.start];var y=v===f?f:f.concat(v);i[y.start=f.start]=s[y.end=v.end]=y}else i[f.start]=s[f.end]=f;else if(f=i[u])if(delete i[f.start],f.unshift(c),f.start=d,v=s[d]){delete s[v.end];var g=v===f?f:v.concat(f);i[g.start=v.start]=s[g.end=f.end]=g}else i[f.start]=s[f.end]=f;else f=[c],i[f.start=d]=s[f.end=u]=f});function o(c){var h=t.arcs[c<0?~c:c],d=h[0],u;return t.transform?(u=[0,0],h.forEach(function(f){u[0]+=f[0],u[1]+=f[1]})):u=h[h.length-1],c<0?[u,d]:[d,u]}function l(c,h){for(var d in c){var u=c[d];delete h[u.start],delete u.start,delete u.end,u.forEach(function(f){n[f<0?~f:f]=1}),r.push(u)}}return l(s,i),l(i,s),e.forEach(function(c){n[c<0?~c:c]||r.push([c])}),r}function hv(t){return qy(t,YC.apply(this,arguments))}function YC(t,e,n){var i,s,r;if(arguments.length>1)i=qC(t,e,n);else for(s=0,i=new Array(r=t.arcs.length);s<r;++s)i[s]=s;return{type:"MultiLineString",arcs:$C(t,i)}}function qC(t,e,n){var i=[],s=[],r;function a(d){var u=d<0?~d:d;(s[u]||(s[u]=[])).push({i:d,g:r})}function o(d){d.forEach(a)}function l(d){d.forEach(o)}function c(d){d.forEach(l)}function h(d){switch(r=d,d.type){case"GeometryCollection":d.geometries.forEach(h);break;case"LineString":o(d.arcs);break;case"MultiLineString":case"Polygon":l(d.arcs);break;case"MultiPolygon":c(d.arcs);break}}return h(e),s.forEach(n==null?function(d){i.push(d[0].i)}:function(d){n(d[0].g,d[d.length-1].g)&&i.push(d[0].i)}),i}const ln=6378.137;async function KC(){const n=document.createElement("canvas");n.width=4096,n.height=2048;const i=n.getContext("2d"),s=i.createLinearGradient(0,0,0,2048);s.addColorStop(0,"#10283a"),s.addColorStop(.5,"#15364d"),s.addColorStop(1,"#10283a"),i.fillStyle=s,i.fillRect(0,0,4096,2048);const r=o=>(o+180)/360*4096,a=o=>(90-o)/180*2048;i.lineWidth=1;for(let o=-180;o<=180;o+=15)i.strokeStyle=o===0?"rgba(120,170,190,0.35)":"rgba(90,140,160,0.13)",i.beginPath(),i.moveTo(r(o),0),i.lineTo(r(o),2048),i.stroke();for(let o=-75;o<=75;o+=15)i.strokeStyle=o===0?"rgba(120,170,190,0.35)":"rgba(90,140,160,0.13)",i.beginPath(),i.moveTo(0,a(o)),i.lineTo(4096,a(o)),i.stroke();try{const o=(await GC(async()=>{const{default:y}=await import("./countries-50m-DSKO3Yzx.js");return{default:y}},[])).default,l=o.objects.countries,c=XC(o,o.objects.land),h=y=>{let g=null;y.forEach(([p,_],S)=>{S===0||g!==null&&Math.abs(p-g)>180?i.moveTo(r(p),a(_)):i.lineTo(r(p),a(_)),g=p})},d=(y,g)=>{const p=[];let _=0,S=y[0][0];for(const[M,E]of y)M-S>180?_-=360:M-S<-180&&(_+=360),S=M,p.push([M+_,E]);const w=p[p.length-1][0]-p[0][0];if(Math.abs(w)>180){const M=p.reduce((E,x)=>E+x[1],0)<0?-90:90;p.push([p[p.length-1][0],M],[p[0][0],M])}p.forEach(([M,E],x)=>x?i.lineTo(r(M+g),a(E)):i.moveTo(r(M+g),a(E))),i.closePath()};i.fillStyle="#3a6458";const u="features"in c?c.features:[c];for(const y of u){const g=y.geometry;if(!g)continue;const p=g.type==="Polygon"?[g.coordinates]:g.type==="MultiPolygon"?g.coordinates:[];for(const _ of p)for(const S of[-360,0,360]){i.beginPath();for(const w of _)d(w,S);i.fill("evenodd")}}window.__mapCanvas=n;const f=hv(o,l,(y,g)=>y!==g);i.strokeStyle="rgba(140,190,180,0.28)",i.lineWidth=1.2,i.beginPath();for(const y of f.coordinates)h(y);i.stroke();const v=hv(o,l,(y,g)=>y===g);i.strokeStyle="rgba(150,215,205,0.55)",i.lineWidth=1.6,i.beginPath();for(const y of v.coordinates)h(y);i.stroke()}catch(o){console.warn("world-atlas not available, plain globe",o)}return n}const th=`
varying vec2 vUv;
varying vec3 vNormalW;
void main() {
  vUv = uv;
  vNormalW = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,ZC=`
uniform sampler2D map;
uniform vec3 sunDir;
varying vec2 vUv;
varying vec3 vNormalW;
void main() {
  vec3 c = texture2D(map, vUv).rgb;
  float d = dot(normalize(vNormalW), normalize(sunDir));
  float day = smoothstep(-0.10, 0.10, d);
  vec3 dayCol = c * (0.9 + 0.9 * max(d, 0.0));
  vec3 nightCol = c * 0.42 + vec3(0.0, 0.012, 0.03);
  vec3 col = mix(nightCol, dayCol, day);
  // thin warm terminator band
  col += vec3(0.30, 0.16, 0.05) * (1.0 - abs(d) / 0.06) * step(abs(d), 0.06) * 0.35;
  gl_FragColor = vec4(col, 1.0);
}`,JC=`
uniform vec3 sunDir;
varying vec3 vNormalW;
varying vec3 vView;
void main() {
  float rim = pow(1.0 - abs(dot(normalize(vNormalW), normalize(vView))), 3.0);
  float lit = smoothstep(-0.35, 0.35, dot(normalize(vNormalW), normalize(sunDir)));
  gl_FragColor = vec4(vec3(0.30, 0.65, 0.90) * rim * (0.12 + 0.88 * lit), rim * (0.15 + 0.6 * lit));
}`,fv=`
varying vec3 vNormalW;
varying vec3 vView;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vNormalW = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
  vView = cameraPosition - wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`,nh={day:"Daylight_topo_10800x5400.jpg",night:"BlackMarble_3600x1800.jpg",clouds:"cloud_combined_2048x1024.jpg"};let mo=4096;function QC(t){mo=Math.max(1024,Math.min(t,8192))}const Fi={state:"idle",missing:[]};let ih=null;function sh(t){return new Promise(e=>{const n=new Image;n.onload=()=>{let i=n;if(n.width>mo||n.height>mo){const r=Math.min(mo/n.width,mo/n.height),a=document.createElement("canvas");a.width=Math.floor(n.width*r),a.height=Math.floor(n.height*r),a.getContext("2d").drawImage(n,0,0,a.width,a.height),i=a}const s=new $t(i);s.colorSpace=It,s.anisotropy=8,s.needsUpdate=!0,e(s)},n.onerror=()=>{Fi.missing.push(t),e(null)},n.src=`/textures/${t}`})}function eP(){return ih||(Fi.state="loading",ih=Promise.all([sh(nh.day),sh(nh.night),sh(nh.clouds)]).then(([t,e,n])=>(Fi.state=t?"ok":"missing",{day:t,night:e,clouds:n}))),ih}const tP=`
uniform sampler2D dayMap;
uniform sampler2D nightMap;
uniform float hasNight;
uniform vec3 sunDir;
varying vec2 vUv;
varying vec3 vNormalW;
void main() {
  float d = dot(normalize(vNormalW), normalize(sunDir));
  float day = smoothstep(-0.10, 0.12, d);
  vec3 dc = texture2D(dayMap, vUv).rgb * (0.08 + 1.05 * max(d, 0.0));
  vec3 nc = hasNight * texture2D(nightMap, vUv).rgb * 1.3 * (1.0 - smoothstep(-0.15, 0.05, d));
  gl_FragColor = vec4(dc * day + nc + dc * 0.05 * (1.0 - day), 1.0);
}`,nP=`
uniform sampler2D cloudMap;
uniform vec3 sunDir;
varying vec2 vUv;
varying vec3 vNormalW;
void main() {
  float c = texture2D(cloudMap, vUv).r;
  float d = dot(normalize(vNormalW), normalize(sunDir));
  float lit = 0.04 + 0.96 * smoothstep(-0.12, 0.25, d);
  gl_FragColor = vec4(vec3(lit), c * 0.92);
}`,iP=`
uniform vec3 sunDir;
varying vec3 vNormalW;
varying vec3 vView;
void main() {
  float f = pow(1.0 - max(dot(normalize(vNormalW), normalize(vView)), 0.0), 2.2);
  float lit = smoothstep(-0.25, 0.4, dot(normalize(vNormalW), normalize(sunDir)));
  gl_FragColor = vec4(vec3(0.35, 0.62, 1.0) * f * lit, f * lit * 0.85);
}`;let rh=null;function sP(){if(rh)return rh;const t=new $t;return t.colorSpace=It,t.anisotropy=8,KC().then(e=>{t.image=e,t.needsUpdate=!0}),rh=t,t}function rP(t,e=3e3,n=1.6){let i=7;const s=()=>(i=i*16807%2147483647)/2147483647,r=new Float32Array(e*3),a=new Float32Array(e*3);for(let l=0;l<e;l++){const c=s()*2-1,h=s()*Math.PI*2,d=Math.sqrt(1-c*c);r.set([t*d*Math.cos(h),t*d*Math.sin(h),t*c],l*3);const u=.25+.75*s()**3;a.set([u*.9,u*.95,u],l*3)}const o=new ft;return o.setAttribute("position",new Cn(r,3)),o.setAttribute("color",new Cn(a,3)),new yr(o,new ds({size:n,sizeAttenuation:!1,vertexColors:!0}))}function Ky(){const t=new tn,e=new tn;t.add(e);const n={value:new N(1,0,0)},i=sP(),s=new gr(ln,160,80);s.rotateX(Math.PI/2);const r=new ri({uniforms:{map:{value:i},sunDir:n},vertexShader:th,fragmentShader:ZC}),a=new dt(s,r);e.add(a);const o=new dt(new gr(ln*1.025,96,48),new ri({uniforms:{sunDir:n},vertexShader:fv,fragmentShader:JC,transparent:!0,blending:Xo,side:Rn,depthWrite:!1}));t.add(o);let l=null,c={realistic:!1,clouds:!0};const h=()=>{const u=c.realistic&&!!l;a.material=u?l.mat:r,l&&(l.clouds.visible=u&&c.clouds&&!!l.clouds.material.uniforms.cloudMap.value,l.haze.visible=u)};return{root:t,ecef:e,setSun:u=>n.value.copy(u).normalize(),setLook:(u,f)=>{c={realistic:u,clouds:f},u&&!l&&eP().then(v=>{if(!v.day||l)return;const y=new ri({uniforms:{dayMap:{value:v.day},nightMap:{value:v.night},hasNight:{value:v.night?1:0},sunDir:n},vertexShader:th,fragmentShader:tP}),g=new gr(ln*1.006,128,64);g.rotateX(Math.PI/2);const p=new dt(g,new ri({uniforms:{cloudMap:{value:v.clouds},sunDir:n},vertexShader:th,fragmentShader:nP,transparent:!0,depthWrite:!1}));e.add(p);const _=new dt(new gr(ln*1.012,96,48),new ri({uniforms:{sunDir:n},vertexShader:fv,fragmentShader:iP,transparent:!0,blending:Xo,depthWrite:!1}));t.add(_),l={mat:y,clouds:p,haze:_},h()}),h()}}}function pv(t,e,n=ln){return new N(n*Math.cos(t)*Math.cos(e),n*Math.cos(t)*Math.sin(e),n*Math.sin(t))}function zi(t,e="#c9d4da",n=13){const i=document.createElement("canvas"),s=i.getContext("2d"),r=`${n*2}px "JetBrains Mono", Consolas, ui-monospace, monospace`;s.font=r;const a=Math.ceil(s.measureText(t).width)+12;i.width=a,i.height=n*2+10,s.font=r,s.fillStyle=e,s.textBaseline="middle",s.fillText(t,6,i.height/2);const o=new za(i);o.colorSpace=It;const l=new Jo(new La({map:o,depthTest:!1,transparent:!0,sizeAttenuation:!1})),c=.032*(n/13);return l.scale.set(c*i.width/i.height,c,1),l.center.set(-.08,.5),l.renderOrder=10,l}function qr(t,e=1,n=!1){const i=new ft;i.setAttribute("position",new Cn(new Float32Array(3*2048),3)),i.setDrawRange(0,0);const s=n?new zu({color:t,dashSize:120,gapSize:90,transparent:!0,opacity:e}):new $n({color:t,transparent:e<1,opacity:e});return new ys(i,s)}function Kr(t,e){const n=t.geometry.getAttribute("position"),i=Math.min(e.length,n.count);for(let s=0;s<i;s++)n.setXYZ(s,e[s].x,e[s].y,e[s].z);n.needsUpdate=!0,t.geometry.setDrawRange(0,i),t.geometry.computeBoundingSphere(),t.material instanceof zu&&t.computeLineDistances()}function aP(){let t=7;const e=()=>(t=t*16807%2147483647)/2147483647,n=3e3,i=new Float32Array(n*3),s=new Float32Array(n*3);for(let a=0;a<n;a++){const o=e()*2-1,l=e()*Math.PI*2,c=9e5,h=Math.sqrt(1-o*o);i.set([c*h*Math.cos(l),c*h*Math.sin(l),c*o],a*3);const d=.25+.75*e()**3;s.set([d*.9,d*.95,d],a*3)}const r=new ft;return r.setAttribute("position",new Cn(i,3)),r.setAttribute("color",new Cn(s,3)),new yr(r,new ds({size:1.6,sizeAttenuation:!1,vertexColors:!0}))}class oP{constructor(e){this.scene=new dm,this.camera=new Gn(40,1,1,3e6),this.follow=!1,this.statusLabel=null,this.statusText="",this.gsCircle=qr(16757575,.75),this.trackPast=qr(5951974,.35),this.trackFuture=qr(5951974,.9),this.orbitPath=qr(943e4,.55),this.sunLine=qr(16765562,.7),this.nadirLine=qr(5951974,.5,!0),this.link=new vm(5),this.slowSeen=null,this.satPos=new N,this.ray=new Dy,this.framed=!1,this.fieldGroup=new tn,this.fieldMission=-1,this.dtWall=0,this.camera.up.set(0,0,1),this.camera.position.set(24e3,-26e3,12e3),this.controls=new Xy(this.camera,e),this.controls.enableDamping=!0,this.controls.minDistance=7e3,this.controls.maxDistance=4e5,this.scene.background=new ke(329482),this.scene.add(aP()),this.earth=Ky(),this.scene.add(this.earth.root),this.sat=new Jo(new La({map:lP("#ffb347"),sizeAttenuation:!1,depthTest:!1})),this.sat.scale.set(.028,.028,1),this.sat.renderOrder=11,this.sat.userData.entity="sc",this.scene.add(this.sat),this.satLabel=zi("SC-1","#ffb347"),this.scene.add(this.satLabel),this.gs=new dt(new ll(70,220,4),new Da({color:16757575})),this.gs.userData.entity="gs",this.earth.ecef.add(this.gs),this.gsLabel=zi("GLIWICE","#ffb347",11),this.earth.ecef.add(this.gsLabel,this.gsCircle,this.trackPast,this.trackFuture),this.orbitPath.userData.entity="orbit",this.scene.add(this.orbitPath,this.sunLine,this.nadirLine,this.link.group),this.sunSprite=new Jo(new La({map:cP(),color:16769696,sizeAttenuation:!1,depthWrite:!1,transparent:!0})),this.sunSprite.scale.set(.09,.09,1),this.scene.add(this.sunSprite);const n=zi("SUN","#ffd27a",11);this.sunSprite.add(n),this.fieldGroup.visible=!1,this.earth.ecef.add(this.fieldGroup)}buildField(e){this.fieldGroup.clear();const n=new N(e[0],e[1],e[2]).normalize(),s=(Math.abs(n.z)<.9?new N(0,0,1):new N(1,0,0)).clone().cross(n).normalize(),r=n.clone().cross(s),a=new $n({color:10354538,transparent:!0,opacity:.35,depthWrite:!1}),o=new zu({color:10354538,dashSize:300,gapSize:200,transparent:!0,opacity:.6});for(const h of[1.3,1.8,2.6,3.8,5.5]){const d=Math.acos(Math.sqrt(1/h));for(let u=0;u<10;u++){const f=u/10*Math.PI*2,v=s.clone().multiplyScalar(Math.cos(f)).add(r.clone().multiplyScalar(Math.sin(f))),y=[];for(let g=0;g<=80;g++){const p=-d+2*d*g/80,_=ln*h*Math.cos(p)**2;y.push(v.clone().multiplyScalar(_*Math.cos(p)).add(n.clone().multiplyScalar(_*Math.sin(p))))}this.fieldGroup.add(new ys(new ft().setFromPoints(y),a))}}const l=new ys(new ft().setFromPoints([n.clone().multiplyScalar(-ln*1.6),n.clone().multiplyScalar(ln*1.6)]),o);l.computeLineDistances(),this.fieldGroup.add(l);const c=zi("GEOMAG N","#9dff6a",10);c.position.copy(n.clone().multiplyScalar(-ln*1.65)),this.fieldGroup.add(c)}setActive(e){this.controls.enabled=e}resize(e,n){this.camera.aspect=e/n,this.camera.updateProjectionMatrix()}setFollow(e){if(this.follow=e,this.controls.minDistance=e?30:7e3,e){const n=this.camera.position.clone().sub(this.controls.target).setLength(3500);this.controls.target.copy(this.satPos),this.camera.position.copy(this.satPos).add(n)}else{const n=this.camera.position.clone().sub(this.controls.target);this.controls.target.set(0,0,0),this.camera.position.copy(n.setLength(Math.max(n.length(),4e4)))}}update(e=0){this.dtWall=e,this.earth.setLook(D.settings.realistic,D.settings.clouds);const n=D.state;if(n){const a=Vu();this.earth.ecef.rotation.z=a.ok?a.gmst:me("env.gmst")||0;const o=bt("env.sun_eci");if(o){const l=new N(o[0],o[1],o[2]);if(this.earth.setSun(l),Kr(this.sunLine,[new N,l.clone().multiplyScalar(ln*2.2)]),this.sunSprite.position.copy(l.clone().multiplyScalar(6e5)),!this.framed){this.framed=!0;const c=new N(0,0,1).cross(l).normalize();this.camera.position.copy(l.clone().multiplyScalar(3e4).add(c.multiplyScalar(-22e3)).add(new N(0,0,14e3)))}}if(a.ok){const l=this.satPos.clone();if(this.satPos.copy(a.r).multiplyScalar(.001),this.sat.position.copy(this.satPos),this.satLabel.position.copy(this.satPos),this.updateStatus(),Kr(this.nadirLine,[this.satPos,this.satPos.clone().setLength(ln)]),this.follow){const h=this.satPos.clone().sub(l);h.length()<2e3?this.camera.position.add(h):this.camera.position.add(this.satPos.clone().sub(this.controls.target)),this.controls.target.copy(this.satPos)}const c=this.gs.getWorldPosition(new N);this.link.update(this.satPos,c,this.dtWall)}}D.slow&&D.slow!==this.slowSeen&&this.updateSlow(),this.fieldGroup.visible=D.fieldLines,D.fieldLines&&n&&n.mission_id!==this.fieldMission&&(this.fieldMission=n.mission_id,fetch("/api/field").then(a=>a.json()).then(a=>this.buildField(a.dipole_ecef)).catch(()=>this.fieldMission=-1)),this.controls.update();const i=this.occluded(this.satPos);this.sat.material.opacity=i?.25:1,this.satLabel.material.opacity=i?.25:1,this.gsLabel.visible=!this.occluded(this.gsLabel.getWorldPosition(new N));const s=this.camera.position.distanceTo(this.controls.target),r=Math.max(.5,Math.min(s*.02,this.camera.position.length()-ln*1.05));Math.abs(r-this.camera.near)>.05*this.camera.near&&(this.camera.near=Math.max(.5,r),this.camera.far=25e5,this.camera.updateProjectionMatrix())}updateStatus(){var i;const e=[me("env.eclipse")>1.5?"☾ SHADOW":me("env.eclipse")>.5?"◐ PENUMBRA":"☀ SUN"];me("comms.tx_frac")>.05&&e.push("⇵ TX"),me("ops.capturing")>.5&&e.push("◉ PHOTO"),me("eps.load_vat.p_batt")>1e-4&&e.push("✦ THRUST");const n=e.join("  ");n!==this.statusText&&(this.statusText=n,this.statusLabel&&(this.scene.remove(this.statusLabel),(i=this.statusLabel.material.map)==null||i.dispose()),this.statusLabel=zi(n,"#c9d4da",10),this.statusLabel.center.set(-.05,1.6),this.scene.add(this.statusLabel)),this.statusLabel.position.copy(this.satPos),this.statusLabel.material.opacity=this.sat.material.opacity}updateSlow(){var c;const e=D.slow;this.slowSeen=e,Kr(this.orbitPath,e.orbit_path.r.map(h=>new N(h[0],h[1],h[2]).multiplyScalar(.001)));const n=((c=D.state)==null?void 0:c.t)??e.t,i=[],s=[];e.ground_track.t.forEach((h,d)=>{const[u,f]=e.ground_track.latlon[d],v=pv(u,f,ln*1.002);h<=n&&i.push(v),h>=n-30&&s.push(v)}),Kr(this.trackPast,i),Kr(this.trackFuture,s);const{lat:r,lon:a}=e.gs,o=pv(r,a,1);this.gs.position.copy(o.clone().multiplyScalar(ln+60)),this.gs.quaternion.setFromUnitVectors(new N(0,1,0),o),this.gsLabel.position.copy(o.clone().multiplyScalar(ln+150));const l=me("gs.footprint");if(isFinite(l)){const h=new N(0,0,1).cross(o).normalize(),d=o.clone().cross(h),u=[];for(let f=0;f<=128;f++){const v=f/128*Math.PI*2;u.push(o.clone().multiplyScalar(Math.cos(l)).add(h.clone().multiplyScalar(Math.sin(l)*Math.cos(v))).add(d.clone().multiplyScalar(Math.sin(l)*Math.sin(v))).multiplyScalar(ln*1.003))}Kr(this.gsCircle,u)}}occluded(e){const n=this.camera.position,i=e.clone().sub(n),s=i.length();i.divideScalar(s);const r=n.dot(i),a=n.lengthSq()-(ln*.998)**2,o=r*r-a;if(o<0)return!1;const l=-r-Math.sqrt(o);return l>0&&l<s}pick(e){this.ray.setFromCamera(e,this.camera);const n=s=>s.clone().project(this.camera),i=s=>Math.hypot(n(s).x-e.x,n(s).y-e.y);return i(this.satPos)<.03?"sc":i(this.gs.getWorldPosition(new N))<.03?"gs":(this.ray.params.Line={threshold:this.camera.position.distanceTo(this.controls.target)*.01},this.ray.intersectObject(this.orbitPath).length?"orbit":this.ray.intersectObject(this.earth.root,!0).length?"env":null)}}function lP(t){const e=document.createElement("canvas");e.width=e.height=64;const n=e.getContext("2d");return n.strokeStyle=t,n.lineWidth=5,n.beginPath(),n.moveTo(32,6),n.lineTo(58,32),n.lineTo(32,58),n.lineTo(6,32),n.closePath(),n.stroke(),n.fillStyle=t,n.beginPath(),n.arc(32,32,7,0,Math.PI*2),n.fill(),new za(e)}function cP(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,"rgba(255,250,230,1)"),n.addColorStop(.15,"rgba(255,225,150,0.9)"),n.addColorStop(.4,"rgba(255,180,80,0.25)"),n.addColorStop(1,"rgba(255,160,60,0)"),e.fillStyle=n,e.fillRect(0,0,128,128),new za(t)}const uP=[[48,18,59],[65,69,171],[70,117,237],[57,162,252],[27,207,212],[36,236,166],[97,252,108],[164,252,59],[209,232,52],[243,198,58],[254,155,45],[243,99,21],[217,56,6],[177,25,1],[122,4,3]],dP=[[68,1,84],[72,40,120],[62,74,137],[49,104,142],[38,130,142],[31,158,137],[53,183,121],[109,205,89],[180,222,44],[253,231,37]];function hP(t,e){if(!isFinite(e))return[90,90,90];e=Math.min(1,Math.max(0,e))*(t.length-1);const n=Math.min(t.length-2,Math.floor(e)),i=e-n,s=t[n],r=t[n+1];return[s[0]+(r[0]-s[0])*i,s[1]+(r[1]-s[1])*i,s[2]+(r[2]-s[2])*i]}function Zy(t,e){return hP(t==="turbo"?uP:dP,e)}function fP(t,e){const[n,i,s]=Zy(t,e);return`rgb(${n|0},${i|0},${s|0})`}function pP(t){return`linear-gradient(90deg, ${Array.from({length:11},(n,i)=>`${fP(t,i/10)} ${i*10}%`).join(",")})`}const mP=/^[og]\s*(.+)?/,gP=/^mtllib /,vP=/^usemtl /,_P=/^usemap /,hc=/\s+/,mv=new N,ah=new N,gv=new N,vv=new N,ni=new N,fc=new ke;function xP(){const t={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(e,n){if(this.object&&this.object.fromDeclaration===!1){this.object.name=e,this.object.fromDeclaration=n!==!1;return}const i=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:e||"",fromDeclaration:n!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(s,r){const a=this._finalize(!1);a&&(a.inherited||a.groupCount<=0)&&this.materials.splice(a.index,1);const o={index:this.materials.length,name:s||"",mtllib:Array.isArray(r)&&r.length>0?r[r.length-1]:"",smooth:a!==void 0?a.smooth:this.smooth,groupStart:a!==void 0?a.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(l){const c={index:typeof l=="number"?l:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return c.clone=this.clone.bind(c),c}};return this.materials.push(o),o},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(s){const r=this.currentMaterial();if(r&&r.groupEnd===-1&&(r.groupEnd=this.geometry.vertices.length/3,r.groupCount=r.groupEnd-r.groupStart,r.inherited=!1),s&&this.materials.length>1)for(let a=this.materials.length-1;a>=0;a--)this.materials[a].groupCount<=0&&this.materials.splice(a,1);return s&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),r}},i&&i.name&&typeof i.clone=="function"){const s=i.clone(0);s.inherited=!0,this.object.materials.push(s)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(e,n){const i=parseInt(e,10);return(i>=0?i-1:i+n/3)*3},parseNormalIndex:function(e,n){const i=parseInt(e,10);return(i>=0?i-1:i+n/3)*3},parseUVIndex:function(e,n){const i=parseInt(e,10);return(i>=0?i-1:i+n/2)*2},addVertex:function(e,n,i){const s=this.vertices,r=this.object.geometry.vertices;r.push(s[e+0],s[e+1],s[e+2]),r.push(s[n+0],s[n+1],s[n+2]),r.push(s[i+0],s[i+1],s[i+2])},addVertexPoint:function(e){const n=this.vertices;this.object.geometry.vertices.push(n[e+0],n[e+1],n[e+2])},addVertexLine:function(e){const n=this.vertices;this.object.geometry.vertices.push(n[e+0],n[e+1],n[e+2])},addNormal:function(e,n,i){const s=this.normals,r=this.object.geometry.normals;r.push(s[e+0],s[e+1],s[e+2]),r.push(s[n+0],s[n+1],s[n+2]),r.push(s[i+0],s[i+1],s[i+2])},addFaceNormal:function(e,n,i){const s=this.vertices,r=this.object.geometry.normals;mv.fromArray(s,e),ah.fromArray(s,n),gv.fromArray(s,i),ni.subVectors(gv,ah),vv.subVectors(mv,ah),ni.cross(vv),ni.normalize(),r.push(ni.x,ni.y,ni.z),r.push(ni.x,ni.y,ni.z),r.push(ni.x,ni.y,ni.z)},addColor:function(e,n,i){const s=this.colors,r=this.object.geometry.colors;s[e]!==void 0&&r.push(s[e+0],s[e+1],s[e+2]),s[n]!==void 0&&r.push(s[n+0],s[n+1],s[n+2]),s[i]!==void 0&&r.push(s[i+0],s[i+1],s[i+2])},addUV:function(e,n,i){const s=this.uvs,r=this.object.geometry.uvs;r.push(s[e+0],s[e+1]),r.push(s[n+0],s[n+1]),r.push(s[i+0],s[i+1])},addDefaultUV:function(){const e=this.object.geometry.uvs;e.push(0,0),e.push(0,0),e.push(0,0)},addUVLine:function(e){const n=this.uvs;this.object.geometry.uvs.push(n[e+0],n[e+1])},addFace:function(e,n,i,s,r,a,o,l,c){const h=this.vertices.length;let d=this.parseVertexIndex(e,h),u=this.parseVertexIndex(n,h),f=this.parseVertexIndex(i,h);if(this.addVertex(d,u,f),this.addColor(d,u,f),o!==void 0&&o!==""){const v=this.normals.length;d=this.parseNormalIndex(o,v),u=this.parseNormalIndex(l,v),f=this.parseNormalIndex(c,v),this.addNormal(d,u,f)}else this.addFaceNormal(d,u,f);if(s!==void 0&&s!==""){const v=this.uvs.length;d=this.parseUVIndex(s,v),u=this.parseUVIndex(r,v),f=this.parseUVIndex(a,v),this.addUV(d,u,f),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(e){this.object.geometry.type="Points";const n=this.vertices.length;for(let i=0,s=e.length;i<s;i++){const r=this.parseVertexIndex(e[i],n);this.addVertexPoint(r),this.addColor(r)}},addLineGeometry:function(e,n){this.object.geometry.type="Line";const i=this.vertices.length,s=this.uvs.length;for(let r=0,a=e.length-1;r<a;r++)this.addVertexLine(this.parseVertexIndex(e[r],i)),this.addVertexLine(this.parseVertexIndex(e[r+1],i));for(let r=0,a=n.length-1;r<a;r++)this.addUVLine(this.parseUVIndex(n[r],s)),this.addUVLine(this.parseUVIndex(n[r+1],s))}};return t.startObject("",!1),t}class yP extends cl{constructor(e){super(e),this.materials=null}load(e,n,i,s){const r=this,a=new M1(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{n(r.parse(o))}catch(l){s?s(l):console.error(l),r.manager.itemError(e)}},i,s)}setMaterials(e){return this.materials=e,this}parse(e){const n=new xP;e.indexOf(`\r
`)!==-1&&(e=e.replace(/\r\n/g,`
`)),e.indexOf(`\\
`)!==-1&&(e=e.replace(/\\\n/g,""));const i=e.split(`
`);let s=[];for(let o=0,l=i.length;o<l;o++){const c=i[o].trimStart();if(c.length===0)continue;const h=c.charAt(0);if(h!=="#")if(h==="v"){const d=c.split(hc);switch(d[0]){case"v":n.vertices.push(parseFloat(d[1]),parseFloat(d[2]),parseFloat(d[3])),d.length>=7?(fc.setRGB(parseFloat(d[4]),parseFloat(d[5]),parseFloat(d[6]),It),n.colors.push(fc.r,fc.g,fc.b)):n.colors.push(void 0,void 0,void 0);break;case"vn":n.normals.push(parseFloat(d[1]),parseFloat(d[2]),parseFloat(d[3]));break;case"vt":n.uvs.push(parseFloat(d[1]),parseFloat(d[2]));break}}else if(h==="f"){const u=c.slice(1).trim().split(hc),f=[];for(let y=0,g=u.length;y<g;y++){const p=u[y];if(p.length>0){const _=p.split("/");f.push(_)}}const v=f[0];for(let y=1,g=f.length-1;y<g;y++){const p=f[y],_=f[y+1];n.addFace(v[0],p[0],_[0],v[1],p[1],_[1],v[2],p[2],_[2])}}else if(h==="l"){const d=c.substring(1).trim().split(hc);let u=[];const f=[];if(c.indexOf("/")===-1)u=d;else for(let v=0,y=d.length;v<y;v++){const g=d[v].split("/");g[0]!==""&&u.push(g[0]),g[1]!==""&&f.push(g[1])}n.addLineGeometry(u,f)}else if(h==="p"){const u=c.slice(1).trim().split(hc);n.addPointGeometry(u)}else if((s=mP.exec(c))!==null){const d=(" "+s[0].slice(1).trim()).slice(1);n.startObject(d)}else if(vP.test(c))n.object.startMaterial(c.substring(7).trim(),n.materialLibraries);else if(gP.test(c))n.materialLibraries.push(c.substring(7).trim());else if(_P.test(c))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(h==="s"){if(s=c.split(" "),s.length>1){const u=s[1].trim().toLowerCase();n.object.smooth=u!=="0"&&u!=="off"}else n.object.smooth=!0;const d=n.object.currentMaterial();d&&(d.smooth=n.object.smooth)}else{if(c==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+c+'"')}}n.finalize();const r=new tn;if(r.materialLibraries=[].concat(n.materialLibraries),!(n.objects.length===1&&n.objects[0].geometry.vertices.length===0)===!0)for(let o=0,l=n.objects.length;o<l;o++){const c=n.objects[o],h=c.geometry,d=c.materials,u=h.type==="Line",f=h.type==="Points";let v=!1;if(h.vertices.length===0)continue;const y=new ft;y.setAttribute("position",new ot(h.vertices,3)),h.normals.length>0&&y.setAttribute("normal",new ot(h.normals,3)),h.colors.length>0&&(v=!0,y.setAttribute("color",new ot(h.colors,3))),h.hasUVIndices===!0&&y.setAttribute("uv",new ot(h.uvs,2));const g=[];for(let _=0,S=d.length;_<S;_++){const w=d[_],M=w.name+"_"+w.smooth+"_"+v;let E=n.materials[M];if(this.materials!==null){if(E=this.materials.create(w.name),u&&E&&!(E instanceof $n)){const x=new $n;Ti.prototype.copy.call(x,E),x.color.copy(E.color),E=x}else if(f&&E&&!(E instanceof ds)){const x=new ds({size:10,sizeAttenuation:!1});Ti.prototype.copy.call(x,E),x.color.copy(E.color),x.map=E.map,E=x}}E===void 0&&(u?E=new $n:f?E=new ds({size:1,sizeAttenuation:!1}):E=new g1,E.name=w.name,E.flatShading=!w.smooth,E.vertexColors=v,n.materials[M]=E),g.push(E)}let p;if(g.length>1){for(let _=0,S=d.length;_<S;_++){const w=d[_];y.addGroup(w.groupStart,w.groupCount,_)}u?p=new gu(y,g):f?p=new yr(y,g):p=new dt(y,g)}else u?p=new gu(y,g[0]):f?p=new yr(y,g[0]):p=new dt(y,g[0]);p.name=c.name,r.add(p)}else if(n.vertices.length>0){const o=new ds({size:1,sizeAttenuation:!1}),l=new ft;l.setAttribute("position",new ot(n.vertices,3)),n.colors.length>0&&n.colors[0]!==void 0&&(l.setAttribute("color",new ot(n.colors,3)),o.vertexColors=!0);const c=new yr(l,o);r.add(c)}return r}}const Li=(t,e,n)=>{var s;const i=(s=t.get(e))==null?void 0:s.value;return typeof i=="number"?i*1e3:n},_v=(t,e,n)=>{var s;const i=(s=t.get(e))==null?void 0:s.value;return typeof i=="number"?i:n},oh=-19;function SP(t,e=.06,n=.06,i=.94,s=.94){if(t<=0)return[];const r=Math.ceil(Math.sqrt(t)),a=Math.ceil(t/r),o=.02,l=(i-e-o*(r-1))/r,c=(s-n-o*(a-1))/a,h=[];for(let d=0;d<t;d++){const u=d%r,f=Math.floor(d/r);h.push([e+u*(l+o),n+f*(c+o),e+u*(l+o)+l,n+f*(c+o)+c])}return h}function xv(t,e,n,i,s,r=1){const a=[],o=Math.ceil(t/r),l=.015,c=(i-e-l*(r-1))/r,h=(s-n-l*(o-1))/o;for(let d=0;d<t;d++){const u=d%r,f=Math.floor(d/r);a.push([e+u*(c+l),n+f*(h+l),e+u*(c+l)+c,n+f*(h+l)+h])}return a}function ao(t,e){const i={zm:[[.05,.05,.495,.3],[.505,.05,.95,.3],[.05,.7,.495,.95],[.505,.7,.95,.95],[.05,.315,.3,.495],[.05,.505,.3,.685],[.7,.315,.95,.495],[.7,.505,.95,.685]],yp:[[.05,.06,.495,.94],[.505,.06,.95,.94]],ym:[...xv(6,.06,.04,.94,.58,2),...xv(3,.3,.6,.7,.96)].map(([s,r,a,o])=>[1-a,1-o,1-s,1-r]),xp:[[.05,.06,.495,.94],[.505,.06,.95,.94]],xm:[[.05,.06,.495,.94],[.505,.06,.95,.94]],wing:[[.04,.04,.495,.96],[.505,.04,.96,.96]]}[t];return i&&(t==="wing"||i.length===e)?i:SP(e)}const MP="#1c2846";function Zr(t,e={}){const i=document.createElement("canvas");i.width=i.height=512;const s=i.getContext("2d");s.fillStyle=e.front?"#2c4f86":MP,s.fillRect(0,0,512,512),s.strokeStyle=e.front?"#5f86bd":"#34446a",s.lineWidth=6,s.strokeRect(3,3,506,506);for(const[a,o,l,c]of t){const h=a*512,d=o*512,u=(l-a)*512,f=(c-o)*512,v=s.createLinearGradient(h,d,h+u,d+f);v.addColorStop(0,"#2d3f78"),v.addColorStop(1,"#151f45"),s.fillStyle=v,s.fillRect(h,d,u,f),s.strokeStyle="rgba(170,190,230,0.35)",s.lineWidth=1.5,s.strokeRect(h+1,d+1,u-2,f-2);for(let y=1;y<3;y++)s.beginPath(),s.moveTo(h+u*y/3,d+3),s.lineTo(h+u*y/3,d+f-3),s.stroke()}e.hole&&(s.fillStyle="#0d1117",s.beginPath(),s.arc(512/2,512/2,40,0,Math.PI*2),s.fill(),s.strokeStyle="#8a7a62",s.lineWidth=4,s.stroke()),e.front&&(s.fillStyle="#dbe6f5",s.font="bold 50px Bahnschrift, 'Arial Narrow', sans-serif",s.textAlign="center",s.fillText("SPACECOFFEE-1",512/2,95),s.fillRect(512/2-150,118,300,3),s.fillRect(512/2-80,130,160,3),s.font="34px Bahnschrift, 'Arial Narrow', sans-serif",s.textAlign="left",s.fillText("Politechnika",512/2-70,205),s.fillText("Śląska",512/2-70,245),s.beginPath(),s.arc(512/2-120,215,34,0,Math.PI*2),s.lineWidth=6,s.strokeStyle="#dbe6f5",s.stroke(),s.fillRect(512/2-86,175,3,80));const r=new za(i);return r.colorSpace=It,r.anisotropy=4,r}function an(t,e=16777215,n=.08,i=.6){const s=new Py({color:e,metalness:n,roughness:i});return t&&(s.map=t),s}const Fs={tex:null,state:"idle"};function EP(){Fs.state==="idle"&&(Fs.state="loading",new w1().load("/textures/Front%20texture.JPG",t=>{t.colorSpace=It,t.anisotropy=4,Fs.tex=t,Fs.state="ok"},void 0,()=>Fs.state="missing"))}function mi(t,e,n,i,s={}){const r=new dt(t,e);r.userData.entity=n,Object.assign(r.userData,s);const a=new gu(new Ry(t,30),new $n({color:3820116,transparent:!0,opacity:.9}));return a.userData.isEdge=!0,r.add(a),i.push(r),r}function wP(t){var K,ce,_e,Le;const e=new tn,n=[],i=[],s=((ce=(K=t.get("sc.body_size"))==null?void 0:K.value)==null?void 0:ce.map(ie=>ie*1e3))??[55,55,55],[r,a,o]=s,l=1,c=ie=>_v(t,`${ie}.cells`,0),h={shell:!0},d=new dt(new Vt(r-1,a-1,o-1),an(void 0,3818064,.3,.5));d.userData.core=!0,e.add(d),i.push(d);const u=mi(new Vt(r,a,l),an(Fs.tex??Zr([],{front:!0})),"face.zp",n,{...h,surface:"zp"});u.position.z=o/2+l/2,e.add(u);const f=mi(new Vt(r,a,l),an(Zr(ao("zm",c("face.zm")),{hole:!0})),"face.zm",n,{...h,surface:"zm"});f.position.z=-o/2-l/2,e.add(f);const v=mi(new Vt(r,l,o),an(Zr(ao("yp",c("face.yp")))),"face.yp",n,{...h,surface:"yp"});v.position.y=a/2+l/2,e.add(v);const y=Li(t,"face.ym.plate_x",58),g=Li(t,"face.ym.plate_z",64),p=Li(t,"face.ym.plate_t",1.6),_=mi(new Vt(y,p,g),an(Zr(ao("ym",c("face.ym")))),"face.ym",n,{...h,surface:"ym"});_.position.y=-a/2-p/2,e.add(_);for(const ie of[1,-1]){const we=new dt(new Vt(8,4,12),an(void 0,1119256,.4,.5));we.position.set(ie*(y/2-5),-a/2-p-2,g/2-8),we.userData.shell=!0,e.add(we),i.push(we)}for(const ie of[1,-1]){const we=ie>0?"face.xp":"face.xm",Ke=ie>0?"xp":"xm",Te=mi(new Vt(l,a,o),an(Zr(ao(Ke,c(we)))),we,n,{...h,surface:Ke});Te.position.x=ie*(r/2+l/2),e.add(Te)}const S=((_e=t.get("sc.deployed"))==null?void 0:_e.value)!==!1;for(const ie of[1,-1]){const we=ie>0?"wing.xp":"wing.xm",Ke=ie>0?"wing_xp":"wing_xm",Te=Li(t,`${we}.hinge_len`,50),Ve=Li(t,`${we}.span`,45),je=S?_v(t,`${we}.deploy_angle`,135*Math.PI/180):0,Oe=new tn;Oe.position.set(ie*(r/2+l),a/2,0);const Pt=Zr(ao("wing",2));for(const sn of["outer","inner"]){const mt=mi(new Vt(l/2,Ve,Te),an(Pt),we,n,{...h,surface:`${Ke}_${sn}`});mt.position.set(ie*(sn==="outer"?3*l/4:l/4),-Ve/2,0),Oe.add(mt)}Oe.rotation.z=ie*je;const yt=new dt(new Ui(1.2,1.2,Te,12),an(void 0,9081753,.8,.3));yt.rotation.x=Math.PI/2,yt.userData.shell=!0,Oe.add(yt),i.push(yt),e.add(Oe)}const w=Li(t,"antenna.element_len",162),M=Li(t,"antenna.tape_width",10),E=Li(t,"antenna.mount_y",-6),x=an(void 0,12104876,.85,.3),T=an(void 0,14212576,.9,.25),U=o/2+l+1;if(S)for(const ie of[1,-1]){const we=mi(new Vt(w,M,.3),x.clone(),"antenna",n,{surface:"antenna"});we.position.set(ie*(w/2+1),E,U),e.add(we);for(const Ke of[5,13]){const Te=new dt(new Ui(1.4,1.4,1.2,12),T);Te.rotation.x=Math.PI/2,Te.position.set(ie*Ke,E,U+.6),e.add(Te),i.push(Te)}}else{const ie=r/2+l+2.5,we=o/2+l+1.5,Ke=(Te,Ve,je,Oe)=>{const Pt=mi(new Vt(Te,M,Ve),x.clone(),"antenna",n,{surface:"antenna"});Pt.position.set(je,E,Oe),e.add(Pt)};Ke(2*ie,.3,0,we),Ke(2*ie,.3,0,-we),Ke(.3,2*we,ie,0),Ke(.3,2*we,-ie,0);for(const Te of[1,-1]){const Ve=new dt(new Ui(1.4,1.4,1.2,12),T);Ve.rotation.x=Math.PI/2,Ve.position.set(Te*6,E,we+.6),e.add(Ve),i.push(Ve)}}const C=mi(new Ui(7,8,5,32),an(void 0,1053720,.2,.15),"camera",n,{surface:"camera"});C.rotation.x=Math.PI/2,C.position.set(0,oh,o/2+l+2.5),e.add(C);const O=new dt(new fm(5,32),new Py({color:13223096,metalness:.9,roughness:.15}));O.position.set(0,oh,o/2+l+5.05),e.add(O),i.push(O);const H=Li(t,"vat.diameter",16),z=Li(t,"vat.length",8),P=-o/2-l+2-z/2,W=mi(new Ui(H/2,H/2,z,32),an(void 0,10134440,.85,.35),"vat",n,{surface:"vat"});W.rotation.x=Math.PI/2,W.position.z=P,e.add(W);const Y=P-z/2-.05,L=(ie,we,Ke,Te,Ve)=>{const je=new dt(new vu(ie,we,40),an(void 0,Ke,Te,.35));return je.rotation.y=Math.PI,je.position.z=Ve,e.add(je),i.push(je),je};L(H*.3,H*.5,11121336,.9,Y),L(H*.17,H*.3,15921128,0,Y-.02);const k=new dt(new Ui(H*.17,H*.17,1.2,24),an(void 0,13137203,.9,.3));k.rotation.x=Math.PI/2,k.position.z=Y-.6,e.add(k),i.push(k);const F=new dt(new vu(H*.15,H*.36,40),new Da({color:5636056,transparent:!0,opacity:0,blending:Xo,depthWrite:!1,side:Bi}));F.position.z=Y-.3,e.add(F);const G=(ie,we,Ke,Te,Ve,je)=>{const Oe=mi(ie,an(void 0,we,.2,.55),Ke,n,{internal:!0,surface:Te});return Oe.position.set(...Ve),je&&Oe.rotation.set(...je),Oe.visible=!1,e.add(Oe),Oe},Z=(((Le=t.get("radio.size"))==null?void 0:Le.value)??[.026,.016,.003]).map(ie=>ie*1e3);G(new Vt(Z[0],Z[1],Z[2]),3107642,"radio","radio",[0,8,o/2-.5-Z[2]/2]),G(new Vt(16,16,14),3159098,"camera","camera",[0,oh+2,o/2-13]),G(new Vt(48,48,1.6),2776942,"obc","obc",[0,0,2]),G(new Ui(9,9,35,24),9071146,"battery","battery",[0,12,-10],[0,0,Math.PI/2]),G(new Vt(48,30,1.6),4868720,"eps","frame",[0,-14,-o/2+22]);const se=new dt(new gr(1.6,12,8),new Da({color:3800938,depthTest:!1,transparent:!0}));se.position.set(18,18,3.5),se.renderOrder=9,se.visible=!1,e.add(se);const Re=bP("≋ HEATER","#ff9b4a");return Re.position.set(0,24,-10),Re.visible=!1,e.add(Re),{group:e,pickables:n,extras:i,fx:{vatFlash:F,lens:O.material,led:se,heater:Re}}}async function TP(t,e){if(!t.length)return null;const n=new yP,i=new tn,s=[],r=e.bodies??{},a=Object.keys(r),o=d=>r[d]??r[a.find(u=>d.toLowerCase().startsWith(u.toLowerCase()))??""],l={"face.zp":"zp","face.zm":"zm","face.yp":"yp","face.ym":"ym","face.xp":"xp","face.xm":"xm","wing.xp":"wing_xp_outer","wing.xm":"wing_xm_outer",battery:"battery",obc:"obc",radio:"radio",camera:"camera",vat:"vat"};for(const d of t){const u=await n.loadAsync(d);u.traverse(f=>{var y;if(!(f instanceof dt))return;f.material=an(void 0,10134699,.4,.5);const v=o(f.name)??o(((y=f.parent)==null?void 0:y.name)??"");if(v){f.userData.entity=v,f.userData.surface=l[v];const g=new gu(new Ry(f.geometry,30),new $n({color:3820116}));g.userData.isEdge=!0,f.add(g),s.push(f)}}),i.add(u)}const c=e.units_to_mm??1;i.scale.setScalar(c);const h=e.origin_mm??[0,0,0];return i.position.set(h[0],h[1],h[2]),{group:i,pickables:s,extras:[]}}function bP(t,e){const n=document.createElement("canvas"),i=n.getContext("2d");i.font="bold 26px Consolas, monospace",n.width=Math.ceil(i.measureText(t).width)+16,n.height=36,i.font="bold 26px Consolas, monospace",i.fillStyle="rgba(10,12,14,0.75)",i.fillRect(0,0,n.width,n.height),i.fillStyle=e,i.textBaseline="middle",i.fillText(t,8,19);const s=new za(n);s.colorSpace=It;const r=new Jo(new La({map:s,depthTest:!1,transparent:!0,sizeAttenuation:!1}));return r.scale.set(.03*n.width/n.height,.03,1),r.renderOrder=10,r}function AP(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,"rgba(255,252,240,1)"),n.addColorStop(.12,"rgba(255,236,180,0.95)"),n.addColorStop(.35,"rgba(255,190,90,0.3)"),n.addColorStop(1,"rgba(255,160,60,0)"),e.fillStyle=n,e.fillRect(0,0,128,128),new za(t)}class Jy{constructor(e,n,i,s=.08){this.earthDist=e,this.sunDist=i,this.group=new tn,this.holder=new tn,this.starHolder=new tn,this.earth=Ky(),this.holder.add(this.earth.root),this.stars=rP(n,3500,1.5),this.starHolder.add(this.stars),this.sun=new Jo(new La({map:AP(),color:16773320,sizeAttenuation:!1,depthWrite:!1,transparent:!0})),this.sun.scale.set(s,s,1),this.group.add(this.starHolder,this.holder,this.sun)}update(){this.earth.setLook(D.settings.realistic,D.settings.clouds);const e=Vu();if(!e.ok)return!1;const n=e.q.clone().invert(),i=e.r.length()/1e3;if(!(i>6e3))return!1;const s=this.earthDist>0?this.earthDist/i:1;return this.earth.ecef.rotation.z=e.gmst,this.holder.quaternion.copy(n),this.holder.scale.setScalar(s),this.holder.position.copy(e.r.clone().multiplyScalar(-.001).applyQuaternion(n).multiplyScalar(s)),this.earth.setSun(e.sunB),this.starHolder.quaternion.copy(n),this.sun.position.copy(e.sunB.clone().multiplyScalar(this.sunDist)),!0}}const lh=48;class yv{constructor(e,n,i,s,r){this.radius=n,this.group=new tn,this.start=0;const a=new N().setComponent(e,1);this.u=new N().setComponent((e+1)%3,1),this.v=a.clone().cross(this.u);const o=new ft;o.setAttribute("position",new Cn(new Float32Array((lh+1)*3),3)),this.line=new ys(o,new $n({color:s,depthTest:!1,transparent:!0,linewidth:2})),this.head=new dt(new ll(n*.1,n*.28,10),new Da({color:s,depthTest:!1,transparent:!0})),this.label=zi(r,"#"+new ke(s).getHexString(),10),this.line.renderOrder=this.head.renderOrder=7,this.group.add(this.line,this.head,this.label),this.group.position.copy(a.multiplyScalar(i)),this.group.visible=!1}set(e,n){if(!isFinite(e)||Math.abs(e)<.005){this.group.visible=!1;return}this.group.visible=!0;const i=Math.max(-1,Math.min(1,e)),s=Math.PI*Math.abs(i),r=Math.sign(i),a=this.line.geometry.getAttribute("position"),o=this.radius,l=u=>this.u.clone().multiplyScalar(o*Math.cos(u)).add(this.v.clone().multiplyScalar(o*Math.sin(u)));for(let u=0;u<=lh;u++){const f=l(this.start+r*s*(u/lh));a.setXYZ(u,f.x,f.y,f.z)}a.needsUpdate=!0,this.line.geometry.computeBoundingSphere();const c=this.start+r*s,h=l(c),d=this.u.clone().multiplyScalar(-Math.sin(c)).add(this.v.clone().multiplyScalar(Math.cos(c))).multiplyScalar(r);this.head.position.copy(h),this.head.quaternion.setFromUnitVectors(new N(0,1,0),d.normalize()),this.label.position.copy(l(this.start+r*s*.5).multiplyScalar(1.25))}}const RP=/^(sc|face\.|wing\.|antenna|radio|vat)$|^(face|wing)\./,CP=new ke(16757575),PP={temp:{label:"Temperature",unit:"°C",map:"turbo",value:t=>{const n=`thermal.t.${t.replace(/_(outer|inner)$/,"")}`;return D.channels.has(n)?me(n)-273.15:null}},power:{label:"Solar power",unit:"mW",map:"viridis",value:t=>D.channels.has(`eps.panel_${t}.p_out`)?me(`eps.panel_${t}.p_out`)*1e3:null},illum:{label:"Illumination (cos × lit)",unit:"",map:"viridis",range:[0,1],value:t=>D.channels.has(`illum.${t}`)?me(`illum.${t}`):null},heat:{label:"Absorbed heat",unit:"mW",map:"turbo",value:t=>D.channels.has(`eps.panel_${t}.q_abs`)?me(`eps.panel_${t}.q_abs`)*1e3:null}},Qy={min:0,max:1,label:"",unit:"",map:"turbo"};class NP{constructor(e){this.scene=new dm,this.camera=new Gn(38,1,1,2e6),this.model=null,this.objModel=!1,this.geomRev=-1,this.sunLight=new D0(16773596,2.6),this.earthLight=new D0(7317720,.45),this.arrows={},this.root=new tn,this.frontState="",this.lastPulses=-1,this.flash=0,this.tauArcs=[],this.rateArcs=[],this.link=new vm(5),this.field=new tn,this.ray=new Dy,this.lastSel="",this.lastHov="",this.lastLook={overlay:"",xray:!1},this.tOverlay=0,this.lastAbs=!1,this.camera.position.set(190,130,230),this.controls=new Xy(this.camera,e),this.controls.enableDamping=!0,this.controls.minDistance=50,this.controls.maxDistance=3e3,this.scene.add(this.root),this.scene.background=new ke(131845),this.root.add(new R1(8952234,1.15)),this.root.add(new T1(10466504,1712680,.6)),this.root.add(this.sunLight,this.earthLight),this.sky=new Jy(1e5,6e5,8e5,.12),this.root.add(this.sky.group);const n=[["+X",16736086,new N(1,0,0)],["+Y",8116367,new N(0,1,0)],["+Z",5938175,new N(0,0,1)]];for(const[r,a,o]of n){const l=new ft().setFromPoints([new N,o.clone().multiplyScalar(85)]),c=new ys(l,new $n({color:a,depthTest:!1,transparent:!0,opacity:.85}));c.renderOrder=5,this.root.add(c);const h=zi(r,"#"+new ke(a).getHexString(),11);h.position.copy(o.clone().multiplyScalar(90)),this.root.add(h)}for(const[r,a,o]of[["sun",16761165,"SUN"],["nadir",5951974,"NADIR"],["vel",8116367,"VEL"]]){const l=new k0(new N(1,0,0),new N,r==="vel"?260:140,a,12,6);l.line.material.depthTest=!1,l.renderOrder=6,this.root.add(l);const c=zi(o,"#"+new ke(a).getHexString(),11);this.root.add(c),this.arrows[r]={arrow:l,label:c}}for(let r=0;r<3;r++){const a="XYZ"[r];this.tauArcs.push(new yv(r,15,62,16742973,`τ${a}`)),this.rateArcs.push(new yv(r,25,62,5951974,`ω${a}`)),this.root.add(this.tauArcs[r].group,this.rateArcs[r].group)}this.root.add(this.link.group),this.fieldArrow=new k0(new N(1,0,0),new N,260,10354538,14,7),this.fieldArrow.traverse(r=>{const a=r.material;a&&(a.depthTest=!1,a.transparent=!0)}),this.fieldArrow.renderOrder=6,this.field.add(this.fieldArrow);const i=new zu({color:10354538,dashSize:10,gapSize:8,transparent:!0,opacity:.45});for(const[r,a]of[[-1,-1],[-1,1],[1,-1],[1,1],[0,1.6],[0,-1.6],[1.6,0],[-1.6,0]]){const o=new ys(new ft().setFromPoints([new N(-400,r*70,a*70),new N(400,r*70,a*70)]),i);o.computeLineDistances(),this.field.add(o)}const s=zi("B","#9dff6a",12);s.position.set(270,0,0),this.field.add(s),this.field.visible=!1,this.root.add(this.field),fetch("/api/model").then(r=>r.json()).then(async r=>{const a=await TP(r.files,r.map);a&&(this.model&&this.root.remove(this.model.group),this.model=a,this.objModel=!0,this.root.add(a.group),this.lastSel="",this.lastLook.overlay="?")}).catch(()=>{})}setActive(e){this.controls.enabled=e}resize(e,n){this.camera.aspect=e/n,this.camera.updateProjectionMatrix()}rebuildIfNeeded(){if(this.objModel||!D.params.size)return;EP(),Fs.state!==this.frontState&&(this.frontState=Fs.state,this.geomRev=-1);let e=0;for(const n of D.params.values())RP.test(n.entity)&&(e=Math.max(e,n.rev));if(!(e===this.geomRev&&this.model)){this.geomRev=e,this.model&&this.root.remove(this.model.group),this.model=wP(D.params);for(const n of this.model.pickables){const i=n.material;n.userData.baseMap=i.map,n.userData.baseColor=i.color.clone()}this.root.add(this.model.group),this.lastSel="",this.lastLook.overlay="?"}}applyLook(e){if(!this.model)return;const n=D.overlay,i=D.xray||n!=="none",s=n!==this.lastLook.overlay||i!==this.lastLook.xray||n==="temp"&&D.tempAbsolute!==this.lastAbs;if(this.lastAbs=D.tempAbsolute,s){this.lastLook={overlay:n,xray:i};for(const d of this.model.pickables){const u=d.material;d.userData.internal&&(d.visible=i);const f=!!d.userData.shell;u.transparent=i&&f,u.opacity=i&&f?n!=="none"?.55:.18:1,u.depthWrite=!(i&&f),n==="none"&&(u.map=d.userData.baseMap??null,u.color.copy(d.userData.baseColor)),u.needsUpdate=!0}for(const d of this.model.extras){d.visible=!(i&&d.userData.core);const u=d.material;u&&d.userData.shell&&(u.transparent=i,u.opacity=i?.18:1,u.depthWrite=!i)}this.tOverlay=0}if(n==="none"||e-this.tOverlay<250)return;this.tOverlay=e;const r=PP[n],a=n==="temp"&&D.tempAbsolute,o=d=>{const u=r.value(d);if(!a||u===null)return u;const f=Qp(d.replace(/_(outer|inner)$/,""));return f?(u-f.min)/(f.max-f.min):null},l=this.model.pickables.map(d=>[d,d.userData.surface?o(d.userData.surface):null]);let c=1/0,h=-1/0;for(const[,d]of l)d!==null&&isFinite(d)&&(c=Math.min(c,d),h=Math.max(h,d));if(a)[c,h]=[0,1];else if(r.range)[c,h]=r.range;else if(!isFinite(c))[c,h]=[0,1];else{const d=Math.max(h-c,n==="temp"?10:50),u=d>200?50:d>50?10:5;c=Math.floor(c/u)*u,h=Math.max(c+u,Math.ceil((c+d)/u)*u,Math.ceil(h/u)*u),(n==="power"||n==="heat")&&(c=Math.min(0,c))}Object.assign(Qy,a?{min:0,max:1,label:"Temperature within operating limits",unit:"0 = min, 1 = max",map:r.map}:{min:c,max:h,label:r.label,unit:r.unit,map:r.map});for(const[d,u]of l){const f=d.material;if(f.map=null,u===null||!isFinite(u))f.color.setRGB(.25,.27,.3);else{const[v,y,g]=Zy(r.map,(u-c)/(h-c||1));f.color.setRGB(v/255,y/255,g/255,It)}f.needsUpdate=!0}}update(e=0){var f;this.rebuildIfNeeded(),this.sky.update();const n=v=>{const y=bt(v);return y?new N(y[0],y[1],y[2]):null},i=Vu(),s=me("env.sun_fraction");for(const[v,y]of[["sun","att.sun_b"],["nadir","att.nadir_b"],["vel","att.vel_b"]]){const g=i.ok?(v==="sun"?i.sunB:v==="nadir"?i.nadirB:i.velB).clone():n(y);if(!g||g.lengthSq()<.5)continue;const p=this.arrows[v];p.arrow.setDirection(g.clone().normalize()),p.label.position.copy(g.clone().normalize().multiplyScalar(v==="vel"?270:150)),v==="sun"&&(this.sunLight.position.copy(g.clone().multiplyScalar(500)),this.sunLight.intensity=2.6*(isFinite(s)?s:1)),v==="nadir"&&this.earthLight.position.copy(g.clone().multiplyScalar(500))}const r=bt("att.tau_mtq"),a=bt("att.w_b"),o=bt("att.b_b"),c=(((f=D.params.get("adcs.mtq_dipole"))==null?void 0:f.value)||.05)*(o?Math.hypot(o[0],o[1],o[2]):0),h=D.settings.rateFull*Math.PI/180;for(let v=0;v<3;v++)this.tauArcs[v].set(r&&c>0?r[v]/c:0,e),this.rateArcs[v].set(a?a[v]/h:0,e);const d=$y(i);d?this.link.update(new N,d.normalize().multiplyScalar(1500),e):this.link.group.visible=!1,this.field.visible=D.fieldLines;const u=n("att.b_b");if(D.fieldLines&&u&&u.lengthSq()>0&&this.field.quaternion.setFromUnitVectors(new N(1,0,0),u.normalize()),this.applyLook(performance.now()),this.effects(e),D.settings.satStable&&i.ok){const v=i.nadirB.clone().negate(),y=i.velB.clone().addScaledVector(v,-i.velB.dot(v)).normalize(),g=y.clone().cross(v),p=new ht().makeBasis(y,v,g);this.root.quaternion.setFromRotationMatrix(p).invert()}else this.root.quaternion.identity();if(this.model&&(D.selected!==this.lastSel||D.hovered!==this.lastHov)){this.lastSel=D.selected,this.lastHov=D.hovered;for(const v of this.model.pickables){const y=v.userData.entity,g=v.material,p=y===D.selected,_=y===D.hovered;g.emissive=p?CP:_?new ke(5951974):new ke(0),g.emissiveIntensity=p?.35:_?.18:0;for(const S of v.children)S.userData.isEdge&&S.material.color.set(p?16757575:_?5951974:3820116)}}this.controls.update()}effects(e){var o;const n=(o=this.model)==null?void 0:o.fx;if(!n)return;const i=me("ops.vat_pulses"),s=me("eps.load_vat.p_batt")>1e-4;isFinite(i)&&this.lastPulses>=0&&i>this.lastPulses&&(this.flash=1),this.lastPulses=isFinite(i)?i:-1,this.flash=Math.max(0,this.flash-e*6);const r=s?.15+.1*Math.sin(performance.now()/120):0;n.vatFlash.material.opacity=Math.min(1,this.flash+r);const a=me("ops.capturing")>.5;n.lens.emissive.setHex(16777215),n.lens.emissiveIntensity=a?.6+.6*Math.abs(Math.sin(performance.now()/70)):0,n.led.visible=me("ops.compressing")>.5&&Math.floor(performance.now()/300)%2===0,n.heater.visible=me("thermal.heater_on")>.5}pick(e){if(!this.model)return null;this.ray.setFromCamera(e,this.camera);const n=this.model.pickables.filter(a=>{var o;return a.visible&&((o=a.parent)==null?void 0:o.visible)!==!1}),i=this.ray.intersectObjects(n,!1),r=(D.xray||D.overlay!=="none")&&i.find(a=>a.object.userData.internal)||i[0];return(r==null?void 0:r.object.userData.entity)??null}}class LP{constructor(){this.scene=new dm,this.camera=new Gn(30,1,.5,3e6),this.aspect=1,this.link=new vm(6),this.scene.background=new ke(0),this.sky=new Jy(0,15e5,25e5,.05),this.scene.add(this.sky.group,this.link.group),this.gsMark=zi("◎ GLIWICE","#ffb347",12),this.gsMark.material.depthTest=!1,this.scene.add(this.gsMark),this.camera.quaternion.setFromAxisAngle(new N(0,1,0),Math.PI)}setActive(){}resize(e,n){this.aspect=e/n,this.applyFov()}applyFov(){var s;const e=((s=D.params.get("camera.fov_h"))==null?void 0:s.value)??50*Math.PI/180,i=2*Math.atan(Math.tan(e/2)/this.aspect)*180/Math.PI;(Math.abs(i-this.camera.fov)>1e-6||this.camera.aspect!==this.aspect)&&(this.camera.fov=i,this.camera.aspect=this.aspect,this.camera.updateProjectionMatrix())}update(e=0){this.applyFov(),this.sky.update();const n=$y(Vu()),i=!!n&&me("gs.in_view")>.5;if(this.gsMark.visible=i,n&&i){const s=n.multiplyScalar(.001);this.gsMark.position.copy(s),this.link.update(new N(0,-.3,1.5),s,e)}else this.link.group.visible=!1}}class DP{constructor(e){this.host=e,this.views={},this.active="orbit",this.raf=0,this.last=performance.now(),this.down=null,this.onPick=()=>{},this.onHover=()=>{},this.renderer=new wC({antialias:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.outputColorSpace=It,this.renderer.toneMapping=nm,this.renderer.toneMappingExposure=1.05,e.appendChild(this.renderer.domElement),QC(this.renderer.capabilities.maxTextureSize);const n=this.renderer.domElement;this.views.orbit=new oP(n),this.views.satellite=new NP(n),this.views.camera=new LP,this.setView("orbit"),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(e),this.resize(),n.addEventListener("pointerdown",s=>this.down={x:s.clientX,y:s.clientY}),n.addEventListener("pointerup",s=>{if(this.down&&Math.hypot(s.clientX-this.down.x,s.clientY-this.down.y)<4){const r=this.pickAt(s);r&&this.onPick(r)}this.down=null}),n.addEventListener("pointermove",s=>{s.buttons||this.onHover(this.pickAt(s))});const i=()=>{this.raf=requestAnimationFrame(i);const s=performance.now(),r=(s-this.last)/1e3;this.last=s;const a=this.views[this.active];if(!a){this.renderer.setClearColor(461067),this.renderer.clear();return}a.update(r),this.renderer.render(a.scene,a.camera)};i()}setView(e){this.active=e;for(const[n,i]of Object.entries(this.views))i==null||i.setActive(n===e);this.resize()}view(e){return this.views[e]}pickAt(e){const n=this.views[this.active];if(!(n!=null&&n.pick))return null;const i=this.renderer.domElement.getBoundingClientRect(),s=new Ie((e.clientX-i.left)/i.width*2-1,-((e.clientY-i.top)/i.height)*2+1);return n.pick(s)}resize(){const e=this.host.clientWidth,n=this.host.clientHeight;if(!(!e||!n)){this.renderer.setSize(e,n);for(const i of Object.values(this.views))i==null||i.resize(e,n)}}dispose(){cancelAnimationFrame(this.raf),this.ro.disconnect(),this.renderer.dispose(),this.renderer.domElement.remove()}}function IP(){const t=ye.useRef(null),[e,n]=ye.useState(null),i=ye.useRef(null);return i.current=e,ye.useEffect(()=>{let s=!0;const r=()=>Tn("GET","/api/sky").then(o=>s&&n(o)).catch(()=>{});r();const a=setInterval(r,3e3);return()=>{s=!1,clearInterval(a)}},[]),ye.useEffect(()=>{let s=0,r=0;const a=o=>{var C,O,H;if(s=requestAnimationFrame(a),o-r<100)return;r=o;const l=t.current;if(!l)return;const c=window.devicePixelRatio||1,h=l.clientWidth,d=l.clientHeight;(l.width!==h*c||l.height!==d*c)&&(l.width=h*c,l.height=d*c);const u=l.getContext("2d");u.setTransform(c,0,0,c,0,0),u.fillStyle="#05080b",u.fillRect(0,0,h,d);const f=Math.min(h,d)/2-36,v=h/2,y=d/2+6,g=(z,P)=>{const W=f*(1-Math.max(-.05555555555555555,P/(Math.PI/2)));return[v+W*Math.sin(z),y-W*Math.cos(z)]},p=u.createRadialGradient(v,y,0,v,y,f);p.addColorStop(0,"#0b1620"),p.addColorStop(1,"#08111a"),u.fillStyle=p,u.beginPath(),u.arc(v,y,f,0,2*Math.PI),u.fill(),u.font="10px ui-monospace, Consolas, monospace";for(const z of[0,15,30,45,60,75])u.strokeStyle=z===0?"#3a5866":"#1a2a33",u.lineWidth=z===0?1.5:1,u.beginPath(),u.arc(v,y,f*(1-z/90),0,2*Math.PI),u.stroke(),z&&(u.fillStyle="#3b4a53",u.fillText(`${z}°`,v+3,y-f*(1-z/90)+11));const _=((C=D.slow)==null?void 0:C.gs.min_elev)??0;u.strokeStyle="rgba(255,179,71,0.35)",u.setLineDash([4,4]),u.beginPath(),u.arc(v,y,f*(1-_/(Math.PI/2)),0,2*Math.PI),u.stroke(),u.setLineDash([]);for(let z=0;z<360;z+=30){const[P,W]=g(z*Math.PI/180,0);u.strokeStyle="#16242c",u.beginPath(),u.moveTo(v,y),u.lineTo(P,W),u.stroke();const[Y,L]=[v+(f+16)*Math.sin(z*Math.PI/180),y-(f+16)*Math.cos(z*Math.PI/180)];u.fillStyle=z%90===0?"#ffb347":"#4c5d66",u.font=z%90===0?"bold 13px Bahnschrift, sans-serif":"10px ui-monospace, monospace",u.textAlign="center",u.textBaseline="middle",u.fillText(z%90===0?["N","E","S","W"][z/90]:`${z}`,Y,L)}u.textAlign="left",u.textBaseline="alphabetic";const S=i.current,w=((O=D.state)==null?void 0:O.t)??0;if(S!=null&&S.pass){const z=S.pass.track;u.lineWidth=2;for(let W=1;W<z.length;W++){if(z[W][2]<-.09&&z[W-1][2]<-.09)continue;u.strokeStyle=z[W][0]<w?"rgba(90,209,230,0.35)":"#5ad1e6";const[Y,L]=g(z[W-1][1],z[W-1][2]),[k,F]=g(z[W][1],z[W][2]);u.beginPath(),u.moveTo(Y,L),u.lineTo(k,F),u.stroke()}u.lineWidth=1;const P=(W,Y,L)=>{const[k,F]=g(W,Y);u.fillStyle="#5ad1e6",u.beginPath(),u.arc(k,F,3,0,2*Math.PI),u.fill(),u.fillStyle="#8fb8c4",u.font="10px ui-monospace, monospace",u.fillText(L,k+6,F-4)};P(S.pass.aos_az,_,`AOS ${bn(S.pass.aos,!1)}`),P(S.pass.los_az,_,`LOS ${bn(S.pass.los,!1)}`),P(S.pass.tca_az,S.pass.max_el,`TCA ${(S.pass.max_el*at).toFixed(0)}°`)}if(S!=null&&S.sun){const[z,P]=g(S.sun.az,S.sun.el);S.sun.el>-5/at?(u.fillStyle="#ffd27a",u.beginPath(),u.arc(z,P,7,0,2*Math.PI),u.fill(),u.fillText("SUN",z+10,P+4)):(u.fillStyle="#5a5040",u.font="10px ui-monospace, monospace",u.fillText(`SUN below horizon (${(S.sun.el*at).toFixed(0)}°)`,10,d-10))}const M=me("comms.rot_az"),E=me("comms.rot_el"),x=((H=D.params.get("gs.rf.beamwidth"))==null?void 0:H.value)??.6;if(isFinite(M)&&isFinite(E)){u.fillStyle="rgba(255,179,71,0.12)",u.strokeStyle="rgba(255,179,71,0.6)",u.beginPath();const z=[Math.cos(E)*Math.sin(M),Math.cos(E)*Math.cos(M),Math.sin(E)],P=Math.abs(z[2])>.95?[0,1,0]:[0,0,1],W=UP(Sv(P,z)),Y=Sv(z,W);for(let F=0;F<=48;F++){const G=F/48*2*Math.PI,Z=Math.cos(x/2),se=Math.sin(x/2),Re=[0,1,2].map(_e=>Z*z[_e]+se*(Math.cos(G)*W[_e]+Math.sin(G)*Y[_e])),[K,ce]=g(Math.atan2(Re[0],Re[1]),Math.asin(Math.max(-1,Math.min(1,Re[2]))));F===0?u.moveTo(K,ce):u.lineTo(K,ce)}u.fill(),u.stroke();const[L,k]=g(M,E);u.strokeStyle="#ffb347",u.lineWidth=2,u.beginPath(),u.moveTo(L-7,k),u.lineTo(L+7,k),u.moveTo(L,k-7),u.lineTo(L,k+7),u.stroke(),u.lineWidth=1,u.fillStyle="#ffb347",u.font="10px ui-monospace, monospace",u.fillText("YAGI",L+9,k+12)}const T=me("gs.az"),U=me("gs.el");if(isFinite(T)&&U>-5/at){const[z,P]=g(T,U),W=me("gs.in_view")>.5;u.fillStyle=W?"#7bd88f":"#66767f",u.beginPath(),u.moveTo(z,P-7),u.lineTo(z+7,P),u.lineTo(z,P+7),u.lineTo(z-7,P),u.closePath(),u.fill(),u.fillText("SC-1",z+9,P-6)}};return s=requestAnimationFrame(a),()=>cancelAnimationFrame(s)},[]),m.jsxs("div",{className:"groundview",children:[m.jsx("canvas",{ref:t}),m.jsx(FP,{sky:e})]})}function Sv(t,e){return[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]]}function UP(t){const e=Math.hypot(t[0],t[1],t[2])||1;return t.map(n=>n/e)}function FP({sky:t}){var r,a,o;Ot();const e=me("gs.in_view")>.5,n=((r=D.state)==null?void 0:r.t)??0,i=t==null?void 0:t.pass,s=me("comms.margin");return m.jsxs("div",{className:"hud",children:[m.jsx(Di,{k:"STATUS",v:e?"IN VIEW":i?`AOS in ${Zs(i.aos-n)}`:"—"}),m.jsx(Di,{k:"AZ / EL",v:`${(me("gs.az")*at).toFixed(0)}° / ${(me("gs.el")*at).toFixed(1)}°`}),m.jsx(Di,{k:"RANGE",v:`${et(me("gs.range")/1e3)} km`}),m.jsx(Di,{k:"DOPPLER",v:`${et(me("gs.doppler")/1e3)} kHz`}),m.jsx(Di,{k:"MARGIN",v:`${et(s)} dB`,cls:Ou(Ba("comms.margin",s))}),m.jsx(Di,{k:"SF",v:`SF${me("comms.sf").toFixed(0)}${me("comms.link_up")>.5?" · LINK":""}`}),m.jsx(Di,{k:"ROTATOR",v:`${(me("comms.rot_az")*at).toFixed(0)}° / ${(me("comms.rot_el")*at).toFixed(0)}° ${((o=(a=D.channels.get("comms.rot_state"))==null?void 0:a.enum)==null?void 0:o[Math.round(me("comms.rot_state"))])??""}`}),m.jsx(Di,{k:"ROT SPEED",v:`${(me("comms.rot_az_rate")*at).toFixed(1)} / ${(me("comms.rot_el_rate")*at).toFixed(1)} °/s`}),m.jsx(Di,{k:"POINT ERR",v:`${(me("comms.point_err")*at).toFixed(1)}°`}),i&&m.jsx(Di,{k:"PASS",v:`${bn(i.aos,!1)}–${bn(i.los,!1)} max ${(i.max_el*at).toFixed(0)}°`}),m.jsxs("div",{className:"hud-legend",children:[m.jsxs("span",{children:[m.jsx("i",{style:{background:"#5ad1e6"}}),"PASS TRACK"]}),m.jsxs("span",{children:[m.jsx("i",{style:{background:"#ffb347"}}),"YAGI + BEAM"]}),m.jsxs("span",{children:[m.jsx("i",{style:{background:"#ffd27a"}}),"SUN"]})]})]})}function Di({k:t,v:e,cls:n=""}){return m.jsxs("div",{className:"hud-row",children:[m.jsx("span",{children:t}),m.jsx("b",{className:"num "+n,children:e})]})}const OP=[["orbit","ORBIT"],["satellite","SATELLITE"],["ground","GROUND"],["camera","CAMERA"]],kP=[["none","none"],["temp","temperature"],["power","solar power"],["illum","illumination"],["heat","absorbed heat"]];function BP(){const t=ye.useRef(null),e=ye.useRef(null),[n,i]=ye.useState("orbit"),[s,r]=ye.useState(!1);Ot(),ye.useEffect(()=>{const l=new DP(t.current);return l.onPick=Jp,l.onHover=cf,e.current=l,()=>l.dispose()},[]),ye.useEffect(()=>{var l;(l=e.current)==null||l.setView(n),Hi({view:n})},[n]);const[a,o]=ye.useState(null);return ye.useEffect(()=>{var l,c;return(c=(l=e.current)==null?void 0:l.view("orbit"))==null?void 0:c.setFollow(s)},[s]),m.jsxs("div",{className:"viewer",children:[m.jsxs("div",{className:"view-tabs",children:[OP.map(([l,c])=>m.jsx("button",{className:"tab"+(n===l?" on":""),onClick:()=>i(l),children:c},l)),m.jsx("div",{className:"spacer"}),n!=="ground"&&m.jsxs(m.Fragment,{children:[m.jsxs("span",{className:"seg",title:"Earth rendering: map look or realistic textures (assets/ day, night lights, clouds)",children:[m.jsx("button",{className:D.settings.realistic?"":"on",onClick:()=>jt({realistic:!1}),children:"MAP"}),m.jsx("button",{className:D.settings.realistic?"on":"",onClick:()=>jt({realistic:!0}),children:"REALISTIC"})]}),D.settings.realistic&&m.jsx("button",{className:"chip"+(D.settings.clouds?" on":""),title:"Cloud layer",onClick:()=>jt({clouds:!D.settings.clouds}),children:"CLOUDS"}),D.settings.realistic&&Fi.state==="missing"&&m.jsx("span",{className:"vt-note",title:`Not found in assets/: ${Fi.missing.join(", ")}`,children:"textures missing in assets/ – current look"}),D.settings.realistic&&Fi.state==="ok"&&Fi.missing.length>0&&m.jsxs("span",{className:"vt-note",title:Fi.missing.join(", "),children:[Fi.missing.length," texture(s) missing"]}),D.settings.realistic&&Fi.state==="loading"&&m.jsx("span",{className:"vt-note dim",children:"loading textures…"})]}),(n==="orbit"||n==="satellite")&&m.jsx("button",{className:"chip"+(D.fieldLines?" on":""),title:"Geomagnetic field lines",onClick:()=>Hi({fieldLines:!D.fieldLines}),children:"B FIELD"}),n==="satellite"&&m.jsxs(m.Fragment,{children:[m.jsx("span",{className:"vt-label",children:"OVERLAY"}),m.jsx("select",{className:"vt-select",value:D.overlay,onChange:l=>Hi({overlay:l.target.value}),children:kP.map(([l,c])=>m.jsx("option",{value:l,children:c},l))}),D.overlay==="temp"&&m.jsxs("span",{className:"seg",title:"Relative: colours span the current min..max. Absolute: each part coloured within its own operating limits (0 = min, 1 = max).",children:[m.jsx("button",{className:D.tempAbsolute?"":"on",onClick:()=>Wg(!1),children:"REL"}),m.jsx("button",{className:D.tempAbsolute?"on":"",onClick:()=>Wg(!0),children:"ABS"})]}),m.jsx("button",{className:"chip"+(D.xray||D.overlay!=="none"?" on":""),title:"Translucent shell, internal blocks visible (always on with an overlay)",onClick:()=>Hi({xray:!D.xray}),children:"X-RAY"})]}),n==="satellite"&&m.jsxs("span",{className:"seg",title:"BODY: camera turns with the satellite. STABLE: camera fixed in the orbit frame (velocity right, zenith up), the satellite rotates in front of it.",children:[m.jsx("button",{className:D.settings.satStable?"":"on",onClick:()=>jt({satStable:!1}),children:"BODY"}),m.jsx("button",{className:D.settings.satStable?"on":"",onClick:()=>jt({satStable:!0}),children:"STABLE"})]}),n==="camera"&&m.jsx(jP,{}),n==="orbit"&&m.jsx("button",{className:"chip"+(s?" on":""),onClick:()=>r(!s),children:"FOLLOW SAT"})]}),m.jsx("div",{className:"view-host",ref:t,onMouseMove:l=>{const c=l.currentTarget.getBoundingClientRect(),h=D.settings.uiScale;o({x:(l.clientX-c.left)/h,y:(l.clientY-c.top)/h})},onMouseLeave:()=>o(null)}),n==="satellite"&&a&&D.hovered&&m.jsx(XP,{id:D.hovered,x:a.x,y:a.y}),n==="orbit"&&m.jsx(zP,{}),n==="satellite"&&m.jsx(HP,{}),n==="satellite"&&D.overlay!=="none"&&m.jsx(GP,{}),n==="ground"&&m.jsx("div",{className:"view-overlay",children:m.jsx(IP,{})}),n==="camera"&&m.jsx(VP,{})]})}function _m({title:t,children:e}){const[n,i]=ye.useState(!0);return D.settings.showHud?m.jsxs("div",{className:"hud"+(n?"":" closed"),children:[m.jsxs("div",{className:"hud-title",onClick:()=>i(!n),title:"Collapse / expand",children:[t," ",m.jsx("span",{children:n?"▾":"▸"})]}),n&&e]}):null}function zP(){return Ot(),m.jsxs(_m,{title:"ORBIT",children:[m.jsx(Dt,{k:"Altitude",v:`${et(me("orbit.alt")/1e3)} km`,tip:"Geodetic altitude (orbit.alt)"}),m.jsx(Dt,{k:"Lat / lon",v:`${(me("orbit.lat")*at).toFixed(1)}° ${(me("orbit.lon")*at).toFixed(1)}°`,tip:"Sub-satellite point (orbit.lat, orbit.lon)"}),m.jsx(Dt,{k:"Inclination",v:`${(me("orbit.inc")*at).toFixed(2)}°`,tip:"Osculating inclination (orbit.inc)"}),m.jsx(Dt,{k:"Beta angle",v:`${(me("env.beta")*at).toFixed(0)}°`,tip:"Angle between the Sun and the orbit plane (env.beta)"}),m.jsx(Dt,{k:"Local time",v:`${et(me("env.lst")/3600)} h`,tip:"Mean local solar time below the satellite (env.lst)"}),m.jsx(Dt,{k:"Period",v:`${et(me("orbit.period")/60)} min`,tip:"Orbital period (orbit.period)"}),m.jsxs("div",{className:"hud-legend",children:[m.jsxs("span",{children:[m.jsx("i",{style:{background:"#ffb347"}}),"SC / GS"]}),m.jsxs("span",{children:[m.jsx("i",{style:{background:"#5ad1e6"}}),"TRACK"]}),m.jsxs("span",{children:[m.jsx("i",{style:{background:Yy()}}),"LINK"]}),D.fieldLines&&m.jsxs("span",{children:[m.jsx("i",{style:{background:"#9dff6a"}}),"B"]})]})]})}const pc=(t,e)=>t?t.map(e).join(" "):"—";function HP(){var a,o;Ot();const t=bt("att.q_bi"),e=bt("att.w_b"),n=bt("adcs.mtq_dipole"),i=bt("att.tau_mtq"),s=((o=(a=D.channels.get("adcs.mode"))==null?void 0:a.enum)==null?void 0:o[Math.round(me("adcs.mode"))])??"—",r=bt("att.b_b");return m.jsxs(_m,{title:"ATTITUDE",children:[m.jsx(ch,{id:"att.model",label:"Model",tip:"att.model: ideal = attitude follows the target exactly; dynamic = rigid-body dynamics with magnetorquers"}),m.jsx(ch,{id:"adcs.mode",label:"ADCS mode",tip:"adcs.mode: commanded ADCS mode (live); the list comes from the parameter's options"}),m.jsx(ch,{id:"adcs.detumble_next",label:"After detumble",tip:"adcs.detumble_next: mode entered automatically when detumble completes (stay = keep detumbling)"}),m.jsx(eS,{compact:!0}),m.jsx(Dt,{k:"Active mode",v:s,tip:"adcs.mode channel: the mode the ADCS is running (can differ after an automatic transition)"}),m.jsx(Dt,{k:"Rotation rate",v:`${et(me("att.rate")*at)} °/s`,tip:"att.rate: magnitude of the body angular rate (truth)"}),m.jsx(Dt,{k:"  x y z",v:pc(e,l=>(l*at).toFixed(2)),tip:"att.w_b: body angular rate per axis, °/s (cyan arcs)"}),m.jsx(Dt,{k:"Pointing error",v:`${et(me("adcs.point_err")*at)}°`,tip:"adcs.point_err: angle between the mode's primary axis and its target (0 in off/detumble)"}),m.jsx(Dt,{k:"MTQ torque",v:pc(i,l=>et(l*1e6,3)),tip:"att.tau_mtq: magnetorquer torque per body axis, µN·m (orange arcs; half circle = maximum m_max·|B|)"}),m.jsx(Dt,{k:"MTQ dipole",v:pc(n,l=>et(l*1e3,3)),tip:"adcs.mtq_dipole: commanded magnetic moment per axis, mA·m²"}),r&&m.jsx(Dt,{k:"Field |B|",v:`${et(Math.hypot(r[0],r[1],r[2])*1e6)} µT`,tip:"att.b_b: geomagnetic field strength at the satellite"}),m.jsx(Dt,{k:"Sunlight",v:`${(me("env.sun_fraction")*100).toFixed(0)} %`,tip:"env.sun_fraction: visible part of the solar disc"}),m.jsx(Dt,{k:"Attitude",v:pc(t,l=>l.toFixed(2)),tip:"att.q_bi: quaternion w x y z rotating body vectors into the inertial frame"}),m.jsxs("div",{className:"hud-legend",children:[m.jsxs("span",{children:[m.jsx("i",{style:{background:"#ffc14d"}}),"SUN"]}),m.jsxs("span",{children:[m.jsx("i",{style:{background:"#5ad1e6"}}),"NADIR / ω"]}),m.jsxs("span",{children:[m.jsx("i",{style:{background:"#d98cff"}}),"VEL"]}),m.jsxs("span",{children:[m.jsx("i",{style:{background:"#ff7a3d"}}),"τ MTQ"]}),m.jsxs("span",{children:[m.jsx("i",{style:{background:Yy()}}),"LINK"]})]})]})}function GP(){Ot();const t=Qy;return m.jsxs("div",{className:"legend",children:[m.jsxs("div",{className:"legend-title",children:[t.label," ",t.unit&&m.jsxs("span",{className:"dim",children:["[",t.unit,"]"]})]}),m.jsx("div",{className:"legend-bar",style:{background:pP(t.map)}}),m.jsx("div",{className:"legend-ticks num",children:[0,.25,.5,.75,1].map(e=>m.jsx("span",{children:et(t.min+e*(t.max-t.min),3)},e))}),m.jsx("div",{className:"legend-note dim",children:"grey = no value for that part"})]})}function VP(){var l;Ot();const t=bt("att.nadir_b"),e=bt("att.sun_b"),n=(((l=D.params.get("camera.fov_h"))==null?void 0:l.value)??0)*at,i=t?Math.acos(Math.max(-1,Math.min(1,t[2])))*at:NaN,s=e?Math.acos(Math.max(-1,Math.min(1,e[2])))*at:NaN,r=bt("orbit.r_eci"),a=r?Math.asin(6378.137/(Math.hypot(r[0],r[1],r[2])/1e3))*at:NaN,o=me("gs.in_view")>.5;return m.jsxs(m.Fragment,{children:[m.jsxs(_m,{title:"CAMERA",children:[m.jsx(Dt,{k:"Field of view",v:`${n.toFixed(0)}°`,tip:"camera.fov_h: horizontal field of view (edit on the Camera entity)"}),m.jsx(Dt,{k:"Off nadir",v:`${i.toFixed(0)}°`,tip:"Angle between the boresight (+Z) and nadir"}),m.jsx(Dt,{k:"Earth disc",v:`${(a*2).toFixed(0)}° wide`,tip:"Angular diameter of the Earth from this altitude"}),m.jsx(Dt,{k:"Sun angle",v:`${s.toFixed(0)}°${s<n/2&&me("env.sun_fraction")>0?" IN FOV":""}`,tip:"Angle between the boresight and the Sun"}),m.jsx(Dt,{k:"Light",v:["SUNLIT","PENUMBRA","UMBRA"][Math.round(me("env.eclipse"))]??"—",tip:"env.eclipse"}),o&&m.jsx(Dt,{k:"Link margin",v:`${et(me("comms.margin"))} dB`,tip:"comms.margin: downlink margin (link line colour)"}),m.jsx("div",{className:"hud-legend",children:m.jsx("span",{className:"dim",children:"view along +Z, +Y up"})})]}),m.jsx(WP,{}),m.jsx("div",{className:"cam-reticle"})]})}function WP(){var a;if(Ot(),!D.settings.showHud)return null;const t=bt("att.w_b")??[0,0,0],e=bt("att.tau_mtq")??[0,0,0],n=bt("att.b_b"),i=(((a=D.params.get("adcs.mtq_dipole"))==null?void 0:a.value)||.05)*(n?Math.hypot(n[0],n[1],n[2]):0),s=D.settings.rateFull*Math.PI/180,r=(o,l,c,h)=>{const d=Math.max(-1,Math.min(1,isFinite(l)?l:0));if(Math.abs(d)<.005)return null;const u=-Math.PI/2,f=u+Math.PI*d,v=p=>`${30+o*Math.cos(p)},${30+o*Math.sin(p)}`,y=Math.abs(f-u)>Math.PI?1:0,g=d>0?1:0;return m.jsxs("g",{children:[m.jsx("path",{d:`M${v(u)} A${o},${o} 0 ${y} ${g} ${v(f)}`,stroke:c,strokeWidth:2.5,fill:"none"}),m.jsx("circle",{cx:30+o*Math.cos(f),cy:30+o*Math.sin(f),r:3,fill:c})]},h)};return m.jsx("div",{className:"arc-gadget",title:`Body rate (cyan, half circle = ${D.settings.rateFull} °/s, Settings) and magnetorquer torque (orange, half circle = m_max·|B|) per body axis. Sense: right-hand rule about the axis.`,children:[0,1,2].map(o=>m.jsxs("div",{className:"arc-cell",children:[m.jsxs("svg",{viewBox:"0 0 60 60",width:56,height:56,children:[m.jsx("circle",{cx:30,cy:30,r:22,stroke:"#1d272e",fill:"none"}),m.jsx("circle",{cx:30,cy:30,r:14,stroke:"#1d272e",fill:"none"}),r(22,t[o]/s,"#5ad1e6","w"),r(14,i>0?e[o]/i:0,"#ff7a3d","t"),m.jsx("text",{x:30,y:34,textAnchor:"middle",fill:"#c9d4da",fontSize:11,children:"XYZ"[o]})]}),m.jsxs("div",{className:"num",children:[(t[o]*at).toFixed(2),"°/s"]}),m.jsxs("div",{className:"num",style:{color:"#ff9a5d"},children:[et(e[o]*1e6,3)," µN·m"]})]},o))})}function ch({id:t,label:e,tip:n}){const i=D.params.get(t);return!i||!i.options?null:m.jsxs("div",{className:"hud-row hud-ctl",title:n,children:[m.jsx("span",{children:e}),m.jsx("select",{value:String(i.value),onChange:s=>wi.setParam(t,s.target.value),children:i.options.map(s=>m.jsx("option",{value:s,children:s},s))})]})}function Dt({k:t,v:e,tip:n}){return m.jsxs("div",{className:"hud-row",title:n,children:[m.jsx("span",{children:t}),m.jsx("b",{className:"num",children:e})]})}function eS({compact:t=!1}){var r;Ot();const e=["x","y","z"].map(a=>D.params.get(`adcs.manual_${a}`));if(e.every(a=>!a))return null;const n=D.params.get("adcs.mode"),i=!!((r=n==null?void 0:n.options)!=null&&r.includes("manual")),s=a=>/neg|minus|-/.test(a)?"−":/pos|plus|\+/.test(a)?"+":a==="off"?"0":a;return m.jsxs("div",{className:"mtq-sw"+(t?" compact":""),title:"Manual magnetorquer override per body axis (negative / off / positive); active in ADCS mode 'manual'",children:[e.map((a,o)=>a&&m.jsxs("div",{className:"mtq-row",children:[m.jsxs("span",{children:["MTQ ","XYZ"[o]]}),m.jsx("span",{className:"seg",children:(a.options??[]).map(l=>m.jsx("button",{className:a.value===l?"on":"",title:l,onClick:()=>wi.setParam(a.id,l),children:s(l)},l))})]},o)),i&&m.jsx("button",{className:"chip"+(n.value==="manual"?" on":""),onClick:()=>wi.setParam("adcs.mode","manual"),title:"Set adcs.mode = manual so the switches drive the torquers",children:"MANUAL MODE"})]})}function jP(){const[t,e]=ye.useState(null),n=async()=>{try{const i=await Tn("POST","/api/ops/command",{command:"take_image",args:{product:"thumb",count:1},exec_met:null,via:"direct"});e(`command #${i.id} sent`)}catch(i){e(`failed: ${i.message}`)}setTimeout(()=>e(null),4e3)};return m.jsxs(m.Fragment,{children:[t&&m.jsx("span",{className:"vt-note",children:t}),m.jsx("button",{className:"chip take-pic",onClick:n,title:"Send take_image (thumbnail, 1) directly through the ops API",children:"◉ TAKE A PICTURE"})]})}function XP({id:t,x:e,y:n}){const i=D.entities.get(t);if(!i)return null;const s=JE(t),r=[...D.channels.values()].find(o=>o.id.startsWith("thermal.t.")&&o.entity===t),a=s!=null&&s.temp?me(s.temp):r?me(r.id):NaN;return m.jsxs("div",{className:"hoverbox",style:{left:e+16,top:n+8},children:[m.jsx("div",{className:"hb-name",children:i.name}),isFinite(a)&&m.jsxs("div",{children:[m.jsx("span",{children:"Temp"}),m.jsxs("b",{className:"num",children:[(a-273.15).toFixed(1)," °C"]})]}),s&&m.jsxs("div",{children:[m.jsx("span",{children:"Power"}),m.jsxs("b",{className:"num "+(s.power>5e-4?"pos":s.power<-5e-4?"neg":""),children:[s.power>5e-4?"+":"",et(s.power*1e3)," mW"]})]}),s&&m.jsxs("div",{children:[m.jsx("span",{children:"State"}),m.jsxs("b",{children:[s.state,s.aux?` · ${s.aux}`:""]})]})]})}function $P(){Ot();const t=D.selected,e=D.entities.get(t);if(!e)return m.jsx("div",{className:"inspector",children:m.jsx("div",{className:"panel-title",children:"INSPECTOR"})});const n=[...D.params.values()].filter(h=>h.entity===t),i=new Map;for(const h of n)i.has(h.group)||i.set(h.group,[]),i.get(h.group).push(h);const s=[...D.channels.values()].filter(h=>h.entity===t&&h.group!=="internal"),r=e.parent?D.entities.get(e.parent):null,a=n.some(h=>h.restart_required),o=n.filter(vr).length,l=m.jsxs(m.Fragment,{children:[m.jsxs("div",{className:"section-title",children:["PARAMETERS ",m.jsx("span",{className:"dim",children:n.length})]}),n.length===0&&m.jsx("div",{className:"empty",children:"No parameters."}),[...i.entries()].map(([h,d])=>m.jsxs("div",{className:"pgroup",children:[m.jsx("div",{className:"pgroup-name",children:h}),d.map(u=>m.jsx(tS,{p:u},u.id))]},h)),a&&m.jsx("button",{className:"btn wide accent",onClick:()=>wi.restart(),title:"Restart the mission (MET 0) using the current parameter values",children:"RESTART MISSION WITH THESE VALUES"})]}),c=m.jsxs(m.Fragment,{children:[m.jsxs("div",{className:"section-title",children:["TELEMETRY ",m.jsx("span",{className:"dim",children:s.length})]}),s.length===0&&m.jsx("div",{className:"empty",children:"No channels on this entity."}),m.jsx("table",{className:"tm-table",children:m.jsx("tbody",{children:s.map(h=>m.jsx(ZP,{c:h},h.id))})})]});return m.jsxs("div",{className:"inspector",children:[m.jsxs("div",{className:"panel-title insp-title",children:["INSPECTOR",m.jsxs("span",{className:"seg",title:"Truth vs ground knowledge (GROUND dims truth-only channels)",children:[m.jsx("button",{className:D.truthView?"on":"",onClick:()=>Vg(!0),children:"TRUTH"}),m.jsx("button",{className:D.truthView?"":"on",onClick:()=>Vg(!1),children:"GROUND"})]})]}),m.jsxs("div",{className:"insp-head",children:[m.jsx("div",{className:"insp-name",children:e.name}),m.jsxs("div",{className:"insp-meta",children:[m.jsx("span",{className:"tag",children:e.kind}),m.jsx("span",{className:"mono dim",children:e.id}),r&&m.jsxs("span",{className:"dim",children:["in ",r.name]}),o>0&&m.jsxs("span",{className:"tag mod",title:"Parameters differing from the default config",children:[o," MODIFIED"]})]}),e.description&&m.jsx("div",{className:"insp-desc",children:e.description}),m.jsx(KP,{id:t}),m.jsx(qP,{id:t}),t==="adcs"&&m.jsx(eS,{})]}),D.settings.telemetryFirst?m.jsxs(m.Fragment,{children:[c,l]}):m.jsxs(m.Fragment,{children:[l,c]})]})}const vr=t=>JSON.stringify(t.value)!==JSON.stringify(t.default),YP={vat:{param:"vat.manual",label:"THRUSTER",state:()=>`${me("eps.load_vat.p_batt")>1e-4?"firing":"idle"} · ${me("ops.vat_pulses").toFixed(0)} pulses · ΔV ${et(me("ops.vat_dv")*1e3)} mm/s`},battery:{param:"battery.heater_mode",label:"HEATER",state:()=>`${me("thermal.heater_on")>.5?"ON":"OFF"} · ${et(me("eps.load_heater.p_batt")*1e3)} mW`}};function qP({id:t}){const e=YP[t],n=e&&D.params.get(e.param);return!e||!n||!n.options?null:m.jsxs("div",{className:"panel-ctl override",children:[m.jsx("span",{className:"dim",children:e.label}),m.jsx("span",{className:"seg big",title:n.description,children:n.options.map(i=>m.jsx("button",{className:n.value===i?"on ov-"+i:"",onClick:()=>wi.setParam(n.id,i),children:i.toUpperCase()},i))}),m.jsx("span",{className:"mono rsmall",children:e.state()})]})}function KP({id:t}){var l;const e=D.params.get(`${t}.enabled`);if(!e||!(t.startsWith("face.")||t.startsWith("wing.")))return null;const n=t.replace(".","_").replace(/^face_/,""),i=t.startsWith("wing.")?[`eps.panel_${n}_outer.p_out`,`eps.panel_${n}_inner.p_out`]:[`eps.panel_${n}.p_out`],s=String(((l=D.params.get(`${t}.mppt`))==null?void 0:l.value)??""),r=s.replace("mppt.",""),a=c=>et(me(c)*1e3),o=i.reduce((c,h)=>c+(me(h)||0),0);return m.jsxs("div",{className:"panel-ctl",children:[m.jsx("button",{className:"bigtoggle"+(e.value?" on":""),onClick:()=>wi.setParam(e.id,!e.value),title:"Connect / disconnect this panel from its MPPT",children:e.value?"● PANEL ON":"○ PANEL OFF"}),m.jsxs("div",{className:"panel-pw",children:[m.jsxs("div",{children:[m.jsx("span",{className:"dim",children:"panel"})," ",m.jsx("b",{className:"num",children:et(o*1e3)})," ",m.jsx("span",{className:"dim",children:"mW"})]}),i.length>1&&m.jsxs("div",{className:"dim num",children:["outer ",a(i[0])," · inner ",a(i[1])," mW"]}),s&&D.channels.has(`eps.mppt_${r}.p_out`)&&m.jsxs("div",{children:[m.jsx("span",{className:"dim",children:s})," in ",m.jsx("b",{className:"num",children:a(`eps.mppt_${r}.p_in`)})," → out"," ",m.jsx("b",{className:"num",children:a(`eps.mppt_${r}.p_out`)})," ",m.jsx("span",{className:"dim",children:"mW"})]})]})]})}function tS({p:t,showEntity:e=!1}){var h;const[n,i]=ye.useState(null),[s,r]=ye.useState(null);ye.useEffect(()=>i(null),[t.rev]);const a=async d=>{const u=await wi.setParam(t.id,d);r(u.ok?null:u.error??"error"),u.ok&&i(null)},o=t.min!==null&&t.max!==null&&(t.type==="float"||t.type==="int"||t.type==="vec")?`${+jo(t.min,t.scale,t.offset).toPrecision(3)} … ${+jo(t.max,t.scale,t.offset).toPrecision(3)}`:"",l=vr(t);let c;if(t.type==="bool")c=m.jsx("button",{className:"toggle"+(t.value?" on":""),onClick:()=>a(!t.value),children:t.value?"ON":"OFF"});else if(t.type==="enum")c=m.jsx("select",{value:String(t.value),onChange:d=>a(d.target.value),children:(h=t.options)==null?void 0:h.map(d=>m.jsx("option",{value:d,children:d},d))});else{const d=n??yd(t),u=()=>{if(t.type==="str")return d;if(t.type==="vec"){const v=d.split(/[,\s]+/).filter(Boolean).map(Number);return v.some(isNaN)?null:v.map(y=>$g(y,t.scale,t.offset))}const f=Number(d);return isNaN(f)?null:t.type==="int"?Math.round(f):$g(f,t.scale,t.offset)};c=m.jsx("input",{className:"pinput"+(n!==null?" dirty":""),value:d,spellCheck:!1,onChange:f=>i(f.target.value),onKeyDown:f=>{if(f.key==="Enter"){const v=u();v===null?r("not a number"):a(v)}else f.key==="Escape"&&(i(null),r(null))},onBlur:()=>{if(n!==null){const f=u();f!==null&&a(f)}}})}return m.jsxs("div",{className:"prow"+(l?" modified":""),title:`${t.id}
${t.description}`,children:[m.jsxs("div",{className:"prow-top",children:[m.jsx("span",{className:"pkey",title:`${Zg(t)}
${t.id}
${t.description}`,children:e&&D.naming==="id"?t.id:Zg(t)}),l&&m.jsx("span",{className:"tag mod",title:`Modified; default ${yd(t,t.default)}`,children:"MOD"}),t.assumed&&m.jsx("span",{className:"tag warn",title:"ASSUMED placeholder value",children:"ASSUMED"}),t.restart_required&&m.jsx("span",{className:"tag",title:"Applies on mission restart",children:"RESTART"}),l&&m.jsx("button",{className:"reset",title:`Reset to default (${yd(t,t.default)})`,onClick:()=>a(t.default),children:"↺"})]}),m.jsxs("div",{className:"prow-ctl",children:[c,m.jsx("span",{className:"unit",children:t.display_unit!=="-"?t.display_unit:""})]}),m.jsxs("div",{className:"prow-foot",children:[m.jsx("span",{className:"pdesc",children:D.naming==="name"?t.id:t.description}),m.jsx("span",{className:"plim",children:o})]}),s&&m.jsx("div",{className:"perr",children:s})]})}function ZP({c:t}){const e=bt(t.id)??[],n=!D.truthView&&t.truth_only,i=D.chartChannels.includes(t.id),s=()=>{const a=D.chartChannels;uf(i?a.filter(o=>o!==t.id):[...a,t.id].slice(-8))},r=t.size===1?Ba(t.id,e[0]):0;return m.jsxs("tr",{className:(n?"dimmed ":"")+Ou(r),title:`${t.id}
${t.description}${t.truth_only?`
(truth only)`:""}`,children:[m.jsxs("td",{className:"tm-name",title:`${hf(t,t.id)}
${t.id}
${t.description}`,children:[hf(t,t.id,!0),t.truth_only&&m.jsx("span",{className:"truth",children:"T"})]}),m.jsx("td",{className:"tm-val num",children:t.size===1?Yg(t,e[0]):m.jsx("span",{className:"vec",children:e.map((a,o)=>{var l;return m.jsxs("span",{children:[m.jsx("i",{children:((l=t.labels)==null?void 0:l[o])??o}),Yg(t,a)]},o)})})}),m.jsx("td",{className:"tm-unit",children:t.kind==="float"&&t.display_unit!=="-"?t.display_unit:""}),m.jsx("td",{children:t.size===1&&t.kind!=="enum"&&m.jsx("button",{className:"chart-btn"+(i?" on":""),title:"Plot in strip chart",onClick:s,children:"∿"})})]})}const uh=[1,2,5,10,15,30,60,120,300,600,900,1800,3600,7200,10800,21600,43200,86400,2*86400,5*86400,10*86400,30*86400];function ip(t,e){const n=Math.round(t),i=n<0?"-":"",s=Math.abs(n),r=Math.floor(s/86400),a=Math.floor(s%86400/3600),o=Math.floor(s%3600/60),l=s%60,c=h=>String(h).padStart(2,"0");return e>=86400?`${i}${r}d`:e>=60?`${i}${r?r+"d ":""}${c(a)}:${c(o)}`:`${i}${c(a)}:${c(o)}:${c(l)}`}function JP(t,e,n=4){const i=e-t;if(!(i>0))return[t];const s=i/n,r=10**Math.floor(Math.log10(s)),a=s/r,o=(a<1.5?1:a<3?2:a<7?5:10)*r,l=[];for(let c=Math.ceil(t/o)*o;c<=e+o*1e-9;c+=o)l.push(Math.abs(c)<o*1e-9?0:c);return l}function dh(t,e,n){let i=0,s=e;for(;i<s;){const r=i+s>>1;t[r]<n?i=r+1:s=r}return i}function nS(t,e,n,i){const l=Math.max(10,e-54-12),c=i.x1-i.x0||1,h=_=>54+(_-i.x0)/c*l;t.clearRect(0,0,e,n),t.fillStyle=i.bg??"#07090b",t.fillRect(0,0,e,n),t.font="10px ui-monospace, Consolas, monospace";const d=new Map;for(const _ of i.traces){const S=_.lane??_.unit;d.has(S)||d.set(S,[]),d.get(S).push(_)}const u=Math.max(1,d.size),f=(n-4-20)/u,v=(_,S,w,M)=>{if(_){t.fillStyle=S;for(const E of _){if(E.x1<i.x0||E.x0>i.x1)continue;const x=Math.max(54,h(E.x0)),T=Math.min(54+l,h(E.x1));t.fillRect(x,w,Math.max(1,T-x),M)}}};v(i.eclipse,"rgba(70,90,170,0.16)",4,n-4-20),v(i.pass,"rgba(123,216,143,0.13)",4,n-4-20);let y=uh[uh.length-1];for(const _ of uh)if(c/_<=Math.max(3,l/110)){y=_;break}t.textAlign="center";for(let _=Math.ceil(i.x0/y)*y;_<=i.x1;_+=y){const S=Math.round(h(_))+.5;t.strokeStyle="#141c22",t.beginPath(),t.moveTo(S,4),t.lineTo(S,n-20),t.stroke(),t.fillStyle="#5c6c75",t.fillText((i.xFmt??ip)(_,y),S,n-6)}i.xTitle&&(t.textAlign="left",t.fillStyle="#3b4a53",t.fillText(i.xTitle,4,n-6));const g=i.hoverPx!=null&&i.hoverPx>=54&&i.hoverPx<=54+l?i.x0+(i.hoverPx-54)/l*c:null;let p=0;for(const[_,S]of d){const w=4+p*f;p++;let M=1/0,E=-1/0;for(const L of S){const k=Math.max(0,dh(L.x,L.n,i.x0)-1);for(let F=k;F<L.n&&!(L.x[F]>i.x1);F++){const G=L.y[F];isFinite(G)&&(G<M&&(M=G),G>E&&(E=G))}if(i.showLimits)for(const[F]of L.limits??[])M=Math.min(M,F),E=Math.max(E,F)}isFinite(M)||(M=0,E=1),E-M<1e-9&&(E+=Math.max(.5,Math.abs(E)*.05),M-=Math.max(.5,Math.abs(M)*.05));const x=(E-M)*.08;M-=x,E+=x;const T=f-22,U=w+16,C=L=>U+(1-(L-M)/(E-M))*T;t.strokeStyle="#1c252b",t.beginPath(),t.moveTo(0,w+f-.5),t.lineTo(e,w+f-.5),t.stroke(),t.textAlign="right";const O=JP(M,E,Math.max(2,Math.floor(T/28))),H=O.length>1?O[1]-O[0]:1,z=Math.max(0,Math.min(6,-Math.floor(Math.log10(H)+1e-9)));t.strokeStyle="#0e1418";for(let L=(O[0]??M)-H;L<=E;L+=H/5){if(L<M)continue;const k=Math.round(C(L))+.5;t.beginPath(),t.moveTo(54,k),t.lineTo(54+l,k),t.stroke()}for(const L of O){const k=Math.round(C(L))+.5;t.strokeStyle="#131a1f",t.beginPath(),t.moveTo(54,k),t.lineTo(54+l,k),t.stroke(),t.fillStyle="#5c6c75",t.fillText(Math.abs(L)>=1e5||L!==0&&Math.abs(L)<1e-4?L.toExponential(1):L.toFixed(z),49,k+3)}t.save(),t.translate(10,U+T/2),t.rotate(-Math.PI/2),t.textAlign="center",t.fillStyle="#7f8f98",t.fillText(_&&_!=="-"?_:"",0,0),t.restore();const P=[];for(const L of S)for(const k of L.limits??[])P.some(F=>F[0]===k[0])||P.push(k);for(const[L,k,F]of P){if(L<M||L>E)continue;const G=Math.round(C(L))+.5;t.strokeStyle=F===2?"rgba(255,107,107,0.8)":"rgba(255,179,71,0.7)",t.setLineDash(F===2?[6,4]:[2,4]),t.beginPath(),t.moveTo(54,G),t.lineTo(54+l,G),t.stroke(),t.setLineDash([]),t.textAlign="left",t.fillStyle=t.strokeStyle,t.fillText(`${k} ${+L.toPrecision(3)}`,54+l-70,G-3)}t.save(),t.beginPath(),t.rect(54,U-2,l,T+4),t.clip();const W=L=>{t.beginPath();let k=!1;const F=Math.max(0,dh(L.x,L.n,i.x0)-1);let G=0;for(let Z=F;Z<L.n;Z++){const se=L.y[Z],Re=h(L.x[Z]);if(!isFinite(se)){k=!1;continue}const K=C(se);if(k?(L.step&&t.lineTo(Re,G),t.lineTo(Re,K)):(t.moveTo(Re,K),k=!0),G=K,L.x[Z]>i.x1)break}};for(const L of S){t.strokeStyle=L.color,t.lineWidth=1.3,t.setLineDash(L.dashed?[5,3]:[]),W(L),t.stroke();const k=(L.limits??[]).filter(F=>F[2]===2).map(F=>F[0]).sort((F,G)=>F-G);if(k.length>=2)for(const[F,G]of[[U-2,C(k[k.length-1])],[C(k[0]),U+T+2]])G<=F||(t.save(),t.beginPath(),t.rect(54,F,l,G-F),t.clip(),t.strokeStyle="#ff4d4d",t.lineWidth=2.2,W(L),t.stroke(),t.restore());else k.length===1&&(t.save(),t.beginPath(),t.rect(54,C(k[0]),l,U+T+2-C(k[0])),t.clip(),t.strokeStyle="#ff4d4d",t.lineWidth=2.2,W(L),t.stroke(),t.restore())}t.setLineDash([]),t.restore();let Y=58;t.textAlign="left";for(const L of S){let k=NaN;if(L.n)if(g!==null){const G=Math.min(L.n-1,dh(L.x,L.n,g)),Z=G>0&&Math.abs(L.x[G-1]-g)<Math.abs(L.x[G]-g)?G-1:G;k=L.y[Z]}else k=L.y[L.n-1];const F=`${L.label} ${et(k)}`;t.fillStyle=L.color,t.fillRect(Y,w+6,10,L.dashed?1:2),t.fillStyle="#c9d4da",t.fillText(F,Y+13,w+11),Y+=t.measureText(F).width+26}}if(g!==null){const _=Math.round(h(g))+.5;t.strokeStyle="rgba(255,179,71,0.6)",t.beginPath(),t.moveTo(_,4),t.lineTo(_,n-20),t.stroke(),t.fillStyle="#0b0f12";const S=(i.xFmt??ip)(g,1),w=t.measureText(S).width+8;t.fillRect(_-w/2,n-20+2,w,14),t.fillStyle="#ffb347",t.textAlign="center",t.fillText(S,_,n-6)}return{L:54,R:12,PW:l,x0:i.x0,x1:i.x1}}function Mv(t,e,n){const i=[];let s=null;for(let r=0;r<e;r++){const a=n(r);a&&s===null&&(s=t[r]),!a&&s!==null&&(i.push({x0:s,x1:t[r]}),s=null)}return s!==null&&e&&i.push({x0:s,x1:t[e-1]}),i}const En=["#5ad1e6","#ffb347","#7bd88f","#d98cff","#ff8a80","#e6e65a","#8fa6ff","#f2a2c0","#9de0c8","#c9a37a"];function QP(t,e,n="text/csv"){const i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e],{type:n})),i.download=t,document.body.appendChild(i),i.click(),setTimeout(()=>{URL.revokeObjectURL(i.href),i.remove()},1e3)}const eN=[["2m",120],["10m",600],["1h",3600],["6h",21600],["1d",86400],["all",1/0]];function hh(t){const e=t.match(/^(.*)\[(\d+)\]$/);return e?{base:e[1],k:+e[2]}:{base:t,k:0}}function Ev(t){const e=D.history,n=e.len,i=new Float64Array(n),s=new Int32Array(n);let r=0;return Wx((o,l)=>{i[r]=l,s[r]=o,r++},t),{x:i,n:r,col:(o,l,c)=>{const h=new Float32Array(r),d=e.v[o];for(let u=0;u<r;u++)h[u]=d[s[u]]*l+c;return h},idx:s}}function tN(){Ot();const[t,e]=ye.useState(3600),[n,i]=ye.useState(!0),[s,r]=ye.useState(!1),a=ye.useRef(null),o=ye.useRef(null),l=ye.useRef({win:t,limits:n,utc:s});l.current={win:t,limits:n,utc:s};const c=[...D.channels.values()].filter(u=>u.size===1&&u.kind!=="enum"&&u.group!=="internal"),h=new Map;for(const u of c){const f=u.id.split(".")[0];h.has(f)||h.set(f,[]),h.get(f).push(u)}ye.useEffect(()=>{let u=0,f=0;const v=y=>{if(u=requestAnimationFrame(v),y-f<120)return;f=y;const g=a.current;if(!g)return;const p=window.devicePixelRatio||1,_=g.clientWidth,S=g.clientHeight;if(!_||!S)return;(g.width!==_*p||g.height!==S*p)&&(g.width=_*p,g.height=S*p);const w=g.getContext("2d");w.setTransform(p,0,0,p,0,0);const M=D.history,{win:E,limits:x,utc:T}=l.current;if(!M.len){w.clearRect(0,0,_,S);return}const U=M.met[(M.head-1+M.met.length)%M.met.length];let C=U-E;if(!isFinite(C)){let k=U;Wx((F,G)=>{G<k&&(k=G)}),C=k}const O=Ev(C),H=[];D.chartChannels.forEach((k,F)=>{const{base:G,k:Z}=hh(k),se=D.channels.get(G);se&&H.push({label:Kg(k),color:En[F%En.length],unit:se.kind==="bool"?"on/off":se.display_unit,x:O.x,y:O.col(se.offset+Z,se.scale,se.disp_offset),n:O.n,limits:VE(G),step:se.kind==="bool"})});const z=D.channels.get("env.eclipse"),P=D.channels.get("gs.in_view"),W=z?O.col(z.offset,1,0):null,Y=P?O.col(P.offset,1,0):null,L=D.state?D.state.t-D.state.met:0;nS(w,_,S,{x0:C,x1:U,traces:H,showLimits:x,hoverPx:o.current,bg:D.settings.barOpacity>0?"rgba(7,9,11,0.15)":void 0,eclipse:W?Mv(O.x,O.n,k=>W[k]>.5):[],pass:Y?Mv(O.x,O.n,k=>Y[k]>.5):[],xFmt:T?(k,F)=>bn(L+k,!1).slice(0,F>=60?5:8):ip,xTitle:T?"UTC":"MET"})};return u=requestAnimationFrame(v),()=>cancelAnimationFrame(u)},[]);const d=()=>{const u=D.history;if(!u.len)return;const f=D.chartChannels.filter(_=>D.channels.has(hh(_).base)),v=u.met[(u.head-1+u.met.length)%u.met.length],y=Ev(isFinite(t)?v-t:-1/0),g=f.map(_=>{const{base:S,k:w}=hh(_),M=D.channels.get(S);return{head:`${_} [${M.display_unit}]`,y:y.col(M.offset+w,M.scale,M.disp_offset)}}),p=[["met_s","utc",...g.map(_=>_.head)].join(",")];for(let _=0;_<y.n;_++)p.push([y.x[_].toFixed(1),bn(u.t[y.idx[_]]),...g.map(S=>String(+S.y[_].toPrecision(7)))].join(","));QP(`stripchart_${Math.round(v)}s.csv`,p.join(`
`)+`
`)};return m.jsxs("div",{className:"chart",children:[m.jsxs("div",{className:"chart-ctl",children:[eN.map(([u,f])=>m.jsx("button",{className:"chip"+(t===f?" on":""),onClick:()=>e(f),children:u},u)),m.jsx("span",{className:"sep"}),D.chartChannels.map((u,f)=>m.jsxs("span",{className:"chip on",style:{borderColor:En[f%En.length]},title:u,children:[Kg(u),m.jsx("i",{onClick:()=>uf(D.chartChannels.filter(v=>v!==u)),children:" ×"})]},u)),m.jsxs("select",{value:"",onChange:u=>u.target.value&&uf([...D.chartChannels,u.target.value].slice(-10)),children:[m.jsx("option",{value:"",children:"+ channel…"}),[...h.entries()].map(([u,f])=>m.jsx("optgroup",{label:u,children:f.filter(v=>!D.chartChannels.includes(v.id)).map(v=>m.jsx("option",{value:v.id,children:D.naming==="name"?`${qx(v)} (${v.id})`:v.id},v.id))},u))]}),m.jsx("span",{className:"spacer"}),m.jsx("button",{className:"chip"+(n?" on":""),title:"Include operating limits in the y range",onClick:()=>i(!n),children:"LIMITS"}),m.jsx("button",{className:"chip"+(s?" on":""),title:"Time axis in UTC instead of MET",onClick:()=>r(!s),children:"UTC"}),m.jsx("button",{className:"chip",title:"Download the charted channels (window) as CSV",onClick:d,children:"CSV ⤓"}),m.jsxs("span",{className:"chart-key",children:[m.jsx("i",{className:"k-ecl"}),"eclipse ",m.jsx("i",{className:"k-pass"}),"in view"]})]}),m.jsx("canvas",{ref:a,className:"chart-canvas",onMouseMove:u=>{const f=u.currentTarget.getBoundingClientRect();o.current=u.clientX-f.left},onMouseLeave:()=>o.current=null})]})}const nN={pending_uplink:"st-standby",uplinked:"st-active",executed:"pos",failed:"neg",cancelled:"zero"};function iN(t,e){if(t=t.trim(),!t)return null;const n=t.startsWith("+");n&&(t=t.slice(1));let i=0;const s=t.match(/^(\d+)\s*d\s*(.*)$/);s&&(i=+s[1],t=s[2]);const r=t?t.split(":").map(Number):[0];if(r.some(isNaN))return NaN;let a=0;for(const o of r)a=a*60+o;return r.length===1&&!s&&(a=r[0]),a+=i*86400,n?e+a:a}function sN(){var o,l;Ot();const[t,e]=ye.useState(null);ye.useEffect(()=>{let c=!0;const h=()=>{var u;D.opsAvailable&&((u=D.slow)!=null&&u.ops)||Tn("GET","/api/ops").then(f=>c&&jg(f,!0)).catch(()=>c&&jg(null,!1))};h();const d=setInterval(h,2e3);return()=>{c=!1,clearInterval(d)}},[]);const n=D.ops;if(D.opsAvailable===!1||!n&&D.opsAvailable!==null)return m.jsxs("div",{className:"empty",style:{padding:16},children:["Mission sequencer not available on this server (GET /api/ops). It comes with the ops module (branch ",m.jsx("span",{className:"mono",children:"phase3-ops"}),"); this panel activates automatically once that is merged.",m.jsx(wv,{})]});if(!n)return m.jsx("div",{className:"empty",children:"Loading sequencer…"});const i=((o=D.state)==null?void 0:o.met)??0,s=((l=n.modes.find(c=>c.id===n.mode))==null?void 0:l.name)??n.mode,r=async c=>{try{await Tn("DELETE",`/api/ops/command/${encodeURIComponent(String(c))}`),e(null)}catch(h){e(String(h.message))}},a=[...n.schedule].reverse();return m.jsxs("div",{className:"ops",children:[m.jsxs("div",{className:"ops-col ops-left",children:[m.jsxs("div",{className:"ops-mode",children:[m.jsx("span",{className:"dim",children:"MODE"})," ",m.jsx("b",{children:s.toUpperCase()}),typeof n.mode_time=="number"&&m.jsxs("span",{className:"dim mono",children:[" for ",Zs(n.mode_time)]})]}),m.jsx("div",{className:"ops-modes",children:n.modes.map(c=>m.jsx("span",{className:"chip"+(c.id===n.mode?" on":""),title:c.id,children:c.name},c.id))}),m.jsxs("div",{className:"dim mono rsmall",style:{marginTop:4},children:["last contact ",n.ground.last_contact_met==null?"never":`${Ca(n.ground.last_contact_met)} (${Zs(n.ground.age_s??0)} ago)`]}),m.jsx(rN,{commands:n.commands,modes:n.modes,met:i,onErr:e}),t&&m.jsx("div",{className:"perr",children:t})]}),m.jsxs("div",{className:"ops-col ops-mid",children:[m.jsxs("div",{className:"pgroup-name",children:["SCHEDULE (",n.schedule.length,")"]}),m.jsxs("table",{className:"grid ops-sched",children:[m.jsx("thead",{children:m.jsxs("tr",{children:[m.jsx("th",{children:"ID"}),m.jsx("th",{children:"COMMAND"}),m.jsx("th",{children:"ARGS"}),m.jsx("th",{children:"EXEC MET"}),m.jsx("th",{children:"VIA"}),m.jsx("th",{children:"STATE"}),m.jsx("th",{})]})}),m.jsxs("tbody",{children:[a.map(c=>m.jsxs("tr",{title:c.error??"",children:[m.jsx("td",{className:"num dim",children:String(c.id)}),m.jsx("td",{children:c.command}),m.jsx("td",{className:"mono rsmall",children:Object.entries(c.args??{}).map(([h,d])=>`${h}=${JSON.stringify(d)}`).join(" ")}),m.jsx("td",{className:"num",children:c.exec_met==null?"now":Ca(c.exec_met)}),m.jsx("td",{className:"dim",children:c.via}),m.jsx("td",{children:m.jsx("span",{className:"ov-st "+(nN[c.state]??""),children:c.state.replace("_"," ")})}),m.jsx("td",{children:(c.state==="pending_uplink"||c.state==="uplinked")&&m.jsx("button",{className:"chip",onClick:()=>r(c.id),children:"cancel"})})]},String(c.id))),!a.length&&m.jsx("tr",{children:m.jsx("td",{colSpan:7,className:"dim",children:"No commands."})})]})]})]}),m.jsxs("div",{className:"ops-col ops-right",children:[m.jsxs("div",{className:"pgroup-name",children:["DOWNLINK QUEUE (",n.queue.length,")"]}),n.queue.map(c=>{const h=c.size_kb>0?Math.min(1,c.sent_kb/c.size_kb):0;return m.jsxs("div",{className:"ops-q",children:[m.jsxs("div",{className:"ops-q-top",children:[m.jsx("span",{children:c.name}),m.jsx("span",{className:"dim",children:c.kind}),m.jsxs("span",{className:"num",children:[et(c.sent_kb)," / ",et(c.size_kb)," kB"]})]}),m.jsx("div",{className:"rprog-bar",children:m.jsx("span",{style:{width:`${h*100}%`}})})]},String(c.id))}),!n.queue.length&&m.jsx("div",{className:"dim rsmall",children:"Queue empty."}),m.jsx(wv,{})]})]})}function wv(){var i;const t=D.slow,e=((i=D.state)==null?void 0:i.t)??0,n=D.state?D.state.t-D.state.met:0;return t?m.jsxs(m.Fragment,{children:[m.jsx("div",{className:"pgroup-name",style:{marginTop:8},children:"NEXT PASSES (uplink possible while the link is up)"}),m.jsx("table",{className:"grid",children:m.jsx("tbody",{children:t.passes.slice(0,5).map(s=>{const r=e>=s.aos&&e<=s.los;return m.jsxs("tr",{className:r?"live":"",children:[m.jsx("td",{className:"num",children:bn(s.aos,!1)}),m.jsxs("td",{className:"num dim",children:["MET ",Ca(s.aos-n)]}),m.jsx("td",{className:"num",children:r?"IN VIEW":`in ${Zs(s.aos-e)}`}),m.jsx("td",{className:"num",children:Zs(s.duration)}),m.jsxs("td",{className:"num",children:[(s.max_el*at).toFixed(0),"°"]})]},s.aos)})})})]}):null}function rN({commands:t,modes:e,met:n,onErr:i}){var w;const[s,r]=ye.useState(((w=t[0])==null?void 0:w.id)??""),[a,o]=ye.useState({}),[l,c]=ye.useState("now"),[h,d]=ye.useState(""),[u,f]=ye.useState("uplink"),[v,y]=ye.useState(null),g=t.find(M=>M.id===s),p=M=>{var E;return a[M.name]??(M.default!==void 0&&M.default!==null?String(M.default):((E=M.options)==null?void 0:E[0])??"")},_=(M,E)=>{if(M.type==="int")return Math.round(Number(E));if(M.type==="float")return Number(E);if(M.type==="any")try{return JSON.parse(E)}catch{return E}return E},S=async()=>{if(!g)return;let M=null;if(l==="at"){const x=iN(h,n);if(x===null||isNaN(x)){i("mission time: seconds, hh:mm:ss, Nd hh:mm:ss, or +seconds from now");return}M=x}const E={};for(const x of g.args)E[x.name]=_(x,p(x));try{const x=await Tn("POST","/api/ops/command",{command:s,args:E,exec_met:M,via:u});i(null),y(`queued #${x.id}`)}catch(x){i(String(x.message)),y(null)}};return m.jsxs("div",{className:"ops-comp",children:[m.jsx("div",{className:"pgroup-name",children:"COMMAND"}),m.jsx("select",{className:"vt-select",value:s,onChange:M=>{r(M.target.value),o({})},children:t.map(M=>m.jsx("option",{value:M.id,children:M.name},M.id))}),g==null?void 0:g.args.map(M=>m.jsxs("div",{className:"ops-arg",children:[m.jsx("span",{className:"mono",children:M.name}),M.options||M.name==="mode"&&s==="set_mode"?m.jsx("select",{className:"vt-select",value:p(M),onChange:E=>o({...a,[M.name]:E.target.value}),children:(M.options??e.map(E=>E.id)).map(E=>m.jsx("option",{value:E,children:E},E))}):m.jsx("input",{className:"pinput",value:p(M),onChange:E=>o({...a,[M.name]:E.target.value})}),m.jsx("span",{className:"dim mono rsmall",children:M.unit&&M.unit!=="-"?M.unit:M.type})]},M.name)),m.jsxs("div",{className:"ops-arg",children:[m.jsxs("span",{className:"seg",children:[m.jsx("button",{className:l==="now"?"on":"",onClick:()=>c("now"),children:"NOW"}),m.jsx("button",{className:l==="at"?"on":"",onClick:()=>c("at"),children:"AT MET"})]}),l==="at"&&m.jsx("input",{className:"pinput",placeholder:"e.g. 1d 02:30:00 or +600",value:h,onChange:M=>d(M.target.value)})]}),m.jsxs("div",{className:"ops-arg",children:[m.jsxs("span",{className:"seg",children:[m.jsx("button",{className:u==="uplink"?"on":"",title:"Wait for the next pass with uplink",onClick:()=>f("uplink"),children:"UPLINK"}),m.jsx("button",{className:u==="direct"?"on":"",title:"Operator god mode: deliver immediately",onClick:()=>f("direct"),children:"DIRECT"})]}),m.jsx("button",{className:"btn accent",onClick:S,children:"SEND"}),v&&m.jsx("span",{className:"mono rsmall pos",children:v})]})]})}const aN=new Set(["mission","ops","comms","alarm","eps","thermal","adcs","pass","warn","module","info"]),oN={mission:"◆",ops:"▶",comms:"⇅",alarm:"⚠",eps:"⚡",thermal:"♨",adcs:"↻",pass:"⌖",warn:"!",module:"·",info:"·"},Tv=[["all",()=>!0],["warnings",t=>t.level==="warn"||t.level==="error"||t.kind==="alarm"],["modes",t=>t.kind==="ops"&&/Mode|Deploy/i.test(t.msg)||t.kind==="adcs"],["data",t=>t.kind==="comms"||t.kind==="ops"&&/Image|Log/.test(t.msg)],["power",t=>t.kind==="eps"||t.kind==="alarm"&&t.msg.startsWith("eps")||t.kind==="thermal"&&/heater/i.test(t.msg)],["thermal",t=>t.kind==="thermal"||t.kind==="alarm"&&t.msg.startsWith("thermal")],["commands",t=>t.kind==="ops"&&/Command/.test(t.msg)],["passes",t=>t.kind==="pass"]];function lN(){Ot();const[t,e]=ye.useState("all"),n=Tv.find(s=>s[0]===t)[1],i=D.events.filter(s=>aN.has(s.kind)&&n(s)).slice(-500).reverse();return m.jsxs("div",{className:"events",children:[m.jsxs("div",{className:"ev-filter",children:[Tv.map(([s])=>m.jsx("button",{className:"chip"+(s===t?" on":""),onClick:()=>e(s),children:s},s)),m.jsx("span",{className:"dim rsmall",style:{marginLeft:8},children:"major events only; the EVENT LOG tab has everything"})]}),m.jsxs("div",{className:"ev-list mlog",children:[i.map(s=>m.jsxs("div",{className:"mlog-row "+s.level+" mk-"+s.kind,title:`${bn(s.t)} · ${s.kind} · ${s.source}`,children:[m.jsx("span",{className:"mlog-ic",children:oN[s.kind]??"·"}),m.jsx("span",{className:"num dim",children:Ca(s.met)}),m.jsx("span",{className:"mlog-msg",children:s.msg})]},s.seq)),!i.length&&m.jsx("div",{className:"empty",children:"No events yet."})]})]})}function cN(){const[t,e]=ye.useState("passes");return Ot(),m.jsxs("div",{className:"bottom-inner",children:[m.jsxs("div",{className:"tabs",children:[["passes","log","events","chart","ops"].map(n=>m.jsx("button",{className:"tab"+(t===n?" on":""),onClick:()=>e(n),children:n==="passes"?`PASSES ${D.slow?`(${D.slow.passes.length})`:""}`:n==="log"?"LOG":n==="events"?`EVENT LOG (${D.events.length})`:n==="chart"?"STRIP CHART":"OPS"},n)),m.jsx("div",{className:"spacer"}),m.jsx("button",{className:"chip tall-btn",title:"Enlarge / shrink the bottom bar (or drag its top edge)",onClick:()=>jt({bottomH:D.settings.bottomH>300?230:Math.round(window.innerHeight*.46/D.settings.uiScale)}),children:D.settings.bottomH>300?"▼":"▲"}),m.jsx("button",{className:"chip tall-btn",title:"Hide the bottom bar (Settings to show it again)",onClick:()=>jt({showBottom:!1}),children:"✕"})]}),m.jsxs("div",{className:"tab-body",children:[t==="passes"&&m.jsx(uN,{}),t==="events"&&m.jsx(hN,{}),t==="chart"&&m.jsx(tN,{}),t==="ops"&&m.jsx(sN,{}),t==="log"&&m.jsx(lN,{})]})]})}function uN(){var n;const t=D.slow,e=((n=D.state)==null?void 0:n.t)??0;return t?m.jsxs("table",{className:"grid",children:[m.jsx("thead",{children:m.jsxs("tr",{children:[m.jsx("th",{children:"#"}),m.jsx("th",{children:"AOS (UTC)"}),m.jsx("th",{children:"IN"}),m.jsx("th",{children:"LOS (UTC)"}),m.jsx("th",{children:"DUR"}),m.jsx("th",{children:"MAX EL"}),m.jsx("th",{children:"TCA"}),m.jsx("th",{children:"AZ AOS → LOS"}),m.jsx("th",{children:"STATUS"})]})}),m.jsx("tbody",{children:t.passes.map((i,s)=>{const r=e>=i.aos&&e<=i.los;return m.jsxs("tr",{className:r?"live":"",children:[m.jsx("td",{className:"num dim",children:s+1}),m.jsx("td",{className:"num",children:bn(i.aos)}),m.jsx("td",{className:"num",children:r?"IN VIEW":Zs(i.aos-e)}),m.jsx("td",{className:"num",children:bn(i.los,!1)}),m.jsx("td",{className:"num",children:Zs(i.duration)}),m.jsxs("td",{className:"num",children:[m.jsx("span",{className:"elbar",children:m.jsx("span",{style:{width:`${i.max_el*at/.9}%`}})}),(i.max_el*at).toFixed(0),"°"]}),m.jsx("td",{className:"num",children:bn(i.tca,!1)}),m.jsxs("td",{className:"num",children:[(i.aos_az*at).toFixed(0).padStart(3,"0"),"° → ",(i.los_az*at).toFixed(0).padStart(3,"0"),"°"]}),m.jsx("td",{className:"dim",children:i.in_progress?"in progress":i.complete?"":"truncated at horizon"})]},i.aos)})}),m.jsxs("caption",{className:"dim",children:["Gliwice, min elev ",((t.gs.min_elev??0)*at).toFixed(1),"° · prediction to ",bn(t.ephemeris.end)," · step ",t.ephemeris.step," s"]})]}):m.jsx("div",{className:"empty",children:"Waiting for prediction…"})}const dN=["all","alarm","mission","control","param","eclipse","pass","eps","thermal","comms","adcs","ops","warn"];function hN(){const[t,e]=ye.useState("all"),n=D.events.filter(i=>t==="all"||i.kind===t).slice(-400).reverse();return m.jsxs("div",{className:"events",children:[m.jsx("div",{className:"ev-filter",children:dN.map(i=>m.jsx("button",{className:"chip"+(i===t?" on":""),onClick:()=>e(i),children:i},i))}),m.jsxs("div",{className:"ev-list",children:[n.map(i=>m.jsxs("div",{className:"ev "+i.level,children:[m.jsx("span",{className:"num dim",children:Ca(i.met)}),m.jsx("span",{className:"num dim",children:bn(i.t)}),m.jsx("span",{className:"kind k-"+i.kind,children:i.kind}),m.jsx("span",{className:"src",children:i.source}),m.jsx("span",{className:"msg",children:i.msg})]},i.seq)),n.length===0&&m.jsx("div",{className:"empty",children:"No events."})]})]})}function fN(){Ot();const[t,e]=ye.useState(""),[n,i]=ye.useState(!1),[s,r]=ye.useState(!1),[a,o]=ye.useState(!1),l=[...D.params.values()],c=l.filter(vr).length,h=ye.useMemo(()=>{const y=t.toLowerCase().split(/\s+/).filter(Boolean);return l.filter(g=>{var S;if(n&&!vr(g)||s&&!g.assumed||a&&!g.restart_required)return!1;if(!y.length)return!0;const p=((S=D.entities.get(g.entity))==null?void 0:S.name)??"",_=`${g.id} ${Kx(g)} ${g.description} ${g.group} ${p}`.toLowerCase();return y.every(w=>_.includes(w))})},[t,n,s,a,D.params]),d=new Map;for(const y of h)d.has(y.entity)||d.set(y.entity,[]),d.get(y.entity).push(y);const u=[...D.entities.keys()],f=[...d.keys()].sort((y,g)=>u.indexOf(y)-u.indexOf(g)),v=async()=>{if(confirm(`Reset ${c} modified parameters to the default config?`))for(const y of l.filter(vr))await wi.setParam(y.id,y.default)};return m.jsxs("div",{className:"ppage",children:[m.jsxs("div",{className:"ppage-side",children:[m.jsx("div",{className:"panel-title",children:"PARAMETERS"}),m.jsxs("div",{className:"pp-block",children:[m.jsx("input",{className:"pinput pp-search",placeholder:"search id, name, description…",value:t,autoFocus:!0,onChange:y=>e(y.target.value)}),m.jsxs("div",{className:"pp-filters",children:[m.jsxs("button",{className:"chip"+(n?" on":""),onClick:()=>i(!n),children:["MODIFIED (",c,")"]}),m.jsx("button",{className:"chip"+(s?" on":""),onClick:()=>r(!s),children:"ASSUMED"}),m.jsx("button",{className:"chip"+(a?" on":""),onClick:()=>o(!a),children:"RESTART"})]}),m.jsxs("div",{className:"dim pp-count",children:[h.length," of ",l.length," parameters · ",f.length," entities"]}),m.jsx("button",{className:"btn wide",disabled:!c,onClick:v,children:"RESET ALL MODIFIED TO DEFAULT"}),m.jsx("button",{className:"btn wide accent",onClick:()=>wi.restart(),children:"RESTART MISSION WITH CURRENT VALUES"}),m.jsx("button",{className:"btn wide",onClick:()=>Hi({page:"live"}),children:"← BACK TO LIVE VIEW"})]}),m.jsx(pN,{nMod:c}),m.jsxs("div",{className:"pp-block dim pp-help",children:["Edit a value and press Enter. ",m.jsx("b",{children:"MOD"})," marks values that differ from ",m.jsx("span",{className:"mono",children:"config/*.yaml"}),"; ↺ resets one. ",m.jsx("b",{children:"RESTART"})," values (orbit, epoch, seed) apply on mission restart. Toggle ID / NAME in the top bar for variable ids or plain names."]})]}),m.jsxs("div",{className:"ppage-main",children:[f.map(y=>{const g=D.entities.get(y),p=d.get(y),_=p.filter(vr).length;return m.jsxs("section",{className:"pp-ent",children:[m.jsxs("div",{className:"pp-ent-head",children:[m.jsx("span",{children:(g==null?void 0:g.name)??y}),m.jsx("span",{className:"mono dim",children:y}),_>0&&m.jsxs("span",{className:"tag mod",children:[_," MOD"]})]}),p.map(S=>m.jsx(tS,{p:S},S.id))]},y)}),!f.length&&m.jsx("div",{className:"empty",children:"No parameter matches."})]})]})}function pN({nMod:t}){const[e,n]=ye.useState([]),[i,s]=ye.useState(""),[r,a]=ye.useState(""),[o,l]=ye.useState(null),c=()=>Tn("GET","/api/presets").then(n).catch(f=>l(String(f)));ye.useEffect(()=>{c()},[]);const h=async()=>{try{const f=await Tn("POST","/api/presets",{name:i.trim(),note:r});l(`saved '${f.name}' (${f.n_params} modified parameters)`),s(""),a(""),c()}catch(f){l(String(f.message))}},d=async f=>{try{const v=await Tn("POST",`/api/presets/${encodeURIComponent(f)}/load`);l(`loaded '${f}': ${v.applied.length} changed`+(v.skipped.length?`, ${v.skipped.length} skipped`:"")+(v.restart_required.length?` · ${v.restart_required.length} need a mission restart`:""))}catch(v){l(String(v.message))}},u=async f=>{if(confirm(`Delete preset '${f}'?`))try{await Tn("DELETE",`/api/presets/${encodeURIComponent(f)}`),c()}catch(v){l(String(v.message))}};return m.jsxs("div",{className:"pp-block",children:[m.jsx("div",{className:"pgroup-name",style:{padding:"0 0 4px"},children:"DESIGN PRESETS"}),m.jsxs("div",{className:"dim pp-help",children:["A preset stores the ",t," values that differ from the default config. Loading one sets those and resets every other parameter to default."]}),m.jsxs("div",{className:"pp-row",children:[m.jsx("input",{className:"pinput",placeholder:"preset name",value:i,onChange:f=>s(f.target.value),onKeyDown:f=>f.key==="Enter"&&i.trim()&&h()}),m.jsx("button",{className:"btn",disabled:!i.trim(),onClick:h,children:"SAVE"})]}),m.jsx("input",{className:"pinput",placeholder:"note (optional)",value:r,onChange:f=>a(f.target.value),style:{width:"100%",marginTop:4}}),o&&m.jsx("div",{className:"pp-msg",children:o}),m.jsx("table",{className:"grid pp-presets",children:m.jsxs("tbody",{children:[e.map(f=>{var v;return m.jsxs("tr",{title:f.note,children:[m.jsxs("td",{children:[f.name,m.jsxs("div",{className:"dim mono",style:{fontSize:9.5},children:[((v=f.saved_utc)==null?void 0:v.replace("T"," ").replace("Z",""))??""," · ",f.n_params," params"]})]}),m.jsxs("td",{style:{textAlign:"right"},children:[m.jsx("button",{className:"chip",onClick:()=>d(f.name),children:"LOAD"}),m.jsx("button",{className:"chip",onClick:()=>u(f.name),children:"✕"})]})]},f.file)}),!e.length&&m.jsx("tr",{children:m.jsx("td",{className:"dim",children:"No presets yet (files in presets/)."})})]})})]})}const mN=["battery","obc","radio","camera","vat","frame","zp","zm","yp","ym","xp","xm","wing_xp","wing_xm","antenna"],bv={zp:"Z+",zm:"Z-",yp:"Y+",ym:"Y-",xp:"X+",xm:"X-",wing_xp:"wing X+",wing_xm:"wing X-"};function gN(){Ot();const[t,e]=ye.useState([]),[n,i]=ye.useState({state:"idle"}),[s,r]=ye.useState(null),[a,o]=ye.useState(null),[l,c]=ye.useState({}),[h,d]=ye.useState(null),u=ye.useRef("idle"),f=()=>Tn("GET","/api/research/runs").then(e).catch(()=>{});ye.useEffect(()=>{f()},[]),ye.useEffect(()=>{let g=!0;const p=()=>Tn("GET","/api/research/status").then(S=>{g&&(i(S),u.current==="running"&&S.state!=="running"&&(f(),S.state==="done"&&S.id&&r(S.id)),u.current=S.state)}).catch(()=>{});p();const _=setInterval(p,700);return()=>{g=!1,clearInterval(_)}},[]),ye.useEffect(()=>{for(const g of[s,a])g&&!l[g]&&Tn("GET",`/api/research/runs/${g}`).then(p=>c(_=>({..._,[g]:p}))).catch(p=>d(String(p)))},[s,a]);const v=s?l[s]:void 0,y=a?l[a]:void 0;return m.jsxs("div",{className:"rpage",children:[m.jsxs("div",{className:"rpage-side",children:[m.jsx("div",{className:"panel-title",children:"RESEARCH · LONG RUNS"}),m.jsx(vN,{status:n,onErr:d}),h&&m.jsx("div",{className:"pp-msg",style:{padding:"0 10px"},children:h}),m.jsxs("div",{className:"pp-block",children:[m.jsx("div",{className:"pgroup-name",style:{padding:"0 0 4px"},children:"STORED RUNS (runs/)"}),m.jsx("div",{className:"dim pp-help",children:"A = shown, B = overlaid (dashed) for comparison."}),m.jsx("table",{className:"grid rruns",children:m.jsxs("tbody",{children:[t.map(g=>m.jsxs("tr",{className:g.id===s?"ra":g.id===a?"rb":"",children:[m.jsxs("td",{children:[m.jsx("div",{children:g.name}),m.jsxs("div",{className:"dim mono rsmall",children:[g.created_utc.replace("T"," ").slice(0,16)," · ",xu(g.duration_s)," · ",g.att_model," · ",g.n_overrides," mod"]})]}),m.jsxs("td",{className:"rbtns",children:[m.jsx("button",{className:"chip"+(g.id===s?" on":""),onClick:()=>r(g.id),children:"A"}),m.jsx("button",{className:"chip"+(g.id===a?" on":""),onClick:()=>o(g.id===a?null:g.id),children:"B"}),m.jsx("button",{className:"chip",title:"Delete",onClick:async()=>{confirm(`Delete run '${g.name}'?`)&&(await Tn("DELETE",`/api/research/runs/${g.id}`).catch(()=>{}),s===g.id&&r(null),a===g.id&&o(null),f())},children:"✕"})]})]},g.id)),!t.length&&m.jsx("tr",{children:m.jsx("td",{className:"dim",children:"No runs yet."})})]})})]}),m.jsx("div",{className:"pp-block",children:m.jsx("button",{className:"btn wide",onClick:()=>Hi({page:"live"}),children:"← BACK TO LIVE VIEW"})})]}),m.jsx("div",{className:"rpage-main",children:v?m.jsx(_N,{A:v,B:y}):m.jsx("div",{className:"empty",children:"Start a run or pick a stored run (A) on the left."})})]})}function xu(t){return t>=86400?`${+(t/86400).toFixed(1)} d`:`${+(t/3600).toFixed(1)} h`}function vN({status:t,onErr:e}){var y;const[n,i]=ye.useState(""),[s,r]=ye.useState("2"),[a,o]=ye.useState("orbits"),[l,c]=ye.useState(String(((y=D.params.get("att.model"))==null?void 0:y.value)??"ideal")),h=[...D.params.values()].filter(vr).length,d=D.channels.has("orbit.period")&&D.state?D.state.v[D.channels.get("orbit.period").offset]:5700,u=(Number(s)||0)*(a==="orbits"?d:a==="hours"?3600:86400),f=t.state==="running",v=async()=>{e(null);try{await Tn("POST","/api/research/start",{name:n.trim()||`${l} ${s} ${a}`,duration_s:Math.round(u),att_model:l})}catch(g){e(String(g.message))}};return m.jsxs("div",{className:"pp-block",children:[m.jsx("div",{className:"pgroup-name",style:{padding:"0 0 4px"},children:"NEW RUN"}),m.jsx("input",{className:"pinput",style:{width:"100%"},placeholder:"run name",value:n,onChange:g=>i(g.target.value)}),m.jsxs("div",{className:"pp-row",children:[m.jsx("input",{className:"pinput",style:{width:70,flex:"none"},value:s,onChange:g=>r(g.target.value)}),m.jsxs("select",{className:"vt-select",value:a,onChange:g=>o(g.target.value),children:[m.jsx("option",{value:"orbits",children:"orbits"}),m.jsx("option",{value:"hours",children:"hours"}),m.jsx("option",{value:"days",children:"days"})]}),m.jsxs("select",{className:"vt-select",value:l,onChange:g=>c(g.target.value),title:"Attitude model for this run",children:[m.jsx("option",{value:"ideal",children:"ideal attitude"}),m.jsx("option",{value:"dynamic",children:"dynamic attitude"})]})]}),m.jsxs("div",{className:"dim pp-help",style:{marginTop:6},children:["= ",xu(u)," simulated, from MET 0 with the ",m.jsx("b",{children:"current parameter set"})," (",h," modified vs default). Runs in a separate process; the live view keeps running."]}),!f&&m.jsx("button",{className:"btn wide accent",disabled:u<60,onClick:v,children:"▶ START RUN"}),f&&m.jsxs("div",{className:"rprog",children:[m.jsx("div",{className:"rprog-bar",children:m.jsx("span",{style:{width:`${(t.progress??0)*100}%`}})}),m.jsxs("div",{className:"mono rsmall",children:[t.name," · ",((t.progress??0)*100).toFixed(0)," % · ",et(t.elapsed_s??0,3)," s",t.eta_s!=null&&` · ETA ${Math.round(t.eta_s)} s`]}),m.jsx("button",{className:"btn wide",onClick:()=>Tn("POST","/api/research/cancel").catch(()=>{}),children:"CANCEL"})]}),!f&&t.state!=="idle"&&m.jsxs("div",{className:"mono rsmall "+(t.state==="done"?"pos":"neg"),style:{marginTop:6},children:["last: ",t.name," ",t.state,t.error?`: ${t.error.split(`
`)[0]}`:""]})]})}function mc(t,e){const n=t.series[e]??[],i=new Float32Array(n.length);for(let s=0;s<n.length;s++)i[s]=n[s]??NaN;return i}function _N({A:t,B:e}){const[n,i]=ye.useState(["battery","obc","radio","camera","frame"]),s=ye.useMemo(()=>Float64Array.from(t.series.met_s),[t]),r=ye.useMemo(()=>e?Float64Array.from(e.series.met_s):null,[e]),a=Math.max(t.duration_s,(e==null?void 0:e.duration_s)??0),o=ye.useMemo(()=>{const M=mc(t,"sun_frac"),E=[];let x=null;for(let T=0;T<M.length;T++)M[T]<.5&&x===null&&(x=s[T]),M[T]>=.5&&x!==null&&(E.push({x0:x,x1:s[T]}),x=null);return x!==null&&E.push({x0:x,x1:s[s.length-1]}),E},[t,s]),l=t.passes.map(M=>({x0:M.aos_met,x1:M.aos_met+M.duration_s})),c=(M,E,x,T,U,C,O={})=>{const H=mc(M,x);return{label:C?`B ${T}`:T,color:U,unit:M.units[x]??"",x:E,y:H,n:Math.min(E.length,H.length),dashed:C,...O}},h=(M,E,x,T={})=>{const U=[c(t,s,M,E,x,!1,T)];return e&&r&&U.push(c(e,r,M,E,x,!0,T)),U},d=M=>{const E=t.limits[M],x=[];if(Array.isArray(E)&&x.push([E[0],"min",2],[E[1],"max",2]),M==="t_battery_C"&&Array.isArray(t.limits.t_battery_chg_C)){const T=t.limits.t_battery_chg_C;x.push([T[0],"chg min",1],[T[1],"chg max",1])}return x},u=M=>{const E=mc(M,"margin_dB"),x=mc(M,"in_view_frac");for(let T=0;T<E.length;T++)x[T]>0||(E[T]=NaN);return E},f=typeof t.limits.soc_min_pct=="number"?[[t.limits.soc_min_pct,"low",2]]:[],v=typeof t.limits.margin_min_dB=="number"?[[t.limits.margin_min_dB,"min",2]]:[],y={x0:0,x1:a,eclipse:o,pass:l},g=[...h("gen_mW","generation",En[2]),...h("cons_mW","consumption",En[4]),...h("net_mW","battery net",En[0]),...h("soc_pct","SOC",En[1],{limits:f})],p=n.flatMap((M,E)=>h(`t_${M}_C`,bv[M]??M,En[E%En.length],{limits:d(`t_${M}_C`)})),_=[{label:"margin in view",color:En[0],unit:"dB",x:s,y:u(t),n:s.length,limits:v}];e&&r&&_.push({label:"B margin in view",color:En[0],unit:"dB",x:r,y:u(e),n:r.length,dashed:!0,limits:v});const S=(M,E)=>{const x=Float64Array.from(M.passes.map(U=>U.aos_met+U.duration_s/2)),T=Float32Array.from(M.passes.map(U=>U.capacity_kB));return[{label:`${E?"B ":""}capacity per pass`,color:En[2],unit:"kB/pass",x,y:T,n:x.length,dashed:E}]};_.push(...S(t,!1)),e&&_.push(...S(e,!0));const w=[...h("point_err_deg","pointing error",En[3]),...h("rate_deg_s","body rate",En[5])];return m.jsxs("div",{className:"results",children:[m.jsxs("div",{className:"rhead",children:[m.jsxs("div",{children:[m.jsx("div",{className:"insp-name",children:t.name}),m.jsxs("div",{className:"dim mono rsmall",children:[t.id," · ",xu(t.duration_s)," · ",t.att_model," attitude · sample ",t.sample_s," s · epoch ",t.epoch," · seed ",t.seed," · ",t.wall_s.toFixed(0)," s wall · ",Object.keys(t.overrides).length," parameters modified"]}),e&&m.jsxs("div",{className:"mono rsmall",style:{color:"#8fa6ff"},children:["B (dashed): ",e.name," · ",xu(e.duration_s)," · ",e.att_model]})]}),m.jsx("div",{className:"spacer"}),m.jsx("a",{className:"chip",href:`/api/research/runs/${t.id}/series.csv`,children:"A series.csv ⤓"}),m.jsx("a",{className:"chip",href:`/api/research/runs/${t.id}/summary.csv`,children:"A summary.csv ⤓"}),e&&m.jsx("a",{className:"chip",href:`/api/research/runs/${e.id}/series.csv`,children:"B series.csv ⤓"})]}),m.jsx("h4",{className:"rh",children:"POWER AND STATE OF CHARGE"}),m.jsx(gc,{opts:{...y,traces:g,showLimits:!1},height:250}),m.jsxs("h4",{className:"rh",children:["NODE TEMPERATURES WITH LIMITS",m.jsx("span",{className:"rnodes",children:mN.map(M=>m.jsx("button",{className:"chip"+(n.includes(M)?" on":""),onClick:()=>i(n.includes(M)?n.filter(E=>E!==M):[...n,M]),children:bv[M]??M},M))})]}),m.jsx(gc,{opts:{...y,traces:p,showLimits:!1},height:240}),m.jsx("h4",{className:"rh",children:"LINK MARGIN AND DATA PER PASS"}),m.jsx(gc,{opts:{...y,traces:_,showLimits:!0},height:230}),m.jsx("h4",{className:"rh",children:"POINTING ERROR AND BODY RATE"}),m.jsx(gc,{opts:{...y,traces:w},height:210}),m.jsxs("div",{className:"dim rsmall",style:{margin:"4px 0 10px"},children:["Series are interval means over ",t.sample_s," s. Shading: blue = eclipse, green = pass (A)."]}),m.jsx(yN,{A:t,B:e}),m.jsxs("h4",{className:"rh",children:["PASSES (",t.passes.length,")"]}),m.jsxs("table",{className:"grid",children:[m.jsx("thead",{children:m.jsxs("tr",{children:[m.jsx("th",{children:"#"}),m.jsx("th",{children:"AOS MET"}),m.jsx("th",{children:"DUR"}),m.jsx("th",{children:"MAX EL"}),m.jsx("th",{children:"LINK UP"}),m.jsx("th",{children:"CAPACITY"}),m.jsx("th",{children:"MARGIN MIN / MAX"}),m.jsx("th",{children:"SF7"})]})}),m.jsx("tbody",{children:t.passes.map((M,E)=>m.jsxs("tr",{children:[m.jsx("td",{className:"num dim",children:E+1}),m.jsx("td",{className:"num",children:xN(M.aos_met)}),m.jsxs("td",{className:"num",children:[(M.duration_s/60).toFixed(1)," min"]}),m.jsxs("td",{className:"num",children:[M.max_el_deg.toFixed(0),"°"]}),m.jsxs("td",{className:"num",children:[(M.link_up_s/60).toFixed(1)," min"]}),m.jsxs("td",{className:"num",children:[et(M.capacity_kB)," kB"]}),m.jsxs("td",{className:"num",children:[M.min_margin_dB==null?"—":et(M.min_margin_dB)," / ",M.max_margin_dB==null?"—":et(M.max_margin_dB)," dB"]}),m.jsxs("td",{className:"num",children:[(M.sf7_s/60).toFixed(1)," min"]})]},E))})]})]})}function xN(t){const e=Math.floor(t/86400),n=Math.floor(t%86400/3600),i=Math.floor(t%3600/60);return`+${e}d ${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function yN({A:t,B:e}){const[n,i]=ye.useState({temperatures:!1}),s=new Map(((e==null?void 0:e.summary)??[]).map(a=>[a.key,a.value])),r=new Map;for(const a of t.summary)r.has(a.group)||r.set(a.group,[]),r.get(a.group).push(a);return m.jsxs(m.Fragment,{children:[m.jsx("h4",{className:"rh",children:"SUMMARY"}),m.jsxs("table",{className:"grid rsum",children:[m.jsx("thead",{children:m.jsxs("tr",{children:[m.jsx("th",{children:"METRIC"}),m.jsx("th",{style:{textAlign:"right"},children:"A"}),e&&m.jsx("th",{style:{textAlign:"right"},children:"B"}),e&&m.jsx("th",{style:{textAlign:"right"},children:"B − A"}),m.jsx("th",{children:"UNIT"})]})}),[...r.entries()].map(([a,o])=>{const l=n[a]===!1;return m.jsxs("tbody",{children:[m.jsx("tr",{className:"rsum-g",onClick:()=>i({...n,[a]:l}),children:m.jsxs("td",{colSpan:e?5:3,children:[l?"▸":"▾"," ",a.toUpperCase()," ",m.jsxs("span",{className:"dim",children:["(",o.length,")"]})]})}),!l&&o.map(c=>{const h=s.get(c.key),d=h!=null&&c.value!=null?h-c.value:null;return m.jsxs("tr",{children:[m.jsx("td",{title:c.key,children:D.naming==="id"?c.key:c.label}),m.jsx("td",{className:"num",style:{textAlign:"right"},children:c.value==null?"—":et(c.value)}),e&&m.jsx("td",{className:"num",style:{textAlign:"right"},children:h==null?"—":et(h)}),e&&m.jsx("td",{className:"num "+(d==null||Math.abs(d)<1e-9?"zero":d>0?"pos":"neg"),style:{textAlign:"right"},children:d==null?"—":(d>0?"+":"")+et(d)}),m.jsx("td",{className:"dim mono",children:c.unit})]},c.key)})]},a)})]})]})}function gc({opts:t,height:e}){const n=ye.useRef(null),i=ye.useRef(null),s=ye.useRef(t);return s.current=t,ye.useEffect(()=>{const r=()=>{const h=n.current;if(!h)return;const d=window.devicePixelRatio||1,u=h.clientWidth,f=h.clientHeight;if(!u||!f)return;(h.width!==u*d||h.height!==f*d)&&(h.width=u*d,h.height=f*d);const v=h.getContext("2d");v.setTransform(d,0,0,d,0,0),nS(v,u,f,{...s.current,hoverPx:i.current,xTitle:"MET"})};r();const a=n.current,o=h=>{i.current=h.clientX-a.getBoundingClientRect().left,requestAnimationFrame(r)},l=()=>{i.current=null,requestAnimationFrame(r)};a.addEventListener("mousemove",o),a.addEventListener("mouseleave",l);const c=new ResizeObserver(r);return c.observe(a),()=>{a.removeEventListener("mousemove",o),a.removeEventListener("mouseleave",l),c.disconnect()}},[t]),m.jsx("canvas",{ref:n,className:"rplot",style:{height:e}})}function SN(){Ot();const t=IE(l=>l.schema!==null),e=D.page,n=D.settings,i=n.uiScale,s=`${n.showLeft?n.leftW:0}px minmax(0, 1fr) ${n.showRight?n.rightW:0}px`,r=n.barOpacity>0,a=r?{"--inset-l":`${n.showLeft?n.leftW:0}px`,"--inset-r":`${n.showRight?n.rightW:0}px`,"--inset-b":`${n.showBottom?n.bottomH:0}px`,"--bar-a":String(n.barOpacity)}:{},o=`44px minmax(0, 1fr) ${n.showBottom?n.bottomH:0}px`;return m.jsxs("div",{className:"app"+(r?" glass":"")+(D.view==="satellite"&&me("env.eclipse")>1.5?" night":""),style:{gridTemplateColumns:s,gridTemplateRows:o,zoom:i,width:`${100/i}vw`,height:`${100/i}vh`,...a},children:[m.jsx(qE,{}),m.jsx("aside",{className:"left panel",style:{display:n.showLeft?void 0:"none"},children:t&&m.jsx(QE,{})}),m.jsx("main",{className:"centre",children:m.jsx(BP,{})}),m.jsx("aside",{className:"right panel",style:{display:n.showRight?void 0:"none"},children:t&&m.jsx($P,{})}),m.jsx("section",{className:"bottom panel",style:{display:n.showBottom?void 0:"none"},children:t&&m.jsx(cN,{})}),e==="live"&&n.showLeft&&m.jsx(fh,{kind:"left"}),e==="live"&&n.showRight&&m.jsx(fh,{kind:"right"}),e==="live"&&n.showBottom&&m.jsx(fh,{kind:"bottom"}),t&&e==="params"&&m.jsx("div",{className:"page",children:m.jsx(fN,{})}),t&&e==="research"&&m.jsx("div",{className:"page",children:m.jsx(gN,{})})]})}function fh({kind:t}){const e=D.settings,n=ye.useRef(null),i=t==="left"?{left:e.leftW-3,top:44,bottom:0,width:6,cursor:"col-resize"}:t==="right"?{right:e.rightW-3,top:44,bottom:0,width:6,cursor:"col-resize"}:{left:e.showLeft?e.leftW:0,right:e.showRight?e.rightW:0,bottom:e.bottomH-3,height:6,cursor:"row-resize"},s=o=>{o.target.setPointerCapture(o.pointerId),n.current={x:o.clientX,y:o.clientY,v:t==="left"?e.leftW:t==="right"?e.rightW:e.bottomH}},r=o=>{const l=n.current;if(!l)return;const c=D.settings.uiScale,h=(o.clientX-l.x)/c,d=(o.clientY-l.y)/c;jt(t==="left"?{leftW:ph(l.v+h,160,700)}:t==="right"?{rightW:ph(l.v-h,220,800)}:{bottomH:ph(l.v-d,80,900)})},a=()=>jt(t==="left"?{leftW:270}:t==="right"?{rightW:350}:{bottomH:230});return m.jsx("div",{className:"splitter",style:i,onPointerDown:s,onPointerMove:r,onPointerUp:()=>n.current=null,onDoubleClick:a,title:"Drag to resize; double-click for the default size"})}const ph=(t,e,n)=>Math.max(e,Math.min(n,t));Vx();Bx(document.getElementById("root")).render(m.jsx(SN,{}));
