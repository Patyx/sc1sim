(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var wv={exports:{}},mu={},Tv={exports:{}},Xe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Xo=Symbol.for("react.element"),iS=Symbol.for("react.portal"),rS=Symbol.for("react.fragment"),sS=Symbol.for("react.strict_mode"),aS=Symbol.for("react.profiler"),oS=Symbol.for("react.provider"),lS=Symbol.for("react.context"),cS=Symbol.for("react.forward_ref"),uS=Symbol.for("react.suspense"),dS=Symbol.for("react.memo"),hS=Symbol.for("react.lazy"),Cm=Symbol.iterator;function fS(t){return t===null||typeof t!="object"?null:(t=Cm&&t[Cm]||t["@@iterator"],typeof t=="function"?t:null)}var bv={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Av=Object.assign,Rv={};function La(t,e,n){this.props=t,this.context=e,this.refs=Rv,this.updater=n||bv}La.prototype.isReactComponent={};La.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};La.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Cv(){}Cv.prototype=La.prototype;function Jf(t,e,n){this.props=t,this.context=e,this.refs=Rv,this.updater=n||bv}var Qf=Jf.prototype=new Cv;Qf.constructor=Jf;Av(Qf,La.prototype);Qf.isPureReactComponent=!0;var Pm=Array.isArray,Pv=Object.prototype.hasOwnProperty,ep={current:null},Nv={key:!0,ref:!0,__self:!0,__source:!0};function Lv(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)Pv.call(e,i)&&!Nv.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var l=Array(o),c=0;c<o;c++)l[c]=arguments[c+2];r.children=l}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:Xo,type:t,key:s,ref:a,props:r,_owner:ep.current}}function pS(t,e){return{$$typeof:Xo,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function tp(t){return typeof t=="object"&&t!==null&&t.$$typeof===Xo}function mS(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Nm=/\/+/g;function Hu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?mS(""+t.key):e.toString(36)}function cc(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case Xo:case iS:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+Hu(a,0):i,Pm(r)?(n="",t!=null&&(n=t.replace(Nm,"$&/")+"/"),cc(r,e,n,"",function(c){return c})):r!=null&&(tp(r)&&(r=pS(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Nm,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",Pm(t))for(var o=0;o<t.length;o++){s=t[o];var l=i+Hu(s,o);a+=cc(s,e,n,l,r)}else if(l=fS(t),typeof l=="function")for(t=l.call(t),o=0;!(s=t.next()).done;)s=s.value,l=i+Hu(s,o++),a+=cc(s,e,n,l,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function sl(t,e,n){if(t==null)return t;var i=[],r=0;return cc(t,i,"","",function(s){return e.call(n,s,r++)}),i}function gS(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Rn={current:null},uc={transition:null},vS={ReactCurrentDispatcher:Rn,ReactCurrentBatchConfig:uc,ReactCurrentOwner:ep};function Dv(){throw Error("act(...) is not supported in production builds of React.")}Xe.Children={map:sl,forEach:function(t,e,n){sl(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return sl(t,function(){e++}),e},toArray:function(t){return sl(t,function(e){return e})||[]},only:function(t){if(!tp(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Xe.Component=La;Xe.Fragment=rS;Xe.Profiler=aS;Xe.PureComponent=Jf;Xe.StrictMode=sS;Xe.Suspense=uS;Xe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=vS;Xe.act=Dv;Xe.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=Av({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=ep.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(l in e)Pv.call(e,l)&&!Nv.hasOwnProperty(l)&&(i[l]=e[l]===void 0&&o!==void 0?o[l]:e[l])}var l=arguments.length-2;if(l===1)i.children=n;else if(1<l){o=Array(l);for(var c=0;c<l;c++)o[c]=arguments[c+2];i.children=o}return{$$typeof:Xo,type:t.type,key:r,ref:s,props:i,_owner:a}};Xe.createContext=function(t){return t={$$typeof:lS,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:oS,_context:t},t.Consumer=t};Xe.createElement=Lv;Xe.createFactory=function(t){var e=Lv.bind(null,t);return e.type=t,e};Xe.createRef=function(){return{current:null}};Xe.forwardRef=function(t){return{$$typeof:cS,render:t}};Xe.isValidElement=tp;Xe.lazy=function(t){return{$$typeof:hS,_payload:{_status:-1,_result:t},_init:gS}};Xe.memo=function(t,e){return{$$typeof:dS,type:t,compare:e===void 0?null:e}};Xe.startTransition=function(t){var e=uc.transition;uc.transition={};try{t()}finally{uc.transition=e}};Xe.unstable_act=Dv;Xe.useCallback=function(t,e){return Rn.current.useCallback(t,e)};Xe.useContext=function(t){return Rn.current.useContext(t)};Xe.useDebugValue=function(){};Xe.useDeferredValue=function(t){return Rn.current.useDeferredValue(t)};Xe.useEffect=function(t,e){return Rn.current.useEffect(t,e)};Xe.useId=function(){return Rn.current.useId()};Xe.useImperativeHandle=function(t,e,n){return Rn.current.useImperativeHandle(t,e,n)};Xe.useInsertionEffect=function(t,e){return Rn.current.useInsertionEffect(t,e)};Xe.useLayoutEffect=function(t,e){return Rn.current.useLayoutEffect(t,e)};Xe.useMemo=function(t,e){return Rn.current.useMemo(t,e)};Xe.useReducer=function(t,e,n){return Rn.current.useReducer(t,e,n)};Xe.useRef=function(t){return Rn.current.useRef(t)};Xe.useState=function(t){return Rn.current.useState(t)};Xe.useSyncExternalStore=function(t,e,n){return Rn.current.useSyncExternalStore(t,e,n)};Xe.useTransition=function(){return Rn.current.useTransition()};Xe.version="18.3.1";Tv.exports=Xe;var Se=Tv.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var _S=Se,xS=Symbol.for("react.element"),yS=Symbol.for("react.fragment"),SS=Object.prototype.hasOwnProperty,MS=_S.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,ES={key:!0,ref:!0,__self:!0,__source:!0};function Iv(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)SS.call(e,i)&&!ES.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:xS,type:t,key:s,ref:a,props:r,_owner:MS.current}}mu.Fragment=yS;mu.jsx=Iv;mu.jsxs=Iv;wv.exports=mu;var m=wv.exports,Uv={exports:{}},qn={},Fv={exports:{}},Ov={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(k,U){var G=k.length;k.push(U);e:for(;0<G;){var Y=G-1>>>1,ie=k[Y];if(0<r(ie,U))k[Y]=U,k[G]=ie,G=Y;else break e}}function n(k){return k.length===0?null:k[0]}function i(k){if(k.length===0)return null;var U=k[0],G=k.pop();if(G!==U){k[0]=G;e:for(var Y=0,ie=k.length,be=ie>>>1;Y<be;){var q=2*(Y+1)-1,le=k[q],ge=q+1,we=k[ge];if(0>r(le,G))ge<ie&&0>r(we,le)?(k[Y]=we,k[ge]=G,Y=ge):(k[Y]=le,k[q]=G,Y=q);else if(ge<ie&&0>r(we,G))k[Y]=we,k[ge]=G,Y=ge;else break e}}return U}function r(k,U){var G=k.sortIndex-U.sortIndex;return G!==0?G:k.id-U.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var l=[],c=[],h=1,d=null,u=3,f=!1,g=!1,y=!1,v=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,_=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function S(k){for(var U=n(c);U!==null;){if(U.callback===null)i(c);else if(U.startTime<=k)i(c),U.sortIndex=U.expirationTime,e(l,U);else break;U=n(c)}}function E(k){if(y=!1,S(k),!g)if(n(l)!==null)g=!0,K(M);else{var U=n(c);U!==null&&L(E,U.startTime-k)}}function M(k,U){g=!1,y&&(y=!1,p(T),T=-1),f=!0;var G=u;try{for(S(U),d=n(l);d!==null&&(!(d.expirationTime>U)||k&&!F());){var Y=d.callback;if(typeof Y=="function"){d.callback=null,u=d.priorityLevel;var ie=Y(d.expirationTime<=U);U=t.unstable_now(),typeof ie=="function"?d.callback=ie:d===n(l)&&i(l),S(U)}else i(l);d=n(l)}if(d!==null)var be=!0;else{var q=n(c);q!==null&&L(E,q.startTime-U),be=!1}return be}finally{d=null,u=G,f=!1}}var w=!1,x=null,T=-1,I=5,C=-1;function F(){return!(t.unstable_now()-C<I)}function V(){if(x!==null){var k=t.unstable_now();C=k;var U=!0;try{U=x(!0,k)}finally{U?z():(w=!1,x=null)}}else w=!1}var z;if(typeof _=="function")z=function(){_(V)};else if(typeof MessageChannel<"u"){var P=new MessageChannel,W=P.port2;P.port1.onmessage=V,z=function(){W.postMessage(null)}}else z=function(){v(V,0)};function K(k){x=k,w||(w=!0,z())}function L(k,U){T=v(function(){k(t.unstable_now())},U)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(k){k.callback=null},t.unstable_continueExecution=function(){g||f||(g=!0,K(M))},t.unstable_forceFrameRate=function(k){0>k||125<k?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<k?Math.floor(1e3/k):5},t.unstable_getCurrentPriorityLevel=function(){return u},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(k){switch(u){case 1:case 2:case 3:var U=3;break;default:U=u}var G=u;u=U;try{return k()}finally{u=G}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(k,U){switch(k){case 1:case 2:case 3:case 4:case 5:break;default:k=3}var G=u;u=k;try{return U()}finally{u=G}},t.unstable_scheduleCallback=function(k,U,G){var Y=t.unstable_now();switch(typeof G=="object"&&G!==null?(G=G.delay,G=typeof G=="number"&&0<G?Y+G:Y):G=Y,k){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=G+ie,k={id:h++,callback:U,priorityLevel:k,startTime:G,expirationTime:ie,sortIndex:-1},G>Y?(k.sortIndex=G,e(c,k),n(l)===null&&k===n(c)&&(y?(p(T),T=-1):y=!0,L(E,G-Y))):(k.sortIndex=ie,e(l,k),g||f||(g=!0,K(M))),k},t.unstable_shouldYield=F,t.unstable_wrapCallback=function(k){var U=u;return function(){var G=u;u=U;try{return k.apply(this,arguments)}finally{u=G}}}})(Ov);Fv.exports=Ov;var wS=Fv.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var TS=Se,Yn=wS;function se(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var kv=new Set,Mo={};function bs(t,e){ya(t,e),ya(t+"Capture",e)}function ya(t,e){for(Mo[t]=e,t=0;t<e.length;t++)kv.add(e[t])}var fr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),ch=Object.prototype.hasOwnProperty,bS=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,Lm={},Dm={};function AS(t){return ch.call(Dm,t)?!0:ch.call(Lm,t)?!1:bS.test(t)?Dm[t]=!0:(Lm[t]=!0,!1)}function RS(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function CS(t,e,n,i){if(e===null||typeof e>"u"||RS(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Cn(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var cn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){cn[t]=new Cn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];cn[e]=new Cn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){cn[t]=new Cn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){cn[t]=new Cn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){cn[t]=new Cn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){cn[t]=new Cn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){cn[t]=new Cn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){cn[t]=new Cn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){cn[t]=new Cn(t,5,!1,t.toLowerCase(),null,!1,!1)});var np=/[\-:]([a-z])/g;function ip(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(np,ip);cn[e]=new Cn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(np,ip);cn[e]=new Cn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(np,ip);cn[e]=new Cn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){cn[t]=new Cn(t,1,!1,t.toLowerCase(),null,!1,!1)});cn.xlinkHref=new Cn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){cn[t]=new Cn(t,1,!1,t.toLowerCase(),null,!0,!0)});function rp(t,e,n,i){var r=cn.hasOwnProperty(e)?cn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(CS(e,n,r,i)&&(n=null),i||r===null?AS(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var yr=TS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,al=Symbol.for("react.element"),Ks=Symbol.for("react.portal"),Zs=Symbol.for("react.fragment"),sp=Symbol.for("react.strict_mode"),uh=Symbol.for("react.profiler"),Bv=Symbol.for("react.provider"),zv=Symbol.for("react.context"),ap=Symbol.for("react.forward_ref"),dh=Symbol.for("react.suspense"),hh=Symbol.for("react.suspense_list"),op=Symbol.for("react.memo"),Pr=Symbol.for("react.lazy"),Hv=Symbol.for("react.offscreen"),Im=Symbol.iterator;function ka(t){return t===null||typeof t!="object"?null:(t=Im&&t[Im]||t["@@iterator"],typeof t=="function"?t:null)}var At=Object.assign,Gu;function no(t){if(Gu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Gu=e&&e[1]||""}return`
`+Gu+t}var Vu=!1;function Wu(t,e){if(!t||Vu)return"";Vu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var i=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){i=c}t.call(e.prototype)}else{try{throw Error()}catch(c){i=c}t()}}catch(c){if(c&&i&&typeof c.stack=="string"){for(var r=c.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var l=`
`+r[a].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=a&&0<=o);break}}}finally{Vu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?no(t):""}function PS(t){switch(t.tag){case 5:return no(t.type);case 16:return no("Lazy");case 13:return no("Suspense");case 19:return no("SuspenseList");case 0:case 2:case 15:return t=Wu(t.type,!1),t;case 11:return t=Wu(t.type.render,!1),t;case 1:return t=Wu(t.type,!0),t;default:return""}}function fh(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Zs:return"Fragment";case Ks:return"Portal";case uh:return"Profiler";case sp:return"StrictMode";case dh:return"Suspense";case hh:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case zv:return(t.displayName||"Context")+".Consumer";case Bv:return(t._context.displayName||"Context")+".Provider";case ap:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case op:return e=t.displayName||null,e!==null?e:fh(t.type)||"Memo";case Pr:e=t._payload,t=t._init;try{return fh(t(e))}catch{}}return null}function NS(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return fh(e);case 8:return e===sp?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function $r(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function Gv(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function LS(t){var e=Gv(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function ol(t){t._valueTracker||(t._valueTracker=LS(t))}function Vv(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=Gv(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Rc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function ph(t,e){var n=e.checked;return At({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Um(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=$r(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function Wv(t,e){e=e.checked,e!=null&&rp(t,"checked",e,!1)}function mh(t,e){Wv(t,e);var n=$r(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?gh(t,e.type,n):e.hasOwnProperty("defaultValue")&&gh(t,e.type,$r(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Fm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function gh(t,e,n){(e!=="number"||Rc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var io=Array.isArray;function ua(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+$r(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function vh(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(se(91));return At({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Om(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(se(92));if(io(n)){if(1<n.length)throw Error(se(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:$r(n)}}function jv(t,e){var n=$r(e.value),i=$r(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function km(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function Xv(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function _h(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?Xv(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var ll,$v=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(ll=ll||document.createElement("div"),ll.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=ll.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function Eo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var uo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},DS=["Webkit","ms","Moz","O"];Object.keys(uo).forEach(function(t){DS.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),uo[e]=uo[t]})});function Yv(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||uo.hasOwnProperty(t)&&uo[t]?(""+e).trim():e+"px"}function qv(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=Yv(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var IS=At({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function xh(t,e){if(e){if(IS[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(se(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(se(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(se(61))}if(e.style!=null&&typeof e.style!="object")throw Error(se(62))}}function yh(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Sh=null;function lp(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Mh=null,da=null,ha=null;function Bm(t){if(t=qo(t)){if(typeof Mh!="function")throw Error(se(280));var e=t.stateNode;e&&(e=yu(e),Mh(t.stateNode,t.type,e))}}function Kv(t){da?ha?ha.push(t):ha=[t]:da=t}function Zv(){if(da){var t=da,e=ha;if(ha=da=null,Bm(t),e)for(t=0;t<e.length;t++)Bm(e[t])}}function Jv(t,e){return t(e)}function Qv(){}var ju=!1;function e_(t,e,n){if(ju)return t(e,n);ju=!0;try{return Jv(t,e,n)}finally{ju=!1,(da!==null||ha!==null)&&(Qv(),Zv())}}function wo(t,e){var n=t.stateNode;if(n===null)return null;var i=yu(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(se(231,e,typeof n));return n}var Eh=!1;if(fr)try{var Ba={};Object.defineProperty(Ba,"passive",{get:function(){Eh=!0}}),window.addEventListener("test",Ba,Ba),window.removeEventListener("test",Ba,Ba)}catch{Eh=!1}function US(t,e,n,i,r,s,a,o,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(h){this.onError(h)}}var ho=!1,Cc=null,Pc=!1,wh=null,FS={onError:function(t){ho=!0,Cc=t}};function OS(t,e,n,i,r,s,a,o,l){ho=!1,Cc=null,US.apply(FS,arguments)}function kS(t,e,n,i,r,s,a,o,l){if(OS.apply(this,arguments),ho){if(ho){var c=Cc;ho=!1,Cc=null}else throw Error(se(198));Pc||(Pc=!0,wh=c)}}function As(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function t_(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function zm(t){if(As(t)!==t)throw Error(se(188))}function BS(t){var e=t.alternate;if(!e){if(e=As(t),e===null)throw Error(se(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return zm(r),t;if(s===i)return zm(r),e;s=s.sibling}throw Error(se(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(se(189))}}if(n.alternate!==i)throw Error(se(190))}if(n.tag!==3)throw Error(se(188));return n.stateNode.current===n?t:e}function n_(t){return t=BS(t),t!==null?i_(t):null}function i_(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=i_(t);if(e!==null)return e;t=t.sibling}return null}var r_=Yn.unstable_scheduleCallback,Hm=Yn.unstable_cancelCallback,zS=Yn.unstable_shouldYield,HS=Yn.unstable_requestPaint,Lt=Yn.unstable_now,GS=Yn.unstable_getCurrentPriorityLevel,cp=Yn.unstable_ImmediatePriority,s_=Yn.unstable_UserBlockingPriority,Nc=Yn.unstable_NormalPriority,VS=Yn.unstable_LowPriority,a_=Yn.unstable_IdlePriority,gu=null,Bi=null;function WS(t){if(Bi&&typeof Bi.onCommitFiberRoot=="function")try{Bi.onCommitFiberRoot(gu,t,void 0,(t.current.flags&128)===128)}catch{}}var yi=Math.clz32?Math.clz32:$S,jS=Math.log,XS=Math.LN2;function $S(t){return t>>>=0,t===0?32:31-(jS(t)/XS|0)|0}var cl=64,ul=4194304;function ro(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Lc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=ro(o):(s&=a,s!==0&&(i=ro(s)))}else a=n&~r,a!==0?i=ro(a):s!==0&&(i=ro(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-yi(e),r=1<<n,i|=t[n],e&=~r;return i}function YS(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function qS(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-yi(s),o=1<<a,l=r[a];l===-1?(!(o&n)||o&i)&&(r[a]=YS(o,e)):l<=e&&(t.expiredLanes|=o),s&=~o}}function Th(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function o_(){var t=cl;return cl<<=1,!(cl&4194240)&&(cl=64),t}function Xu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function $o(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-yi(e),t[e]=n}function KS(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-yi(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function up(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-yi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var ot=0;function l_(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var c_,dp,u_,d_,h_,bh=!1,dl=[],Br=null,zr=null,Hr=null,To=new Map,bo=new Map,Lr=[],ZS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Gm(t,e){switch(t){case"focusin":case"focusout":Br=null;break;case"dragenter":case"dragleave":zr=null;break;case"mouseover":case"mouseout":Hr=null;break;case"pointerover":case"pointerout":To.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":bo.delete(e.pointerId)}}function za(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=qo(e),e!==null&&dp(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function JS(t,e,n,i,r){switch(e){case"focusin":return Br=za(Br,t,e,n,i,r),!0;case"dragenter":return zr=za(zr,t,e,n,i,r),!0;case"mouseover":return Hr=za(Hr,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return To.set(s,za(To.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,bo.set(s,za(bo.get(s)||null,t,e,n,i,r)),!0}return!1}function f_(t){var e=us(t.target);if(e!==null){var n=As(e);if(n!==null){if(e=n.tag,e===13){if(e=t_(n),e!==null){t.blockedOn=e,h_(t.priority,function(){u_(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function dc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=Ah(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);Sh=i,n.target.dispatchEvent(i),Sh=null}else return e=qo(n),e!==null&&dp(e),t.blockedOn=n,!1;e.shift()}return!0}function Vm(t,e,n){dc(t)&&n.delete(e)}function QS(){bh=!1,Br!==null&&dc(Br)&&(Br=null),zr!==null&&dc(zr)&&(zr=null),Hr!==null&&dc(Hr)&&(Hr=null),To.forEach(Vm),bo.forEach(Vm)}function Ha(t,e){t.blockedOn===e&&(t.blockedOn=null,bh||(bh=!0,Yn.unstable_scheduleCallback(Yn.unstable_NormalPriority,QS)))}function Ao(t){function e(r){return Ha(r,t)}if(0<dl.length){Ha(dl[0],t);for(var n=1;n<dl.length;n++){var i=dl[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Br!==null&&Ha(Br,t),zr!==null&&Ha(zr,t),Hr!==null&&Ha(Hr,t),To.forEach(e),bo.forEach(e),n=0;n<Lr.length;n++)i=Lr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Lr.length&&(n=Lr[0],n.blockedOn===null);)f_(n),n.blockedOn===null&&Lr.shift()}var fa=yr.ReactCurrentBatchConfig,Dc=!0;function eM(t,e,n,i){var r=ot,s=fa.transition;fa.transition=null;try{ot=1,hp(t,e,n,i)}finally{ot=r,fa.transition=s}}function tM(t,e,n,i){var r=ot,s=fa.transition;fa.transition=null;try{ot=4,hp(t,e,n,i)}finally{ot=r,fa.transition=s}}function hp(t,e,n,i){if(Dc){var r=Ah(t,e,n,i);if(r===null)nd(t,e,i,Ic,n),Gm(t,i);else if(JS(r,t,e,n,i))i.stopPropagation();else if(Gm(t,i),e&4&&-1<ZS.indexOf(t)){for(;r!==null;){var s=qo(r);if(s!==null&&c_(s),s=Ah(t,e,n,i),s===null&&nd(t,e,i,Ic,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else nd(t,e,i,null,n)}}var Ic=null;function Ah(t,e,n,i){if(Ic=null,t=lp(i),t=us(t),t!==null)if(e=As(t),e===null)t=null;else if(n=e.tag,n===13){if(t=t_(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Ic=t,null}function p_(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(GS()){case cp:return 1;case s_:return 4;case Nc:case VS:return 16;case a_:return 536870912;default:return 16}default:return 16}}var Ur=null,fp=null,hc=null;function m_(){if(hc)return hc;var t,e=fp,n=e.length,i,r="value"in Ur?Ur.value:Ur.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return hc=r.slice(t,1<i?1-i:void 0)}function fc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function hl(){return!0}function Wm(){return!1}function Kn(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?hl:Wm,this.isPropagationStopped=Wm,this}return At(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=hl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=hl)},persist:function(){},isPersistent:hl}),e}var Da={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},pp=Kn(Da),Yo=At({},Da,{view:0,detail:0}),nM=Kn(Yo),$u,Yu,Ga,vu=At({},Yo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:mp,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Ga&&(Ga&&t.type==="mousemove"?($u=t.screenX-Ga.screenX,Yu=t.screenY-Ga.screenY):Yu=$u=0,Ga=t),$u)},movementY:function(t){return"movementY"in t?t.movementY:Yu}}),jm=Kn(vu),iM=At({},vu,{dataTransfer:0}),rM=Kn(iM),sM=At({},Yo,{relatedTarget:0}),qu=Kn(sM),aM=At({},Da,{animationName:0,elapsedTime:0,pseudoElement:0}),oM=Kn(aM),lM=At({},Da,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),cM=Kn(lM),uM=At({},Da,{data:0}),Xm=Kn(uM),dM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},hM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},fM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function pM(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=fM[t])?!!e[t]:!1}function mp(){return pM}var mM=At({},Yo,{key:function(t){if(t.key){var e=dM[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=fc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?hM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:mp,charCode:function(t){return t.type==="keypress"?fc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?fc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),gM=Kn(mM),vM=At({},vu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),$m=Kn(vM),_M=At({},Yo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:mp}),xM=Kn(_M),yM=At({},Da,{propertyName:0,elapsedTime:0,pseudoElement:0}),SM=Kn(yM),MM=At({},vu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),EM=Kn(MM),wM=[9,13,27,32],gp=fr&&"CompositionEvent"in window,fo=null;fr&&"documentMode"in document&&(fo=document.documentMode);var TM=fr&&"TextEvent"in window&&!fo,g_=fr&&(!gp||fo&&8<fo&&11>=fo),Ym=" ",qm=!1;function v_(t,e){switch(t){case"keyup":return wM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function __(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Js=!1;function bM(t,e){switch(t){case"compositionend":return __(e);case"keypress":return e.which!==32?null:(qm=!0,Ym);case"textInput":return t=e.data,t===Ym&&qm?null:t;default:return null}}function AM(t,e){if(Js)return t==="compositionend"||!gp&&v_(t,e)?(t=m_(),hc=fp=Ur=null,Js=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return g_&&e.locale!=="ko"?null:e.data;default:return null}}var RM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Km(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!RM[t.type]:e==="textarea"}function x_(t,e,n,i){Kv(i),e=Uc(e,"onChange"),0<e.length&&(n=new pp("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var po=null,Ro=null;function CM(t){P_(t,0)}function _u(t){var e=ta(t);if(Vv(e))return t}function PM(t,e){if(t==="change")return e}var y_=!1;if(fr){var Ku;if(fr){var Zu="oninput"in document;if(!Zu){var Zm=document.createElement("div");Zm.setAttribute("oninput","return;"),Zu=typeof Zm.oninput=="function"}Ku=Zu}else Ku=!1;y_=Ku&&(!document.documentMode||9<document.documentMode)}function Jm(){po&&(po.detachEvent("onpropertychange",S_),Ro=po=null)}function S_(t){if(t.propertyName==="value"&&_u(Ro)){var e=[];x_(e,Ro,t,lp(t)),e_(CM,e)}}function NM(t,e,n){t==="focusin"?(Jm(),po=e,Ro=n,po.attachEvent("onpropertychange",S_)):t==="focusout"&&Jm()}function LM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return _u(Ro)}function DM(t,e){if(t==="click")return _u(e)}function IM(t,e){if(t==="input"||t==="change")return _u(e)}function UM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Mi=typeof Object.is=="function"?Object.is:UM;function Co(t,e){if(Mi(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!ch.call(e,r)||!Mi(t[r],e[r]))return!1}return!0}function Qm(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function eg(t,e){var n=Qm(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Qm(n)}}function M_(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?M_(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function E_(){for(var t=window,e=Rc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Rc(t.document)}return e}function vp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function FM(t){var e=E_(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&M_(n.ownerDocument.documentElement,n)){if(i!==null&&vp(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=eg(n,s);var a=eg(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var OM=fr&&"documentMode"in document&&11>=document.documentMode,Qs=null,Rh=null,mo=null,Ch=!1;function tg(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Ch||Qs==null||Qs!==Rc(i)||(i=Qs,"selectionStart"in i&&vp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),mo&&Co(mo,i)||(mo=i,i=Uc(Rh,"onSelect"),0<i.length&&(e=new pp("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Qs)))}function fl(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var ea={animationend:fl("Animation","AnimationEnd"),animationiteration:fl("Animation","AnimationIteration"),animationstart:fl("Animation","AnimationStart"),transitionend:fl("Transition","TransitionEnd")},Ju={},w_={};fr&&(w_=document.createElement("div").style,"AnimationEvent"in window||(delete ea.animationend.animation,delete ea.animationiteration.animation,delete ea.animationstart.animation),"TransitionEvent"in window||delete ea.transitionend.transition);function xu(t){if(Ju[t])return Ju[t];if(!ea[t])return t;var e=ea[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in w_)return Ju[t]=e[n];return t}var T_=xu("animationend"),b_=xu("animationiteration"),A_=xu("animationstart"),R_=xu("transitionend"),C_=new Map,ng="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Zr(t,e){C_.set(t,e),bs(e,[t])}for(var Qu=0;Qu<ng.length;Qu++){var ed=ng[Qu],kM=ed.toLowerCase(),BM=ed[0].toUpperCase()+ed.slice(1);Zr(kM,"on"+BM)}Zr(T_,"onAnimationEnd");Zr(b_,"onAnimationIteration");Zr(A_,"onAnimationStart");Zr("dblclick","onDoubleClick");Zr("focusin","onFocus");Zr("focusout","onBlur");Zr(R_,"onTransitionEnd");ya("onMouseEnter",["mouseout","mouseover"]);ya("onMouseLeave",["mouseout","mouseover"]);ya("onPointerEnter",["pointerout","pointerover"]);ya("onPointerLeave",["pointerout","pointerover"]);bs("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));bs("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));bs("onBeforeInput",["compositionend","keypress","textInput","paste"]);bs("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));bs("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));bs("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var so="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),zM=new Set("cancel close invalid load scroll toggle".split(" ").concat(so));function ig(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,kS(i,e,void 0,t),t.currentTarget=null}function P_(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],l=o.instance,c=o.currentTarget;if(o=o.listener,l!==s&&r.isPropagationStopped())break e;ig(r,o,c),s=l}else for(a=0;a<i.length;a++){if(o=i[a],l=o.instance,c=o.currentTarget,o=o.listener,l!==s&&r.isPropagationStopped())break e;ig(r,o,c),s=l}}}if(Pc)throw t=wh,Pc=!1,wh=null,t}function mt(t,e){var n=e[Ih];n===void 0&&(n=e[Ih]=new Set);var i=t+"__bubble";n.has(i)||(N_(e,t,2,!1),n.add(i))}function td(t,e,n){var i=0;e&&(i|=4),N_(n,t,i,e)}var pl="_reactListening"+Math.random().toString(36).slice(2);function Po(t){if(!t[pl]){t[pl]=!0,kv.forEach(function(n){n!=="selectionchange"&&(zM.has(n)||td(n,!1,t),td(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[pl]||(e[pl]=!0,td("selectionchange",!1,e))}}function N_(t,e,n,i){switch(p_(e)){case 1:var r=eM;break;case 4:r=tM;break;default:r=hp}n=r.bind(null,e,n,t),r=void 0,!Eh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function nd(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var l=a.tag;if((l===3||l===4)&&(l=a.stateNode.containerInfo,l===r||l.nodeType===8&&l.parentNode===r))return;a=a.return}for(;o!==null;){if(a=us(o),a===null)return;if(l=a.tag,l===5||l===6){i=s=a;continue e}o=o.parentNode}}i=i.return}e_(function(){var c=s,h=lp(n),d=[];e:{var u=C_.get(t);if(u!==void 0){var f=pp,g=t;switch(t){case"keypress":if(fc(n)===0)break e;case"keydown":case"keyup":f=gM;break;case"focusin":g="focus",f=qu;break;case"focusout":g="blur",f=qu;break;case"beforeblur":case"afterblur":f=qu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=jm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=rM;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=xM;break;case T_:case b_:case A_:f=oM;break;case R_:f=SM;break;case"scroll":f=nM;break;case"wheel":f=EM;break;case"copy":case"cut":case"paste":f=cM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=$m}var y=(e&4)!==0,v=!y&&t==="scroll",p=y?u!==null?u+"Capture":null:u;y=[];for(var _=c,S;_!==null;){S=_;var E=S.stateNode;if(S.tag===5&&E!==null&&(S=E,p!==null&&(E=wo(_,p),E!=null&&y.push(No(_,E,S)))),v)break;_=_.return}0<y.length&&(u=new f(u,g,null,n,h),d.push({event:u,listeners:y}))}}if(!(e&7)){e:{if(u=t==="mouseover"||t==="pointerover",f=t==="mouseout"||t==="pointerout",u&&n!==Sh&&(g=n.relatedTarget||n.fromElement)&&(us(g)||g[pr]))break e;if((f||u)&&(u=h.window===h?h:(u=h.ownerDocument)?u.defaultView||u.parentWindow:window,f?(g=n.relatedTarget||n.toElement,f=c,g=g?us(g):null,g!==null&&(v=As(g),g!==v||g.tag!==5&&g.tag!==6)&&(g=null)):(f=null,g=c),f!==g)){if(y=jm,E="onMouseLeave",p="onMouseEnter",_="mouse",(t==="pointerout"||t==="pointerover")&&(y=$m,E="onPointerLeave",p="onPointerEnter",_="pointer"),v=f==null?u:ta(f),S=g==null?u:ta(g),u=new y(E,_+"leave",f,n,h),u.target=v,u.relatedTarget=S,E=null,us(h)===c&&(y=new y(p,_+"enter",g,n,h),y.target=S,y.relatedTarget=v,E=y),v=E,f&&g)t:{for(y=f,p=g,_=0,S=y;S;S=Cs(S))_++;for(S=0,E=p;E;E=Cs(E))S++;for(;0<_-S;)y=Cs(y),_--;for(;0<S-_;)p=Cs(p),S--;for(;_--;){if(y===p||p!==null&&y===p.alternate)break t;y=Cs(y),p=Cs(p)}y=null}else y=null;f!==null&&rg(d,u,f,y,!1),g!==null&&v!==null&&rg(d,v,g,y,!0)}}e:{if(u=c?ta(c):window,f=u.nodeName&&u.nodeName.toLowerCase(),f==="select"||f==="input"&&u.type==="file")var M=PM;else if(Km(u))if(y_)M=IM;else{M=LM;var w=NM}else(f=u.nodeName)&&f.toLowerCase()==="input"&&(u.type==="checkbox"||u.type==="radio")&&(M=DM);if(M&&(M=M(t,c))){x_(d,M,n,h);break e}w&&w(t,u,c),t==="focusout"&&(w=u._wrapperState)&&w.controlled&&u.type==="number"&&gh(u,"number",u.value)}switch(w=c?ta(c):window,t){case"focusin":(Km(w)||w.contentEditable==="true")&&(Qs=w,Rh=c,mo=null);break;case"focusout":mo=Rh=Qs=null;break;case"mousedown":Ch=!0;break;case"contextmenu":case"mouseup":case"dragend":Ch=!1,tg(d,n,h);break;case"selectionchange":if(OM)break;case"keydown":case"keyup":tg(d,n,h)}var x;if(gp)e:{switch(t){case"compositionstart":var T="onCompositionStart";break e;case"compositionend":T="onCompositionEnd";break e;case"compositionupdate":T="onCompositionUpdate";break e}T=void 0}else Js?v_(t,n)&&(T="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(T="onCompositionStart");T&&(g_&&n.locale!=="ko"&&(Js||T!=="onCompositionStart"?T==="onCompositionEnd"&&Js&&(x=m_()):(Ur=h,fp="value"in Ur?Ur.value:Ur.textContent,Js=!0)),w=Uc(c,T),0<w.length&&(T=new Xm(T,t,null,n,h),d.push({event:T,listeners:w}),x?T.data=x:(x=__(n),x!==null&&(T.data=x)))),(x=TM?bM(t,n):AM(t,n))&&(c=Uc(c,"onBeforeInput"),0<c.length&&(h=new Xm("onBeforeInput","beforeinput",null,n,h),d.push({event:h,listeners:c}),h.data=x))}P_(d,e)})}function No(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Uc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=wo(t,n),s!=null&&i.unshift(No(t,s,r)),s=wo(t,e),s!=null&&i.push(No(t,s,r))),t=t.return}return i}function Cs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function rg(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,l=o.alternate,c=o.stateNode;if(l!==null&&l===i)break;o.tag===5&&c!==null&&(o=c,r?(l=wo(n,s),l!=null&&a.unshift(No(n,l,o))):r||(l=wo(n,s),l!=null&&a.push(No(n,l,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var HM=/\r\n?/g,GM=/\u0000|\uFFFD/g;function sg(t){return(typeof t=="string"?t:""+t).replace(HM,`
`).replace(GM,"")}function ml(t,e,n){if(e=sg(e),sg(t)!==e&&n)throw Error(se(425))}function Fc(){}var Ph=null,Nh=null;function Lh(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var Dh=typeof setTimeout=="function"?setTimeout:void 0,VM=typeof clearTimeout=="function"?clearTimeout:void 0,ag=typeof Promise=="function"?Promise:void 0,WM=typeof queueMicrotask=="function"?queueMicrotask:typeof ag<"u"?function(t){return ag.resolve(null).then(t).catch(jM)}:Dh;function jM(t){setTimeout(function(){throw t})}function id(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Ao(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Ao(e)}function Gr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function og(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Ia=Math.random().toString(36).slice(2),Fi="__reactFiber$"+Ia,Lo="__reactProps$"+Ia,pr="__reactContainer$"+Ia,Ih="__reactEvents$"+Ia,XM="__reactListeners$"+Ia,$M="__reactHandles$"+Ia;function us(t){var e=t[Fi];if(e)return e;for(var n=t.parentNode;n;){if(e=n[pr]||n[Fi]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=og(t);t!==null;){if(n=t[Fi])return n;t=og(t)}return e}t=n,n=t.parentNode}return null}function qo(t){return t=t[Fi]||t[pr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ta(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(se(33))}function yu(t){return t[Lo]||null}var Uh=[],na=-1;function Jr(t){return{current:t}}function gt(t){0>na||(t.current=Uh[na],Uh[na]=null,na--)}function pt(t,e){na++,Uh[na]=t.current,t.current=e}var Yr={},vn=Jr(Yr),Fn=Jr(!1),xs=Yr;function Sa(t,e){var n=t.type.contextTypes;if(!n)return Yr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function On(t){return t=t.childContextTypes,t!=null}function Oc(){gt(Fn),gt(vn)}function lg(t,e,n){if(vn.current!==Yr)throw Error(se(168));pt(vn,e),pt(Fn,n)}function L_(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(se(108,NS(t)||"Unknown",r));return At({},n,i)}function kc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Yr,xs=vn.current,pt(vn,t),pt(Fn,Fn.current),!0}function cg(t,e,n){var i=t.stateNode;if(!i)throw Error(se(169));n?(t=L_(t,e,xs),i.__reactInternalMemoizedMergedChildContext=t,gt(Fn),gt(vn),pt(vn,t)):gt(Fn),pt(Fn,n)}var Qi=null,Su=!1,rd=!1;function D_(t){Qi===null?Qi=[t]:Qi.push(t)}function YM(t){Su=!0,D_(t)}function Qr(){if(!rd&&Qi!==null){rd=!0;var t=0,e=ot;try{var n=Qi;for(ot=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Qi=null,Su=!1}catch(r){throw Qi!==null&&(Qi=Qi.slice(t+1)),r_(cp,Qr),r}finally{ot=e,rd=!1}}return null}var ia=[],ra=0,Bc=null,zc=0,ii=[],ri=0,ys=null,nr=1,ir="";function ls(t,e){ia[ra++]=zc,ia[ra++]=Bc,Bc=t,zc=e}function I_(t,e,n){ii[ri++]=nr,ii[ri++]=ir,ii[ri++]=ys,ys=t;var i=nr;t=ir;var r=32-yi(i)-1;i&=~(1<<r),n+=1;var s=32-yi(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,nr=1<<32-yi(e)+r|n<<r|i,ir=s+t}else nr=1<<s|n<<r|i,ir=t}function _p(t){t.return!==null&&(ls(t,1),I_(t,1,0))}function xp(t){for(;t===Bc;)Bc=ia[--ra],ia[ra]=null,zc=ia[--ra],ia[ra]=null;for(;t===ys;)ys=ii[--ri],ii[ri]=null,ir=ii[--ri],ii[ri]=null,nr=ii[--ri],ii[ri]=null}var Xn=null,jn=null,xt=!1,_i=null;function U_(t,e){var n=ai(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function ug(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Xn=t,jn=Gr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Xn=t,jn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=ys!==null?{id:nr,overflow:ir}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=ai(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Xn=t,jn=null,!0):!1;default:return!1}}function Fh(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Oh(t){if(xt){var e=jn;if(e){var n=e;if(!ug(t,e)){if(Fh(t))throw Error(se(418));e=Gr(n.nextSibling);var i=Xn;e&&ug(t,e)?U_(i,n):(t.flags=t.flags&-4097|2,xt=!1,Xn=t)}}else{if(Fh(t))throw Error(se(418));t.flags=t.flags&-4097|2,xt=!1,Xn=t}}}function dg(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Xn=t}function gl(t){if(t!==Xn)return!1;if(!xt)return dg(t),xt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Lh(t.type,t.memoizedProps)),e&&(e=jn)){if(Fh(t))throw F_(),Error(se(418));for(;e;)U_(t,e),e=Gr(e.nextSibling)}if(dg(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(se(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){jn=Gr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}jn=null}}else jn=Xn?Gr(t.stateNode.nextSibling):null;return!0}function F_(){for(var t=jn;t;)t=Gr(t.nextSibling)}function Ma(){jn=Xn=null,xt=!1}function yp(t){_i===null?_i=[t]:_i.push(t)}var qM=yr.ReactCurrentBatchConfig;function Va(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(se(309));var i=n.stateNode}if(!i)throw Error(se(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(se(284));if(!n._owner)throw Error(se(290,t))}return t}function vl(t,e){throw t=Object.prototype.toString.call(e),Error(se(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function hg(t){var e=t._init;return e(t._payload)}function O_(t){function e(p,_){if(t){var S=p.deletions;S===null?(p.deletions=[_],p.flags|=16):S.push(_)}}function n(p,_){if(!t)return null;for(;_!==null;)e(p,_),_=_.sibling;return null}function i(p,_){for(p=new Map;_!==null;)_.key!==null?p.set(_.key,_):p.set(_.index,_),_=_.sibling;return p}function r(p,_){return p=Xr(p,_),p.index=0,p.sibling=null,p}function s(p,_,S){return p.index=S,t?(S=p.alternate,S!==null?(S=S.index,S<_?(p.flags|=2,_):S):(p.flags|=2,_)):(p.flags|=1048576,_)}function a(p){return t&&p.alternate===null&&(p.flags|=2),p}function o(p,_,S,E){return _===null||_.tag!==6?(_=dd(S,p.mode,E),_.return=p,_):(_=r(_,S),_.return=p,_)}function l(p,_,S,E){var M=S.type;return M===Zs?h(p,_,S.props.children,E,S.key):_!==null&&(_.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===Pr&&hg(M)===_.type)?(E=r(_,S.props),E.ref=Va(p,_,S),E.return=p,E):(E=yc(S.type,S.key,S.props,null,p.mode,E),E.ref=Va(p,_,S),E.return=p,E)}function c(p,_,S,E){return _===null||_.tag!==4||_.stateNode.containerInfo!==S.containerInfo||_.stateNode.implementation!==S.implementation?(_=hd(S,p.mode,E),_.return=p,_):(_=r(_,S.children||[]),_.return=p,_)}function h(p,_,S,E,M){return _===null||_.tag!==7?(_=vs(S,p.mode,E,M),_.return=p,_):(_=r(_,S),_.return=p,_)}function d(p,_,S){if(typeof _=="string"&&_!==""||typeof _=="number")return _=dd(""+_,p.mode,S),_.return=p,_;if(typeof _=="object"&&_!==null){switch(_.$$typeof){case al:return S=yc(_.type,_.key,_.props,null,p.mode,S),S.ref=Va(p,null,_),S.return=p,S;case Ks:return _=hd(_,p.mode,S),_.return=p,_;case Pr:var E=_._init;return d(p,E(_._payload),S)}if(io(_)||ka(_))return _=vs(_,p.mode,S,null),_.return=p,_;vl(p,_)}return null}function u(p,_,S,E){var M=_!==null?_.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return M!==null?null:o(p,_,""+S,E);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case al:return S.key===M?l(p,_,S,E):null;case Ks:return S.key===M?c(p,_,S,E):null;case Pr:return M=S._init,u(p,_,M(S._payload),E)}if(io(S)||ka(S))return M!==null?null:h(p,_,S,E,null);vl(p,S)}return null}function f(p,_,S,E,M){if(typeof E=="string"&&E!==""||typeof E=="number")return p=p.get(S)||null,o(_,p,""+E,M);if(typeof E=="object"&&E!==null){switch(E.$$typeof){case al:return p=p.get(E.key===null?S:E.key)||null,l(_,p,E,M);case Ks:return p=p.get(E.key===null?S:E.key)||null,c(_,p,E,M);case Pr:var w=E._init;return f(p,_,S,w(E._payload),M)}if(io(E)||ka(E))return p=p.get(S)||null,h(_,p,E,M,null);vl(_,E)}return null}function g(p,_,S,E){for(var M=null,w=null,x=_,T=_=0,I=null;x!==null&&T<S.length;T++){x.index>T?(I=x,x=null):I=x.sibling;var C=u(p,x,S[T],E);if(C===null){x===null&&(x=I);break}t&&x&&C.alternate===null&&e(p,x),_=s(C,_,T),w===null?M=C:w.sibling=C,w=C,x=I}if(T===S.length)return n(p,x),xt&&ls(p,T),M;if(x===null){for(;T<S.length;T++)x=d(p,S[T],E),x!==null&&(_=s(x,_,T),w===null?M=x:w.sibling=x,w=x);return xt&&ls(p,T),M}for(x=i(p,x);T<S.length;T++)I=f(x,p,T,S[T],E),I!==null&&(t&&I.alternate!==null&&x.delete(I.key===null?T:I.key),_=s(I,_,T),w===null?M=I:w.sibling=I,w=I);return t&&x.forEach(function(F){return e(p,F)}),xt&&ls(p,T),M}function y(p,_,S,E){var M=ka(S);if(typeof M!="function")throw Error(se(150));if(S=M.call(S),S==null)throw Error(se(151));for(var w=M=null,x=_,T=_=0,I=null,C=S.next();x!==null&&!C.done;T++,C=S.next()){x.index>T?(I=x,x=null):I=x.sibling;var F=u(p,x,C.value,E);if(F===null){x===null&&(x=I);break}t&&x&&F.alternate===null&&e(p,x),_=s(F,_,T),w===null?M=F:w.sibling=F,w=F,x=I}if(C.done)return n(p,x),xt&&ls(p,T),M;if(x===null){for(;!C.done;T++,C=S.next())C=d(p,C.value,E),C!==null&&(_=s(C,_,T),w===null?M=C:w.sibling=C,w=C);return xt&&ls(p,T),M}for(x=i(p,x);!C.done;T++,C=S.next())C=f(x,p,T,C.value,E),C!==null&&(t&&C.alternate!==null&&x.delete(C.key===null?T:C.key),_=s(C,_,T),w===null?M=C:w.sibling=C,w=C);return t&&x.forEach(function(V){return e(p,V)}),xt&&ls(p,T),M}function v(p,_,S,E){if(typeof S=="object"&&S!==null&&S.type===Zs&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case al:e:{for(var M=S.key,w=_;w!==null;){if(w.key===M){if(M=S.type,M===Zs){if(w.tag===7){n(p,w.sibling),_=r(w,S.props.children),_.return=p,p=_;break e}}else if(w.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===Pr&&hg(M)===w.type){n(p,w.sibling),_=r(w,S.props),_.ref=Va(p,w,S),_.return=p,p=_;break e}n(p,w);break}else e(p,w);w=w.sibling}S.type===Zs?(_=vs(S.props.children,p.mode,E,S.key),_.return=p,p=_):(E=yc(S.type,S.key,S.props,null,p.mode,E),E.ref=Va(p,_,S),E.return=p,p=E)}return a(p);case Ks:e:{for(w=S.key;_!==null;){if(_.key===w)if(_.tag===4&&_.stateNode.containerInfo===S.containerInfo&&_.stateNode.implementation===S.implementation){n(p,_.sibling),_=r(_,S.children||[]),_.return=p,p=_;break e}else{n(p,_);break}else e(p,_);_=_.sibling}_=hd(S,p.mode,E),_.return=p,p=_}return a(p);case Pr:return w=S._init,v(p,_,w(S._payload),E)}if(io(S))return g(p,_,S,E);if(ka(S))return y(p,_,S,E);vl(p,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,_!==null&&_.tag===6?(n(p,_.sibling),_=r(_,S),_.return=p,p=_):(n(p,_),_=dd(S,p.mode,E),_.return=p,p=_),a(p)):n(p,_)}return v}var Ea=O_(!0),k_=O_(!1),Hc=Jr(null),Gc=null,sa=null,Sp=null;function Mp(){Sp=sa=Gc=null}function Ep(t){var e=Hc.current;gt(Hc),t._currentValue=e}function kh(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function pa(t,e){Gc=t,Sp=sa=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Dn=!0),t.firstContext=null)}function li(t){var e=t._currentValue;if(Sp!==t)if(t={context:t,memoizedValue:e,next:null},sa===null){if(Gc===null)throw Error(se(308));sa=t,Gc.dependencies={lanes:0,firstContext:t}}else sa=sa.next=t;return e}var ds=null;function wp(t){ds===null?ds=[t]:ds.push(t)}function B_(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,wp(e)):(n.next=r.next,r.next=n),e.interleaved=n,mr(t,i)}function mr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Nr=!1;function Tp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function z_(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function cr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Vr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,Qe&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,mr(t,n)}return r=i.interleaved,r===null?(e.next=e,wp(i)):(e.next=r.next,r.next=e),i.interleaved=e,mr(t,n)}function pc(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,up(t,n)}}function fg(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Vc(t,e,n,i){var r=t.updateQueue;Nr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var l=o,c=l.next;l.next=null,a===null?s=c:a.next=c,a=l;var h=t.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==a&&(o===null?h.firstBaseUpdate=c:o.next=c,h.lastBaseUpdate=l))}if(s!==null){var d=r.baseState;a=0,h=c=l=null,o=s;do{var u=o.lane,f=o.eventTime;if((i&u)===u){h!==null&&(h=h.next={eventTime:f,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var g=t,y=o;switch(u=e,f=n,y.tag){case 1:if(g=y.payload,typeof g=="function"){d=g.call(f,d,u);break e}d=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=y.payload,u=typeof g=="function"?g.call(f,d,u):g,u==null)break e;d=At({},d,u);break e;case 2:Nr=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,u=r.effects,u===null?r.effects=[o]:u.push(o))}else f={eventTime:f,lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(c=h=f,l=d):h=h.next=f,a|=u;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;u=o,o=u.next,u.next=null,r.lastBaseUpdate=u,r.shared.pending=null}}while(!0);if(h===null&&(l=d),r.baseState=l,r.firstBaseUpdate=c,r.lastBaseUpdate=h,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Ms|=a,t.lanes=a,t.memoizedState=d}}function pg(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(se(191,r));r.call(i)}}}var Ko={},zi=Jr(Ko),Do=Jr(Ko),Io=Jr(Ko);function hs(t){if(t===Ko)throw Error(se(174));return t}function bp(t,e){switch(pt(Io,e),pt(Do,t),pt(zi,Ko),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:_h(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=_h(e,t)}gt(zi),pt(zi,e)}function wa(){gt(zi),gt(Do),gt(Io)}function H_(t){hs(Io.current);var e=hs(zi.current),n=_h(e,t.type);e!==n&&(pt(Do,t),pt(zi,n))}function Ap(t){Do.current===t&&(gt(zi),gt(Do))}var Et=Jr(0);function Wc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var sd=[];function Rp(){for(var t=0;t<sd.length;t++)sd[t]._workInProgressVersionPrimary=null;sd.length=0}var mc=yr.ReactCurrentDispatcher,ad=yr.ReactCurrentBatchConfig,Ss=0,bt=null,Gt=null,Zt=null,jc=!1,go=!1,Uo=0,KM=0;function hn(){throw Error(se(321))}function Cp(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Mi(t[n],e[n]))return!1;return!0}function Pp(t,e,n,i,r,s){if(Ss=s,bt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,mc.current=t===null||t.memoizedState===null?eE:tE,t=n(i,r),go){s=0;do{if(go=!1,Uo=0,25<=s)throw Error(se(301));s+=1,Zt=Gt=null,e.updateQueue=null,mc.current=nE,t=n(i,r)}while(go)}if(mc.current=Xc,e=Gt!==null&&Gt.next!==null,Ss=0,Zt=Gt=bt=null,jc=!1,e)throw Error(se(300));return t}function Np(){var t=Uo!==0;return Uo=0,t}function Di(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Zt===null?bt.memoizedState=Zt=t:Zt=Zt.next=t,Zt}function ci(){if(Gt===null){var t=bt.alternate;t=t!==null?t.memoizedState:null}else t=Gt.next;var e=Zt===null?bt.memoizedState:Zt.next;if(e!==null)Zt=e,Gt=t;else{if(t===null)throw Error(se(310));Gt=t,t={memoizedState:Gt.memoizedState,baseState:Gt.baseState,baseQueue:Gt.baseQueue,queue:Gt.queue,next:null},Zt===null?bt.memoizedState=Zt=t:Zt=Zt.next=t}return Zt}function Fo(t,e){return typeof e=="function"?e(t):e}function od(t){var e=ci(),n=e.queue;if(n===null)throw Error(se(311));n.lastRenderedReducer=t;var i=Gt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,l=null,c=s;do{var h=c.lane;if((Ss&h)===h)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),i=c.hasEagerState?c.eagerState:t(i,c.action);else{var d={lane:h,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(o=l=d,a=i):l=l.next=d,bt.lanes|=h,Ms|=h}c=c.next}while(c!==null&&c!==s);l===null?a=i:l.next=o,Mi(i,e.memoizedState)||(Dn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=l,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,bt.lanes|=s,Ms|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function ld(t){var e=ci(),n=e.queue;if(n===null)throw Error(se(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);Mi(s,e.memoizedState)||(Dn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function G_(){}function V_(t,e){var n=bt,i=ci(),r=e(),s=!Mi(i.memoizedState,r);if(s&&(i.memoizedState=r,Dn=!0),i=i.queue,Lp(X_.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||Zt!==null&&Zt.memoizedState.tag&1){if(n.flags|=2048,Oo(9,j_.bind(null,n,i,r,e),void 0,null),Jt===null)throw Error(se(349));Ss&30||W_(n,e,r)}return r}function W_(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=bt.updateQueue,e===null?(e={lastEffect:null,stores:null},bt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function j_(t,e,n,i){e.value=n,e.getSnapshot=i,$_(e)&&Y_(t)}function X_(t,e,n){return n(function(){$_(e)&&Y_(t)})}function $_(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Mi(t,n)}catch{return!0}}function Y_(t){var e=mr(t,1);e!==null&&Si(e,t,1,-1)}function mg(t){var e=Di();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Fo,lastRenderedState:t},e.queue=t,t=t.dispatch=QM.bind(null,bt,t),[e.memoizedState,t]}function Oo(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=bt.updateQueue,e===null?(e={lastEffect:null,stores:null},bt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function q_(){return ci().memoizedState}function gc(t,e,n,i){var r=Di();bt.flags|=t,r.memoizedState=Oo(1|e,n,void 0,i===void 0?null:i)}function Mu(t,e,n,i){var r=ci();i=i===void 0?null:i;var s=void 0;if(Gt!==null){var a=Gt.memoizedState;if(s=a.destroy,i!==null&&Cp(i,a.deps)){r.memoizedState=Oo(e,n,s,i);return}}bt.flags|=t,r.memoizedState=Oo(1|e,n,s,i)}function gg(t,e){return gc(8390656,8,t,e)}function Lp(t,e){return Mu(2048,8,t,e)}function K_(t,e){return Mu(4,2,t,e)}function Z_(t,e){return Mu(4,4,t,e)}function J_(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Q_(t,e,n){return n=n!=null?n.concat([t]):null,Mu(4,4,J_.bind(null,e,t),n)}function Dp(){}function ex(t,e){var n=ci();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Cp(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function tx(t,e){var n=ci();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Cp(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function nx(t,e,n){return Ss&21?(Mi(n,e)||(n=o_(),bt.lanes|=n,Ms|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Dn=!0),t.memoizedState=n)}function ZM(t,e){var n=ot;ot=n!==0&&4>n?n:4,t(!0);var i=ad.transition;ad.transition={};try{t(!1),e()}finally{ot=n,ad.transition=i}}function ix(){return ci().memoizedState}function JM(t,e,n){var i=jr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},rx(t))sx(e,n);else if(n=B_(t,e,n,i),n!==null){var r=Tn();Si(n,t,i,r),ax(n,e,i)}}function QM(t,e,n){var i=jr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(rx(t))sx(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,Mi(o,a)){var l=e.interleaved;l===null?(r.next=r,wp(e)):(r.next=l.next,l.next=r),e.interleaved=r;return}}catch{}finally{}n=B_(t,e,r,i),n!==null&&(r=Tn(),Si(n,t,i,r),ax(n,e,i))}}function rx(t){var e=t.alternate;return t===bt||e!==null&&e===bt}function sx(t,e){go=jc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function ax(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,up(t,n)}}var Xc={readContext:li,useCallback:hn,useContext:hn,useEffect:hn,useImperativeHandle:hn,useInsertionEffect:hn,useLayoutEffect:hn,useMemo:hn,useReducer:hn,useRef:hn,useState:hn,useDebugValue:hn,useDeferredValue:hn,useTransition:hn,useMutableSource:hn,useSyncExternalStore:hn,useId:hn,unstable_isNewReconciler:!1},eE={readContext:li,useCallback:function(t,e){return Di().memoizedState=[t,e===void 0?null:e],t},useContext:li,useEffect:gg,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,gc(4194308,4,J_.bind(null,e,t),n)},useLayoutEffect:function(t,e){return gc(4194308,4,t,e)},useInsertionEffect:function(t,e){return gc(4,2,t,e)},useMemo:function(t,e){var n=Di();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Di();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=JM.bind(null,bt,t),[i.memoizedState,t]},useRef:function(t){var e=Di();return t={current:t},e.memoizedState=t},useState:mg,useDebugValue:Dp,useDeferredValue:function(t){return Di().memoizedState=t},useTransition:function(){var t=mg(!1),e=t[0];return t=ZM.bind(null,t[1]),Di().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=bt,r=Di();if(xt){if(n===void 0)throw Error(se(407));n=n()}else{if(n=e(),Jt===null)throw Error(se(349));Ss&30||W_(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,gg(X_.bind(null,i,s,t),[t]),i.flags|=2048,Oo(9,j_.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Di(),e=Jt.identifierPrefix;if(xt){var n=ir,i=nr;n=(i&~(1<<32-yi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Uo++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=KM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},tE={readContext:li,useCallback:ex,useContext:li,useEffect:Lp,useImperativeHandle:Q_,useInsertionEffect:K_,useLayoutEffect:Z_,useMemo:tx,useReducer:od,useRef:q_,useState:function(){return od(Fo)},useDebugValue:Dp,useDeferredValue:function(t){var e=ci();return nx(e,Gt.memoizedState,t)},useTransition:function(){var t=od(Fo)[0],e=ci().memoizedState;return[t,e]},useMutableSource:G_,useSyncExternalStore:V_,useId:ix,unstable_isNewReconciler:!1},nE={readContext:li,useCallback:ex,useContext:li,useEffect:Lp,useImperativeHandle:Q_,useInsertionEffect:K_,useLayoutEffect:Z_,useMemo:tx,useReducer:ld,useRef:q_,useState:function(){return ld(Fo)},useDebugValue:Dp,useDeferredValue:function(t){var e=ci();return Gt===null?e.memoizedState=t:nx(e,Gt.memoizedState,t)},useTransition:function(){var t=ld(Fo)[0],e=ci().memoizedState;return[t,e]},useMutableSource:G_,useSyncExternalStore:V_,useId:ix,unstable_isNewReconciler:!1};function gi(t,e){if(t&&t.defaultProps){e=At({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Bh(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:At({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var Eu={isMounted:function(t){return(t=t._reactInternals)?As(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=Tn(),r=jr(t),s=cr(i,r);s.payload=e,n!=null&&(s.callback=n),e=Vr(t,s,r),e!==null&&(Si(e,t,r,i),pc(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=Tn(),r=jr(t),s=cr(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Vr(t,s,r),e!==null&&(Si(e,t,r,i),pc(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=Tn(),i=jr(t),r=cr(n,i);r.tag=2,e!=null&&(r.callback=e),e=Vr(t,r,i),e!==null&&(Si(e,t,i,n),pc(e,t,i))}};function vg(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!Co(n,i)||!Co(r,s):!0}function ox(t,e,n){var i=!1,r=Yr,s=e.contextType;return typeof s=="object"&&s!==null?s=li(s):(r=On(e)?xs:vn.current,i=e.contextTypes,s=(i=i!=null)?Sa(t,r):Yr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=Eu,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function _g(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&Eu.enqueueReplaceState(e,e.state,null)}function zh(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},Tp(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=li(s):(s=On(e)?xs:vn.current,r.context=Sa(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Bh(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&Eu.enqueueReplaceState(r,r.state,null),Vc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Ta(t,e){try{var n="",i=e;do n+=PS(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function cd(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Hh(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var iE=typeof WeakMap=="function"?WeakMap:Map;function lx(t,e,n){n=cr(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){Yc||(Yc=!0,Zh=i),Hh(t,e)},n}function cx(t,e,n){n=cr(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Hh(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Hh(t,e),typeof i!="function"&&(Wr===null?Wr=new Set([this]):Wr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function xg(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new iE;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=vE.bind(null,t,e,n),e.then(t,t))}function yg(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Sg(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=cr(-1,1),e.tag=2,Vr(n,e,1))),n.lanes|=1),t)}var rE=yr.ReactCurrentOwner,Dn=!1;function En(t,e,n,i){e.child=t===null?k_(e,null,n,i):Ea(e,t.child,n,i)}function Mg(t,e,n,i,r){n=n.render;var s=e.ref;return pa(e,r),i=Pp(t,e,n,i,s,r),n=Np(),t!==null&&!Dn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,gr(t,e,r)):(xt&&n&&_p(e),e.flags|=1,En(t,e,i,r),e.child)}function Eg(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Hp(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,ux(t,e,s,i,r)):(t=yc(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:Co,n(a,i)&&t.ref===e.ref)return gr(t,e,r)}return e.flags|=1,t=Xr(s,i),t.ref=e.ref,t.return=e,e.child=t}function ux(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(Co(s,i)&&t.ref===e.ref)if(Dn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Dn=!0);else return e.lanes=t.lanes,gr(t,e,r)}return Gh(t,e,n,i,r)}function dx(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},pt(oa,Hn),Hn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,pt(oa,Hn),Hn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,pt(oa,Hn),Hn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,pt(oa,Hn),Hn|=i;return En(t,e,r,n),e.child}function hx(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Gh(t,e,n,i,r){var s=On(n)?xs:vn.current;return s=Sa(e,s),pa(e,r),n=Pp(t,e,n,i,s,r),i=Np(),t!==null&&!Dn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,gr(t,e,r)):(xt&&i&&_p(e),e.flags|=1,En(t,e,n,r),e.child)}function wg(t,e,n,i,r){if(On(n)){var s=!0;kc(e)}else s=!1;if(pa(e,r),e.stateNode===null)vc(t,e),ox(e,n,i),zh(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var l=a.context,c=n.contextType;typeof c=="object"&&c!==null?c=li(c):(c=On(n)?xs:vn.current,c=Sa(e,c));var h=n.getDerivedStateFromProps,d=typeof h=="function"||typeof a.getSnapshotBeforeUpdate=="function";d||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||l!==c)&&_g(e,a,i,c),Nr=!1;var u=e.memoizedState;a.state=u,Vc(e,i,a,r),l=e.memoizedState,o!==i||u!==l||Fn.current||Nr?(typeof h=="function"&&(Bh(e,n,h,i),l=e.memoizedState),(o=Nr||vg(e,n,o,i,u,l,c))?(d||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=l),a.props=i,a.state=l,a.context=c,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,z_(t,e),o=e.memoizedProps,c=e.type===e.elementType?o:gi(e.type,o),a.props=c,d=e.pendingProps,u=a.context,l=n.contextType,typeof l=="object"&&l!==null?l=li(l):(l=On(n)?xs:vn.current,l=Sa(e,l));var f=n.getDerivedStateFromProps;(h=typeof f=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==d||u!==l)&&_g(e,a,i,l),Nr=!1,u=e.memoizedState,a.state=u,Vc(e,i,a,r);var g=e.memoizedState;o!==d||u!==g||Fn.current||Nr?(typeof f=="function"&&(Bh(e,n,f,i),g=e.memoizedState),(c=Nr||vg(e,n,c,i,u,g,l)||!1)?(h||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,g,l),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,g,l)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),a.props=i,a.state=g,a.context=l,i=c):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),i=!1)}return Vh(t,e,n,i,s,r)}function Vh(t,e,n,i,r,s){hx(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&cg(e,n,!1),gr(t,e,s);i=e.stateNode,rE.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=Ea(e,t.child,null,s),e.child=Ea(e,null,o,s)):En(t,e,o,s),e.memoizedState=i.state,r&&cg(e,n,!0),e.child}function fx(t){var e=t.stateNode;e.pendingContext?lg(t,e.pendingContext,e.pendingContext!==e.context):e.context&&lg(t,e.context,!1),bp(t,e.containerInfo)}function Tg(t,e,n,i,r){return Ma(),yp(r),e.flags|=256,En(t,e,n,i),e.child}var Wh={dehydrated:null,treeContext:null,retryLane:0};function jh(t){return{baseLanes:t,cachePool:null,transitions:null}}function px(t,e,n){var i=e.pendingProps,r=Et.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),pt(Et,r&1),t===null)return Oh(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=bu(a,i,0,null),t=vs(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=jh(n),e.memoizedState=Wh,t):Ip(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return sE(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var l={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=l,e.deletions=null):(i=Xr(r,l),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Xr(o,s):(s=vs(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?jh(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=Wh,i}return s=t.child,t=s.sibling,i=Xr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Ip(t,e){return e=bu({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function _l(t,e,n,i){return i!==null&&yp(i),Ea(e,t.child,null,n),t=Ip(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function sE(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=cd(Error(se(422))),_l(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=bu({mode:"visible",children:i.children},r,0,null),s=vs(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Ea(e,t.child,null,a),e.child.memoizedState=jh(a),e.memoizedState=Wh,s);if(!(e.mode&1))return _l(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(se(419)),i=cd(s,i,void 0),_l(t,e,a,i)}if(o=(a&t.childLanes)!==0,Dn||o){if(i=Jt,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,mr(t,r),Si(i,t,r,-1))}return zp(),i=cd(Error(se(421))),_l(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=_E.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,jn=Gr(r.nextSibling),Xn=e,xt=!0,_i=null,t!==null&&(ii[ri++]=nr,ii[ri++]=ir,ii[ri++]=ys,nr=t.id,ir=t.overflow,ys=e),e=Ip(e,i.children),e.flags|=4096,e)}function bg(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),kh(t.return,e,n)}function ud(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function mx(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(En(t,e,i.children,n),i=Et.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&bg(t,n,e);else if(t.tag===19)bg(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(pt(Et,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Wc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),ud(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Wc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}ud(e,!0,n,null,s);break;case"together":ud(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function vc(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function gr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Ms|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(se(153));if(e.child!==null){for(t=e.child,n=Xr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Xr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function aE(t,e,n){switch(e.tag){case 3:fx(e),Ma();break;case 5:H_(e);break;case 1:On(e.type)&&kc(e);break;case 4:bp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;pt(Hc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(pt(Et,Et.current&1),e.flags|=128,null):n&e.child.childLanes?px(t,e,n):(pt(Et,Et.current&1),t=gr(t,e,n),t!==null?t.sibling:null);pt(Et,Et.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return mx(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),pt(Et,Et.current),i)break;return null;case 22:case 23:return e.lanes=0,dx(t,e,n)}return gr(t,e,n)}var gx,Xh,vx,_x;gx=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Xh=function(){};vx=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,hs(zi.current);var s=null;switch(n){case"input":r=ph(t,r),i=ph(t,i),s=[];break;case"select":r=At({},r,{value:void 0}),i=At({},i,{value:void 0}),s=[];break;case"textarea":r=vh(t,r),i=vh(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Fc)}xh(n,i);var a;n=null;for(c in r)if(!i.hasOwnProperty(c)&&r.hasOwnProperty(c)&&r[c]!=null)if(c==="style"){var o=r[c];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(Mo.hasOwnProperty(c)?s||(s=[]):(s=s||[]).push(c,null));for(c in i){var l=i[c];if(o=r!=null?r[c]:void 0,i.hasOwnProperty(c)&&l!==o&&(l!=null||o!=null))if(c==="style")if(o){for(a in o)!o.hasOwnProperty(a)||l&&l.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in l)l.hasOwnProperty(a)&&o[a]!==l[a]&&(n||(n={}),n[a]=l[a])}else n||(s||(s=[]),s.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,o=o?o.__html:void 0,l!=null&&o!==l&&(s=s||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(s=s||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(Mo.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&mt("scroll",t),s||o===l||(s=[])):(s=s||[]).push(c,l))}n&&(s=s||[]).push("style",n);var c=s;(e.updateQueue=c)&&(e.flags|=4)}};_x=function(t,e,n,i){n!==i&&(e.flags|=4)};function Wa(t,e){if(!xt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function fn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function oE(t,e,n){var i=e.pendingProps;switch(xp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return fn(e),null;case 1:return On(e.type)&&Oc(),fn(e),null;case 3:return i=e.stateNode,wa(),gt(Fn),gt(vn),Rp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(gl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,_i!==null&&(ef(_i),_i=null))),Xh(t,e),fn(e),null;case 5:Ap(e);var r=hs(Io.current);if(n=e.type,t!==null&&e.stateNode!=null)vx(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(se(166));return fn(e),null}if(t=hs(zi.current),gl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Fi]=e,i[Lo]=s,t=(e.mode&1)!==0,n){case"dialog":mt("cancel",i),mt("close",i);break;case"iframe":case"object":case"embed":mt("load",i);break;case"video":case"audio":for(r=0;r<so.length;r++)mt(so[r],i);break;case"source":mt("error",i);break;case"img":case"image":case"link":mt("error",i),mt("load",i);break;case"details":mt("toggle",i);break;case"input":Um(i,s),mt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},mt("invalid",i);break;case"textarea":Om(i,s),mt("invalid",i)}xh(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&ml(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&ml(i.textContent,o,t),r=["children",""+o]):Mo.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&mt("scroll",i)}switch(n){case"input":ol(i),Fm(i,s,!0);break;case"textarea":ol(i),km(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Fc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=Xv(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[Fi]=e,t[Lo]=i,gx(t,e,!1,!1),e.stateNode=t;e:{switch(a=yh(n,i),n){case"dialog":mt("cancel",t),mt("close",t),r=i;break;case"iframe":case"object":case"embed":mt("load",t),r=i;break;case"video":case"audio":for(r=0;r<so.length;r++)mt(so[r],t);r=i;break;case"source":mt("error",t),r=i;break;case"img":case"image":case"link":mt("error",t),mt("load",t),r=i;break;case"details":mt("toggle",t),r=i;break;case"input":Um(t,i),r=ph(t,i),mt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=At({},i,{value:void 0}),mt("invalid",t);break;case"textarea":Om(t,i),r=vh(t,i),mt("invalid",t);break;default:r=i}xh(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var l=o[s];s==="style"?qv(t,l):s==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&$v(t,l)):s==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&Eo(t,l):typeof l=="number"&&Eo(t,""+l):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(Mo.hasOwnProperty(s)?l!=null&&s==="onScroll"&&mt("scroll",t):l!=null&&rp(t,s,l,a))}switch(n){case"input":ol(t),Fm(t,i,!1);break;case"textarea":ol(t),km(t);break;case"option":i.value!=null&&t.setAttribute("value",""+$r(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?ua(t,!!i.multiple,s,!1):i.defaultValue!=null&&ua(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Fc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return fn(e),null;case 6:if(t&&e.stateNode!=null)_x(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(se(166));if(n=hs(Io.current),hs(zi.current),gl(e)){if(i=e.stateNode,n=e.memoizedProps,i[Fi]=e,(s=i.nodeValue!==n)&&(t=Xn,t!==null))switch(t.tag){case 3:ml(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&ml(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Fi]=e,e.stateNode=i}return fn(e),null;case 13:if(gt(Et),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(xt&&jn!==null&&e.mode&1&&!(e.flags&128))F_(),Ma(),e.flags|=98560,s=!1;else if(s=gl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(se(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(se(317));s[Fi]=e}else Ma(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;fn(e),s=!1}else _i!==null&&(ef(_i),_i=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Et.current&1?Wt===0&&(Wt=3):zp())),e.updateQueue!==null&&(e.flags|=4),fn(e),null);case 4:return wa(),Xh(t,e),t===null&&Po(e.stateNode.containerInfo),fn(e),null;case 10:return Ep(e.type._context),fn(e),null;case 17:return On(e.type)&&Oc(),fn(e),null;case 19:if(gt(Et),s=e.memoizedState,s===null)return fn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Wa(s,!1);else{if(Wt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=Wc(t),a!==null){for(e.flags|=128,Wa(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return pt(Et,Et.current&1|2),e.child}t=t.sibling}s.tail!==null&&Lt()>ba&&(e.flags|=128,i=!0,Wa(s,!1),e.lanes=4194304)}else{if(!i)if(t=Wc(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Wa(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!xt)return fn(e),null}else 2*Lt()-s.renderingStartTime>ba&&n!==1073741824&&(e.flags|=128,i=!0,Wa(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Lt(),e.sibling=null,n=Et.current,pt(Et,i?n&1|2:n&1),e):(fn(e),null);case 22:case 23:return Bp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?Hn&1073741824&&(fn(e),e.subtreeFlags&6&&(e.flags|=8192)):fn(e),null;case 24:return null;case 25:return null}throw Error(se(156,e.tag))}function lE(t,e){switch(xp(e),e.tag){case 1:return On(e.type)&&Oc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return wa(),gt(Fn),gt(vn),Rp(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Ap(e),null;case 13:if(gt(Et),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(se(340));Ma()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return gt(Et),null;case 4:return wa(),null;case 10:return Ep(e.type._context),null;case 22:case 23:return Bp(),null;case 24:return null;default:return null}}var xl=!1,gn=!1,cE=typeof WeakSet=="function"?WeakSet:Set,Te=null;function aa(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Rt(t,e,i)}else n.current=null}function $h(t,e,n){try{n()}catch(i){Rt(t,e,i)}}var Ag=!1;function uE(t,e){if(Ph=Dc,t=E_(),vp(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,l=-1,c=0,h=0,d=t,u=null;t:for(;;){for(var f;d!==n||r!==0&&d.nodeType!==3||(o=a+r),d!==s||i!==0&&d.nodeType!==3||(l=a+i),d.nodeType===3&&(a+=d.nodeValue.length),(f=d.firstChild)!==null;)u=d,d=f;for(;;){if(d===t)break t;if(u===n&&++c===r&&(o=a),u===s&&++h===i&&(l=a),(f=d.nextSibling)!==null)break;d=u,u=d.parentNode}d=f}n=o===-1||l===-1?null:{start:o,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(Nh={focusedElem:t,selectionRange:n},Dc=!1,Te=e;Te!==null;)if(e=Te,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,Te=t;else for(;Te!==null;){e=Te;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var y=g.memoizedProps,v=g.memoizedState,p=e.stateNode,_=p.getSnapshotBeforeUpdate(e.elementType===e.type?y:gi(e.type,y),v);p.__reactInternalSnapshotBeforeUpdate=_}break;case 3:var S=e.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(se(163))}}catch(E){Rt(e,e.return,E)}if(t=e.sibling,t!==null){t.return=e.return,Te=t;break}Te=e.return}return g=Ag,Ag=!1,g}function vo(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&$h(e,n,s)}r=r.next}while(r!==i)}}function wu(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Yh(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function xx(t){var e=t.alternate;e!==null&&(t.alternate=null,xx(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Fi],delete e[Lo],delete e[Ih],delete e[XM],delete e[$M])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function yx(t){return t.tag===5||t.tag===3||t.tag===4}function Rg(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||yx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function qh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Fc));else if(i!==4&&(t=t.child,t!==null))for(qh(t,e,n),t=t.sibling;t!==null;)qh(t,e,n),t=t.sibling}function Kh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Kh(t,e,n),t=t.sibling;t!==null;)Kh(t,e,n),t=t.sibling}var nn=null,vi=!1;function Er(t,e,n){for(n=n.child;n!==null;)Sx(t,e,n),n=n.sibling}function Sx(t,e,n){if(Bi&&typeof Bi.onCommitFiberUnmount=="function")try{Bi.onCommitFiberUnmount(gu,n)}catch{}switch(n.tag){case 5:gn||aa(n,e);case 6:var i=nn,r=vi;nn=null,Er(t,e,n),nn=i,vi=r,nn!==null&&(vi?(t=nn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):nn.removeChild(n.stateNode));break;case 18:nn!==null&&(vi?(t=nn,n=n.stateNode,t.nodeType===8?id(t.parentNode,n):t.nodeType===1&&id(t,n),Ao(t)):id(nn,n.stateNode));break;case 4:i=nn,r=vi,nn=n.stateNode.containerInfo,vi=!0,Er(t,e,n),nn=i,vi=r;break;case 0:case 11:case 14:case 15:if(!gn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&$h(n,e,a),r=r.next}while(r!==i)}Er(t,e,n);break;case 1:if(!gn&&(aa(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){Rt(n,e,o)}Er(t,e,n);break;case 21:Er(t,e,n);break;case 22:n.mode&1?(gn=(i=gn)||n.memoizedState!==null,Er(t,e,n),gn=i):Er(t,e,n);break;default:Er(t,e,n)}}function Cg(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new cE),e.forEach(function(i){var r=xE.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function di(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:nn=o.stateNode,vi=!1;break e;case 3:nn=o.stateNode.containerInfo,vi=!0;break e;case 4:nn=o.stateNode.containerInfo,vi=!0;break e}o=o.return}if(nn===null)throw Error(se(160));Sx(s,a,r),nn=null,vi=!1;var l=r.alternate;l!==null&&(l.return=null),r.return=null}catch(c){Rt(r,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Mx(e,t),e=e.sibling}function Mx(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(di(e,t),bi(t),i&4){try{vo(3,t,t.return),wu(3,t)}catch(y){Rt(t,t.return,y)}try{vo(5,t,t.return)}catch(y){Rt(t,t.return,y)}}break;case 1:di(e,t),bi(t),i&512&&n!==null&&aa(n,n.return);break;case 5:if(di(e,t),bi(t),i&512&&n!==null&&aa(n,n.return),t.flags&32){var r=t.stateNode;try{Eo(r,"")}catch(y){Rt(t,t.return,y)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&Wv(r,s),yh(o,a);var c=yh(o,s);for(a=0;a<l.length;a+=2){var h=l[a],d=l[a+1];h==="style"?qv(r,d):h==="dangerouslySetInnerHTML"?$v(r,d):h==="children"?Eo(r,d):rp(r,h,d,c)}switch(o){case"input":mh(r,s);break;case"textarea":jv(r,s);break;case"select":var u=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var f=s.value;f!=null?ua(r,!!s.multiple,f,!1):u!==!!s.multiple&&(s.defaultValue!=null?ua(r,!!s.multiple,s.defaultValue,!0):ua(r,!!s.multiple,s.multiple?[]:"",!1))}r[Lo]=s}catch(y){Rt(t,t.return,y)}}break;case 6:if(di(e,t),bi(t),i&4){if(t.stateNode===null)throw Error(se(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(y){Rt(t,t.return,y)}}break;case 3:if(di(e,t),bi(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Ao(e.containerInfo)}catch(y){Rt(t,t.return,y)}break;case 4:di(e,t),bi(t);break;case 13:di(e,t),bi(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Op=Lt())),i&4&&Cg(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(gn=(c=gn)||h,di(e,t),gn=c):di(e,t),bi(t),i&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!h&&t.mode&1)for(Te=t,h=t.child;h!==null;){for(d=Te=h;Te!==null;){switch(u=Te,f=u.child,u.tag){case 0:case 11:case 14:case 15:vo(4,u,u.return);break;case 1:aa(u,u.return);var g=u.stateNode;if(typeof g.componentWillUnmount=="function"){i=u,n=u.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(y){Rt(i,n,y)}}break;case 5:aa(u,u.return);break;case 22:if(u.memoizedState!==null){Ng(d);continue}}f!==null?(f.return=u,Te=f):Ng(d)}h=h.sibling}e:for(h=null,d=t;;){if(d.tag===5){if(h===null){h=d;try{r=d.stateNode,c?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=d.stateNode,l=d.memoizedProps.style,a=l!=null&&l.hasOwnProperty("display")?l.display:null,o.style.display=Yv("display",a))}catch(y){Rt(t,t.return,y)}}}else if(d.tag===6){if(h===null)try{d.stateNode.nodeValue=c?"":d.memoizedProps}catch(y){Rt(t,t.return,y)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===t)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===t)break e;for(;d.sibling===null;){if(d.return===null||d.return===t)break e;h===d&&(h=null),d=d.return}h===d&&(h=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:di(e,t),bi(t),i&4&&Cg(t);break;case 21:break;default:di(e,t),bi(t)}}function bi(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(yx(n)){var i=n;break e}n=n.return}throw Error(se(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(Eo(r,""),i.flags&=-33);var s=Rg(t);Kh(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=Rg(t);qh(t,o,a);break;default:throw Error(se(161))}}catch(l){Rt(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function dE(t,e,n){Te=t,Ex(t)}function Ex(t,e,n){for(var i=(t.mode&1)!==0;Te!==null;){var r=Te,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||xl;if(!a){var o=r.alternate,l=o!==null&&o.memoizedState!==null||gn;o=xl;var c=gn;if(xl=a,(gn=l)&&!c)for(Te=r;Te!==null;)a=Te,l=a.child,a.tag===22&&a.memoizedState!==null?Lg(r):l!==null?(l.return=a,Te=l):Lg(r);for(;s!==null;)Te=s,Ex(s),s=s.sibling;Te=r,xl=o,gn=c}Pg(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,Te=s):Pg(t)}}function Pg(t){for(;Te!==null;){var e=Te;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:gn||wu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!gn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:gi(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&pg(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}pg(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var h=c.memoizedState;if(h!==null){var d=h.dehydrated;d!==null&&Ao(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(se(163))}gn||e.flags&512&&Yh(e)}catch(u){Rt(e,e.return,u)}}if(e===t){Te=null;break}if(n=e.sibling,n!==null){n.return=e.return,Te=n;break}Te=e.return}}function Ng(t){for(;Te!==null;){var e=Te;if(e===t){Te=null;break}var n=e.sibling;if(n!==null){n.return=e.return,Te=n;break}Te=e.return}}function Lg(t){for(;Te!==null;){var e=Te;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{wu(4,e)}catch(l){Rt(e,n,l)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(l){Rt(e,r,l)}}var s=e.return;try{Yh(e)}catch(l){Rt(e,s,l)}break;case 5:var a=e.return;try{Yh(e)}catch(l){Rt(e,a,l)}}}catch(l){Rt(e,e.return,l)}if(e===t){Te=null;break}var o=e.sibling;if(o!==null){o.return=e.return,Te=o;break}Te=e.return}}var hE=Math.ceil,$c=yr.ReactCurrentDispatcher,Up=yr.ReactCurrentOwner,oi=yr.ReactCurrentBatchConfig,Qe=0,Jt=null,Ft=null,ln=0,Hn=0,oa=Jr(0),Wt=0,ko=null,Ms=0,Tu=0,Fp=0,_o=null,Ln=null,Op=0,ba=1/0,Ji=null,Yc=!1,Zh=null,Wr=null,yl=!1,Fr=null,qc=0,xo=0,Jh=null,_c=-1,xc=0;function Tn(){return Qe&6?Lt():_c!==-1?_c:_c=Lt()}function jr(t){return t.mode&1?Qe&2&&ln!==0?ln&-ln:qM.transition!==null?(xc===0&&(xc=o_()),xc):(t=ot,t!==0||(t=window.event,t=t===void 0?16:p_(t.type)),t):1}function Si(t,e,n,i){if(50<xo)throw xo=0,Jh=null,Error(se(185));$o(t,n,i),(!(Qe&2)||t!==Jt)&&(t===Jt&&(!(Qe&2)&&(Tu|=n),Wt===4&&Dr(t,ln)),kn(t,i),n===1&&Qe===0&&!(e.mode&1)&&(ba=Lt()+500,Su&&Qr()))}function kn(t,e){var n=t.callbackNode;qS(t,e);var i=Lc(t,t===Jt?ln:0);if(i===0)n!==null&&Hm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Hm(n),e===1)t.tag===0?YM(Dg.bind(null,t)):D_(Dg.bind(null,t)),WM(function(){!(Qe&6)&&Qr()}),n=null;else{switch(l_(i)){case 1:n=cp;break;case 4:n=s_;break;case 16:n=Nc;break;case 536870912:n=a_;break;default:n=Nc}n=Nx(n,wx.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function wx(t,e){if(_c=-1,xc=0,Qe&6)throw Error(se(327));var n=t.callbackNode;if(ma()&&t.callbackNode!==n)return null;var i=Lc(t,t===Jt?ln:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Kc(t,i);else{e=i;var r=Qe;Qe|=2;var s=bx();(Jt!==t||ln!==e)&&(Ji=null,ba=Lt()+500,gs(t,e));do try{mE();break}catch(o){Tx(t,o)}while(!0);Mp(),$c.current=s,Qe=r,Ft!==null?e=0:(Jt=null,ln=0,e=Wt)}if(e!==0){if(e===2&&(r=Th(t),r!==0&&(i=r,e=Qh(t,r))),e===1)throw n=ko,gs(t,0),Dr(t,i),kn(t,Lt()),n;if(e===6)Dr(t,i);else{if(r=t.current.alternate,!(i&30)&&!fE(r)&&(e=Kc(t,i),e===2&&(s=Th(t),s!==0&&(i=s,e=Qh(t,s))),e===1))throw n=ko,gs(t,0),Dr(t,i),kn(t,Lt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(se(345));case 2:cs(t,Ln,Ji);break;case 3:if(Dr(t,i),(i&130023424)===i&&(e=Op+500-Lt(),10<e)){if(Lc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){Tn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=Dh(cs.bind(null,t,Ln,Ji),e);break}cs(t,Ln,Ji);break;case 4:if(Dr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-yi(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Lt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*hE(i/1960))-i,10<i){t.timeoutHandle=Dh(cs.bind(null,t,Ln,Ji),i);break}cs(t,Ln,Ji);break;case 5:cs(t,Ln,Ji);break;default:throw Error(se(329))}}}return kn(t,Lt()),t.callbackNode===n?wx.bind(null,t):null}function Qh(t,e){var n=_o;return t.current.memoizedState.isDehydrated&&(gs(t,e).flags|=256),t=Kc(t,e),t!==2&&(e=Ln,Ln=n,e!==null&&ef(e)),t}function ef(t){Ln===null?Ln=t:Ln.push.apply(Ln,t)}function fE(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Mi(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Dr(t,e){for(e&=~Fp,e&=~Tu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-yi(e),i=1<<n;t[n]=-1,e&=~i}}function Dg(t){if(Qe&6)throw Error(se(327));ma();var e=Lc(t,0);if(!(e&1))return kn(t,Lt()),null;var n=Kc(t,e);if(t.tag!==0&&n===2){var i=Th(t);i!==0&&(e=i,n=Qh(t,i))}if(n===1)throw n=ko,gs(t,0),Dr(t,e),kn(t,Lt()),n;if(n===6)throw Error(se(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,cs(t,Ln,Ji),kn(t,Lt()),null}function kp(t,e){var n=Qe;Qe|=1;try{return t(e)}finally{Qe=n,Qe===0&&(ba=Lt()+500,Su&&Qr())}}function Es(t){Fr!==null&&Fr.tag===0&&!(Qe&6)&&ma();var e=Qe;Qe|=1;var n=oi.transition,i=ot;try{if(oi.transition=null,ot=1,t)return t()}finally{ot=i,oi.transition=n,Qe=e,!(Qe&6)&&Qr()}}function Bp(){Hn=oa.current,gt(oa)}function gs(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,VM(n)),Ft!==null)for(n=Ft.return;n!==null;){var i=n;switch(xp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Oc();break;case 3:wa(),gt(Fn),gt(vn),Rp();break;case 5:Ap(i);break;case 4:wa();break;case 13:gt(Et);break;case 19:gt(Et);break;case 10:Ep(i.type._context);break;case 22:case 23:Bp()}n=n.return}if(Jt=t,Ft=t=Xr(t.current,null),ln=Hn=e,Wt=0,ko=null,Fp=Tu=Ms=0,Ln=_o=null,ds!==null){for(e=0;e<ds.length;e++)if(n=ds[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}ds=null}return t}function Tx(t,e){do{var n=Ft;try{if(Mp(),mc.current=Xc,jc){for(var i=bt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}jc=!1}if(Ss=0,Zt=Gt=bt=null,go=!1,Uo=0,Up.current=null,n===null||n.return===null){Wt=1,ko=e,Ft=null;break}e:{var s=t,a=n.return,o=n,l=e;if(e=ln,o.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,h=o,d=h.tag;if(!(h.mode&1)&&(d===0||d===11||d===15)){var u=h.alternate;u?(h.updateQueue=u.updateQueue,h.memoizedState=u.memoizedState,h.lanes=u.lanes):(h.updateQueue=null,h.memoizedState=null)}var f=yg(a);if(f!==null){f.flags&=-257,Sg(f,a,o,s,e),f.mode&1&&xg(s,c,e),e=f,l=c;var g=e.updateQueue;if(g===null){var y=new Set;y.add(l),e.updateQueue=y}else g.add(l);break e}else{if(!(e&1)){xg(s,c,e),zp();break e}l=Error(se(426))}}else if(xt&&o.mode&1){var v=yg(a);if(v!==null){!(v.flags&65536)&&(v.flags|=256),Sg(v,a,o,s,e),yp(Ta(l,o));break e}}s=l=Ta(l,o),Wt!==4&&(Wt=2),_o===null?_o=[s]:_o.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var p=lx(s,l,e);fg(s,p);break e;case 1:o=l;var _=s.type,S=s.stateNode;if(!(s.flags&128)&&(typeof _.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(Wr===null||!Wr.has(S)))){s.flags|=65536,e&=-e,s.lanes|=e;var E=cx(s,o,e);fg(s,E);break e}}s=s.return}while(s!==null)}Rx(n)}catch(M){e=M,Ft===n&&n!==null&&(Ft=n=n.return);continue}break}while(!0)}function bx(){var t=$c.current;return $c.current=Xc,t===null?Xc:t}function zp(){(Wt===0||Wt===3||Wt===2)&&(Wt=4),Jt===null||!(Ms&268435455)&&!(Tu&268435455)||Dr(Jt,ln)}function Kc(t,e){var n=Qe;Qe|=2;var i=bx();(Jt!==t||ln!==e)&&(Ji=null,gs(t,e));do try{pE();break}catch(r){Tx(t,r)}while(!0);if(Mp(),Qe=n,$c.current=i,Ft!==null)throw Error(se(261));return Jt=null,ln=0,Wt}function pE(){for(;Ft!==null;)Ax(Ft)}function mE(){for(;Ft!==null&&!zS();)Ax(Ft)}function Ax(t){var e=Px(t.alternate,t,Hn);t.memoizedProps=t.pendingProps,e===null?Rx(t):Ft=e,Up.current=null}function Rx(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=lE(n,e),n!==null){n.flags&=32767,Ft=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Wt=6,Ft=null;return}}else if(n=oE(n,e,Hn),n!==null){Ft=n;return}if(e=e.sibling,e!==null){Ft=e;return}Ft=e=t}while(e!==null);Wt===0&&(Wt=5)}function cs(t,e,n){var i=ot,r=oi.transition;try{oi.transition=null,ot=1,gE(t,e,n,i)}finally{oi.transition=r,ot=i}return null}function gE(t,e,n,i){do ma();while(Fr!==null);if(Qe&6)throw Error(se(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(se(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(KS(t,s),t===Jt&&(Ft=Jt=null,ln=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||yl||(yl=!0,Nx(Nc,function(){return ma(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=oi.transition,oi.transition=null;var a=ot;ot=1;var o=Qe;Qe|=4,Up.current=null,uE(t,n),Mx(n,t),FM(Nh),Dc=!!Ph,Nh=Ph=null,t.current=n,dE(n),HS(),Qe=o,ot=a,oi.transition=s}else t.current=n;if(yl&&(yl=!1,Fr=t,qc=r),s=t.pendingLanes,s===0&&(Wr=null),WS(n.stateNode),kn(t,Lt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(Yc)throw Yc=!1,t=Zh,Zh=null,t;return qc&1&&t.tag!==0&&ma(),s=t.pendingLanes,s&1?t===Jh?xo++:(xo=0,Jh=t):xo=0,Qr(),null}function ma(){if(Fr!==null){var t=l_(qc),e=oi.transition,n=ot;try{if(oi.transition=null,ot=16>t?16:t,Fr===null)var i=!1;else{if(t=Fr,Fr=null,qc=0,Qe&6)throw Error(se(331));var r=Qe;for(Qe|=4,Te=t.current;Te!==null;){var s=Te,a=s.child;if(Te.flags&16){var o=s.deletions;if(o!==null){for(var l=0;l<o.length;l++){var c=o[l];for(Te=c;Te!==null;){var h=Te;switch(h.tag){case 0:case 11:case 15:vo(8,h,s)}var d=h.child;if(d!==null)d.return=h,Te=d;else for(;Te!==null;){h=Te;var u=h.sibling,f=h.return;if(xx(h),h===c){Te=null;break}if(u!==null){u.return=f,Te=u;break}Te=f}}}var g=s.alternate;if(g!==null){var y=g.child;if(y!==null){g.child=null;do{var v=y.sibling;y.sibling=null,y=v}while(y!==null)}}Te=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,Te=a;else e:for(;Te!==null;){if(s=Te,s.flags&2048)switch(s.tag){case 0:case 11:case 15:vo(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,Te=p;break e}Te=s.return}}var _=t.current;for(Te=_;Te!==null;){a=Te;var S=a.child;if(a.subtreeFlags&2064&&S!==null)S.return=a,Te=S;else e:for(a=_;Te!==null;){if(o=Te,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:wu(9,o)}}catch(M){Rt(o,o.return,M)}if(o===a){Te=null;break e}var E=o.sibling;if(E!==null){E.return=o.return,Te=E;break e}Te=o.return}}if(Qe=r,Qr(),Bi&&typeof Bi.onPostCommitFiberRoot=="function")try{Bi.onPostCommitFiberRoot(gu,t)}catch{}i=!0}return i}finally{ot=n,oi.transition=e}}return!1}function Ig(t,e,n){e=Ta(n,e),e=lx(t,e,1),t=Vr(t,e,1),e=Tn(),t!==null&&($o(t,1,e),kn(t,e))}function Rt(t,e,n){if(t.tag===3)Ig(t,t,n);else for(;e!==null;){if(e.tag===3){Ig(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Wr===null||!Wr.has(i))){t=Ta(n,t),t=cx(e,t,1),e=Vr(e,t,1),t=Tn(),e!==null&&($o(e,1,t),kn(e,t));break}}e=e.return}}function vE(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=Tn(),t.pingedLanes|=t.suspendedLanes&n,Jt===t&&(ln&n)===n&&(Wt===4||Wt===3&&(ln&130023424)===ln&&500>Lt()-Op?gs(t,0):Fp|=n),kn(t,e)}function Cx(t,e){e===0&&(t.mode&1?(e=ul,ul<<=1,!(ul&130023424)&&(ul=4194304)):e=1);var n=Tn();t=mr(t,e),t!==null&&($o(t,e,n),kn(t,n))}function _E(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Cx(t,n)}function xE(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(se(314))}i!==null&&i.delete(e),Cx(t,n)}var Px;Px=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Fn.current)Dn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Dn=!1,aE(t,e,n);Dn=!!(t.flags&131072)}else Dn=!1,xt&&e.flags&1048576&&I_(e,zc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;vc(t,e),t=e.pendingProps;var r=Sa(e,vn.current);pa(e,n),r=Pp(null,e,i,t,r,n);var s=Np();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,On(i)?(s=!0,kc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,Tp(e),r.updater=Eu,e.stateNode=r,r._reactInternals=e,zh(e,i,t,n),e=Vh(null,e,i,!0,s,n)):(e.tag=0,xt&&s&&_p(e),En(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(vc(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=SE(i),t=gi(i,t),r){case 0:e=Gh(null,e,i,t,n);break e;case 1:e=wg(null,e,i,t,n);break e;case 11:e=Mg(null,e,i,t,n);break e;case 14:e=Eg(null,e,i,gi(i.type,t),n);break e}throw Error(se(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:gi(i,r),Gh(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:gi(i,r),wg(t,e,i,r,n);case 3:e:{if(fx(e),t===null)throw Error(se(387));i=e.pendingProps,s=e.memoizedState,r=s.element,z_(t,e),Vc(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Ta(Error(se(423)),e),e=Tg(t,e,i,n,r);break e}else if(i!==r){r=Ta(Error(se(424)),e),e=Tg(t,e,i,n,r);break e}else for(jn=Gr(e.stateNode.containerInfo.firstChild),Xn=e,xt=!0,_i=null,n=k_(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(Ma(),i===r){e=gr(t,e,n);break e}En(t,e,i,n)}e=e.child}return e;case 5:return H_(e),t===null&&Oh(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,Lh(i,r)?a=null:s!==null&&Lh(i,s)&&(e.flags|=32),hx(t,e),En(t,e,a,n),e.child;case 6:return t===null&&Oh(e),null;case 13:return px(t,e,n);case 4:return bp(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Ea(e,null,i,n):En(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:gi(i,r),Mg(t,e,i,r,n);case 7:return En(t,e,e.pendingProps,n),e.child;case 8:return En(t,e,e.pendingProps.children,n),e.child;case 12:return En(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,pt(Hc,i._currentValue),i._currentValue=a,s!==null)if(Mi(s.value,a)){if(s.children===r.children&&!Fn.current){e=gr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var l=o.firstContext;l!==null;){if(l.context===i){if(s.tag===1){l=cr(-1,n&-n),l.tag=2;var c=s.updateQueue;if(c!==null){c=c.shared;var h=c.pending;h===null?l.next=l:(l.next=h.next,h.next=l),c.pending=l}}s.lanes|=n,l=s.alternate,l!==null&&(l.lanes|=n),kh(s.return,n,e),o.lanes|=n;break}l=l.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(se(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),kh(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}En(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,pa(e,n),r=li(r),i=i(r),e.flags|=1,En(t,e,i,n),e.child;case 14:return i=e.type,r=gi(i,e.pendingProps),r=gi(i.type,r),Eg(t,e,i,r,n);case 15:return ux(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:gi(i,r),vc(t,e),e.tag=1,On(i)?(t=!0,kc(e)):t=!1,pa(e,n),ox(e,i,r),zh(e,i,r,n),Vh(null,e,i,!0,t,n);case 19:return mx(t,e,n);case 22:return dx(t,e,n)}throw Error(se(156,e.tag))};function Nx(t,e){return r_(t,e)}function yE(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ai(t,e,n,i){return new yE(t,e,n,i)}function Hp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function SE(t){if(typeof t=="function")return Hp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===ap)return 11;if(t===op)return 14}return 2}function Xr(t,e){var n=t.alternate;return n===null?(n=ai(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function yc(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")Hp(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case Zs:return vs(n.children,r,s,e);case sp:a=8,r|=8;break;case uh:return t=ai(12,n,e,r|2),t.elementType=uh,t.lanes=s,t;case dh:return t=ai(13,n,e,r),t.elementType=dh,t.lanes=s,t;case hh:return t=ai(19,n,e,r),t.elementType=hh,t.lanes=s,t;case Hv:return bu(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case Bv:a=10;break e;case zv:a=9;break e;case ap:a=11;break e;case op:a=14;break e;case Pr:a=16,i=null;break e}throw Error(se(130,t==null?t:typeof t,""))}return e=ai(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function vs(t,e,n,i){return t=ai(7,t,i,e),t.lanes=n,t}function bu(t,e,n,i){return t=ai(22,t,i,e),t.elementType=Hv,t.lanes=n,t.stateNode={isHidden:!1},t}function dd(t,e,n){return t=ai(6,t,null,e),t.lanes=n,t}function hd(t,e,n){return e=ai(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function ME(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Xu(0),this.expirationTimes=Xu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Xu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Gp(t,e,n,i,r,s,a,o,l){return t=new ME(t,e,n,o,l),e===1?(e=1,s===!0&&(e|=8)):e=0,s=ai(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},Tp(s),t}function EE(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Ks,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function Lx(t){if(!t)return Yr;t=t._reactInternals;e:{if(As(t)!==t||t.tag!==1)throw Error(se(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(On(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(se(171))}if(t.tag===1){var n=t.type;if(On(n))return L_(t,n,e)}return e}function Dx(t,e,n,i,r,s,a,o,l){return t=Gp(n,i,!0,t,r,s,a,o,l),t.context=Lx(null),n=t.current,i=Tn(),r=jr(n),s=cr(i,r),s.callback=e??null,Vr(n,s,r),t.current.lanes=r,$o(t,r,i),kn(t,i),t}function Au(t,e,n,i){var r=e.current,s=Tn(),a=jr(r);return n=Lx(n),e.context===null?e.context=n:e.pendingContext=n,e=cr(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Vr(r,e,a),t!==null&&(Si(t,r,a,s),pc(t,r,a)),a}function Zc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Ug(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Vp(t,e){Ug(t,e),(t=t.alternate)&&Ug(t,e)}function wE(){return null}var Ix=typeof reportError=="function"?reportError:function(t){console.error(t)};function Wp(t){this._internalRoot=t}Ru.prototype.render=Wp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(se(409));Au(t,e,null,null)};Ru.prototype.unmount=Wp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Es(function(){Au(null,t,null,null)}),e[pr]=null}};function Ru(t){this._internalRoot=t}Ru.prototype.unstable_scheduleHydration=function(t){if(t){var e=d_();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Lr.length&&e!==0&&e<Lr[n].priority;n++);Lr.splice(n,0,t),n===0&&f_(t)}};function jp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Cu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Fg(){}function TE(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var c=Zc(a);s.call(c)}}var a=Dx(e,i,t,0,null,!1,!1,"",Fg);return t._reactRootContainer=a,t[pr]=a.current,Po(t.nodeType===8?t.parentNode:t),Es(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var c=Zc(l);o.call(c)}}var l=Gp(t,0,!1,null,null,!1,!1,"",Fg);return t._reactRootContainer=l,t[pr]=l.current,Po(t.nodeType===8?t.parentNode:t),Es(function(){Au(e,l,n,i)}),l}function Pu(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var l=Zc(a);o.call(l)}}Au(e,a,t,r)}else a=TE(n,e,t,r,i);return Zc(a)}c_=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=ro(e.pendingLanes);n!==0&&(up(e,n|1),kn(e,Lt()),!(Qe&6)&&(ba=Lt()+500,Qr()))}break;case 13:Es(function(){var i=mr(t,1);if(i!==null){var r=Tn();Si(i,t,1,r)}}),Vp(t,1)}};dp=function(t){if(t.tag===13){var e=mr(t,134217728);if(e!==null){var n=Tn();Si(e,t,134217728,n)}Vp(t,134217728)}};u_=function(t){if(t.tag===13){var e=jr(t),n=mr(t,e);if(n!==null){var i=Tn();Si(n,t,e,i)}Vp(t,e)}};d_=function(){return ot};h_=function(t,e){var n=ot;try{return ot=t,e()}finally{ot=n}};Mh=function(t,e,n){switch(e){case"input":if(mh(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=yu(i);if(!r)throw Error(se(90));Vv(i),mh(i,r)}}}break;case"textarea":jv(t,n);break;case"select":e=n.value,e!=null&&ua(t,!!n.multiple,e,!1)}};Jv=kp;Qv=Es;var bE={usingClientEntryPoint:!1,Events:[qo,ta,yu,Kv,Zv,kp]},ja={findFiberByHostInstance:us,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},AE={bundleType:ja.bundleType,version:ja.version,rendererPackageName:ja.rendererPackageName,rendererConfig:ja.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:yr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=n_(t),t===null?null:t.stateNode},findFiberByHostInstance:ja.findFiberByHostInstance||wE,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var Sl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Sl.isDisabled&&Sl.supportsFiber)try{gu=Sl.inject(AE),Bi=Sl}catch{}}qn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=bE;qn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!jp(e))throw Error(se(200));return EE(t,e,null,n)};qn.createRoot=function(t,e){if(!jp(t))throw Error(se(299));var n=!1,i="",r=Ix;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Gp(t,1,!1,null,null,n,!1,i,r),t[pr]=e.current,Po(t.nodeType===8?t.parentNode:t),new Wp(e)};qn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(se(188)):(t=Object.keys(t).join(","),Error(se(268,t)));return t=n_(e),t=t===null?null:t.stateNode,t};qn.flushSync=function(t){return Es(t)};qn.hydrate=function(t,e,n){if(!Cu(e))throw Error(se(200));return Pu(null,t,e,!0,n)};qn.hydrateRoot=function(t,e,n){if(!jp(t))throw Error(se(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=Ix;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=Dx(e,null,t,1,n??null,r,!1,s,a),t[pr]=e.current,Po(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Ru(e)};qn.render=function(t,e,n){if(!Cu(e))throw Error(se(200));return Pu(null,t,e,!1,n)};qn.unmountComponentAtNode=function(t){if(!Cu(t))throw Error(se(40));return t._reactRootContainer?(Es(function(){Pu(null,null,t,!1,function(){t._reactRootContainer=null,t[pr]=null})}),!0):!1};qn.unstable_batchedUpdates=kp;qn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Cu(n))throw Error(se(200));if(t==null||t._reactInternals===void 0)throw Error(se(38));return Pu(t,e,n,!1,i)};qn.version="18.3.1-next-f1338f8080-20240426";function Ux(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Ux)}catch(t){console.error(t)}}Ux(),Uv.exports=qn;var RE=Uv.exports,Fx,Og=RE;Fx=Og.createRoot,Og.hydrateRoot;const rr=2e4,Ox={uiScale:1,telemetryFirst:!0,smooth:!0,showHud:!0,leftW:270,rightW:350,bottomH:230,showLeft:!0,showRight:!0,showBottom:!0,rateFull:5,linkFx:!0,realistic:!1,clouds:!0,barOpacity:0},kx="sc1.ui.";function Ml(t,e){try{const n=localStorage.getItem(kx+t);return n===null?e:JSON.parse(n)}catch{return e}}function Jc(t,e){try{localStorage.setItem(kx+t,JSON.stringify(e))}catch{}}const O={connected:!1,schema:null,entities:new Map,params:new Map,channels:new Map,state:null,slow:null,events:[],selected:"sc",hovered:null,truthView:!0,chartChannels:Ml("chart",["eps.soc","thermal.t.battery","eps.p_net"]),naming:Ml("naming","id"),page:"live",overlay:"none",xray:!1,fieldLines:!1,bottomTall:Ml("bottomTall",!1),settings:{...Ox,...Ml("settings",{})},tempAbsolute:!1,recvAt:0,ops:null,opsAvailable:null,version:0,history:{met:new Float64Array(rr),t:new Float64Array(rr),v:[],len:0,head:0,width:0}},tf=new Set;let fd=!1;function Ei(){O.version++,!fd&&(fd=!0,requestAnimationFrame(()=>{fd=!1,tf.forEach(t=>t())}))}function Bx(t){return tf.add(t),()=>tf.delete(t)}function CE(t){return Se.useSyncExternalStore(Bx,()=>t(O))}function Ot(){return Se.useSyncExternalStore(Bx,()=>O.version)}function Xp(t){O.selected=t,Ei()}function nf(t){O.hovered!==t&&(O.hovered=t,Ei())}function kg(t){O.truthView=t,Ei()}function rf(t){O.chartChannels=t,Jc("chart",t),Ei()}function ur(t){Object.assign(O,t),t.naming&&Jc("naming",t.naming),t.bottomTall!==void 0&&Jc("bottomTall",t.bottomTall),Ei()}function sn(t){O.settings={...O.settings,...t},Jc("settings",O.settings),Ei()}function Bg(t){O.tempAbsolute=t,Ei()}function zg(t,e){O.ops=t,O.opsAvailable=e,Ei()}function wt(t){const e=O.channels.get(t),n=O.state;if(!e||!n)return null;const i=[];for(let r=0;r<e.size;r++)i.push(n.v[e.offset+r]??NaN);return i}function Ee(t){const e=wt(t);return e?e[0]:NaN}let fs=null,PE=0;const sf=new Map;function NE(){return`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws`}function zx(){fs=new WebSocket(NE()),fs.onopen=()=>{O.connected=!0,Ei()},fs.onclose=()=>{O.connected=!1,Ei(),setTimeout(zx,1e3)},fs.onmessage=t=>LE(JSON.parse(t.data))}function pd(t){return new Promise(e=>{if(!fs||fs.readyState!==WebSocket.OPEN){e({ok:!1,error:"not connected"});return}const n=++PE;sf.set(n,e),fs.send(JSON.stringify({...t,req:n}))})}const vr={setParam:(t,e)=>pd({type:"set_param",id:t,value:e}),control:t=>pd({type:"control",...t}),restart:(t={})=>pd({type:"restart",overrides:t})};function LE(t){switch(t.type){case"schema":{O.schema=t,O.entities=new Map(t.entities.map(n=>[n.id,n])),O.params=new Map(t.params.map(n=>[n.id,n])),O.channels=new Map(t.channels.map(n=>[n.id,n]));const e=O.history;e.width=t.tm_length,e.v=[];for(let n=0;n<t.tm_length;n++)e.v.push(new Float32Array(rr));e.len=0,e.head=0;break}case"state":{const e=O.state;e&&e.mission_id!==t.mission_id&&(O.history.len=0,O.events=[]),O.state=t,O.recvAt=performance.now(),DE(t);break}case"slow":O.slow=t,t.ops!==void 0&&(O.ops=t.ops??null,O.opsAvailable=!!t.ops);break;case"events":O.events=O.events.concat(t.events).slice(-2e3);break;case"params":for(const e of t.params)O.params.set(e.id,e);O.params=new Map(O.params);break;case"ack":{const e=sf.get(t.req);sf.delete(t.req),e==null||e(t);break}}Ei()}function DE(t){const e=O.history;if(e.width!==t.v.length)return;const n=e.len?e.met[(e.head-1+rr)%rr]:-1/0;if(t.met!==n){t.met<n&&(e.len=0),e.met[e.head]=t.met,e.t[e.head]=t.t;for(let i=0;i<e.width;i++)e.v[i][e.head]=t.v[i]??NaN;e.head=(e.head+1)%rr,e.len=Math.min(e.len+1,rr)}}function Hx(t,e=-1/0){const n=O.history;for(let i=0;i<n.len;i++){const r=(n.head-n.len+i+rr)%rr;n.met[r]>=e&&t(r,n.met[r])}}async function In(t,e,n){const i=await fetch(e,{method:t,headers:n!==void 0?{"Content-Type":"application/json"}:void 0,body:n!==void 0?JSON.stringify(n):void 0});if(!i.ok){let r=`${i.status}`;try{r=(await i.json()).detail??r}catch{}throw new Error(r)}return await i.json()}function IE({onClose:t}){Ot();const e=O.settings,n=(i,r,s)=>m.jsxs("label",{className:"set-row",title:s,children:[m.jsx("input",{type:"checkbox",checked:!!e[i],onChange:a=>sn({[i]:a.target.checked})})," ",r]});return m.jsxs("div",{className:"settings",onMouseLeave:t,children:[m.jsx("div",{className:"pgroup-name",children:"SETTINGS"}),m.jsxs("label",{className:"set-row",title:"Scales the whole interface",children:["UI size",m.jsx("input",{type:"range",min:.7,max:1.6,step:.05,value:e.uiScale,onChange:i=>sn({uiScale:+i.target.value})}),m.jsxs("span",{className:"num",children:[Math.round(e.uiScale*100)," %"]})]}),m.jsx("div",{className:"set-sub",children:"LAYOUT"}),n("showLeft","Left bar (systems)","Show or hide the left bar"),n("showRight","Right bar (inspector)","Show or hide the inspector"),n("showBottom","Bottom bar","Show or hide the bottom bar"),m.jsxs("label",{className:"set-row",title:"Translucent bars: the 3D view extends behind them",children:["Bar background",m.jsxs("select",{className:"vt-select",value:e.barOpacity,onChange:i=>sn({barOpacity:+i.target.value}),children:[m.jsx("option",{value:0,children:"opaque (off)"}),m.jsx("option",{value:.7,children:"70 %"}),m.jsx("option",{value:.5,children:"50 %"}),m.jsx("option",{value:.2,children:"20 %"})]})]}),m.jsx("div",{className:"dim set-note",children:"Drag a bar edge to resize it; double-click the edge for the default size."}),m.jsx("div",{className:"set-sub",children:"INSPECTOR"}),n("telemetryFirst","Telemetry above parameters","Order of the inspector sections"),m.jsxs("label",{className:"set-row",title:"Variable ids (eps.soc) or plain names everywhere",children:["Names",m.jsxs("select",{className:"vt-select",value:O.naming,onChange:i=>ur({naming:i.target.value}),children:[m.jsx("option",{value:"name",children:"plain names"}),m.jsx("option",{value:"id",children:"variable ids"})]})]}),m.jsx("div",{className:"set-sub",children:"3D VIEWS"}),n("smooth","Smooth motion","Interpolate position, attitude and Earth rotation between telemetry snapshots"),n("showHud","Show HUD boxes","Readout boxes in the 3D views (each can also be collapsed)"),n("realistic","Realistic Earth","Day map, night lights and haze from the textures in assets/ (also in the view toolbar)"),n("clouds","Clouds (realistic look)","Cloud layer"),n("linkFx","Animated radio link","Moving dots on the link line: downlink and uplink data flow"),m.jsxs("label",{className:"set-row",title:"Body rate drawn as a half-circle arc",children:["Rotation arc full scale",m.jsx("input",{className:"pinput set-num",type:"number",min:.1,step:.5,value:e.rateFull,onChange:i=>+i.target.value>0&&sn({rateFull:+i.target.value})})," °/s"]}),m.jsx("button",{className:"btn wide",onClick:()=>sn({...Ox}),children:"RESET SETTINGS"})]})}const UE=Date.UTC(2e3,0,1,12,0,0);function FE(t){return new Date(UE+t*1e3)}function wn(t,e=!0){const n=FE(t).toISOString();return e?n.slice(0,19).replace("T"," "):n.slice(11,19)}function Aa(t){const e=t<0?"-":"+";t=Math.abs(t);const n=Math.floor(t/86400),i=Math.floor(t%86400/3600),r=Math.floor(t%3600/60),s=Math.floor(t%60);return`${e}${String(n).padStart(3,"0")}d ${ga(i)}:${ga(r)}:${ga(s)}`}function qr(t){if(!isFinite(t))return"--";t=Math.max(0,t);const e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=Math.floor(t%60);return e>0?`${e}h${ga(n)}m`:`${ga(n)}:${ga(i)}`}function ga(t){return String(t).padStart(2,"0")}function et(t,e=4){if(t==null||!isFinite(t))return"—";const n=Math.abs(t);if(n!==0&&(n>=1e6||n<.001))return t.toExponential(Math.max(0,e-2));const i=n>=1e3?0:n>=100?1:n>=10?2:3;return t.toFixed(Math.min(i,e))}function Hg(t){return isFinite(t)?String(+t.toPrecision(6)):"—"}const Bo=(t,e,n)=>t*e+n,Gg=(t,e,n)=>(t-n)/e;function md(t,e=t.value){return t.type==="float"?Hg(Bo(e,t.scale,t.offset)):t.type==="vec"?e.map(n=>Hg(Bo(n,t.scale,t.offset))).join(", "):String(e)}function Vg(t,e){var n;return t.kind==="bool"?e?"YES":"NO":t.kind==="enum"?((n=t.enum)==null?void 0:n[Math.round(e)])??String(e):et(Bo(e,t.scale,t.disp_offset))}const it=180/Math.PI,ao=273.15,OE=["zp","zm","yp","ym","xp","xm","wing_xp","wing_xm","battery","obc","radio","camera","vat","frame","antenna"],sr=t=>{var n;const e=(n=O.params.get(t))==null?void 0:n.value;return typeof e=="number"?e:null};function $p(t){const e=sr(`limits.t_${t}_min`),n=sr(`limits.t_${t}_max`);if(e===null||n===null)return null;const i={min:e-ao,max:n-ao};if(t==="battery"){const r=sr("limits.t_battery_chg_min"),s=sr("limits.t_battery_chg_max");r!==null&&s!==null&&(i.chgMin=r-ao,i.chgMax=s-ao)}return i}function kE(t){const e=t.match(/^thermal\.t\.(\w+)$/)??(t==="thermal.t_batt"?[t,"battery"]:null);if(e){const n=$p(e[1]);if(!n)return[];const i=[[n.min,"min",2],[n.max,"max",2]];return n.chgMin!==void 0&&i.push([n.chgMin,"chg min",1],[n.chgMax,"chg max",1]),i}if(t==="eps.soc"){const n=sr("limits.soc_min");return n===null?[]:[[n*100,"low",2]]}if(t==="comms.margin"||t==="comms.margin_fast"||t==="comms.ul_margin"){const n=sr("limits.margin_min");return n===null?[]:[[n,"min",2]]}return[]}function Ua(t,e,n=Ee("gs.in_view")>.5){if(!isFinite(e))return 0;const i=t.match(/^thermal\.t\.(\w+)$/)??(t==="thermal.t_batt"?[t,"battery"]:null);if(i){const r=$p(i[1]);if(!r)return 0;const s=e-ao,a=sr("limits.warn_band")??5;return s<r.min||s>r.max?2:s<r.min+a||s>r.max-a||r.chgMin!==void 0&&(s<r.chgMin||s>r.chgMax)?1:0}if(t==="eps.soc"){const r=sr("limits.soc_min");return r===null?0:e<r?2:e<r+.1?1:0}if(t==="comms.margin"){const r=sr("limits.margin_min");return r===null||!n?0:e<r?2:e<r+3?1:0}return 0}const Gx=()=>[...OE.map(t=>`thermal.t.${t}`),"eps.soc","comms.margin"];function BE(t){let e=0;for(const n of Gx()){const i=O.channels.get(n);if(!i||i.entity!==t)continue;const r=Ua(n,Ee(n));r>e&&(e=r)}return e}function zE(){const t=[];for(const e of Gx()){if(!O.channels.has(e))continue;const n=Ua(e,Ee(e));n&&t.push({id:e,level:n})}return t}function HE(){Ot();const t=zE();return{red:t.filter(e=>e.level===2).length,amber:t.filter(e=>e.level===1).length,text:t.map(e=>`${e.level===2?"ALARM":"warn"}: ${e.id}`).join(`
`)}}const Nu=t=>t===2?"lv-red":t===1?"lv-amber":"",GE=["ok","warn","dark"],VE=[["live","LIVE"],["params","PARAMS"],["research","RESEARCH"]];function WE(){var g,y,v,p;Ot();const t=O.state,e=((g=O.schema)==null?void 0:g.warp_steps)??[1,10,100,1e3],n=Math.round(Ee("env.eclipse")),i=["SUNLIT","PENUMBRA","UMBRA"][n]??"—",r=Ee("gs.in_view")>.5,s=Ee("gs.el")*it,a=Ee("gs.next_aos_in"),o=Ee("env.sun_fraction"),l=((v=(y=O.channels.get("adcs.mode"))==null?void 0:y.enum)==null?void 0:v[Math.round(Ee("adcs.mode"))])??"—",c=O.ops?((p=O.ops.modes.find(_=>_.id===O.ops.mode))==null?void 0:p.name)??O.ops.mode:null,h=HE(),[d,u]=Se.useState(!1),f=O.settings;return m.jsxs("header",{className:"top",children:[m.jsxs("div",{className:"tb-left",children:[m.jsxs("div",{className:"tb-group warp first",children:[m.jsx("button",{className:"btn play"+(t!=null&&t.paused?" paused":""),title:"Pause / resume",onClick:()=>vr.control({paused:!(t!=null&&t.paused)}),children:t!=null&&t.paused?"▶ RUN":"❚❚ PAUSE"}),m.jsx("div",{className:"warp-steps",children:e.map(_=>m.jsx("button",{className:"btn step"+((t==null?void 0:t.warp)===_?" on":""),onClick:()=>vr.control({warp:_}),children:_>=1e3?`${_/1e3}k`:_},_))}),m.jsxs("div",{className:"achieved"+(t!=null&&t.lagging?" lag":""),title:"Achieved warp (1 s window)",children:[m.jsx("label",{children:"ACH"}),m.jsxs("span",{className:"num",children:[t?t.warp_achieved.toFixed(t.warp_achieved<10?1:0):"—","×"]})]})]}),m.jsxs("div",{className:"tb-group utc",children:[m.jsx("label",{children:"UTC"}),m.jsx("span",{className:"num big",children:t?wn(t.t):"—"})]}),m.jsxs("div",{className:"tb-group",title:t?`UTC ${wn(t.t)}`:"",children:[m.jsx("label",{children:"MET"}),m.jsx("span",{className:"num big",children:t?Aa(t.met):"—"})]}),m.jsxs("div",{className:"badge "+(GE[n]??""),title:`Sun fraction ${(o*100).toFixed(0)} %`,children:[m.jsx("span",{className:"dot"}),i]}),m.jsxs("div",{className:"badge "+(r?"ok":""),title:"Ground station Gliwice",children:[m.jsx("span",{className:"dot"}),r?`AOS EL ${s.toFixed(0)}°`:`LOS · AOS ${qr(a)}`]}),m.jsx("div",{className:"badge",title:c?"Spacecraft mode (sequencer)":"Active ADCS mode (no sequencer connected)",children:c?`MODE ${c.toUpperCase()}`:`ADCS ${l.toUpperCase()}`}),h.red+h.amber>0&&m.jsxs("div",{className:"badge "+(h.red?"alarm":"warn"),title:h.text,children:[m.jsx("span",{className:"dot"}),h.red?`${h.red} ALARM`:`${h.amber} WARN`]})]}),m.jsxs("div",{className:"tb-right",children:[m.jsx("div",{className:"seg",title:"Page",children:VE.map(([_,S])=>m.jsx("button",{className:O.page===_?"on":"",onClick:()=>ur({page:_}),children:S},_))}),m.jsxs("div",{className:"seg",title:"Show variable ids or natural-language names",children:[m.jsx("button",{className:O.naming==="id"?"on":"",onClick:()=>ur({naming:"id"}),children:"ID"}),m.jsx("button",{className:O.naming==="name"?"on":"",onClick:()=>ur({naming:"name"}),children:"NAME"})]}),m.jsxs("div",{className:"seg",title:"Show / hide the left, bottom and right bars",children:[m.jsx("button",{className:f.showLeft?"on":"",onClick:()=>sn({showLeft:!f.showLeft}),title:"Left bar",children:"◧"}),m.jsx("button",{className:f.showBottom?"on":"",onClick:()=>sn({showBottom:!f.showBottom}),title:"Bottom bar",children:"⬓"}),m.jsx("button",{className:f.showRight?"on":"",onClick:()=>sn({showRight:!f.showRight}),title:"Right bar",children:"◨"})]}),m.jsxs("div",{className:"settings-anchor",children:[m.jsx("button",{className:"btn gear"+(d?" on":""),title:"Settings",onClick:()=>u(!d),children:"⚙"}),d&&m.jsx(IE,{onClose:()=>u(!1)})]}),m.jsx("span",{className:"brand-mark",title:"SpaceCoffee-1 mission simulator"}),m.jsx("div",{className:"conn "+(O.connected?"ok":"bad"),title:O.connected?"connected":"disconnected"})]})]})}const jE={spacecraft:"◇",group:"▤",face:"▭",wing:"◿",antenna:"⌇",subsystem:"▣",mppt:"⊡",groundstation:"⊥",orbit:"◯",environment:"☼",mission:"◷"};function XE(){Ot();const t=[...O.entities.values()],e=new Map;for(const n of t){const i=n.parent??null;e.has(i)||e.set(i,[]),e.get(i).push(n)}return m.jsxs("div",{className:"tree",children:[m.jsx("div",{className:"panel-title",children:"ENTITIES"}),(e.get(null)??[]).map(n=>m.jsx(Vx,{e:n,kids:e,depth:0},n.id))]})}function Vx({e:t,kids:e,depth:n}){const[i,r]=Se.useState(n<2),s=e.get(t.id)??[],a=O.selected===t.id,o=O.hovered===t.id;return m.jsxs("div",{children:[m.jsxs("div",{className:"tree-row"+(a?" sel":"")+(o?" hov":""),style:{paddingLeft:6+n*12},onClick:()=>Xp(t.id),children:[m.jsx("span",{className:"twisty",onClick:l=>{l.stopPropagation(),r(!i)},children:s.length?i?"▾":"▸":""}),m.jsx("span",{className:"glyph",children:jE[t.kind]??"·"}),m.jsx("span",{className:"tree-name",children:t.name}),m.jsx("span",{className:"tree-id",children:t.id})]}),i&&s.map(l=>m.jsx(Vx,{e:l,kids:e,depth:n+1},l.id))]})}const Pt=t=>O.channels.has(t)?Ee(t):NaN,Ai=t=>{var e;return(e=O.params.get(t))==null?void 0:e.value},Ri=(t,e)=>{var n;return((n=O.entities.get(t))==null?void 0:n.name)??e};function $E(){var u,f;const t=Pt("eps.load_cutoff")>.5,e=g=>-(Pt(`eps.load_${g}.p_batt`)||0),n=((f=(u=O.channels.get("adcs.mode"))==null?void 0:u.enum)==null?void 0:f[Math.round(Pt("adcs.mode"))])??"?",i=String(Ai("radio.mode")??""),r=String(Ai("obc.mode")??""),s=Pt("comms.sf"),a=[{id:"obc",name:Ri("obc","OBC"),temp:"thermal.t.obc",power:e("obc"),state:t?"off":r==="light-sleep"?"standby":"active",aux:r},{id:"radio",name:Ri("radio","Radio"),temp:"thermal.t.radio",power:e("comms"),state:t||i==="off"?"off":Pt("comms.tx_frac")>.01?"active":"standby",aux:Pt("comms.link_up")>.5?`SF${isFinite(s)?s.toFixed(0):"?"} link`:i},{id:"adcs",name:Ri("adcs","ADCS"),temp:"thermal.t.frame",power:e("adcs"),state:t||n==="off"?"off":"active",aux:n,title:"temperature: frame node"},{id:"camera",name:Ri("camera","Camera"),temp:"thermal.t.camera",power:e("camera"),state:t?"off":Ai("camera.capture_duty")>0?"active":"off"},{id:"vat",name:Ri("vat","Thruster"),temp:"thermal.t.vat",power:e("vat"),state:t?"off":e("vat")<-1e-4?"active":"off",aux:Ai("vat.manual")!=="auto"?`manual ${Ai("vat.manual")}`:void 0}],o=Pt("eps.soc"),l=[{id:"eps",name:Ri("eps","EPS"),temp:"thermal.t.frame",power:Pt("eps.p_bus_in")-Pt("eps.p_load"),state:t?"off":"active",aux:`gen ${et(Pt("eps.p_bus_in")*1e3)}`,title:"power: MPPT output − total consumption (mW)"},{id:"battery",name:Ri("battery","Battery"),temp:"thermal.t.battery",power:Pt("eps.p_net"),state:t?"off":"active",aux:`${isFinite(o)?(o*100).toFixed(0):"—"} %`,title:"power: + charging, − discharging"},{id:"battery",name:"Battery heater",power:e("heater"),state:Ai("battery.heater_enabled")===!1?"off":Pt("thermal.heater_on")>.5?"active":"standby"}],c=(g,y,v)=>{const p=v.reduce((S,E)=>S+(Pt(`eps.panel_${E}.p_out`)||0),0),_=Ai(`${g}.enabled`);return{id:g,name:Ri(g,y),temp:`thermal.t.${y}`,power:p,state:_===!1?"off":p>1e-4?"active":"standby",aux:`${(Math.max(0,...v.map(S=>Pt(`illum.${S}`)||0))*(Pt("env.sun_fraction")||0)*100).toFixed(0)} % lit`}},h=[c("face.zm","zm",["zm"]),c("face.yp","yp",["yp"]),c("face.ym","ym",["ym"]),c("face.xp","xp",["xp"]),c("face.xm","xm",["xm"]),c("wing.xp","wing_xp",["wing_xp_outer","wing_xp_inner"]),c("wing.xm","wing_xm",["wing_xm_outer","wing_xm_inner"]),{id:"face.zp",name:Ri("face.zp","Z+ front"),temp:"thermal.t.zp",power:0,state:"off",aux:"no cells"}],d=[{id:"antenna",name:Ri("antenna","Antenna"),temp:"thermal.t.antenna",power:e("burn_antenna"),state:Ai("antenna.burn_on")?"active":Ai("sc.deployed")?"standby":"off",aux:Ai("sc.deployed")?"deployed":"stowed"}];return[{title:"SUBSYSTEMS",rows:a},{title:"POWER",rows:l},{title:"SOLAR PANELS",rows:h},{title:"DEPLOYABLES",rows:d}]}function YE(){const[t,e]=Se.useState("sys");return m.jsxs("div",{className:"leftbar",children:[m.jsxs("div",{className:"tabs left-tabs",children:[m.jsx("button",{className:"tab"+(t==="sys"?" on":""),onClick:()=>e("sys"),children:"SYSTEMS"}),m.jsx("button",{className:"tab"+(t==="tree"?" on":""),onClick:()=>e("tree"),children:"ENTITY TREE"})]}),t==="sys"?m.jsx(qE,{}):m.jsx(XE,{})]})}function qE(){Ot();const t=$E(),e=Pt("eps.p_net");return m.jsxs("div",{className:"overview",children:[m.jsxs("div",{className:"ov-summary",children:[m.jsxs("span",{children:["NET ",m.jsxs("b",{className:"num "+(e>=0?"pos":"neg"),children:[e>=0?"+":"",et(e*1e3)]})," mW"]}),m.jsxs("span",{className:Nu(Ua("eps.soc",Pt("eps.soc"))),children:["SOC ",m.jsx("b",{className:"num",children:(Pt("eps.soc")*100).toFixed(0)})," %"]}),m.jsxs("span",{children:["ORB AVG ",m.jsx("b",{className:"num",children:et((Pt("eps.p_gen_avg")-Pt("eps.p_cons_avg"))*1e3)})]})]}),m.jsxs("div",{className:"ov-head",children:[m.jsx("span",{children:"UNIT"}),m.jsx("span",{children:"TEMP °C"}),m.jsx("span",{children:"POWER mW"}),m.jsx("span",{children:"STATE"})]}),t.map(n=>m.jsxs("div",{children:[m.jsx("div",{className:"ov-group",children:n.title}),n.rows.map((i,r)=>m.jsx(KE,{r:i},n.title+r))]},n.title)),m.jsx("div",{className:"ov-foot dim",children:"Power: + generation / charging, − consumption (battery side). Click a row to inspect."})]})}function KE({r:t}){const e=t.temp?Pt(t.temp):NaN,n=t.temp?Ua(t.temp,e):0,i=BE(t.id),r=O.selected===t.id;return m.jsxs("div",{className:"ov-row"+(r?" sel":"")+(i===2?" row-red":i===1?" row-amber":""),onClick:()=>Xp(t.id),onMouseEnter:()=>nf(t.id),onMouseLeave:()=>nf(null),title:(t.title?t.title+`
`:"")+t.id,children:[m.jsxs("span",{className:"ov-name",children:[t.name,t.aux&&m.jsx("i",{children:t.aux})]}),m.jsx("span",{className:"num ov-t "+Nu(n),children:isFinite(e)?(e-273.15).toFixed(0):""}),m.jsx("span",{className:"num ov-p "+(t.power>5e-4?"pos":t.power<-5e-4?"neg":"zero"),children:Math.abs(t.power)<5e-4?"0":(t.power>0?"+":"−")+et(Math.abs(t.power)*1e3)}),m.jsx("span",{className:"ov-st st-"+t.state,children:t.state==="active"?"ACT":t.state==="standby"?"STBY":"OFF"})]})}const wr={zp:"Z+ front",zm:"Z- back",yp:"Y+ top",ym:"Y- plate",xp:"X+ side",xm:"X- side",wing_xp:"Wing X+",wing_xm:"Wing X-",wing_xp_outer:"Wing X+ outer",wing_xp_inner:"Wing X+ inner",wing_xm_outer:"Wing X- outer",wing_xm_inner:"Wing X- inner",battery:"Battery",antenna:"Antenna tape",obc:"OBC",radio:"Radio",camera:"Camera",vat:"Thruster",frame:"Frame",housekeeping:"Housekeeping",adcs:"ADCS",comms:"Radio",heater:"Battery heater",burn_xp:"Wing X+ burn wire",burn_xm:"Wing X- burn wire",burn_antenna:"Antenna burn wire"};function Wx(t,e=42){let n=t.replace(/\s*\([^)]*\)/g,"").trim();if(n=n.split(/;| - |\. /)[0].trim(),n.length>e){const i=n.lastIndexOf(" ",e-1);n=n.slice(0,i>15?i:e-1)+"…"}return n}const ZE=[[/^thermal\.t\.(\w+)$/,t=>`${wr[t[1]]??t[1]} temperature`],[/^eps\.panel_(\w+)\.p_out$/,t=>`${wr[t[1]]??t[1]} solar power`],[/^eps\.panel_(\w+)\.q_abs$/,t=>`${wr[t[1]]??t[1]} absorbed heat`],[/^eps\.mppt_(\w+)\.p_out$/,t=>`MPPT ${wr[t[1]]??t[1]} output`],[/^eps\.mppt_(\w+)\.p_in$/,t=>`MPPT ${wr[t[1]]??t[1]} input`],[/^eps\.load_(\w+)\.p_batt$/,t=>`${wr[t[1]]??t[1]} power draw`],[/^illum\.vf\.(\w+)$/,t=>`${wr[t[1]]??t[1]} Earth view factor`],[/^illum\.(\w+)$/,t=>t[1]==="albedo_cos"?"Albedo factor":`${wr[t[1]]??t[1]} illumination`]],Wg={"eps.soc":"Battery charge","eps.p_net":"Battery net power","eps.p_bus_in":"Solar generation","eps.p_load":"Total consumption","gs.el":"Elevation","gs.az":"Azimuth","comms.margin":"Link margin","orbit.alt":"Altitude","env.sun_fraction":"Sunlight","adcs.point_err":"Pointing error","att.rate":"Body rate"};function jx(t){if(Wg[t.id])return Wg[t.id];for(const[e,n]of ZE){const i=t.id.match(e);if(i)return n(i)}return Wx(t.description)||t.id}function Xx(t){return t.label||Wx(t.description)||t.id.slice(t.entity.length+1)}function af(t,e,n=!1){return t?O.naming==="name"?jx(t):n?t.id.split(".").slice(1).join("."):t.id:e}function jg(t,e=!1){var a;const n=t.match(/^(.*)\[(\d+)\]$/),i=n?n[1]:t,r=O.channels.get(i),s=af(r,i,e);return n?`${s} [${((a=r==null?void 0:r.labels)==null?void 0:a[+n[2]])??n[2]}]`:s}function Xg(t,e=!0){return O.naming==="name"?Xx(t):e?t.id.slice(t.entity.length+1):t.id}function JE(){Ot();const t=O.selected,e=O.entities.get(t);if(!e)return m.jsx("div",{className:"inspector",children:m.jsx("div",{className:"panel-title",children:"INSPECTOR"})});const n=[...O.params.values()].filter(h=>h.entity===t),i=new Map;for(const h of n)i.has(h.group)||i.set(h.group,[]),i.get(h.group).push(h);const r=[...O.channels.values()].filter(h=>h.entity===t&&h.group!=="internal"),s=e.parent?O.entities.get(e.parent):null,a=n.some(h=>h.restart_required),o=n.filter(ps).length,l=m.jsxs(m.Fragment,{children:[m.jsxs("div",{className:"section-title",children:["PARAMETERS ",m.jsx("span",{className:"dim",children:n.length})]}),n.length===0&&m.jsx("div",{className:"empty",children:"No parameters."}),[...i.entries()].map(([h,d])=>m.jsxs("div",{className:"pgroup",children:[m.jsx("div",{className:"pgroup-name",children:h}),d.map(u=>m.jsx($x,{p:u},u.id))]},h)),a&&m.jsx("button",{className:"btn wide accent",onClick:()=>vr.restart(),title:"Restart the mission (MET 0) using the current parameter values",children:"RESTART MISSION WITH THESE VALUES"})]}),c=m.jsxs(m.Fragment,{children:[m.jsxs("div",{className:"section-title",children:["TELEMETRY ",m.jsx("span",{className:"dim",children:r.length})]}),r.length===0&&m.jsx("div",{className:"empty",children:"No channels on this entity."}),m.jsx("table",{className:"tm-table",children:m.jsx("tbody",{children:r.map(h=>m.jsx(nw,{c:h},h.id))})})]});return m.jsxs("div",{className:"inspector",children:[m.jsxs("div",{className:"panel-title insp-title",children:["INSPECTOR",m.jsxs("span",{className:"seg",title:"Truth vs ground knowledge (GROUND dims truth-only channels)",children:[m.jsx("button",{className:O.truthView?"on":"",onClick:()=>kg(!0),children:"TRUTH"}),m.jsx("button",{className:O.truthView?"":"on",onClick:()=>kg(!1),children:"GROUND"})]})]}),m.jsxs("div",{className:"insp-head",children:[m.jsx("div",{className:"insp-name",children:e.name}),m.jsxs("div",{className:"insp-meta",children:[m.jsx("span",{className:"tag",children:e.kind}),m.jsx("span",{className:"mono dim",children:e.id}),s&&m.jsxs("span",{className:"dim",children:["in ",s.name]}),o>0&&m.jsxs("span",{className:"tag mod",title:"Parameters differing from the default config",children:[o," MODIFIED"]})]}),e.description&&m.jsx("div",{className:"insp-desc",children:e.description}),m.jsx(tw,{id:t}),m.jsx(ew,{id:t})]}),O.settings.telemetryFirst?m.jsxs(m.Fragment,{children:[c,l]}):m.jsxs(m.Fragment,{children:[l,c]})]})}const ps=t=>JSON.stringify(t.value)!==JSON.stringify(t.default),QE={vat:{param:"vat.manual",label:"THRUSTER",state:()=>`${Ee("eps.load_vat.p_batt")>1e-4?"firing":"idle"} · ${Ee("ops.vat_pulses").toFixed(0)} pulses · ΔV ${et(Ee("ops.vat_dv")*1e3)} mm/s`},battery:{param:"battery.heater_mode",label:"HEATER",state:()=>`${Ee("thermal.heater_on")>.5?"ON":"OFF"} · ${et(Ee("eps.load_heater.p_batt")*1e3)} mW`}};function ew({id:t}){const e=QE[t],n=e&&O.params.get(e.param);return!e||!n||!n.options?null:m.jsxs("div",{className:"panel-ctl override",children:[m.jsx("span",{className:"dim",children:e.label}),m.jsx("span",{className:"seg big",title:n.description,children:n.options.map(i=>m.jsx("button",{className:n.value===i?"on ov-"+i:"",onClick:()=>vr.setParam(n.id,i),children:i.toUpperCase()},i))}),m.jsx("span",{className:"mono rsmall",children:e.state()})]})}function tw({id:t}){var l;const e=O.params.get(`${t}.enabled`);if(!e||!(t.startsWith("face.")||t.startsWith("wing.")))return null;const n=t.replace(".","_").replace(/^face_/,""),i=t.startsWith("wing.")?[`eps.panel_${n}_outer.p_out`,`eps.panel_${n}_inner.p_out`]:[`eps.panel_${n}.p_out`],r=String(((l=O.params.get(`${t}.mppt`))==null?void 0:l.value)??""),s=r.replace("mppt.",""),a=c=>et(Ee(c)*1e3),o=i.reduce((c,h)=>c+(Ee(h)||0),0);return m.jsxs("div",{className:"panel-ctl",children:[m.jsx("button",{className:"bigtoggle"+(e.value?" on":""),onClick:()=>vr.setParam(e.id,!e.value),title:"Connect / disconnect this panel from its MPPT",children:e.value?"● PANEL ON":"○ PANEL OFF"}),m.jsxs("div",{className:"panel-pw",children:[m.jsxs("div",{children:[m.jsx("span",{className:"dim",children:"panel"})," ",m.jsx("b",{className:"num",children:et(o*1e3)})," ",m.jsx("span",{className:"dim",children:"mW"})]}),i.length>1&&m.jsxs("div",{className:"dim num",children:["outer ",a(i[0])," · inner ",a(i[1])," mW"]}),r&&O.channels.has(`eps.mppt_${s}.p_out`)&&m.jsxs("div",{children:[m.jsx("span",{className:"dim",children:r})," in ",m.jsx("b",{className:"num",children:a(`eps.mppt_${s}.p_in`)})," → out"," ",m.jsx("b",{className:"num",children:a(`eps.mppt_${s}.p_out`)})," ",m.jsx("span",{className:"dim",children:"mW"})]})]})]})}function $x({p:t,showEntity:e=!1}){var h;const[n,i]=Se.useState(null),[r,s]=Se.useState(null);Se.useEffect(()=>i(null),[t.rev]);const a=async d=>{const u=await vr.setParam(t.id,d);s(u.ok?null:u.error??"error"),u.ok&&i(null)},o=t.min!==null&&t.max!==null&&(t.type==="float"||t.type==="int"||t.type==="vec")?`${+Bo(t.min,t.scale,t.offset).toPrecision(3)} … ${+Bo(t.max,t.scale,t.offset).toPrecision(3)}`:"",l=ps(t);let c;if(t.type==="bool")c=m.jsx("button",{className:"toggle"+(t.value?" on":""),onClick:()=>a(!t.value),children:t.value?"ON":"OFF"});else if(t.type==="enum")c=m.jsx("select",{value:String(t.value),onChange:d=>a(d.target.value),children:(h=t.options)==null?void 0:h.map(d=>m.jsx("option",{value:d,children:d},d))});else{const d=n??md(t),u=()=>{if(t.type==="str")return d;if(t.type==="vec"){const g=d.split(/[,\s]+/).filter(Boolean).map(Number);return g.some(isNaN)?null:g.map(y=>Gg(y,t.scale,t.offset))}const f=Number(d);return isNaN(f)?null:t.type==="int"?Math.round(f):Gg(f,t.scale,t.offset)};c=m.jsx("input",{className:"pinput"+(n!==null?" dirty":""),value:d,spellCheck:!1,onChange:f=>i(f.target.value),onKeyDown:f=>{if(f.key==="Enter"){const g=u();g===null?s("not a number"):a(g)}else f.key==="Escape"&&(i(null),s(null))},onBlur:()=>{if(n!==null){const f=u();f!==null&&a(f)}}})}return m.jsxs("div",{className:"prow"+(l?" modified":""),title:`${t.id}
${t.description}`,children:[m.jsxs("div",{className:"prow-top",children:[m.jsx("span",{className:"pkey",title:`${Xg(t)}
${t.id}
${t.description}`,children:e&&O.naming==="id"?t.id:Xg(t)}),l&&m.jsx("span",{className:"tag mod",title:`Modified; default ${md(t,t.default)}`,children:"MOD"}),t.assumed&&m.jsx("span",{className:"tag warn",title:"ASSUMED placeholder value",children:"ASSUMED"}),t.restart_required&&m.jsx("span",{className:"tag",title:"Applies on mission restart",children:"RESTART"}),l&&m.jsx("button",{className:"reset",title:`Reset to default (${md(t,t.default)})`,onClick:()=>a(t.default),children:"↺"})]}),m.jsxs("div",{className:"prow-ctl",children:[c,m.jsx("span",{className:"unit",children:t.display_unit!=="-"?t.display_unit:""})]}),m.jsxs("div",{className:"prow-foot",children:[m.jsx("span",{className:"pdesc",children:O.naming==="name"?t.id:t.description}),m.jsx("span",{className:"plim",children:o})]}),r&&m.jsx("div",{className:"perr",children:r})]})}function nw({c:t}){const e=wt(t.id)??[],n=!O.truthView&&t.truth_only,i=O.chartChannels.includes(t.id),r=()=>{const a=O.chartChannels;rf(i?a.filter(o=>o!==t.id):[...a,t.id].slice(-8))},s=t.size===1?Ua(t.id,e[0]):0;return m.jsxs("tr",{className:(n?"dimmed ":"")+Nu(s),title:`${t.id}
${t.description}${t.truth_only?`
(truth only)`:""}`,children:[m.jsxs("td",{className:"tm-name",title:`${af(t,t.id)}
${t.id}
${t.description}`,children:[af(t,t.id,!0),t.truth_only&&m.jsx("span",{className:"truth",children:"T"})]}),m.jsx("td",{className:"tm-val num",children:t.size===1?Vg(t,e[0]):m.jsx("span",{className:"vec",children:e.map((a,o)=>{var l;return m.jsxs("span",{children:[m.jsx("i",{children:((l=t.labels)==null?void 0:l[o])??o}),Vg(t,a)]},o)})})}),m.jsx("td",{className:"tm-unit",children:t.kind==="float"&&t.display_unit!=="-"?t.display_unit:""}),m.jsx("td",{children:t.size===1&&t.kind!=="enum"&&m.jsx("button",{className:"chart-btn"+(i?" on":""),title:"Plot in strip chart",onClick:r,children:"∿"})})]})}const gd=[1,2,5,10,15,30,60,120,300,600,900,1800,3600,7200,10800,21600,43200,86400,2*86400,5*86400,10*86400,30*86400];function of(t,e){const n=Math.round(t),i=n<0?"-":"",r=Math.abs(n),s=Math.floor(r/86400),a=Math.floor(r%86400/3600),o=Math.floor(r%3600/60),l=r%60,c=h=>String(h).padStart(2,"0");return e>=86400?`${i}${s}d`:e>=60?`${i}${s?s+"d ":""}${c(a)}:${c(o)}`:`${i}${c(a)}:${c(o)}:${c(l)}`}function iw(t,e,n=4){const i=e-t;if(!(i>0))return[t];const r=i/n,s=10**Math.floor(Math.log10(r)),a=r/s,o=(a<1.5?1:a<3?2:a<7?5:10)*s,l=[];for(let c=Math.ceil(t/o)*o;c<=e+o*1e-9;c+=o)l.push(Math.abs(c)<o*1e-9?0:c);return l}function vd(t,e,n){let i=0,r=e;for(;i<r;){const s=i+r>>1;t[s]<n?i=s+1:r=s}return i}function Yx(t,e,n,i){const l=Math.max(10,e-54-12),c=i.x1-i.x0||1,h=_=>54+(_-i.x0)/c*l;t.fillStyle="#07090b",t.fillRect(0,0,e,n),t.font="10px ui-monospace, Consolas, monospace";const d=new Map;for(const _ of i.traces){const S=_.lane??_.unit;d.has(S)||d.set(S,[]),d.get(S).push(_)}const u=Math.max(1,d.size),f=(n-4-20)/u,g=(_,S,E,M)=>{if(_){t.fillStyle=S;for(const w of _){if(w.x1<i.x0||w.x0>i.x1)continue;const x=Math.max(54,h(w.x0)),T=Math.min(54+l,h(w.x1));t.fillRect(x,E,Math.max(1,T-x),M)}}};g(i.eclipse,"rgba(70,90,170,0.16)",4,n-4-20),g(i.pass,"rgba(123,216,143,0.13)",4,n-4-20);let y=gd[gd.length-1];for(const _ of gd)if(c/_<=Math.max(3,l/110)){y=_;break}t.textAlign="center";for(let _=Math.ceil(i.x0/y)*y;_<=i.x1;_+=y){const S=Math.round(h(_))+.5;t.strokeStyle="#141c22",t.beginPath(),t.moveTo(S,4),t.lineTo(S,n-20),t.stroke(),t.fillStyle="#5c6c75",t.fillText((i.xFmt??of)(_,y),S,n-6)}i.xTitle&&(t.textAlign="left",t.fillStyle="#3b4a53",t.fillText(i.xTitle,4,n-6));const v=i.hoverPx!=null&&i.hoverPx>=54&&i.hoverPx<=54+l?i.x0+(i.hoverPx-54)/l*c:null;let p=0;for(const[_,S]of d){const E=4+p*f;p++;let M=1/0,w=-1/0;for(const L of S){const k=Math.max(0,vd(L.x,L.n,i.x0)-1);for(let U=k;U<L.n&&!(L.x[U]>i.x1);U++){const G=L.y[U];isFinite(G)&&(G<M&&(M=G),G>w&&(w=G))}if(i.showLimits)for(const[U]of L.limits??[])M=Math.min(M,U),w=Math.max(w,U)}isFinite(M)||(M=0,w=1),w-M<1e-9&&(w+=Math.max(.5,Math.abs(w)*.05),M-=Math.max(.5,Math.abs(M)*.05));const x=(w-M)*.08;M-=x,w+=x;const T=f-22,I=E+16,C=L=>I+(1-(L-M)/(w-M))*T;t.strokeStyle="#1c252b",t.beginPath(),t.moveTo(0,E+f-.5),t.lineTo(e,E+f-.5),t.stroke(),t.textAlign="right";const F=iw(M,w,Math.max(2,Math.floor(T/28))),V=F.length>1?F[1]-F[0]:1,z=Math.max(0,Math.min(6,-Math.floor(Math.log10(V)+1e-9)));t.strokeStyle="#0e1418";for(let L=(F[0]??M)-V;L<=w;L+=V/5){if(L<M)continue;const k=Math.round(C(L))+.5;t.beginPath(),t.moveTo(54,k),t.lineTo(54+l,k),t.stroke()}for(const L of F){const k=Math.round(C(L))+.5;t.strokeStyle="#131a1f",t.beginPath(),t.moveTo(54,k),t.lineTo(54+l,k),t.stroke(),t.fillStyle="#5c6c75",t.fillText(Math.abs(L)>=1e5||L!==0&&Math.abs(L)<1e-4?L.toExponential(1):L.toFixed(z),49,k+3)}t.save(),t.translate(10,I+T/2),t.rotate(-Math.PI/2),t.textAlign="center",t.fillStyle="#7f8f98",t.fillText(_&&_!=="-"?_:"",0,0),t.restore();const P=[];for(const L of S)for(const k of L.limits??[])P.some(U=>U[0]===k[0])||P.push(k);for(const[L,k,U]of P){if(L<M||L>w)continue;const G=Math.round(C(L))+.5;t.strokeStyle=U===2?"rgba(255,107,107,0.8)":"rgba(255,179,71,0.7)",t.setLineDash(U===2?[6,4]:[2,4]),t.beginPath(),t.moveTo(54,G),t.lineTo(54+l,G),t.stroke(),t.setLineDash([]),t.textAlign="left",t.fillStyle=t.strokeStyle,t.fillText(`${k} ${+L.toPrecision(3)}`,54+l-70,G-3)}t.save(),t.beginPath(),t.rect(54,I-2,l,T+4),t.clip();const W=L=>{t.beginPath();let k=!1;const U=Math.max(0,vd(L.x,L.n,i.x0)-1);let G=0;for(let Y=U;Y<L.n;Y++){const ie=L.y[Y],be=h(L.x[Y]);if(!isFinite(ie)){k=!1;continue}const q=C(ie);if(k?(L.step&&t.lineTo(be,G),t.lineTo(be,q)):(t.moveTo(be,q),k=!0),G=q,L.x[Y]>i.x1)break}};for(const L of S){t.strokeStyle=L.color,t.lineWidth=1.3,t.setLineDash(L.dashed?[5,3]:[]),W(L),t.stroke();const k=(L.limits??[]).filter(U=>U[2]===2).map(U=>U[0]).sort((U,G)=>U-G);if(k.length>=2)for(const[U,G]of[[I-2,C(k[k.length-1])],[C(k[0]),I+T+2]])G<=U||(t.save(),t.beginPath(),t.rect(54,U,l,G-U),t.clip(),t.strokeStyle="#ff4d4d",t.lineWidth=2.2,W(L),t.stroke(),t.restore());else k.length===1&&(t.save(),t.beginPath(),t.rect(54,C(k[0]),l,I+T+2-C(k[0])),t.clip(),t.strokeStyle="#ff4d4d",t.lineWidth=2.2,W(L),t.stroke(),t.restore())}t.setLineDash([]),t.restore();let K=58;t.textAlign="left";for(const L of S){let k=NaN;if(L.n)if(v!==null){const G=Math.min(L.n-1,vd(L.x,L.n,v)),Y=G>0&&Math.abs(L.x[G-1]-v)<Math.abs(L.x[G]-v)?G-1:G;k=L.y[Y]}else k=L.y[L.n-1];const U=`${L.label} ${et(k)}`;t.fillStyle=L.color,t.fillRect(K,E+6,10,L.dashed?1:2),t.fillStyle="#c9d4da",t.fillText(U,K+13,E+11),K+=t.measureText(U).width+26}}if(v!==null){const _=Math.round(h(v))+.5;t.strokeStyle="rgba(255,179,71,0.6)",t.beginPath(),t.moveTo(_,4),t.lineTo(_,n-20),t.stroke(),t.fillStyle="#0b0f12";const S=(i.xFmt??of)(v,1),E=t.measureText(S).width+8;t.fillRect(_-E/2,n-20+2,E,14),t.fillStyle="#ffb347",t.textAlign="center",t.fillText(S,_,n-6)}return{L:54,R:12,PW:l,x0:i.x0,x1:i.x1}}function $g(t,e,n){const i=[];let r=null;for(let s=0;s<e;s++){const a=n(s);a&&r===null&&(r=t[s]),!a&&r!==null&&(i.push({x0:r,x1:t[s]}),r=null)}return r!==null&&e&&i.push({x0:r,x1:t[e-1]}),i}const Mn=["#5ad1e6","#ffb347","#7bd88f","#d98cff","#ff8a80","#e6e65a","#8fa6ff","#f2a2c0","#9de0c8","#c9a37a"];function rw(t,e,n="text/csv"){const i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e],{type:n})),i.download=t,document.body.appendChild(i),i.click(),setTimeout(()=>{URL.revokeObjectURL(i.href),i.remove()},1e3)}const sw=[["2m",120],["10m",600],["1h",3600],["6h",21600],["1d",86400],["all",1/0]];function _d(t){const e=t.match(/^(.*)\[(\d+)\]$/);return e?{base:e[1],k:+e[2]}:{base:t,k:0}}function Yg(t){const e=O.history,n=e.len,i=new Float64Array(n),r=new Int32Array(n);let s=0;return Hx((o,l)=>{i[s]=l,r[s]=o,s++},t),{x:i,n:s,col:(o,l,c)=>{const h=new Float32Array(s),d=e.v[o];for(let u=0;u<s;u++)h[u]=d[r[u]]*l+c;return h},idx:r}}function aw(){Ot();const[t,e]=Se.useState(3600),[n,i]=Se.useState(!0),[r,s]=Se.useState(!1),a=Se.useRef(null),o=Se.useRef(null),l=Se.useRef({win:t,limits:n,utc:r});l.current={win:t,limits:n,utc:r};const c=[...O.channels.values()].filter(u=>u.size===1&&u.kind!=="enum"&&u.group!=="internal"),h=new Map;for(const u of c){const f=u.id.split(".")[0];h.has(f)||h.set(f,[]),h.get(f).push(u)}Se.useEffect(()=>{let u=0,f=0;const g=y=>{if(u=requestAnimationFrame(g),y-f<120)return;f=y;const v=a.current;if(!v)return;const p=window.devicePixelRatio||1,_=v.clientWidth,S=v.clientHeight;if(!_||!S)return;(v.width!==_*p||v.height!==S*p)&&(v.width=_*p,v.height=S*p);const E=v.getContext("2d");E.setTransform(p,0,0,p,0,0);const M=O.history,{win:w,limits:x,utc:T}=l.current;if(!M.len){E.fillStyle="#07090b",E.fillRect(0,0,_,S);return}const I=M.met[(M.head-1+M.met.length)%M.met.length];let C=I-w;if(!isFinite(C)){let k=I;Hx((U,G)=>{G<k&&(k=G)}),C=k}const F=Yg(C),V=[];O.chartChannels.forEach((k,U)=>{const{base:G,k:Y}=_d(k),ie=O.channels.get(G);ie&&V.push({label:jg(k),color:Mn[U%Mn.length],unit:ie.kind==="bool"?"on/off":ie.display_unit,x:F.x,y:F.col(ie.offset+Y,ie.scale,ie.disp_offset),n:F.n,limits:kE(G),step:ie.kind==="bool"})});const z=O.channels.get("env.eclipse"),P=O.channels.get("gs.in_view"),W=z?F.col(z.offset,1,0):null,K=P?F.col(P.offset,1,0):null,L=O.state?O.state.t-O.state.met:0;Yx(E,_,S,{x0:C,x1:I,traces:V,showLimits:x,hoverPx:o.current,eclipse:W?$g(F.x,F.n,k=>W[k]>.5):[],pass:K?$g(F.x,F.n,k=>K[k]>.5):[],xFmt:T?(k,U)=>wn(L+k,!1).slice(0,U>=60?5:8):of,xTitle:T?"UTC":"MET"})};return u=requestAnimationFrame(g),()=>cancelAnimationFrame(u)},[]);const d=()=>{const u=O.history;if(!u.len)return;const f=O.chartChannels.filter(_=>O.channels.has(_d(_).base)),g=u.met[(u.head-1+u.met.length)%u.met.length],y=Yg(isFinite(t)?g-t:-1/0),v=f.map(_=>{const{base:S,k:E}=_d(_),M=O.channels.get(S);return{head:`${_} [${M.display_unit}]`,y:y.col(M.offset+E,M.scale,M.disp_offset)}}),p=[["met_s","utc",...v.map(_=>_.head)].join(",")];for(let _=0;_<y.n;_++)p.push([y.x[_].toFixed(1),wn(u.t[y.idx[_]]),...v.map(S=>String(+S.y[_].toPrecision(7)))].join(","));rw(`stripchart_${Math.round(g)}s.csv`,p.join(`
`)+`
`)};return m.jsxs("div",{className:"chart",children:[m.jsxs("div",{className:"chart-ctl",children:[sw.map(([u,f])=>m.jsx("button",{className:"chip"+(t===f?" on":""),onClick:()=>e(f),children:u},u)),m.jsx("span",{className:"sep"}),O.chartChannels.map((u,f)=>m.jsxs("span",{className:"chip on",style:{borderColor:Mn[f%Mn.length]},title:u,children:[jg(u),m.jsx("i",{onClick:()=>rf(O.chartChannels.filter(g=>g!==u)),children:" ×"})]},u)),m.jsxs("select",{value:"",onChange:u=>u.target.value&&rf([...O.chartChannels,u.target.value].slice(-10)),children:[m.jsx("option",{value:"",children:"+ channel…"}),[...h.entries()].map(([u,f])=>m.jsx("optgroup",{label:u,children:f.filter(g=>!O.chartChannels.includes(g.id)).map(g=>m.jsx("option",{value:g.id,children:O.naming==="name"?`${jx(g)} (${g.id})`:g.id},g.id))},u))]}),m.jsx("span",{className:"spacer"}),m.jsx("button",{className:"chip"+(n?" on":""),title:"Include operating limits in the y range",onClick:()=>i(!n),children:"LIMITS"}),m.jsx("button",{className:"chip"+(r?" on":""),title:"Time axis in UTC instead of MET",onClick:()=>s(!r),children:"UTC"}),m.jsx("button",{className:"chip",title:"Download the charted channels (window) as CSV",onClick:d,children:"CSV ⤓"}),m.jsxs("span",{className:"chart-key",children:[m.jsx("i",{className:"k-ecl"}),"eclipse ",m.jsx("i",{className:"k-pass"}),"in view"]})]}),m.jsx("canvas",{ref:a,className:"chart-canvas",onMouseMove:u=>{const f=u.currentTarget.getBoundingClientRect();o.current=u.clientX-f.left},onMouseLeave:()=>o.current=null})]})}const ow={pending_uplink:"st-standby",uplinked:"st-active",executed:"pos",failed:"neg",cancelled:"zero"};function lw(t,e){if(t=t.trim(),!t)return null;const n=t.startsWith("+");n&&(t=t.slice(1));let i=0;const r=t.match(/^(\d+)\s*d\s*(.*)$/);r&&(i=+r[1],t=r[2]);const s=t?t.split(":").map(Number):[0];if(s.some(isNaN))return NaN;let a=0;for(const o of s)a=a*60+o;return s.length===1&&!r&&(a=s[0]),a+=i*86400,n?e+a:a}function cw(){var o,l;Ot();const[t,e]=Se.useState(null);Se.useEffect(()=>{let c=!0;const h=()=>{var u;O.opsAvailable&&((u=O.slow)!=null&&u.ops)||In("GET","/api/ops").then(f=>c&&zg(f,!0)).catch(()=>c&&zg(null,!1))};h();const d=setInterval(h,2e3);return()=>{c=!1,clearInterval(d)}},[]);const n=O.ops;if(O.opsAvailable===!1||!n&&O.opsAvailable!==null)return m.jsxs("div",{className:"empty",style:{padding:16},children:["Mission sequencer not available on this server (GET /api/ops). It comes with the ops module (branch ",m.jsx("span",{className:"mono",children:"phase3-ops"}),"); this panel activates automatically once that is merged.",m.jsx(qg,{})]});if(!n)return m.jsx("div",{className:"empty",children:"Loading sequencer…"});const i=((o=O.state)==null?void 0:o.met)??0,r=((l=n.modes.find(c=>c.id===n.mode))==null?void 0:l.name)??n.mode,s=async c=>{try{await In("DELETE",`/api/ops/command/${encodeURIComponent(String(c))}`),e(null)}catch(h){e(String(h.message))}},a=[...n.schedule].reverse();return m.jsxs("div",{className:"ops",children:[m.jsxs("div",{className:"ops-col ops-left",children:[m.jsxs("div",{className:"ops-mode",children:[m.jsx("span",{className:"dim",children:"MODE"})," ",m.jsx("b",{children:r.toUpperCase()}),typeof n.mode_time=="number"&&m.jsxs("span",{className:"dim mono",children:[" for ",qr(n.mode_time)]})]}),m.jsx("div",{className:"ops-modes",children:n.modes.map(c=>m.jsx("span",{className:"chip"+(c.id===n.mode?" on":""),title:c.id,children:c.name},c.id))}),m.jsxs("div",{className:"dim mono rsmall",style:{marginTop:4},children:["last contact ",n.ground.last_contact_met==null?"never":`${Aa(n.ground.last_contact_met)} (${qr(n.ground.age_s??0)} ago)`]}),m.jsx(uw,{commands:n.commands,modes:n.modes,met:i,onErr:e}),t&&m.jsx("div",{className:"perr",children:t})]}),m.jsxs("div",{className:"ops-col ops-mid",children:[m.jsxs("div",{className:"pgroup-name",children:["SCHEDULE (",n.schedule.length,")"]}),m.jsxs("table",{className:"grid ops-sched",children:[m.jsx("thead",{children:m.jsxs("tr",{children:[m.jsx("th",{children:"ID"}),m.jsx("th",{children:"COMMAND"}),m.jsx("th",{children:"ARGS"}),m.jsx("th",{children:"EXEC MET"}),m.jsx("th",{children:"VIA"}),m.jsx("th",{children:"STATE"}),m.jsx("th",{})]})}),m.jsxs("tbody",{children:[a.map(c=>m.jsxs("tr",{title:c.error??"",children:[m.jsx("td",{className:"num dim",children:String(c.id)}),m.jsx("td",{children:c.command}),m.jsx("td",{className:"mono rsmall",children:Object.entries(c.args??{}).map(([h,d])=>`${h}=${JSON.stringify(d)}`).join(" ")}),m.jsx("td",{className:"num",children:c.exec_met==null?"now":Aa(c.exec_met)}),m.jsx("td",{className:"dim",children:c.via}),m.jsx("td",{children:m.jsx("span",{className:"ov-st "+(ow[c.state]??""),children:c.state.replace("_"," ")})}),m.jsx("td",{children:(c.state==="pending_uplink"||c.state==="uplinked")&&m.jsx("button",{className:"chip",onClick:()=>s(c.id),children:"cancel"})})]},String(c.id))),!a.length&&m.jsx("tr",{children:m.jsx("td",{colSpan:7,className:"dim",children:"No commands."})})]})]})]}),m.jsxs("div",{className:"ops-col ops-right",children:[m.jsxs("div",{className:"pgroup-name",children:["DOWNLINK QUEUE (",n.queue.length,")"]}),n.queue.map(c=>{const h=c.size_kb>0?Math.min(1,c.sent_kb/c.size_kb):0;return m.jsxs("div",{className:"ops-q",children:[m.jsxs("div",{className:"ops-q-top",children:[m.jsx("span",{children:c.name}),m.jsx("span",{className:"dim",children:c.kind}),m.jsxs("span",{className:"num",children:[et(c.sent_kb)," / ",et(c.size_kb)," kB"]})]}),m.jsx("div",{className:"rprog-bar",children:m.jsx("span",{style:{width:`${h*100}%`}})})]},String(c.id))}),!n.queue.length&&m.jsx("div",{className:"dim rsmall",children:"Queue empty."}),m.jsx(qg,{})]})]})}function qg(){var i;const t=O.slow,e=((i=O.state)==null?void 0:i.t)??0,n=O.state?O.state.t-O.state.met:0;return t?m.jsxs(m.Fragment,{children:[m.jsx("div",{className:"pgroup-name",style:{marginTop:8},children:"NEXT PASSES (uplink possible while the link is up)"}),m.jsx("table",{className:"grid",children:m.jsx("tbody",{children:t.passes.slice(0,5).map(r=>{const s=e>=r.aos&&e<=r.los;return m.jsxs("tr",{className:s?"live":"",children:[m.jsx("td",{className:"num",children:wn(r.aos,!1)}),m.jsxs("td",{className:"num dim",children:["MET ",Aa(r.aos-n)]}),m.jsx("td",{className:"num",children:s?"IN VIEW":`in ${qr(r.aos-e)}`}),m.jsx("td",{className:"num",children:qr(r.duration)}),m.jsxs("td",{className:"num",children:[(r.max_el*it).toFixed(0),"°"]})]},r.aos)})})})]}):null}function uw({commands:t,modes:e,met:n,onErr:i}){var E;const[r,s]=Se.useState(((E=t[0])==null?void 0:E.id)??""),[a,o]=Se.useState({}),[l,c]=Se.useState("now"),[h,d]=Se.useState(""),[u,f]=Se.useState("uplink"),[g,y]=Se.useState(null),v=t.find(M=>M.id===r),p=M=>{var w;return a[M.name]??(M.default!==void 0&&M.default!==null?String(M.default):((w=M.options)==null?void 0:w[0])??"")},_=(M,w)=>{if(M.type==="int")return Math.round(Number(w));if(M.type==="float")return Number(w);if(M.type==="any")try{return JSON.parse(w)}catch{return w}return w},S=async()=>{if(!v)return;let M=null;if(l==="at"){const x=lw(h,n);if(x===null||isNaN(x)){i("mission time: seconds, hh:mm:ss, Nd hh:mm:ss, or +seconds from now");return}M=x}const w={};for(const x of v.args)w[x.name]=_(x,p(x));try{const x=await In("POST","/api/ops/command",{command:r,args:w,exec_met:M,via:u});i(null),y(`queued #${x.id}`)}catch(x){i(String(x.message)),y(null)}};return m.jsxs("div",{className:"ops-comp",children:[m.jsx("div",{className:"pgroup-name",children:"COMMAND"}),m.jsx("select",{className:"vt-select",value:r,onChange:M=>{s(M.target.value),o({})},children:t.map(M=>m.jsx("option",{value:M.id,children:M.name},M.id))}),v==null?void 0:v.args.map(M=>m.jsxs("div",{className:"ops-arg",children:[m.jsx("span",{className:"mono",children:M.name}),M.options||M.name==="mode"&&r==="set_mode"?m.jsx("select",{className:"vt-select",value:p(M),onChange:w=>o({...a,[M.name]:w.target.value}),children:(M.options??e.map(w=>w.id)).map(w=>m.jsx("option",{value:w,children:w},w))}):m.jsx("input",{className:"pinput",value:p(M),onChange:w=>o({...a,[M.name]:w.target.value})}),m.jsx("span",{className:"dim mono rsmall",children:M.unit&&M.unit!=="-"?M.unit:M.type})]},M.name)),m.jsxs("div",{className:"ops-arg",children:[m.jsxs("span",{className:"seg",children:[m.jsx("button",{className:l==="now"?"on":"",onClick:()=>c("now"),children:"NOW"}),m.jsx("button",{className:l==="at"?"on":"",onClick:()=>c("at"),children:"AT MET"})]}),l==="at"&&m.jsx("input",{className:"pinput",placeholder:"e.g. 1d 02:30:00 or +600",value:h,onChange:M=>d(M.target.value)})]}),m.jsxs("div",{className:"ops-arg",children:[m.jsxs("span",{className:"seg",children:[m.jsx("button",{className:u==="uplink"?"on":"",title:"Wait for the next pass with uplink",onClick:()=>f("uplink"),children:"UPLINK"}),m.jsx("button",{className:u==="direct"?"on":"",title:"Operator god mode: deliver immediately",onClick:()=>f("direct"),children:"DIRECT"})]}),m.jsx("button",{className:"btn accent",onClick:S,children:"SEND"}),g&&m.jsx("span",{className:"mono rsmall pos",children:g})]})]})}const dw=new Set(["mission","ops","comms","alarm","eps","thermal","adcs","pass","warn","module","info"]),hw={mission:"◆",ops:"▶",comms:"⇅",alarm:"⚠",eps:"⚡",thermal:"♨",adcs:"↻",pass:"⌖",warn:"!",module:"·",info:"·"},Kg=[["all",()=>!0],["warnings",t=>t.level==="warn"||t.level==="error"||t.kind==="alarm"],["modes",t=>t.kind==="ops"&&/Mode|Deploy/i.test(t.msg)||t.kind==="adcs"],["data",t=>t.kind==="comms"||t.kind==="ops"&&/Image|Log/.test(t.msg)],["power",t=>t.kind==="eps"||t.kind==="alarm"&&t.msg.startsWith("eps")||t.kind==="thermal"&&/heater/i.test(t.msg)],["thermal",t=>t.kind==="thermal"||t.kind==="alarm"&&t.msg.startsWith("thermal")],["commands",t=>t.kind==="ops"&&/Command/.test(t.msg)],["passes",t=>t.kind==="pass"]];function fw(){Ot();const[t,e]=Se.useState("all"),n=Kg.find(r=>r[0]===t)[1],i=O.events.filter(r=>dw.has(r.kind)&&n(r)).slice(-500).reverse();return m.jsxs("div",{className:"events",children:[m.jsxs("div",{className:"ev-filter",children:[Kg.map(([r])=>m.jsx("button",{className:"chip"+(r===t?" on":""),onClick:()=>e(r),children:r},r)),m.jsx("span",{className:"dim rsmall",style:{marginLeft:8},children:"major events only; the EVENT LOG tab has everything"})]}),m.jsxs("div",{className:"ev-list mlog",children:[i.map(r=>m.jsxs("div",{className:"mlog-row "+r.level+" mk-"+r.kind,title:`${wn(r.t)} · ${r.kind} · ${r.source}`,children:[m.jsx("span",{className:"mlog-ic",children:hw[r.kind]??"·"}),m.jsx("span",{className:"num dim",children:Aa(r.met)}),m.jsx("span",{className:"mlog-msg",children:r.msg})]},r.seq)),!i.length&&m.jsx("div",{className:"empty",children:"No events yet."})]})]})}function pw(){const[t,e]=Se.useState("passes");return Ot(),m.jsxs("div",{className:"bottom-inner",children:[m.jsxs("div",{className:"tabs",children:[["passes","log","events","chart","ops"].map(n=>m.jsx("button",{className:"tab"+(t===n?" on":""),onClick:()=>e(n),children:n==="passes"?`PASSES ${O.slow?`(${O.slow.passes.length})`:""}`:n==="log"?"LOG":n==="events"?`EVENT LOG (${O.events.length})`:n==="chart"?"STRIP CHART":"OPS"},n)),m.jsx("div",{className:"spacer"}),m.jsx("button",{className:"chip tall-btn",title:"Enlarge / shrink the bottom bar (or drag its top edge)",onClick:()=>sn({bottomH:O.settings.bottomH>300?230:Math.round(window.innerHeight*.46/O.settings.uiScale)}),children:O.settings.bottomH>300?"▼":"▲"}),m.jsx("button",{className:"chip tall-btn",title:"Hide the bottom bar (Settings to show it again)",onClick:()=>sn({showBottom:!1}),children:"✕"})]}),m.jsxs("div",{className:"tab-body",children:[t==="passes"&&m.jsx(mw,{}),t==="events"&&m.jsx(vw,{}),t==="chart"&&m.jsx(aw,{}),t==="ops"&&m.jsx(cw,{}),t==="log"&&m.jsx(fw,{})]})]})}function mw(){var n;const t=O.slow,e=((n=O.state)==null?void 0:n.t)??0;return t?m.jsxs("table",{className:"grid",children:[m.jsx("thead",{children:m.jsxs("tr",{children:[m.jsx("th",{children:"#"}),m.jsx("th",{children:"AOS (UTC)"}),m.jsx("th",{children:"IN"}),m.jsx("th",{children:"LOS (UTC)"}),m.jsx("th",{children:"DUR"}),m.jsx("th",{children:"MAX EL"}),m.jsx("th",{children:"TCA"}),m.jsx("th",{children:"AZ AOS → LOS"}),m.jsx("th",{children:"STATUS"})]})}),m.jsx("tbody",{children:t.passes.map((i,r)=>{const s=e>=i.aos&&e<=i.los;return m.jsxs("tr",{className:s?"live":"",children:[m.jsx("td",{className:"num dim",children:r+1}),m.jsx("td",{className:"num",children:wn(i.aos)}),m.jsx("td",{className:"num",children:s?"IN VIEW":qr(i.aos-e)}),m.jsx("td",{className:"num",children:wn(i.los,!1)}),m.jsx("td",{className:"num",children:qr(i.duration)}),m.jsxs("td",{className:"num",children:[m.jsx("span",{className:"elbar",children:m.jsx("span",{style:{width:`${i.max_el*it/.9}%`}})}),(i.max_el*it).toFixed(0),"°"]}),m.jsx("td",{className:"num",children:wn(i.tca,!1)}),m.jsxs("td",{className:"num",children:[(i.aos_az*it).toFixed(0).padStart(3,"0"),"° → ",(i.los_az*it).toFixed(0).padStart(3,"0"),"°"]}),m.jsx("td",{className:"dim",children:i.in_progress?"in progress":i.complete?"":"truncated at horizon"})]},i.aos)})}),m.jsxs("caption",{className:"dim",children:["Gliwice, min elev ",((t.gs.min_elev??0)*it).toFixed(1),"° · prediction to ",wn(t.ephemeris.end)," · step ",t.ephemeris.step," s"]})]}):m.jsx("div",{className:"empty",children:"Waiting for prediction…"})}const gw=["all","alarm","mission","control","param","eclipse","pass","eps","thermal","comms","adcs","ops","warn"];function vw(){const[t,e]=Se.useState("all"),n=O.events.filter(i=>t==="all"||i.kind===t).slice(-400).reverse();return m.jsxs("div",{className:"events",children:[m.jsx("div",{className:"ev-filter",children:gw.map(i=>m.jsx("button",{className:"chip"+(i===t?" on":""),onClick:()=>e(i),children:i},i))}),m.jsxs("div",{className:"ev-list",children:[n.map(i=>m.jsxs("div",{className:"ev "+i.level,children:[m.jsx("span",{className:"num dim",children:Aa(i.met)}),m.jsx("span",{className:"num dim",children:wn(i.t)}),m.jsx("span",{className:"kind k-"+i.kind,children:i.kind}),m.jsx("span",{className:"src",children:i.source}),m.jsx("span",{className:"msg",children:i.msg})]},i.seq)),n.length===0&&m.jsx("div",{className:"empty",children:"No events."})]})]})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yp="187",va={ROTATE:0,DOLLY:1,PAN:2},la={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},_w=0,Zg=1,xw=2,Sc=1,yw=2,oo=3,ws=0,bn=1,tr=2,_a=0,yo=1,Qc=2,Jg=3,Qg=4,Sw=5,qs=100,Mw=101,Ew=102,ww=103,Tw=104,bw=200,Aw=201,Rw=202,Cw=203,qx=204,Kx=205,Pw=206,Nw=207,Lw=208,Dw=209,Iw=210,Uw=211,Fw=212,Ow=213,kw=214,lf=0,cf=1,uf=2,zo=3,df=4,hf=5,ff=6,pf=7,qp=0,Bw=1,zw=2,dr=0,Zx=1,Jx=2,Qx=3,Kp=4,ey=5,ty=6,ny=7,iy=300,Ra=301,Ho=302,xd=303,yd=304,mf=1e3,ar=1001,gf=1002,an=1003,Hw=1004,El=1005,Un=1006,Sd=1007,Or=1008,Vn=1009,ry=1010,sy=1011,Go=1012,Zp=1013,Gi=1014,Oi=1015,Vi=1016,Jp=1017,Qp=1018,Ca=1020,ay=35902,oy=35899,ly=1021,cy=1022,ki=1023,Kr=1026,kr=1027,uy=1028,em=1029,Ts=1030,tm=1031,nm=1033,Mc=33776,Ec=33777,wc=33778,Tc=33779,vf=35840,_f=35841,xf=35842,yf=35843,Sf=36196,Mf=37492,Ef=37496,wf=37488,Tf=37489,eu=37490,bf=37491,Af=37808,Rf=37809,Cf=37810,Pf=37811,Nf=37812,Lf=37813,Df=37814,If=37815,Uf=37816,Ff=37817,Of=37818,kf=37819,Bf=37820,zf=37821,Hf=36492,Gf=36494,Vf=36495,Wf=36283,jf=36284,tu=36285,Xf=36286,Gw=3200,nu=0,Vw=1,Ir="",Vt="srgb",iu="srgb-linear",ru="linear",at="srgb",Md=7680,Ww=519,jw=512,Xw=513,$w=514,dy=515,Yw=516,qw=517,hy=518,fy=519,py=35044,e0="300 es",xi=2e3,Vo=2001;function Kw(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function su(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Zw(){const t=su("canvas");return t.style.display="block",t}const t0={};function au(...t){const e="THREE."+t.shift();console.log(e,...t)}function my(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Oe(...t){t=my(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Je(...t){t=my(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function bc(...t){const e=t.join(" ");e in t0||(t0[e]=!0,Oe(...t))}function Jw(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const Qw={[lf]:lf,[uf]:ff,[df]:df,[zo]:hf,[cf]:cf,[ff]:uf,[pf]:pf,[hf]:zo};class es{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const pn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],So=Math.PI/180,$f=180/Math.PI;function Rs(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(pn[t&255]+pn[t>>8&255]+pn[t>>16&255]+pn[t>>24&255]+"-"+pn[e&255]+pn[e>>8&255]+"-"+pn[e>>16&15|64]+pn[e>>24&255]+"-"+pn[n&63|128]+pn[n>>8&255]+"-"+pn[n>>16&255]+pn[n>>24&255]+pn[i&255]+pn[i>>8&255]+pn[i>>16&255]+pn[i>>24&255]).toLowerCase()}function je(t,e,n){return Math.max(e,Math.min(n,t))}function e1(t,e){return(t%e+e)%e}function Ed(t,e,n){return(1-n)*t+n*e}function t1(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Lu(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function gy(t,e){if(e.constructor===Float32Array)return t;const n=Lu(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function vy(t,e){if(e.constructor===Float32Array)return t;const n=Lu(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const n1={DEG2RAD:So},pm=class pm{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=je(this.x,e.x,n.x),this.y=je(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=je(this.x,e,n),this.y=je(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};pm.prototype.isVector2=!0;let Le=pm;class Wi{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let l=i[r+0],c=i[r+1],h=i[r+2],d=i[r+3],u=s[a+0],f=s[a+1],g=s[a+2],y=s[a+3];if(d!==y||l!==u||c!==f||h!==g){let v=l*u+c*f+h*g+d*y;v<0&&(u=-u,f=-f,g=-g,y=-y,v=-v);let p=1-o;if(v<.9995){const _=Math.acos(v),S=Math.sin(_);p=Math.sin(p*_)/S,o=Math.sin(o*_)/S,l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+y*o}else{l=l*p+u*o,c=c*p+f*o,h=h*p+g*o,d=d*p+y*o;const _=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=_,c*=_,h*=_,d*=_}}e[n]=l,e[n+1]=c,e[n+2]=h,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],h=i[r+3],d=s[a],u=s[a+1],f=s[a+2],g=s[a+3];return e[n]=o*g+h*d+l*f-c*u,e[n+1]=l*g+h*u+c*d-o*f,e[n+2]=c*g+h*f+o*u-l*d,e[n+3]=h*g-o*d-l*u-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(r/2),d=o(s/2),u=l(i/2),f=l(r/2),g=l(s/2);switch(a){case"XYZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d+u*f*g;break;case"YZX":this._x=u*h*d+c*f*g,this._y=c*f*d+u*h*g,this._z=c*h*g-u*f*d,this._w=c*h*d-u*f*g;break;case"XZY":this._x=u*h*d-c*f*g,this._y=c*f*d-u*h*g,this._z=c*h*g+u*f*d,this._w=c*h*d+u*f*g;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],l=n[9],c=n[2],h=n[6],d=n[10],u=i+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,l=n._y,c=n._z,h=n._w;return this._x=i*h+a*o+r*c-s*l,this._y=r*h+a*l+s*o-i*c,this._z=s*h+a*c+i*l-r*o,this._w=a*h-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-n;if(o<.9995){const c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,n=Math.sin(n*c)/h,this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this._onChangeCallback()}else this._x=this._x*l+i*n,this._y=this._y*l+r*n,this._z=this._z*l+s*n,this._w=this._w*l+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const mm=class mm{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(n0.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(n0.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),h=2*(o*n-s*r),d=2*(s*i-a*n);return this.x=n+l*c+a*d-o*h,this.y=i+l*h+o*c-s*d,this.z=r+l*d+s*h-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=je(this.x,e.x,n.x),this.y=je(this.y,e.y,n.y),this.z=je(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=je(this.x,e,n),this.y=je(this.y,e,n),this.z=je(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,l=n.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return wd.copy(this).projectOnVector(e),this.sub(wd)}reflect(e){return this.sub(wd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};mm.prototype.isVector3=!0;let N=mm;const wd=new N,n0=new Wi,gm=class gm{constructor(e,n,i,r,s,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c)}set(e,n,i,r,s,a,o,l,c){const h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=n,h[4]=s,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],y=r[0],v=r[3],p=r[6],_=r[1],S=r[4],E=r[7],M=r[2],w=r[5],x=r[8];return s[0]=a*y+o*_+l*M,s[3]=a*v+o*S+l*w,s[6]=a*p+o*E+l*x,s[1]=c*y+h*_+d*M,s[4]=c*v+h*S+d*w,s[7]=c*p+h*E+d*x,s[2]=u*y+f*_+g*M,s[5]=u*v+f*S+g*w,s[8]=u*p+f*E+g*x,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8];return n*a*h-n*o*c-i*s*h+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=h*a-o*c,u=o*l-h*s,f=c*s-a*l,g=n*d+i*u+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return e[0]=d*y,e[1]=(r*c-h*i)*y,e[2]=(o*i-r*a)*y,e[3]=u*y,e[4]=(h*n-r*l)*y,e[5]=(r*s-o*n)*y,e[6]=f*y,e[7]=(i*l-c*n)*y,e[8]=(a*n-i*s)*y,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+n,0,0,1),this}scale(e,n){return bc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Td.makeScale(e,n)),this}rotate(e){return bc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Td.makeRotation(-e)),this}translate(e,n){return bc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Td.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};gm.prototype.isMatrix3=!0;let ze=gm;const Td=new ze,i0=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),r0=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function i1(){const t={enabled:!0,workingColorSpace:iu,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===at&&(r.r=hr(r.r),r.g=hr(r.g),r.b=hr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(r.r=xa(r.r),r.g=xa(r.g),r.b=xa(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ir?ru:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[iu]:{primaries:e,whitePoint:i,transfer:ru,toXYZ:i0,fromXYZ:r0,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Vt},outputColorSpaceConfig:{drawingBufferColorSpace:Vt}},[Vt]:{primaries:e,whitePoint:i,transfer:at,toXYZ:i0,fromXYZ:r0,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Vt}}}),t}const Ke=i1();function hr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function xa(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Ps;class r1{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ps===void 0&&(Ps=su("canvas")),Ps.width=e.width,Ps.height=e.height;const r=Ps.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ps}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=su("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=hr(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(hr(n[i]/255)*255):n[i]=hr(n[i]);return{data:n,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let s1=0;class im{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:s1++}),this.uuid=Rs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(bd(r[a].image)):s.push(bd(r[a]))}else s=bd(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function bd(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?r1.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}let a1=0;const Ad=new N;class Qt extends es{constructor(e=Qt.DEFAULT_IMAGE,n=Qt.DEFAULT_MAPPING,i=ar,r=ar,s=Un,a=Or,o=ki,l=Vn,c=Qt.DEFAULT_ANISOTROPY,h=Ir){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:a1++}),this.uuid=Rs(),this.name="",this.source=new im(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Ad).x}get height(){return this.source.getSize(Ad).y}get depth(){return this.source.getSize(Ad).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Oe(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Oe(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==iy)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case mf:e.x=e.x-Math.floor(e.x);break;case ar:e.x=e.x<0?0:1;break;case gf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case mf:e.y=e.y-Math.floor(e.y);break;case ar:e.y=e.y<0?0:1;break;case gf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Qt.DEFAULT_IMAGE=null;Qt.DEFAULT_MAPPING=iy;Qt.DEFAULT_ANISOTROPY=1;const vm=class vm{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const l=e.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],g=l[9],y=l[2],v=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-v)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+v)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const S=(c+1)/2,E=(f+1)/2,M=(p+1)/2,w=(h+u)/4,x=(d+y)/4,T=(g+v)/4;return S>E&&S>M?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=w/i,s=x/i):E>M?E<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),i=w/r,s=T/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=x/s,r=T/s),this.set(i,r,s,n),this}let _=Math.sqrt((v-g)*(v-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(_)<.001&&(_=1),this.x=(v-g)/_,this.y=(d-y)/_,this.z=(u-h)/_,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=je(this.x,e.x,n.x),this.y=je(this.y,e.y,n.y),this.z=je(this.z,e.z,n.z),this.w=je(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=je(this.x,e,n),this.y=je(this.y,e,n),this.z=je(this.z,e,n),this.w=je(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};vm.prototype.isVector4=!0;let Tt=vm;class o1 extends es{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Un,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Tt(0,0,e,n),this.scissorTest=!1,this.viewport=new Tt(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new Qt({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Un,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new im(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Hi extends o1{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class _y extends Qt{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class l1 extends Qt{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=an,this.minFilter=an,this.wrapR=ar,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const pu=class pu{constructor(e,n,i,r,s,a,o,l,c,h,d,u,f,g,y,v){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,l,c,h,d,u,f,g,y,v)}set(e,n,i,r,s,a,o,l,c,h,d,u,f,g,y,v){const p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=y,p[15]=v,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new pu().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Ns.setFromMatrixColumn(e,0).length(),s=1/Ns.setFromMatrixColumn(e,1).length(),a=1/Ns.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=a*h,f=a*d,g=o*h,y=o*d;n[0]=l*h,n[4]=-l*d,n[8]=c,n[1]=f+g*c,n[5]=u-y*c,n[9]=-o*l,n[2]=y-u*c,n[6]=g+f*c,n[10]=a*l}else if(e.order==="YXZ"){const u=l*h,f=l*d,g=c*h,y=c*d;n[0]=u+y*o,n[4]=g*o-f,n[8]=a*c,n[1]=a*d,n[5]=a*h,n[9]=-o,n[2]=f*o-g,n[6]=y+u*o,n[10]=a*l}else if(e.order==="ZXY"){const u=l*h,f=l*d,g=c*h,y=c*d;n[0]=u-y*o,n[4]=-a*d,n[8]=g+f*o,n[1]=f+g*o,n[5]=a*h,n[9]=y-u*o,n[2]=-a*c,n[6]=o,n[10]=a*l}else if(e.order==="ZYX"){const u=a*h,f=a*d,g=o*h,y=o*d;n[0]=l*h,n[4]=g*c-f,n[8]=u*c+y,n[1]=l*d,n[5]=y*c+u,n[9]=f*c-g,n[2]=-c,n[6]=o*l,n[10]=a*l}else if(e.order==="YZX"){const u=a*l,f=a*c,g=o*l,y=o*c;n[0]=l*h,n[4]=y-u*d,n[8]=g*d+f,n[1]=d,n[5]=a*h,n[9]=-o*h,n[2]=-c*h,n[6]=f*d+g,n[10]=u-y*d}else if(e.order==="XZY"){const u=a*l,f=a*c,g=o*l,y=o*c;n[0]=l*h,n[4]=-d,n[8]=c*h,n[1]=u*d+y,n[5]=a*h,n[9]=f*d-g,n[2]=g*d-f,n[6]=o*h,n[10]=y*d+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(c1,e,u1)}lookAt(e,n,i){const r=this.elements;return Bn.subVectors(e,n),Bn.lengthSq()===0&&(Bn.z=1),Bn.normalize(),Tr.crossVectors(i,Bn),Tr.lengthSq()===0&&(Math.abs(i.z)===1?Bn.x+=1e-4:Bn.z+=1e-4,Bn.normalize(),Tr.crossVectors(i,Bn)),Tr.normalize(),wl.crossVectors(Bn,Tr),r[0]=Tr.x,r[4]=wl.x,r[8]=Bn.x,r[1]=Tr.y,r[5]=wl.y,r[9]=Bn.y,r[2]=Tr.z,r[6]=wl.z,r[10]=Bn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],y=i[6],v=i[10],p=i[14],_=i[3],S=i[7],E=i[11],M=i[15],w=r[0],x=r[4],T=r[8],I=r[12],C=r[1],F=r[5],V=r[9],z=r[13],P=r[2],W=r[6],K=r[10],L=r[14],k=r[3],U=r[7],G=r[11],Y=r[15];return s[0]=a*w+o*C+l*P+c*k,s[4]=a*x+o*F+l*W+c*U,s[8]=a*T+o*V+l*K+c*G,s[12]=a*I+o*z+l*L+c*Y,s[1]=h*w+d*C+u*P+f*k,s[5]=h*x+d*F+u*W+f*U,s[9]=h*T+d*V+u*K+f*G,s[13]=h*I+d*z+u*L+f*Y,s[2]=g*w+y*C+v*P+p*k,s[6]=g*x+y*F+v*W+p*U,s[10]=g*T+y*V+v*K+p*G,s[14]=g*I+y*z+v*L+p*Y,s[3]=_*w+S*C+E*P+M*k,s[7]=_*x+S*F+E*W+M*U,s[11]=_*T+S*V+E*K+M*G,s[15]=_*I+S*z+E*L+M*Y,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],y=e[7],v=e[11],p=e[15],_=l*f-c*u,S=o*f-c*d,E=o*u-l*d,M=a*f-c*h,w=a*u-l*h,x=a*d-o*h;return n*(y*_-v*S+p*E)-i*(g*_-v*M+p*w)+r*(g*S-y*M+p*x)-s*(g*E-y*w+v*x)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],c=e[6],h=e[10];return n*(a*h-o*c)-i*(s*h-o*l)+r*(s*c-a*l)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],y=e[13],v=e[14],p=e[15],_=n*o-i*a,S=n*l-r*a,E=n*c-s*a,M=i*l-r*o,w=i*c-s*o,x=r*c-s*l,T=h*y-d*g,I=h*v-u*g,C=h*p-f*g,F=d*v-u*y,V=d*p-f*y,z=u*p-f*v,P=_*z-S*V+E*F+M*C-w*I+x*T;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/P;return e[0]=(o*z-l*V+c*F)*W,e[1]=(r*V-i*z-s*F)*W,e[2]=(y*x-v*w+p*M)*W,e[3]=(u*w-d*x-f*M)*W,e[4]=(l*C-a*z-c*I)*W,e[5]=(n*z-r*C+s*I)*W,e[6]=(v*E-g*x-p*S)*W,e[7]=(h*x-u*E+f*S)*W,e[8]=(a*V-o*C+c*T)*W,e[9]=(i*C-n*V-s*T)*W,e[10]=(g*w-y*E+p*_)*W,e[11]=(d*E-h*w-f*_)*W,e[12]=(o*I-a*F-l*T)*W,e[13]=(n*F-i*I+r*T)*W,e[14]=(y*S-g*M-v*_)*W,e[15]=(h*M-d*S+u*_)*W,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,h=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,h*o+i,h*l-r*a,0,c*l-r*o,h*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,l=n._w,c=s+s,h=a+a,d=o+o,u=s*c,f=s*h,g=s*d,y=a*h,v=a*d,p=o*d,_=l*c,S=l*h,E=l*d,M=i.x,w=i.y,x=i.z;return r[0]=(1-(y+p))*M,r[1]=(f+E)*M,r[2]=(g-S)*M,r[3]=0,r[4]=(f-E)*w,r[5]=(1-(u+p))*w,r[6]=(v+_)*w,r[7]=0,r[8]=(g+S)*x,r[9]=(v-_)*x,r[10]=(1-(u+y))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=Ns.set(r[0],r[1],r[2]).length();const o=Ns.set(r[4],r[5],r[6]).length(),l=Ns.set(r[8],r[9],r[10]).length();s<0&&(a=-a),hi.copy(this);const c=1/a,h=1/o,d=1/l;return hi.elements[0]*=c,hi.elements[1]*=c,hi.elements[2]*=c,hi.elements[4]*=h,hi.elements[5]*=h,hi.elements[6]*=h,hi.elements[8]*=d,hi.elements[9]*=d,hi.elements[10]*=d,n.setFromRotationMatrix(hi),i.x=a,i.y=o,i.z=l,this}makePerspective(e,n,i,r,s,a,o=xi,l=!1){const c=this.elements,h=2*s/(n-e),d=2*s/(i-r),u=(n+e)/(n-e),f=(i+r)/(i-r);let g,y;if(l)g=s/(a-s),y=a*s/(a-s);else if(o===xi)g=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===Vo)g=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=d,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=xi,l=!1){const c=this.elements,h=2/(n-e),d=2/(i-r),u=-(n+e)/(n-e),f=-(i+r)/(i-r);let g,y;if(l)g=1/(a-s),y=a/(a-s);else if(o===xi)g=-2/(a-s),y=-(a+s)/(a-s);else if(o===Vo)g=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=u,c[1]=0,c[5]=d,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};pu.prototype.isMatrix4=!0;let dt=pu;const Ns=new N,hi=new dt,c1=new N(0,0,0),u1=new N(1,1,1),Tr=new N,wl=new N,Bn=new N,s0=new dt,a0=new Wi;class _r{constructor(e=0,n=0,i=0,r=_r.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],h=r[9],d=r[2],u=r[6],f=r[10];switch(n){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return s0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(s0,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return a0.setFromEuler(this),this.setFromQuaternion(a0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_r.DEFAULT_ORDER="XYZ";class rm{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let d1=0;const o0=new N,Ls=new Wi,Xi=new dt,Tl=new N,Xa=new N,h1=new N,f1=new Wi,l0=new N(1,0,0),c0=new N(0,1,0),u0=new N(0,0,1),d0={type:"added"},p1={type:"removed"},Ds={type:"childadded",child:null},Rd={type:"childremoved",child:null};class Dt extends es{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:d1++}),this.uuid=Rs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Dt.DEFAULT_UP.clone();const e=new N,n=new _r,i=new Wi,r=new N(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new dt},normalMatrix:{value:new ze}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=Dt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ls.setFromAxisAngle(e,n),this.quaternion.multiply(Ls),this}rotateOnWorldAxis(e,n){return Ls.setFromAxisAngle(e,n),this.quaternion.premultiply(Ls),this}rotateX(e){return this.rotateOnAxis(l0,e)}rotateY(e){return this.rotateOnAxis(c0,e)}rotateZ(e){return this.rotateOnAxis(u0,e)}translateOnAxis(e,n){return o0.copy(e).applyQuaternion(this.quaternion),this.position.add(o0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(l0,e)}translateY(e){return this.translateOnAxis(c0,e)}translateZ(e){return this.translateOnAxis(u0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Xi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Tl.copy(e):Tl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Xa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Xi.lookAt(Xa,Tl,this.up):Xi.lookAt(Tl,Xa,this.up),this.quaternion.setFromRotationMatrix(Xi),r&&(Xi.extractRotation(r.matrixWorld),Ls.setFromRotationMatrix(Xi),this.quaternion.premultiply(Ls.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(d0),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(p1),Rd.child=e,this.dispatchEvent(Rd),Rd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Xi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Xi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Xi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(d0),Ds.child=e,this.dispatchEvent(Ds),Ds.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,e,h1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xa,f1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(n){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Dt.DEFAULT_UP=new N(0,1,0);Dt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Dt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class on extends Dt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const m1={type:"move"};class Cd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new on,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new on,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new on,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const y of e.hand.values()){const v=n.getJointPose(y,i),p=this._getHandJoint(c,y);v!==null&&(p.matrix.fromArray(v.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=v.radius),p.visible=v!==null}const h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;c.inputState.pinching&&u>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&u<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(m1)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new on;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const xy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},br={h:0,s:0,l:0},bl={h:0,s:0,l:0};function Pd(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Fe{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=Ke.workingColorSpace){return this.r=e,this.g=n,this.b=i,Ke.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=Ke.workingColorSpace){if(e=e1(e,1),n=je(n,0,1),i=je(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Pd(a,s,e+1/3),this.g=Pd(a,s,e),this.b=Pd(a,s,e-1/3)}return Ke.colorSpaceToWorking(this,r),this}setStyle(e,n=Vt){function i(s){s!==void 0&&parseFloat(s)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Oe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Vt){const i=xy[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}copyLinearToSRGB(e){return this.r=xa(e.r),this.g=xa(e.g),this.b=xa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Vt){return Ke.workingToColorSpace(mn.copy(this),e),Math.round(je(mn.r*255,0,255))*65536+Math.round(je(mn.g*255,0,255))*256+Math.round(je(mn.b*255,0,255))}getHexString(e=Vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Ke.workingColorSpace){Ke.workingToColorSpace(mn.copy(this),n);const i=mn.r,r=mn.g,s=mn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const h=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=h,e}getRGB(e,n=Ke.workingColorSpace){return Ke.workingToColorSpace(mn.copy(this),n),e.r=mn.r,e.g=mn.g,e.b=mn.b,e}getStyle(e=Vt){Ke.workingToColorSpace(mn.copy(this),e);const n=mn.r,i=mn.g,r=mn.b;return e!==Vt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(br),this.setHSL(br.h+e,br.s+n,br.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(br),e.getHSL(bl);const i=Ed(br.h,bl.h,n),r=Ed(br.s,bl.s,n),s=Ed(br.l,bl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const mn=new Fe;Fe.NAMES=xy;class sm extends Dt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _r,this.environmentIntensity=1,this.environmentRotation=new _r,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const fi=new N,$i=new N,Nd=new N,Yi=new N,Is=new N,Us=new N,h0=new N,Ld=new N,Dd=new N,Id=new N,Ud=new Tt,Fd=new Tt,Od=new Tt;class Wn{constructor(e=new N,n=new N,i=new N){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),fi.subVectors(e,n),r.cross(fi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){fi.subVectors(r,n),$i.subVectors(i,n),Nd.subVectors(e,n);const a=fi.dot(fi),o=fi.dot($i),l=fi.dot(Nd),c=$i.dot($i),h=$i.dot(Nd),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(c*l-o*h)*u,g=(a*h-o*l)*u;return s.set(1-f-g,g,f)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Yi)===null?!1:Yi.x>=0&&Yi.y>=0&&Yi.x+Yi.y<=1}static getInterpolation(e,n,i,r,s,a,o,l){return this.getBarycoord(e,n,i,r,Yi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Yi.x),l.addScaledVector(a,Yi.y),l.addScaledVector(o,Yi.z),l)}static getInterpolatedAttribute(e,n,i,r,s,a){return Ud.setScalar(0),Fd.setScalar(0),Od.setScalar(0),Ud.fromBufferAttribute(e,n),Fd.fromBufferAttribute(e,i),Od.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ud,s.x),a.addScaledVector(Fd,s.y),a.addScaledVector(Od,s.z),a}static isFrontFacing(e,n,i,r){return fi.subVectors(i,n),$i.subVectors(e,n),fi.cross($i).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fi.subVectors(this.c,this.b),$i.subVectors(this.a,this.b),fi.cross($i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Wn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Wn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Wn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Wn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Wn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;Is.subVectors(r,i),Us.subVectors(s,i),Ld.subVectors(e,i);const l=Is.dot(Ld),c=Us.dot(Ld);if(l<=0&&c<=0)return n.copy(i);Dd.subVectors(e,r);const h=Is.dot(Dd),d=Us.dot(Dd);if(h>=0&&d<=h)return n.copy(r);const u=l*d-h*c;if(u<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),n.copy(i).addScaledVector(Is,a);Id.subVectors(e,s);const f=Is.dot(Id),g=Us.dot(Id);if(g>=0&&f<=g)return n.copy(s);const y=f*c-l*g;if(y<=0&&c>=0&&g<=0)return o=c/(c-g),n.copy(i).addScaledVector(Us,o);const v=h*g-f*d;if(v<=0&&d-h>=0&&f-g>=0)return h0.subVectors(s,r),o=(d-h)/(d-h+(f-g)),n.copy(r).addScaledVector(h0,o);const p=1/(v+y+u);return a=y*p,o=u*p,n.copy(i).addScaledVector(Is,a).addScaledVector(Us,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Zo{constructor(e=new N(1/0,1/0,1/0),n=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(pi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(pi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=pi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,pi):pi.fromBufferAttribute(s,a),pi.applyMatrix4(e.matrixWorld),this.expandByPoint(pi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Al.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Al.copy(i.boundingBox)),Al.applyMatrix4(e.matrixWorld),this.union(Al)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pi),pi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($a),Rl.subVectors(this.max,$a),Fs.subVectors(e.a,$a),Os.subVectors(e.b,$a),ks.subVectors(e.c,$a),Ar.subVectors(Os,Fs),Rr.subVectors(ks,Os),rs.subVectors(Fs,ks);let n=[0,-Ar.z,Ar.y,0,-Rr.z,Rr.y,0,-rs.z,rs.y,Ar.z,0,-Ar.x,Rr.z,0,-Rr.x,rs.z,0,-rs.x,-Ar.y,Ar.x,0,-Rr.y,Rr.x,0,-rs.y,rs.x,0];return!kd(n,Fs,Os,ks,Rl)||(n=[1,0,0,0,1,0,0,0,1],!kd(n,Fs,Os,ks,Rl))?!1:(Cl.crossVectors(Ar,Rr),n=[Cl.x,Cl.y,Cl.z],kd(n,Fs,Os,ks,Rl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(qi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),qi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),qi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),qi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),qi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),qi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),qi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),qi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(qi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const qi=[new N,new N,new N,new N,new N,new N,new N,new N],pi=new N,Al=new Zo,Fs=new N,Os=new N,ks=new N,Ar=new N,Rr=new N,rs=new N,$a=new N,Rl=new N,Cl=new N,ss=new N;function kd(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){ss.fromArray(t,s);const o=r.x*Math.abs(ss.x)+r.y*Math.abs(ss.y)+r.z*Math.abs(ss.z),l=e.dot(ss),c=n.dot(ss),h=i.dot(ss);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const Ut=new N,Pl=new Le;let g1=0;class An extends es{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:g1++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=py,this.updateRanges=[],this.gpuType=Oi,this.version=0,this._normalizationScale=e!==void 0?Lu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Pl.fromBufferAttribute(this,n),Pl.applyMatrix3(e),this.setXY(n,Pl.x,Pl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Ut.fromBufferAttribute(this,n),Ut.applyMatrix3(e),this.setXYZ(n,Ut.x,Ut.y,Ut.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Ut.fromBufferAttribute(this,n),Ut.applyMatrix4(e),this.setXYZ(n,Ut.x,Ut.y,Ut.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Ut.fromBufferAttribute(this,n),Ut.applyNormalMatrix(e),this.setXYZ(n,Ut.x,Ut.y,Ut.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Ut.fromBufferAttribute(this,n),Ut.transformDirection(e),this.setXYZ(n,Ut.x,Ut.y,Ut.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):gy(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):vy(e,this.array)}}class yy extends An{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Sy extends An{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class lt extends An{constructor(e,n,i){super(new Float32Array(e),n,i)}}const v1=new Zo,Ya=new N,Bd=new N;class Jo{constructor(e=new N,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):v1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ya.subVectors(e,this.center);const n=Ya.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Ya,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ya.copy(e.center).add(Bd)),this.expandByPoint(Ya.copy(e.center).sub(Bd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let _1=0;const ti=new dt,zd=new Dt,Bs=new N,zn=new Zo,qa=new Zo,Kt=new N;class ht extends es{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_1++}),this.uuid=Rs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Kw(e)?Sy:yy)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,n,i){return ti.makeTranslation(e,n,i),this.applyMatrix4(ti),this}scale(e,n,i){return ti.makeScale(e,n,i),this.applyMatrix4(ti),this}lookAt(e){return zd.lookAt(e),zd.updateMatrix(),this.applyMatrix4(zd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];zn.setFromBufferAttribute(s),this.morphTargetsRelative?(Kt.addVectors(this.boundingBox.min,zn.min),this.boundingBox.expandByPoint(Kt),Kt.addVectors(this.boundingBox.max,zn.max),this.boundingBox.expandByPoint(Kt)):(this.boundingBox.expandByPoint(zn.min),this.boundingBox.expandByPoint(zn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Jo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(zn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];qa.setFromBufferAttribute(o),this.morphTargetsRelative?(Kt.addVectors(zn.min,qa.min),zn.expandByPoint(Kt),Kt.addVectors(zn.max,qa.max),zn.expandByPoint(Kt)):(zn.expandByPoint(qa.min),zn.expandByPoint(qa.max))}zn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Kt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Kt));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Kt.fromBufferAttribute(o,c),l&&(Bs.fromBufferAttribute(e,c),Kt.add(Bs)),r=Math.max(r,i.distanceToSquared(Kt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new An(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new N,l[I]=new N;const h=new N,d=new N,u=new N,f=new Le,g=new Le,y=new Le,v=new N,p=new N;function _(I,C,F){c[I]=c[C]=c[F]=1,h.fromBufferAttribute(i,I),d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,F),f.fromBufferAttribute(s,I),g.fromBufferAttribute(s,C),y.fromBufferAttribute(s,F),d.sub(h),u.sub(h),g.sub(f),y.sub(f);const V=1/(g.x*y.y-y.x*g.y);isFinite(V)&&(v.copy(d).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(V),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(V),o[I].add(v),o[C].add(v),o[F].add(v),l[I].add(p),l[C].add(p),l[F].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,C=S.length;I<C;++I){const F=S[I],V=F.start,z=F.count;for(let P=V,W=V+z;P<W;P+=3)_(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const E=new N,M=new N,w=new N,x=new N;function T(I){w.fromBufferAttribute(r,I),x.copy(w);const C=o[I];E.copy(C),E.sub(w.multiplyScalar(w.dot(C))).normalize(),M.crossVectors(x,C);const V=M.dot(l[I])<0?-1:1;a.setXYZW(I,E.x,E.y,E.z,V)}for(let I=0,C=i.count;I<C;++I)c[I]&&T(I);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new An(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const r=new N,s=new N,a=new N,o=new N,l=new N,c=new N,h=new N,d=new N;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),y=e.getX(u+1),v=e.getX(u+2);r.fromBufferAttribute(n,g),s.fromBufferAttribute(n,y),a.fromBufferAttribute(n,v),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,v),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(v,c.x,c.y,c.z)}else for(let u=0,f=n.count;u<f;u+=3)r.fromBufferAttribute(n,u+0),s.fromBufferAttribute(n,u+1),a.fromBufferAttribute(n,u+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Kt.fromBufferAttribute(e,n),Kt.normalize(),e.setXYZ(n,Kt.x,Kt.y,Kt.z)}toNonIndexed(){function e(o,l){const c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h);let f=0,g=0;for(let y=0,v=l.length;y<v;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let p=0;p<h;p++)u[g++]=c[f++]}return new An(u,h,d)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new ht,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);n.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let h=0,d=c.length;h<d;h++){const u=c[h],f=e(u,i);l.push(f)}n.morphAttributes[o]=l}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];n.addGroup(c.start,c.count,c.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){const f=c[d];h.push(f.toJSON(e.data))}h.length>0&&(r[l]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const c in r){const h=r[c];this.setAttribute(c,h.clone(n))}const s=e.morphAttributes;for(const c in s){const h=[],d=s[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(n));this.morphAttributes[c]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,h=a.length;c<h;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class x1{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=py,this.updateRanges=[],this.version=0,this.uuid=Rs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=f0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[n]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=f0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function f0(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=Rs()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}const xn=new N;class ou{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Lu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)xn.fromBufferAttribute(this,n),xn.applyMatrix4(e),this.setXYZ(n,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)xn.fromBufferAttribute(this,n),xn.applyNormalMatrix(e),this.setXYZ(n,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)xn.fromBufferAttribute(this,n),xn.transformDirection(e),this.setXYZ(n,xn.x,xn.y,xn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){au("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new An(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new ou(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){au("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):gy(e,this.data.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):vy(e,this.data.array)}}const Hd=new N,y1=new N,S1=new ze;class er{constructor(e=new N(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Hd.subVectors(i,n).cross(y1.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Hd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||S1.getNormalMatrix(e),r=this.coplanarPoint(Hd).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let M1=0;class wi extends es{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:M1++}),this.uuid=Rs(),this.name="",this.type="Material",this.blending=yo,this.side=ws,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=qx,this.blendDst=Kx,this.blendEquation=qs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=zo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ww,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Md,this.stencilZFail=Md,this.stencilZPass=Md,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Oe(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Oe(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new er().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Le().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Wo extends wi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let zs;const Ka=new N,Hs=new N,Gs=new N,Vs=new Le,Za=new Le,My=new dt,Nl=new N,Ja=new N,Ll=new N,p0=new Le,Gd=new Le,m0=new Le;class lu extends Dt{constructor(e=new Wo){if(super(),this.isSprite=!0,this.type="Sprite",zs===void 0){zs=new ht;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new x1(n,5);zs.setIndex([0,1,2,0,2,3]),zs.setAttribute("position",new ou(i,3,0,!1)),zs.setAttribute("uv",new ou(i,2,3,!1))}this.geometry=zs,this.material=e,this.center=new Le(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,n){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hs.setFromMatrixScale(this.matrixWorld),My.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Gs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hs.multiplyScalar(-Gs.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;Dl(Nl.set(-.5,-.5,0),Gs,a,Hs,r,s),Dl(Ja.set(.5,-.5,0),Gs,a,Hs,r,s),Dl(Ll.set(.5,.5,0),Gs,a,Hs,r,s),p0.set(0,0),Gd.set(1,0),m0.set(1,1);let o=e.ray.intersectTriangle(Nl,Ja,Ll,!1,Ka);if(o===null&&(Dl(Ja.set(-.5,.5,0),Gs,a,Hs,r,s),Gd.set(0,1),o=e.ray.intersectTriangle(Nl,Ll,Ja,!1,Ka),o===null))return;const l=e.ray.origin.distanceTo(Ka);l<e.near||l>e.far||n.push({distance:l,point:Ka.clone(),uv:Wn.getInterpolation(Ka,Nl,Ja,Ll,p0,Gd,m0,new Le),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const n=super.toJSON(e);return n.object.center=this.center.toArray(),n}}function Dl(t,e,n,i,r,s){Vs.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(Za.x=s*Vs.x-r*Vs.y,Za.y=r*Vs.x+s*Vs.y):Za.copy(Vs),t.copy(e),t.x+=Za.x,t.y+=Za.y,t.applyMatrix4(My)}const Ki=new N,Vd=new N,Il=new N,Ul=new N;class Qo{constructor(e=new N,n=new N(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ki)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Ki.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Ki.copy(this.origin).addScaledVector(this.direction,n),Ki.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Vd.copy(e).add(n).multiplyScalar(.5),Il.copy(n).sub(e).normalize(),Ul.copy(this.origin).sub(Vd);const s=e.distanceTo(n)*.5,a=-this.direction.dot(Il),o=Ul.dot(this.direction),l=-Ul.dot(Il),c=Ul.lengthSq(),h=Math.abs(1-a*a);let d,u,f,g;if(h>0)if(d=a*l-o,u=a*o-l,g=s*h,d>=0)if(u>=-g)if(u<=g){const y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-g?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c):u<=g?(d=0,u=Math.min(Math.max(-s,-l),s),f=u*(u+2*l)+c):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+u*(u+2*l)+c);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Vd).addScaledVector(Il,u),f}intersectSphere(e,n){if(e.radius<0)return null;Ki.subVectors(e.center,this.origin);const i=Ki.dot(this.direction),r=Ki.dot(Ki)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,l;const c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(e.min.x-u.x)*c,r=(e.max.x-u.x)*c):(i=(e.max.x-u.x)*c,r=(e.min.x-u.x)*c),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,l=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,l=(e.min.z-u.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Ki)!==null}intersectTriangle(e,n,i,r,s){const a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=n.x-a.x,y=n.y-a.y,v=n.z-a.z,p=i.x-a.x,_=i.y-a.y,S=i.z-a.z,E=Math.abs(l),M=Math.abs(c),w=Math.abs(h);let x,T,I,C,F,V,z,P,W,K,L,k;if(E>=M&&E>=w?(I=l,V=d,W=g,k=p,l>=0?(x=c,T=h,C=u,F=f,z=y,P=v,K=_,L=S):(x=h,T=c,C=f,F=u,z=v,P=y,K=S,L=_)):M>=w?(I=c,V=u,W=y,k=_,c>=0?(x=h,T=l,C=f,F=d,z=v,P=g,K=S,L=p):(x=l,T=h,C=d,F=f,z=g,P=v,K=p,L=S)):(I=h,V=f,W=v,k=S,h>=0?(x=l,T=c,C=d,F=u,z=g,P=y,K=p,L=_):(x=c,T=l,C=u,F=d,z=y,P=g,K=_,L=p)),I===0)return null;const U=x/I,G=T/I,Y=1/I,ie=C-U*V,be=F-G*V,q=z-U*W,le=P-G*W,ge=K-U*k,we=L-G*k,_e=ge*le-we*q,ke=ie*we-be*ge,yt=q*be-le*ie;if(r){if(_e<0||ke<0||yt<0)return null}else if((_e<0||ke<0||yt<0)&&(_e>0||ke>0||yt>0))return null;const Ie=_e+ke+yt;if(Ie===0)return null;const rt=Y*(_e*V+ke*W+yt*k);return(Ie>0?rt<0:rt>0)?null:this.at(rt/Ie,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Du extends wi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.combine=qp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const g0=new dt,as=new Qo,Fl=new Jo,v0=new N,Ol=new N,kl=new N,Bl=new N,Wd=new N,zl=new N,_0=new N,Hl=new N;class Ct extends Dt{constructor(e=new ht,n=new Du){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){zl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const h=o[l],d=s[l];h!==0&&(Wd.fromBufferAttribute(d,e),a?zl.addScaledVector(Wd,h):zl.addScaledVector(Wd.sub(n),h))}n.add(zl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fl.copy(i.boundingSphere),Fl.applyMatrix4(s),as.copy(e.ray).recast(e.near),!(Fl.containsPoint(as.origin)===!1&&(as.intersectSphere(Fl,v0)===null||as.origin.distanceToSquared(v0)>(e.far-e.near)**2))&&(g0.copy(s).invert(),as.copy(e.ray).applyMatrix4(g0),!(i.boundingBox!==null&&as.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,as)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){const v=u[g],p=a[v.materialIndex],_=Math.max(v.start,f.start),S=Math.min(o.count,Math.min(v.start+v.count,f.start+f.count));for(let E=_,M=S;E<M;E+=3){const w=o.getX(E),x=o.getX(E+1),T=o.getX(E+2);r=Gl(this,p,e,i,c,h,d,w,x,T),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let v=g,p=y;v<p;v+=3){const _=o.getX(v),S=o.getX(v+1),E=o.getX(v+2);r=Gl(this,a,e,i,c,h,d,_,S,E),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){const v=u[g],p=a[v.materialIndex],_=Math.max(v.start,f.start),S=Math.min(l.count,Math.min(v.start+v.count,f.start+f.count));for(let E=_,M=S;E<M;E+=3){const w=E,x=E+1,T=E+2;r=Gl(this,p,e,i,c,h,d,w,x,T),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=v.materialIndex,n.push(r))}}else{const g=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let v=g,p=y;v<p;v+=3){const _=v,S=v+1,E=v+2;r=Gl(this,a,e,i,c,h,d,_,S,E),r&&(r.faceIndex=Math.floor(v/3),n.push(r))}}}}function E1(t,e,n,i,r,s,a,o){let l;if(e.side===bn?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===ws,o),l===null)return null;Hl.copy(o),Hl.applyMatrix4(t.matrixWorld);const c=n.ray.origin.distanceTo(Hl);return c<n.near||c>n.far?null:{distance:c,point:Hl.clone(),object:t}}function Gl(t,e,n,i,r,s,a,o,l,c){t.getVertexPosition(o,Ol),t.getVertexPosition(l,kl),t.getVertexPosition(c,Bl);const h=E1(t,e,n,i,Ol,kl,Bl,_0);if(h){const d=new N;Wn.getBarycoord(_0,Ol,kl,Bl,d),r&&(h.uv=Wn.getInterpolatedAttribute(r,o,l,c,d,new Le)),s&&(h.uv1=Wn.getInterpolatedAttribute(s,o,l,c,d,new Le)),a&&(h.normal=Wn.getInterpolatedAttribute(a,o,l,c,d,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:l,c,normal:new N,materialIndex:0};Wn.getNormal(Ol,kl,Bl,u.normal),h.face=u,h.barycoord=d}return h}class w1 extends Qt{constructor(e=null,n=1,i=1,r,s,a,o,l,c=an,h=an,d,u){super(null,a,o,l,c,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const os=new Jo,T1=new Le(.5,.5),Vl=new N;class jo{constructor(e=new er,n=new er,i=new er,r=new er,s=new er,a=new er){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=xi,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],c=s[3],h=s[4],d=s[5],u=s[6],f=s[7],g=s[8],y=s[9],v=s[10],p=s[11],_=s[12],S=s[13],E=s[14],M=s[15];if(r[0].setComponents(c-a,f-h,p-g,M-_).normalize(),r[1].setComponents(c+a,f+h,p+g,M+_).normalize(),r[2].setComponents(c+o,f+d,p+y,M+S).normalize(),r[3].setComponents(c-o,f-d,p-y,M-S).normalize(),i)r[4].setComponents(l,u,v,E).normalize(),r[5].setComponents(c-l,f-u,p-v,M-E).normalize();else if(r[4].setComponents(c-l,f-u,p-v,M-E).normalize(),n===xi)r[5].setComponents(c+l,f+u,p+v,M+E).normalize();else if(n===Vo)r[5].setComponents(l,u,v,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),os.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(e){os.center.set(0,0,0);const n=T1.distanceTo(e.center);return os.radius=.7071067811865476+n,os.applyMatrix4(e.matrixWorld),this.intersectsSphere(os)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Vl.x=r.normal.x>0?e.max.x:e.min.x,Vl.y=r.normal.y>0?e.max.y:e.min.y,Vl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Vl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const x0=new dt;class am{constructor(){this.coordinateSystem=xi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];x0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new jo),i[r].setFromProjectionMatrix(x0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new jo),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new am().copy(this)}}class $n extends wi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const cu=new N,uu=new N,y0=new dt,Qa=new Qo,Wl=new Jo,jd=new N,S0=new N;class xr extends Dt{constructor(e=new ht,n=new $n){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)cu.fromBufferAttribute(n,r-1),uu.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=cu.distanceTo(uu);e.setAttribute("lineDistance",new lt(i,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Wl.copy(i.boundingSphere),Wl.applyMatrix4(r),Wl.radius+=s,e.ray.intersectsSphere(Wl)===!1)return;y0.copy(r).invert(),Qa.copy(e.ray).applyMatrix4(y0);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=f,v=g-1;y<v;y+=c){const p=h.getX(y),_=h.getX(y+1),S=jl(this,e,Qa,l,p,_,y);S&&n.push(S)}if(this.isLineLoop){const y=h.getX(g-1),v=h.getX(f),p=jl(this,e,Qa,l,y,v,g-1);p&&n.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=f,v=g-1;y<v;y+=c){const p=jl(this,e,Qa,l,y,y+1,y);p&&n.push(p)}if(this.isLineLoop){const y=jl(this,e,Qa,l,g-1,f,g-1);y&&n.push(y)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function jl(t,e,n,i,r,s,a){const o=t.geometry.attributes.position;if(cu.fromBufferAttribute(o,r),uu.fromBufferAttribute(o,s),n.distanceSqToSegment(cu,uu,jd,S0)>i)return;jd.applyMatrix4(t.matrixWorld);const c=e.ray.origin.distanceTo(jd);if(!(c<e.near||c>e.far))return{distance:c,point:S0.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}const M0=new N,E0=new N;class du extends xr{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)M0.fromBufferAttribute(n,r),E0.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+M0.distanceTo(E0);e.setAttribute("lineDistance",new lt(i,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class or extends wi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const w0=new dt,Yf=new Qo,Xl=new Jo,$l=new N;class _s extends Dt{constructor(e=new ht,n=new or){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Xl.copy(i.boundingSphere),Xl.applyMatrix4(r),Xl.radius+=s,e.ray.intersectsSphere(Xl)===!1)return;w0.copy(r).invert(),Yf.copy(e.ray).applyMatrix4(w0);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const u=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let g=u,y=f;g<y;g++){const v=c.getX(g);$l.fromBufferAttribute(d,v),T0($l,v,l,r,e,n,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,y=f;g<y;g++)$l.fromBufferAttribute(d,g),T0($l,g,l,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function T0(t,e,n,i,r,s,a){const o=Yf.distanceSqToPoint(t);if(o<n){const l=new N;Yf.closestPointToPoint(t,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Ey extends Qt{constructor(e=[],n=Ra,i,r,s,a,o,l,c,h){super(e,n,i,r,s,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class el extends Qt{constructor(e,n,i,r,s,a,o,l,c){super(e,n,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Pa extends Qt{constructor(e,n,i=Gi,r,s,a,o=an,l=an,c,h=Kr,d=1){if(h!==Kr&&h!==kr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:n,depth:d};super(u,r,s,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new im(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class wy extends Pa{constructor(e,n=Gi,i=Ra,r,s,a=an,o=an,l,c=Kr){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,n,i,r,s,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Ty extends Qt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ht extends ht{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,i,n,e,a,s,0),g("z","y","x",1,-1,i,n,-e,a,s,1),g("x","z","y",1,1,e,i,n,r,a,2),g("x","z","y",1,-1,e,i,-n,r,a,3),g("x","y","z",1,-1,e,n,i,r,s,4),g("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new lt(c,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(d,2));function g(y,v,p,_,S,E,M,w,x,T,I){const C=E/x,F=M/T,V=E/2,z=M/2,P=w/2,W=x+1,K=T+1;let L=0,k=0;const U=new N;for(let G=0;G<K;G++){const Y=G*F-z;for(let ie=0;ie<W;ie++){const be=ie*C-V;U[y]=be*_,U[v]=Y*S,U[p]=P,c.push(U.x,U.y,U.z),U[y]=0,U[v]=0,U[p]=w>0?1:-1,h.push(U.x,U.y,U.z),d.push(ie/x),d.push(1-G/T),L+=1}}for(let G=0;G<T;G++)for(let Y=0;Y<x;Y++){const ie=u+Y+W*G,be=u+Y+W*(G+1),q=u+(Y+1)+W*(G+1),le=u+(Y+1)+W*G;l.push(ie,be,le),l.push(be,q,le),k+=6}o.addGroup(f,k,I),f+=k,u+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ht(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class om extends ht{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],a=[],o=[],l=[],c=new N,h=new Le;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let d=0,u=3;d<=n;d++,u+=3){const f=i+d/n*r;c.x=e*Math.cos(f),c.y=e*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,l.push(h.x,h.y)}for(let d=1;d<=n;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new om(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ms extends ht{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const h=[],d=[],u=[],f=[];let g=0;const y=[],v=i/2;let p=0;_(),a===!1&&(e>0&&S(!0),n>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(f,2));function _(){const E=new N,M=new N;let w=0;const x=(n-e)/i;for(let T=0;T<=s;T++){const I=[],C=T/s,F=C*(n-e)+e;for(let V=0;V<=r;V++){const z=V/r,P=z*l+o,W=Math.sin(P),K=Math.cos(P);M.x=F*W,M.y=-C*i+v,M.z=F*K,d.push(M.x,M.y,M.z),E.set(W,x,K).normalize(),u.push(E.x,E.y,E.z),f.push(z,1-C),I.push(g++)}y.push(I)}for(let T=0;T<r;T++)for(let I=0;I<s;I++){const C=y[I][T],F=y[I+1][T],V=y[I+1][T+1],z=y[I][T+1];(e>0||I!==0)&&(h.push(C,F,z),w+=3),(n>0||I!==s-1)&&(h.push(F,V,z),w+=3)}c.addGroup(p,w,0),p+=w}function S(E){const M=g,w=new Le,x=new N;let T=0;const I=E===!0?e:n,C=E===!0?1:-1;for(let V=1;V<=r;V++)d.push(0,v*C,0),u.push(0,C,0),f.push(.5,.5),g++;const F=g;for(let V=0;V<=r;V++){const P=V/r*l+o,W=Math.cos(P),K=Math.sin(P);x.x=I*K,x.y=v*C,x.z=I*W,d.push(x.x,x.y,x.z),u.push(0,C,0),w.x=W*.5+.5,w.y=K*.5*C+.5,f.push(w.x,w.y),g++}for(let V=0;V<r;V++){const z=M+V,P=F+V;E===!0?h.push(P,P+1,z):h.push(P+1,P,z),T+=3}c.addGroup(p,T,E===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ms(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class tl extends ms{constructor(e=1,n=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,n,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new tl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Yl=new N,ql=new N,Xd=new N,Kl=new Wn;class by extends ht{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){const r=Math.pow(10,4),s=Math.cos(So*n),a=e.getIndex(),o=e.getAttribute("position"),l=a?a.count:o.count,c=[0,0,0],h=["a","b","c"],d=new Array(3),u=new Map,f=[];for(let g=0;g<l;g+=3){a?(c[0]=a.getX(g),c[1]=a.getX(g+1),c[2]=a.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);const{a:y,b:v,c:p}=Kl;if(y.fromBufferAttribute(o,c[0]),v.fromBufferAttribute(o,c[1]),p.fromBufferAttribute(o,c[2]),Kl.getNormal(Xd),d[0]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,d[1]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,d[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let _=0;_<3;_++){const S=(_+1)%3,E=d[_],M=d[S],w=Kl[h[_]],x=Kl[h[S]],T=`${E}_${M}`,I=`${M}_${E}`,C=u.get(I);C?(Xd.dot(C.normal)<=s&&(f.push(w.x,w.y,w.z),f.push(x.x,x.y,x.z)),u.set(I,null)):u.has(T)||u.set(T,{index0:c[_],index1:c[S],normal:Xd.clone()})}}for(const g of u.values())if(g){const{index0:y,index1:v}=g;Yl.fromBufferAttribute(o,y),ql.fromBufferAttribute(o,v),f.push(Yl.x,Yl.y,Yl.z),f.push(ql.x,ql.y,ql.z)}this.setAttribute("position",new lt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Iu extends ht{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),l=Math.floor(r),c=o+1,h=l+1,d=e/o,u=n/l,f=[],g=[],y=[],v=[];for(let p=0;p<h;p++){const _=p*u-a;for(let S=0;S<c;S++){const E=S*d-s;g.push(E,-_,0),y.push(0,0,1),v.push(S/o),v.push(1-p/l)}}for(let p=0;p<l;p++)for(let _=0;_<o;_++){const S=_+c*p,E=_+c*(p+1),M=_+1+c*(p+1),w=_+1+c*p;f.push(S,E,w),f.push(E,M,w)}this.setIndex(f),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(y,3)),this.setAttribute("uv",new lt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Iu(e.width,e.height,e.widthSegments,e.heightSegments)}}class ca extends ht{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const h=[],d=new N,u=new N,f=[],g=[],y=[],v=[];for(let p=0;p<=i;p++){const _=[],S=p/i,E=a+S*o,M=e*Math.cos(E),w=Math.sqrt(e*e-M*M);let x=0;p===0&&a===0?x=.5/n:p===i&&l===Math.PI&&(x=-.5/n);for(let T=0;T<=n;T++){const I=T/n,C=r+I*s;d.x=-w*Math.cos(C),d.y=M,d.z=w*Math.sin(C),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),v.push(I+x,1-S),_.push(c++)}h.push(_)}for(let p=0;p<i;p++)for(let _=0;_<n;_++){const S=h[p][_+1],E=h[p][_],M=h[p+1][_],w=h[p+1][_+1];(p!==0||a>0)&&f.push(S,E,w),(p!==i-1||l<Math.PI)&&f.push(E,M,w)}this.setIndex(f),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(y,3)),this.setAttribute("uv",new lt(v,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ca(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Na(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(b0(r))r.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(b0(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function Sn(t){const e={};for(let n=0;n<t.length;n++){const i=Na(t[n]);for(const r in i)e[r]=i[r]}return e}function b0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function b1(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function Ay(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const A1={clone:Na,merge:Sn};var R1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,C1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class si extends wi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=R1,this.fragmentShader=C1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Na(e.uniforms),this.uniformsGroups=b1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Fe().setHex(r.value);break;case"v2":this.uniforms[i].value=new Le().fromArray(r.value);break;case"v3":this.uniforms[i].value=new N().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Tt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ze().fromArray(r.value);break;case"m4":this.uniforms[i].value=new dt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class P1 extends si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ry extends wi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nu,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class N1 extends wi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Fe(16777215),this.specular=new Fe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=nu,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _r,this.combine=qp,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class L1 extends wi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Gw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class D1 extends wi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Uu extends $n{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}const A0={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(R0(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!R0(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function R0(t){try{const e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class I1{constructor(e,n,i){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){const d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){const f=c[d],g=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const U1=new I1;class lm{constructor(e){this.manager=e!==void 0?e:U1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){const i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}lm.DEFAULT_MATERIAL_NAME="__DEFAULT";const Zi={};class F1 extends Error{constructor(e,n){super(e),this.response=n}}class O1 extends lm{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,n,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=A0.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{n&&n(s),this.manager.itemEnd(e)},0);return}if(Zi[e]!==void 0){Zi[e].push({onLoad:n,onProgress:i,onError:r});return}Zi[e]=[],Zi[e].push({onLoad:n,onProgress:i,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,l=this.responseType;fetch(a).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&Oe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Zi[e],d=c.body.getReader(),u=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0;let y=0;const v=new ReadableStream({start(p){_();function _(){d.read().then(({done:S,value:E})=>{if(S)p.close();else{y+=E.byteLength;const M=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:f});for(let w=0,x=h.length;w<x;w++){const T=h[w];T.onProgress&&T.onProgress(M)}p.enqueue(E),_()}},S=>{p.error(S)})}}});return new Response(v)}else throw new F1(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{A0.add(`file:${e}`,c);const h=Zi[e];delete Zi[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Zi[e];if(h===void 0)throw this.manager.itemError(e),c;delete Zi[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class cm extends Dt{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class k1 extends cm{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const $d=new dt,C0=new N,P0=new N;class B1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new jo,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;C0.setFromMatrixPosition(e.matrixWorld),n.position.copy(C0),P0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(P0),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){$d.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix($d,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,l=r?r.x/s.x:0,c=r?r.y/s.y:0;e.coordinateSystem===Vo||e.reversedDepth?n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),n.multiply($d)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Zl=new N,Jl=new Wi,Ci=new N;class Cy extends Dt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=xi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Zl,Jl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zl,Jl,Ci.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Zl,Jl,Ci),Ci.x===1&&Ci.y===1&&Ci.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Zl,Jl,Ci.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Cr=new N,N0=new Le,L0=new Le;class Gn extends Cy{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=$f*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(So*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return $f*2*Math.atan(Math.tan(So*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Cr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z),Cr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Cr.x,Cr.y).multiplyScalar(-e/Cr.z)}getViewSize(e,n){return this.getViewBounds(e,N0,L0),n.subVectors(L0,N0)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(So*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,n-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Py extends Cy{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,l=r-n;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class z1 extends B1{constructor(){super(new Py(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class D0 extends cm{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Dt.DEFAULT_UP),this.updateMatrix(),this.target=new Dt,this.shadow=new z1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}class H1 extends cm{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}const Ws=-90,js=1;class qf extends Dt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Gn(Ws,js,e,n);r.layers=this.layers,this.add(r);const s=new Gn(Ws,js,e,n);s.layers=this.layers,this.add(s);const a=new Gn(Ws,js,e,n);a.layers=this.layers,this.add(a);const o=new Gn(Ws,js,e,n);o.layers=this.layers,this.add(o);const l=new Gn(Ws,js,e,n);l.layers=this.layers,this.add(l);const c=new Gn(Ws,js,e,n);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,l]=n;for(const c of n)this.remove(c);if(e===xi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Vo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of n)this.add(c),c.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let v=!1;e.isWebGLRenderer===!0?v=e.state.buffers.depth.getReversed():v=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),e.setRenderTarget(i,4,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),v&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class G1 extends Gn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const I0=new dt;class Ny{constructor(e,n,i=0,r=1/0){this.ray=new Qo(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new rm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):Je("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return I0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(I0),this}intersectObject(e,n=!0,i=[]){return Kf(e,this,i,n),i.sort(U0),i}intersectObjects(e,n=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Kf(e[r],this,i,n);return i.sort(U0),i}}function U0(t,e){return t.distance-e.distance}function Kf(t,e,n,i){let r=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(r=!1),r===!0&&i===!0){const s=t.children;for(let a=0,o=s.length;a<o;a++)Kf(s[a],e,n,!0)}}class F0{constructor(e=1,n=0,i=0){this.radius=e,this.phi=n,this.theta=i}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(je(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const O0=new N;let Ql,Yd;class k0 extends Dt{constructor(e=new N(0,0,1),n=new N(0,0,0),i=1,r=16776960,s=i*.2,a=s*.2){super(),this.type="ArrowHelper",Ql===void 0&&(Ql=new ht,Ql.setAttribute("position",new lt([0,0,0,0,1,0],3)),Yd=new tl(.5,1,5,1),Yd.translate(0,-.5,0)),this.position.copy(n),this.line=new xr(Ql,new $n({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ct(Yd,new Du({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(i,s,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{O0.set(e.z,0,-e.x).normalize();const n=Math.acos(e.y);this.quaternion.setFromAxisAngle(O0,n)}}setLength(e,n=e*.2,i=n*.2){this.line.scale.set(1,Math.max(1e-4,e-n),1),this.line.updateMatrix(),this.cone.scale.set(i,n,i),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class V1 extends es{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function B0(t,e,n,i){const r=W1(i);switch(n){case ly:return t*e;case uy:return t*e/r.components*r.byteLength;case em:return t*e/r.components*r.byteLength;case Ts:return t*e*2/r.components*r.byteLength;case tm:return t*e*2/r.components*r.byteLength;case cy:return t*e*3/r.components*r.byteLength;case ki:return t*e*4/r.components*r.byteLength;case nm:return t*e*4/r.components*r.byteLength;case Mc:case Ec:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case wc:case Tc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case _f:case yf:return Math.max(t,16)*Math.max(e,8)/4;case vf:case xf:return Math.max(t,8)*Math.max(e,8)/2;case Sf:case Mf:case wf:case Tf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Ef:case eu:case bf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Af:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Rf:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Cf:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case Pf:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Nf:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case Lf:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Df:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case If:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Uf:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Ff:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Of:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case kf:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Bf:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case zf:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Hf:case Gf:case Vf:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Wf:case jf:return Math.ceil(t/4)*Math.ceil(e/4)*8;case tu:case Xf:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function W1(t){switch(t){case Vn:case ry:return{byteLength:1,components:1};case Go:case sy:case Vi:return{byteLength:2,components:1};case Jp:case Qp:return{byteLength:2,components:4};case Gi:case Zp:case Oi:return{byteLength:4,components:1};case ay:case oy:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yp}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ly(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function j1(t){const e=new WeakMap;function n(o,l){const c=o.array,h=o.usage,d=c.byteLength,u=t.createBuffer();t.bindBuffer(l,u),t.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=t.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)f=t.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=t.HALF_FLOAT:f=t.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=t.SHORT;else if(c instanceof Uint32Array)f=t.UNSIGNED_INT;else if(c instanceof Int32Array)f=t.INT;else if(c instanceof Int8Array)f=t.BYTE;else if(c instanceof Uint8Array)f=t.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const h=l.array,d=l.updateRanges;if(t.bindBuffer(c,o),d.length===0)t.bufferSubData(c,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,d[u]=y)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const y=d[f];t.bufferSubData(c,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(t.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,n(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}var X1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$1=`#ifdef USE_ALPHAHASH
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
#endif`,Y1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,q1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Z1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,J1=`#ifdef USE_AOMAP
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
#endif`,Q1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,eT=`#ifdef USE_BATCHING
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
#endif`,tT=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nT=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,iT=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,rT=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sT=`#ifdef USE_IRIDESCENCE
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
#endif`,aT=`#ifdef USE_BUMPMAP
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
#endif`,oT=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,uT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,hT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,pT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mT=`#define PI 3.141592653589793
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
} // validated`,gT=`vec3 transformedNormal = objectNormal;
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
#endif`,vT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_T=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,xT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,yT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ST="gl_FragColor = linearToOutputTexel( gl_FragColor );",MT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ET=`#ifdef USE_ENVMAP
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
#endif`,wT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,TT=`#ifdef USE_ENVMAP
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
#endif`,bT=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,AT=`#ifdef USE_ENVMAP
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
#endif`,RT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,CT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,PT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,NT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,LT=`#ifdef USE_GRADIENTMAP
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
}`,DT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,IT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,UT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,FT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,OT=`#ifdef USE_ENVMAP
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
#endif`,kT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,BT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,zT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,HT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,GT=`PhysicalMaterial material;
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
#endif`,VT=`uniform sampler2D dfgLUT;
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
}`,WT=`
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
#endif`,jT=`#if defined( RE_IndirectDiffuse )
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
#endif`,XT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$T=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,YT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,qT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,KT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ZT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,JT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,QT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,eb=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tb=`#if defined( USE_POINTS_UV )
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
#endif`,nb=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ib=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rb=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sb=`#if defined( USE_MORPHCOLORS )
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
#endif`,ab=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ob=`#ifdef USE_MORPHTARGETS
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
#endif`,lb=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ub=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,db=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,pb=`#ifdef USE_NORMALMAP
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
#endif`,mb=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,gb=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,vb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,_b=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,xb=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,yb=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Sb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Mb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Eb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,wb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Tb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,bb=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ab=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Cb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pb=`float getShadowMask() {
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
}`,Nb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Lb=`#ifdef USE_SKINNING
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
#endif`,Db=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ib=`#ifdef USE_SKINNING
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
#endif`,Ub=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Fb=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Ob=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,kb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Bb=`#ifdef USE_TRANSMISSION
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
#endif`,zb=`#ifdef USE_TRANSMISSION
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
#endif`,Hb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xb=`uniform sampler2D t2D;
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
}`,$b=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Yb=`uniform float backgroundBlurriness;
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
}`,qb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zb=`#include <common>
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
}`,Jb=`#if DEPTH_PACKING == 3200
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
}`,Qb=`#define DISTANCE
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
}`,eA=`#define DISTANCE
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
}`,tA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,iA=`uniform float scale;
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
}`,rA=`uniform vec3 diffuse;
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
}`,sA=`#include <common>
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
}`,aA=`uniform vec3 diffuse;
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
}`,oA=`#define LAMBERT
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
}`,lA=`#define LAMBERT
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
}`,cA=`#define MATCAP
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
}`,uA=`#define MATCAP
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
}`,dA=`#define NORMAL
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
}`,hA=`#define NORMAL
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
}`,fA=`#define PHONG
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
}`,pA=`#define PHONG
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
}`,mA=`#define STANDARD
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
}`,gA=`#define STANDARD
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
}`,vA=`#define TOON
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
}`,_A=`#define TOON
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
}`,xA=`uniform float size;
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
}`,yA=`uniform vec3 diffuse;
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
}`,SA=`#include <common>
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
}`,MA=`uniform vec3 color;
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
}`,EA=`uniform float rotation;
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
}`,wA=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:X1,alphahash_pars_fragment:$1,alphamap_fragment:Y1,alphamap_pars_fragment:q1,alphatest_fragment:K1,alphatest_pars_fragment:Z1,aomap_fragment:J1,aomap_pars_fragment:Q1,batching_pars_vertex:eT,batching_vertex:tT,begin_vertex:nT,beginnormal_vertex:iT,bsdfs:rT,iridescence_fragment:sT,bumpmap_pars_fragment:aT,clipping_planes_fragment:oT,clipping_planes_pars_fragment:lT,clipping_planes_pars_vertex:cT,clipping_planes_vertex:uT,color_fragment:dT,color_pars_fragment:hT,color_pars_vertex:fT,color_vertex:pT,common:mT,defaultnormal_vertex:gT,displacementmap_pars_vertex:vT,displacementmap_vertex:_T,emissivemap_fragment:xT,emissivemap_pars_fragment:yT,colorspace_fragment:ST,colorspace_pars_fragment:MT,envmap_fragment:ET,envmap_common_pars_fragment:wT,envmap_pars_fragment:TT,envmap_pars_vertex:bT,envmap_physical_pars_fragment:OT,envmap_vertex:AT,fog_vertex:RT,fog_pars_vertex:CT,fog_fragment:PT,fog_pars_fragment:NT,gradientmap_pars_fragment:LT,lightmap_pars_fragment:DT,lights_lambert_fragment:IT,lights_lambert_pars_fragment:UT,lights_pars_begin:FT,lights_toon_fragment:kT,lights_toon_pars_fragment:BT,lights_phong_fragment:zT,lights_phong_pars_fragment:HT,lights_physical_fragment:GT,lights_physical_pars_fragment:VT,lights_fragment_begin:WT,lights_fragment_maps:jT,lights_fragment_end:XT,lightprobes_pars_fragment:$T,logdepthbuf_fragment:YT,logdepthbuf_pars_fragment:qT,logdepthbuf_pars_vertex:KT,logdepthbuf_vertex:ZT,map_fragment:JT,map_pars_fragment:QT,map_particle_fragment:eb,map_particle_pars_fragment:tb,metalnessmap_fragment:nb,metalnessmap_pars_fragment:ib,morphinstance_vertex:rb,morphcolor_vertex:sb,morphnormal_vertex:ab,morphtarget_pars_vertex:ob,morphtarget_vertex:lb,normal_fragment_begin:cb,normal_fragment_maps:ub,normal_pars_fragment:db,normal_pars_vertex:hb,normal_vertex:fb,normalmap_pars_fragment:pb,clearcoat_normal_fragment_begin:mb,clearcoat_normal_fragment_maps:gb,clearcoat_pars_fragment:vb,iridescence_pars_fragment:_b,opaque_fragment:xb,packing:yb,premultiplied_alpha_fragment:Sb,project_vertex:Mb,dithering_fragment:Eb,dithering_pars_fragment:wb,roughnessmap_fragment:Tb,roughnessmap_pars_fragment:bb,shadowmap_pars_fragment:Ab,shadowmap_pars_vertex:Rb,shadowmap_vertex:Cb,shadowmask_pars_fragment:Pb,skinbase_vertex:Nb,skinning_pars_vertex:Lb,skinning_vertex:Db,skinnormal_vertex:Ib,specularmap_fragment:Ub,specularmap_pars_fragment:Fb,tonemapping_fragment:Ob,tonemapping_pars_fragment:kb,transmission_fragment:Bb,transmission_pars_fragment:zb,uv_pars_fragment:Hb,uv_pars_vertex:Gb,uv_vertex:Vb,worldpos_vertex:Wb,background_vert:jb,background_frag:Xb,backgroundCube_vert:$b,backgroundCube_frag:Yb,cube_vert:qb,cube_frag:Kb,depth_vert:Zb,depth_frag:Jb,distance_vert:Qb,distance_frag:eA,equirect_vert:tA,equirect_frag:nA,linedashed_vert:iA,linedashed_frag:rA,meshbasic_vert:sA,meshbasic_frag:aA,meshlambert_vert:oA,meshlambert_frag:lA,meshmatcap_vert:cA,meshmatcap_frag:uA,meshnormal_vert:dA,meshnormal_frag:hA,meshphong_vert:fA,meshphong_frag:pA,meshphysical_vert:mA,meshphysical_frag:gA,meshtoon_vert:vA,meshtoon_frag:_A,points_vert:xA,points_frag:yA,shadow_vert:SA,shadow_frag:MA,sprite_vert:EA,sprite_frag:wA},ye={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Ui={basic:{uniforms:Sn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:Sn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:Sn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:Sn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:Sn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Fe(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:Sn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:Sn([ye.points,ye.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:Sn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:Sn([ye.common,ye.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:Sn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:Sn([ye.sprite,ye.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:Sn([ye.common,ye.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:Sn([ye.lights,ye.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Ui.physical={uniforms:Sn([Ui.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const ec={r:0,b:0,g:0},TA=new dt,Dy=new ze;Dy.set(-1,0,0,0,1,0,0,0,1);function bA(t,e,n,i,r,s){const a=new Fe(0);let o=r===!0?0:1,l,c,h=null,d=0,u=null;function f(_){let S=_.isScene===!0?_.background:null;if(S&&S.isTexture){const E=_.backgroundBlurriness>0;S=e.get(S,E)}return S}function g(_){let S=!1;const E=f(_);E===null?v(a,o):E&&E.isColor&&(v(E,1),S=!0);const M=t.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function y(_,S){const E=f(S);E&&E.isCubeTexture?(c===void 0&&(c=new Ct(new Ht(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:Na(Ui.backgroundCube.uniforms),vertexShader:Ui.backgroundCube.vertexShader,fragmentShader:Ui.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=E,c.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(TA.makeRotationFromEuler(S.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Dy),c.material.toneMapped=Ke.getTransfer(E.colorSpace)!==at,(h!==E||d!==E.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,h=E,d=E.version,u=t.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null)):E&&E.isTexture&&(l===void 0&&(l=new Ct(new Iu(2,2),new si({name:"BackgroundMaterial",uniforms:Na(Ui.background.uniforms),vertexShader:Ui.background.vertexShader,fragmentShader:Ui.background.fragmentShader,side:ws,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=E,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ke.getTransfer(E.colorSpace)!==at,E.matrixAutoUpdate===!0&&E.updateMatrix(),l.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||d!==E.version||u!==t.toneMapping)&&(l.material.needsUpdate=!0,h=E,d=E.version,u=t.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function v(_,S){_.getRGB(ec,Ay(t)),n.buffers.color.setClear(ec.r,ec.g,ec.b,S,s)}function p(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,S=1){a.set(_),o=S,v(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,v(a,o)},render:g,addToRenderList:y,dispose:p}}function AA(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=u(null);let s=r,a=!1;function o(F,V,z,P,W){let K=!1;const L=d(F,P,z,V);s!==L&&(s=L,c(s.object)),K=f(F,P,z,W),K&&g(F,P,z,W),W!==null&&e.update(W,t.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,E(F,V,z,P),W!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function l(){return t.createVertexArray()}function c(F){return t.bindVertexArray(F)}function h(F){return t.deleteVertexArray(F)}function d(F,V,z,P){const W=P.wireframe===!0;let K=i[V.id];K===void 0&&(K={},i[V.id]=K);const L=F.isInstancedMesh===!0?F.id:0;let k=K[L];k===void 0&&(k={},K[L]=k);let U=k[z.id];U===void 0&&(U={},k[z.id]=U);let G=U[W];return G===void 0&&(G=u(l()),U[W]=G),G}function u(F){const V=[],z=[],P=[];for(let W=0;W<n;W++)V[W]=0,z[W]=0,P[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:z,attributeDivisors:P,object:F,attributes:{},index:null}}function f(F,V,z,P){const W=s.attributes,K=V.attributes;let L=0;const k=z.getAttributes();for(const U in k)if(k[U].location>=0){const Y=W[U];let ie=K[U];if(ie===void 0&&(U==="instanceMatrix"&&F.instanceMatrix&&(ie=F.instanceMatrix),U==="instanceColor"&&F.instanceColor&&(ie=F.instanceColor)),Y===void 0||Y.attribute!==ie||ie&&Y.data!==ie.data)return!0;L++}return s.attributesNum!==L||s.index!==P}function g(F,V,z,P){const W={},K=V.attributes;let L=0;const k=z.getAttributes();for(const U in k)if(k[U].location>=0){let Y=K[U];Y===void 0&&(U==="instanceMatrix"&&F.instanceMatrix&&(Y=F.instanceMatrix),U==="instanceColor"&&F.instanceColor&&(Y=F.instanceColor));const ie={};ie.attribute=Y,Y&&Y.data&&(ie.data=Y.data),W[U]=ie,L++}s.attributes=W,s.attributesNum=L,s.index=P}function y(){const F=s.newAttributes;for(let V=0,z=F.length;V<z;V++)F[V]=0}function v(F){p(F,0)}function p(F,V){const z=s.newAttributes,P=s.enabledAttributes,W=s.attributeDivisors;z[F]=1,P[F]===0&&(t.enableVertexAttribArray(F),P[F]=1),W[F]!==V&&(t.vertexAttribDivisor(F,V),W[F]=V)}function _(){const F=s.newAttributes,V=s.enabledAttributes;for(let z=0,P=V.length;z<P;z++)V[z]!==F[z]&&(t.disableVertexAttribArray(z),V[z]=0)}function S(F,V,z,P,W,K,L){L===!0?t.vertexAttribIPointer(F,V,z,W,K):t.vertexAttribPointer(F,V,z,P,W,K)}function E(F,V,z,P){y();const W=P.attributes,K=z.getAttributes(),L=V.defaultAttributeValues;for(const k in K){const U=K[k];if(U.location>=0){let G=W[k];if(G===void 0&&(k==="instanceMatrix"&&F.instanceMatrix&&(G=F.instanceMatrix),k==="instanceColor"&&F.instanceColor&&(G=F.instanceColor)),G!==void 0){const Y=G.normalized,ie=G.itemSize,be=e.get(G);if(be===void 0)continue;const q=be.buffer,le=be.type,ge=be.bytesPerElement,we=le===t.INT||le===t.UNSIGNED_INT||G.gpuType===Zp;if(G.isInterleavedBufferAttribute){const _e=G.data,ke=_e.isInterleavedBuffer===!0?_e.stride:_e.itemSize,yt=G.offset;if(_e.isInstancedInterleavedBuffer||_e.isInstancedBufferAttribute){for(let Ie=0;Ie<U.locationSize;Ie++)p(U.location+Ie,_e.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=_e.meshPerAttribute*_e.count)}else for(let Ie=0;Ie<U.locationSize;Ie++)v(U.location+Ie);t.bindBuffer(t.ARRAY_BUFFER,q);for(let Ie=0;Ie<U.locationSize;Ie++)S(U.location+Ie,ie/U.locationSize,le,Y,ke*ge,(yt+ie/U.locationSize*Ie)*ge,we)}else{if(G.isInstancedBufferAttribute){for(let _e=0;_e<U.locationSize;_e++)p(U.location+_e,G.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let _e=0;_e<U.locationSize;_e++)v(U.location+_e);t.bindBuffer(t.ARRAY_BUFFER,q);for(let _e=0;_e<U.locationSize;_e++)S(U.location+_e,ie/U.locationSize,le,Y,ie*ge,ie/U.locationSize*_e*ge,we)}}else if(L!==void 0){const Y=L[k];if(Y!==void 0)switch(Y.length){case 2:t.vertexAttrib2fv(U.location,Y);break;case 3:t.vertexAttrib3fv(U.location,Y);break;case 4:t.vertexAttrib4fv(U.location,Y);break;default:t.vertexAttrib1fv(U.location,Y)}}}}_()}function M(){I();for(const F in i){const V=i[F];for(const z in V){const P=V[z];for(const W in P){const K=P[W];for(const L in K)h(K[L].object),delete K[L];delete P[W]}}delete i[F]}}function w(F){if(i[F.id]===void 0)return;const V=i[F.id];for(const z in V){const P=V[z];for(const W in P){const K=P[W];for(const L in K)h(K[L].object),delete K[L];delete P[W]}}delete i[F.id]}function x(F){for(const V in i){const z=i[V];for(const P in z){const W=z[P];if(W[F.id]===void 0)continue;const K=W[F.id];for(const L in K)h(K[L].object),delete K[L];delete W[F.id]}}}function T(F){for(const V in i){const z=i[V],P=F.isInstancedMesh===!0?F.id:0,W=z[P];if(W!==void 0){for(const K in W){const L=W[K];for(const k in L)h(L[k].object),delete L[k];delete W[K]}delete z[P],Object.keys(z).length===0&&delete i[V]}}}function I(){C(),a=!0,s!==r&&(s=r,c(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:v,disableUnusedAttributes:_}}function RA(t,e,n){let i;function r(l){i=l}function s(l,c){t.drawArrays(i,l,c),n.update(c,i,1)}function a(l,c,h){h!==0&&(t.drawArraysInstanced(i,l,c,h),n.update(c,i,h))}function o(l,c,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let u=0;for(let f=0;f<h;f++)u+=c[f];n.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function CA(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==ki&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const T=x===Vi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Vn&&x!==Oi&&!T&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=n.precision!==void 0?n.precision:"highp";const h=l(c);h!==c&&(Oe("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&d===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),v=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),_=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),E=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),M=t.getParameter(t.MAX_SAMPLES),w=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:v,maxAttributes:p,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:E,maxSamples:M,samples:w}}function PA(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new er,o=new ze,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||r;return r=u,i=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,y=d.clipIntersection,v=d.clipShadows,p=t.get(d);if(!r||g===null||g.length===0||s&&!v)s?h(null):c();else{const _=s?0:i,S=_*4;let E=p.clippingState||null;l.value=E,E=h(g,u,S,f);for(let M=0;M!==S;++M)E[M]=n[M];p.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==n&&(l.value=n,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,g){const y=d!==null?d.length:0;let v=null;if(y!==0){if(v=l.value,g!==!0||v===null){const p=f+y*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(v===null||v.length<p)&&(v=new Float32Array(p));for(let S=0,E=f;S!==y;++S,E+=4)a.copy(d[S]).applyMatrix4(_,o),a.normal.toArray(v,E),v[E+3]=a.constant}l.value=v,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,v}}class um extends Hi{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ey(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ht(5,5,5),s=new si({name:"CubemapFromEquirect",uniforms:Na(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:_a});s.uniforms.tEquirect.value=n;const a=new Ct(r,s),o=n.minFilter;return n.minFilter===Or&&(n.minFilter=Un),new qf(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}const z0=256,NA=3,LA=20,Iy=256,Uy=16,DA=3,IA=new N,UA=new Fe;class hu{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new qf(1,10,null),this._boxMesh=new Ct(new Ht(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:o=IA}=s,l=this._renderer;this._setSize(a);const c=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);const d=l.autoClear,u=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,y=e.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(e.background=l.getClearColor(UA));const v=new qf(i,r,h);return v.position.copy(o),v.update(l,e),l.autoClear=d,l.autoClearColor=u,l.autoClearDepth=f,l.autoClearStencil=g,e.background=y,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,n)),this._applyPMREM(c),c}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=V0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=G0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(z0,t1(e))}_fromTexture(e,n){e.mapping===Ra||e.mapping===Ho?this._setSize(e.image.length===0?z0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=H0(e,!1,!1),i=Math.log2(e)-NA;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=H0(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===Ra||e.mapping===Ho?(this._cubemapMaterial===null&&(this._cubemapMaterial=V0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=G0()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=FA(),this._integrationMaterial=OA());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/Uy);for(let a=0;a<=i;a++){const o=hu.lodToRoughness(a,i);if(a>i-DA)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const l=o>0?Math.log2(n)+.5*Math.log2(6/(Iy*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=l,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=kA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function H0(t,e,n){return new um(t,{minFilter:Or,generateMipmaps:e,type:Vi,colorSpace:iu,depthBuffer:n})}function nl(t,e,n){return new si({name:t,uniforms:e,vertexShader:We.cube_vert,fragmentShader:n,side:bn,blending:_a,depthTest:!1,depthWrite:!1})}function FA(){return nl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Iy}u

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
	`)}function OA(){return nl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Uy}},`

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
	`)}function kA(){return nl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${LA}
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
	`)}function G0(){return nl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function V0(){return nl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function BA(t){let e=new WeakMap,n=new WeakMap,i=null;function r(u,f=!1){return u==null?null:f?a(u):s(u)}function s(u){if(u&&u.isTexture){const f=u.mapping;if(f===xd||f===yd)if(e.has(u)){const g=e.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const y=new um(g.height);return y.fromEquirectangularTexture(t,u),e.set(u,y),u.addEventListener("dispose",c),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,g=f===xd||f===yd,y=f===Ra||f===Ho;if(g||y){let v=n.get(u);const p=v!==void 0?v.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new hu(t)),v=g?i.fromEquirectangular(u,v):i.fromCubemap(u,v),v.texture.pmremVersion=u.pmremVersion,n.set(u,v),v.texture;if(v!==void 0)return v.texture;{const _=u.image;return g&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new hu(t)),v=g?i.fromEquirectangular(u):i.fromCubemap(u),v.texture.pmremVersion=u.pmremVersion,n.set(u,v),u.addEventListener("dispose",h),v.texture):null}}}return u}function o(u,f){return f===xd?u.mapping=Ra:f===yd&&(u.mapping=Ho),u}function l(u){let f=0;const g=6;for(let y=0;y<g;y++)u[y]!==void 0&&f++;return f===g}function c(u){const f=u.target;f.removeEventListener("dispose",c);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const g=n.get(f);g!==void 0&&(n.delete(f),g.dispose())}function d(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function zA(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&bc("WebGLRenderer: "+i+" extension not supported."),r}}}function HA(t,e,n,i){const r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){l(g.target)}function l(g){g.index!==null&&e.remove(g.index);for(const v in g.attributes)e.remove(g.attributes[v]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);const y=s.get(g);y&&(e.remove(y),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,n.memory.geometries--}function c(g,y){return r[y.id]!==void 0||(y.addEventListener("dispose",o),r[y.id]=new WeakRef(y),a.register(y,y.id,y),n.memory.geometries++),y}function h(g){const y=g.attributes;for(const v in y)e.update(y[v],t.ARRAY_BUFFER)}function d(g){const y=g.index,v=g.attributes.position;let p=0;if(v===void 0)return;const _=y!==null?y.array.length:v.array.length/3-1,S=v.count>=65535?Sy:yy,E=new S(Math.ceil(_/3)*6,1),M=E.array;if(y!==null){const x=y.array;p=y.version;for(let T=0,I=0;T<_;T+=3){const C=x[T+0],F=x[T+1],V=x[T+2];M[I++]=C,M[I++]=F,M[I++]=F,M[I++]=V,M[I++]=V,M[I++]=C}}else{p=v.version;for(let x=0,T=0;x<_;x+=3){const I=x+0,C=x+1,F=x+2;M[T++]=I,M[T++]=C,M[T++]=C,M[T++]=F,M[T++]=F,M[T++]=I}}E.version=p;const w=s.get(g);w&&e.remove(w),s.set(g,E)}function u(g){const y=s.get(g);if(y){const v=g.index;v!==null&&y.version<v.version&&d(g)}else d(g);return s.get(g)}function f(){for(const g in r){const y=r[g].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:u,dispose:f}}function GA(t,e,n){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function l(d,u){t.drawElements(i,u,s,d*a),n.update(u,i,1)}function c(d,u,f){f!==0&&(t.drawElementsInstanced(i,u,s,d*a,f),n.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,f);let y=0;for(let v=0;v<f;v++)y+=u[v];n.update(y,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function VA(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function WA(t,e,n){const i=new WeakMap,r=new Tt;function s(a,o,l){const c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let C=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",C)};var f=C;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let E=0;g===!0&&(E=1),y===!0&&(E=2),v===!0&&(E=3);let M=o.attributes.position.count*E,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const x=new Float32Array(M*w*4*d),T=new _y(x,M,w,d);T.type=Oi,T.needsUpdate=!0;const I=E*4;for(let F=0;F<d;F++){const V=p[F],z=_[F],P=S[F],W=M*w*4*F;for(let K=0;K<V.count;K++){const L=K*I;g===!0&&(r.fromBufferAttribute(V,K),x[W+L+0]=r.x,x[W+L+1]=r.y,x[W+L+2]=r.z,x[W+L+3]=0),y===!0&&(r.fromBufferAttribute(z,K),x[W+L+4]=r.x,x[W+L+5]=r.y,x[W+L+6]=r.z,x[W+L+7]=0),v===!0&&(r.fromBufferAttribute(P,K),x[W+L+8]=r.x,x[W+L+9]=r.y,x[W+L+10]=r.z,x[W+L+11]=P.itemSize===4?r.w:1)}}u={count:d,texture:T,size:new Le(M,w)},i.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let g=0;for(let v=0;v<c.length;v++)g+=c[v];const y=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(t,"morphTargetBaseInfluence",y),l.getUniforms().setValue(t,"morphTargetInfluences",c)}l.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),l.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:s}}function jA(t,e,n,i,r){let s=new WeakMap;function a(c){const h=r.render.frame,d=c.geometry,u=e.get(c,d);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),s.get(c)!==h&&(n.update(c.instanceMatrix,t.ARRAY_BUFFER),c.instanceColor!==null&&n.update(c.instanceColor,t.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){const f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function l(c){const h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:a,dispose:o}}const XA={[Zx]:"LINEAR_TONE_MAPPING",[Jx]:"REINHARD_TONE_MAPPING",[Qx]:"CINEON_TONE_MAPPING",[Kp]:"ACES_FILMIC_TONE_MAPPING",[ty]:"AGX_TONE_MAPPING",[ny]:"NEUTRAL_TONE_MAPPING",[ey]:"CUSTOM_TONE_MAPPING"};function $A(t,e,n,i,r,s){const a=new Hi(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null,c=null;const h=new ht;h.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new lt([0,2,0,0,2,0],2));const d=new P1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ct(h,d),f=new Py(-1,1,1,-1,0,1);let g=null,y=null,v=!1,p,_=null,S=[],E=!1;this.setSize=function(M,w){a.setSize(M,w),o!==null&&o.setSize(M,w),l!==null&&l.setSize(M,w);for(let x=0;x<S.length;x++){const T=S[x];T.setSize&&T.setSize(M,w)}},this.setEffects=function(M){S=M,E=S.length>0&&S[0].isRenderPass===!0;const w=a.width,x=a.height;S.length>0&&o===null&&(o=new Hi(w,x,{type:Vi,depthBuffer:!1,stencilBuffer:!1}),l=new Hi(w,x,{type:Vi,depthBuffer:!1,stencilBuffer:!1}));const T=r===!0&&S.some(I=>I.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&c===null&&(c=new Pa(w,x),s===!0&&(c.format=kr,c.type=Ca)),a.dispose(),a.depthTexture=T?c:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let I=0;I<S.length;I++){const C=S[I];C.setSize&&C.setSize(w,x),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(c)}},this.begin=function(M,w){if(v||M.toneMapping===dr&&S.length===0)return!1;if(_=w,w!==null){const x=w.width,T=w.height;(a.width!==x||a.height!==T)&&this.setSize(x,T)}return E===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=dr,!0},this.hasRenderPass=function(){return E},this.end=function(M,w){M.toneMapping=p,v=!0;let x=a,T=o;for(let I=0;I<S.length;I++){const C=S[I];C.enabled!==!1&&(C.render(M,T,x,w),C.needsSwap!==!1&&(x=T,T=T===o?l:o))}if(g!==M.outputColorSpace||y!==M.toneMapping){g=M.outputColorSpace,y=M.toneMapping,d.defines={},Ke.getTransfer(g)===at&&(d.defines.SRGB_TRANSFER="");const I=XA[y];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,M.setRenderTarget(_),M.render(u,f),_=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),d.dispose()}}const Fy=new Qt,Oy=new Pa(1,1),ky=new wy(1),By=new _y,zy=new l1,Hy=new Ey,W0=[],j0=[],X0=new Float32Array(16),$0=new Float32Array(9),Y0=new Float32Array(4);function Fa(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=W0[r];if(s===void 0&&(s=new Float32Array(r),W0[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function jt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Xt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Fu(t,e){let n=j0[e];n===void 0&&(n=new Int32Array(e),j0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function YA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function qA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(jt(n,e))return;t.uniform2fv(this.addr,e),Xt(n,e)}}function KA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(jt(n,e))return;t.uniform3fv(this.addr,e),Xt(n,e)}}function ZA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(jt(n,e))return;t.uniform4fv(this.addr,e),Xt(n,e)}}function JA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(jt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Xt(n,e)}else{if(jt(n,i))return;Y0.set(i),t.uniformMatrix2fv(this.addr,!1,Y0),Xt(n,i)}}function QA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(jt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Xt(n,e)}else{if(jt(n,i))return;$0.set(i),t.uniformMatrix3fv(this.addr,!1,$0),Xt(n,i)}}function eR(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(jt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Xt(n,e)}else{if(jt(n,i))return;X0.set(i),t.uniformMatrix4fv(this.addr,!1,X0),Xt(n,i)}}function tR(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function nR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(jt(n,e))return;t.uniform2iv(this.addr,e),Xt(n,e)}}function iR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(jt(n,e))return;t.uniform3iv(this.addr,e),Xt(n,e)}}function rR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(jt(n,e))return;t.uniform4iv(this.addr,e),Xt(n,e)}}function sR(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function aR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(jt(n,e))return;t.uniform2uiv(this.addr,e),Xt(n,e)}}function oR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(jt(n,e))return;t.uniform3uiv(this.addr,e),Xt(n,e)}}function lR(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(jt(n,e))return;t.uniform4uiv(this.addr,e),Xt(n,e)}}function Ou(t){return t.version===0&&(t.compareFunction=fy,t.needsUpdate=!0),t}function cR(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Ou(Oy):s=Fy,n.setTexture2D(e||s,r)}function uR(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||zy,r)}function dR(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Ou(ky):s=Hy,n.setTextureCube(e||s,r)}function hR(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||By,r)}function fR(t){switch(t){case 5126:return YA;case 35664:return qA;case 35665:return KA;case 35666:return ZA;case 35674:return JA;case 35675:return QA;case 35676:return eR;case 5124:case 35670:return tR;case 35667:case 35671:return nR;case 35668:case 35672:return iR;case 35669:case 35673:return rR;case 5125:return sR;case 36294:return aR;case 36295:return oR;case 36296:return lR;case 35678:case 36198:case 36298:case 36306:case 35682:return cR;case 35679:case 36299:case 36307:return uR;case 35680:case 36300:case 36308:case 36293:return dR;case 36289:case 36303:case 36311:case 36292:return hR}}function pR(t,e){t.uniform1fv(this.addr,e)}function mR(t,e){const n=Fa(e,this.size,2);t.uniform2fv(this.addr,n)}function gR(t,e){const n=Fa(e,this.size,3);t.uniform3fv(this.addr,n)}function vR(t,e){const n=Fa(e,this.size,4);t.uniform4fv(this.addr,n)}function _R(t,e){const n=Fa(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function xR(t,e){const n=Fa(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function yR(t,e){const n=Fa(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function SR(t,e){t.uniform1iv(this.addr,e)}function MR(t,e){t.uniform2iv(this.addr,e)}function ER(t,e){t.uniform3iv(this.addr,e)}function wR(t,e){t.uniform4iv(this.addr,e)}function TR(t,e){t.uniform1uiv(this.addr,e)}function bR(t,e){t.uniform2uiv(this.addr,e)}function AR(t,e){t.uniform3uiv(this.addr,e)}function RR(t,e){t.uniform4uiv(this.addr,e)}function CR(t,e,n){const i=this.cache,r=e.length,s=Fu(n,r);jt(i,s)||(t.uniform1iv(this.addr,s),Xt(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=Ou(Oy):a=Fy;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function PR(t,e,n){const i=this.cache,r=e.length,s=Fu(n,r);jt(i,s)||(t.uniform1iv(this.addr,s),Xt(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||zy,s[a])}function NR(t,e,n){const i=this.cache,r=e.length,s=Fu(n,r);jt(i,s)||(t.uniform1iv(this.addr,s),Xt(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=Ou(ky):a=Hy;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function LR(t,e,n){const i=this.cache,r=e.length,s=Fu(n,r);jt(i,s)||(t.uniform1iv(this.addr,s),Xt(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||By,s[a])}function DR(t){switch(t){case 5126:return pR;case 35664:return mR;case 35665:return gR;case 35666:return vR;case 35674:return _R;case 35675:return xR;case 35676:return yR;case 5124:case 35670:return SR;case 35667:case 35671:return MR;case 35668:case 35672:return ER;case 35669:case 35673:return wR;case 5125:return TR;case 36294:return bR;case 36295:return AR;case 36296:return RR;case 35678:case 36198:case 36298:case 36306:case 35682:return CR;case 35679:case 36299:case 36307:return PR;case 35680:case 36300:case 36308:case 36293:return NR;case 36289:case 36303:case 36311:case 36292:return LR}}class IR{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=fR(n.type)}}class UR{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=DR(n.type)}}class FR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const qd=/(\w+)(\])?(\[|\.)?/g;function q0(t,e){t.seq.push(e),t.map[e.id]=e}function OR(t,e,n){const i=t.name,r=i.length;for(qd.lastIndex=0;;){const s=qd.exec(i),a=qd.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){q0(n,c===void 0?new IR(o,t,e):new UR(o,t,e));break}else{let d=n.map[o];d===void 0&&(d=new FR(o),q0(n,d)),n=d}}}class Ac{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),l=e.getUniformLocation(n,o.name);OR(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function K0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const kR=37297;let BR=0;function zR(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const Z0=new ze;function HR(t){Ke._getMatrix(Z0,Ke.workingColorSpace,t);const e=`mat3( ${Z0.elements.map(n=>n.toFixed(4))} )`;switch(Ke.getTransfer(t)){case ru:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function J0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+zR(t.getShaderSource(e),o)}else return s}function GR(t,e){const n=HR(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const VR={[Zx]:"Linear",[Jx]:"Reinhard",[Qx]:"Cineon",[Kp]:"ACESFilmic",[ty]:"AgX",[ny]:"Neutral",[ey]:"Custom"};function WR(t,e){const n=VR[e];return n===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const tc=new N;function jR(){Ke.getLuminanceCoefficients(tc);const t=tc.x.toFixed(4),e=tc.y.toFixed(4),n=tc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function XR(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(lo).join(`
`)}function $R(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function YR(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function lo(t){return t!==""}function Q0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function ev(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const qR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zf(t){return t.replace(qR,KR)}function KR(t,e){const n=We[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Zf(n)}const ZR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function tv(t){return t.replace(ZR,JR)}function JR(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function nv(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const QR={[Sc]:"SHADOWMAP_TYPE_PCF",[oo]:"SHADOWMAP_TYPE_VSM"};function eC(t){return QR[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const tC={[Ho]:"ENVMAP_MODE_REFRACTION"};function nC(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":tC[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const iC={[qp]:"ENVMAP_BLENDING_MULTIPLY",[Bw]:"ENVMAP_BLENDING_MIX",[zw]:"ENVMAP_BLENDING_ADD"};function rC(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":iC[t.combine]||"ENVMAP_BLENDING_NONE"}function sC(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const l=eC(n),c=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=nC(n),d=rC(n),u=XR(n),f=$R(s),g=r.createProgram();let y,v,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(lo).join(`
`),y.length>0&&(y+=`
`),v=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(lo).join(`
`),v.length>0&&(v+=`
`)):(y=[nv(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(lo).join(`
`),v=[nv(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+c:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+l:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==dr?"#define TONE_MAPPING":"",n.toneMapping!==dr?We.tonemapping_pars_fragment:"",n.toneMapping!==dr?WR("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,GR("linearToOutputTexel",n.outputColorSpace),jR(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(lo).join(`
`)),a=Zf(a),a=Q0(a,n),a=ev(a,n),o=Zf(o),o=Q0(o,n),o=ev(o,n),a=tv(a),o=tv(o),n.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,v=["#define varying in",n.glslVersion===e0?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===e0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+v);const _=p+y+a,S=p+v+o,E=K0(r,r.VERTEX_SHADER,_),M=K0(r,r.FRAGMENT_SHADER,S);r.attachShader(g,E),r.attachShader(g,M),n.index0AttributeName!==void 0?r.bindAttribLocation(g,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function w(C){if(t.debug.checkShaderErrors){const F=r.getProgramInfoLog(g)||"",V=r.getShaderInfoLog(E)||"",z=r.getShaderInfoLog(M)||"",P=F.trim(),W=V.trim(),K=z.trim();let L=!0,k=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(L=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,g,E,M);else{const U=J0(r,E,"vertex"),G=J0(r,M,"fragment");Je("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+U+`
`+G)}else P!==""?Oe("WebGLProgram: Program Info Log:",P):(W===""||K==="")&&(k=!1);k&&(C.diagnostics={runnable:L,programLog:P,vertexShader:{log:W,prefix:y},fragmentShader:{log:K,prefix:v}})}r.deleteShader(E),r.deleteShader(M),x=new Ac(r,g),T=YR(r,g)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let I=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(g,kR)),I},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=BR++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=M,this}let aC=0;class oC{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new lC(e),n.set(e,i)),i}}class lC{constructor(e){this.id=aC++,this.code=e,this.usedTimes=0}}function cC(t){return t===Ts||t===eu||t===tu}function uC(t,e,n,i,r,s){const a=new rm,o=new oC,l=new Set,c=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,T,I,C,F,V){const z=C.fog,P=F.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,L=e.get(x.envMap||W,K),k=u[x.type];let U=i.precision;x.precision!==null&&(U=i.getMaxPrecision(x.precision),U!==x.precision&&Oe("WebGLProgram.getParameters:",x.precision,"not supported, using",U,"instead."));const G=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Y=G!==void 0?G.length:0;let ie=0;P.morphAttributes.position!==void 0&&(ie=1),P.morphAttributes.normal!==void 0&&(ie=2),P.morphAttributes.color!==void 0&&(ie=3);let be,q,le,ge;if(k){const xe=Ui[k];be=xe.vertexShader,q=xe.fragmentShader}else{be=x.vertexShader,q=x.fragmentShader;const xe=o.getVertexShaderStage(x),st=o.getFragmentShaderStage(x);o.update(x,xe,st),le=xe.id,ge=st.id}const we=t.getRenderTarget(),_e=t.state.buffers.depth.getReversed(),ke=F.isInstancedMesh===!0,yt=F.isBatchedMesh===!0,Ie=!!x.map,rt=!!x.matcap,ct=!!L,$e=ct&&L.isPMREMTexture===!0,en=!!x.aoMap,kt=!!x.lightMap,Pn=!!x.bumpMap&&x.wireframe===!1,St=!!x.normalMap,Ti=!!x.displacementMap,$t=!!x.emissiveMap,Zn=!!x.metalnessMap,Jn=!!x.roughnessMap,Qn=x.anisotropy>0,H=x.clearcoat>0,ei=x.diffuseRoughness>0,vt=x.dispersion>0,_t=x.retroreflectivity>0,ve=x.iridescence>0,Bt=x.sheen>0,Ue=x.transmission>0,Be=Qn&&!!x.anisotropyMap,R=H&&!!x.clearcoatMap,b=H&&!!x.clearcoatNormalMap,X=H&&!!x.clearcoatRoughnessMap,re=ei&&!!x.diffuseRoughnessMap,ne=ve&&!!x.iridescenceMap,ce=ve&&!!x.iridescenceThicknessMap,pe=Bt&&!!x.sheenColorMap,Q=Bt&&!!x.sheenRoughnessMap,ee=!!x.specularMap,de=!!x.specularColorMap,D=!!x.specularIntensityMap,te=Ue&&!!x.transmissionMap,J=Ue&&!!x.thicknessMap,he=!!x.gradientMap,oe=!!x.alphaMap,ue=x.alphaTest>0,Ne=!!x.alphaHash,Ve=!!x.extensions;let ae=dr;x.toneMapped&&(we===null||we.isXRRenderTarget===!0)&&(ae=t.toneMapping);const De=$e?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Ge={shaderID:k,shaderType:x.type,shaderName:x.name,vertexShader:be,fragmentShader:q,defines:x.defines,customVertexShaderID:le,customFragmentShaderID:ge,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:U,batching:yt,batchingColor:yt&&F._colorsTexture!==null,instancing:ke,instancingColor:ke&&F.instanceColor!==null,instancingMorph:ke&&F.morphTexture!==null,outputColorSpace:we===null?t.outputColorSpace:we.isXRRenderTarget===!0?we.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ie,matcap:rt,envMap:ct,envMapMode:ct&&L.mapping,envMapPMREM:$e,envMapMaxLod:$e?De.length-1:null,envMapSize:$e?De[0].width:null,aoMap:en,lightMap:kt,bumpMap:Pn,normalMap:St,displacementMap:Ti,emissiveMap:$t,normalMapObjectSpace:St&&x.normalMapType===Vw,normalMapTangentSpace:St&&x.normalMapType===nu,packedNormalMap:St&&x.normalMapType===nu&&cC(x.normalMap.format),metalnessMap:Zn,roughnessMap:Jn,anisotropy:Qn,anisotropyMap:Be,clearcoat:H,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:X,diffuseRoughness:ei,diffuseRoughnessMap:re,dispersion:vt,retroreflection:_t,iridescence:ve,iridescenceMap:ne,iridescenceThicknessMap:ce,sheen:Bt,sheenColorMap:pe,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:de,specularIntensityMap:D,transmission:Ue,transmissionMap:te,thicknessMap:J,gradientMap:he,opaque:x.transparent===!1&&x.blending===yo&&x.alphaToCoverage===!1,alphaMap:oe,alphaTest:ue,alphaHash:Ne,combine:x.combine,mapUv:Ie&&f(x.map.channel),aoMapUv:en&&f(x.aoMap.channel),lightMapUv:kt&&f(x.lightMap.channel),bumpMapUv:Pn&&f(x.bumpMap.channel),normalMapUv:St&&f(x.normalMap.channel),displacementMapUv:Ti&&f(x.displacementMap.channel),emissiveMapUv:$t&&f(x.emissiveMap.channel),metalnessMapUv:Zn&&f(x.metalnessMap.channel),roughnessMapUv:Jn&&f(x.roughnessMap.channel),anisotropyMapUv:Be&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:ee&&f(x.specularMap.channel),specularColorMapUv:de&&f(x.specularColorMap.channel),specularIntensityMapUv:D&&f(x.specularIntensityMap.channel),transmissionMapUv:te&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:oe&&f(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(St||Qn),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!P.attributes.uv&&(Ie||oe),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&St===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:_e,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:ie,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:V.filter(xe=>xe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:t.shadowMap.enabled&&I.length>0,shadowMapType:t.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ie&&x.map.isVideoTexture===!0&&Ke.getTransfer(x.map.colorSpace)===at,decodeVideoTextureEmissive:$t&&x.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(x.emissiveMap.colorSpace)===at,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===tr,flipSided:x.side===bn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ve&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&x.extensions.multiDraw===!0||yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ge.vertexUv1s=l.has(1),Ge.vertexUv2s=l.has(2),Ge.vertexUv3s=l.has(3),l.clear(),Ge}function y(x){const T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(const I in x.defines)T.push(I),T.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(v(T,x),p(T,x),T.push(t.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function v(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function p(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){const T=u[x.type];let I;if(T){const C=Ui[T];I=A1.clone(C.uniforms)}else I=x.uniforms;return I}function S(x,T){let I=h.get(T);return I!==void 0?++I.usedTimes:(I=new sC(t,T,x,r),c.push(I),h.set(T,I)),I}function E(x){if(--x.usedTimes===0){const T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function M(x){o.remove(x)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:_,acquireProgram:S,releaseProgram:E,releaseShaderCache:M,programs:c,dispose:w}}function dC(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,l){t.get(a)[o]=l}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function hC(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function iv(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function rv(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,y,v,p){let _=t[e];return _===void 0?(_={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:v,group:p},t[e]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=g,_.materialVariant=a(u),_.groupOrder=y,_.renderOrder=u.renderOrder,_.z=v,_.group=p),e++,_}function l(u,f,g,y,v,p,_){_.reversedDepth===!0&&(v=-v);const S=o(u,f,g,y,v,p);g.transmission>0?i.push(S):g.transparent===!0?r.push(S):n.push(S)}function c(u,f,g,y,v,p){const _=o(u,f,g,y,v,p);g.transmission>0?i.unshift(_):g.transparent===!0?r.unshift(_):n.unshift(_)}function h(u,f){n.length>1&&n.sort(u||hC),i.length>1&&i.sort(f||iv),r.length>1&&r.sort(f||iv)}function d(){for(let u=e,f=t.length;u<f;u++){const g=t[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:l,unshift:c,finish:d,sort:h}}function fC(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new rv,t.set(i,[a])):r>=s.length?(a=new rv,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function pC(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new N,color:new Fe};break;case"SpotLight":n={position:new N,direction:new N,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new N,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new N,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":n={color:new Fe,position:new N,halfWidth:new N,halfHeight:new N};break}return t[e.id]=n,n}}}function mC(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let gC=0;function vC(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function _C(t){const e=new pC,n=mC(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);const r=new N,s=new dt,a=new dt;function o(c){let h=0,d=0,u=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let f=0,g=0,y=0,v=0,p=0,_=0,S=0,E=0,M=0,w=0,x=0,T=0,I=0,C=0;c.sort(vC);for(let V=0,z=c.length;V<z;V++){const P=c[V],W=P.color,K=P.intensity,L=P.distance;let k=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ts?k=P.shadow.map.texture:k=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=W.r*K,d+=W.g*K,u+=W.b*K;else if(P.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(P.sh.coefficients[U],K);C++}else if(P.isSunLight){const U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const G=P.shadow,Y=n.get(P);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[g]=Y,i.sunShadowMap[g]=k;const ie=G.getViewportCount();for(let be=0;be<ie;be++)i.sunShadowMatrix[y+be]=G.getMatrix(be),i.sunShadowCascade[y+be]=G._cascadeData[be];y+=ie,g++}i.sun[f]=U,f++}else if(P.isDirectionalLight){const U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const G=P.shadow,Y=n.get(P);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,i.directionalShadow[v]=Y,i.directionalShadowMap[v]=k,i.directionalShadowMatrix[v]=P.shadow.matrix,M++}i.directional[v]=U,v++}else if(P.isSpotLight){const U=e.get(P);U.position.setFromMatrixPosition(P.matrixWorld),U.color.copy(W).multiplyScalar(K),U.distance=L,U.coneCos=Math.cos(P.angle),U.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),U.decay=P.decay,i.spot[_]=U;const G=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,G.updateMatrices(P),P.castShadow&&I++),i.spotLightMatrix[_]=G.matrix,P.castShadow){const Y=n.get(P);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,i.spotShadow[_]=Y,i.spotShadowMap[_]=k,x++}_++}else if(P.isRectAreaLight){const U=e.get(P);U.color.copy(W).multiplyScalar(K),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),i.rectArea[S]=U,S++}else if(P.isPointLight){const U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),U.distance=P.distance,U.decay=P.decay,P.castShadow){const G=P.shadow,Y=n.get(P);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,Y.shadowCameraNear=G.camera.near,Y.shadowCameraFar=G.camera.far,i.pointShadow[p]=Y,i.pointShadowMap[p]=k,i.pointShadowMatrix[p]=P.shadow.matrix,w++}i.point[p]=U,p++}else if(P.isHemisphereLight){const U=e.get(P);U.skyColor.copy(P.color).multiplyScalar(K),U.groundColor.copy(P.groundColor).multiplyScalar(K),i.hemi[E]=U,E++}}S>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const F=i.hash;(F.sunLength!==f||F.directionalLength!==v||F.pointLength!==p||F.spotLength!==_||F.rectAreaLength!==S||F.hemiLength!==E||F.numSunShadows!==g||F.numDirectionalShadows!==M||F.numPointShadows!==w||F.numSpotShadows!==x||F.numSpotMaps!==T||F.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=v,i.spot.length=_,i.rectArea.length=S,i.point.length=p,i.hemi.length=E,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+T-I,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=C,F.sunLength=f,F.directionalLength=v,F.pointLength=p,F.spotLength=_,F.rectAreaLength=S,F.hemiLength=E,F.numSunShadows=g,F.numDirectionalShadows=M,F.numPointShadows=w,F.numSpotShadows=x,F.numSpotMaps=T,F.numLightProbes=C,i.version=gC++)}function l(c,h){let d=0,u=0,f=0,g=0,y=0,v=0;const p=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){const E=c[_];if(E.isSunLight){const M=i.sun[d];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(p),d++}else if(E.isDirectionalLight){const M=i.directional[u];M.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),u++}else if(E.isSpotLight){const M=i.spot[g];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),g++}else if(E.isRectAreaLight){const M=i.rectArea[y];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),a.identity(),s.copy(E.matrixWorld),s.premultiply(p),a.extractRotation(s),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),y++}else if(E.isPointLight){const M=i.point[f];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),f++}else if(E.isHemisphereLight){const M=i.hemi[v];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(p),v++}}}return{setup:o,setupView:l,state:i}}function sv(t){const e=new _C(t),n=[],i=[],r=[];function s(d){h.camera=d,n.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):n.push(d)}function o(d){i.push(d)}function l(){e.setup(n),r.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function c(d){e.setupView(n,d)}const h={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function xC(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new sv(t),e.set(r,[o])):s>=a.length?(o=new sv(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const yC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,SC=`uniform sampler2D shadow_pass;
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
}`,MC=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],EC=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],av=new dt,eo=new N,Kd=new N;function wC(t,e,n){let i=new jo;const r=new Le,s=new Le,a=new Tt,o=new L1,l=new D1,c={},h=n.maxTextureSize,d={[ws]:bn,[bn]:ws,[tr]:tr},u=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:yC,fragmentShader:SC}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new ht;g.setAttribute("position",new An(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Ct(g,u),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sc;let p=this.type;this.render=function(w,x,T){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||w.length===0)return;this.type===yw&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sc);const I=t.getRenderTarget(),C=t.getActiveCubeFace(),F=t.getActiveMipmapLevel(),V=t.state;V.setBlending(_a),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const z=p!==this.type;z&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(W=>W.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,W=w.length;P<W;P++){const K=w[P],L=K.shadow;if(L===void 0){Oe("WebGLShadowMap:",K,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;r.copy(L.mapSize);const k=L.getFrameExtents();r.multiply(k),s.copy(L.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/k.x),r.x=s.x*k.x,L.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/k.y),r.y=s.y*k.y,L.mapSize.y=s.y));const U=t.state.buffers.depth.getReversed();if(L.camera._reversedDepth=U,L.map===null||z===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===oo){if(K.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new Hi(r.x,r.y,{format:Ts,type:Vi,minFilter:Un,magFilter:Un,generateMipmaps:!1}),L.map.texture.name=K.name+".shadowMap",L.map.depthTexture=new Pa(r.x,r.y,Oi),L.map.depthTexture.name=K.name+".shadowMapDepth",L.map.depthTexture.format=Kr,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=an,L.map.depthTexture.magFilter=an}else K.isPointLight?(L.map=new um(r.x),L.map.depthTexture=new wy(r.x,Gi)):(L.map=new Hi(r.x,r.y),L.map.depthTexture=new Pa(r.x,r.y,Gi)),L.map.depthTexture.name=K.name+".shadowMap",L.map.depthTexture.format=Kr,this.type===Sc?(L.map.depthTexture.compareFunction=U?hy:dy,L.map.depthTexture.minFilter=Un,L.map.depthTexture.magFilter=Un):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=an,L.map.depthTexture.magFilter=an);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==r.x||L.map.height!==r.y)&&L.map.setSize(r.x,r.y);const G=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();K.isPointLight!==!0&&L.updateMatrices(K,T);const Y=L.camera.layers.mask&4294967294?L.camera.layers:T.layers;for(let ie=0;ie<G;ie++){const be=L.getCamera(ie);if(K.isPointLight){const q=L.camera,le=L.matrix,ge=K.distance||q.far;ge!==q.far&&(q.far=ge,q.updateProjectionMatrix()),eo.setFromMatrixPosition(K.matrixWorld),q.position.copy(eo),Kd.copy(q.position),Kd.add(MC[ie]),q.up.copy(EC[ie]),q.lookAt(Kd),q.updateMatrixWorld(),le.makeTranslation(-eo.x,-eo.y,-eo.z),av.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),L._frustum.setFromProjectionMatrix(av,q.coordinateSystem,q.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)t.setRenderTarget(L.map,ie),t.clear();else{ie===0&&(t.setRenderTarget(L.map),t.clear());const q=L.getViewport(ie);a.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),V.viewport(a)}i=L.getFrustum(ie),E(x,T,be,K,Y,this.type)}L.isPointLightShadow!==!0&&this.type===oo&&_(L,T),L.needsUpdate=!1}p=this.type,v.needsUpdate=!1,t.setRenderTarget(I,C,F)};function _(w,x){const T=e.update(y);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Hi(r.x,r.y,{format:Ts,type:Vi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(x,null,T,u,y,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(x,null,T,f,y,null)}function S(w,x,T,I){let C=null;const F=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)C=F;else if(C=T.isPointLight===!0?l:o,t.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const V=C.uuid,z=x.uuid;let P=c[V];P===void 0&&(P={},c[V]=P);let W=P[z];W===void 0&&(W=C.clone(),P[z]=W,x.addEventListener("dispose",M)),C=W}if(C.visible=x.visible,C.wireframe=x.wireframe,I===oo?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:d[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const V=t.properties.get(C);V.light=T}return C}function E(w,x,T,I,C,F){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&F===oo)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);const P=e.update(w),W=w.material;if(Array.isArray(W)){const K=P.groups;for(let L=0,k=K.length;L<k;L++){const U=K[L],G=W[U.materialIndex];if(G&&G.visible){const Y=S(w,G,I,F);w.onBeforeShadow(t,w,x,T,P,Y,U),t.renderBufferDirect(T,null,P,Y,w,U),w.onAfterShadow(t,w,x,T,P,Y,U)}}}else if(W.visible){const K=S(w,W,I,F);w.onBeforeShadow(t,w,x,T,P,K,null),t.renderBufferDirect(T,null,P,K,w,null),w.onAfterShadow(t,w,x,T,P,K,null)}}const z=w.children;for(let P=0,W=z.length;P<W;P++)E(z[P],x,T,I,C,F)}function M(w){w.target.removeEventListener("dispose",M);for(const T in c){const I=c[T],C=w.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function TC(t,e){function n(){let D=!1;const te=new Tt;let J=null;const he=new Tt(0,0,0,0);return{setMask:function(oe){J!==oe&&!D&&(t.colorMask(oe,oe,oe,oe),J=oe)},setLocked:function(oe){D=oe},setClear:function(oe,ue,Ne,Ve,ae){ae===!0&&(oe*=Ve,ue*=Ve,Ne*=Ve),te.set(oe,ue,Ne,Ve),he.equals(te)===!1&&(t.clearColor(oe,ue,Ne,Ve),he.copy(te))},reset:function(){D=!1,J=null,he.set(-1,0,0,0)}}}function i(){let D=!1,te=!1,J=null,he=null,oe=null;return{setReversed:function(ue){if(te!==ue){const Ne=e.get("EXT_clip_control");ue?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),te=ue;const Ve=oe;oe=null,this.setClear(Ve)}},getReversed:function(){return te},setTest:function(ue){ue?_e(t.DEPTH_TEST):ke(t.DEPTH_TEST)},setMask:function(ue){J!==ue&&!D&&(t.depthMask(ue),J=ue)},setFunc:function(ue){if(te&&(ue=Qw[ue]),he!==ue){switch(ue){case lf:t.depthFunc(t.NEVER);break;case cf:t.depthFunc(t.ALWAYS);break;case uf:t.depthFunc(t.LESS);break;case zo:t.depthFunc(t.LEQUAL);break;case df:t.depthFunc(t.EQUAL);break;case hf:t.depthFunc(t.GEQUAL);break;case ff:t.depthFunc(t.GREATER);break;case pf:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}he=ue}},setLocked:function(ue){D=ue},setClear:function(ue){oe!==ue&&(oe=ue,te&&(ue=1-ue),t.clearDepth(ue))},reset:function(){D=!1,J=null,he=null,oe=null,te=!1}}}function r(){let D=!1,te=null,J=null,he=null,oe=null,ue=null,Ne=null,Ve=null,ae=null;return{setTest:function(De){D||(De?_e(t.STENCIL_TEST):ke(t.STENCIL_TEST))},setMask:function(De){te!==De&&!D&&(t.stencilMask(De),te=De)},setFunc:function(De,Ge,xe){(J!==De||he!==Ge||oe!==xe)&&(t.stencilFunc(De,Ge,xe),J=De,he=Ge,oe=xe)},setOp:function(De,Ge,xe){(ue!==De||Ne!==Ge||Ve!==xe)&&(t.stencilOp(De,Ge,xe),ue=De,Ne=Ge,Ve=xe)},setLocked:function(De){D=De},setClear:function(De){ae!==De&&(t.clearStencil(De),ae=De)},reset:function(){D=!1,te=null,J=null,he=null,oe=null,ue=null,Ne=null,Ve=null,ae=null}}}const s=new n,a=new i,o=new r;let l={};const c=new WeakMap;let h={},d={},u={},f=new WeakMap,g=[],y=null,v=!1,p=null,_=null,S=null,E=null,M=null,w=null,x=null,T=new Fe(0,0,0),I=0,C=!1,F=null,V=null,z=null,P=null,W=null;const K=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,k=0;const U=t.getParameter(t.VERSION);U.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(U)[1]),L=k>=1):U.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),L=k>=2);let G=null,Y={};const ie=t.getParameter(t.SCISSOR_BOX),be=t.getParameter(t.VIEWPORT),q=new Tt().fromArray(ie),le=new Tt().fromArray(be);function ge(D,te,J,he){const oe=new Uint8Array(4),ue=t.createTexture();t.bindTexture(D,ue),t.texParameteri(D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(D,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ne=0;Ne<J;Ne++)D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY?t.texImage3D(te,0,t.RGBA,1,1,he,0,t.RGBA,t.UNSIGNED_BYTE,oe):t.texImage2D(te+Ne,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,oe);return ue}const we={};we[t.TEXTURE_2D]=ge(t.TEXTURE_2D,t.TEXTURE_2D,1),we[t.TEXTURE_CUBE_MAP]=ge(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),we[t.TEXTURE_2D_ARRAY]=ge(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),we[t.TEXTURE_3D]=ge(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),_e(t.DEPTH_TEST),a.setFunc(zo),Pn(!1),St(Zg),_e(t.CULL_FACE),en(_a);function _e(D){h[D]!==!0&&(t.enable(D),h[D]=!0)}function ke(D){h[D]!==!1&&(t.disable(D),h[D]=!1)}function yt(D,te){return u[D]!==te?(t.bindFramebuffer(D,te),u[D]=te,D===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=te),D===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=te),!0):!1}function Ie(D,te){let J=g,he=!1;if(D){J=f.get(te),J===void 0&&(J=[],f.set(te,J));const oe=D.textures;if(J.length!==oe.length||J[0]!==t.COLOR_ATTACHMENT0){for(let ue=0,Ne=oe.length;ue<Ne;ue++)J[ue]=t.COLOR_ATTACHMENT0+ue;J.length=oe.length,he=!0}}else J[0]!==t.BACK&&(J[0]=t.BACK,he=!0);he&&t.drawBuffers(J)}function rt(D){return y!==D?(t.useProgram(D),y=D,!0):!1}const ct={[qs]:t.FUNC_ADD,[Mw]:t.FUNC_SUBTRACT,[Ew]:t.FUNC_REVERSE_SUBTRACT};ct[ww]=t.MIN,ct[Tw]=t.MAX;const $e={[bw]:t.ZERO,[Aw]:t.ONE,[Rw]:t.SRC_COLOR,[qx]:t.SRC_ALPHA,[Iw]:t.SRC_ALPHA_SATURATE,[Lw]:t.DST_COLOR,[Pw]:t.DST_ALPHA,[Cw]:t.ONE_MINUS_SRC_COLOR,[Kx]:t.ONE_MINUS_SRC_ALPHA,[Dw]:t.ONE_MINUS_DST_COLOR,[Nw]:t.ONE_MINUS_DST_ALPHA,[Uw]:t.CONSTANT_COLOR,[Fw]:t.ONE_MINUS_CONSTANT_COLOR,[Ow]:t.CONSTANT_ALPHA,[kw]:t.ONE_MINUS_CONSTANT_ALPHA};function en(D,te,J,he,oe,ue,Ne,Ve,ae,De){if(D===_a){v===!0&&(ke(t.BLEND),v=!1);return}if(v===!1&&(_e(t.BLEND),v=!0),D!==Sw){if(D!==p||De!==C){if((_!==qs||M!==qs)&&(t.blendEquation(t.FUNC_ADD),_=qs,M=qs),De)switch(D){case yo:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Qc:t.blendFunc(t.ONE,t.ONE);break;case Jg:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Qg:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Je("WebGLState: Invalid blending: ",D);break}else switch(D){case yo:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Qc:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Jg:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qg:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",D);break}S=null,E=null,w=null,x=null,T.set(0,0,0),I=0,p=D,C=De}return}oe=oe||te,ue=ue||J,Ne=Ne||he,(te!==_||oe!==M)&&(t.blendEquationSeparate(ct[te],ct[oe]),_=te,M=oe),(J!==S||he!==E||ue!==w||Ne!==x)&&(t.blendFuncSeparate($e[J],$e[he],$e[ue],$e[Ne]),S=J,E=he,w=ue,x=Ne),(Ve.equals(T)===!1||ae!==I)&&(t.blendColor(Ve.r,Ve.g,Ve.b,ae),T.copy(Ve),I=ae),p=D,C=!1}function kt(D,te){D.side===tr?ke(t.CULL_FACE):_e(t.CULL_FACE);let J=D.side===bn;te&&(J=!J),Pn(J),D.blending===yo&&D.transparent===!1?en(_a):en(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);const he=D.stencilWrite;o.setTest(he),he&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),$t(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?_e(t.SAMPLE_ALPHA_TO_COVERAGE):ke(t.SAMPLE_ALPHA_TO_COVERAGE)}function Pn(D){F!==D&&(D?t.frontFace(t.CW):t.frontFace(t.CCW),F=D)}function St(D){D!==_w?(_e(t.CULL_FACE),D!==V&&(D===Zg?t.cullFace(t.BACK):D===xw?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ke(t.CULL_FACE),V=D}function Ti(D){D!==z&&(L&&t.lineWidth(D),z=D)}function $t(D,te,J){D?(_e(t.POLYGON_OFFSET_FILL),(P!==te||W!==J)&&(P=te,W=J,a.getReversed()&&(te=-te,J=-J),t.polygonOffset(te,J))):ke(t.POLYGON_OFFSET_FILL)}function Zn(D){D?_e(t.SCISSOR_TEST):ke(t.SCISSOR_TEST)}function Jn(D){D===void 0&&(D=t.TEXTURE0+K-1),G!==D&&(t.activeTexture(D),G=D)}function Qn(D,te,J){J===void 0&&(G===null?J=t.TEXTURE0+K-1:J=G);let he=Y[J];he===void 0&&(he={type:void 0,texture:void 0},Y[J]=he),(he.type!==D||he.texture!==te)&&(G!==J&&(t.activeTexture(J),G=J),t.bindTexture(D,te||we[D]),he.type=D,he.texture=te)}function H(){const D=Y[G];D!==void 0&&D.type!==void 0&&(t.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ei(){try{t.compressedTexImage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function vt(){try{t.compressedTexImage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function _t(){try{t.texSubImage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function ve(){try{t.texSubImage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function Bt(){try{t.compressedTexSubImage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function Ue(){try{t.compressedTexSubImage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function Be(){try{t.texStorage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function R(){try{t.texStorage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function b(){try{t.texImage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function X(){try{t.texImage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function re(D){return d[D]!==void 0?d[D]:t.getParameter(D)}function ne(D,te){d[D]!==te&&(t.pixelStorei(D,te),d[D]=te)}function ce(D){q.equals(D)===!1&&(t.scissor(D.x,D.y,D.z,D.w),q.copy(D))}function pe(D){le.equals(D)===!1&&(t.viewport(D.x,D.y,D.z,D.w),le.copy(D))}function Q(D,te){let J=c.get(te);J===void 0&&(J=new WeakMap,c.set(te,J));let he=J.get(D);he===void 0&&(he=t.getUniformBlockIndex(te,D.name),t.uniformBlockBinding(te,he,he),J.set(D,he))}function ee(D,te,J){const oe=c.get(te).get(D);l[oe]!==J&&(t.bindBufferBase(t.UNIFORM_BUFFER,oe,J),l[oe]=J)}function de(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},d={},G=null,Y={},u={},l={},f=new WeakMap,g=[],y=null,v=!1,p=null,_=null,S=null,E=null,M=null,w=null,x=null,T=new Fe(0,0,0),I=0,C=!1,F=null,V=null,z=null,P=null,W=null,q.set(0,0,t.canvas.width,t.canvas.height),le.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:_e,disable:ke,bindFramebuffer:yt,drawBuffers:Ie,useProgram:rt,setBlending:en,setMaterial:kt,setFlipSided:Pn,setCullFace:St,setLineWidth:Ti,setPolygonOffset:$t,setScissorTest:Zn,activeTexture:Jn,bindTexture:Qn,unbindTexture:H,compressedTexImage2D:ei,compressedTexImage3D:vt,texImage2D:b,texImage3D:X,pixelStorei:ne,getParameter:re,updateUBOMapping:Q,uniformBlockBinding:ee,texStorage2D:Be,texStorage3D:R,texSubImage2D:_t,texSubImage3D:ve,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Ue,scissor:ce,viewport:pe,reset:de}}function bC(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Le,h=new WeakMap,d=new Set;let u;const f=new WeakMap,g=new Set,y=new FinalizationRegistry(R=>g.delete(R));let v=!1;try{v=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,b){return v?new OffscreenCanvas(R,b):su("canvas")}function _(R,b,X){let re=1;const ne=Be(R);if((ne.width>X||ne.height>X)&&(re=X/Math.max(ne.width,ne.height)),re<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ce=Math.floor(re*ne.width),pe=Math.floor(re*ne.height);u===void 0&&(u=p(ce,pe));const Q=b?p(ce,pe):u;return Q.width=ce,Q.height=pe,Q.getContext("2d").drawImage(R,0,0,ce,pe),Oe("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ce+"x"+pe+")."),Q}else return"data"in R&&Oe("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function S(R){return R.generateMipmaps}function E(R){t.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?t.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function w(R,b,X,re,ne,ce=!1){if(R!==null){if(t[R]!==void 0)return t[R];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pe;re&&(pe=e.get("EXT_texture_norm16"),pe||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=b;if(b===t.RED&&(X===t.FLOAT&&(Q=t.R32F),X===t.HALF_FLOAT&&(Q=t.R16F),X===t.UNSIGNED_BYTE&&(Q=t.R8),X===t.UNSIGNED_SHORT&&pe&&(Q=pe.R16_EXT),X===t.SHORT&&pe&&(Q=pe.R16_SNORM_EXT)),b===t.RED_INTEGER&&(X===t.UNSIGNED_BYTE&&(Q=t.R8UI),X===t.UNSIGNED_SHORT&&(Q=t.R16UI),X===t.UNSIGNED_INT&&(Q=t.R32UI),X===t.BYTE&&(Q=t.R8I),X===t.SHORT&&(Q=t.R16I),X===t.INT&&(Q=t.R32I)),b===t.RG&&(X===t.FLOAT&&(Q=t.RG32F),X===t.HALF_FLOAT&&(Q=t.RG16F),X===t.UNSIGNED_BYTE&&(Q=t.RG8),X===t.UNSIGNED_SHORT&&pe&&(Q=pe.RG16_EXT),X===t.SHORT&&pe&&(Q=pe.RG16_SNORM_EXT)),b===t.RG_INTEGER&&(X===t.UNSIGNED_BYTE&&(Q=t.RG8UI),X===t.UNSIGNED_SHORT&&(Q=t.RG16UI),X===t.UNSIGNED_INT&&(Q=t.RG32UI),X===t.BYTE&&(Q=t.RG8I),X===t.SHORT&&(Q=t.RG16I),X===t.INT&&(Q=t.RG32I)),b===t.RGB_INTEGER&&(X===t.UNSIGNED_BYTE&&(Q=t.RGB8UI),X===t.UNSIGNED_SHORT&&(Q=t.RGB16UI),X===t.UNSIGNED_INT&&(Q=t.RGB32UI),X===t.BYTE&&(Q=t.RGB8I),X===t.SHORT&&(Q=t.RGB16I),X===t.INT&&(Q=t.RGB32I)),b===t.RGBA_INTEGER&&(X===t.UNSIGNED_BYTE&&(Q=t.RGBA8UI),X===t.UNSIGNED_SHORT&&(Q=t.RGBA16UI),X===t.UNSIGNED_INT&&(Q=t.RGBA32UI),X===t.BYTE&&(Q=t.RGBA8I),X===t.SHORT&&(Q=t.RGBA16I),X===t.INT&&(Q=t.RGBA32I)),b===t.RGB&&(X===t.UNSIGNED_SHORT&&pe&&(Q=pe.RGB16_EXT),X===t.SHORT&&pe&&(Q=pe.RGB16_SNORM_EXT),X===t.UNSIGNED_INT_5_9_9_9_REV&&(Q=t.RGB9_E5),X===t.UNSIGNED_INT_10F_11F_11F_REV&&(Q=t.R11F_G11F_B10F)),b===t.RGBA){const ee=ce?ru:Ke.getTransfer(ne);X===t.FLOAT&&(Q=t.RGBA32F),X===t.HALF_FLOAT&&(Q=t.RGBA16F),X===t.UNSIGNED_BYTE&&(Q=ee===at?t.SRGB8_ALPHA8:t.RGBA8),X===t.UNSIGNED_SHORT&&pe&&(Q=pe.RGBA16_EXT),X===t.SHORT&&pe&&(Q=pe.RGBA16_SNORM_EXT),X===t.UNSIGNED_SHORT_4_4_4_4&&(Q=t.RGBA4),X===t.UNSIGNED_SHORT_5_5_5_1&&(Q=t.RGB5_A1)}return(Q===t.R16F||Q===t.R32F||Q===t.RG16F||Q===t.RG32F||Q===t.RGBA16F||Q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(R,b){let X;return R?b===null||b===Gi||b===Ca?X=t.DEPTH24_STENCIL8:b===Oi?X=t.DEPTH32F_STENCIL8:b===Go&&(X=t.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Gi||b===Ca?X=t.DEPTH_COMPONENT24:b===Oi?X=t.DEPTH_COMPONENT32F:b===Go&&(X=t.DEPTH_COMPONENT16),X}function T(R,b){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==an&&R.minFilter!==Un?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function I(R){const b=new WeakRef(R);i.get(R).__ref=b,g.add(b),y.register(R,b,b)}function C(R){const b=i.get(R).__ref;b!==void 0&&(g.delete(b),y.unregister(b))}function F(R){z(R.target)}function V(R){P(R.target)}function z(R){R.removeEventListener("dispose",F),C(R),K(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function P(R){R.removeEventListener("dispose",V),C(R),k(R)}function W(){for(const R of g){const b=R.deref();b!==void 0&&(b.isRenderTarget===!0?P(b):z(b))}g.clear(),d.clear()}function K(R){const b=i.get(R);if(b.__webglInit===void 0)return;const X=R.source,re=f.get(X);if(re){const ne=re[b.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&L(R),Object.keys(re).length===0&&f.delete(X)}i.remove(R)}function L(R){const b=i.get(R);t.deleteTexture(b.__webglTexture);const X=R.source,re=f.get(X);delete re[b.__cacheKey],a.memory.textures--}function k(R){const b=i.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();const X=R.depthTexture;if(X&&X.renderTarget===R&&z(X),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(b.__webglFramebuffer[ne]))for(let ce=0;ce<b.__webglFramebuffer[ne].length;ce++)t.deleteFramebuffer(b.__webglFramebuffer[ne][ce]);else t.deleteFramebuffer(b.__webglFramebuffer[ne]);b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer[ne])}else{if(Array.isArray(b.__webglFramebuffer))for(let ne=0;ne<b.__webglFramebuffer.length;ne++)t.deleteFramebuffer(b.__webglFramebuffer[ne]);else t.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&t.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ne=0;ne<b.__webglColorRenderbuffer.length;ne++)b.__webglColorRenderbuffer[ne]&&t.deleteRenderbuffer(b.__webglColorRenderbuffer[ne]);b.__webglDepthRenderbuffer&&t.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const re=R.textures;for(let ne=0,ce=re.length;ne<ce;ne++){const pe=i.get(re[ne]);pe.__webglTexture&&(t.deleteTexture(pe.__webglTexture),a.memory.textures--),i.remove(re[ne])}i.remove(R)}let U=0;function G(){U=0}function Y(){return U}function ie(R){U=R}function be(){const R=U;return R>=r.maxTextures&&Oe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),U+=1,R}function q(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function le(R,b){const X=i.get(R);if(R.isVideoTexture&&Bt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){const re=R.image;if(re===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(X,R,b);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,X.__webglTexture,t.TEXTURE0+b)}function ge(R,b){const X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){kt(X,R,b);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,X.__webglTexture,t.TEXTURE0+b)}function we(R,b){const X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){kt(X,R,b);return}n.bindTexture(t.TEXTURE_3D,X.__webglTexture,t.TEXTURE0+b)}function _e(R,b){const X=i.get(R);if(R.version>0&&X.__version!==R.version){Pn(X,R,b);return}n.bindTexture(t.TEXTURE_CUBE_MAP,X.__webglTexture,t.TEXTURE0+b)}const ke={[mf]:t.REPEAT,[ar]:t.CLAMP_TO_EDGE,[gf]:t.MIRRORED_REPEAT},yt={[an]:t.NEAREST,[Hw]:t.NEAREST_MIPMAP_NEAREST,[El]:t.NEAREST_MIPMAP_LINEAR,[Un]:t.LINEAR,[Sd]:t.LINEAR_MIPMAP_NEAREST,[Or]:t.LINEAR_MIPMAP_LINEAR},Ie={[jw]:t.NEVER,[fy]:t.ALWAYS,[Xw]:t.LESS,[dy]:t.LEQUAL,[$w]:t.EQUAL,[hy]:t.GEQUAL,[Yw]:t.GREATER,[qw]:t.NOTEQUAL};function rt(R,b){if(b.type===Oi&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Un||b.magFilter===Sd||b.magFilter===El||b.magFilter===Or||b.minFilter===Un||b.minFilter===Sd||b.minFilter===El||b.minFilter===Or)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(R,t.TEXTURE_WRAP_S,ke[b.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,ke[b.wrapT]),(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)&&t.texParameteri(R,t.TEXTURE_WRAP_R,ke[b.wrapR]),t.texParameteri(R,t.TEXTURE_MAG_FILTER,yt[b.magFilter]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,yt[b.minFilter]),b.compareFunction&&(t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,Ie[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===an||b.minFilter!==El&&b.minFilter!==Or||b.type===Oi&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");t.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ct(R,b){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",F),I(b));const re=b.source;let ne=f.get(re);ne===void 0&&(ne={},f.set(re,ne));const ce=q(b);if(ce!==R.__cacheKey){ne[ce]===void 0&&(ne[ce]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ne[ce].usedTimes++;const pe=ne[R.__cacheKey];pe!==void 0&&(ne[R.__cacheKey].usedTimes--,pe.usedTimes===0&&L(b)),R.__cacheKey=ce,R.__webglTexture=ne[ce].texture}return X}function $e(R,b,X){return Math.floor(Math.floor(R/X)/b)}function en(R,b,X,re){const ce=R.updateRanges;if(ce.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,b.width,b.height,X,re,b.data);else{ce.sort((D,te)=>D.start-te.start);let pe=0;for(let D=1;D<ce.length;D++){const te=ce[pe],J=ce[D],he=te.start+te.count,oe=$e(J.start,b.width,4),ue=$e(te.start,b.width,4);J.start<=he+1&&oe===ue&&$e(J.start+J.count-1,b.width,4)===oe?te.count=Math.max(te.count,J.start+J.count-te.start):(++pe,ce[pe]=J)}ce.length=pe+1;const Q=n.getParameter(t.UNPACK_ROW_LENGTH),ee=n.getParameter(t.UNPACK_SKIP_PIXELS),de=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,b.width);for(let D=0,te=ce.length;D<te;D++){const J=ce[D],he=Math.floor(J.start/4),oe=Math.ceil(J.count/4),ue=he%b.width,Ne=Math.floor(he/b.width),Ve=oe,ae=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,ue),n.pixelStorei(t.UNPACK_SKIP_ROWS,Ne),n.texSubImage2D(t.TEXTURE_2D,0,ue,Ne,Ve,ae,X,re,b.data)}R.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Q),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(t.UNPACK_SKIP_ROWS,de)}}function kt(R,b,X){let re=t.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(re=t.TEXTURE_2D_ARRAY),b.isData3DTexture&&(re=t.TEXTURE_3D);const ne=ct(R,b),ce=b.source;n.bindTexture(re,R.__webglTexture,t.TEXTURE0+X);const pe=i.get(ce);if(ce.version!==pe.__version||ne===!0){if(n.activeTexture(t.TEXTURE0+X),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const ae=Ke.getPrimaries(Ke.workingColorSpace),De=b.colorSpace===Ir?null:Ke.getPrimaries(b.colorSpace),Ge=b.colorSpace===Ir||ae===De?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment);let ee=_(b.image,!1,r.maxTextureSize);ee=Ue(b,ee);const de=s.convert(b.format,b.colorSpace),D=s.convert(b.type);let te=w(b.internalFormat,de,D,b.normalized,b.colorSpace,b.isVideoTexture);rt(re,b);let J;const he=b.mipmaps,oe=b.isVideoTexture!==!0,ue=pe.__version===void 0||ne===!0,Ne=ce.dataReady,Ve=T(b,ee);if(b.isDepthTexture)te=x(b.format===kr,b.type),ue&&(oe?n.texStorage2D(t.TEXTURE_2D,1,te,ee.width,ee.height):n.texImage2D(t.TEXTURE_2D,0,te,ee.width,ee.height,0,de,D,null));else if(b.isDataTexture)if(he.length>0){oe&&ue&&n.texStorage2D(t.TEXTURE_2D,Ve,te,he[0].width,he[0].height);for(let ae=0,De=he.length;ae<De;ae++)J=he[ae],oe?Ne&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,J.width,J.height,de,D,J.data):n.texImage2D(t.TEXTURE_2D,ae,te,J.width,J.height,0,de,D,J.data);b.generateMipmaps=!1}else oe?(ue&&n.texStorage2D(t.TEXTURE_2D,Ve,te,ee.width,ee.height),Ne&&en(b,ee,de,D)):n.texImage2D(t.TEXTURE_2D,0,te,ee.width,ee.height,0,de,D,ee.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){oe&&ue&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ve,te,he[0].width,he[0].height,ee.depth);for(let ae=0,De=he.length;ae<De;ae++)if(J=he[ae],b.format!==ki)if(de!==null)if(oe){if(Ne)if(b.layerUpdates.size>0){const Ge=B0(J.width,J.height,b.format,b.type);for(const xe of b.layerUpdates){const st=J.data.subarray(xe*Ge/J.data.BYTES_PER_ELEMENT,(xe+1)*Ge/J.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,xe,J.width,J.height,1,de,st)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,J.width,J.height,ee.depth,de,J.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ae,te,J.width,J.height,ee.depth,0,J.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Ne&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,J.width,J.height,ee.depth,de,D,J.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ae,te,J.width,J.height,ee.depth,0,de,D,J.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{oe&&ue&&n.texStorage2D(t.TEXTURE_2D,Ve,te,he[0].width,he[0].height);for(let ae=0,De=he.length;ae<De;ae++)J=he[ae],b.format!==ki?de!==null?oe?Ne&&n.compressedTexSubImage2D(t.TEXTURE_2D,ae,0,0,J.width,J.height,de,J.data):n.compressedTexImage2D(t.TEXTURE_2D,ae,te,J.width,J.height,0,J.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Ne&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,J.width,J.height,de,D,J.data):n.texImage2D(t.TEXTURE_2D,ae,te,J.width,J.height,0,de,D,J.data)}else if(b.isDataArrayTexture)if(oe){if(ue&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ve,te,ee.width,ee.height,ee.depth),Ne)if(b.layerUpdates.size>0){const ae=B0(ee.width,ee.height,b.format,b.type);for(const De of b.layerUpdates){const Ge=ee.data.subarray(De*ae/ee.data.BYTES_PER_ELEMENT,(De+1)*ae/ee.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,De,ee.width,ee.height,1,de,D,Ge)}b.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,de,D,ee.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,de,D,ee.data);else if(b.isData3DTexture)oe?(ue&&n.texStorage3D(t.TEXTURE_3D,Ve,te,ee.width,ee.height,ee.depth),Ne&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,de,D,ee.data)):n.texImage3D(t.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,de,D,ee.data);else if(b.isFramebufferTexture){if(ue)if(oe)n.texStorage2D(t.TEXTURE_2D,Ve,te,ee.width,ee.height);else{let ae=ee.width,De=ee.height;for(let Ge=0;Ge<Ve;Ge++)n.texImage2D(t.TEXTURE_2D,Ge,te,ae,De,0,de,D,null),ae>>=1,De>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in t){const ae=t.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),ee.parentNode!==ae){ae.appendChild(ee),d.add(b),ae.onpaint=De=>{const Ge=De.changedElements;for(const xe of d)Ge.includes(xe.image)&&(xe.needsUpdate=!0)},ae.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,ee);else{const Ge=t.RGBA,xe=t.RGBA,st=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Ge,xe,st,ee)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(he.length>0){if(oe&&ue){const ae=Be(he[0]);n.texStorage2D(t.TEXTURE_2D,Ve,te,ae.width,ae.height)}for(let ae=0,De=he.length;ae<De;ae++)J=he[ae],oe?Ne&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,de,D,J):n.texImage2D(t.TEXTURE_2D,ae,te,de,D,J);b.generateMipmaps=!1}else if(oe){if(ue){const ae=Be(ee);n.texStorage2D(t.TEXTURE_2D,Ve,te,ae.width,ae.height)}Ne&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,de,D,ee)}else n.texImage2D(t.TEXTURE_2D,0,te,de,D,ee);S(b)&&b.mipmapsAutoUpdate===!0&&E(re),pe.__version=ce.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Pn(R,b,X){if(b.image.length!==6)return;const re=ct(R,b),ne=b.source;n.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+X);const ce=i.get(ne);if(ne.version!==ce.__version||re===!0){n.activeTexture(t.TEXTURE0+X);const pe=Ke.getPrimaries(Ke.workingColorSpace),Q=b.colorSpace===Ir?null:Ke.getPrimaries(b.colorSpace),ee=b.colorSpace===Ir||pe===Q?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const de=b.isCompressedTexture||b.image[0].isCompressedTexture,D=b.image[0]&&b.image[0].isDataTexture,te=[];for(let xe=0;xe<6;xe++)!de&&!D?te[xe]=_(b.image[xe],!0,r.maxCubemapSize):te[xe]=D?b.image[xe].image:b.image[xe],te[xe]=Ue(b,te[xe]);const J=te[0],he=s.convert(b.format,b.colorSpace),oe=s.convert(b.type);let ue=w(b.internalFormat,he,oe,b.normalized,b.colorSpace);const Ne=b.isVideoTexture!==!0,Ve=ce.__version===void 0||re===!0,ae=ne.dataReady;let De=T(b,J);rt(t.TEXTURE_CUBE_MAP,b);let Ge;if(b.isDepthTexture){if(ue=x(b.format===kr,b.type),Ve)if(Ne)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,ue,J.width,J.height);else for(let xe=0;xe<6;xe++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ue,J.width,J.height,0,he,oe,null)}else if(de){Ne&&Ve&&n.texStorage2D(t.TEXTURE_CUBE_MAP,De,ue,J.width,J.height);for(let xe=0;xe<6;xe++){Ge=te[xe].mipmaps;for(let st=0;st<Ge.length;st++){const Yt=Ge[st];b.format!==ki?he!==null?Ne?ae&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st,0,0,Yt.width,Yt.height,he,Yt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st,ue,Yt.width,Yt.height,0,Yt.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st,0,0,Yt.width,Yt.height,he,oe,Yt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st,ue,Yt.width,Yt.height,0,he,oe,Yt.data)}}}else{if(Ge=b.mipmaps,Ne&&Ve){Ge.length>0&&De++;const xe=Be(te[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,De,ue,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(D){Ne?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,te[xe].width,te[xe].height,he,oe,te[xe].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ue,te[xe].width,te[xe].height,0,he,oe,te[xe].data);for(let st=0;st<Ge.length;st++){const Sr=Ge[st].image[xe].image;Ne?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st+1,0,0,Sr.width,Sr.height,he,oe,Sr.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st+1,ue,Sr.width,Sr.height,0,he,oe,Sr.data)}}else{Ne?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,he,oe,te[xe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ue,he,oe,te[xe]);for(let st=0;st<Ge.length;st++){const Yt=Ge[st];Ne?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st+1,0,0,he,oe,Yt.image[xe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st+1,ue,he,oe,Yt.image[xe])}}}S(b)&&b.mipmapsAutoUpdate===!0&&E(t.TEXTURE_CUBE_MAP),ce.__version=ne.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function St(R,b,X,re,ne,ce){const pe=s.convert(X.format,X.colorSpace),Q=s.convert(X.type),ee=w(X.internalFormat,pe,Q,X.normalized,X.colorSpace),de=i.get(b),D=i.get(X);if(D.__renderTarget=b,!de.__hasExternalTextures){const te=Math.max(1,b.width>>ce),J=Math.max(1,b.height>>ce);ne===t.TEXTURE_3D||ne===t.TEXTURE_2D_ARRAY?n.texImage3D(ne,ce,ee,te,J,b.depth,0,pe,Q,null):n.texImage2D(ne,ce,ee,te,J,0,pe,Q,null)}n.bindFramebuffer(t.FRAMEBUFFER,R),ve(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,re,ne,D.__webglTexture,0,_t(b)):(ne===t.TEXTURE_2D||ne>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,re,ne,D.__webglTexture,ce),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Ti(R,b,X){if(t.bindRenderbuffer(t.RENDERBUFFER,R),b.depthBuffer){const re=b.depthTexture,ne=re&&re.isDepthTexture?re.type:null,ce=x(b.stencilBuffer,ne),pe=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;ve(b)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(b),ce,b.width,b.height):X?t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(b),ce,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,ce,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,pe,t.RENDERBUFFER,R)}else{const re=b.textures;for(let ne=0;ne<re.length;ne++){const ce=re[ne],pe=s.convert(ce.format,ce.colorSpace),Q=s.convert(ce.type),ee=w(ce.internalFormat,pe,Q,ce.normalized,ce.colorSpace);ve(b)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(b),ee,b.width,b.height):X?t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(b),ee,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,ee,b.width,b.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function $t(R,b,X){const re=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=i.get(b.depthTexture);ne.__renderTarget=b;const ce=re?b.depthTexture.image[0]:b.depthTexture.image;(!ne.__webglTexture||ce.width!==b.width||ce.height!==b.height)&&(ce.width=b.width,ce.height=b.height,b.depthTexture.needsUpdate=!0),re?_e(b.depthTexture,0):le(b.depthTexture,0);const pe=ne.__webglTexture,Q=_t(b),ee=re?t.TEXTURE_CUBE_MAP_POSITIVE_X+X:t.TEXTURE_2D,de=b.depthTexture.format===kr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(b.depthTexture.format===Kr)ve(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,de,ee,pe,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,de,ee,pe,0);else if(b.depthTexture.format===kr)ve(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,de,ee,pe,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,de,ee,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zn(R){const b=i.get(R),X=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const re=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),re){const ne=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,re.removeEventListener("dispose",ne)};re.addEventListener("dispose",ne),b.__depthDisposeCallback=ne}b.__boundDepthTexture=re}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(X)for(let re=0;re<6;re++)$t(b.__webglFramebuffer[re],R,re);else R.texture.mipmaps.length>0?$t(b.__webglFramebuffer[0],R,0):$t(b.__webglFramebuffer,R,0);else if(X){b.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[re]),b.__webglDepthbuffer[re]===void 0)b.__webglDepthbuffer[re]=t.createRenderbuffer(),Ti(b.__webglDepthbuffer[re],R,!1);else{const ne=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ce=b.__webglDepthbuffer[re];t.bindRenderbuffer(t.RENDERBUFFER,ce),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,ce)}}else if(R.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=t.createRenderbuffer(),Ti(b.__webglDepthbuffer,R,!1);else{const ne=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ce=b.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ce),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,ce)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Jn(R,b,X){const re=i.get(R);b!==void 0&&St(re.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),X!==void 0&&Zn(R)}function Qn(R){const b=R.texture,X=i.get(R),re=i.get(b);R.addEventListener("dispose",V),I(R);const ne=R.textures,ce=R.isWebGLCubeRenderTarget===!0,pe=ne.length>1;if(pe||(re.__webglTexture===void 0&&(re.__webglTexture=t.createTexture()),re.__version=b.version,a.memory.textures++),ce){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let ee=0;ee<b.mipmaps.length;ee++)X.__webglFramebuffer[Q][ee]=t.createFramebuffer()}else X.__webglFramebuffer[Q]=t.createFramebuffer()}else{if(b.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<b.mipmaps.length;Q++)X.__webglFramebuffer[Q]=t.createFramebuffer()}else X.__webglFramebuffer=t.createFramebuffer();if(pe)for(let Q=0,ee=ne.length;Q<ee;Q++){const de=i.get(ne[Q]);de.__webglTexture===void 0&&(de.__webglTexture=t.createTexture(),a.memory.textures++)}if(R.samples>0&&ve(R)===!1){X.__webglMultisampledFramebuffer=t.createFramebuffer(),X.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<ne.length;Q++){const ee=ne[Q];X.__webglColorRenderbuffer[Q]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);const de=s.convert(ee.format,ee.colorSpace),D=s.convert(ee.type),te=w(ee.internalFormat,de,D,ee.normalized,ee.colorSpace,R.isXRRenderTarget===!0),J=_t(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,J,te,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Q,t.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=t.createRenderbuffer(),Ti(X.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ce){n.bindTexture(t.TEXTURE_CUBE_MAP,re.__webglTexture),rt(t.TEXTURE_CUBE_MAP,b);for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)St(X.__webglFramebuffer[Q][ee],R,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else St(X.__webglFramebuffer[Q],R,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(b)?E(t.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),n.unbindTexture()}else if(pe){for(let Q=0,ee=ne.length;Q<ee;Q++){const de=ne[Q],D=i.get(de);let te=t.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(te=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(te,D.__webglTexture),rt(te,de),St(X.__webglFramebuffer,R,de,t.COLOR_ATTACHMENT0+Q,te,0),S(de)&&E(te)}n.unbindTexture()}else{let Q=t.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Q,re.__webglTexture),rt(Q,b),b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)St(X.__webglFramebuffer[ee],R,b,t.COLOR_ATTACHMENT0,Q,ee);else St(X.__webglFramebuffer,R,b,t.COLOR_ATTACHMENT0,Q,0);S(b)?E(Q):b.mipmaps.length>0&&t.texParameteri(Q,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),n.unbindTexture()}R.depthBuffer&&Zn(R)}function H(R){const b=R.textures;for(let X=0,re=b.length;X<re;X++){const ne=b[X];if(S(ne)&&ne.mipmapsAutoUpdate===!0){const ce=M(R),pe=i.get(ne).__webglTexture;n.bindTexture(ce,pe),E(ce),n.unbindTexture()}}}const ei=[];function vt(R){if(R.samples>0){if(ve(R)===!1){const b=R.textures,X=R.width,re=R.height;let ne=t.COLOR_BUFFER_BIT;const ce=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pe=i.get(R),Q=b.length>1;if(Q)for(let de=0;de<b.length;de++)n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+de,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+de,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let de=0;de<b.length;de++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=t.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=t.STENCIL_BUFFER_BIT)),Q){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);const D=i.get(b[de]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,D,0)}t.blitFramebuffer(0,0,X,re,0,0,X,re,ne,t.NEAREST),l===!0&&(ei.length=0,ei.push(t.COLOR_ATTACHMENT0+de),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ei.push(ce),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ei))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Q)for(let de=0;de<b.length;de++){n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+de,t.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);const D=i.get(b[de]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+de,t.TEXTURE_2D,D,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){const b=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[b])}}}function _t(R){return Math.min(r.maxSamples,R.samples)}function ve(R){const b=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Bt(R){const b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Ue(R,b){const X=R.colorSpace,re=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==iu&&X!==Ir&&(Ke.getTransfer(X)===at?(re!==ki||ne!==Vn)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",X)),b}function Be(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=be,this.resetTextureUnits=G,this.getTextureUnits=Y,this.setTextureUnits=ie,this.setTexture2D=le,this.setTexture2DArray=ge,this.setTexture3D=we,this.setTextureCube=_e,this.rebindTextures=Jn,this.setupRenderTarget=Qn,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=vt,this.setupDepthRenderbuffer=Zn,this.setupFrameBufferTexture=St,this.useMultisampledRTT=ve,this.dispose=W}function AC(t,e){function n(i,r=Ir){let s;const a=Ke.getTransfer(r);if(i===Vn)return t.UNSIGNED_BYTE;if(i===Jp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===Qp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===ay)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===oy)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===ry)return t.BYTE;if(i===sy)return t.SHORT;if(i===Go)return t.UNSIGNED_SHORT;if(i===Zp)return t.INT;if(i===Gi)return t.UNSIGNED_INT;if(i===Oi)return t.FLOAT;if(i===Vi)return t.HALF_FLOAT;if(i===ly)return t.ALPHA;if(i===cy)return t.RGB;if(i===ki)return t.RGBA;if(i===Kr)return t.DEPTH_COMPONENT;if(i===kr)return t.DEPTH_STENCIL;if(i===uy)return t.RED;if(i===em)return t.RED_INTEGER;if(i===Ts)return t.RG;if(i===tm)return t.RG_INTEGER;if(i===nm)return t.RGBA_INTEGER;if(i===Mc||i===Ec||i===wc||i===Tc)if(a===at)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Mc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ec)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===wc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Tc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Mc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ec)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===wc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Tc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===vf||i===_f||i===xf||i===yf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===vf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===_f)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===xf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===yf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Sf||i===Mf||i===Ef||i===wf||i===Tf||i===eu||i===bf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Sf||i===Mf)return a===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Ef)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===wf)return s.COMPRESSED_R11_EAC;if(i===Tf)return s.COMPRESSED_SIGNED_R11_EAC;if(i===eu)return s.COMPRESSED_RG11_EAC;if(i===bf)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Af||i===Rf||i===Cf||i===Pf||i===Nf||i===Lf||i===Df||i===If||i===Uf||i===Ff||i===Of||i===kf||i===Bf||i===zf)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Af)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Rf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Cf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Pf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Nf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Lf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Df)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===If)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Uf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ff)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Of)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===kf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Bf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===zf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Hf||i===Gf||i===Vf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Hf)return a===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Vf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Wf||i===jf||i===tu||i===Xf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Wf)return s.COMPRESSED_RED_RGTC1_EXT;if(i===jf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===tu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Xf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ca?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const RC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,CC=`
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

}`;class PC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new Ty(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new si({vertexShader:RC,fragmentShader:CC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ct(new Iu(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class NC extends es{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,g=null;const y=typeof XRWebGLBinding<"u",v=new PC,p={},_=n.getContextAttributes();let S=null,E=null;const M=[],w=[],x=new Le;let T=null,I=null;const C=new Gn;C.viewport=new Tt;const F=new Gn;F.viewport=new Tt;const V=[C,F],z=new G1;let P=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let le=M[q];return le===void 0&&(le=new Cd,M[q]=le),le.getTargetRaySpace()},this.getControllerGrip=function(q){let le=M[q];return le===void 0&&(le=new Cd,M[q]=le),le.getGripSpace()},this.getHand=function(q){let le=M[q];return le===void 0&&(le=new Cd,M[q]=le),le.getHandSpace()};function K(q){const le=w.indexOf(q.inputSource);if(le===-1)return;const ge=M[le];ge!==void 0&&(ge.update(q.inputSource,q.frame,c||a),ge.dispatchEvent({type:q.type,data:q.inputSource}))}function L(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",k);for(let q=0;q<M.length;q++){const le=w[q];le!==null&&(w[q]=null,M[q].disconnect(le))}P=null,W=null,v.reset();for(const q in p)delete p[q];if(e.setRenderTarget(S),f=null,u=null,d=null,r=null,E=null,be.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),I!==null){const q=I.camera;q.fov=I.fov,q.zoom=I.zoom,q.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(q){c=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(r,n)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",L),r.addEventListener("inputsourceschange",k),_.xrCompatible!==!0&&await n.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,we=null,_e=null;_.depth&&(_e=_.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ge=_.stencil?kr:Kr,we=_.stencil?Ca:Gi);const ke={colorFormat:n.RGBA8,depthFormat:_e,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(ke),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new Hi(u.textureWidth,u.textureHeight,{format:ki,type:Vn,depthTexture:new Pa(u.textureWidth,u.textureHeight,we,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const ge={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,n,ge),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new Hi(f.framebufferWidth,f.framebufferHeight,{format:ki,type:Vn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),be.setContext(r),be.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function k(q){for(let le=0;le<q.removed.length;le++){const ge=q.removed[le],we=w.indexOf(ge);we>=0&&(w[we]=null,M[we].disconnect(ge))}for(let le=0;le<q.added.length;le++){const ge=q.added[le];let we=w.indexOf(ge);if(we===-1){for(let ke=0;ke<M.length;ke++)if(ke>=w.length){w.push(ge),we=ke;break}else if(w[ke]===null){w[ke]=ge,we=ke;break}if(we===-1)break}const _e=M[we];_e&&_e.connect(ge)}}function U(q,le){le===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(le.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let le=q.near,ge=q.far;v.texture!==null&&(v.depthNear>0&&(le=v.depthNear),v.depthFar>0&&(ge=v.depthFar)),z.near=F.near=C.near=le,z.far=F.far=C.far=ge,(P!==z.near||W!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),P=z.near,W=z.far),z.layers.mask=q.layers.mask|6,C.layers.mask=z.layers.mask&-5,F.layers.mask=z.layers.mask&-3;const we=q.parent,_e=z.cameras;U(z,we);for(let ke=0;ke<_e.length;ke++)U(_e[ke],we);z.projectionMatrix.copy(C.projectionMatrix),z.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&q.isPerspectiveCamera&&(I={camera:q,fov:q.fov,zoom:q.zoom}),G(q,z,we)};function G(q,le,ge){ge===null?q.matrix.copy(le.matrixWorld):(q.matrix.copy(ge.matrixWorld),q.matrix.invert(),q.matrix.multiply(le.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(le.projectionMatrix),q.projectionMatrixInverse.copy(le.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=$f*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function(q){l=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(z)},this.getCameraTexture=function(q){return p[q]};let Y=null;function ie(q,le){if(h=le.getViewerPose(c||a),g=le,h!==null){const ge=h.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let we=!1;ge.length!==z.cameras.length&&(z.cameras.length=0,we=!0);for(let Ie=0;Ie<ge.length;Ie++){const rt=ge[Ie];let ct=null;if(f!==null)ct=f.getViewport(rt);else{const en=d.getViewSubImage(u,rt);ct=en.viewport,Ie===0&&(e.setRenderTargetTextures(E,en.colorTexture,en.depthStencilTexture),e.setRenderTarget(E))}let $e=V[Ie];$e===void 0&&($e=new Gn,$e.layers.enable(Ie),$e.viewport=new Tt,V[Ie]=$e),$e.matrix.fromArray(rt.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(rt.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(ct.x,ct.y,ct.width,ct.height),Ie===0&&(z.matrix.copy($e.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),we===!0&&z.cameras.push($e)}const _e=r.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){d=i.getBinding();const Ie=d.getDepthInformation(ge[0]);Ie&&Ie.isValid&&Ie.texture&&v.init(Ie,r.renderState)}if(_e&&_e.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let Ie=0;Ie<ge.length;Ie++){const rt=ge[Ie].camera;if(rt){let ct=p[rt];ct||(ct=new Ty,p[rt]=ct);const $e=d.getCameraImage(rt);ct.sourceTexture=$e}}}}for(let ge=0;ge<M.length;ge++){const we=w[ge],_e=M[ge];we!==null&&_e!==void 0&&_e.update(we,le,c||a)}Y&&Y(q,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),g=null}const be=new Ly;be.setAnimationLoop(ie),this.setAnimationLoop=function(q){Y=q},this.dispose=function(){}}}const LC=new dt,Gy=new ze;Gy.set(-1,0,0,0,1,0,0,0,1);function DC(t,e){function n(v,p){v.matrixAutoUpdate===!0&&v.updateMatrix(),p.value.copy(v.matrix)}function i(v,p){p.color.getRGB(v.fogColor.value,Ay(t)),p.isFog?(v.fogNear.value=p.near,v.fogFar.value=p.far):p.isFogExp2&&(v.fogDensity.value=p.density)}function r(v,p,_,S,E){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(v,p):p.isMeshLambertMaterial?(s(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(v,p),d(v,p)):p.isMeshPhongMaterial?(s(v,p),h(v,p),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(v,p),u(v,p),p.isMeshPhysicalMaterial&&f(v,p,E)):p.isMeshMatcapMaterial?(s(v,p),g(v,p)):p.isMeshDepthMaterial?s(v,p):p.isMeshDistanceMaterial?(s(v,p),y(v,p)):p.isMeshNormalMaterial?s(v,p):p.isLineBasicMaterial?(a(v,p),p.isLineDashedMaterial&&o(v,p)):p.isPointsMaterial?l(v,p,_,S):p.isSpriteMaterial?c(v,p):p.isShadowMaterial?(v.color.value.copy(p.color),v.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(v,p){v.opacity.value=p.opacity,p.color&&v.diffuse.value.copy(p.color),p.emissive&&v.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(v.map.value=p.map,n(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,n(p.alphaMap,v.alphaMapTransform)),p.bumpMap&&(v.bumpMap.value=p.bumpMap,n(p.bumpMap,v.bumpMapTransform),v.bumpScale.value=p.bumpScale,p.side===bn&&(v.bumpScale.value*=-1)),p.normalMap&&(v.normalMap.value=p.normalMap,n(p.normalMap,v.normalMapTransform),v.normalScale.value.copy(p.normalScale),p.side===bn&&v.normalScale.value.negate()),p.displacementMap&&(v.displacementMap.value=p.displacementMap,n(p.displacementMap,v.displacementMapTransform),v.displacementScale.value=p.displacementScale,v.displacementBias.value=p.displacementBias),p.emissiveMap&&(v.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,v.emissiveMapTransform)),p.specularMap&&(v.specularMap.value=p.specularMap,n(p.specularMap,v.specularMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest);const _=e.get(p),S=_.envMap,E=_.envMapRotation;S&&(v.envMap.value=S,v.envMapRotation.value.setFromMatrix4(LC.makeRotationFromEuler(E)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&v.envMapRotation.value.premultiply(Gy),v.reflectivity.value=p.reflectivity,v.ior.value=p.ior,v.refractionRatio.value=p.refractionRatio),p.lightMap&&(v.lightMap.value=p.lightMap,v.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,v.lightMapTransform)),p.aoMap&&(v.aoMap.value=p.aoMap,v.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,v.aoMapTransform))}function a(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,p.map&&(v.map.value=p.map,n(p.map,v.mapTransform))}function o(v,p){v.dashSize.value=p.dashSize,v.totalSize.value=p.dashSize+p.gapSize,v.scale.value=p.scale}function l(v,p,_,S){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.size.value=p.size*_,v.scale.value=S*.5,p.map&&(v.map.value=p.map,n(p.map,v.uvTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,n(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function c(v,p){v.diffuse.value.copy(p.color),v.opacity.value=p.opacity,v.rotation.value=p.rotation,p.map&&(v.map.value=p.map,n(p.map,v.mapTransform)),p.alphaMap&&(v.alphaMap.value=p.alphaMap,n(p.alphaMap,v.alphaMapTransform)),p.alphaTest>0&&(v.alphaTest.value=p.alphaTest)}function h(v,p){v.specular.value.copy(p.specular),v.shininess.value=Math.max(p.shininess,1e-4)}function d(v,p){p.gradientMap&&(v.gradientMap.value=p.gradientMap)}function u(v,p){v.metalness.value=p.metalness,p.metalnessMap&&(v.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,v.metalnessMapTransform)),v.roughness.value=p.roughness,p.roughnessMap&&(v.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,v.roughnessMapTransform)),p.envMap&&(v.envMapIntensity.value=p.envMapIntensity)}function f(v,p,_){v.ior.value=p.ior,p.diffuseRoughness>0&&(v.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(v.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,v.diffuseRoughnessMapTransform))),p.sheen>0&&(v.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),v.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(v.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,v.sheenColorMapTransform)),p.sheenRoughnessMap&&(v.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,v.sheenRoughnessMapTransform))),p.clearcoat>0&&(v.clearcoat.value=p.clearcoat,v.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(v.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,v.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(v.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,v.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(v.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,v.clearcoatNormalMapTransform),v.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===bn&&v.clearcoatNormalScale.value.negate())),p.dispersion>0&&(v.dispersion.value=p.dispersion),p.retroreflectivity>0&&(v.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(v.iridescence.value=p.iridescence,v.iridescenceIOR.value=p.iridescenceIOR,v.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,v.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(v.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,v.iridescenceMapTransform)),p.iridescenceThicknessMap&&(v.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,v.iridescenceThicknessMapTransform))),p.transmission>0&&(v.transmission.value=p.transmission,v.transmissionSamplerMap.value=_.texture,v.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(v.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,v.transmissionMapTransform)),v.thickness.value=p.thickness,p.thicknessMap&&(v.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,v.thicknessMapTransform)),v.attenuationDistance.value=p.attenuationDistance,v.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(v.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(v.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,v.anisotropyMapTransform))),v.specularIntensity.value=p.specularIntensity,v.specularColor.value.copy(p.specularColor),p.specularColorMap&&(v.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,v.specularColorMapTransform)),p.specularIntensityMap&&(v.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,v.specularIntensityMapTransform))}function g(v,p){p.matcap&&(v.matcap.value=p.matcap)}function y(v,p){const _=e.get(p).light;v.referencePosition.value.setFromMatrixPosition(_.matrixWorld),v.nearDistance.value=_.shadow.camera.near,v.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function IC(t,e,n,i){let r={},s={};function a(_,S){const E=S.program;i.uniformBlockBinding(_,E,r[_.id])}function o(_,S){let E=r[_.id];E===void 0&&(g(_),E=l(_),r[_.id]=E,_.addEventListener("dispose",v));const M=S.program;i.updateUBOMapping(_,M);const w=e.render.frame;s[_.id]!==w&&(c(_),s[_.id]=w)}function l(_){const S=t.createBuffer(),E=_.__size,M=_.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,E,M),t.bindBuffer(t.UNIFORM_BUFFER,null),S}function c(_){const S=r[_.id],E=_.uniforms,M=_.__cache;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let w=0,x=E.length;w<x;w++){const T=E[w];if(Array.isArray(T))for(let I=0,C=T.length;I<C;I++)h(T[I],w,I,M);else h(T,w,0,M)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(_,S,E,M){if(u(_,S,E,M)===!0){const w=_.__offset,x=_.value;if(Array.isArray(x)){let T=0;for(let I=0;I<x.length;I++){const C=x[I],F=y(C,!0);d(C,_.__data,T),T+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,_.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,w,_.__data)}}function d(_,S,E){typeof _=="number"||typeof _=="boolean"?S[E]=_:_.isMatrix3?(S[E]=_.elements[0],S[E+1]=_.elements[1],S[E+2]=_.elements[2],S[E+3]=0,S[E+4]=_.elements[3],S[E+5]=_.elements[4],S[E+6]=_.elements[5],S[E+7]=0,S[E+8]=_.elements[6],S[E+9]=_.elements[7],S[E+10]=_.elements[8],S[E+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-E),E):_.toArray(S,E)}function u(_,S,E,M){const w=_.value,x=S+"_"+E;if(Array.isArray(w)){M[x]===void 0&&(M[x]=[]);const T=M[x];let I=!1;for(let C=0;C<w.length;C++)f(w[C],T,C)===!0&&(I=!0);return I}return f(w,M,x)}function f(_,S,E){if(S[E]===void 0)return typeof _=="number"||typeof _=="boolean"?S[E]=_:ArrayBuffer.isView(_)?S[E]=_.slice():S[E]=_.clone(),!0;{const M=S[E];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return S[E]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(M.equals(_)===!1)return M.copy(_),!0}}return!1}function g(_){const S=_.uniforms;let E=0;const M=16;for(let x=0,T=S.length;x<T;x++){const I=Array.isArray(S[x])?S[x]:[S[x]];for(let C=0,F=I.length;C<F;C++){const V=I[C],z=Array.isArray(V.value)?V.value:[V.value],P=Array.isArray(S[x])||Array.isArray(V.value);let W=E;for(let L=0,k=z.length;L<k;L++){const U=z[L],G=y(U,P),Y=E%M,ie=Y%G.boundary,be=Y+ie;E+=ie,be!==0&&M-be<G.storage&&(E+=M-be),L===0&&(W=E),E+=G.storage}const K=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new K((E-W)/Float32Array.BYTES_PER_ELEMENT),V.__offset=W}}const w=E%M;return w>0&&(E+=M-w),_.__size=E,_.__cache={},this}function y(_,S){const E={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(E.boundary=4,E.storage=4):_.isVector2?(E.boundary=8,E.storage=8):_.isVector3||_.isColor?(E.boundary=16,E.storage=12):_.isVector4?(E.boundary=16,E.storage=16):_.isMatrix3?(E.boundary=16,E.storage=48):_.isMatrix4?(E.boundary=16,E.storage=64):_.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(E.boundary=16,E.storage=_.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function v(_){const S=_.target;S.removeEventListener("dispose",v),t.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(const _ in r)t.deleteBuffer(r[_]);r={},s={}}return{bind:a,update:o,dispose:p}}const UC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Pi=null;function FC(){return Pi===null&&(Pi=new w1(UC,16,16,Ts,Vi),Pi.name="DFG_LUT",Pi.minFilter=Un,Pi.magFilter=Un,Pi.wrapS=ar,Pi.wrapT=ar,Pi.generateMipmaps=!1,Pi.needsUpdate=!0),Pi}class OC{constructor(e={}){const{canvas:n=Zw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Vn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const y=f,v=new Set([nm,tm,em]),p=new Set([Vn,Gi,Go,Ca,Jp,Qp]),_=new Uint32Array(4),S=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]};let M=null,w=null;const x=[],T=[];let I=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=dr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let F=!1,V=null,z=null,P=null,W=null;this._outputColorSpace=Vt;let K=0,L=0,k=null,U=-1,G=null;const Y=new Tt,ie=new Tt;let be=null;const q=new Fe(0);let le=0,ge=n.width,we=n.height,_e=1,ke=null,yt=null;const Ie=new Tt(0,0,ge,we),rt=new Tt(0,0,ge,we);let ct=!1;const $e=new jo,en=new am;let kt=!1,Pn=!1;const St=new dt,Ti=new N,$t=new Tt,Zn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jn=!1;function Qn(){return k===null?_e:1}let H=i;function ei(A,B){return n.getContext(A,B)}let vt,_t,ve,Bt,Ue,Be,R,b,X,re,ne,ce,pe,Q,ee,de,D,te,J,he,oe,ue,Ne;try{const A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Yp}`),n.addEventListener("webglcontextlost",De,!1),n.addEventListener("webglcontextrestored",Ge,!1),n.addEventListener("webglcontextcreationerror",xe,!1),H===null){const B="webgl2";if(H=ei(B,A),H===null)throw ei(B)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(A){throw n.removeEventListener("webglcontextlost",De,!1),n.removeEventListener("webglcontextrestored",Ge,!1),n.removeEventListener("webglcontextcreationerror",xe,!1),Je("WebGLRenderer: "+A.message),A}function Ve(){vt=new zA(H),vt.init(),oe=new AC(H,vt),_t=new CA(H,vt,e,oe),ve=new TC(H,vt),_t.reversedDepthBuffer&&u&&ve.buffers.depth.setReversed(!0),z=H.createFramebuffer(),P=H.createFramebuffer(),W=H.createFramebuffer(),Bt=new VA(H),Ue=new dC,Be=new bC(H,vt,ve,Ue,_t,oe,Bt),R=new BA(C),b=new j1(H),ue=new AA(H,b),X=new HA(H,b,Bt,ue),re=new jA(H,X,b,ue,Bt),te=new WA(H,_t,Be),ee=new PA(Ue),ne=new uC(C,R,vt,_t,ue,ee),ce=new DC(C,Ue),pe=new fC,Q=new xC(vt),D=new bA(C,R,ve,re,g,l),de=new wC(C,re,_t),Ne=new IC(H,Bt,_t,ve),J=new RA(H,vt,Bt),he=new GA(H,vt,Bt),Bt.programs=ne.programs,C.capabilities=_t,C.extensions=vt,C.properties=Ue,C.renderLists=pe,C.shadowMap=de,C.state=ve,C.info=Bt}y!==Vn&&(I=new $A(y,n.width,n.height,o,r,s));const ae=new NC(C,H);this.xr=ae,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const A=vt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=vt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return _e},this.setPixelRatio=function(A){A!==void 0&&(_e=A,this.setSize(ge,we,!1))},this.getSize=function(A){return A.set(ge,we)},this.setSize=function(A,B,Z=!0){if(ae.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=A,we=B,n.width=Math.floor(A*_e),n.height=Math.floor(B*_e),Z===!0&&(n.style.width=A+"px",n.style.height=B+"px"),I!==null&&I.setSize(n.width,n.height),this.setViewport(0,0,A,B)},this.getDrawingBufferSize=function(A){return A.set(ge*_e,we*_e).floor()},this.setDrawingBufferSize=function(A,B,Z){ge=A,we=B,_e=Z,n.width=Math.floor(A*Z),n.height=Math.floor(B*Z),this.setViewport(0,0,A,B)},this.setEffects=function(A){if(y===Vn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let B=0;B<A.length;B++)if(A[B].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Y)},this.getViewport=function(A){return A.copy(Ie)},this.setViewport=function(A,B,Z,j){A.isVector4?Ie.set(A.x,A.y,A.z,A.w):Ie.set(A,B,Z,j),ve.viewport(Y.copy(Ie).multiplyScalar(Qn()).round())},this.getScissor=function(A){return A.copy(rt)},this.setScissor=function(A,B,Z,j){A.isVector4?rt.set(A.x,A.y,A.z,A.w):rt.set(A,B,Z,j),ve.scissor(ie.copy(rt).multiplyScalar(Qn()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(A){ve.setScissorTest(ct=A)},this.setOpaqueSort=function(A){ke=A},this.setTransparentSort=function(A){yt=A},this.getClearColor=function(A){return A.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(A=!0,B=!0,Z=!0){let j=0;if(A){let $=!1;if(k!==null){const me=k.texture.format;$=v.has(me)}if($){const me=k.texture.type,Ae=p.has(me),fe=D.getClearColor(),Me=D.getClearAlpha(),Pe=fe.r,He=fe.g,Ye=fe.b;Ae?(_[0]=Pe,_[1]=He,_[2]=Ye,_[3]=Me,H.clearBufferuiv(H.COLOR,0,_)):(S[0]=Pe,S[1]=He,S[2]=Ye,S[3]=Me,H.clearBufferiv(H.COLOR,0,S))}else j|=H.COLOR_BUFFER_BIT}B&&(j|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(j|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&H.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),V=A},this.dispose=function(){n.removeEventListener("webglcontextlost",De,!1),n.removeEventListener("webglcontextrestored",Ge,!1),n.removeEventListener("webglcontextcreationerror",xe,!1),D.dispose(),pe.dispose(),Q.dispose(),Be.dispose(),Ue.dispose(),R.dispose(),re.dispose(),X.dispose(),ue.dispose(),Ne.dispose(),ne.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",xm),ae.removeEventListener("sessionend",ym),ts.stop()};function De(A){A.preventDefault(),au("WebGLRenderer: Context Lost."),F=!0}function Ge(){au("WebGLRenderer: Context Restored."),F=!1;const A=Bt.autoReset,B=de.enabled,Z=de.autoUpdate,j=de.needsUpdate,$=de.type;Ve(),Bt.autoReset=A,de.enabled=B,de.autoUpdate=Z,de.needsUpdate=j,de.type=$}function xe(A){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function st(A){const B=A.target;B.removeEventListener("dispose",st),Yt(B)}function Yt(A){Sr(A),Ue.remove(A)}function Sr(A){const B=Ue.get(A).programs;B!==void 0&&(B.forEach(function(Z){ne.releaseProgram(Z)}),A.isShaderMaterial&&ne.releaseShaderCache(A))}this.renderBufferDirect=function(A,B,Z,j,$,me){B===null&&(B=Zn);const Ae=$.isMesh&&$.matrixWorld.determinantAffine()<0,fe=eS(A,B,Z,j,$);ve.setMaterial(j,Ae);let Me=Z.index,Pe=1;if(j.wireframe===!0){if(Me=X.getWireframeAttribute(Z),Me===void 0)return;Pe=2}const He=Z.drawRange,Ye=Z.attributes.position;let Re=He.start*Pe,qe=(He.start+He.count)*Pe;me!==null&&(Re=Math.max(Re,me.start*Pe),qe=Math.min(qe,(me.start+me.count)*Pe)),Me!==null?(Re=Math.max(Re,0),qe=Math.min(qe,Me.count)):Ye!=null&&(Re=Math.max(Re,0),qe=Math.min(qe,Ye.count));const It=qe-Re;if(It<0||It===1/0)return;ue.setup($,j,fe,Z,Me);let ft,ut=J;if(Me!==null&&(ft=b.get(Me),ut=he,ut.setIndex(ft)),$.isMesh)j.wireframe===!0?(ve.setLineWidth(j.wireframeLinewidth*Qn()),ut.setMode(H.LINES)):ut.setMode(H.TRIANGLES);else if($.isLine){let un=j.linewidth;un===void 0&&(un=1),ve.setLineWidth(un*Qn()),$.isLineSegments?ut.setMode(H.LINES):$.isLineLoop?ut.setMode(H.LINE_LOOP):ut.setMode(H.LINE_STRIP)}else $.isPoints?ut.setMode(H.POINTS):$.isSprite&&ut.setMode(H.TRIANGLES);if($.isBatchedMesh)if(vt.get("WEBGL_multi_draw"))ut.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const un=$._multiDrawStarts,Ce=$._multiDrawCounts,_n=$._multiDrawCount,tt=Me?b.get(Me).bytesPerElement:1,ns=Ue.get(j).currentProgram.getUniforms();for(let dn=0;dn<_n;dn++)ns.setValue(H,"_gl_DrawID",dn),ut.render(un[dn]/tt,Ce[dn])}else if($.isInstancedMesh)ut.renderInstances(Re,It,$.count);else if(Z.isInstancedBufferGeometry){const un=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ce=Math.min(Z.instanceCount,un);ut.renderInstances(Re,It,Ce)}else ut.render(Re,It)};function _m(A,B,Z,j){V!==null&&A.isNodeMaterial&&V.setObject(j,A),kt===!0&&ee.setState(A,Z,!1),A.transparent===!0&&A.side===tr&&A.forceSinglePass===!1?(A.side=bn,A.needsUpdate=!0,Oa(A,B,j),A.side=ws,A.needsUpdate=!0,Oa(A,B,j),A.side=tr):Oa(A,B,j)}this.compile=function(A,B,Z=null){Z===null&&(Z=A),V!==null&&V.renderStart(A,B,Z),w=Q.get(Z),w.init(B),T.push(w),Z.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),A!==Z&&A.traverseVisible(function($){$.isLight&&$.layers.test(B.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),V!==null&&V.updateLights(w.state.lightsArray),Pn=this.localClippingEnabled,kt=ee.init(this.clippingPlanes,Pn),kt===!0&&ee.setGlobalState(this.clippingPlanes,B),V!==null&&de.render(w.state.shadowsArray,Z,B);const j=new Set;return A.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const me=$.material;if(me)if(Array.isArray(me))for(let Ae=0;Ae<me.length;Ae++){const fe=me[Ae];_m(fe,Z,B,$),j.add(fe)}else _m(me,Z,B,$),j.add(me)}),w=T.pop(),V!==null&&V.renderEnd(),j},this.compileAsync=function(A,B,Z=null){const j=this.compile(A,B,Z);return new Promise($=>{function me(){if(j.forEach(function(Ae){const Me=Ue.get(Ae).currentProgram;(Me===void 0||Me.isReady())&&j.delete(Ae)}),j.size===0){$(A);return}setTimeout(me,10)}vt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Bu=null;function Jy(A){Bu&&Bu(A)}function xm(){ts.stop()}function ym(){ts.start()}const ts=new Ly;ts.setAnimationLoop(Jy),typeof self<"u"&&ts.setContext(self),this.setAnimationLoop=function(A){Bu=A,ae.setAnimationLoop(A),A===null?ts.stop():ts.start()},ae.addEventListener("sessionstart",xm),ae.addEventListener("sessionend",ym),this.render=function(A,B){if(B!==void 0&&B.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;V!==null&&V.renderStart(A,B);const Z=ae.enabled===!0&&ae.isPresenting===!0,j=I!==null&&(k===null||Z)&&I.begin(C,k);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(B),B=ae.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,B,k),w=Q.get(A,T.length),w.init(B),w.state.textureUnits=Be.getTextureUnits(),T.push(w),St.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),B.isArrayCamera?en.setFromArrayCamera(B):$e.setFromProjectionMatrix(St,xi,B.reversedDepth),Pn=this.localClippingEnabled,kt=ee.init(this.clippingPlanes,Pn),M=pe.get(A,x.length),M.init(),x.push(M),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){const Ae=C.xr.getDepthSensingMesh();Ae!==null&&zu(Ae,B,-1/0,C.sortObjects)}zu(A,B,0,C.sortObjects),M.finish(),V!==null&&V.updateLights(w.state.lightsArray),C.sortObjects===!0&&M.sort(ke,yt),Jn=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Jn&&D.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),kt===!0&&ee.beginShadows();const $=w.state.shadowsArray;if(de.render($,A,B),kt===!0&&ee.endShadows(),(j&&I.hasRenderPass())===!1){const Ae=M.opaque,fe=M.transmissive;if(w.setupLights(),B.isArrayCamera){const Me=B.cameras;if(fe.length>0)for(let Pe=0,He=Me.length;Pe<He;Pe++){const Ye=Me[Pe];Mm(Ae,fe,A,Ye)}Jn&&D.render(A);for(let Pe=0,He=Me.length;Pe<He;Pe++){const Ye=Me[Pe];Sm(M,A,Ye,Ye.viewport)}}else fe.length>0&&Mm(Ae,fe,A,B),Jn&&D.render(A),Sm(M,A,B)}k!==null&&L===0&&(Be.updateMultisampleRenderTarget(k),Be.updateRenderTargetMipmap(k)),j&&I.end(C),A.isScene===!0&&A.onAfterRender(C,A,B),ue.resetDefaultState(),U=-1,G=null,T.pop(),T.length>0?(w=T[T.length-1],Be.setTextureUnits(w.state.textureUnits),kt===!0&&ee.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,V!==null&&V.renderEnd()};function zu(A,B,Z,j){if(A.visible===!1)return;if(A.layers.test(B.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(B);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const Ae=B.isArrayCamera?en:$e;if(!A.frustumCulled||A.intersectsFrustum(Ae)){j&&$t.setFromMatrixPosition(A.matrixWorld).applyMatrix4(St);const fe=re.update(A),Me=A.material;Me.visible&&M.push(A,fe,Me,Z,$t.z,null,B)}}else if(A.isMesh||A.isLine||A.isPoints){const Ae=B.isArrayCamera?en:$e;if(!A.frustumCulled||A.intersectsFrustum(Ae)){const fe=re.update(A),Me=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),$t.copy(A.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),$t.copy(fe.boundingSphere.center)),$t.applyMatrix4(A.matrixWorld).applyMatrix4(St)),Array.isArray(Me)){const Pe=fe.groups;for(let He=0,Ye=Pe.length;He<Ye;He++){const Re=Pe[He],qe=Me[Re.materialIndex];qe&&qe.visible&&M.push(A,fe,qe,Z,$t.z,Re,B)}}else Me.visible&&M.push(A,fe,Me,Z,$t.z,null,B)}}}const me=A.children;for(let Ae=0,fe=me.length;Ae<fe;Ae++)zu(me[Ae],B,Z,j)}function Sm(A,B,Z,j){const{opaque:$,transmissive:me,transparent:Ae}=A;w.setupLightsView(Z),kt===!0&&ee.setGlobalState(C.clippingPlanes,Z),j&&ve.viewport(Y.copy(j)),$.length>0&&il($,B,Z),me.length>0&&il(me,B,Z),Ae.length>0&&il(Ae,B,Z),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function Mm(A,B,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[j.id]===void 0){const Re=vt.has("EXT_color_buffer_half_float")||vt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[j.id]=new Hi(1,1,{generateMipmaps:!0,type:Re?Vi:Vn,minFilter:Or,samples:Math.max(4,_t.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}const me=w.state.transmissionRenderTarget[j.id],Ae=j.viewport||Y;me.setSize(Ae.z*C.transmissionResolutionScale,Ae.w*C.transmissionResolutionScale);const fe=C.getRenderTarget(),Me=C.getActiveCubeFace(),Pe=C.getActiveMipmapLevel();C.setRenderTarget(me),C.getClearColor(q),le=C.getClearAlpha(),le<1&&C.setClearColor(16777215,.5),C.clear(),Jn&&D.render(Z);const He=C.toneMapping;C.toneMapping=dr;const Ye=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),w.setupLightsView(j),kt===!0&&ee.setGlobalState(C.clippingPlanes,j),il(A,Z,j),Be.updateMultisampleRenderTarget(me),Be.updateRenderTargetMipmap(me),vt.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let qe=0,It=B.length;qe<It;qe++){const ft=B[qe],{object:ut,geometry:un,material:Ce,group:_n}=ft;if(Ce.side===tr&&ut.layers.test(j.layers)){const tt=Ce.side;Ce.side=bn,Ce.needsUpdate=!0,Em(ut,Z,j,un,Ce,_n),Ce.side=tt,Ce.needsUpdate=!0,Re=!0}}Re===!0&&(Be.updateMultisampleRenderTarget(me),Be.updateRenderTargetMipmap(me))}C.setRenderTarget(fe,Me,Pe),C.setClearColor(q,le),Ye!==void 0&&(j.viewport=Ye),C.toneMapping=He}function il(A,B,Z){const j=B.isScene===!0?B.overrideMaterial:null;for(let $=0,me=A.length;$<me;$++){const Ae=A[$],{object:fe,geometry:Me,group:Pe}=Ae;let He=Ae.material;He.allowOverride===!0&&j!==null&&(He=j),fe.layers.test(Z.layers)&&Em(fe,B,Z,Me,He,Pe)}}function Em(A,B,Z,j,$,me){V!==null&&$.isNodeMaterial&&V.setObject(A,$),A.onBeforeRender(C,B,Z,j,$,me),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(C,B,Z,j,A,me),$.transparent===!0&&$.side===tr&&$.forceSinglePass===!1?($.side=bn,$.needsUpdate=!0,C.renderBufferDirect(Z,B,j,$,A,me),$.side=ws,$.needsUpdate=!0,C.renderBufferDirect(Z,B,j,$,A,me),$.side=tr):C.renderBufferDirect(Z,B,j,$,A,me),A.onAfterRender(C,B,Z,j,$,me)}function wm(A){let B=0;for(const Z of A)Z.texture!==null&&B++;return B}function Oa(A,B,Z){B.isScene!==!0&&(B=Zn);const j=Ue.get(A),$=w.state.lights,me=w.state.shadowsArray,Ae=$.state.version,fe=ne.getParameters(A,$.state,me,B,Z,w.state.lightProbeGridArray),Me=ne.getProgramCacheKey(fe);let Pe=j.programs;j.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?B.environment:null,j.fog=B.fog;const He=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;j.envMap=R.get(A.envMap||j.environment,He),j.envMapRotation=j.environment!==null&&A.envMap===null?B.environmentRotation:A.envMapRotation,Pe===void 0&&(A.addEventListener("dispose",st),Pe=new Map,j.programs=Pe,j.programVariants=new Map);let Ye=Pe.get(Me);if(Ye!==void 0){if(j.currentProgram===Ye&&j.lightsStateVersion===Ae)return bm(A,fe),Ye}else fe.uniforms=ne.getUniforms(A),V!==null&&A.isNodeMaterial&&V.build(A,Z,fe),A.onBeforeCompile(fe,C),Ye=ne.acquireProgram(fe,Me),Pe.set(Me,Ye),j.uniforms=fe.uniforms;const Re=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Re.clippingPlanes=ee.uniform),bm(A,fe),j.needsLights=nS(A),j.lightsStateVersion=Ae,j.needsLights&&(Re.ambientLightColor.value=$.state.ambient,Re.lightProbe.value=$.state.probe,Re.sunLights.value=$.state.sun,Re.sunLightShadows.value=$.state.sunShadow,Re.directionalLights.value=$.state.directional,Re.directionalLightShadows.value=$.state.directionalShadow,Re.spotLights.value=$.state.spot,Re.spotLightShadows.value=$.state.spotShadow,Re.rectAreaLights.value=$.state.rectArea,Re.ltc_1.value=$.state.rectAreaLTC1,Re.ltc_2.value=$.state.rectAreaLTC2,Re.pointLights.value=$.state.point,Re.pointLightShadows.value=$.state.pointShadow,Re.hemisphereLights.value=$.state.hemi,Re.sunShadowMatrix.value=$.state.sunShadowMatrix,Re.sunShadowCascade.value=$.state.sunShadowCascade,Re.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Re.spotLightMatrix.value=$.state.spotLightMatrix,Re.spotLightMap.value=$.state.spotLightMap,Re.pointShadowMatrix.value=$.state.pointShadowMatrix),j.numLightProbeGrids=wm(w.state.lightProbeGridArray),j.currentProgram=Ye,j.uniformsList=null,Ye}function Qy(A,B,Z,j,$){const me=Ue.get(A),Ae=me.currentProgram.id+","+j+","+$;let fe=me.programVariants.get(Ae);return fe===void 0?(fe=Oa(A,B,Z),me.programVariants.set(Ae,fe)):(me.currentProgram=fe,me.uniformsList=null,me.outputColorSpace=j,me.toneMapping=$),fe}function Tm(A){if(A.uniformsList===null){const B=A.currentProgram.getUniforms();A.uniformsList=Ac.seqWithValue(B.seq,A.uniforms)}return A.uniformsList}function bm(A,B){const Z=Ue.get(A);Z.outputColorSpace=B.outputColorSpace,Z.batching=B.batching,Z.batchingColor=B.batchingColor,Z.instancing=B.instancing,Z.instancingColor=B.instancingColor,Z.instancingMorph=B.instancingMorph,Z.skinning=B.skinning,Z.morphTargets=B.morphTargets,Z.morphNormals=B.morphNormals,Z.morphColors=B.morphColors,Z.morphTargetsCount=B.morphTargetsCount,Z.numClippingPlanes=B.numClippingPlanes,Z.numIntersection=B.numClipIntersection,Z.vertexAlphas=B.vertexAlphas,Z.vertexTangents=B.vertexTangents,Z.toneMapping=B.toneMapping}function eS(A,B,Z,j,$){B.isScene!==!0&&(B=Zn),Be.resetTextureUnits();const me=B.fog,Ae=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?B.environment:null,fe=k===null?C.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:Ke.workingColorSpace,Me=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Pe=R.get(j.envMap||Ae,Me),He=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ye=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Re=!!Z.morphAttributes.position,qe=!!Z.morphAttributes.normal,It=!!Z.morphAttributes.color;let ft=dr;j.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(ft=C.toneMapping);const ut=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,un=ut!==void 0?ut.length:0,Ce=Ue.get(j),_n=w.state.lights;if(kt===!0&&(Pn===!0||A!==G)){const Mt=A===G&&j.id===U;ee.setState(j,A,Mt)}let tt=!1,ns=!1;j.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==_n.state.version||$.isBatchedMesh&&Ce.batching===!1||!$.isBatchedMesh&&Ce.batching===!0||$.isBatchedMesh&&Ce.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ce.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ce.instancing===!1||!$.isInstancedMesh&&Ce.instancing===!0||$.isSkinnedMesh&&Ce.skinning===!1||!$.isSkinnedMesh&&Ce.skinning===!0||$.isInstancedMesh&&Ce.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ce.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ce.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ce.instancingMorph===!1&&$.morphTexture!==null||Ce.envMap!==Pe||j.fog===!0&&Ce.fog!==me||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ee.numPlanes||Ce.numIntersection!==ee.numIntersection)||Ce.vertexAlphas!==He||Ce.vertexTangents!==Ye||Ce.morphTargets!==Re||Ce.morphNormals!==qe||Ce.morphColors!==It||Ce.morphTargetsCount!==un||Ce.numLightProbeGrids!==wm(w.state.lightProbeGridArray)?tt=!0:(Ce.outputColorSpace!==fe||Ce.toneMapping!==ft)&&(ns=!0):(tt=!0,Ce.__version=j.version);let dn=Ce.currentProgram;(tt===!0||ns===!0)&&(dn=ns===!0?Qy(j,B,$,fe,ft):Oa(j,B,$),V&&j.isNodeMaterial&&V.onUpdateProgram(j,dn,Ce));let rl=!1,Mr=!1,is=!1;const Ze=dn.getUniforms(),tn=Ce.uniforms;if(ve.useProgram(dn.program)&&(rl=!0,Mr=!0,is=!0),j.id!==U&&(U=j.id,Mr=!0),rl||G!==A){ve.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ze.setValue(H,"projectionMatrix",A.projectionMatrix),Ze.setValue(H,"viewMatrix",A.matrixWorldInverse);const qt=Ze.map.cameraPosition;qt!==void 0&&qt.setValue(H,Ti.setFromMatrixPosition(A.matrixWorld)),_t.logarithmicDepthBuffer&&Ze.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ze.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),G!==A&&(G=A,Mr=!0,is=!0)}if(Ce.needsLights&&(_n.state.sunShadowMap.length>0&&Ze.setValue(H,"sunShadowMap",_n.state.sunShadowMap,Be),_n.state.directionalShadowMap.length>0&&Ze.setValue(H,"directionalShadowMap",_n.state.directionalShadowMap,Be),_n.state.spotShadowMap.length>0&&Ze.setValue(H,"spotShadowMap",_n.state.spotShadowMap,Be),_n.state.pointShadowMap.length>0&&Ze.setValue(H,"pointShadowMap",_n.state.pointShadowMap,Be)),$.isSkinnedMesh){Ze.setOptional(H,$,"bindMatrix"),Ze.setOptional(H,$,"bindMatrixInverse");const Mt=$.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),Ze.setValue(H,"boneTexture",Mt.boneTexture,Be))}$.isBatchedMesh&&(Ze.setOptional(H,$,"batchingTexture"),Ze.setValue(H,"batchingTexture",$._matricesTexture,Be),Ze.setOptional(H,$,"batchingIdTexture"),Ze.setValue(H,"batchingIdTexture",$._indirectTexture,Be),Ze.setOptional(H,$,"batchingColorTexture"),$._colorsTexture!==null&&Ze.setValue(H,"batchingColorTexture",$._colorsTexture,Be));const ui=Z.morphAttributes;if((ui.position!==void 0||ui.normal!==void 0||ui.color!==void 0)&&te.update($,Z,dn),(Mr||Ce.receiveShadow!==$.receiveShadow)&&(Ce.receiveShadow=$.receiveShadow,Ze.setValue(H,"receiveShadow",$.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&B.environment!==null&&(tn.envMapIntensity.value=B.environmentIntensity),tn.dfgLUT!==void 0&&(tn.dfgLUT.value=FC()),Mr){if(Ze.setValue(H,"toneMappingExposure",C.toneMappingExposure),Ce.needsLights&&tS(tn,is),me&&j.fog===!0&&ce.refreshFogUniforms(tn,me),ce.refreshMaterialUniforms(tn,j,_e,we,w.state.transmissionRenderTarget[A.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){const Mt=E;let qt=0;for(const ji of w.state.lightProbeGridArray)ji.texture!==null&&(Mt.textures[qt]=ji.texture,Mt.min[qt]=ji.boundingBox.min,Mt.max[qt]=ji.boundingBox.max,Mt.resolution[qt]=ji.resolution,qt++);for(const ji in Mt)Mt[ji].length=qt;tn.probesSH.value=Mt.textures,tn.probesMin.value=Mt.min,tn.probesMax.value=Mt.max,tn.probesResolution.value=Mt.resolution}Ac.upload(H,Tm(Ce),tn,Be)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(Ac.upload(H,Tm(Ce),tn,Be),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ze.setValue(H,"center",$.center),Ze.setValue(H,"modelViewMatrix",$.modelViewMatrix),Ze.setValue(H,"normalMatrix",$.normalMatrix),Ze.setValue(H,"modelMatrix",$.matrixWorld),j.uniformsGroups!==void 0){const Mt=j.uniformsGroups;for(let qt=0,ji=Mt.length;qt<ji;qt++){const Rm=Mt[qt];Ne.update(Rm,dn),Ne.bind(Rm,dn)}}return dn}function tS(A,B){A.ambientLightColor.needsUpdate=B,A.lightProbe.needsUpdate=B,A.sunLights.needsUpdate=B,A.sunLightShadows.needsUpdate=B,A.directionalLights.needsUpdate=B,A.directionalLightShadows.needsUpdate=B,A.pointLights.needsUpdate=B,A.pointLightShadows.needsUpdate=B,A.spotLights.needsUpdate=B,A.spotLightShadows.needsUpdate=B,A.rectAreaLights.needsUpdate=B,A.hemisphereLights.needsUpdate=B}function nS(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return k},this.setRenderTargetTextures=function(A,B,Z){const j=Ue.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ue.get(A.texture).__webglTexture=B,Ue.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Z,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,B){const Z=Ue.get(A);Z.__webglFramebuffer=B,Z.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(A,B=0,Z=0){k=A,K=B,L=Z;let j=null,$=!1,me=!1;if(A){const fe=Ue.get(A);if(fe.__useDefaultFramebuffer!==void 0){ve.bindFramebuffer(H.FRAMEBUFFER,fe.__webglFramebuffer),Y.copy(A.viewport),ie.copy(A.scissor),be=A.scissorTest,ve.viewport(Y),ve.scissor(ie),ve.setScissorTest(be),U=-1;return}else if(fe.__webglFramebuffer===void 0)Be.setupRenderTarget(A);else if(fe.__hasExternalTextures)Be.rebindTextures(A,Ue.get(A.texture).__webglTexture,Ue.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const He=A.depthTexture;if(fe.__boundDepthTexture!==He){if(He!==null&&Ue.has(He)&&(A.width!==He.image.width||A.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(A)}}const Me=A.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(me=!0);const Pe=Ue.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Pe[B])?j=Pe[B][Z]:j=Pe[B],$=!0):A.samples>0&&Be.useMultisampledRTT(A)===!1?j=Ue.get(A).__webglMultisampledFramebuffer:Array.isArray(Pe)?j=Pe[Z]:j=Pe,Y.copy(A.viewport),ie.copy(A.scissor),be=A.scissorTest}else Y.copy(Ie).multiplyScalar(_e).floor(),ie.copy(rt).multiplyScalar(_e).floor(),be=ct;if(Z!==0&&(j=z),ve.bindFramebuffer(H.FRAMEBUFFER,j)&&ve.drawBuffers(A,j),ve.viewport(Y),ve.scissor(ie),ve.setScissorTest(be),$){const fe=Ue.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+B,fe.__webglTexture,Z)}else if(me){const fe=B;for(let Me=0;Me<A.textures.length;Me++){const Pe=Ue.get(A.textures[Me]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Me,Pe.__webglTexture,Z,fe)}}else if(A!==null&&Z!==0){const fe=Ue.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,fe.__webglTexture,Z)}U=-1};function Am(A){const B=Ue.get(A);return(B.__readFormat!==A.format||B.__readType!==A.type)&&(B.__readFormat=A.format,B.__readType=A.type,B.__formatReadable=_t.textureFormatReadable(A.format),B.__typeReadable=_t.textureTypeReadable(A.type)),B}this.readRenderTargetPixels=function(A,B,Z,j,$,me,Ae,fe=0){if(!(A&&A.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ae!==void 0&&(Me=Me[Ae],Array.isArray(Me)&&(Me=Me[0])),Me){ve.bindFramebuffer(H.FRAMEBUFFER,Me);try{const Pe=A.textures[fe],He=Pe.format,Ye=Pe.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+fe);const Re=Am(Pe);if(Re.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=A.width-j&&Z>=0&&Z<=A.height-$&&H.readPixels(B,Z,j,$,oe.convert(He),oe.convert(Ye),me)}finally{const Pe=k!==null?Ue.get(k).__webglFramebuffer:null;ve.bindFramebuffer(H.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(A,B,Z,j,$,me,Ae,fe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Ae!==void 0&&(Me=Me[Ae],Array.isArray(Me)&&(Me=Me[0])),Me)if(B>=0&&B<=A.width-j&&Z>=0&&Z<=A.height-$){ve.bindFramebuffer(H.FRAMEBUFFER,Me);const Pe=A.textures[fe],He=Pe.format,Ye=Pe.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+fe);const Re=Am(Pe);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const qe=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,qe),H.bufferData(H.PIXEL_PACK_BUFFER,me.byteLength,H.STREAM_READ),H.readPixels(B,Z,j,$,oe.convert(He),oe.convert(Ye),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);const It=k!==null?Ue.get(k).__webglFramebuffer:null;ve.bindFramebuffer(H.FRAMEBUFFER,It);const ft=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Jw(H,ft,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,qe),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,me),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(qe),H.deleteSync(ft),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,B=null,Z=0){const j=Math.pow(2,-Z),$=Math.floor(A.image.width*j),me=Math.floor(A.image.height*j),Ae=B!==null?B.x:0,fe=B!==null?B.y:0;Be.setTexture2D(A,0),H.copyTexSubImage2D(H.TEXTURE_2D,Z,0,0,Ae,fe,$,me),ve.unbindTexture()},this.copyTextureToTexture=function(A,B,Z=null,j=null,$=0,me=0){let Ae,fe,Me,Pe,He,Ye,Re,qe,It;const ft=A.isCompressedTexture?A.mipmaps[me]:A.image;if(Z!==null)Ae=Z.max.x-Z.min.x,fe=Z.max.y-Z.min.y,Me=Z.isBox3?Z.max.z-Z.min.z:1,Pe=Z.min.x,He=Z.min.y,Ye=Z.isBox3?Z.min.z:0;else{const Ze=Math.pow(2,-$);Ae=Math.floor(ft.width*Ze),fe=Math.floor(ft.height*Ze),A.isDataArrayTexture?Me=ft.depth:A.isData3DTexture?Me=Math.floor(ft.depth*Ze):Me=1,Pe=0,He=0,Ye=0}j!==null?(Re=j.x,qe=j.y,It=j.z):(Re=0,qe=0,It=0);const ut=oe.convert(B.format),un=oe.convert(B.type);let Ce;B.isData3DTexture?(Be.setTexture3D(B,0),Ce=H.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(Be.setTexture2DArray(B,0),Ce=H.TEXTURE_2D_ARRAY):(Be.setTexture2D(B,0),Ce=H.TEXTURE_2D),ve.activeTexture(H.TEXTURE0),ve.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,B.flipY),ve.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),ve.pixelStorei(H.UNPACK_ALIGNMENT,B.unpackAlignment);const _n=ve.getParameter(H.UNPACK_ROW_LENGTH),tt=ve.getParameter(H.UNPACK_IMAGE_HEIGHT),ns=ve.getParameter(H.UNPACK_SKIP_PIXELS),dn=ve.getParameter(H.UNPACK_SKIP_ROWS),rl=ve.getParameter(H.UNPACK_SKIP_IMAGES);ve.pixelStorei(H.UNPACK_ROW_LENGTH,ft.width),ve.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ft.height),ve.pixelStorei(H.UNPACK_SKIP_PIXELS,Pe),ve.pixelStorei(H.UNPACK_SKIP_ROWS,He),ve.pixelStorei(H.UNPACK_SKIP_IMAGES,Ye);const Mr=A.isDataArrayTexture||A.isData3DTexture,is=B.isDataArrayTexture||B.isData3DTexture;if(A.isDepthTexture){const Ze=Ue.get(A),tn=Ue.get(B),ui=Ue.get(Ze.__renderTarget),Mt=Ue.get(tn.__renderTarget);ve.bindFramebuffer(H.READ_FRAMEBUFFER,ui.__webglFramebuffer),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let qt=0;qt<Me;qt++)Mr&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ue.get(A).__webglTexture,$,Ye+qt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ue.get(B).__webglTexture,me,It+qt)),H.blitFramebuffer(Pe,He,Pe+Ae,He+fe,Re,qe,Re+Ae,qe+fe,H.DEPTH_BUFFER_BIT,H.NEAREST);ve.bindFramebuffer(H.READ_FRAMEBUFFER,null),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if($!==0||A.isRenderTargetTexture||Ue.has(A)){const Ze=Ue.get(A),tn=Ue.get(B);ve.bindFramebuffer(H.READ_FRAMEBUFFER,P),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,W);for(let ui=0;ui<Me;ui++)Mr?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ze.__webglTexture,$,Ye+ui):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ze.__webglTexture,$),is?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,tn.__webglTexture,me,It+ui):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,tn.__webglTexture,me),$!==0?H.blitFramebuffer(Pe,He,Pe+Ae,He+fe,Re,qe,Re+Ae,qe+fe,H.COLOR_BUFFER_BIT,H.NEAREST):is?H.copyTexSubImage3D(Ce,me,Re,qe,It+ui,Pe,He,Ae,fe):H.copyTexSubImage2D(Ce,me,Re,qe,Pe,He,Ae,fe);ve.bindFramebuffer(H.READ_FRAMEBUFFER,null),ve.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else is?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(Ce,me,Re,qe,It,Ae,fe,Me,ut,un,ft.data):B.isCompressedArrayTexture?H.compressedTexSubImage3D(Ce,me,Re,qe,It,Ae,fe,Me,ut,ft.data):H.texSubImage3D(Ce,me,Re,qe,It,Ae,fe,Me,ut,un,ft):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,me,Re,qe,Ae,fe,ut,un,ft.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,me,Re,qe,ft.width,ft.height,ut,ft.data):H.texSubImage2D(H.TEXTURE_2D,me,Re,qe,Ae,fe,ut,un,ft);ve.pixelStorei(H.UNPACK_ROW_LENGTH,_n),ve.pixelStorei(H.UNPACK_IMAGE_HEIGHT,tt),ve.pixelStorei(H.UNPACK_SKIP_PIXELS,ns),ve.pixelStorei(H.UNPACK_SKIP_ROWS,dn),ve.pixelStorei(H.UNPACK_SKIP_IMAGES,rl),me===0&&B.generateMipmaps===!0&&B.mipmapsAutoUpdate===!0&&H.generateMipmap(Ce),ve.unbindTexture()},this.initRenderTarget=function(A){Ue.get(A).__webglFramebuffer===void 0&&Be.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Be.setTextureCube(A,0):A.isData3DTexture?Be.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Be.setTexture2DArray(A,0):Be.setTexture2D(A,0),ve.unbindTexture()},this.resetState=function(){K=0,L=0,k=null,ve.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),n.unpackColorSpace=Ke._getUnpackColorSpace()}}const ov={type:"change"},dm={type:"start"},Vy={type:"end"},nc=new Qo,lv=new er,kC=Math.cos(70*n1.DEG2RAD),zt=new N,Nn=2*Math.PI,nt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Zd=1e-6;class Wy extends V1{constructor(e,n=null){super(e,n),this.state=nt.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:va.ROTATE,MIDDLE:va.DOLLY,RIGHT:va.PAN},this.touches={ONE:la.ROTATE,TWO:la.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Wi,this._lastTargetPosition=new N,this._quat=new Wi().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new F0,this._sphericalDelta=new F0,this._scale=1,this._panOffset=new N,this._rotateStart=new Le,this._rotateEnd=new Le,this._rotateDelta=new Le,this._panStart=new Le,this._panEnd=new Le,this._panDelta=new Le,this._dollyStart=new Le,this._dollyEnd=new Le,this._dollyDelta=new Le,this._dollyDirection=new N,this._mouse=new Le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=zC.bind(this),this._onPointerDown=BC.bind(this),this._onPointerUp=HC.bind(this),this._onContextMenu=YC.bind(this),this._onMouseWheel=WC.bind(this),this._onKeyDown=jC.bind(this),this._onTouchStart=XC.bind(this),this._onTouchMove=$C.bind(this),this._onMouseDown=GC.bind(this),this._onMouseMove=VC.bind(this),this._interceptControlDown=qC.bind(this),this._interceptControlUp=KC.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=nt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(ov),this.update(),this.state=nt.NONE}pan(e,n){this._pan(e,n),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const n=this.object.position;zt.copy(n).sub(this.target),zt.applyQuaternion(this._quat),this._spherical.setFromVector3(zt),this.autoRotate&&this.state===nt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Nn:i>Math.PI&&(i-=Nn),r<-Math.PI?r+=Nn:r>Math.PI&&(r-=Nn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(zt.setFromSpherical(this._spherical),zt.applyQuaternion(this._quatInverse),n.copy(this.target).add(zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=zt.length();a=this._clampDistance(o*this._scale);const l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),s=!!l}else if(this.object.isOrthographicCamera){const o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=l!==this.object.zoom;const c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(nc.origin.copy(this.object.position),nc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(nc.direction))<kC?this.object.lookAt(this.target):(lv.setFromNormalAndCoplanarPoint(this.object.up,this.target),nc.intersectPlane(lv,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Zd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Zd||this._lastTargetPosition.distanceToSquared(this.target)>Zd?(this.dispatchEvent(ov),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Nn/60*this.autoRotateSpeed*e:Nn/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){zt.setFromMatrixColumn(n,0),zt.multiplyScalar(-e),this._panOffset.add(zt)}_panUp(e,n){this.screenSpacePanning===!0?zt.setFromMatrixColumn(n,1):(zt.setFromMatrixColumn(n,0),zt.crossVectors(this.object.up,zt)),zt.multiplyScalar(e),this._panOffset.add(zt)}_pan(e,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;zt.copy(r).sub(this.target);let s=zt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*n*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=n-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Nn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Nn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Nn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+n.x)*.5,o=(e.pageY+n.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new Le,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function BC(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function zC(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function HC(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Vy),this.state=nt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function GC(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case va.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=nt.DOLLY;break;case va.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=nt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=nt.ROTATE}break;case va.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=nt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=nt.PAN}break;default:this.state=nt.NONE}this.state!==nt.NONE&&this.dispatchEvent(dm)}function VC(t){switch(this.state){case nt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case nt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case nt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function WC(t){this.enabled===!1||this.enableZoom===!1||this.state!==nt.NONE||(t.preventDefault(),this.dispatchEvent(dm),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(Vy))}function jC(t){this.enabled!==!1&&this._handleKeyDown(t)}function XC(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case la.ROTATE:if(this.enableRotate===!1){this.state=nt.NONE;break}this._handleTouchStartRotate(t),this.state=nt.TOUCH_ROTATE;break;case la.PAN:if(this.enablePan===!1){this.state=nt.NONE;break}this._handleTouchStartPan(t),this.state=nt.TOUCH_PAN;break;default:this.state=nt.NONE}break;case 2:switch(this.touches.TWO){case la.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=nt.TOUCH_DOLLY_PAN;break;case la.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=nt.TOUCH_DOLLY_ROTATE;break;default:this.state=nt.NONE}break;default:this.state=nt.NONE}this.state!==nt.NONE&&this.dispatchEvent(dm)}function $C(t){switch(this._trackPointer(t),this.state){case nt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case nt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case nt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case nt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=nt.NONE}}function YC(t){this.enabled!==!1&&t.preventDefault()}function qC(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function KC(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const ZC=7292115e-11;let ic=null,cv=-1;function JC(){const t=O.state;if(!t)return 0;if(!O.settings.smooth||t.paused)return t.t;const e=t.lagging?t.warp_achieved:t.warp,n=Math.min(.25,Math.max(0,(performance.now()-O.recvAt)/1e3));return t.t+n*e}function ku(){const t=performance.now();if(ic&&t-cv<4)return ic;cv=t;const e=O.state,n=wt("orbit.r_eci"),i=wt("orbit.v_eci"),r=wt("att.q_bi"),s=wt("att.w_b"),a=wt("env.sun_eci"),o={t:(e==null?void 0:e.t)??0,r:new N,v:new N,q:new Wi,gmst:Ee("env.gmst")||0,sunEci:new N(1,0,0),sunB:new N(1,0,0),nadirB:new N(0,0,1),velB:new N(1,0,0),ok:!1};if(!e||!n||!i||!r||!a||!r.every(isFinite)||!n.every(isFinite))return ic=o,o;const l=JC();o.t=l;const c=l-Ee("orbit.t_state"),h=new N(n[0],n[1],n[2]),d=new N(i[0],i[1],i[2]);if(isFinite(c)&&Math.abs(c)<30){const y=h.clone().multiplyScalar(-3986004418e5/h.lengthSq()/h.length());o.r.copy(h).addScaledVector(d,c).addScaledVector(y,.5*c*c),o.v.copy(d).addScaledVector(y,c)}else o.r.copy(h),o.v.copy(d);o.q.set(r[1],r[2],r[3],r[0]);const u=l-e.t;if(s&&s.every(isFinite)&&u>0){const y=new N(s[0],s[1],s[2]),v=y.length()*u;v>1e-9&&o.q.multiply(new Wi().setFromAxisAngle(y.normalize(),v))}o.q.normalize();const f=e.t-(e.met%1+1)%1;o.gmst=(Ee("env.gmst")||0)+ZC*(l-f);const g=o.q.clone().invert();return o.sunEci.set(a[0],a[1],a[2]).normalize(),o.sunB.copy(o.sunEci).applyQuaternion(g),o.nadirB.copy(o.r).negate().normalize().applyQuaternion(g),o.velB.copy(o.v).normalize().applyQuaternion(g),o.ok=!0,ic=o,o}function jy(t){var g;const e=(g=O.slow)==null?void 0:g.gs;if(!e||!t.ok)return null;const n=6378137,i=1/298.257223563,r=i*(2-i),s=Math.sin(e.lat),a=Math.cos(e.lat),o=n/Math.sqrt(1-r*s*s),l=(o+e.alt)*a*Math.cos(e.lon),c=(o+e.alt)*a*Math.sin(e.lon),h=(o*(1-r)+e.alt)*s,d=Math.cos(t.gmst),u=Math.sin(t.gmst);return new N(d*l-u*c,u*l+d*c,h).sub(t.r).applyQuaternion(t.q.clone().invert())}const Jd=10;class hm{constructor(e=5){this.group=new on,this.a=new N,this.b=new N,this.phase=0;const n=new ht().setFromPoints([new N,new N(1,0,0)]);this.line=new xr(n,new $n({color:8116367,transparent:!0,opacity:.9,depthTest:!1})),this.line.renderOrder=8;const i=()=>{const r=new ht;return r.setAttribute("position",new An(new Float32Array(Jd*3),3)),r};this.dl=new _s(i(),new or({color:8255999,size:e,sizeAttenuation:!1,depthTest:!1,transparent:!0})),this.ul=new _s(i(),new or({color:16757575,size:e,sizeAttenuation:!1,depthTest:!1,transparent:!0})),this.dl.renderOrder=this.ul.renderOrder=9,this.group.add(this.line,this.dl,this.ul),this.group.visible=!1}update(e,n,i){var g;const r=Ee("gs.in_view")>.5;if(this.group.visible=r,!r)return;this.a.copy(e),this.b.copy(n);const s=this.line.geometry.getAttribute("position");s.setXYZ(0,e.x,e.y,e.z),s.setXYZ(1,n.x,n.y,n.z),s.needsUpdate=!0,this.line.geometry.computeBoundingSphere();const a=Ee("comms.margin"),o=((g=O.params.get("limits.margin_min"))==null?void 0:g.value)??0,l=Ee("comms.link_up")>.5,c=!l||a<o?16739179:a<o+3?16757575:8116367;this.line.material.color.setHex(c);const h=O.settings.linkFx,d=h&&l&&Ee("comms.tx_frac")>.05,u=h&&Ee("comms.ul_ok")>.5;this.dl.visible=d,this.ul.visible=u,this.phase=(this.phase+i*.5)%1;const f=(y,v,p)=>{const _=y.geometry.getAttribute("position");for(let S=0;S<Jd;S++){const E=(S/Jd+this.phase)%1;_.setXYZ(S,v.x+(p.x-v.x)*E,v.y+(p.y-v.y)*E,v.z+(p.z-v.z)*E)}_.needsUpdate=!0,y.geometry.computeBoundingSphere()};d&&f(this.dl,this.a,this.b),u&&f(this.ul,this.b,this.a)}}function Xy(){var n;const t=Ee("comms.margin"),e=((n=O.params.get("limits.margin_min"))==null?void 0:n.value)??0;return Ee("comms.link_up")<.5||t<e?"#ff6b6b":t<e+3?"#ffb347":"#7bd88f"}const QC="modulepreload",eP=function(t){return"/"+t},uv={},tP=function(e,n,i){let r=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),o=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));r=Promise.allSettled(n.map(l=>{if(l=eP(l),l in uv)return;uv[l]=!0;const c=l.endsWith(".css"),h=c?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${l}"]${h}`))return;const d=document.createElement("link");if(d.rel=c?"stylesheet":QC,c||(d.as="script"),d.crossOrigin="",d.href=l,o&&d.setAttribute("nonce",o),document.head.appendChild(d),c)return new Promise((u,f)=>{d.addEventListener("load",u),d.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${l}`)))})}))}function s(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return r.then(a=>{for(const o of a||[])o.status==="rejected"&&s(o.reason);return e().catch(s)})};function nP(t){return t}function iP(t){if(t==null)return nP;var e,n,i=t.scale[0],r=t.scale[1],s=t.translate[0],a=t.translate[1];return function(o,l){l||(e=n=0);var c=2,h=o.length,d=new Array(h);for(d[0]=(e+=o[0])*i+s,d[1]=(n+=o[1])*r+a;c<h;)d[c]=o[c],++c;return d}}function rP(t,e){for(var n,i=t.length,r=i-e;r<--i;)n=t[r],t[r++]=t[i],t[i]=n}function sP(t,e){return typeof e=="string"&&(e=t.objects[e]),e.type==="GeometryCollection"?{type:"FeatureCollection",features:e.geometries.map(function(n){return dv(t,n)})}:dv(t,e)}function dv(t,e){var n=e.id,i=e.bbox,r=e.properties==null?{}:e.properties,s=$y(t,e);return n==null&&i==null?{type:"Feature",properties:r,geometry:s}:i==null?{type:"Feature",id:n,properties:r,geometry:s}:{type:"Feature",id:n,bbox:i,properties:r,geometry:s}}function $y(t,e){var n=iP(t.transform),i=t.arcs;function r(h,d){d.length&&d.pop();for(var u=i[h<0?~h:h],f=0,g=u.length;f<g;++f)d.push(n(u[f],f));h<0&&rP(d,g)}function s(h){return n(h)}function a(h){for(var d=[],u=0,f=h.length;u<f;++u)r(h[u],d);return d.length<2&&d.push(d[0]),d}function o(h){for(var d=a(h);d.length<4;)d.push(d[0]);return d}function l(h){return h.map(o)}function c(h){var d=h.type,u;switch(d){case"GeometryCollection":return{type:d,geometries:h.geometries.map(c)};case"Point":u=s(h.coordinates);break;case"MultiPoint":u=h.coordinates.map(s);break;case"LineString":u=a(h.arcs);break;case"MultiLineString":u=h.arcs.map(a);break;case"Polygon":u=l(h.arcs);break;case"MultiPolygon":u=h.arcs.map(l);break;default:return null}return{type:d,coordinates:u}}return c(e)}function aP(t,e){var n={},i={},r={},s=[],a=-1;e.forEach(function(c,h){var d=t.arcs[c<0?~c:c],u;d.length<3&&!d[1][0]&&!d[1][1]&&(u=e[++a],e[a]=c,e[h]=u)}),e.forEach(function(c){var h=o(c),d=h[0],u=h[1],f,g;if(f=r[d])if(delete r[f.end],f.push(c),f.end=u,g=i[u]){delete i[g.start];var y=g===f?f:f.concat(g);i[y.start=f.start]=r[y.end=g.end]=y}else i[f.start]=r[f.end]=f;else if(f=i[u])if(delete i[f.start],f.unshift(c),f.start=d,g=r[d]){delete r[g.end];var v=g===f?f:g.concat(f);i[v.start=g.start]=r[v.end=f.end]=v}else i[f.start]=r[f.end]=f;else f=[c],i[f.start=d]=r[f.end=u]=f});function o(c){var h=t.arcs[c<0?~c:c],d=h[0],u;return t.transform?(u=[0,0],h.forEach(function(f){u[0]+=f[0],u[1]+=f[1]})):u=h[h.length-1],c<0?[u,d]:[d,u]}function l(c,h){for(var d in c){var u=c[d];delete h[u.start],delete u.start,delete u.end,u.forEach(function(f){n[f<0?~f:f]=1}),s.push(u)}}return l(r,i),l(i,r),e.forEach(function(c){n[c<0?~c:c]||s.push([c])}),s}function hv(t){return $y(t,oP.apply(this,arguments))}function oP(t,e,n){var i,r,s;if(arguments.length>1)i=lP(t,e,n);else for(r=0,i=new Array(s=t.arcs.length);r<s;++r)i[r]=r;return{type:"MultiLineString",arcs:aP(t,i)}}function lP(t,e,n){var i=[],r=[],s;function a(d){var u=d<0?~d:d;(r[u]||(r[u]=[])).push({i:d,g:s})}function o(d){d.forEach(a)}function l(d){d.forEach(o)}function c(d){d.forEach(l)}function h(d){switch(s=d,d.type){case"GeometryCollection":d.geometries.forEach(h);break;case"LineString":o(d.arcs);break;case"MultiLineString":case"Polygon":l(d.arcs);break;case"MultiPolygon":c(d.arcs);break}}return h(e),r.forEach(n==null?function(d){i.push(d[0].i)}:function(d){n(d[0].g,d[d.length-1].g)&&i.push(d[0].i)}),i}const rn=6378.137;async function cP(){const n=document.createElement("canvas");n.width=4096,n.height=2048;const i=n.getContext("2d"),r=i.createLinearGradient(0,0,0,2048);r.addColorStop(0,"#10283a"),r.addColorStop(.5,"#15364d"),r.addColorStop(1,"#10283a"),i.fillStyle=r,i.fillRect(0,0,4096,2048);const s=o=>(o+180)/360*4096,a=o=>(90-o)/180*2048;i.lineWidth=1;for(let o=-180;o<=180;o+=15)i.strokeStyle=o===0?"rgba(120,170,190,0.35)":"rgba(90,140,160,0.13)",i.beginPath(),i.moveTo(s(o),0),i.lineTo(s(o),2048),i.stroke();for(let o=-75;o<=75;o+=15)i.strokeStyle=o===0?"rgba(120,170,190,0.35)":"rgba(90,140,160,0.13)",i.beginPath(),i.moveTo(0,a(o)),i.lineTo(4096,a(o)),i.stroke();try{const o=(await tP(async()=>{const{default:g}=await import("./countries-50m-DSKO3Yzx.js");return{default:g}},[])).default,l=o.objects.countries,c=sP(o,o.objects.land),h=g=>{let y=null;g.forEach(([v,p],_)=>{_===0||y!==null&&Math.abs(v-y)>180?i.moveTo(s(v),a(p)):i.lineTo(s(v),a(p)),y=v})};i.fillStyle="#3a6458",i.beginPath();const d="features"in c?c.features:[c];for(const g of d){const y=g.geometry;if(!y)continue;const v=y.type==="Polygon"?[y.coordinates]:y.type==="MultiPolygon"?y.coordinates:[];for(const p of v)for(const _ of p)h(_),i.closePath()}i.fill("evenodd");const u=hv(o,l,(g,y)=>g!==y);i.strokeStyle="rgba(140,190,180,0.28)",i.lineWidth=1.2,i.beginPath();for(const g of u.coordinates)h(g);i.stroke();const f=hv(o,l,(g,y)=>g===y);i.strokeStyle="rgba(150,215,205,0.55)",i.lineWidth=1.6,i.beginPath();for(const g of f.coordinates)h(g);i.stroke()}catch(o){console.warn("world-atlas not available, plain globe",o)}return n}const Qd=`
varying vec2 vUv;
varying vec3 vNormalW;
void main() {
  vUv = uv;
  vNormalW = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,uP=`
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
}`,dP=`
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
}`,eh={day:"Daylight_topo_10800x5400.jpg",night:"BlackMarble_3600x1800.jpg",clouds:"cloud_combined_2048x1024.jpg"};let co=4096;function hP(t){co=Math.max(1024,Math.min(t,8192))}const Ii={state:"idle",missing:[]};let th=null;function nh(t){return new Promise(e=>{const n=new Image;n.onload=()=>{let i=n;if(n.width>co||n.height>co){const s=Math.min(co/n.width,co/n.height),a=document.createElement("canvas");a.width=Math.floor(n.width*s),a.height=Math.floor(n.height*s),a.getContext("2d").drawImage(n,0,0,a.width,a.height),i=a}const r=new Qt(i);r.colorSpace=Vt,r.anisotropy=8,r.needsUpdate=!0,e(r)},n.onerror=()=>{Ii.missing.push(t),e(null)},n.src=`/textures/${t}`})}function fP(){return th||(Ii.state="loading",th=Promise.all([nh(eh.day),nh(eh.night),nh(eh.clouds)]).then(([t,e,n])=>(Ii.state=t?"ok":"missing",{day:t,night:e,clouds:n}))),th}const pP=`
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
}`,mP=`
uniform sampler2D cloudMap;
uniform vec3 sunDir;
varying vec2 vUv;
varying vec3 vNormalW;
void main() {
  float c = texture2D(cloudMap, vUv).r;
  float d = dot(normalize(vNormalW), normalize(sunDir));
  float lit = 0.04 + 0.96 * smoothstep(-0.12, 0.25, d);
  gl_FragColor = vec4(vec3(lit), c * 0.92);
}`,gP=`
uniform vec3 sunDir;
varying vec3 vNormalW;
varying vec3 vView;
void main() {
  float f = pow(1.0 - max(dot(normalize(vNormalW), normalize(vView)), 0.0), 2.2);
  float lit = smoothstep(-0.25, 0.4, dot(normalize(vNormalW), normalize(sunDir)));
  gl_FragColor = vec4(vec3(0.35, 0.62, 1.0) * f * lit, f * lit * 0.85);
}`;let ih=null;function vP(){if(ih)return ih;const t=new Qt;return t.colorSpace=Vt,t.anisotropy=8,cP().then(e=>{t.image=e,t.needsUpdate=!0}),ih=t,t}function _P(t,e=3e3,n=1.6){let i=7;const r=()=>(i=i*16807%2147483647)/2147483647,s=new Float32Array(e*3),a=new Float32Array(e*3);for(let l=0;l<e;l++){const c=r()*2-1,h=r()*Math.PI*2,d=Math.sqrt(1-c*c);s.set([t*d*Math.cos(h),t*d*Math.sin(h),t*c],l*3);const u=.25+.75*r()**3;a.set([u*.9,u*.95,u],l*3)}const o=new ht;return o.setAttribute("position",new An(s,3)),o.setAttribute("color",new An(a,3)),new _s(o,new or({size:n,sizeAttenuation:!1,vertexColors:!0}))}function Yy(){const t=new on,e=new on;t.add(e);const n={value:new N(1,0,0)},i=vP(),r=new ca(rn,160,80);r.rotateX(Math.PI/2);const s=new si({uniforms:{map:{value:i},sunDir:n},vertexShader:Qd,fragmentShader:uP}),a=new Ct(r,s);e.add(a);const o=new Ct(new ca(rn*1.025,96,48),new si({uniforms:{sunDir:n},vertexShader:fv,fragmentShader:dP,transparent:!0,blending:Qc,side:bn,depthWrite:!1}));t.add(o);let l=null,c={realistic:!1,clouds:!0};const h=()=>{const u=c.realistic&&!!l;a.material=u?l.mat:s,l&&(l.clouds.visible=u&&c.clouds&&!!l.clouds.material.uniforms.cloudMap.value,l.haze.visible=u)};return{root:t,ecef:e,setSun:u=>n.value.copy(u).normalize(),setLook:(u,f)=>{c={realistic:u,clouds:f},u&&!l&&fP().then(g=>{if(!g.day||l)return;const y=new si({uniforms:{dayMap:{value:g.day},nightMap:{value:g.night},hasNight:{value:g.night?1:0},sunDir:n},vertexShader:Qd,fragmentShader:pP}),v=new ca(rn*1.006,128,64);v.rotateX(Math.PI/2);const p=new Ct(v,new si({uniforms:{cloudMap:{value:g.clouds},sunDir:n},vertexShader:Qd,fragmentShader:mP,transparent:!0,depthWrite:!1}));e.add(p);const _=new Ct(new ca(rn*1.012,96,48),new si({uniforms:{sunDir:n},vertexShader:fv,fragmentShader:gP,transparent:!0,blending:Qc,depthWrite:!1}));t.add(_),l={mat:y,clouds:p,haze:_},h()}),h()}}}function pv(t,e,n=rn){return new N(n*Math.cos(t)*Math.cos(e),n*Math.cos(t)*Math.sin(e),n*Math.sin(t))}function lr(t,e="#c9d4da",n=13){const i=document.createElement("canvas"),r=i.getContext("2d"),s=`${n*2}px "JetBrains Mono", Consolas, ui-monospace, monospace`;r.font=s;const a=Math.ceil(r.measureText(t).width)+12;i.width=a,i.height=n*2+10,r.font=s,r.fillStyle=e,r.textBaseline="middle",r.fillText(t,6,i.height/2);const o=new el(i);o.colorSpace=Vt;const l=new lu(new Wo({map:o,depthTest:!1,transparent:!0,sizeAttenuation:!1})),c=.032*(n/13);return l.scale.set(c*i.width/i.height,c,1),l.center.set(-.08,.5),l.renderOrder=10,l}function Xs(t,e=1,n=!1){const i=new ht;i.setAttribute("position",new An(new Float32Array(3*2048),3)),i.setDrawRange(0,0);const r=n?new Uu({color:t,dashSize:120,gapSize:90,transparent:!0,opacity:e}):new $n({color:t,transparent:e<1,opacity:e});return new xr(i,r)}function $s(t,e){const n=t.geometry.getAttribute("position"),i=Math.min(e.length,n.count);for(let r=0;r<i;r++)n.setXYZ(r,e[r].x,e[r].y,e[r].z);n.needsUpdate=!0,t.geometry.setDrawRange(0,i),t.geometry.computeBoundingSphere(),t.material instanceof Uu&&t.computeLineDistances()}function xP(){let t=7;const e=()=>(t=t*16807%2147483647)/2147483647,n=3e3,i=new Float32Array(n*3),r=new Float32Array(n*3);for(let a=0;a<n;a++){const o=e()*2-1,l=e()*Math.PI*2,c=9e5,h=Math.sqrt(1-o*o);i.set([c*h*Math.cos(l),c*h*Math.sin(l),c*o],a*3);const d=.25+.75*e()**3;r.set([d*.9,d*.95,d],a*3)}const s=new ht;return s.setAttribute("position",new An(i,3)),s.setAttribute("color",new An(r,3)),new _s(s,new or({size:1.6,sizeAttenuation:!1,vertexColors:!0}))}class yP{constructor(e){this.scene=new sm,this.camera=new Gn(40,1,1,3e6),this.follow=!1,this.gsCircle=Xs(16757575,.75),this.trackPast=Xs(5951974,.35),this.trackFuture=Xs(5951974,.9),this.orbitPath=Xs(943e4,.55),this.sunLine=Xs(16765562,.7),this.nadirLine=Xs(5951974,.5,!0),this.link=new hm(5),this.slowSeen=null,this.satPos=new N,this.ray=new Ny,this.framed=!1,this.fieldGroup=new on,this.fieldMission=-1,this.dtWall=0,this.camera.up.set(0,0,1),this.camera.position.set(24e3,-26e3,12e3),this.controls=new Wy(this.camera,e),this.controls.enableDamping=!0,this.controls.minDistance=7e3,this.controls.maxDistance=4e5,this.scene.background=new Fe(329482),this.scene.add(xP()),this.earth=Yy(),this.scene.add(this.earth.root),this.sat=new lu(new Wo({map:SP("#ffb347"),sizeAttenuation:!1,depthTest:!1})),this.sat.scale.set(.028,.028,1),this.sat.renderOrder=11,this.sat.userData.entity="sc",this.scene.add(this.sat),this.satLabel=lr("SC-1","#ffb347"),this.scene.add(this.satLabel),this.gs=new Ct(new tl(70,220,4),new Du({color:16757575})),this.gs.userData.entity="gs",this.earth.ecef.add(this.gs),this.gsLabel=lr("GLIWICE","#ffb347",11),this.earth.ecef.add(this.gsLabel,this.gsCircle,this.trackPast,this.trackFuture),this.orbitPath.userData.entity="orbit",this.scene.add(this.orbitPath,this.sunLine,this.nadirLine,this.link.group),this.sunSprite=new lu(new Wo({map:MP(),color:16769696,sizeAttenuation:!1,depthWrite:!1,transparent:!0})),this.sunSprite.scale.set(.09,.09,1),this.scene.add(this.sunSprite);const n=lr("SUN","#ffd27a",11);this.sunSprite.add(n),this.fieldGroup.visible=!1,this.earth.ecef.add(this.fieldGroup)}buildField(e){this.fieldGroup.clear();const n=new N(e[0],e[1],e[2]).normalize(),r=(Math.abs(n.z)<.9?new N(0,0,1):new N(1,0,0)).clone().cross(n).normalize(),s=n.clone().cross(r),a=new $n({color:10354538,transparent:!0,opacity:.35,depthWrite:!1}),o=new Uu({color:10354538,dashSize:300,gapSize:200,transparent:!0,opacity:.6});for(const h of[1.3,1.8,2.6,3.8,5.5]){const d=Math.acos(Math.sqrt(1/h));for(let u=0;u<10;u++){const f=u/10*Math.PI*2,g=r.clone().multiplyScalar(Math.cos(f)).add(s.clone().multiplyScalar(Math.sin(f))),y=[];for(let v=0;v<=80;v++){const p=-d+2*d*v/80,_=rn*h*Math.cos(p)**2;y.push(g.clone().multiplyScalar(_*Math.cos(p)).add(n.clone().multiplyScalar(_*Math.sin(p))))}this.fieldGroup.add(new xr(new ht().setFromPoints(y),a))}}const l=new xr(new ht().setFromPoints([n.clone().multiplyScalar(-rn*1.6),n.clone().multiplyScalar(rn*1.6)]),o);l.computeLineDistances(),this.fieldGroup.add(l);const c=lr("GEOMAG N","#9dff6a",10);c.position.copy(n.clone().multiplyScalar(-rn*1.65)),this.fieldGroup.add(c)}setActive(e){this.controls.enabled=e}resize(e,n){this.camera.aspect=e/n,this.camera.updateProjectionMatrix()}setFollow(e){if(this.follow=e,this.controls.minDistance=e?30:7e3,e){const n=this.camera.position.clone().sub(this.controls.target).setLength(3500);this.controls.target.copy(this.satPos),this.camera.position.copy(this.satPos).add(n)}else{const n=this.camera.position.clone().sub(this.controls.target);this.controls.target.set(0,0,0),this.camera.position.copy(n.setLength(Math.max(n.length(),4e4)))}}update(e=0){this.dtWall=e,this.earth.setLook(O.settings.realistic,O.settings.clouds);const n=O.state;if(n){const a=ku();this.earth.ecef.rotation.z=a.ok?a.gmst:Ee("env.gmst")||0;const o=wt("env.sun_eci");if(o){const l=new N(o[0],o[1],o[2]);if(this.earth.setSun(l),$s(this.sunLine,[new N,l.clone().multiplyScalar(rn*2.2)]),this.sunSprite.position.copy(l.clone().multiplyScalar(6e5)),!this.framed){this.framed=!0;const c=new N(0,0,1).cross(l).normalize();this.camera.position.copy(l.clone().multiplyScalar(3e4).add(c.multiplyScalar(-22e3)).add(new N(0,0,14e3)))}}if(a.ok){const l=this.satPos.clone();if(this.satPos.copy(a.r).multiplyScalar(.001),this.sat.position.copy(this.satPos),this.satLabel.position.copy(this.satPos),$s(this.nadirLine,[this.satPos,this.satPos.clone().setLength(rn)]),this.follow){const h=this.satPos.clone().sub(l);h.length()<2e3?this.camera.position.add(h):this.camera.position.add(this.satPos.clone().sub(this.controls.target)),this.controls.target.copy(this.satPos)}const c=this.gs.getWorldPosition(new N);this.link.update(this.satPos,c,this.dtWall)}}O.slow&&O.slow!==this.slowSeen&&this.updateSlow(),this.fieldGroup.visible=O.fieldLines,O.fieldLines&&n&&n.mission_id!==this.fieldMission&&(this.fieldMission=n.mission_id,fetch("/api/field").then(a=>a.json()).then(a=>this.buildField(a.dipole_ecef)).catch(()=>this.fieldMission=-1)),this.controls.update();const i=this.occluded(this.satPos);this.sat.material.opacity=i?.25:1,this.satLabel.material.opacity=i?.25:1,this.gsLabel.visible=!this.occluded(this.gsLabel.getWorldPosition(new N));const r=this.camera.position.distanceTo(this.controls.target),s=Math.max(.5,Math.min(r*.02,this.camera.position.length()-rn*1.05));Math.abs(s-this.camera.near)>.05*this.camera.near&&(this.camera.near=Math.max(.5,s),this.camera.far=25e5,this.camera.updateProjectionMatrix())}updateSlow(){var c;const e=O.slow;this.slowSeen=e,$s(this.orbitPath,e.orbit_path.r.map(h=>new N(h[0],h[1],h[2]).multiplyScalar(.001)));const n=((c=O.state)==null?void 0:c.t)??e.t,i=[],r=[];e.ground_track.t.forEach((h,d)=>{const[u,f]=e.ground_track.latlon[d],g=pv(u,f,rn*1.002);h<=n&&i.push(g),h>=n-30&&r.push(g)}),$s(this.trackPast,i),$s(this.trackFuture,r);const{lat:s,lon:a}=e.gs,o=pv(s,a,1);this.gs.position.copy(o.clone().multiplyScalar(rn+60)),this.gs.quaternion.setFromUnitVectors(new N(0,1,0),o),this.gsLabel.position.copy(o.clone().multiplyScalar(rn+150));const l=Ee("gs.footprint");if(isFinite(l)){const h=new N(0,0,1).cross(o).normalize(),d=o.clone().cross(h),u=[];for(let f=0;f<=128;f++){const g=f/128*Math.PI*2;u.push(o.clone().multiplyScalar(Math.cos(l)).add(h.clone().multiplyScalar(Math.sin(l)*Math.cos(g))).add(d.clone().multiplyScalar(Math.sin(l)*Math.sin(g))).multiplyScalar(rn*1.003))}$s(this.gsCircle,u)}}occluded(e){const n=this.camera.position,i=e.clone().sub(n),r=i.length();i.divideScalar(r);const s=n.dot(i),a=n.lengthSq()-(rn*.998)**2,o=s*s-a;if(o<0)return!1;const l=-s-Math.sqrt(o);return l>0&&l<r}pick(e){this.ray.setFromCamera(e,this.camera);const n=r=>r.clone().project(this.camera),i=r=>Math.hypot(n(r).x-e.x,n(r).y-e.y);return i(this.satPos)<.03?"sc":i(this.gs.getWorldPosition(new N))<.03?"gs":(this.ray.params.Line={threshold:this.camera.position.distanceTo(this.controls.target)*.01},this.ray.intersectObject(this.orbitPath).length?"orbit":this.ray.intersectObject(this.earth.root,!0).length?"env":null)}}function SP(t){const e=document.createElement("canvas");e.width=e.height=64;const n=e.getContext("2d");return n.strokeStyle=t,n.lineWidth=5,n.beginPath(),n.moveTo(32,6),n.lineTo(58,32),n.lineTo(32,58),n.lineTo(6,32),n.closePath(),n.stroke(),n.fillStyle=t,n.beginPath(),n.arc(32,32,7,0,Math.PI*2),n.fill(),new el(e)}function MP(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,"rgba(255,250,230,1)"),n.addColorStop(.15,"rgba(255,225,150,0.9)"),n.addColorStop(.4,"rgba(255,180,80,0.25)"),n.addColorStop(1,"rgba(255,160,60,0)"),e.fillStyle=n,e.fillRect(0,0,128,128),new el(t)}const EP=[[48,18,59],[65,69,171],[70,117,237],[57,162,252],[27,207,212],[36,236,166],[97,252,108],[164,252,59],[209,232,52],[243,198,58],[254,155,45],[243,99,21],[217,56,6],[177,25,1],[122,4,3]],wP=[[68,1,84],[72,40,120],[62,74,137],[49,104,142],[38,130,142],[31,158,137],[53,183,121],[109,205,89],[180,222,44],[253,231,37]];function TP(t,e){if(!isFinite(e))return[90,90,90];e=Math.min(1,Math.max(0,e))*(t.length-1);const n=Math.min(t.length-2,Math.floor(e)),i=e-n,r=t[n],s=t[n+1];return[r[0]+(s[0]-r[0])*i,r[1]+(s[1]-r[1])*i,r[2]+(s[2]-r[2])*i]}function qy(t,e){return TP(t==="turbo"?EP:wP,e)}function bP(t,e){const[n,i,r]=qy(t,e);return`rgb(${n|0},${i|0},${r|0})`}function AP(t){return`linear-gradient(90deg, ${Array.from({length:11},(n,i)=>`${bP(t,i/10)} ${i*10}%`).join(",")})`}const RP=/^[og]\s*(.+)?/,CP=/^mtllib /,PP=/^usemtl /,NP=/^usemap /,rc=/\s+/,mv=new N,rh=new N,gv=new N,vv=new N,ni=new N,sc=new Fe;function LP(){const t={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(e,n){if(this.object&&this.object.fromDeclaration===!1){this.object.name=e,this.object.fromDeclaration=n!==!1;return}const i=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:e||"",fromDeclaration:n!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(r,s){const a=this._finalize(!1);a&&(a.inherited||a.groupCount<=0)&&this.materials.splice(a.index,1);const o={index:this.materials.length,name:r||"",mtllib:Array.isArray(s)&&s.length>0?s[s.length-1]:"",smooth:a!==void 0?a.smooth:this.smooth,groupStart:a!==void 0?a.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(l){const c={index:typeof l=="number"?l:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return c.clone=this.clone.bind(c),c}};return this.materials.push(o),o},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(r){const s=this.currentMaterial();if(s&&s.groupEnd===-1&&(s.groupEnd=this.geometry.vertices.length/3,s.groupCount=s.groupEnd-s.groupStart,s.inherited=!1),r&&this.materials.length>1)for(let a=this.materials.length-1;a>=0;a--)this.materials[a].groupCount<=0&&this.materials.splice(a,1);return r&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),s}},i&&i.name&&typeof i.clone=="function"){const r=i.clone(0);r.inherited=!0,this.object.materials.push(r)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(e,n){const i=parseInt(e,10);return(i>=0?i-1:i+n/3)*3},parseNormalIndex:function(e,n){const i=parseInt(e,10);return(i>=0?i-1:i+n/3)*3},parseUVIndex:function(e,n){const i=parseInt(e,10);return(i>=0?i-1:i+n/2)*2},addVertex:function(e,n,i){const r=this.vertices,s=this.object.geometry.vertices;s.push(r[e+0],r[e+1],r[e+2]),s.push(r[n+0],r[n+1],r[n+2]),s.push(r[i+0],r[i+1],r[i+2])},addVertexPoint:function(e){const n=this.vertices;this.object.geometry.vertices.push(n[e+0],n[e+1],n[e+2])},addVertexLine:function(e){const n=this.vertices;this.object.geometry.vertices.push(n[e+0],n[e+1],n[e+2])},addNormal:function(e,n,i){const r=this.normals,s=this.object.geometry.normals;s.push(r[e+0],r[e+1],r[e+2]),s.push(r[n+0],r[n+1],r[n+2]),s.push(r[i+0],r[i+1],r[i+2])},addFaceNormal:function(e,n,i){const r=this.vertices,s=this.object.geometry.normals;mv.fromArray(r,e),rh.fromArray(r,n),gv.fromArray(r,i),ni.subVectors(gv,rh),vv.subVectors(mv,rh),ni.cross(vv),ni.normalize(),s.push(ni.x,ni.y,ni.z),s.push(ni.x,ni.y,ni.z),s.push(ni.x,ni.y,ni.z)},addColor:function(e,n,i){const r=this.colors,s=this.object.geometry.colors;r[e]!==void 0&&s.push(r[e+0],r[e+1],r[e+2]),r[n]!==void 0&&s.push(r[n+0],r[n+1],r[n+2]),r[i]!==void 0&&s.push(r[i+0],r[i+1],r[i+2])},addUV:function(e,n,i){const r=this.uvs,s=this.object.geometry.uvs;s.push(r[e+0],r[e+1]),s.push(r[n+0],r[n+1]),s.push(r[i+0],r[i+1])},addDefaultUV:function(){const e=this.object.geometry.uvs;e.push(0,0),e.push(0,0),e.push(0,0)},addUVLine:function(e){const n=this.uvs;this.object.geometry.uvs.push(n[e+0],n[e+1])},addFace:function(e,n,i,r,s,a,o,l,c){const h=this.vertices.length;let d=this.parseVertexIndex(e,h),u=this.parseVertexIndex(n,h),f=this.parseVertexIndex(i,h);if(this.addVertex(d,u,f),this.addColor(d,u,f),o!==void 0&&o!==""){const g=this.normals.length;d=this.parseNormalIndex(o,g),u=this.parseNormalIndex(l,g),f=this.parseNormalIndex(c,g),this.addNormal(d,u,f)}else this.addFaceNormal(d,u,f);if(r!==void 0&&r!==""){const g=this.uvs.length;d=this.parseUVIndex(r,g),u=this.parseUVIndex(s,g),f=this.parseUVIndex(a,g),this.addUV(d,u,f),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(e){this.object.geometry.type="Points";const n=this.vertices.length;for(let i=0,r=e.length;i<r;i++){const s=this.parseVertexIndex(e[i],n);this.addVertexPoint(s),this.addColor(s)}},addLineGeometry:function(e,n){this.object.geometry.type="Line";const i=this.vertices.length,r=this.uvs.length;for(let s=0,a=e.length-1;s<a;s++)this.addVertexLine(this.parseVertexIndex(e[s],i)),this.addVertexLine(this.parseVertexIndex(e[s+1],i));for(let s=0,a=n.length-1;s<a;s++)this.addUVLine(this.parseUVIndex(n[s],r)),this.addUVLine(this.parseUVIndex(n[s+1],r))}};return t.startObject("",!1),t}class DP extends lm{constructor(e){super(e),this.materials=null}load(e,n,i,r){const s=this,a=new O1(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{n(s.parse(o))}catch(l){r?r(l):console.error(l),s.manager.itemError(e)}},i,r)}setMaterials(e){return this.materials=e,this}parse(e){const n=new LP;e.indexOf(`\r
`)!==-1&&(e=e.replace(/\r\n/g,`
`)),e.indexOf(`\\
`)!==-1&&(e=e.replace(/\\\n/g,""));const i=e.split(`
`);let r=[];for(let o=0,l=i.length;o<l;o++){const c=i[o].trimStart();if(c.length===0)continue;const h=c.charAt(0);if(h!=="#")if(h==="v"){const d=c.split(rc);switch(d[0]){case"v":n.vertices.push(parseFloat(d[1]),parseFloat(d[2]),parseFloat(d[3])),d.length>=7?(sc.setRGB(parseFloat(d[4]),parseFloat(d[5]),parseFloat(d[6]),Vt),n.colors.push(sc.r,sc.g,sc.b)):n.colors.push(void 0,void 0,void 0);break;case"vn":n.normals.push(parseFloat(d[1]),parseFloat(d[2]),parseFloat(d[3]));break;case"vt":n.uvs.push(parseFloat(d[1]),parseFloat(d[2]));break}}else if(h==="f"){const u=c.slice(1).trim().split(rc),f=[];for(let y=0,v=u.length;y<v;y++){const p=u[y];if(p.length>0){const _=p.split("/");f.push(_)}}const g=f[0];for(let y=1,v=f.length-1;y<v;y++){const p=f[y],_=f[y+1];n.addFace(g[0],p[0],_[0],g[1],p[1],_[1],g[2],p[2],_[2])}}else if(h==="l"){const d=c.substring(1).trim().split(rc);let u=[];const f=[];if(c.indexOf("/")===-1)u=d;else for(let g=0,y=d.length;g<y;g++){const v=d[g].split("/");v[0]!==""&&u.push(v[0]),v[1]!==""&&f.push(v[1])}n.addLineGeometry(u,f)}else if(h==="p"){const u=c.slice(1).trim().split(rc);n.addPointGeometry(u)}else if((r=RP.exec(c))!==null){const d=(" "+r[0].slice(1).trim()).slice(1);n.startObject(d)}else if(PP.test(c))n.object.startMaterial(c.substring(7).trim(),n.materialLibraries);else if(CP.test(c))n.materialLibraries.push(c.substring(7).trim());else if(NP.test(c))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(h==="s"){if(r=c.split(" "),r.length>1){const u=r[1].trim().toLowerCase();n.object.smooth=u!=="0"&&u!=="off"}else n.object.smooth=!0;const d=n.object.currentMaterial();d&&(d.smooth=n.object.smooth)}else{if(c==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+c+'"')}}n.finalize();const s=new on;if(s.materialLibraries=[].concat(n.materialLibraries),!(n.objects.length===1&&n.objects[0].geometry.vertices.length===0)===!0)for(let o=0,l=n.objects.length;o<l;o++){const c=n.objects[o],h=c.geometry,d=c.materials,u=h.type==="Line",f=h.type==="Points";let g=!1;if(h.vertices.length===0)continue;const y=new ht;y.setAttribute("position",new lt(h.vertices,3)),h.normals.length>0&&y.setAttribute("normal",new lt(h.normals,3)),h.colors.length>0&&(g=!0,y.setAttribute("color",new lt(h.colors,3))),h.hasUVIndices===!0&&y.setAttribute("uv",new lt(h.uvs,2));const v=[];for(let _=0,S=d.length;_<S;_++){const E=d[_],M=E.name+"_"+E.smooth+"_"+g;let w=n.materials[M];if(this.materials!==null){if(w=this.materials.create(E.name),u&&w&&!(w instanceof $n)){const x=new $n;wi.prototype.copy.call(x,w),x.color.copy(w.color),w=x}else if(f&&w&&!(w instanceof or)){const x=new or({size:10,sizeAttenuation:!1});wi.prototype.copy.call(x,w),x.color.copy(w.color),x.map=w.map,w=x}}w===void 0&&(u?w=new $n:f?w=new or({size:1,sizeAttenuation:!1}):w=new N1,w.name=E.name,w.flatShading=!E.smooth,w.vertexColors=g,n.materials[M]=w),v.push(w)}let p;if(v.length>1){for(let _=0,S=d.length;_<S;_++){const E=d[_];y.addGroup(E.groupStart,E.groupCount,_)}u?p=new du(y,v):f?p=new _s(y,v):p=new Ct(y,v)}else u?p=new du(y,v[0]):f?p=new _s(y,v[0]):p=new Ct(y,v[0]);p.name=c.name,s.add(p)}else if(n.vertices.length>0){const o=new or({size:1,sizeAttenuation:!1}),l=new ht;l.setAttribute("position",new lt(n.vertices,3)),n.colors.length>0&&n.colors[0]!==void 0&&(l.setAttribute("color",new lt(n.colors,3)),o.vertexColors=!0);const c=new _s(l,o);s.add(c)}return s}}const Ni=(t,e,n)=>{var r;const i=(r=t.get(e))==null?void 0:r.value;return typeof i=="number"?i*1e3:n},_v=(t,e,n)=>{var r;const i=(r=t.get(e))==null?void 0:r.value;return typeof i=="number"?i:n},sh=-19;function IP(t,e=.06,n=.06,i=.94,r=.94){if(t<=0)return[];const s=Math.ceil(Math.sqrt(t)),a=Math.ceil(t/s),o=.02,l=(i-e-o*(s-1))/s,c=(r-n-o*(a-1))/a,h=[];for(let d=0;d<t;d++){const u=d%s,f=Math.floor(d/s);h.push([e+u*(l+o),n+f*(c+o),e+u*(l+o)+l,n+f*(c+o)+c])}return h}function xv(t,e,n,i,r,s=1){const a=[],o=Math.ceil(t/s),l=.015,c=(i-e-l*(s-1))/s,h=(r-n-l*(o-1))/o;for(let d=0;d<t;d++){const u=d%s,f=Math.floor(d/s);a.push([e+u*(c+l),n+f*(h+l),e+u*(c+l)+c,n+f*(h+l)+h])}return a}function to(t,e){const i={zm:[[.05,.05,.495,.3],[.505,.05,.95,.3],[.05,.7,.495,.95],[.505,.7,.95,.95],[.05,.315,.3,.495],[.05,.505,.3,.685],[.7,.315,.95,.495],[.7,.505,.95,.685]],yp:[[.05,.06,.495,.94],[.505,.06,.95,.94]],ym:[...xv(6,.06,.04,.94,.58,2),...xv(3,.3,.6,.7,.96)],xp:[[.05,.06,.495,.94],[.505,.06,.95,.94]],xm:[[.05,.06,.495,.94],[.505,.06,.95,.94]],wing:[[.04,.04,.495,.96],[.505,.04,.96,.96]]}[t];return i&&(t==="wing"||i.length===e)?i:IP(e)}const UP="#1c2846";function Ys(t,e={}){const i=document.createElement("canvas");i.width=i.height=512;const r=i.getContext("2d");r.fillStyle=e.front?"#2c4f86":UP,r.fillRect(0,0,512,512),r.strokeStyle=e.front?"#5f86bd":"#34446a",r.lineWidth=6,r.strokeRect(3,3,506,506);for(const[a,o,l,c]of t){const h=a*512,d=o*512,u=(l-a)*512,f=(c-o)*512,g=r.createLinearGradient(h,d,h+u,d+f);g.addColorStop(0,"#2d3f78"),g.addColorStop(1,"#151f45"),r.fillStyle=g,r.fillRect(h,d,u,f),r.strokeStyle="rgba(170,190,230,0.35)",r.lineWidth=1.5,r.strokeRect(h+1,d+1,u-2,f-2);for(let y=1;y<3;y++)r.beginPath(),r.moveTo(h+u*y/3,d+3),r.lineTo(h+u*y/3,d+f-3),r.stroke()}e.hole&&(r.fillStyle="#0d1117",r.beginPath(),r.arc(512/2,512/2,40,0,Math.PI*2),r.fill(),r.strokeStyle="#8a7a62",r.lineWidth=4,r.stroke()),e.front&&(r.fillStyle="#dbe6f5",r.font="bold 50px Bahnschrift, 'Arial Narrow', sans-serif",r.textAlign="center",r.fillText("SPACECOFFEE-1",512/2,95),r.fillRect(512/2-150,118,300,3),r.fillRect(512/2-80,130,160,3),r.font="34px Bahnschrift, 'Arial Narrow', sans-serif",r.textAlign="left",r.fillText("Politechnika",512/2-70,205),r.fillText("Śląska",512/2-70,245),r.beginPath(),r.arc(512/2-120,215,34,0,Math.PI*2),r.lineWidth=6,r.strokeStyle="#dbe6f5",r.stroke(),r.fillRect(512/2-86,175,3,80));const s=new el(i);return s.colorSpace=Vt,s.anisotropy=4,s}function yn(t,e=16777215,n=.08,i=.6){const r=new Ry({color:e,metalness:n,roughness:i});return t&&(r.map=t),r}function mi(t,e,n,i,r={}){const s=new Ct(t,e);s.userData.entity=n,Object.assign(s.userData,r);const a=new du(new by(t,30),new $n({color:3820116,transparent:!0,opacity:.9}));return a.userData.isEdge=!0,s.add(a),i.push(s),s}function FP(t){var L,k,U,G;const e=new on,n=[],i=[],r=((k=(L=t.get("sc.body_size"))==null?void 0:L.value)==null?void 0:k.map(Y=>Y*1e3))??[55,55,55],[s,a,o]=r,l=1,c=Y=>_v(t,`${Y}.cells`,0),h={shell:!0},d=new Ct(new Ht(s-1,a-1,o-1),yn(void 0,3818064,.3,.5));d.userData.core=!0,e.add(d),i.push(d);const u=mi(new Ht(s,a,l),yn(Ys([],{front:!0})),"face.zp",n,{...h,surface:"zp"});u.position.z=o/2+l/2,e.add(u);const f=mi(new Ht(s,a,l),yn(Ys(to("zm",c("face.zm")),{hole:!0})),"face.zm",n,{...h,surface:"zm"});f.position.z=-o/2-l/2,e.add(f);const g=mi(new Ht(s,l,o),yn(Ys(to("yp",c("face.yp")))),"face.yp",n,{...h,surface:"yp"});g.position.y=a/2+l/2,e.add(g);const y=Ni(t,"face.ym.plate_x",58),v=Ni(t,"face.ym.plate_z",64),p=Ni(t,"face.ym.plate_t",1.6),_=mi(new Ht(y,p,v),yn(Ys(to("ym",c("face.ym")))),"face.ym",n,{...h,surface:"ym"});_.position.y=-a/2-p/2,e.add(_);for(const Y of[1,-1]){const ie=new Ct(new Ht(8,4,12),yn(void 0,1119256,.4,.5));ie.position.set(Y*(y/2-5),-a/2-p-2,v/2-8),ie.userData.shell=!0,e.add(ie),i.push(ie)}for(const Y of[1,-1]){const ie=Y>0?"face.xp":"face.xm",be=Y>0?"xp":"xm",q=mi(new Ht(l,a,o),yn(Ys(to(be,c(ie)))),ie,n,{...h,surface:be});q.position.x=Y*(s/2+l/2),e.add(q)}const S=((U=t.get("sc.deployed"))==null?void 0:U.value)!==!1;for(const Y of[1,-1]){const ie=Y>0?"wing.xp":"wing.xm",be=Y>0?"wing_xp":"wing_xm",q=Ni(t,`${ie}.hinge_len`,50),le=Ni(t,`${ie}.span`,45),ge=S?_v(t,`${ie}.deploy_angle`,135*Math.PI/180):0,we=new on;we.position.set(Y*(s/2+l),a/2,0);const _e=Ys(to("wing",2));for(const yt of["outer","inner"]){const Ie=mi(new Ht(l/2,le,q),yn(_e),ie,n,{...h,surface:`${be}_${yt}`});Ie.position.set(Y*(yt==="outer"?3*l/4:l/4),-le/2,0),we.add(Ie)}we.rotation.z=Y*ge;const ke=new Ct(new ms(1.2,1.2,q,12),yn(void 0,9081753,.8,.3));ke.rotation.x=Math.PI/2,ke.userData.shell=!0,we.add(ke),i.push(ke),e.add(we)}const E=Ni(t,"antenna.element_len",162),M=Ni(t,"antenna.tape_width",10),w=Ni(t,"antenna.mount_y",-6),x=yn(void 0,12104876,.85,.3),T=S?E:12;for(const Y of[1,-1]){const ie=mi(new Ht(T,M,.3),x.clone(),"antenna",n,{surface:"antenna"});ie.position.set(Y*(T/2+1),w,o/2+l+1),e.add(ie)}const I=mi(new Ht(22,M+2,1.2),yn(void 0,2969471,.3,.5),"antenna",n,{surface:"antenna"});I.position.set(0,w,o/2+l+.6),e.add(I);const C=mi(new ms(7,8,5,32),yn(void 0,1053720,.2,.15),"camera",n,{surface:"camera"});C.rotation.x=Math.PI/2,C.position.set(0,sh,o/2+l+2.5),e.add(C);const F=new Ct(new om(5,32),new Ry({color:13223096,metalness:.9,roughness:.15}));F.position.set(0,sh,o/2+l+5.05),e.add(F),i.push(F);const V=Ni(t,"vat.diameter",16),z=Ni(t,"vat.length",8),P=mi(new ms(V/2,V/2,z,28),yn(void 0,9075300,.85,.3),"vat",n,{surface:"vat"});P.rotation.x=Math.PI/2,P.position.z=-o/2-l+2-z/2,e.add(P);const W=(Y,ie,be,q,le,ge)=>{const we=mi(Y,yn(void 0,ie,.2,.55),be,n,{internal:!0,surface:q});return we.position.set(...le),ge&&we.rotation.set(...ge),we.visible=!1,e.add(we),we},K=(((G=t.get("radio.size"))==null?void 0:G.value)??[.026,.016,.003]).map(Y=>Y*1e3);return W(new Ht(K[0],K[1],K[2]),3107642,"radio","radio",[0,8,o/2-.5-K[2]/2]),W(new Ht(16,16,14),3159098,"camera","camera",[0,sh+2,o/2-13]),W(new Ht(48,48,1.6),2776942,"obc","obc",[0,0,2]),W(new ms(9,9,35,24),9071146,"battery","battery",[0,12,-10],[0,0,Math.PI/2]),W(new Ht(48,30,1.6),4868720,"eps","frame",[0,-14,-o/2+22]),{group:e,pickables:n,extras:i}}async function OP(t,e){if(!t.length)return null;const n=new DP,i=new on,r=[],s=e.bodies??{},a=Object.keys(s),o=d=>s[d]??s[a.find(u=>d.toLowerCase().startsWith(u.toLowerCase()))??""],l={"face.zp":"zp","face.zm":"zm","face.yp":"yp","face.ym":"ym","face.xp":"xp","face.xm":"xm","wing.xp":"wing_xp_outer","wing.xm":"wing_xm_outer",battery:"battery",obc:"obc",radio:"radio",camera:"camera",vat:"vat"};for(const d of t){const u=await n.loadAsync(d);u.traverse(f=>{var y;if(!(f instanceof Ct))return;f.material=yn(void 0,10134699,.4,.5);const g=o(f.name)??o(((y=f.parent)==null?void 0:y.name)??"");if(g){f.userData.entity=g,f.userData.surface=l[g];const v=new du(new by(f.geometry,30),new $n({color:3820116}));v.userData.isEdge=!0,f.add(v),r.push(f)}}),i.add(u)}const c=e.units_to_mm??1;i.scale.setScalar(c);const h=e.origin_mm??[0,0,0];return i.position.set(h[0],h[1],h[2]),{group:i,pickables:r,extras:[]}}function kP(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,"rgba(255,252,240,1)"),n.addColorStop(.12,"rgba(255,236,180,0.95)"),n.addColorStop(.35,"rgba(255,190,90,0.3)"),n.addColorStop(1,"rgba(255,160,60,0)"),e.fillStyle=n,e.fillRect(0,0,128,128),new el(t)}class Ky{constructor(e,n,i,r=.08){this.earthDist=e,this.sunDist=i,this.group=new on,this.holder=new on,this.starHolder=new on,this.earth=Yy(),this.holder.add(this.earth.root),this.stars=_P(n,3500,1.5),this.starHolder.add(this.stars),this.sun=new lu(new Wo({map:kP(),color:16773320,sizeAttenuation:!1,depthWrite:!1,transparent:!0})),this.sun.scale.set(r,r,1),this.group.add(this.starHolder,this.holder,this.sun)}update(){this.earth.setLook(O.settings.realistic,O.settings.clouds);const e=ku();if(!e.ok)return!1;const n=e.q.clone().invert(),i=e.r.length()/1e3;if(!(i>6e3))return!1;const r=this.earthDist>0?this.earthDist/i:1;return this.earth.ecef.rotation.z=e.gmst,this.holder.quaternion.copy(n),this.holder.scale.setScalar(r),this.holder.position.copy(e.r.clone().multiplyScalar(-.001).applyQuaternion(n).multiplyScalar(r)),this.earth.setSun(e.sunB),this.starHolder.quaternion.copy(n),this.sun.position.copy(e.sunB.clone().multiplyScalar(this.sunDist)),!0}}const ah=48;class yv{constructor(e,n,i,r,s){this.radius=n,this.group=new on,this.start=0;const a=new N().setComponent(e,1);this.u=new N().setComponent((e+1)%3,1),this.v=a.clone().cross(this.u);const o=new ht;o.setAttribute("position",new An(new Float32Array((ah+1)*3),3)),this.line=new xr(o,new $n({color:r,depthTest:!1,transparent:!0,linewidth:2})),this.head=new Ct(new tl(n*.1,n*.28,10),new Du({color:r,depthTest:!1,transparent:!0})),this.label=lr(s,"#"+new Fe(r).getHexString(),10),this.line.renderOrder=this.head.renderOrder=7,this.group.add(this.line,this.head,this.label),this.group.position.copy(a.multiplyScalar(i)),this.group.visible=!1}set(e,n){if(!isFinite(e)||Math.abs(e)<.005){this.group.visible=!1;return}this.group.visible=!0;const i=Math.max(-1,Math.min(1,e)),r=Math.PI*Math.abs(i),s=Math.sign(i);this.start+=s*n*(.6+2.5*Math.abs(i));const a=this.line.geometry.getAttribute("position"),o=this.radius,l=u=>this.u.clone().multiplyScalar(o*Math.cos(u)).add(this.v.clone().multiplyScalar(o*Math.sin(u)));for(let u=0;u<=ah;u++){const f=l(this.start+s*r*(u/ah));a.setXYZ(u,f.x,f.y,f.z)}a.needsUpdate=!0,this.line.geometry.computeBoundingSphere();const c=this.start+s*r,h=l(c),d=this.u.clone().multiplyScalar(-Math.sin(c)).add(this.v.clone().multiplyScalar(Math.cos(c))).multiplyScalar(s);this.head.position.copy(h),this.head.quaternion.setFromUnitVectors(new N(0,1,0),d.normalize()),this.label.position.copy(l(this.start+s*r*.5).multiplyScalar(1.25))}}const BP=/^(sc|face\.|wing\.|antenna|radio|vat)$|^(face|wing)\./,zP=new Fe(16757575),HP={temp:{label:"Temperature",unit:"°C",map:"turbo",value:t=>{const n=`thermal.t.${t.replace(/_(outer|inner)$/,"")}`;return O.channels.has(n)?Ee(n)-273.15:null}},power:{label:"Solar power",unit:"mW",map:"viridis",value:t=>O.channels.has(`eps.panel_${t}.p_out`)?Ee(`eps.panel_${t}.p_out`)*1e3:null},illum:{label:"Illumination (cos × lit)",unit:"",map:"viridis",range:[0,1],value:t=>O.channels.has(`illum.${t}`)?Ee(`illum.${t}`):null},heat:{label:"Absorbed heat",unit:"mW",map:"turbo",value:t=>O.channels.has(`eps.panel_${t}.q_abs`)?Ee(`eps.panel_${t}.q_abs`)*1e3:null}},Zy={min:0,max:1,label:"",unit:"",map:"turbo"};class GP{constructor(e){this.scene=new sm,this.camera=new Gn(38,1,1,2e6),this.model=null,this.objModel=!1,this.geomRev=-1,this.sunLight=new D0(16773596,2.6),this.earthLight=new D0(7317720,.45),this.arrows={},this.tauArcs=[],this.rateArcs=[],this.link=new hm(5),this.field=new on,this.ray=new Ny,this.lastSel="",this.lastHov="",this.lastLook={overlay:"",xray:!1},this.tOverlay=0,this.lastAbs=!1,this.camera.position.set(190,130,230),this.controls=new Wy(this.camera,e),this.controls.enableDamping=!0,this.controls.minDistance=50,this.controls.maxDistance=3e3,this.scene.background=new Fe(131845),this.scene.add(new H1(8952234,1.15)),this.scene.add(new k1(10466504,1712680,.6)),this.scene.add(this.sunLight,this.earthLight),this.sky=new Ky(1e5,6e5,8e5,.12),this.scene.add(this.sky.group);const n=[["+X",16736086,new N(1,0,0)],["+Y",8116367,new N(0,1,0)],["+Z",5938175,new N(0,0,1)]];for(const[s,a,o]of n){const l=new ht().setFromPoints([new N,o.clone().multiplyScalar(85)]),c=new xr(l,new $n({color:a,depthTest:!1,transparent:!0,opacity:.85}));c.renderOrder=5,this.scene.add(c);const h=lr(s,"#"+new Fe(a).getHexString(),11);h.position.copy(o.clone().multiplyScalar(90)),this.scene.add(h)}for(const[s,a,o]of[["sun",16761165,"SUN"],["nadir",5951974,"NADIR"],["vel",14257407,"VEL"]]){const l=new k0(new N(1,0,0),new N,140,a,12,6);l.line.material.depthTest=!1,l.renderOrder=6,this.scene.add(l);const c=lr(o,"#"+new Fe(a).getHexString(),11);this.scene.add(c),this.arrows[s]={arrow:l,label:c}}for(let s=0;s<3;s++){const a="XYZ"[s];this.tauArcs.push(new yv(s,15,62,16742973,`τ${a}`)),this.rateArcs.push(new yv(s,25,62,5951974,`ω${a}`)),this.scene.add(this.tauArcs[s].group,this.rateArcs[s].group)}this.scene.add(this.link.group),this.fieldArrow=new k0(new N(1,0,0),new N,260,10354538,14,7),this.fieldArrow.traverse(s=>{const a=s.material;a&&(a.depthTest=!1,a.transparent=!0)}),this.fieldArrow.renderOrder=6,this.field.add(this.fieldArrow);const i=new Uu({color:10354538,dashSize:10,gapSize:8,transparent:!0,opacity:.45});for(const[s,a]of[[-1,-1],[-1,1],[1,-1],[1,1],[0,1.6],[0,-1.6],[1.6,0],[-1.6,0]]){const o=new xr(new ht().setFromPoints([new N(-400,s*70,a*70),new N(400,s*70,a*70)]),i);o.computeLineDistances(),this.field.add(o)}const r=lr("B","#9dff6a",12);r.position.set(270,0,0),this.field.add(r),this.field.visible=!1,this.scene.add(this.field),fetch("/api/model").then(s=>s.json()).then(async s=>{const a=await OP(s.files,s.map);a&&(this.model&&this.scene.remove(this.model.group),this.model=a,this.objModel=!0,this.scene.add(a.group),this.lastSel="",this.lastLook.overlay="?")}).catch(()=>{})}setActive(e){this.controls.enabled=e}resize(e,n){this.camera.aspect=e/n,this.camera.updateProjectionMatrix()}rebuildIfNeeded(){if(this.objModel||!O.params.size)return;let e=0;for(const n of O.params.values())BP.test(n.entity)&&(e=Math.max(e,n.rev));if(!(e===this.geomRev&&this.model)){this.geomRev=e,this.model&&this.scene.remove(this.model.group),this.model=FP(O.params);for(const n of this.model.pickables){const i=n.material;n.userData.baseMap=i.map,n.userData.baseColor=i.color.clone()}this.scene.add(this.model.group),this.lastSel="",this.lastLook.overlay="?"}}applyLook(e){if(!this.model)return;const n=O.overlay,i=O.xray||n!=="none",r=n!==this.lastLook.overlay||i!==this.lastLook.xray||n==="temp"&&O.tempAbsolute!==this.lastAbs;if(this.lastAbs=O.tempAbsolute,r){this.lastLook={overlay:n,xray:i};for(const d of this.model.pickables){const u=d.material;d.userData.internal&&(d.visible=i);const f=!!d.userData.shell;u.transparent=i&&f,u.opacity=i&&f?n!=="none"?.55:.18:1,u.depthWrite=!(i&&f),n==="none"&&(u.map=d.userData.baseMap??null,u.color.copy(d.userData.baseColor)),u.needsUpdate=!0}for(const d of this.model.extras){d.visible=!(i&&d.userData.core);const u=d.material;u&&d.userData.shell&&(u.transparent=i,u.opacity=i?.18:1,u.depthWrite=!i)}this.tOverlay=0}if(n==="none"||e-this.tOverlay<250)return;this.tOverlay=e;const s=HP[n],a=n==="temp"&&O.tempAbsolute,o=d=>{const u=s.value(d);if(!a||u===null)return u;const f=$p(d.replace(/_(outer|inner)$/,""));return f?(u-f.min)/(f.max-f.min):null},l=this.model.pickables.map(d=>[d,d.userData.surface?o(d.userData.surface):null]);let c=1/0,h=-1/0;for(const[,d]of l)d!==null&&isFinite(d)&&(c=Math.min(c,d),h=Math.max(h,d));if(a)[c,h]=[0,1];else if(s.range)[c,h]=s.range;else if(!isFinite(c))[c,h]=[0,1];else{const d=Math.max(h-c,n==="temp"?10:50),u=d>200?50:d>50?10:5;c=Math.floor(c/u)*u,h=Math.max(c+u,Math.ceil((c+d)/u)*u,Math.ceil(h/u)*u),(n==="power"||n==="heat")&&(c=Math.min(0,c))}Object.assign(Zy,a?{min:0,max:1,label:"Temperature within operating limits",unit:"0 = min, 1 = max",map:s.map}:{min:c,max:h,label:s.label,unit:s.unit,map:s.map});for(const[d,u]of l){const f=d.material;if(f.map=null,u===null||!isFinite(u))f.color.setRGB(.25,.27,.3);else{const[g,y,v]=qy(s.map,(u-c)/(h-c||1));f.color.setRGB(g/255,y/255,v/255,Vt)}f.needsUpdate=!0}}update(e=0){var f;this.rebuildIfNeeded(),this.sky.update();const n=g=>{const y=wt(g);return y?new N(y[0],y[1],y[2]):null},i=ku(),r=Ee("env.sun_fraction");for(const[g,y]of[["sun","att.sun_b"],["nadir","att.nadir_b"],["vel","att.vel_b"]]){const v=i.ok?(g==="sun"?i.sunB:g==="nadir"?i.nadirB:i.velB).clone():n(y);if(!v||v.lengthSq()<.5)continue;const p=this.arrows[g];p.arrow.setDirection(v.clone().normalize()),p.label.position.copy(v.clone().normalize().multiplyScalar(150)),g==="sun"&&(this.sunLight.position.copy(v.clone().multiplyScalar(500)),this.sunLight.intensity=2.6*(isFinite(r)?r:1)),g==="nadir"&&this.earthLight.position.copy(v.clone().multiplyScalar(500))}const s=wt("att.tau_mtq"),a=wt("att.w_b"),o=wt("att.b_b"),c=(((f=O.params.get("adcs.mtq_dipole"))==null?void 0:f.value)||.05)*(o?Math.hypot(o[0],o[1],o[2]):0),h=O.settings.rateFull*Math.PI/180;for(let g=0;g<3;g++)this.tauArcs[g].set(s&&c>0?s[g]/c:0,e),this.rateArcs[g].set(a?a[g]/h:0,e);const d=jy(i);d?this.link.update(new N,d.normalize().multiplyScalar(420),e):this.link.group.visible=!1,this.field.visible=O.fieldLines;const u=n("att.b_b");if(O.fieldLines&&u&&u.lengthSq()>0&&this.field.quaternion.setFromUnitVectors(new N(1,0,0),u.normalize()),this.applyLook(performance.now()),this.model&&(O.selected!==this.lastSel||O.hovered!==this.lastHov)){this.lastSel=O.selected,this.lastHov=O.hovered;for(const g of this.model.pickables){const y=g.userData.entity,v=g.material,p=y===O.selected,_=y===O.hovered;v.emissive=p?zP:_?new Fe(5951974):new Fe(0),v.emissiveIntensity=p?.35:_?.18:0;for(const S of g.children)S.userData.isEdge&&S.material.color.set(p?16757575:_?5951974:3820116)}}this.controls.update()}pick(e){if(!this.model)return null;this.ray.setFromCamera(e,this.camera);const n=this.model.pickables.filter(a=>{var o;return a.visible&&((o=a.parent)==null?void 0:o.visible)!==!1}),i=this.ray.intersectObjects(n,!1),s=(O.xray||O.overlay!=="none")&&i.find(a=>a.object.userData.internal)||i[0];return(s==null?void 0:s.object.userData.entity)??null}}class VP{constructor(){this.scene=new sm,this.camera=new Gn(30,1,.5,3e6),this.aspect=1,this.link=new hm(6),this.scene.background=new Fe(0),this.sky=new Ky(0,15e5,25e5,.05),this.scene.add(this.sky.group,this.link.group),this.gsMark=lr("◎ GLIWICE","#ffb347",12),this.gsMark.material.depthTest=!1,this.scene.add(this.gsMark),this.camera.quaternion.setFromAxisAngle(new N(0,1,0),Math.PI)}setActive(){}resize(e,n){this.aspect=e/n,this.applyFov()}applyFov(){var r;const e=((r=O.params.get("camera.fov_h"))==null?void 0:r.value)??50*Math.PI/180,i=2*Math.atan(Math.tan(e/2)/this.aspect)*180/Math.PI;(Math.abs(i-this.camera.fov)>1e-6||this.camera.aspect!==this.aspect)&&(this.camera.fov=i,this.camera.aspect=this.aspect,this.camera.updateProjectionMatrix())}update(e=0){this.applyFov(),this.sky.update();const n=jy(ku()),i=!!n&&Ee("gs.in_view")>.5;if(this.gsMark.visible=i,n&&i){const r=n.multiplyScalar(.001);this.gsMark.position.copy(r),this.link.update(new N(0,-.3,1.5),r,e)}else this.link.group.visible=!1}}class WP{constructor(e){this.host=e,this.views={},this.active="orbit",this.raf=0,this.last=performance.now(),this.down=null,this.onPick=()=>{},this.onHover=()=>{},this.renderer=new OC({antialias:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.outputColorSpace=Vt,this.renderer.toneMapping=Kp,this.renderer.toneMappingExposure=1.05,e.appendChild(this.renderer.domElement),hP(this.renderer.capabilities.maxTextureSize);const n=this.renderer.domElement;this.views.orbit=new yP(n),this.views.satellite=new GP(n),this.views.camera=new VP,this.setView("orbit"),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(e),this.resize(),n.addEventListener("pointerdown",r=>this.down={x:r.clientX,y:r.clientY}),n.addEventListener("pointerup",r=>{if(this.down&&Math.hypot(r.clientX-this.down.x,r.clientY-this.down.y)<4){const s=this.pickAt(r);s&&this.onPick(s)}this.down=null}),n.addEventListener("pointermove",r=>{r.buttons||this.onHover(this.pickAt(r))});const i=()=>{this.raf=requestAnimationFrame(i);const r=performance.now(),s=(r-this.last)/1e3;this.last=r;const a=this.views[this.active];if(!a){this.renderer.setClearColor(461067),this.renderer.clear();return}a.update(s),this.renderer.render(a.scene,a.camera)};i()}setView(e){this.active=e;for(const[n,i]of Object.entries(this.views))i==null||i.setActive(n===e);this.resize()}view(e){return this.views[e]}pickAt(e){const n=this.views[this.active];if(!(n!=null&&n.pick))return null;const i=this.renderer.domElement.getBoundingClientRect(),r=new Le((e.clientX-i.left)/i.width*2-1,-((e.clientY-i.top)/i.height)*2+1);return n.pick(r)}resize(){const e=this.host.clientWidth,n=this.host.clientHeight;if(!(!e||!n)){this.renderer.setSize(e,n);for(const i of Object.values(this.views))i==null||i.resize(e,n)}}dispose(){cancelAnimationFrame(this.raf),this.ro.disconnect(),this.renderer.dispose(),this.renderer.domElement.remove()}}function jP(){const t=Se.useRef(null),[e,n]=Se.useState(null),i=Se.useRef(null);return i.current=e,Se.useEffect(()=>{let r=!0;const s=()=>In("GET","/api/sky").then(o=>r&&n(o)).catch(()=>{});s();const a=setInterval(s,3e3);return()=>{r=!1,clearInterval(a)}},[]),Se.useEffect(()=>{let r=0,s=0;const a=o=>{var C,F,V;if(r=requestAnimationFrame(a),o-s<100)return;s=o;const l=t.current;if(!l)return;const c=window.devicePixelRatio||1,h=l.clientWidth,d=l.clientHeight;(l.width!==h*c||l.height!==d*c)&&(l.width=h*c,l.height=d*c);const u=l.getContext("2d");u.setTransform(c,0,0,c,0,0),u.fillStyle="#05080b",u.fillRect(0,0,h,d);const f=Math.min(h,d)/2-36,g=h/2,y=d/2+6,v=(z,P)=>{const W=f*(1-Math.max(-.05555555555555555,P/(Math.PI/2)));return[g+W*Math.sin(z),y-W*Math.cos(z)]},p=u.createRadialGradient(g,y,0,g,y,f);p.addColorStop(0,"#0b1620"),p.addColorStop(1,"#08111a"),u.fillStyle=p,u.beginPath(),u.arc(g,y,f,0,2*Math.PI),u.fill(),u.font="10px ui-monospace, Consolas, monospace";for(const z of[0,15,30,45,60,75])u.strokeStyle=z===0?"#3a5866":"#1a2a33",u.lineWidth=z===0?1.5:1,u.beginPath(),u.arc(g,y,f*(1-z/90),0,2*Math.PI),u.stroke(),z&&(u.fillStyle="#3b4a53",u.fillText(`${z}°`,g+3,y-f*(1-z/90)+11));const _=((C=O.slow)==null?void 0:C.gs.min_elev)??0;u.strokeStyle="rgba(255,179,71,0.35)",u.setLineDash([4,4]),u.beginPath(),u.arc(g,y,f*(1-_/(Math.PI/2)),0,2*Math.PI),u.stroke(),u.setLineDash([]);for(let z=0;z<360;z+=30){const[P,W]=v(z*Math.PI/180,0);u.strokeStyle="#16242c",u.beginPath(),u.moveTo(g,y),u.lineTo(P,W),u.stroke();const[K,L]=[g+(f+16)*Math.sin(z*Math.PI/180),y-(f+16)*Math.cos(z*Math.PI/180)];u.fillStyle=z%90===0?"#ffb347":"#4c5d66",u.font=z%90===0?"bold 13px Bahnschrift, sans-serif":"10px ui-monospace, monospace",u.textAlign="center",u.textBaseline="middle",u.fillText(z%90===0?["N","E","S","W"][z/90]:`${z}`,K,L)}u.textAlign="left",u.textBaseline="alphabetic";const S=i.current,E=((F=O.state)==null?void 0:F.t)??0;if(S!=null&&S.pass){const z=S.pass.track;u.lineWidth=2;for(let W=1;W<z.length;W++){if(z[W][2]<-.09&&z[W-1][2]<-.09)continue;u.strokeStyle=z[W][0]<E?"rgba(90,209,230,0.35)":"#5ad1e6";const[K,L]=v(z[W-1][1],z[W-1][2]),[k,U]=v(z[W][1],z[W][2]);u.beginPath(),u.moveTo(K,L),u.lineTo(k,U),u.stroke()}u.lineWidth=1;const P=(W,K,L)=>{const[k,U]=v(W,K);u.fillStyle="#5ad1e6",u.beginPath(),u.arc(k,U,3,0,2*Math.PI),u.fill(),u.fillStyle="#8fb8c4",u.font="10px ui-monospace, monospace",u.fillText(L,k+6,U-4)};P(S.pass.aos_az,_,`AOS ${wn(S.pass.aos,!1)}`),P(S.pass.los_az,_,`LOS ${wn(S.pass.los,!1)}`),P(S.pass.tca_az,S.pass.max_el,`TCA ${(S.pass.max_el*it).toFixed(0)}°`)}if(S!=null&&S.sun){const[z,P]=v(S.sun.az,S.sun.el);S.sun.el>-5/it?(u.fillStyle="#ffd27a",u.beginPath(),u.arc(z,P,7,0,2*Math.PI),u.fill(),u.fillText("SUN",z+10,P+4)):(u.fillStyle="#5a5040",u.font="10px ui-monospace, monospace",u.fillText(`SUN below horizon (${(S.sun.el*it).toFixed(0)}°)`,10,d-10))}const M=Ee("comms.rot_az"),w=Ee("comms.rot_el"),x=((V=O.params.get("gs.rf.beamwidth"))==null?void 0:V.value)??.6;if(isFinite(M)&&isFinite(w)){u.fillStyle="rgba(255,179,71,0.12)",u.strokeStyle="rgba(255,179,71,0.6)",u.beginPath();const z=[Math.cos(w)*Math.sin(M),Math.cos(w)*Math.cos(M),Math.sin(w)],P=Math.abs(z[2])>.95?[0,1,0]:[0,0,1],W=XP(Sv(P,z)),K=Sv(z,W);for(let U=0;U<=48;U++){const G=U/48*2*Math.PI,Y=Math.cos(x/2),ie=Math.sin(x/2),be=[0,1,2].map(ge=>Y*z[ge]+ie*(Math.cos(G)*W[ge]+Math.sin(G)*K[ge])),[q,le]=v(Math.atan2(be[0],be[1]),Math.asin(Math.max(-1,Math.min(1,be[2]))));U===0?u.moveTo(q,le):u.lineTo(q,le)}u.fill(),u.stroke();const[L,k]=v(M,w);u.strokeStyle="#ffb347",u.lineWidth=2,u.beginPath(),u.moveTo(L-7,k),u.lineTo(L+7,k),u.moveTo(L,k-7),u.lineTo(L,k+7),u.stroke(),u.lineWidth=1,u.fillStyle="#ffb347",u.font="10px ui-monospace, monospace",u.fillText("YAGI",L+9,k+12)}const T=Ee("gs.az"),I=Ee("gs.el");if(isFinite(T)&&I>-5/it){const[z,P]=v(T,I),W=Ee("gs.in_view")>.5;u.fillStyle=W?"#7bd88f":"#66767f",u.beginPath(),u.moveTo(z,P-7),u.lineTo(z+7,P),u.lineTo(z,P+7),u.lineTo(z-7,P),u.closePath(),u.fill(),u.fillText("SC-1",z+9,P-6)}};return r=requestAnimationFrame(a),()=>cancelAnimationFrame(r)},[]),m.jsxs("div",{className:"groundview",children:[m.jsx("canvas",{ref:t}),m.jsx($P,{sky:e})]})}function Sv(t,e){return[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]]}function XP(t){const e=Math.hypot(t[0],t[1],t[2])||1;return t.map(n=>n/e)}function $P({sky:t}){var s,a,o;Ot();const e=Ee("gs.in_view")>.5,n=((s=O.state)==null?void 0:s.t)??0,i=t==null?void 0:t.pass,r=Ee("comms.margin");return m.jsxs("div",{className:"hud",children:[m.jsx(Li,{k:"STATUS",v:e?"IN VIEW":i?`AOS in ${qr(i.aos-n)}`:"—"}),m.jsx(Li,{k:"AZ / EL",v:`${(Ee("gs.az")*it).toFixed(0)}° / ${(Ee("gs.el")*it).toFixed(1)}°`}),m.jsx(Li,{k:"RANGE",v:`${et(Ee("gs.range")/1e3)} km`}),m.jsx(Li,{k:"DOPPLER",v:`${et(Ee("gs.doppler")/1e3)} kHz`}),m.jsx(Li,{k:"MARGIN",v:`${et(r)} dB`,cls:Nu(Ua("comms.margin",r))}),m.jsx(Li,{k:"SF",v:`SF${Ee("comms.sf").toFixed(0)}${Ee("comms.link_up")>.5?" · LINK":""}`}),m.jsx(Li,{k:"ROTATOR",v:`${(Ee("comms.rot_az")*it).toFixed(0)}° / ${(Ee("comms.rot_el")*it).toFixed(0)}° ${((o=(a=O.channels.get("comms.rot_state"))==null?void 0:a.enum)==null?void 0:o[Math.round(Ee("comms.rot_state"))])??""}`}),m.jsx(Li,{k:"ROT SPEED",v:`${(Ee("comms.rot_az_rate")*it).toFixed(1)} / ${(Ee("comms.rot_el_rate")*it).toFixed(1)} °/s`}),m.jsx(Li,{k:"POINT ERR",v:`${(Ee("comms.point_err")*it).toFixed(1)}°`}),i&&m.jsx(Li,{k:"PASS",v:`${wn(i.aos,!1)}–${wn(i.los,!1)} max ${(i.max_el*it).toFixed(0)}°`}),m.jsxs("div",{className:"hud-legend",children:[m.jsxs("span",{children:[m.jsx("i",{style:{background:"#5ad1e6"}}),"PASS TRACK"]}),m.jsxs("span",{children:[m.jsx("i",{style:{background:"#ffb347"}}),"YAGI + BEAM"]}),m.jsxs("span",{children:[m.jsx("i",{style:{background:"#ffd27a"}}),"SUN"]})]})]})}function Li({k:t,v:e,cls:n=""}){return m.jsxs("div",{className:"hud-row",children:[m.jsx("span",{children:t}),m.jsx("b",{className:"num "+n,children:e})]})}const YP=[["orbit","ORBIT"],["satellite","SATELLITE"],["ground","GROUND"],["camera","CAMERA"]],qP=[["none","none"],["temp","temperature"],["power","solar power"],["illum","illumination"],["heat","absorbed heat"]];function KP(){const t=Se.useRef(null),e=Se.useRef(null),[n,i]=Se.useState("orbit"),[r,s]=Se.useState(!1);return Ot(),Se.useEffect(()=>{const a=new WP(t.current);return a.onPick=Xp,a.onHover=nf,e.current=a,()=>a.dispose()},[]),Se.useEffect(()=>{var a;return(a=e.current)==null?void 0:a.setView(n)},[n]),Se.useEffect(()=>{var a,o;return(o=(a=e.current)==null?void 0:a.view("orbit"))==null?void 0:o.setFollow(r)},[r]),m.jsxs("div",{className:"viewer",children:[m.jsxs("div",{className:"view-tabs",children:[YP.map(([a,o])=>m.jsx("button",{className:"tab"+(n===a?" on":""),onClick:()=>i(a),children:o},a)),m.jsx("div",{className:"spacer"}),n!=="ground"&&m.jsxs(m.Fragment,{children:[m.jsxs("span",{className:"seg",title:"Earth rendering: current look or realistic textures (assets/ day, night lights, clouds)",children:[m.jsx("button",{className:O.settings.realistic?"":"on",onClick:()=>sn({realistic:!1}),children:"CURRENT"}),m.jsx("button",{className:O.settings.realistic?"on":"",onClick:()=>sn({realistic:!0}),children:"REALISTIC"})]}),O.settings.realistic&&m.jsx("button",{className:"chip"+(O.settings.clouds?" on":""),title:"Cloud layer",onClick:()=>sn({clouds:!O.settings.clouds}),children:"CLOUDS"}),O.settings.realistic&&Ii.state==="missing"&&m.jsx("span",{className:"vt-note",title:`Not found in assets/: ${Ii.missing.join(", ")}`,children:"textures missing in assets/ – current look"}),O.settings.realistic&&Ii.state==="ok"&&Ii.missing.length>0&&m.jsxs("span",{className:"vt-note",title:Ii.missing.join(", "),children:[Ii.missing.length," texture(s) missing"]}),O.settings.realistic&&Ii.state==="loading"&&m.jsx("span",{className:"vt-note dim",children:"loading textures…"})]}),(n==="orbit"||n==="satellite")&&m.jsx("button",{className:"chip"+(O.fieldLines?" on":""),title:"Geomagnetic field lines",onClick:()=>ur({fieldLines:!O.fieldLines}),children:"B FIELD"}),n==="satellite"&&m.jsxs(m.Fragment,{children:[m.jsx("span",{className:"vt-label",children:"OVERLAY"}),m.jsx("select",{className:"vt-select",value:O.overlay,onChange:a=>ur({overlay:a.target.value}),children:qP.map(([a,o])=>m.jsx("option",{value:a,children:o},a))}),O.overlay==="temp"&&m.jsxs("span",{className:"seg",title:"Relative: colours span the current min..max. Absolute: each part coloured within its own operating limits (0 = min, 1 = max).",children:[m.jsx("button",{className:O.tempAbsolute?"":"on",onClick:()=>Bg(!1),children:"REL"}),m.jsx("button",{className:O.tempAbsolute?"on":"",onClick:()=>Bg(!0),children:"ABS"})]}),m.jsx("button",{className:"chip"+(O.xray||O.overlay!=="none"?" on":""),title:"Translucent shell, internal blocks visible (always on with an overlay)",onClick:()=>ur({xray:!O.xray}),children:"X-RAY"})]}),n==="orbit"&&m.jsx("button",{className:"chip"+(r?" on":""),onClick:()=>s(!r),children:"FOLLOW SAT"})]}),m.jsx("div",{className:"view-host",ref:t}),n==="orbit"&&m.jsx(ZP,{}),n==="satellite"&&m.jsx(JP,{}),n==="satellite"&&O.overlay!=="none"&&m.jsx(QP,{}),n==="ground"&&m.jsx("div",{className:"view-overlay",children:m.jsx(jP,{})}),n==="camera"&&m.jsx(eN,{})]})}function fm({title:t,children:e}){const[n,i]=Se.useState(!0);return O.settings.showHud?m.jsxs("div",{className:"hud"+(n?"":" closed"),children:[m.jsxs("div",{className:"hud-title",onClick:()=>i(!n),title:"Collapse / expand",children:[t," ",m.jsx("span",{children:n?"▾":"▸"})]}),n&&e]}):null}function ZP(){return Ot(),m.jsxs(fm,{title:"ORBIT",children:[m.jsx(Nt,{k:"Altitude",v:`${et(Ee("orbit.alt")/1e3)} km`,tip:"Geodetic altitude (orbit.alt)"}),m.jsx(Nt,{k:"Lat / lon",v:`${(Ee("orbit.lat")*it).toFixed(1)}° ${(Ee("orbit.lon")*it).toFixed(1)}°`,tip:"Sub-satellite point (orbit.lat, orbit.lon)"}),m.jsx(Nt,{k:"Inclination",v:`${(Ee("orbit.inc")*it).toFixed(2)}°`,tip:"Osculating inclination (orbit.inc)"}),m.jsx(Nt,{k:"Beta angle",v:`${(Ee("env.beta")*it).toFixed(0)}°`,tip:"Angle between the Sun and the orbit plane (env.beta)"}),m.jsx(Nt,{k:"Local time",v:`${et(Ee("env.lst")/3600)} h`,tip:"Mean local solar time below the satellite (env.lst)"}),m.jsx(Nt,{k:"Period",v:`${et(Ee("orbit.period")/60)} min`,tip:"Orbital period (orbit.period)"}),m.jsxs("div",{className:"hud-legend",children:[m.jsxs("span",{children:[m.jsx("i",{style:{background:"#ffb347"}}),"SC / GS"]}),m.jsxs("span",{children:[m.jsx("i",{style:{background:"#5ad1e6"}}),"TRACK"]}),m.jsxs("span",{children:[m.jsx("i",{style:{background:Xy()}}),"LINK"]}),O.fieldLines&&m.jsxs("span",{children:[m.jsx("i",{style:{background:"#9dff6a"}}),"B"]})]})]})}const ac=(t,e)=>t?t.map(e).join(" "):"—";function JP(){var a,o;Ot();const t=wt("att.q_bi"),e=wt("att.w_b"),n=wt("adcs.mtq_dipole"),i=wt("att.tau_mtq"),r=((o=(a=O.channels.get("adcs.mode"))==null?void 0:a.enum)==null?void 0:o[Math.round(Ee("adcs.mode"))])??"—",s=wt("att.b_b");return m.jsxs(fm,{title:"ATTITUDE",children:[m.jsx(Mv,{id:"att.model",label:"Model",tip:"att.model: ideal = attitude follows the target exactly; dynamic = rigid-body dynamics with magnetorquers"}),m.jsx(Mv,{id:"adcs.mode",label:"ADCS mode",tip:"adcs.mode: commanded ADCS mode (live)"}),m.jsx(Nt,{k:"Active mode",v:r,tip:"adcs.mode channel: the mode the ADCS is running (can differ after an automatic transition)"}),m.jsx(Nt,{k:"Rotation rate",v:`${et(Ee("att.rate")*it)} °/s`,tip:"att.rate: magnitude of the body angular rate (truth)"}),m.jsx(Nt,{k:"  x y z",v:ac(e,l=>(l*it).toFixed(2)),tip:"att.w_b: body angular rate per axis, °/s (cyan arcs)"}),m.jsx(Nt,{k:"Pointing error",v:`${et(Ee("adcs.point_err")*it)}°`,tip:"adcs.point_err: angle between the mode's primary axis and its target (0 in off/detumble)"}),m.jsx(Nt,{k:"MTQ torque",v:ac(i,l=>et(l*1e6,3)),tip:"att.tau_mtq: magnetorquer torque per body axis, µN·m (orange arcs; half circle = maximum m_max·|B|)"}),m.jsx(Nt,{k:"MTQ dipole",v:ac(n,l=>et(l*1e3,3)),tip:"adcs.mtq_dipole: commanded magnetic moment per axis, mA·m²"}),s&&m.jsx(Nt,{k:"Field |B|",v:`${et(Math.hypot(s[0],s[1],s[2])*1e6)} µT`,tip:"att.b_b: geomagnetic field strength at the satellite"}),m.jsx(Nt,{k:"Sunlight",v:`${(Ee("env.sun_fraction")*100).toFixed(0)} %`,tip:"env.sun_fraction: visible part of the solar disc"}),m.jsx(Nt,{k:"Attitude",v:ac(t,l=>l.toFixed(2)),tip:"att.q_bi: quaternion w x y z rotating body vectors into the inertial frame"}),m.jsxs("div",{className:"hud-legend",children:[m.jsxs("span",{children:[m.jsx("i",{style:{background:"#ffc14d"}}),"SUN"]}),m.jsxs("span",{children:[m.jsx("i",{style:{background:"#5ad1e6"}}),"NADIR / ω"]}),m.jsxs("span",{children:[m.jsx("i",{style:{background:"#d98cff"}}),"VEL"]}),m.jsxs("span",{children:[m.jsx("i",{style:{background:"#ff7a3d"}}),"τ MTQ"]}),m.jsxs("span",{children:[m.jsx("i",{style:{background:Xy()}}),"LINK"]})]})]})}function QP(){Ot();const t=Zy;return m.jsxs("div",{className:"legend",children:[m.jsxs("div",{className:"legend-title",children:[t.label," ",t.unit&&m.jsxs("span",{className:"dim",children:["[",t.unit,"]"]})]}),m.jsx("div",{className:"legend-bar",style:{background:AP(t.map)}}),m.jsx("div",{className:"legend-ticks num",children:[0,.25,.5,.75,1].map(e=>m.jsx("span",{children:et(t.min+e*(t.max-t.min),3)},e))}),m.jsx("div",{className:"legend-note dim",children:"grey = no value for that part"})]})}function eN(){var l;Ot();const t=wt("att.nadir_b"),e=wt("att.sun_b"),n=(((l=O.params.get("camera.fov_h"))==null?void 0:l.value)??0)*it,i=t?Math.acos(Math.max(-1,Math.min(1,t[2])))*it:NaN,r=e?Math.acos(Math.max(-1,Math.min(1,e[2])))*it:NaN,s=wt("orbit.r_eci"),a=s?Math.asin(6378.137/(Math.hypot(s[0],s[1],s[2])/1e3))*it:NaN,o=Ee("gs.in_view")>.5;return m.jsxs(m.Fragment,{children:[m.jsxs(fm,{title:"CAMERA",children:[m.jsx(Nt,{k:"Field of view",v:`${n.toFixed(0)}°`,tip:"camera.fov_h: horizontal field of view (edit on the Camera entity)"}),m.jsx(Nt,{k:"Off nadir",v:`${i.toFixed(0)}°`,tip:"Angle between the boresight (+Z) and nadir"}),m.jsx(Nt,{k:"Earth disc",v:`${(a*2).toFixed(0)}° wide`,tip:"Angular diameter of the Earth from this altitude"}),m.jsx(Nt,{k:"Sun angle",v:`${r.toFixed(0)}°${r<n/2&&Ee("env.sun_fraction")>0?" IN FOV":""}`,tip:"Angle between the boresight and the Sun"}),m.jsx(Nt,{k:"Light",v:["SUNLIT","PENUMBRA","UMBRA"][Math.round(Ee("env.eclipse"))]??"—",tip:"env.eclipse"}),o&&m.jsx(Nt,{k:"Link margin",v:`${et(Ee("comms.margin"))} dB`,tip:"comms.margin: downlink margin (link line colour)"}),m.jsx("div",{className:"hud-legend",children:m.jsx("span",{className:"dim",children:"view along +Z, +Y up"})})]}),m.jsx(tN,{}),m.jsx("div",{className:"cam-reticle"})]})}function tN(){var a;if(Ot(),!O.settings.showHud)return null;const t=wt("att.w_b")??[0,0,0],e=wt("att.tau_mtq")??[0,0,0],n=wt("att.b_b"),i=(((a=O.params.get("adcs.mtq_dipole"))==null?void 0:a.value)||.05)*(n?Math.hypot(n[0],n[1],n[2]):0),r=O.settings.rateFull*Math.PI/180,s=(o,l,c,h)=>{const d=Math.max(-1,Math.min(1,isFinite(l)?l:0));if(Math.abs(d)<.005)return null;const u=-Math.PI/2,f=u+Math.PI*d,g=p=>`${30+o*Math.cos(p)},${30+o*Math.sin(p)}`,y=Math.abs(f-u)>Math.PI?1:0,v=d>0?1:0;return m.jsxs("g",{className:"arc-spin "+(d>0?"cw":"ccw"),style:{animationDuration:`${3/(.3+Math.abs(d))}s`},children:[m.jsx("path",{d:`M${g(u)} A${o},${o} 0 ${y} ${v} ${g(f)}`,stroke:c,strokeWidth:2.5,fill:"none"}),m.jsx("circle",{cx:30+o*Math.cos(f),cy:30+o*Math.sin(f),r:3,fill:c})]},h)};return m.jsx("div",{className:"arc-gadget",title:`Body rate (cyan, half circle = ${O.settings.rateFull} °/s, Settings) and magnetorquer torque (orange, half circle = m_max·|B|) per body axis. Sense: right-hand rule about the axis.`,children:[0,1,2].map(o=>m.jsxs("div",{className:"arc-cell",children:[m.jsxs("svg",{viewBox:"0 0 60 60",width:56,height:56,children:[m.jsx("circle",{cx:30,cy:30,r:22,stroke:"#1d272e",fill:"none"}),m.jsx("circle",{cx:30,cy:30,r:14,stroke:"#1d272e",fill:"none"}),s(22,t[o]/r,"#5ad1e6","w"),s(14,i>0?e[o]/i:0,"#ff7a3d","t"),m.jsx("text",{x:30,y:34,textAnchor:"middle",fill:"#c9d4da",fontSize:11,children:"XYZ"[o]})]}),m.jsxs("div",{className:"num",children:[(t[o]*it).toFixed(2),"°/s"]}),m.jsxs("div",{className:"num",style:{color:"#ff9a5d"},children:[et(e[o]*1e6,3)," µN·m"]})]},o))})}function Mv({id:t,label:e,tip:n}){const i=O.params.get(t);return!i||!i.options?null:m.jsxs("div",{className:"hud-row hud-ctl",title:n,children:[m.jsx("span",{children:e}),m.jsx("select",{value:String(i.value),onChange:r=>vr.setParam(t,r.target.value),children:i.options.map(r=>m.jsx("option",{value:r,children:r},r))})]})}function Nt({k:t,v:e,tip:n}){return m.jsxs("div",{className:"hud-row",title:n,children:[m.jsx("span",{children:t}),m.jsx("b",{className:"num",children:e})]})}function nN(){Ot();const[t,e]=Se.useState(""),[n,i]=Se.useState(!1),[r,s]=Se.useState(!1),[a,o]=Se.useState(!1),l=[...O.params.values()],c=l.filter(ps).length,h=Se.useMemo(()=>{const y=t.toLowerCase().split(/\s+/).filter(Boolean);return l.filter(v=>{var S;if(n&&!ps(v)||r&&!v.assumed||a&&!v.restart_required)return!1;if(!y.length)return!0;const p=((S=O.entities.get(v.entity))==null?void 0:S.name)??"",_=`${v.id} ${Xx(v)} ${v.description} ${v.group} ${p}`.toLowerCase();return y.every(E=>_.includes(E))})},[t,n,r,a,O.params]),d=new Map;for(const y of h)d.has(y.entity)||d.set(y.entity,[]),d.get(y.entity).push(y);const u=[...O.entities.keys()],f=[...d.keys()].sort((y,v)=>u.indexOf(y)-u.indexOf(v)),g=async()=>{if(confirm(`Reset ${c} modified parameters to the default config?`))for(const y of l.filter(ps))await vr.setParam(y.id,y.default)};return m.jsxs("div",{className:"ppage",children:[m.jsxs("div",{className:"ppage-side",children:[m.jsx("div",{className:"panel-title",children:"PARAMETERS"}),m.jsxs("div",{className:"pp-block",children:[m.jsx("input",{className:"pinput pp-search",placeholder:"search id, name, description…",value:t,autoFocus:!0,onChange:y=>e(y.target.value)}),m.jsxs("div",{className:"pp-filters",children:[m.jsxs("button",{className:"chip"+(n?" on":""),onClick:()=>i(!n),children:["MODIFIED (",c,")"]}),m.jsx("button",{className:"chip"+(r?" on":""),onClick:()=>s(!r),children:"ASSUMED"}),m.jsx("button",{className:"chip"+(a?" on":""),onClick:()=>o(!a),children:"RESTART"})]}),m.jsxs("div",{className:"dim pp-count",children:[h.length," of ",l.length," parameters · ",f.length," entities"]}),m.jsx("button",{className:"btn wide",disabled:!c,onClick:g,children:"RESET ALL MODIFIED TO DEFAULT"}),m.jsx("button",{className:"btn wide accent",onClick:()=>vr.restart(),children:"RESTART MISSION WITH CURRENT VALUES"}),m.jsx("button",{className:"btn wide",onClick:()=>ur({page:"live"}),children:"← BACK TO LIVE VIEW"})]}),m.jsx(iN,{nMod:c}),m.jsxs("div",{className:"pp-block dim pp-help",children:["Edit a value and press Enter. ",m.jsx("b",{children:"MOD"})," marks values that differ from ",m.jsx("span",{className:"mono",children:"config/*.yaml"}),"; ↺ resets one. ",m.jsx("b",{children:"RESTART"})," values (orbit, epoch, seed) apply on mission restart. Toggle ID / NAME in the top bar for variable ids or plain names."]})]}),m.jsxs("div",{className:"ppage-main",children:[f.map(y=>{const v=O.entities.get(y),p=d.get(y),_=p.filter(ps).length;return m.jsxs("section",{className:"pp-ent",children:[m.jsxs("div",{className:"pp-ent-head",children:[m.jsx("span",{children:(v==null?void 0:v.name)??y}),m.jsx("span",{className:"mono dim",children:y}),_>0&&m.jsxs("span",{className:"tag mod",children:[_," MOD"]})]}),p.map(S=>m.jsx($x,{p:S},S.id))]},y)}),!f.length&&m.jsx("div",{className:"empty",children:"No parameter matches."})]})]})}function iN({nMod:t}){const[e,n]=Se.useState([]),[i,r]=Se.useState(""),[s,a]=Se.useState(""),[o,l]=Se.useState(null),c=()=>In("GET","/api/presets").then(n).catch(f=>l(String(f)));Se.useEffect(()=>{c()},[]);const h=async()=>{try{const f=await In("POST","/api/presets",{name:i.trim(),note:s});l(`saved '${f.name}' (${f.n_params} modified parameters)`),r(""),a(""),c()}catch(f){l(String(f.message))}},d=async f=>{try{const g=await In("POST",`/api/presets/${encodeURIComponent(f)}/load`);l(`loaded '${f}': ${g.applied.length} changed`+(g.skipped.length?`, ${g.skipped.length} skipped`:"")+(g.restart_required.length?` · ${g.restart_required.length} need a mission restart`:""))}catch(g){l(String(g.message))}},u=async f=>{if(confirm(`Delete preset '${f}'?`))try{await In("DELETE",`/api/presets/${encodeURIComponent(f)}`),c()}catch(g){l(String(g.message))}};return m.jsxs("div",{className:"pp-block",children:[m.jsx("div",{className:"pgroup-name",style:{padding:"0 0 4px"},children:"DESIGN PRESETS"}),m.jsxs("div",{className:"dim pp-help",children:["A preset stores the ",t," values that differ from the default config. Loading one sets those and resets every other parameter to default."]}),m.jsxs("div",{className:"pp-row",children:[m.jsx("input",{className:"pinput",placeholder:"preset name",value:i,onChange:f=>r(f.target.value),onKeyDown:f=>f.key==="Enter"&&i.trim()&&h()}),m.jsx("button",{className:"btn",disabled:!i.trim(),onClick:h,children:"SAVE"})]}),m.jsx("input",{className:"pinput",placeholder:"note (optional)",value:s,onChange:f=>a(f.target.value),style:{width:"100%",marginTop:4}}),o&&m.jsx("div",{className:"pp-msg",children:o}),m.jsx("table",{className:"grid pp-presets",children:m.jsxs("tbody",{children:[e.map(f=>{var g;return m.jsxs("tr",{title:f.note,children:[m.jsxs("td",{children:[f.name,m.jsxs("div",{className:"dim mono",style:{fontSize:9.5},children:[((g=f.saved_utc)==null?void 0:g.replace("T"," ").replace("Z",""))??""," · ",f.n_params," params"]})]}),m.jsxs("td",{style:{textAlign:"right"},children:[m.jsx("button",{className:"chip",onClick:()=>d(f.name),children:"LOAD"}),m.jsx("button",{className:"chip",onClick:()=>u(f.name),children:"✕"})]})]},f.file)}),!e.length&&m.jsx("tr",{children:m.jsx("td",{className:"dim",children:"No presets yet (files in presets/)."})})]})})]})}const rN=["battery","obc","radio","camera","vat","frame","zp","zm","yp","ym","xp","xm","wing_xp","wing_xm","antenna"],Ev={zp:"Z+",zm:"Z-",yp:"Y+",ym:"Y-",xp:"X+",xm:"X-",wing_xp:"wing X+",wing_xm:"wing X-"};function sN(){Ot();const[t,e]=Se.useState([]),[n,i]=Se.useState({state:"idle"}),[r,s]=Se.useState(null),[a,o]=Se.useState(null),[l,c]=Se.useState({}),[h,d]=Se.useState(null),u=Se.useRef("idle"),f=()=>In("GET","/api/research/runs").then(e).catch(()=>{});Se.useEffect(()=>{f()},[]),Se.useEffect(()=>{let v=!0;const p=()=>In("GET","/api/research/status").then(S=>{v&&(i(S),u.current==="running"&&S.state!=="running"&&(f(),S.state==="done"&&S.id&&s(S.id)),u.current=S.state)}).catch(()=>{});p();const _=setInterval(p,700);return()=>{v=!1,clearInterval(_)}},[]),Se.useEffect(()=>{for(const v of[r,a])v&&!l[v]&&In("GET",`/api/research/runs/${v}`).then(p=>c(_=>({..._,[v]:p}))).catch(p=>d(String(p)))},[r,a]);const g=r?l[r]:void 0,y=a?l[a]:void 0;return m.jsxs("div",{className:"rpage",children:[m.jsxs("div",{className:"rpage-side",children:[m.jsx("div",{className:"panel-title",children:"RESEARCH · LONG RUNS"}),m.jsx(aN,{status:n,onErr:d}),h&&m.jsx("div",{className:"pp-msg",style:{padding:"0 10px"},children:h}),m.jsxs("div",{className:"pp-block",children:[m.jsx("div",{className:"pgroup-name",style:{padding:"0 0 4px"},children:"STORED RUNS (runs/)"}),m.jsx("div",{className:"dim pp-help",children:"A = shown, B = overlaid (dashed) for comparison."}),m.jsx("table",{className:"grid rruns",children:m.jsxs("tbody",{children:[t.map(v=>m.jsxs("tr",{className:v.id===r?"ra":v.id===a?"rb":"",children:[m.jsxs("td",{children:[m.jsx("div",{children:v.name}),m.jsxs("div",{className:"dim mono rsmall",children:[v.created_utc.replace("T"," ").slice(0,16)," · ",fu(v.duration_s)," · ",v.att_model," · ",v.n_overrides," mod"]})]}),m.jsxs("td",{className:"rbtns",children:[m.jsx("button",{className:"chip"+(v.id===r?" on":""),onClick:()=>s(v.id),children:"A"}),m.jsx("button",{className:"chip"+(v.id===a?" on":""),onClick:()=>o(v.id===a?null:v.id),children:"B"}),m.jsx("button",{className:"chip",title:"Delete",onClick:async()=>{confirm(`Delete run '${v.name}'?`)&&(await In("DELETE",`/api/research/runs/${v.id}`).catch(()=>{}),r===v.id&&s(null),a===v.id&&o(null),f())},children:"✕"})]})]},v.id)),!t.length&&m.jsx("tr",{children:m.jsx("td",{className:"dim",children:"No runs yet."})})]})})]}),m.jsx("div",{className:"pp-block",children:m.jsx("button",{className:"btn wide",onClick:()=>ur({page:"live"}),children:"← BACK TO LIVE VIEW"})})]}),m.jsx("div",{className:"rpage-main",children:g?m.jsx(oN,{A:g,B:y}):m.jsx("div",{className:"empty",children:"Start a run or pick a stored run (A) on the left."})})]})}function fu(t){return t>=86400?`${+(t/86400).toFixed(1)} d`:`${+(t/3600).toFixed(1)} h`}function aN({status:t,onErr:e}){var y;const[n,i]=Se.useState(""),[r,s]=Se.useState("2"),[a,o]=Se.useState("orbits"),[l,c]=Se.useState(String(((y=O.params.get("att.model"))==null?void 0:y.value)??"ideal")),h=[...O.params.values()].filter(ps).length,d=O.channels.has("orbit.period")&&O.state?O.state.v[O.channels.get("orbit.period").offset]:5700,u=(Number(r)||0)*(a==="orbits"?d:a==="hours"?3600:86400),f=t.state==="running",g=async()=>{e(null);try{await In("POST","/api/research/start",{name:n.trim()||`${l} ${r} ${a}`,duration_s:Math.round(u),att_model:l})}catch(v){e(String(v.message))}};return m.jsxs("div",{className:"pp-block",children:[m.jsx("div",{className:"pgroup-name",style:{padding:"0 0 4px"},children:"NEW RUN"}),m.jsx("input",{className:"pinput",style:{width:"100%"},placeholder:"run name",value:n,onChange:v=>i(v.target.value)}),m.jsxs("div",{className:"pp-row",children:[m.jsx("input",{className:"pinput",style:{width:70,flex:"none"},value:r,onChange:v=>s(v.target.value)}),m.jsxs("select",{className:"vt-select",value:a,onChange:v=>o(v.target.value),children:[m.jsx("option",{value:"orbits",children:"orbits"}),m.jsx("option",{value:"hours",children:"hours"}),m.jsx("option",{value:"days",children:"days"})]}),m.jsxs("select",{className:"vt-select",value:l,onChange:v=>c(v.target.value),title:"Attitude model for this run",children:[m.jsx("option",{value:"ideal",children:"ideal attitude"}),m.jsx("option",{value:"dynamic",children:"dynamic attitude"})]})]}),m.jsxs("div",{className:"dim pp-help",style:{marginTop:6},children:["= ",fu(u)," simulated, from MET 0 with the ",m.jsx("b",{children:"current parameter set"})," (",h," modified vs default). Runs in a separate process; the live view keeps running."]}),!f&&m.jsx("button",{className:"btn wide accent",disabled:u<60,onClick:g,children:"▶ START RUN"}),f&&m.jsxs("div",{className:"rprog",children:[m.jsx("div",{className:"rprog-bar",children:m.jsx("span",{style:{width:`${(t.progress??0)*100}%`}})}),m.jsxs("div",{className:"mono rsmall",children:[t.name," · ",((t.progress??0)*100).toFixed(0)," % · ",et(t.elapsed_s??0,3)," s",t.eta_s!=null&&` · ETA ${Math.round(t.eta_s)} s`]}),m.jsx("button",{className:"btn wide",onClick:()=>In("POST","/api/research/cancel").catch(()=>{}),children:"CANCEL"})]}),!f&&t.state!=="idle"&&m.jsxs("div",{className:"mono rsmall "+(t.state==="done"?"pos":"neg"),style:{marginTop:6},children:["last: ",t.name," ",t.state,t.error?`: ${t.error.split(`
`)[0]}`:""]})]})}function oc(t,e){const n=t.series[e]??[],i=new Float32Array(n.length);for(let r=0;r<n.length;r++)i[r]=n[r]??NaN;return i}function oN({A:t,B:e}){const[n,i]=Se.useState(["battery","obc","radio","camera","frame"]),r=Se.useMemo(()=>Float64Array.from(t.series.met_s),[t]),s=Se.useMemo(()=>e?Float64Array.from(e.series.met_s):null,[e]),a=Math.max(t.duration_s,(e==null?void 0:e.duration_s)??0),o=Se.useMemo(()=>{const M=oc(t,"sun_frac"),w=[];let x=null;for(let T=0;T<M.length;T++)M[T]<.5&&x===null&&(x=r[T]),M[T]>=.5&&x!==null&&(w.push({x0:x,x1:r[T]}),x=null);return x!==null&&w.push({x0:x,x1:r[r.length-1]}),w},[t,r]),l=t.passes.map(M=>({x0:M.aos_met,x1:M.aos_met+M.duration_s})),c=(M,w,x,T,I,C,F={})=>{const V=oc(M,x);return{label:C?`B ${T}`:T,color:I,unit:M.units[x]??"",x:w,y:V,n:Math.min(w.length,V.length),dashed:C,...F}},h=(M,w,x,T={})=>{const I=[c(t,r,M,w,x,!1,T)];return e&&s&&I.push(c(e,s,M,w,x,!0,T)),I},d=M=>{const w=t.limits[M],x=[];if(Array.isArray(w)&&x.push([w[0],"min",2],[w[1],"max",2]),M==="t_battery_C"&&Array.isArray(t.limits.t_battery_chg_C)){const T=t.limits.t_battery_chg_C;x.push([T[0],"chg min",1],[T[1],"chg max",1])}return x},u=M=>{const w=oc(M,"margin_dB"),x=oc(M,"in_view_frac");for(let T=0;T<w.length;T++)x[T]>0||(w[T]=NaN);return w},f=typeof t.limits.soc_min_pct=="number"?[[t.limits.soc_min_pct,"low",2]]:[],g=typeof t.limits.margin_min_dB=="number"?[[t.limits.margin_min_dB,"min",2]]:[],y={x0:0,x1:a,eclipse:o,pass:l},v=[...h("gen_mW","generation",Mn[2]),...h("cons_mW","consumption",Mn[4]),...h("net_mW","battery net",Mn[0]),...h("soc_pct","SOC",Mn[1],{limits:f})],p=n.flatMap((M,w)=>h(`t_${M}_C`,Ev[M]??M,Mn[w%Mn.length],{limits:d(`t_${M}_C`)})),_=[{label:"margin in view",color:Mn[0],unit:"dB",x:r,y:u(t),n:r.length,limits:g}];e&&s&&_.push({label:"B margin in view",color:Mn[0],unit:"dB",x:s,y:u(e),n:s.length,dashed:!0,limits:g});const S=(M,w)=>{const x=Float64Array.from(M.passes.map(I=>I.aos_met+I.duration_s/2)),T=Float32Array.from(M.passes.map(I=>I.capacity_kB));return[{label:`${w?"B ":""}capacity per pass`,color:Mn[2],unit:"kB/pass",x,y:T,n:x.length,dashed:w}]};_.push(...S(t,!1)),e&&_.push(...S(e,!0));const E=[...h("point_err_deg","pointing error",Mn[3]),...h("rate_deg_s","body rate",Mn[5])];return m.jsxs("div",{className:"results",children:[m.jsxs("div",{className:"rhead",children:[m.jsxs("div",{children:[m.jsx("div",{className:"insp-name",children:t.name}),m.jsxs("div",{className:"dim mono rsmall",children:[t.id," · ",fu(t.duration_s)," · ",t.att_model," attitude · sample ",t.sample_s," s · epoch ",t.epoch," · seed ",t.seed," · ",t.wall_s.toFixed(0)," s wall · ",Object.keys(t.overrides).length," parameters modified"]}),e&&m.jsxs("div",{className:"mono rsmall",style:{color:"#8fa6ff"},children:["B (dashed): ",e.name," · ",fu(e.duration_s)," · ",e.att_model]})]}),m.jsx("div",{className:"spacer"}),m.jsx("a",{className:"chip",href:`/api/research/runs/${t.id}/series.csv`,children:"A series.csv ⤓"}),m.jsx("a",{className:"chip",href:`/api/research/runs/${t.id}/summary.csv`,children:"A summary.csv ⤓"}),e&&m.jsx("a",{className:"chip",href:`/api/research/runs/${e.id}/series.csv`,children:"B series.csv ⤓"})]}),m.jsx("h4",{className:"rh",children:"POWER AND STATE OF CHARGE"}),m.jsx(lc,{opts:{...y,traces:v,showLimits:!1},height:250}),m.jsxs("h4",{className:"rh",children:["NODE TEMPERATURES WITH LIMITS",m.jsx("span",{className:"rnodes",children:rN.map(M=>m.jsx("button",{className:"chip"+(n.includes(M)?" on":""),onClick:()=>i(n.includes(M)?n.filter(w=>w!==M):[...n,M]),children:Ev[M]??M},M))})]}),m.jsx(lc,{opts:{...y,traces:p,showLimits:!1},height:240}),m.jsx("h4",{className:"rh",children:"LINK MARGIN AND DATA PER PASS"}),m.jsx(lc,{opts:{...y,traces:_,showLimits:!0},height:230}),m.jsx("h4",{className:"rh",children:"POINTING ERROR AND BODY RATE"}),m.jsx(lc,{opts:{...y,traces:E},height:210}),m.jsxs("div",{className:"dim rsmall",style:{margin:"4px 0 10px"},children:["Series are interval means over ",t.sample_s," s. Shading: blue = eclipse, green = pass (A)."]}),m.jsx(cN,{A:t,B:e}),m.jsxs("h4",{className:"rh",children:["PASSES (",t.passes.length,")"]}),m.jsxs("table",{className:"grid",children:[m.jsx("thead",{children:m.jsxs("tr",{children:[m.jsx("th",{children:"#"}),m.jsx("th",{children:"AOS MET"}),m.jsx("th",{children:"DUR"}),m.jsx("th",{children:"MAX EL"}),m.jsx("th",{children:"LINK UP"}),m.jsx("th",{children:"CAPACITY"}),m.jsx("th",{children:"MARGIN MIN / MAX"}),m.jsx("th",{children:"SF7"})]})}),m.jsx("tbody",{children:t.passes.map((M,w)=>m.jsxs("tr",{children:[m.jsx("td",{className:"num dim",children:w+1}),m.jsx("td",{className:"num",children:lN(M.aos_met)}),m.jsxs("td",{className:"num",children:[(M.duration_s/60).toFixed(1)," min"]}),m.jsxs("td",{className:"num",children:[M.max_el_deg.toFixed(0),"°"]}),m.jsxs("td",{className:"num",children:[(M.link_up_s/60).toFixed(1)," min"]}),m.jsxs("td",{className:"num",children:[et(M.capacity_kB)," kB"]}),m.jsxs("td",{className:"num",children:[M.min_margin_dB==null?"—":et(M.min_margin_dB)," / ",M.max_margin_dB==null?"—":et(M.max_margin_dB)," dB"]}),m.jsxs("td",{className:"num",children:[(M.sf7_s/60).toFixed(1)," min"]})]},w))})]})]})}function lN(t){const e=Math.floor(t/86400),n=Math.floor(t%86400/3600),i=Math.floor(t%3600/60);return`+${e}d ${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function cN({A:t,B:e}){const[n,i]=Se.useState({temperatures:!1}),r=new Map(((e==null?void 0:e.summary)??[]).map(a=>[a.key,a.value])),s=new Map;for(const a of t.summary)s.has(a.group)||s.set(a.group,[]),s.get(a.group).push(a);return m.jsxs(m.Fragment,{children:[m.jsx("h4",{className:"rh",children:"SUMMARY"}),m.jsxs("table",{className:"grid rsum",children:[m.jsx("thead",{children:m.jsxs("tr",{children:[m.jsx("th",{children:"METRIC"}),m.jsx("th",{style:{textAlign:"right"},children:"A"}),e&&m.jsx("th",{style:{textAlign:"right"},children:"B"}),e&&m.jsx("th",{style:{textAlign:"right"},children:"B − A"}),m.jsx("th",{children:"UNIT"})]})}),[...s.entries()].map(([a,o])=>{const l=n[a]===!1;return m.jsxs("tbody",{children:[m.jsx("tr",{className:"rsum-g",onClick:()=>i({...n,[a]:l}),children:m.jsxs("td",{colSpan:e?5:3,children:[l?"▸":"▾"," ",a.toUpperCase()," ",m.jsxs("span",{className:"dim",children:["(",o.length,")"]})]})}),!l&&o.map(c=>{const h=r.get(c.key),d=h!=null&&c.value!=null?h-c.value:null;return m.jsxs("tr",{children:[m.jsx("td",{title:c.key,children:O.naming==="id"?c.key:c.label}),m.jsx("td",{className:"num",style:{textAlign:"right"},children:c.value==null?"—":et(c.value)}),e&&m.jsx("td",{className:"num",style:{textAlign:"right"},children:h==null?"—":et(h)}),e&&m.jsx("td",{className:"num "+(d==null||Math.abs(d)<1e-9?"zero":d>0?"pos":"neg"),style:{textAlign:"right"},children:d==null?"—":(d>0?"+":"")+et(d)}),m.jsx("td",{className:"dim mono",children:c.unit})]},c.key)})]},a)})]})]})}function lc({opts:t,height:e}){const n=Se.useRef(null),i=Se.useRef(null),r=Se.useRef(t);return r.current=t,Se.useEffect(()=>{const s=()=>{const h=n.current;if(!h)return;const d=window.devicePixelRatio||1,u=h.clientWidth,f=h.clientHeight;if(!u||!f)return;(h.width!==u*d||h.height!==f*d)&&(h.width=u*d,h.height=f*d);const g=h.getContext("2d");g.setTransform(d,0,0,d,0,0),Yx(g,u,f,{...r.current,hoverPx:i.current,xTitle:"MET"})};s();const a=n.current,o=h=>{i.current=h.clientX-a.getBoundingClientRect().left,requestAnimationFrame(s)},l=()=>{i.current=null,requestAnimationFrame(s)};a.addEventListener("mousemove",o),a.addEventListener("mouseleave",l);const c=new ResizeObserver(s);return c.observe(a),()=>{a.removeEventListener("mousemove",o),a.removeEventListener("mouseleave",l),c.disconnect()}},[t]),m.jsx("canvas",{ref:n,className:"rplot",style:{height:e}})}function uN(){Ot();const t=CE(l=>l.schema!==null),e=O.page,n=O.settings,i=n.uiScale,r=`${n.showLeft?n.leftW:0}px minmax(0, 1fr) ${n.showRight?n.rightW:0}px`,s=n.barOpacity>0,a=s?{"--inset-l":`${n.showLeft?n.leftW:0}px`,"--inset-r":`${n.showRight?n.rightW:0}px`,"--inset-b":`${n.showBottom?n.bottomH:0}px`,"--bar-a":String(n.barOpacity)}:{},o=`44px minmax(0, 1fr) ${n.showBottom?n.bottomH:0}px`;return m.jsxs("div",{className:"app"+(s?" glass":""),style:{gridTemplateColumns:r,gridTemplateRows:o,zoom:i,width:`${100/i}vw`,height:`${100/i}vh`,...a},children:[m.jsx(WE,{}),m.jsx("aside",{className:"left panel",style:{display:n.showLeft?void 0:"none"},children:t&&m.jsx(YE,{})}),m.jsx("main",{className:"centre",children:m.jsx(KP,{})}),m.jsx("aside",{className:"right panel",style:{display:n.showRight?void 0:"none"},children:t&&m.jsx(JE,{})}),m.jsx("section",{className:"bottom panel",style:{display:n.showBottom?void 0:"none"},children:t&&m.jsx(pw,{})}),e==="live"&&n.showLeft&&m.jsx(oh,{kind:"left"}),e==="live"&&n.showRight&&m.jsx(oh,{kind:"right"}),e==="live"&&n.showBottom&&m.jsx(oh,{kind:"bottom"}),t&&e==="params"&&m.jsx("div",{className:"page",children:m.jsx(nN,{})}),t&&e==="research"&&m.jsx("div",{className:"page",children:m.jsx(sN,{})})]})}function oh({kind:t}){const e=O.settings,n=Se.useRef(null),i=t==="left"?{left:e.leftW-3,top:44,bottom:0,width:6,cursor:"col-resize"}:t==="right"?{right:e.rightW-3,top:44,bottom:0,width:6,cursor:"col-resize"}:{left:e.showLeft?e.leftW:0,right:e.showRight?e.rightW:0,bottom:e.bottomH-3,height:6,cursor:"row-resize"},r=o=>{o.target.setPointerCapture(o.pointerId),n.current={x:o.clientX,y:o.clientY,v:t==="left"?e.leftW:t==="right"?e.rightW:e.bottomH}},s=o=>{const l=n.current;if(!l)return;const c=O.settings.uiScale,h=(o.clientX-l.x)/c,d=(o.clientY-l.y)/c;sn(t==="left"?{leftW:lh(l.v+h,160,700)}:t==="right"?{rightW:lh(l.v-h,220,800)}:{bottomH:lh(l.v-d,80,900)})},a=()=>sn(t==="left"?{leftW:270}:t==="right"?{rightW:350}:{bottomH:230});return m.jsx("div",{className:"splitter",style:i,onPointerDown:r,onPointerMove:s,onPointerUp:()=>n.current=null,onDoubleClick:a,title:"Drag to resize; double-click for the default size"})}const lh=(t,e,n)=>Math.max(e,Math.min(n,t));zx();Fx(document.getElementById("root")).render(m.jsx(uN,{}));
