(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var __={exports:{}},hu={},v_={exports:{}},Xe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Vo=Symbol.for("react.element"),Ky=Symbol.for("react.portal"),Zy=Symbol.for("react.fragment"),Jy=Symbol.for("react.strict_mode"),Qy=Symbol.for("react.profiler"),eS=Symbol.for("react.provider"),tS=Symbol.for("react.context"),nS=Symbol.for("react.forward_ref"),iS=Symbol.for("react.suspense"),rS=Symbol.for("react.memo"),sS=Symbol.for("react.lazy"),Em=Symbol.iterator;function aS(t){return t===null||typeof t!="object"?null:(t=Em&&t[Em]||t["@@iterator"],typeof t=="function"?t:null)}var x_={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},y_=Object.assign,S_={};function Pa(t,e,n){this.props=t,this.context=e,this.refs=S_,this.updater=n||x_}Pa.prototype.isReactComponent={};Pa.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};Pa.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function M_(){}M_.prototype=Pa.prototype;function Xf(t,e,n){this.props=t,this.context=e,this.refs=S_,this.updater=n||x_}var $f=Xf.prototype=new M_;$f.constructor=Xf;y_($f,Pa.prototype);$f.isPureReactComponent=!0;var wm=Array.isArray,E_=Object.prototype.hasOwnProperty,Yf={current:null},w_={key:!0,ref:!0,__self:!0,__source:!0};function T_(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)E_.call(e,i)&&!w_.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var c=Array(o),l=0;l<o;l++)c[l]=arguments[l+2];r.children=c}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:Vo,type:t,key:s,ref:a,props:r,_owner:Yf.current}}function oS(t,e){return{$$typeof:Vo,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function qf(t){return typeof t=="object"&&t!==null&&t.$$typeof===Vo}function lS(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var Tm=/\/+/g;function ku(t,e){return typeof t=="object"&&t!==null&&t.key!=null?lS(""+t.key):e.toString(36)}function ac(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case Vo:case Ky:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+ku(a,0):i,wm(r)?(n="",t!=null&&(n=t.replace(Tm,"$&/")+"/"),ac(r,e,n,"",function(l){return l})):r!=null&&(qf(r)&&(r=oS(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(Tm,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",wm(t))for(var o=0;o<t.length;o++){s=t[o];var c=i+ku(s,o);a+=ac(s,e,n,c,r)}else if(c=aS(t),typeof c=="function")for(t=c.call(t),o=0;!(s=t.next()).done;)s=s.value,c=i+ku(s,o++),a+=ac(s,e,n,c,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function nl(t,e,n){if(t==null)return t;var i=[],r=0;return ac(t,i,"","",function(s){return e.call(n,s,r++)}),i}function cS(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var An={current:null},oc={transition:null},uS={ReactCurrentDispatcher:An,ReactCurrentBatchConfig:oc,ReactCurrentOwner:Yf};function b_(){throw Error("act(...) is not supported in production builds of React.")}Xe.Children={map:nl,forEach:function(t,e,n){nl(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return nl(t,function(){e++}),e},toArray:function(t){return nl(t,function(e){return e})||[]},only:function(t){if(!qf(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Xe.Component=Pa;Xe.Fragment=Zy;Xe.Profiler=Qy;Xe.PureComponent=Xf;Xe.StrictMode=Jy;Xe.Suspense=iS;Xe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=uS;Xe.act=b_;Xe.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=y_({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=Yf.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(c in e)E_.call(e,c)&&!w_.hasOwnProperty(c)&&(i[c]=e[c]===void 0&&o!==void 0?o[c]:e[c])}var c=arguments.length-2;if(c===1)i.children=n;else if(1<c){o=Array(c);for(var l=0;l<c;l++)o[l]=arguments[l+2];i.children=o}return{$$typeof:Vo,type:t.type,key:r,ref:s,props:i,_owner:a}};Xe.createContext=function(t){return t={$$typeof:tS,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:eS,_context:t},t.Consumer=t};Xe.createElement=T_;Xe.createFactory=function(t){var e=T_.bind(null,t);return e.type=t,e};Xe.createRef=function(){return{current:null}};Xe.forwardRef=function(t){return{$$typeof:nS,render:t}};Xe.isValidElement=qf;Xe.lazy=function(t){return{$$typeof:sS,_payload:{_status:-1,_result:t},_init:cS}};Xe.memo=function(t,e){return{$$typeof:rS,type:t,compare:e===void 0?null:e}};Xe.startTransition=function(t){var e=oc.transition;oc.transition={};try{t()}finally{oc.transition=e}};Xe.unstable_act=b_;Xe.useCallback=function(t,e){return An.current.useCallback(t,e)};Xe.useContext=function(t){return An.current.useContext(t)};Xe.useDebugValue=function(){};Xe.useDeferredValue=function(t){return An.current.useDeferredValue(t)};Xe.useEffect=function(t,e){return An.current.useEffect(t,e)};Xe.useId=function(){return An.current.useId()};Xe.useImperativeHandle=function(t,e,n){return An.current.useImperativeHandle(t,e,n)};Xe.useInsertionEffect=function(t,e){return An.current.useInsertionEffect(t,e)};Xe.useLayoutEffect=function(t,e){return An.current.useLayoutEffect(t,e)};Xe.useMemo=function(t,e){return An.current.useMemo(t,e)};Xe.useReducer=function(t,e,n){return An.current.useReducer(t,e,n)};Xe.useRef=function(t){return An.current.useRef(t)};Xe.useState=function(t){return An.current.useState(t)};Xe.useSyncExternalStore=function(t,e,n){return An.current.useSyncExternalStore(t,e,n)};Xe.useTransition=function(){return An.current.useTransition()};Xe.version="18.3.1";v_.exports=Xe;var Se=v_.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var dS=Se,hS=Symbol.for("react.element"),fS=Symbol.for("react.fragment"),pS=Object.prototype.hasOwnProperty,mS=dS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,gS={key:!0,ref:!0,__self:!0,__source:!0};function A_(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)pS.call(e,i)&&!gS.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:hS,type:t,key:s,ref:a,props:r,_owner:mS.current}}hu.Fragment=fS;hu.jsx=A_;hu.jsxs=A_;__.exports=hu;var m=__.exports,R_={exports:{}},qn={},C_={exports:{}},P_={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(O,U){var G=O.length;O.push(U);e:for(;0<G;){var Y=G-1>>>1,ie=O[Y];if(0<r(ie,U))O[Y]=U,O[G]=ie,G=Y;else break e}}function n(O){return O.length===0?null:O[0]}function i(O){if(O.length===0)return null;var U=O[0],G=O.pop();if(G!==U){O[0]=G;e:for(var Y=0,ie=O.length,Te=ie>>>1;Y<Te;){var q=2*(Y+1)-1,le=O[q],ge=q+1,Ee=O[ge];if(0>r(le,G))ge<ie&&0>r(Ee,le)?(O[Y]=Ee,O[ge]=G,Y=ge):(O[Y]=le,O[q]=G,Y=q);else if(ge<ie&&0>r(Ee,G))O[Y]=Ee,O[ge]=G,Y=ge;else break e}}return U}function r(O,U){var G=O.sortIndex-U.sortIndex;return G!==0?G:O.id-U.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var c=[],l=[],h=1,d=null,u=3,f=!1,g=!1,y=!1,_=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function S(O){for(var U=n(l);U!==null;){if(U.callback===null)i(l);else if(U.startTime<=O)i(l),U.sortIndex=U.expirationTime,e(c,U);else break;U=n(l)}}function E(O){if(y=!1,S(O),!g)if(n(c)!==null)g=!0,K(M);else{var U=n(l);U!==null&&L(E,U.startTime-O)}}function M(O,U){g=!1,y&&(y=!1,p(T),T=-1),f=!0;var G=u;try{for(S(U),d=n(c);d!==null&&(!(d.expirationTime>U)||O&&!F());){var Y=d.callback;if(typeof Y=="function"){d.callback=null,u=d.priorityLevel;var ie=Y(d.expirationTime<=U);U=t.unstable_now(),typeof ie=="function"?d.callback=ie:d===n(c)&&i(c),S(U)}else i(c);d=n(c)}if(d!==null)var Te=!0;else{var q=n(l);q!==null&&L(E,q.startTime-U),Te=!1}return Te}finally{d=null,u=G,f=!1}}var w=!1,x=null,T=-1,I=5,C=-1;function F(){return!(t.unstable_now()-C<I)}function V(){if(x!==null){var O=t.unstable_now();C=O;var U=!0;try{U=x(!0,O)}finally{U?z():(w=!1,x=null)}}else w=!1}var z;if(typeof v=="function")z=function(){v(V)};else if(typeof MessageChannel<"u"){var P=new MessageChannel,W=P.port2;P.port1.onmessage=V,z=function(){W.postMessage(null)}}else z=function(){_(V,0)};function K(O){x=O,w||(w=!0,z())}function L(O,U){T=_(function(){O(t.unstable_now())},U)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(O){O.callback=null},t.unstable_continueExecution=function(){g||f||(g=!0,K(M))},t.unstable_forceFrameRate=function(O){0>O||125<O?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):I=0<O?Math.floor(1e3/O):5},t.unstable_getCurrentPriorityLevel=function(){return u},t.unstable_getFirstCallbackNode=function(){return n(c)},t.unstable_next=function(O){switch(u){case 1:case 2:case 3:var U=3;break;default:U=u}var G=u;u=U;try{return O()}finally{u=G}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(O,U){switch(O){case 1:case 2:case 3:case 4:case 5:break;default:O=3}var G=u;u=O;try{return U()}finally{u=G}},t.unstable_scheduleCallback=function(O,U,G){var Y=t.unstable_now();switch(typeof G=="object"&&G!==null?(G=G.delay,G=typeof G=="number"&&0<G?Y+G:Y):G=Y,O){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=G+ie,O={id:h++,callback:U,priorityLevel:O,startTime:G,expirationTime:ie,sortIndex:-1},G>Y?(O.sortIndex=G,e(l,O),n(c)===null&&O===n(l)&&(y?(p(T),T=-1):y=!0,L(E,G-Y))):(O.sortIndex=ie,e(c,O),g||f||(g=!0,K(M))),O},t.unstable_shouldYield=F,t.unstable_wrapCallback=function(O){var U=u;return function(){var G=u;u=U;try{return O.apply(this,arguments)}finally{u=G}}}})(P_);C_.exports=P_;var _S=C_.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var vS=Se,Yn=_S;function se(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var N_=new Set,xo={};function Ts(t,e){va(t,e),va(t+"Capture",e)}function va(t,e){for(xo[t]=e,t=0;t<e.length;t++)N_.add(e[t])}var dr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),nh=Object.prototype.hasOwnProperty,xS=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,bm={},Am={};function yS(t){return nh.call(Am,t)?!0:nh.call(bm,t)?!1:xS.test(t)?Am[t]=!0:(bm[t]=!0,!1)}function SS(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function MS(t,e,n,i){if(e===null||typeof e>"u"||SS(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Rn(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var on={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){on[t]=new Rn(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];on[e]=new Rn(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){on[t]=new Rn(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){on[t]=new Rn(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){on[t]=new Rn(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){on[t]=new Rn(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){on[t]=new Rn(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){on[t]=new Rn(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){on[t]=new Rn(t,5,!1,t.toLowerCase(),null,!1,!1)});var Kf=/[\-:]([a-z])/g;function Zf(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Kf,Zf);on[e]=new Rn(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Kf,Zf);on[e]=new Rn(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Kf,Zf);on[e]=new Rn(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){on[t]=new Rn(t,1,!1,t.toLowerCase(),null,!1,!1)});on.xlinkHref=new Rn("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){on[t]=new Rn(t,1,!1,t.toLowerCase(),null,!0,!0)});function Jf(t,e,n,i){var r=on.hasOwnProperty(e)?on[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(MS(e,n,r,i)&&(n=null),i||r===null?yS(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var vr=vS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,il=Symbol.for("react.element"),qs=Symbol.for("react.portal"),Ks=Symbol.for("react.fragment"),Qf=Symbol.for("react.strict_mode"),ih=Symbol.for("react.profiler"),L_=Symbol.for("react.provider"),D_=Symbol.for("react.context"),ep=Symbol.for("react.forward_ref"),rh=Symbol.for("react.suspense"),sh=Symbol.for("react.suspense_list"),tp=Symbol.for("react.memo"),Rr=Symbol.for("react.lazy"),I_=Symbol.for("react.offscreen"),Rm=Symbol.iterator;function Fa(t){return t===null||typeof t!="object"?null:(t=Rm&&t[Rm]||t["@@iterator"],typeof t=="function"?t:null)}var At=Object.assign,Bu;function eo(t){if(Bu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Bu=e&&e[1]||""}return`
`+Bu+t}var zu=!1;function Hu(t,e){if(!t||zu)return"";zu=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(l){var i=l}Reflect.construct(t,[],e)}else{try{e.call()}catch(l){i=l}t.call(e.prototype)}else{try{throw Error()}catch(l){i=l}t()}}catch(l){if(l&&i&&typeof l.stack=="string"){for(var r=l.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var c=`
`+r[a].replace(" at new "," at ");return t.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",t.displayName)),c}while(1<=a&&0<=o);break}}}finally{zu=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?eo(t):""}function ES(t){switch(t.tag){case 5:return eo(t.type);case 16:return eo("Lazy");case 13:return eo("Suspense");case 19:return eo("SuspenseList");case 0:case 2:case 15:return t=Hu(t.type,!1),t;case 11:return t=Hu(t.type.render,!1),t;case 1:return t=Hu(t.type,!0),t;default:return""}}function ah(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Ks:return"Fragment";case qs:return"Portal";case ih:return"Profiler";case Qf:return"StrictMode";case rh:return"Suspense";case sh:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case D_:return(t.displayName||"Context")+".Consumer";case L_:return(t._context.displayName||"Context")+".Provider";case ep:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case tp:return e=t.displayName||null,e!==null?e:ah(t.type)||"Memo";case Rr:e=t._payload,t=t._init;try{return ah(t(e))}catch{}}return null}function wS(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return ah(e);case 8:return e===Qf?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function jr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function U_(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function TS(t){var e=U_(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function rl(t){t._valueTracker||(t._valueTracker=TS(t))}function F_(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=U_(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Tc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function oh(t,e){var n=e.checked;return At({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function Cm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=jr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function O_(t,e){e=e.checked,e!=null&&Jf(t,"checked",e,!1)}function lh(t,e){O_(t,e);var n=jr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?ch(t,e.type,n):e.hasOwnProperty("defaultValue")&&ch(t,e.type,jr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Pm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function ch(t,e,n){(e!=="number"||Tc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var to=Array.isArray;function la(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+jr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function uh(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(se(91));return At({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function Nm(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(se(92));if(to(n)){if(1<n.length)throw Error(se(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:jr(n)}}function k_(t,e){var n=jr(e.value),i=jr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Lm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function B_(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function dh(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?B_(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var sl,z_=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(sl=sl||document.createElement("div"),sl.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=sl.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function yo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var oo={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},bS=["Webkit","ms","Moz","O"];Object.keys(oo).forEach(function(t){bS.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),oo[e]=oo[t]})});function H_(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||oo.hasOwnProperty(t)&&oo[t]?(""+e).trim():e+"px"}function G_(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=H_(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var AS=At({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function hh(t,e){if(e){if(AS[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(se(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(se(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(se(61))}if(e.style!=null&&typeof e.style!="object")throw Error(se(62))}}function fh(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ph=null;function np(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var mh=null,ca=null,ua=null;function Dm(t){if(t=Xo(t)){if(typeof mh!="function")throw Error(se(280));var e=t.stateNode;e&&(e=_u(e),mh(t.stateNode,t.type,e))}}function V_(t){ca?ua?ua.push(t):ua=[t]:ca=t}function W_(){if(ca){var t=ca,e=ua;if(ua=ca=null,Dm(t),e)for(t=0;t<e.length;t++)Dm(e[t])}}function j_(t,e){return t(e)}function X_(){}var Gu=!1;function $_(t,e,n){if(Gu)return t(e,n);Gu=!0;try{return j_(t,e,n)}finally{Gu=!1,(ca!==null||ua!==null)&&(X_(),W_())}}function So(t,e){var n=t.stateNode;if(n===null)return null;var i=_u(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(se(231,e,typeof n));return n}var gh=!1;if(dr)try{var Oa={};Object.defineProperty(Oa,"passive",{get:function(){gh=!0}}),window.addEventListener("test",Oa,Oa),window.removeEventListener("test",Oa,Oa)}catch{gh=!1}function RS(t,e,n,i,r,s,a,o,c){var l=Array.prototype.slice.call(arguments,3);try{e.apply(n,l)}catch(h){this.onError(h)}}var lo=!1,bc=null,Ac=!1,_h=null,CS={onError:function(t){lo=!0,bc=t}};function PS(t,e,n,i,r,s,a,o,c){lo=!1,bc=null,RS.apply(CS,arguments)}function NS(t,e,n,i,r,s,a,o,c){if(PS.apply(this,arguments),lo){if(lo){var l=bc;lo=!1,bc=null}else throw Error(se(198));Ac||(Ac=!0,_h=l)}}function bs(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Y_(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function Im(t){if(bs(t)!==t)throw Error(se(188))}function LS(t){var e=t.alternate;if(!e){if(e=bs(t),e===null)throw Error(se(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return Im(r),t;if(s===i)return Im(r),e;s=s.sibling}throw Error(se(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(se(189))}}if(n.alternate!==i)throw Error(se(190))}if(n.tag!==3)throw Error(se(188));return n.stateNode.current===n?t:e}function q_(t){return t=LS(t),t!==null?K_(t):null}function K_(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=K_(t);if(e!==null)return e;t=t.sibling}return null}var Z_=Yn.unstable_scheduleCallback,Um=Yn.unstable_cancelCallback,DS=Yn.unstable_shouldYield,IS=Yn.unstable_requestPaint,Nt=Yn.unstable_now,US=Yn.unstable_getCurrentPriorityLevel,ip=Yn.unstable_ImmediatePriority,J_=Yn.unstable_UserBlockingPriority,Rc=Yn.unstable_NormalPriority,FS=Yn.unstable_LowPriority,Q_=Yn.unstable_IdlePriority,fu=null,Fi=null;function OS(t){if(Fi&&typeof Fi.onCommitFiberRoot=="function")try{Fi.onCommitFiberRoot(fu,t,void 0,(t.current.flags&128)===128)}catch{}}var xi=Math.clz32?Math.clz32:zS,kS=Math.log,BS=Math.LN2;function zS(t){return t>>>=0,t===0?32:31-(kS(t)/BS|0)|0}var al=64,ol=4194304;function no(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function Cc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=no(o):(s&=a,s!==0&&(i=no(s)))}else a=n&~r,a!==0?i=no(a):s!==0&&(i=no(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-xi(e),r=1<<n,i|=t[n],e&=~r;return i}function HS(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function GS(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-xi(s),o=1<<a,c=r[a];c===-1?(!(o&n)||o&i)&&(r[a]=HS(o,e)):c<=e&&(t.expiredLanes|=o),s&=~o}}function vh(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function ev(){var t=al;return al<<=1,!(al&4194240)&&(al=64),t}function Vu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Wo(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-xi(e),t[e]=n}function VS(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-xi(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function rp(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-xi(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var ot=0;function tv(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var nv,sp,iv,rv,sv,xh=!1,ll=[],Or=null,kr=null,Br=null,Mo=new Map,Eo=new Map,Pr=[],WS="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Fm(t,e){switch(t){case"focusin":case"focusout":Or=null;break;case"dragenter":case"dragleave":kr=null;break;case"mouseover":case"mouseout":Br=null;break;case"pointerover":case"pointerout":Mo.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":Eo.delete(e.pointerId)}}function ka(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=Xo(e),e!==null&&sp(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function jS(t,e,n,i,r){switch(e){case"focusin":return Or=ka(Or,t,e,n,i,r),!0;case"dragenter":return kr=ka(kr,t,e,n,i,r),!0;case"mouseover":return Br=ka(Br,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return Mo.set(s,ka(Mo.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,Eo.set(s,ka(Eo.get(s)||null,t,e,n,i,r)),!0}return!1}function av(t){var e=cs(t.target);if(e!==null){var n=bs(e);if(n!==null){if(e=n.tag,e===13){if(e=Y_(n),e!==null){t.blockedOn=e,sv(t.priority,function(){iv(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function lc(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=yh(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);ph=i,n.target.dispatchEvent(i),ph=null}else return e=Xo(n),e!==null&&sp(e),t.blockedOn=n,!1;e.shift()}return!0}function Om(t,e,n){lc(t)&&n.delete(e)}function XS(){xh=!1,Or!==null&&lc(Or)&&(Or=null),kr!==null&&lc(kr)&&(kr=null),Br!==null&&lc(Br)&&(Br=null),Mo.forEach(Om),Eo.forEach(Om)}function Ba(t,e){t.blockedOn===e&&(t.blockedOn=null,xh||(xh=!0,Yn.unstable_scheduleCallback(Yn.unstable_NormalPriority,XS)))}function wo(t){function e(r){return Ba(r,t)}if(0<ll.length){Ba(ll[0],t);for(var n=1;n<ll.length;n++){var i=ll[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Or!==null&&Ba(Or,t),kr!==null&&Ba(kr,t),Br!==null&&Ba(Br,t),Mo.forEach(e),Eo.forEach(e),n=0;n<Pr.length;n++)i=Pr[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Pr.length&&(n=Pr[0],n.blockedOn===null);)av(n),n.blockedOn===null&&Pr.shift()}var da=vr.ReactCurrentBatchConfig,Pc=!0;function $S(t,e,n,i){var r=ot,s=da.transition;da.transition=null;try{ot=1,ap(t,e,n,i)}finally{ot=r,da.transition=s}}function YS(t,e,n,i){var r=ot,s=da.transition;da.transition=null;try{ot=4,ap(t,e,n,i)}finally{ot=r,da.transition=s}}function ap(t,e,n,i){if(Pc){var r=yh(t,e,n,i);if(r===null)Qu(t,e,i,Nc,n),Fm(t,i);else if(jS(r,t,e,n,i))i.stopPropagation();else if(Fm(t,i),e&4&&-1<WS.indexOf(t)){for(;r!==null;){var s=Xo(r);if(s!==null&&nv(s),s=yh(t,e,n,i),s===null&&Qu(t,e,i,Nc,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Qu(t,e,i,null,n)}}var Nc=null;function yh(t,e,n,i){if(Nc=null,t=np(i),t=cs(t),t!==null)if(e=bs(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Y_(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Nc=t,null}function ov(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(US()){case ip:return 1;case J_:return 4;case Rc:case FS:return 16;case Q_:return 536870912;default:return 16}default:return 16}}var Dr=null,op=null,cc=null;function lv(){if(cc)return cc;var t,e=op,n=e.length,i,r="value"in Dr?Dr.value:Dr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return cc=r.slice(t,1<i?1-i:void 0)}function uc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function cl(){return!0}function km(){return!1}function Kn(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?cl:km,this.isPropagationStopped=km,this}return At(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=cl)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=cl)},persist:function(){},isPersistent:cl}),e}var Na={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},lp=Kn(Na),jo=At({},Na,{view:0,detail:0}),qS=Kn(jo),Wu,ju,za,pu=At({},jo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:cp,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==za&&(za&&t.type==="mousemove"?(Wu=t.screenX-za.screenX,ju=t.screenY-za.screenY):ju=Wu=0,za=t),Wu)},movementY:function(t){return"movementY"in t?t.movementY:ju}}),Bm=Kn(pu),KS=At({},pu,{dataTransfer:0}),ZS=Kn(KS),JS=At({},jo,{relatedTarget:0}),Xu=Kn(JS),QS=At({},Na,{animationName:0,elapsedTime:0,pseudoElement:0}),eM=Kn(QS),tM=At({},Na,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),nM=Kn(tM),iM=At({},Na,{data:0}),zm=Kn(iM),rM={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},sM={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},aM={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function oM(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=aM[t])?!!e[t]:!1}function cp(){return oM}var lM=At({},jo,{key:function(t){if(t.key){var e=rM[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=uc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?sM[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:cp,charCode:function(t){return t.type==="keypress"?uc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?uc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),cM=Kn(lM),uM=At({},pu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Hm=Kn(uM),dM=At({},jo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:cp}),hM=Kn(dM),fM=At({},Na,{propertyName:0,elapsedTime:0,pseudoElement:0}),pM=Kn(fM),mM=At({},pu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),gM=Kn(mM),_M=[9,13,27,32],up=dr&&"CompositionEvent"in window,co=null;dr&&"documentMode"in document&&(co=document.documentMode);var vM=dr&&"TextEvent"in window&&!co,cv=dr&&(!up||co&&8<co&&11>=co),Gm=" ",Vm=!1;function uv(t,e){switch(t){case"keyup":return _M.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function dv(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Zs=!1;function xM(t,e){switch(t){case"compositionend":return dv(e);case"keypress":return e.which!==32?null:(Vm=!0,Gm);case"textInput":return t=e.data,t===Gm&&Vm?null:t;default:return null}}function yM(t,e){if(Zs)return t==="compositionend"||!up&&uv(t,e)?(t=lv(),cc=op=Dr=null,Zs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return cv&&e.locale!=="ko"?null:e.data;default:return null}}var SM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Wm(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!SM[t.type]:e==="textarea"}function hv(t,e,n,i){V_(i),e=Lc(e,"onChange"),0<e.length&&(n=new lp("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var uo=null,To=null;function MM(t){Ev(t,0)}function mu(t){var e=ea(t);if(F_(e))return t}function EM(t,e){if(t==="change")return e}var fv=!1;if(dr){var $u;if(dr){var Yu="oninput"in document;if(!Yu){var jm=document.createElement("div");jm.setAttribute("oninput","return;"),Yu=typeof jm.oninput=="function"}$u=Yu}else $u=!1;fv=$u&&(!document.documentMode||9<document.documentMode)}function Xm(){uo&&(uo.detachEvent("onpropertychange",pv),To=uo=null)}function pv(t){if(t.propertyName==="value"&&mu(To)){var e=[];hv(e,To,t,np(t)),$_(MM,e)}}function wM(t,e,n){t==="focusin"?(Xm(),uo=e,To=n,uo.attachEvent("onpropertychange",pv)):t==="focusout"&&Xm()}function TM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return mu(To)}function bM(t,e){if(t==="click")return mu(e)}function AM(t,e){if(t==="input"||t==="change")return mu(e)}function RM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Si=typeof Object.is=="function"?Object.is:RM;function bo(t,e){if(Si(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!nh.call(e,r)||!Si(t[r],e[r]))return!1}return!0}function $m(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Ym(t,e){var n=$m(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=$m(n)}}function mv(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?mv(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function gv(){for(var t=window,e=Tc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Tc(t.document)}return e}function dp(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function CM(t){var e=gv(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&mv(n.ownerDocument.documentElement,n)){if(i!==null&&dp(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=Ym(n,s);var a=Ym(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var PM=dr&&"documentMode"in document&&11>=document.documentMode,Js=null,Sh=null,ho=null,Mh=!1;function qm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;Mh||Js==null||Js!==Tc(i)||(i=Js,"selectionStart"in i&&dp(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),ho&&bo(ho,i)||(ho=i,i=Lc(Sh,"onSelect"),0<i.length&&(e=new lp("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Js)))}function ul(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Qs={animationend:ul("Animation","AnimationEnd"),animationiteration:ul("Animation","AnimationIteration"),animationstart:ul("Animation","AnimationStart"),transitionend:ul("Transition","TransitionEnd")},qu={},_v={};dr&&(_v=document.createElement("div").style,"AnimationEvent"in window||(delete Qs.animationend.animation,delete Qs.animationiteration.animation,delete Qs.animationstart.animation),"TransitionEvent"in window||delete Qs.transitionend.transition);function gu(t){if(qu[t])return qu[t];if(!Qs[t])return t;var e=Qs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in _v)return qu[t]=e[n];return t}var vv=gu("animationend"),xv=gu("animationiteration"),yv=gu("animationstart"),Sv=gu("transitionend"),Mv=new Map,Km="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Kr(t,e){Mv.set(t,e),Ts(e,[t])}for(var Ku=0;Ku<Km.length;Ku++){var Zu=Km[Ku],NM=Zu.toLowerCase(),LM=Zu[0].toUpperCase()+Zu.slice(1);Kr(NM,"on"+LM)}Kr(vv,"onAnimationEnd");Kr(xv,"onAnimationIteration");Kr(yv,"onAnimationStart");Kr("dblclick","onDoubleClick");Kr("focusin","onFocus");Kr("focusout","onBlur");Kr(Sv,"onTransitionEnd");va("onMouseEnter",["mouseout","mouseover"]);va("onMouseLeave",["mouseout","mouseover"]);va("onPointerEnter",["pointerout","pointerover"]);va("onPointerLeave",["pointerout","pointerover"]);Ts("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ts("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ts("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ts("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ts("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ts("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var io="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),DM=new Set("cancel close invalid load scroll toggle".split(" ").concat(io));function Zm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,NS(i,e,void 0,t),t.currentTarget=null}function Ev(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],c=o.instance,l=o.currentTarget;if(o=o.listener,c!==s&&r.isPropagationStopped())break e;Zm(r,o,l),s=c}else for(a=0;a<i.length;a++){if(o=i[a],c=o.instance,l=o.currentTarget,o=o.listener,c!==s&&r.isPropagationStopped())break e;Zm(r,o,l),s=c}}}if(Ac)throw t=_h,Ac=!1,_h=null,t}function mt(t,e){var n=e[Ah];n===void 0&&(n=e[Ah]=new Set);var i=t+"__bubble";n.has(i)||(wv(e,t,2,!1),n.add(i))}function Ju(t,e,n){var i=0;e&&(i|=4),wv(n,t,i,e)}var dl="_reactListening"+Math.random().toString(36).slice(2);function Ao(t){if(!t[dl]){t[dl]=!0,N_.forEach(function(n){n!=="selectionchange"&&(DM.has(n)||Ju(n,!1,t),Ju(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[dl]||(e[dl]=!0,Ju("selectionchange",!1,e))}}function wv(t,e,n,i){switch(ov(e)){case 1:var r=$S;break;case 4:r=YS;break;default:r=ap}n=r.bind(null,e,n,t),r=void 0,!gh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Qu(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var c=a.tag;if((c===3||c===4)&&(c=a.stateNode.containerInfo,c===r||c.nodeType===8&&c.parentNode===r))return;a=a.return}for(;o!==null;){if(a=cs(o),a===null)return;if(c=a.tag,c===5||c===6){i=s=a;continue e}o=o.parentNode}}i=i.return}$_(function(){var l=s,h=np(n),d=[];e:{var u=Mv.get(t);if(u!==void 0){var f=lp,g=t;switch(t){case"keypress":if(uc(n)===0)break e;case"keydown":case"keyup":f=cM;break;case"focusin":g="focus",f=Xu;break;case"focusout":g="blur",f=Xu;break;case"beforeblur":case"afterblur":f=Xu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=Bm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=ZS;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=hM;break;case vv:case xv:case yv:f=eM;break;case Sv:f=pM;break;case"scroll":f=qS;break;case"wheel":f=gM;break;case"copy":case"cut":case"paste":f=nM;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=Hm}var y=(e&4)!==0,_=!y&&t==="scroll",p=y?u!==null?u+"Capture":null:u;y=[];for(var v=l,S;v!==null;){S=v;var E=S.stateNode;if(S.tag===5&&E!==null&&(S=E,p!==null&&(E=So(v,p),E!=null&&y.push(Ro(v,E,S)))),_)break;v=v.return}0<y.length&&(u=new f(u,g,null,n,h),d.push({event:u,listeners:y}))}}if(!(e&7)){e:{if(u=t==="mouseover"||t==="pointerover",f=t==="mouseout"||t==="pointerout",u&&n!==ph&&(g=n.relatedTarget||n.fromElement)&&(cs(g)||g[hr]))break e;if((f||u)&&(u=h.window===h?h:(u=h.ownerDocument)?u.defaultView||u.parentWindow:window,f?(g=n.relatedTarget||n.toElement,f=l,g=g?cs(g):null,g!==null&&(_=bs(g),g!==_||g.tag!==5&&g.tag!==6)&&(g=null)):(f=null,g=l),f!==g)){if(y=Bm,E="onMouseLeave",p="onMouseEnter",v="mouse",(t==="pointerout"||t==="pointerover")&&(y=Hm,E="onPointerLeave",p="onPointerEnter",v="pointer"),_=f==null?u:ea(f),S=g==null?u:ea(g),u=new y(E,v+"leave",f,n,h),u.target=_,u.relatedTarget=S,E=null,cs(h)===l&&(y=new y(p,v+"enter",g,n,h),y.target=S,y.relatedTarget=_,E=y),_=E,f&&g)t:{for(y=f,p=g,v=0,S=y;S;S=Rs(S))v++;for(S=0,E=p;E;E=Rs(E))S++;for(;0<v-S;)y=Rs(y),v--;for(;0<S-v;)p=Rs(p),S--;for(;v--;){if(y===p||p!==null&&y===p.alternate)break t;y=Rs(y),p=Rs(p)}y=null}else y=null;f!==null&&Jm(d,u,f,y,!1),g!==null&&_!==null&&Jm(d,_,g,y,!0)}}e:{if(u=l?ea(l):window,f=u.nodeName&&u.nodeName.toLowerCase(),f==="select"||f==="input"&&u.type==="file")var M=EM;else if(Wm(u))if(fv)M=AM;else{M=TM;var w=wM}else(f=u.nodeName)&&f.toLowerCase()==="input"&&(u.type==="checkbox"||u.type==="radio")&&(M=bM);if(M&&(M=M(t,l))){hv(d,M,n,h);break e}w&&w(t,u,l),t==="focusout"&&(w=u._wrapperState)&&w.controlled&&u.type==="number"&&ch(u,"number",u.value)}switch(w=l?ea(l):window,t){case"focusin":(Wm(w)||w.contentEditable==="true")&&(Js=w,Sh=l,ho=null);break;case"focusout":ho=Sh=Js=null;break;case"mousedown":Mh=!0;break;case"contextmenu":case"mouseup":case"dragend":Mh=!1,qm(d,n,h);break;case"selectionchange":if(PM)break;case"keydown":case"keyup":qm(d,n,h)}var x;if(up)e:{switch(t){case"compositionstart":var T="onCompositionStart";break e;case"compositionend":T="onCompositionEnd";break e;case"compositionupdate":T="onCompositionUpdate";break e}T=void 0}else Zs?uv(t,n)&&(T="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(T="onCompositionStart");T&&(cv&&n.locale!=="ko"&&(Zs||T!=="onCompositionStart"?T==="onCompositionEnd"&&Zs&&(x=lv()):(Dr=h,op="value"in Dr?Dr.value:Dr.textContent,Zs=!0)),w=Lc(l,T),0<w.length&&(T=new zm(T,t,null,n,h),d.push({event:T,listeners:w}),x?T.data=x:(x=dv(n),x!==null&&(T.data=x)))),(x=vM?xM(t,n):yM(t,n))&&(l=Lc(l,"onBeforeInput"),0<l.length&&(h=new zm("onBeforeInput","beforeinput",null,n,h),d.push({event:h,listeners:l}),h.data=x))}Ev(d,e)})}function Ro(t,e,n){return{instance:t,listener:e,currentTarget:n}}function Lc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=So(t,n),s!=null&&i.unshift(Ro(t,s,r)),s=So(t,e),s!=null&&i.push(Ro(t,s,r))),t=t.return}return i}function Rs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Jm(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,c=o.alternate,l=o.stateNode;if(c!==null&&c===i)break;o.tag===5&&l!==null&&(o=l,r?(c=So(n,s),c!=null&&a.unshift(Ro(n,c,o))):r||(c=So(n,s),c!=null&&a.push(Ro(n,c,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var IM=/\r\n?/g,UM=/\u0000|\uFFFD/g;function Qm(t){return(typeof t=="string"?t:""+t).replace(IM,`
`).replace(UM,"")}function hl(t,e,n){if(e=Qm(e),Qm(t)!==e&&n)throw Error(se(425))}function Dc(){}var Eh=null,wh=null;function Th(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var bh=typeof setTimeout=="function"?setTimeout:void 0,FM=typeof clearTimeout=="function"?clearTimeout:void 0,eg=typeof Promise=="function"?Promise:void 0,OM=typeof queueMicrotask=="function"?queueMicrotask:typeof eg<"u"?function(t){return eg.resolve(null).then(t).catch(kM)}:bh;function kM(t){setTimeout(function(){throw t})}function ed(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),wo(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);wo(e)}function zr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function tg(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var La=Math.random().toString(36).slice(2),Di="__reactFiber$"+La,Co="__reactProps$"+La,hr="__reactContainer$"+La,Ah="__reactEvents$"+La,BM="__reactListeners$"+La,zM="__reactHandles$"+La;function cs(t){var e=t[Di];if(e)return e;for(var n=t.parentNode;n;){if(e=n[hr]||n[Di]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=tg(t);t!==null;){if(n=t[Di])return n;t=tg(t)}return e}t=n,n=t.parentNode}return null}function Xo(t){return t=t[Di]||t[hr],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function ea(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(se(33))}function _u(t){return t[Co]||null}var Rh=[],ta=-1;function Zr(t){return{current:t}}function gt(t){0>ta||(t.current=Rh[ta],Rh[ta]=null,ta--)}function pt(t,e){ta++,Rh[ta]=t.current,t.current=e}var Xr={},mn=Zr(Xr),Un=Zr(!1),vs=Xr;function xa(t,e){var n=t.type.contextTypes;if(!n)return Xr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function Fn(t){return t=t.childContextTypes,t!=null}function Ic(){gt(Un),gt(mn)}function ng(t,e,n){if(mn.current!==Xr)throw Error(se(168));pt(mn,e),pt(Un,n)}function Tv(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(se(108,wS(t)||"Unknown",r));return At({},n,i)}function Uc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Xr,vs=mn.current,pt(mn,t),pt(Un,Un.current),!0}function ig(t,e,n){var i=t.stateNode;if(!i)throw Error(se(169));n?(t=Tv(t,e,vs),i.__reactInternalMemoizedMergedChildContext=t,gt(Un),gt(mn),pt(mn,t)):gt(Un),pt(Un,n)}var Zi=null,vu=!1,td=!1;function bv(t){Zi===null?Zi=[t]:Zi.push(t)}function HM(t){vu=!0,bv(t)}function Jr(){if(!td&&Zi!==null){td=!0;var t=0,e=ot;try{var n=Zi;for(ot=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}Zi=null,vu=!1}catch(r){throw Zi!==null&&(Zi=Zi.slice(t+1)),Z_(ip,Jr),r}finally{ot=e,td=!1}}return null}var na=[],ia=0,Fc=null,Oc=0,ii=[],ri=0,xs=null,er=1,tr="";function os(t,e){na[ia++]=Oc,na[ia++]=Fc,Fc=t,Oc=e}function Av(t,e,n){ii[ri++]=er,ii[ri++]=tr,ii[ri++]=xs,xs=t;var i=er;t=tr;var r=32-xi(i)-1;i&=~(1<<r),n+=1;var s=32-xi(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,er=1<<32-xi(e)+r|n<<r|i,tr=s+t}else er=1<<s|n<<r|i,tr=t}function hp(t){t.return!==null&&(os(t,1),Av(t,1,0))}function fp(t){for(;t===Fc;)Fc=na[--ia],na[ia]=null,Oc=na[--ia],na[ia]=null;for(;t===xs;)xs=ii[--ri],ii[ri]=null,tr=ii[--ri],ii[ri]=null,er=ii[--ri],ii[ri]=null}var Xn=null,Wn=null,xt=!1,_i=null;function Rv(t,e){var n=si(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function rg(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Xn=t,Wn=zr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Xn=t,Wn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=xs!==null?{id:er,overflow:tr}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=si(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Xn=t,Wn=null,!0):!1;default:return!1}}function Ch(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Ph(t){if(xt){var e=Wn;if(e){var n=e;if(!rg(t,e)){if(Ch(t))throw Error(se(418));e=zr(n.nextSibling);var i=Xn;e&&rg(t,e)?Rv(i,n):(t.flags=t.flags&-4097|2,xt=!1,Xn=t)}}else{if(Ch(t))throw Error(se(418));t.flags=t.flags&-4097|2,xt=!1,Xn=t}}}function sg(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Xn=t}function fl(t){if(t!==Xn)return!1;if(!xt)return sg(t),xt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!Th(t.type,t.memoizedProps)),e&&(e=Wn)){if(Ch(t))throw Cv(),Error(se(418));for(;e;)Rv(t,e),e=zr(e.nextSibling)}if(sg(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(se(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Wn=zr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Wn=null}}else Wn=Xn?zr(t.stateNode.nextSibling):null;return!0}function Cv(){for(var t=Wn;t;)t=zr(t.nextSibling)}function ya(){Wn=Xn=null,xt=!1}function pp(t){_i===null?_i=[t]:_i.push(t)}var GM=vr.ReactCurrentBatchConfig;function Ha(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(se(309));var i=n.stateNode}if(!i)throw Error(se(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(se(284));if(!n._owner)throw Error(se(290,t))}return t}function pl(t,e){throw t=Object.prototype.toString.call(e),Error(se(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function ag(t){var e=t._init;return e(t._payload)}function Pv(t){function e(p,v){if(t){var S=p.deletions;S===null?(p.deletions=[v],p.flags|=16):S.push(v)}}function n(p,v){if(!t)return null;for(;v!==null;)e(p,v),v=v.sibling;return null}function i(p,v){for(p=new Map;v!==null;)v.key!==null?p.set(v.key,v):p.set(v.index,v),v=v.sibling;return p}function r(p,v){return p=Wr(p,v),p.index=0,p.sibling=null,p}function s(p,v,S){return p.index=S,t?(S=p.alternate,S!==null?(S=S.index,S<v?(p.flags|=2,v):S):(p.flags|=2,v)):(p.flags|=1048576,v)}function a(p){return t&&p.alternate===null&&(p.flags|=2),p}function o(p,v,S,E){return v===null||v.tag!==6?(v=ld(S,p.mode,E),v.return=p,v):(v=r(v,S),v.return=p,v)}function c(p,v,S,E){var M=S.type;return M===Ks?h(p,v,S.props.children,E,S.key):v!==null&&(v.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===Rr&&ag(M)===v.type)?(E=r(v,S.props),E.ref=Ha(p,v,S),E.return=p,E):(E=_c(S.type,S.key,S.props,null,p.mode,E),E.ref=Ha(p,v,S),E.return=p,E)}function l(p,v,S,E){return v===null||v.tag!==4||v.stateNode.containerInfo!==S.containerInfo||v.stateNode.implementation!==S.implementation?(v=cd(S,p.mode,E),v.return=p,v):(v=r(v,S.children||[]),v.return=p,v)}function h(p,v,S,E,M){return v===null||v.tag!==7?(v=gs(S,p.mode,E,M),v.return=p,v):(v=r(v,S),v.return=p,v)}function d(p,v,S){if(typeof v=="string"&&v!==""||typeof v=="number")return v=ld(""+v,p.mode,S),v.return=p,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case il:return S=_c(v.type,v.key,v.props,null,p.mode,S),S.ref=Ha(p,null,v),S.return=p,S;case qs:return v=cd(v,p.mode,S),v.return=p,v;case Rr:var E=v._init;return d(p,E(v._payload),S)}if(to(v)||Fa(v))return v=gs(v,p.mode,S,null),v.return=p,v;pl(p,v)}return null}function u(p,v,S,E){var M=v!==null?v.key:null;if(typeof S=="string"&&S!==""||typeof S=="number")return M!==null?null:o(p,v,""+S,E);if(typeof S=="object"&&S!==null){switch(S.$$typeof){case il:return S.key===M?c(p,v,S,E):null;case qs:return S.key===M?l(p,v,S,E):null;case Rr:return M=S._init,u(p,v,M(S._payload),E)}if(to(S)||Fa(S))return M!==null?null:h(p,v,S,E,null);pl(p,S)}return null}function f(p,v,S,E,M){if(typeof E=="string"&&E!==""||typeof E=="number")return p=p.get(S)||null,o(v,p,""+E,M);if(typeof E=="object"&&E!==null){switch(E.$$typeof){case il:return p=p.get(E.key===null?S:E.key)||null,c(v,p,E,M);case qs:return p=p.get(E.key===null?S:E.key)||null,l(v,p,E,M);case Rr:var w=E._init;return f(p,v,S,w(E._payload),M)}if(to(E)||Fa(E))return p=p.get(S)||null,h(v,p,E,M,null);pl(v,E)}return null}function g(p,v,S,E){for(var M=null,w=null,x=v,T=v=0,I=null;x!==null&&T<S.length;T++){x.index>T?(I=x,x=null):I=x.sibling;var C=u(p,x,S[T],E);if(C===null){x===null&&(x=I);break}t&&x&&C.alternate===null&&e(p,x),v=s(C,v,T),w===null?M=C:w.sibling=C,w=C,x=I}if(T===S.length)return n(p,x),xt&&os(p,T),M;if(x===null){for(;T<S.length;T++)x=d(p,S[T],E),x!==null&&(v=s(x,v,T),w===null?M=x:w.sibling=x,w=x);return xt&&os(p,T),M}for(x=i(p,x);T<S.length;T++)I=f(x,p,T,S[T],E),I!==null&&(t&&I.alternate!==null&&x.delete(I.key===null?T:I.key),v=s(I,v,T),w===null?M=I:w.sibling=I,w=I);return t&&x.forEach(function(F){return e(p,F)}),xt&&os(p,T),M}function y(p,v,S,E){var M=Fa(S);if(typeof M!="function")throw Error(se(150));if(S=M.call(S),S==null)throw Error(se(151));for(var w=M=null,x=v,T=v=0,I=null,C=S.next();x!==null&&!C.done;T++,C=S.next()){x.index>T?(I=x,x=null):I=x.sibling;var F=u(p,x,C.value,E);if(F===null){x===null&&(x=I);break}t&&x&&F.alternate===null&&e(p,x),v=s(F,v,T),w===null?M=F:w.sibling=F,w=F,x=I}if(C.done)return n(p,x),xt&&os(p,T),M;if(x===null){for(;!C.done;T++,C=S.next())C=d(p,C.value,E),C!==null&&(v=s(C,v,T),w===null?M=C:w.sibling=C,w=C);return xt&&os(p,T),M}for(x=i(p,x);!C.done;T++,C=S.next())C=f(x,p,T,C.value,E),C!==null&&(t&&C.alternate!==null&&x.delete(C.key===null?T:C.key),v=s(C,v,T),w===null?M=C:w.sibling=C,w=C);return t&&x.forEach(function(V){return e(p,V)}),xt&&os(p,T),M}function _(p,v,S,E){if(typeof S=="object"&&S!==null&&S.type===Ks&&S.key===null&&(S=S.props.children),typeof S=="object"&&S!==null){switch(S.$$typeof){case il:e:{for(var M=S.key,w=v;w!==null;){if(w.key===M){if(M=S.type,M===Ks){if(w.tag===7){n(p,w.sibling),v=r(w,S.props.children),v.return=p,p=v;break e}}else if(w.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===Rr&&ag(M)===w.type){n(p,w.sibling),v=r(w,S.props),v.ref=Ha(p,w,S),v.return=p,p=v;break e}n(p,w);break}else e(p,w);w=w.sibling}S.type===Ks?(v=gs(S.props.children,p.mode,E,S.key),v.return=p,p=v):(E=_c(S.type,S.key,S.props,null,p.mode,E),E.ref=Ha(p,v,S),E.return=p,p=E)}return a(p);case qs:e:{for(w=S.key;v!==null;){if(v.key===w)if(v.tag===4&&v.stateNode.containerInfo===S.containerInfo&&v.stateNode.implementation===S.implementation){n(p,v.sibling),v=r(v,S.children||[]),v.return=p,p=v;break e}else{n(p,v);break}else e(p,v);v=v.sibling}v=cd(S,p.mode,E),v.return=p,p=v}return a(p);case Rr:return w=S._init,_(p,v,w(S._payload),E)}if(to(S))return g(p,v,S,E);if(Fa(S))return y(p,v,S,E);pl(p,S)}return typeof S=="string"&&S!==""||typeof S=="number"?(S=""+S,v!==null&&v.tag===6?(n(p,v.sibling),v=r(v,S),v.return=p,p=v):(n(p,v),v=ld(S,p.mode,E),v.return=p,p=v),a(p)):n(p,v)}return _}var Sa=Pv(!0),Nv=Pv(!1),kc=Zr(null),Bc=null,ra=null,mp=null;function gp(){mp=ra=Bc=null}function _p(t){var e=kc.current;gt(kc),t._currentValue=e}function Nh(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function ha(t,e){Bc=t,mp=ra=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Ln=!0),t.firstContext=null)}function oi(t){var e=t._currentValue;if(mp!==t)if(t={context:t,memoizedValue:e,next:null},ra===null){if(Bc===null)throw Error(se(308));ra=t,Bc.dependencies={lanes:0,firstContext:t}}else ra=ra.next=t;return e}var us=null;function vp(t){us===null?us=[t]:us.push(t)}function Lv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,vp(e)):(n.next=r.next,r.next=n),e.interleaved=n,fr(t,i)}function fr(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Cr=!1;function xp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Dv(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function or(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Hr(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,Qe&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,fr(t,n)}return r=i.interleaved,r===null?(e.next=e,vp(i)):(e.next=r.next,r.next=e),i.interleaved=e,fr(t,n)}function dc(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,rp(t,n)}}function og(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function zc(t,e,n,i){var r=t.updateQueue;Cr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var c=o,l=c.next;c.next=null,a===null?s=l:a.next=l,a=c;var h=t.alternate;h!==null&&(h=h.updateQueue,o=h.lastBaseUpdate,o!==a&&(o===null?h.firstBaseUpdate=l:o.next=l,h.lastBaseUpdate=c))}if(s!==null){var d=r.baseState;a=0,h=l=c=null,o=s;do{var u=o.lane,f=o.eventTime;if((i&u)===u){h!==null&&(h=h.next={eventTime:f,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var g=t,y=o;switch(u=e,f=n,y.tag){case 1:if(g=y.payload,typeof g=="function"){d=g.call(f,d,u);break e}d=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=y.payload,u=typeof g=="function"?g.call(f,d,u):g,u==null)break e;d=At({},d,u);break e;case 2:Cr=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,u=r.effects,u===null?r.effects=[o]:u.push(o))}else f={eventTime:f,lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},h===null?(l=h=f,c=d):h=h.next=f,a|=u;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;u=o,o=u.next,u.next=null,r.lastBaseUpdate=u,r.shared.pending=null}}while(!0);if(h===null&&(c=d),r.baseState=c,r.firstBaseUpdate=l,r.lastBaseUpdate=h,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Ss|=a,t.lanes=a,t.memoizedState=d}}function lg(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(se(191,r));r.call(i)}}}var $o={},Oi=Zr($o),Po=Zr($o),No=Zr($o);function ds(t){if(t===$o)throw Error(se(174));return t}function yp(t,e){switch(pt(No,e),pt(Po,t),pt(Oi,$o),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:dh(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=dh(e,t)}gt(Oi),pt(Oi,e)}function Ma(){gt(Oi),gt(Po),gt(No)}function Iv(t){ds(No.current);var e=ds(Oi.current),n=dh(e,t.type);e!==n&&(pt(Po,t),pt(Oi,n))}function Sp(t){Po.current===t&&(gt(Oi),gt(Po))}var Et=Zr(0);function Hc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var nd=[];function Mp(){for(var t=0;t<nd.length;t++)nd[t]._workInProgressVersionPrimary=null;nd.length=0}var hc=vr.ReactCurrentDispatcher,id=vr.ReactCurrentBatchConfig,ys=0,bt=null,Gt=null,Kt=null,Gc=!1,fo=!1,Lo=0,VM=0;function un(){throw Error(se(321))}function Ep(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Si(t[n],e[n]))return!1;return!0}function wp(t,e,n,i,r,s){if(ys=s,bt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,hc.current=t===null||t.memoizedState===null?$M:YM,t=n(i,r),fo){s=0;do{if(fo=!1,Lo=0,25<=s)throw Error(se(301));s+=1,Kt=Gt=null,e.updateQueue=null,hc.current=qM,t=n(i,r)}while(fo)}if(hc.current=Vc,e=Gt!==null&&Gt.next!==null,ys=0,Kt=Gt=bt=null,Gc=!1,e)throw Error(se(300));return t}function Tp(){var t=Lo!==0;return Lo=0,t}function Ni(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Kt===null?bt.memoizedState=Kt=t:Kt=Kt.next=t,Kt}function li(){if(Gt===null){var t=bt.alternate;t=t!==null?t.memoizedState:null}else t=Gt.next;var e=Kt===null?bt.memoizedState:Kt.next;if(e!==null)Kt=e,Gt=t;else{if(t===null)throw Error(se(310));Gt=t,t={memoizedState:Gt.memoizedState,baseState:Gt.baseState,baseQueue:Gt.baseQueue,queue:Gt.queue,next:null},Kt===null?bt.memoizedState=Kt=t:Kt=Kt.next=t}return Kt}function Do(t,e){return typeof e=="function"?e(t):e}function rd(t){var e=li(),n=e.queue;if(n===null)throw Error(se(311));n.lastRenderedReducer=t;var i=Gt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,c=null,l=s;do{var h=l.lane;if((ys&h)===h)c!==null&&(c=c.next={lane:0,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null}),i=l.hasEagerState?l.eagerState:t(i,l.action);else{var d={lane:h,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null};c===null?(o=c=d,a=i):c=c.next=d,bt.lanes|=h,Ss|=h}l=l.next}while(l!==null&&l!==s);c===null?a=i:c.next=o,Si(i,e.memoizedState)||(Ln=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=c,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,bt.lanes|=s,Ss|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function sd(t){var e=li(),n=e.queue;if(n===null)throw Error(se(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);Si(s,e.memoizedState)||(Ln=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function Uv(){}function Fv(t,e){var n=bt,i=li(),r=e(),s=!Si(i.memoizedState,r);if(s&&(i.memoizedState=r,Ln=!0),i=i.queue,bp(Bv.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||Kt!==null&&Kt.memoizedState.tag&1){if(n.flags|=2048,Io(9,kv.bind(null,n,i,r,e),void 0,null),Jt===null)throw Error(se(349));ys&30||Ov(n,e,r)}return r}function Ov(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=bt.updateQueue,e===null?(e={lastEffect:null,stores:null},bt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function kv(t,e,n,i){e.value=n,e.getSnapshot=i,zv(e)&&Hv(t)}function Bv(t,e,n){return n(function(){zv(e)&&Hv(t)})}function zv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Si(t,n)}catch{return!0}}function Hv(t){var e=fr(t,1);e!==null&&yi(e,t,1,-1)}function cg(t){var e=Ni();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Do,lastRenderedState:t},e.queue=t,t=t.dispatch=XM.bind(null,bt,t),[e.memoizedState,t]}function Io(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=bt.updateQueue,e===null?(e={lastEffect:null,stores:null},bt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Gv(){return li().memoizedState}function fc(t,e,n,i){var r=Ni();bt.flags|=t,r.memoizedState=Io(1|e,n,void 0,i===void 0?null:i)}function xu(t,e,n,i){var r=li();i=i===void 0?null:i;var s=void 0;if(Gt!==null){var a=Gt.memoizedState;if(s=a.destroy,i!==null&&Ep(i,a.deps)){r.memoizedState=Io(e,n,s,i);return}}bt.flags|=t,r.memoizedState=Io(1|e,n,s,i)}function ug(t,e){return fc(8390656,8,t,e)}function bp(t,e){return xu(2048,8,t,e)}function Vv(t,e){return xu(4,2,t,e)}function Wv(t,e){return xu(4,4,t,e)}function jv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Xv(t,e,n){return n=n!=null?n.concat([t]):null,xu(4,4,jv.bind(null,e,t),n)}function Ap(){}function $v(t,e){var n=li();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Ep(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Yv(t,e){var n=li();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&Ep(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function qv(t,e,n){return ys&21?(Si(n,e)||(n=ev(),bt.lanes|=n,Ss|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Ln=!0),t.memoizedState=n)}function WM(t,e){var n=ot;ot=n!==0&&4>n?n:4,t(!0);var i=id.transition;id.transition={};try{t(!1),e()}finally{ot=n,id.transition=i}}function Kv(){return li().memoizedState}function jM(t,e,n){var i=Vr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},Zv(t))Jv(e,n);else if(n=Lv(t,e,n,i),n!==null){var r=wn();yi(n,t,i,r),Qv(n,e,i)}}function XM(t,e,n){var i=Vr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(Zv(t))Jv(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,Si(o,a)){var c=e.interleaved;c===null?(r.next=r,vp(e)):(r.next=c.next,c.next=r),e.interleaved=r;return}}catch{}finally{}n=Lv(t,e,r,i),n!==null&&(r=wn(),yi(n,t,i,r),Qv(n,e,i))}}function Zv(t){var e=t.alternate;return t===bt||e!==null&&e===bt}function Jv(t,e){fo=Gc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Qv(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,rp(t,n)}}var Vc={readContext:oi,useCallback:un,useContext:un,useEffect:un,useImperativeHandle:un,useInsertionEffect:un,useLayoutEffect:un,useMemo:un,useReducer:un,useRef:un,useState:un,useDebugValue:un,useDeferredValue:un,useTransition:un,useMutableSource:un,useSyncExternalStore:un,useId:un,unstable_isNewReconciler:!1},$M={readContext:oi,useCallback:function(t,e){return Ni().memoizedState=[t,e===void 0?null:e],t},useContext:oi,useEffect:ug,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,fc(4194308,4,jv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return fc(4194308,4,t,e)},useInsertionEffect:function(t,e){return fc(4,2,t,e)},useMemo:function(t,e){var n=Ni();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=Ni();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=jM.bind(null,bt,t),[i.memoizedState,t]},useRef:function(t){var e=Ni();return t={current:t},e.memoizedState=t},useState:cg,useDebugValue:Ap,useDeferredValue:function(t){return Ni().memoizedState=t},useTransition:function(){var t=cg(!1),e=t[0];return t=WM.bind(null,t[1]),Ni().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=bt,r=Ni();if(xt){if(n===void 0)throw Error(se(407));n=n()}else{if(n=e(),Jt===null)throw Error(se(349));ys&30||Ov(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,ug(Bv.bind(null,i,s,t),[t]),i.flags|=2048,Io(9,kv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=Ni(),e=Jt.identifierPrefix;if(xt){var n=tr,i=er;n=(i&~(1<<32-xi(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Lo++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=VM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},YM={readContext:oi,useCallback:$v,useContext:oi,useEffect:bp,useImperativeHandle:Xv,useInsertionEffect:Vv,useLayoutEffect:Wv,useMemo:Yv,useReducer:rd,useRef:Gv,useState:function(){return rd(Do)},useDebugValue:Ap,useDeferredValue:function(t){var e=li();return qv(e,Gt.memoizedState,t)},useTransition:function(){var t=rd(Do)[0],e=li().memoizedState;return[t,e]},useMutableSource:Uv,useSyncExternalStore:Fv,useId:Kv,unstable_isNewReconciler:!1},qM={readContext:oi,useCallback:$v,useContext:oi,useEffect:bp,useImperativeHandle:Xv,useInsertionEffect:Vv,useLayoutEffect:Wv,useMemo:Yv,useReducer:sd,useRef:Gv,useState:function(){return sd(Do)},useDebugValue:Ap,useDeferredValue:function(t){var e=li();return Gt===null?e.memoizedState=t:qv(e,Gt.memoizedState,t)},useTransition:function(){var t=sd(Do)[0],e=li().memoizedState;return[t,e]},useMutableSource:Uv,useSyncExternalStore:Fv,useId:Kv,unstable_isNewReconciler:!1};function mi(t,e){if(t&&t.defaultProps){e=At({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function Lh(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:At({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var yu={isMounted:function(t){return(t=t._reactInternals)?bs(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=wn(),r=Vr(t),s=or(i,r);s.payload=e,n!=null&&(s.callback=n),e=Hr(t,s,r),e!==null&&(yi(e,t,r,i),dc(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=wn(),r=Vr(t),s=or(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Hr(t,s,r),e!==null&&(yi(e,t,r,i),dc(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=wn(),i=Vr(t),r=or(n,i);r.tag=2,e!=null&&(r.callback=e),e=Hr(t,r,i),e!==null&&(yi(e,t,i,n),dc(e,t,i))}};function dg(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!bo(n,i)||!bo(r,s):!0}function ex(t,e,n){var i=!1,r=Xr,s=e.contextType;return typeof s=="object"&&s!==null?s=oi(s):(r=Fn(e)?vs:mn.current,i=e.contextTypes,s=(i=i!=null)?xa(t,r):Xr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=yu,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function hg(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&yu.enqueueReplaceState(e,e.state,null)}function Dh(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},xp(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=oi(s):(s=Fn(e)?vs:mn.current,r.context=xa(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(Lh(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&yu.enqueueReplaceState(r,r.state,null),zc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function Ea(t,e){try{var n="",i=e;do n+=ES(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function ad(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Ih(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var KM=typeof WeakMap=="function"?WeakMap:Map;function tx(t,e,n){n=or(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){jc||(jc=!0,Wh=i),Ih(t,e)},n}function nx(t,e,n){n=or(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Ih(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Ih(t,e),typeof i!="function"&&(Gr===null?Gr=new Set([this]):Gr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function fg(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new KM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=uE.bind(null,t,e,n),e.then(t,t))}function pg(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function mg(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=or(-1,1),e.tag=2,Hr(n,e,1))),n.lanes|=1),t)}var ZM=vr.ReactCurrentOwner,Ln=!1;function Mn(t,e,n,i){e.child=t===null?Nv(e,null,n,i):Sa(e,t.child,n,i)}function gg(t,e,n,i,r){n=n.render;var s=e.ref;return ha(e,r),i=wp(t,e,n,i,s,r),n=Tp(),t!==null&&!Ln?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,pr(t,e,r)):(xt&&n&&hp(e),e.flags|=1,Mn(t,e,i,r),e.child)}function _g(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!Up(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,ix(t,e,s,i,r)):(t=_c(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:bo,n(a,i)&&t.ref===e.ref)return pr(t,e,r)}return e.flags|=1,t=Wr(s,i),t.ref=e.ref,t.return=e,e.child=t}function ix(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(bo(s,i)&&t.ref===e.ref)if(Ln=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Ln=!0);else return e.lanes=t.lanes,pr(t,e,r)}return Uh(t,e,n,i,r)}function rx(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},pt(aa,zn),zn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,pt(aa,zn),zn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,pt(aa,zn),zn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,pt(aa,zn),zn|=i;return Mn(t,e,r,n),e.child}function sx(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function Uh(t,e,n,i,r){var s=Fn(n)?vs:mn.current;return s=xa(e,s),ha(e,r),n=wp(t,e,n,i,s,r),i=Tp(),t!==null&&!Ln?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,pr(t,e,r)):(xt&&i&&hp(e),e.flags|=1,Mn(t,e,n,r),e.child)}function vg(t,e,n,i,r){if(Fn(n)){var s=!0;Uc(e)}else s=!1;if(ha(e,r),e.stateNode===null)pc(t,e),ex(e,n,i),Dh(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var c=a.context,l=n.contextType;typeof l=="object"&&l!==null?l=oi(l):(l=Fn(n)?vs:mn.current,l=xa(e,l));var h=n.getDerivedStateFromProps,d=typeof h=="function"||typeof a.getSnapshotBeforeUpdate=="function";d||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||c!==l)&&hg(e,a,i,l),Cr=!1;var u=e.memoizedState;a.state=u,zc(e,i,a,r),c=e.memoizedState,o!==i||u!==c||Un.current||Cr?(typeof h=="function"&&(Lh(e,n,h,i),c=e.memoizedState),(o=Cr||dg(e,n,o,i,u,c,l))?(d||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),a.props=i,a.state=c,a.context=l,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,Dv(t,e),o=e.memoizedProps,l=e.type===e.elementType?o:mi(e.type,o),a.props=l,d=e.pendingProps,u=a.context,c=n.contextType,typeof c=="object"&&c!==null?c=oi(c):(c=Fn(n)?vs:mn.current,c=xa(e,c));var f=n.getDerivedStateFromProps;(h=typeof f=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==d||u!==c)&&hg(e,a,i,c),Cr=!1,u=e.memoizedState,a.state=u,zc(e,i,a,r);var g=e.memoizedState;o!==d||u!==g||Un.current||Cr?(typeof f=="function"&&(Lh(e,n,f,i),g=e.memoizedState),(l=Cr||dg(e,n,l,i,u,g,c)||!1)?(h||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,g,c),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,g,c)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),a.props=i,a.state=g,a.context=c,i=l):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),i=!1)}return Fh(t,e,n,i,s,r)}function Fh(t,e,n,i,r,s){sx(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&ig(e,n,!1),pr(t,e,s);i=e.stateNode,ZM.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=Sa(e,t.child,null,s),e.child=Sa(e,null,o,s)):Mn(t,e,o,s),e.memoizedState=i.state,r&&ig(e,n,!0),e.child}function ax(t){var e=t.stateNode;e.pendingContext?ng(t,e.pendingContext,e.pendingContext!==e.context):e.context&&ng(t,e.context,!1),yp(t,e.containerInfo)}function xg(t,e,n,i,r){return ya(),pp(r),e.flags|=256,Mn(t,e,n,i),e.child}var Oh={dehydrated:null,treeContext:null,retryLane:0};function kh(t){return{baseLanes:t,cachePool:null,transitions:null}}function ox(t,e,n){var i=e.pendingProps,r=Et.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),pt(Et,r&1),t===null)return Ph(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=Eu(a,i,0,null),t=gs(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=kh(n),e.memoizedState=Oh,t):Rp(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return JM(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var c={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=c,e.deletions=null):(i=Wr(r,c),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Wr(o,s):(s=gs(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?kh(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=Oh,i}return s=t.child,t=s.sibling,i=Wr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Rp(t,e){return e=Eu({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function ml(t,e,n,i){return i!==null&&pp(i),Sa(e,t.child,null,n),t=Rp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function JM(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=ad(Error(se(422))),ml(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=Eu({mode:"visible",children:i.children},r,0,null),s=gs(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&Sa(e,t.child,null,a),e.child.memoizedState=kh(a),e.memoizedState=Oh,s);if(!(e.mode&1))return ml(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(se(419)),i=ad(s,i,void 0),ml(t,e,a,i)}if(o=(a&t.childLanes)!==0,Ln||o){if(i=Jt,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,fr(t,r),yi(i,t,r,-1))}return Ip(),i=ad(Error(se(421))),ml(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=dE.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Wn=zr(r.nextSibling),Xn=e,xt=!0,_i=null,t!==null&&(ii[ri++]=er,ii[ri++]=tr,ii[ri++]=xs,er=t.id,tr=t.overflow,xs=e),e=Rp(e,i.children),e.flags|=4096,e)}function yg(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Nh(t.return,e,n)}function od(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function lx(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(Mn(t,e,i.children,n),i=Et.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&yg(t,n,e);else if(t.tag===19)yg(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(pt(Et,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Hc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),od(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Hc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}od(e,!0,n,null,s);break;case"together":od(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function pc(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function pr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Ss|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(se(153));if(e.child!==null){for(t=e.child,n=Wr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Wr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function QM(t,e,n){switch(e.tag){case 3:ax(e),ya();break;case 5:Iv(e);break;case 1:Fn(e.type)&&Uc(e);break;case 4:yp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;pt(kc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(pt(Et,Et.current&1),e.flags|=128,null):n&e.child.childLanes?ox(t,e,n):(pt(Et,Et.current&1),t=pr(t,e,n),t!==null?t.sibling:null);pt(Et,Et.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return lx(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),pt(Et,Et.current),i)break;return null;case 22:case 23:return e.lanes=0,rx(t,e,n)}return pr(t,e,n)}var cx,Bh,ux,dx;cx=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Bh=function(){};ux=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,ds(Oi.current);var s=null;switch(n){case"input":r=oh(t,r),i=oh(t,i),s=[];break;case"select":r=At({},r,{value:void 0}),i=At({},i,{value:void 0}),s=[];break;case"textarea":r=uh(t,r),i=uh(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Dc)}hh(n,i);var a;n=null;for(l in r)if(!i.hasOwnProperty(l)&&r.hasOwnProperty(l)&&r[l]!=null)if(l==="style"){var o=r[l];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else l!=="dangerouslySetInnerHTML"&&l!=="children"&&l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(xo.hasOwnProperty(l)?s||(s=[]):(s=s||[]).push(l,null));for(l in i){var c=i[l];if(o=r!=null?r[l]:void 0,i.hasOwnProperty(l)&&c!==o&&(c!=null||o!=null))if(l==="style")if(o){for(a in o)!o.hasOwnProperty(a)||c&&c.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in c)c.hasOwnProperty(a)&&o[a]!==c[a]&&(n||(n={}),n[a]=c[a])}else n||(s||(s=[]),s.push(l,n)),n=c;else l==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,o=o?o.__html:void 0,c!=null&&o!==c&&(s=s||[]).push(l,c)):l==="children"?typeof c!="string"&&typeof c!="number"||(s=s||[]).push(l,""+c):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&(xo.hasOwnProperty(l)?(c!=null&&l==="onScroll"&&mt("scroll",t),s||o===c||(s=[])):(s=s||[]).push(l,c))}n&&(s=s||[]).push("style",n);var l=s;(e.updateQueue=l)&&(e.flags|=4)}};dx=function(t,e,n,i){n!==i&&(e.flags|=4)};function Ga(t,e){if(!xt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function dn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function eE(t,e,n){var i=e.pendingProps;switch(fp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return dn(e),null;case 1:return Fn(e.type)&&Ic(),dn(e),null;case 3:return i=e.stateNode,Ma(),gt(Un),gt(mn),Mp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(fl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,_i!==null&&($h(_i),_i=null))),Bh(t,e),dn(e),null;case 5:Sp(e);var r=ds(No.current);if(n=e.type,t!==null&&e.stateNode!=null)ux(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(se(166));return dn(e),null}if(t=ds(Oi.current),fl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Di]=e,i[Co]=s,t=(e.mode&1)!==0,n){case"dialog":mt("cancel",i),mt("close",i);break;case"iframe":case"object":case"embed":mt("load",i);break;case"video":case"audio":for(r=0;r<io.length;r++)mt(io[r],i);break;case"source":mt("error",i);break;case"img":case"image":case"link":mt("error",i),mt("load",i);break;case"details":mt("toggle",i);break;case"input":Cm(i,s),mt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},mt("invalid",i);break;case"textarea":Nm(i,s),mt("invalid",i)}hh(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&hl(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&hl(i.textContent,o,t),r=["children",""+o]):xo.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&mt("scroll",i)}switch(n){case"input":rl(i),Pm(i,s,!0);break;case"textarea":rl(i),Lm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Dc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=B_(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[Di]=e,t[Co]=i,cx(t,e,!1,!1),e.stateNode=t;e:{switch(a=fh(n,i),n){case"dialog":mt("cancel",t),mt("close",t),r=i;break;case"iframe":case"object":case"embed":mt("load",t),r=i;break;case"video":case"audio":for(r=0;r<io.length;r++)mt(io[r],t);r=i;break;case"source":mt("error",t),r=i;break;case"img":case"image":case"link":mt("error",t),mt("load",t),r=i;break;case"details":mt("toggle",t),r=i;break;case"input":Cm(t,i),r=oh(t,i),mt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=At({},i,{value:void 0}),mt("invalid",t);break;case"textarea":Nm(t,i),r=uh(t,i),mt("invalid",t);break;default:r=i}hh(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var c=o[s];s==="style"?G_(t,c):s==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&z_(t,c)):s==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&yo(t,c):typeof c=="number"&&yo(t,""+c):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(xo.hasOwnProperty(s)?c!=null&&s==="onScroll"&&mt("scroll",t):c!=null&&Jf(t,s,c,a))}switch(n){case"input":rl(t),Pm(t,i,!1);break;case"textarea":rl(t),Lm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+jr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?la(t,!!i.multiple,s,!1):i.defaultValue!=null&&la(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Dc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return dn(e),null;case 6:if(t&&e.stateNode!=null)dx(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(se(166));if(n=ds(No.current),ds(Oi.current),fl(e)){if(i=e.stateNode,n=e.memoizedProps,i[Di]=e,(s=i.nodeValue!==n)&&(t=Xn,t!==null))switch(t.tag){case 3:hl(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&hl(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Di]=e,e.stateNode=i}return dn(e),null;case 13:if(gt(Et),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(xt&&Wn!==null&&e.mode&1&&!(e.flags&128))Cv(),ya(),e.flags|=98560,s=!1;else if(s=fl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(se(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(se(317));s[Di]=e}else ya(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;dn(e),s=!1}else _i!==null&&($h(_i),_i=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Et.current&1?Vt===0&&(Vt=3):Ip())),e.updateQueue!==null&&(e.flags|=4),dn(e),null);case 4:return Ma(),Bh(t,e),t===null&&Ao(e.stateNode.containerInfo),dn(e),null;case 10:return _p(e.type._context),dn(e),null;case 17:return Fn(e.type)&&Ic(),dn(e),null;case 19:if(gt(Et),s=e.memoizedState,s===null)return dn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Ga(s,!1);else{if(Vt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=Hc(t),a!==null){for(e.flags|=128,Ga(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return pt(Et,Et.current&1|2),e.child}t=t.sibling}s.tail!==null&&Nt()>wa&&(e.flags|=128,i=!0,Ga(s,!1),e.lanes=4194304)}else{if(!i)if(t=Hc(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Ga(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!xt)return dn(e),null}else 2*Nt()-s.renderingStartTime>wa&&n!==1073741824&&(e.flags|=128,i=!0,Ga(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Nt(),e.sibling=null,n=Et.current,pt(Et,i?n&1|2:n&1),e):(dn(e),null);case 22:case 23:return Dp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?zn&1073741824&&(dn(e),e.subtreeFlags&6&&(e.flags|=8192)):dn(e),null;case 24:return null;case 25:return null}throw Error(se(156,e.tag))}function tE(t,e){switch(fp(e),e.tag){case 1:return Fn(e.type)&&Ic(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Ma(),gt(Un),gt(mn),Mp(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Sp(e),null;case 13:if(gt(Et),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(se(340));ya()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return gt(Et),null;case 4:return Ma(),null;case 10:return _p(e.type._context),null;case 22:case 23:return Dp(),null;case 24:return null;default:return null}}var gl=!1,pn=!1,nE=typeof WeakSet=="function"?WeakSet:Set,we=null;function sa(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){Rt(t,e,i)}else n.current=null}function zh(t,e,n){try{n()}catch(i){Rt(t,e,i)}}var Sg=!1;function iE(t,e){if(Eh=Pc,t=gv(),dp(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,c=-1,l=0,h=0,d=t,u=null;t:for(;;){for(var f;d!==n||r!==0&&d.nodeType!==3||(o=a+r),d!==s||i!==0&&d.nodeType!==3||(c=a+i),d.nodeType===3&&(a+=d.nodeValue.length),(f=d.firstChild)!==null;)u=d,d=f;for(;;){if(d===t)break t;if(u===n&&++l===r&&(o=a),u===s&&++h===i&&(c=a),(f=d.nextSibling)!==null)break;d=u,u=d.parentNode}d=f}n=o===-1||c===-1?null:{start:o,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(wh={focusedElem:t,selectionRange:n},Pc=!1,we=e;we!==null;)if(e=we,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,we=t;else for(;we!==null;){e=we;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var y=g.memoizedProps,_=g.memoizedState,p=e.stateNode,v=p.getSnapshotBeforeUpdate(e.elementType===e.type?y:mi(e.type,y),_);p.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var S=e.stateNode.containerInfo;S.nodeType===1?S.textContent="":S.nodeType===9&&S.documentElement&&S.removeChild(S.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(se(163))}}catch(E){Rt(e,e.return,E)}if(t=e.sibling,t!==null){t.return=e.return,we=t;break}we=e.return}return g=Sg,Sg=!1,g}function po(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&zh(e,n,s)}r=r.next}while(r!==i)}}function Su(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Hh(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function hx(t){var e=t.alternate;e!==null&&(t.alternate=null,hx(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Di],delete e[Co],delete e[Ah],delete e[BM],delete e[zM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function fx(t){return t.tag===5||t.tag===3||t.tag===4}function Mg(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||fx(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Gh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Dc));else if(i!==4&&(t=t.child,t!==null))for(Gh(t,e,n),t=t.sibling;t!==null;)Gh(t,e,n),t=t.sibling}function Vh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Vh(t,e,n),t=t.sibling;t!==null;)Vh(t,e,n),t=t.sibling}var tn=null,gi=!1;function Sr(t,e,n){for(n=n.child;n!==null;)px(t,e,n),n=n.sibling}function px(t,e,n){if(Fi&&typeof Fi.onCommitFiberUnmount=="function")try{Fi.onCommitFiberUnmount(fu,n)}catch{}switch(n.tag){case 5:pn||sa(n,e);case 6:var i=tn,r=gi;tn=null,Sr(t,e,n),tn=i,gi=r,tn!==null&&(gi?(t=tn,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):tn.removeChild(n.stateNode));break;case 18:tn!==null&&(gi?(t=tn,n=n.stateNode,t.nodeType===8?ed(t.parentNode,n):t.nodeType===1&&ed(t,n),wo(t)):ed(tn,n.stateNode));break;case 4:i=tn,r=gi,tn=n.stateNode.containerInfo,gi=!0,Sr(t,e,n),tn=i,gi=r;break;case 0:case 11:case 14:case 15:if(!pn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&zh(n,e,a),r=r.next}while(r!==i)}Sr(t,e,n);break;case 1:if(!pn&&(sa(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){Rt(n,e,o)}Sr(t,e,n);break;case 21:Sr(t,e,n);break;case 22:n.mode&1?(pn=(i=pn)||n.memoizedState!==null,Sr(t,e,n),pn=i):Sr(t,e,n);break;default:Sr(t,e,n)}}function Eg(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new nE),e.forEach(function(i){var r=hE.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function ui(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:tn=o.stateNode,gi=!1;break e;case 3:tn=o.stateNode.containerInfo,gi=!0;break e;case 4:tn=o.stateNode.containerInfo,gi=!0;break e}o=o.return}if(tn===null)throw Error(se(160));px(s,a,r),tn=null,gi=!1;var c=r.alternate;c!==null&&(c.return=null),r.return=null}catch(l){Rt(r,e,l)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)mx(e,t),e=e.sibling}function mx(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ui(e,t),Ti(t),i&4){try{po(3,t,t.return),Su(3,t)}catch(y){Rt(t,t.return,y)}try{po(5,t,t.return)}catch(y){Rt(t,t.return,y)}}break;case 1:ui(e,t),Ti(t),i&512&&n!==null&&sa(n,n.return);break;case 5:if(ui(e,t),Ti(t),i&512&&n!==null&&sa(n,n.return),t.flags&32){var r=t.stateNode;try{yo(r,"")}catch(y){Rt(t,t.return,y)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,c=t.updateQueue;if(t.updateQueue=null,c!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&O_(r,s),fh(o,a);var l=fh(o,s);for(a=0;a<c.length;a+=2){var h=c[a],d=c[a+1];h==="style"?G_(r,d):h==="dangerouslySetInnerHTML"?z_(r,d):h==="children"?yo(r,d):Jf(r,h,d,l)}switch(o){case"input":lh(r,s);break;case"textarea":k_(r,s);break;case"select":var u=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var f=s.value;f!=null?la(r,!!s.multiple,f,!1):u!==!!s.multiple&&(s.defaultValue!=null?la(r,!!s.multiple,s.defaultValue,!0):la(r,!!s.multiple,s.multiple?[]:"",!1))}r[Co]=s}catch(y){Rt(t,t.return,y)}}break;case 6:if(ui(e,t),Ti(t),i&4){if(t.stateNode===null)throw Error(se(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(y){Rt(t,t.return,y)}}break;case 3:if(ui(e,t),Ti(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{wo(e.containerInfo)}catch(y){Rt(t,t.return,y)}break;case 4:ui(e,t),Ti(t);break;case 13:ui(e,t),Ti(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Np=Nt())),i&4&&Eg(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(pn=(l=pn)||h,ui(e,t),pn=l):ui(e,t),Ti(t),i&8192){if(l=t.memoizedState!==null,(t.stateNode.isHidden=l)&&!h&&t.mode&1)for(we=t,h=t.child;h!==null;){for(d=we=h;we!==null;){switch(u=we,f=u.child,u.tag){case 0:case 11:case 14:case 15:po(4,u,u.return);break;case 1:sa(u,u.return);var g=u.stateNode;if(typeof g.componentWillUnmount=="function"){i=u,n=u.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(y){Rt(i,n,y)}}break;case 5:sa(u,u.return);break;case 22:if(u.memoizedState!==null){Tg(d);continue}}f!==null?(f.return=u,we=f):Tg(d)}h=h.sibling}e:for(h=null,d=t;;){if(d.tag===5){if(h===null){h=d;try{r=d.stateNode,l?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=d.stateNode,c=d.memoizedProps.style,a=c!=null&&c.hasOwnProperty("display")?c.display:null,o.style.display=H_("display",a))}catch(y){Rt(t,t.return,y)}}}else if(d.tag===6){if(h===null)try{d.stateNode.nodeValue=l?"":d.memoizedProps}catch(y){Rt(t,t.return,y)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===t)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===t)break e;for(;d.sibling===null;){if(d.return===null||d.return===t)break e;h===d&&(h=null),d=d.return}h===d&&(h=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:ui(e,t),Ti(t),i&4&&Eg(t);break;case 21:break;default:ui(e,t),Ti(t)}}function Ti(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(fx(n)){var i=n;break e}n=n.return}throw Error(se(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(yo(r,""),i.flags&=-33);var s=Mg(t);Vh(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=Mg(t);Gh(t,o,a);break;default:throw Error(se(161))}}catch(c){Rt(t,t.return,c)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function rE(t,e,n){we=t,gx(t)}function gx(t,e,n){for(var i=(t.mode&1)!==0;we!==null;){var r=we,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||gl;if(!a){var o=r.alternate,c=o!==null&&o.memoizedState!==null||pn;o=gl;var l=pn;if(gl=a,(pn=c)&&!l)for(we=r;we!==null;)a=we,c=a.child,a.tag===22&&a.memoizedState!==null?bg(r):c!==null?(c.return=a,we=c):bg(r);for(;s!==null;)we=s,gx(s),s=s.sibling;we=r,gl=o,pn=l}wg(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,we=s):wg(t)}}function wg(t){for(;we!==null;){var e=we;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:pn||Su(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!pn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:mi(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&lg(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}lg(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var c=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var l=e.alternate;if(l!==null){var h=l.memoizedState;if(h!==null){var d=h.dehydrated;d!==null&&wo(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(se(163))}pn||e.flags&512&&Hh(e)}catch(u){Rt(e,e.return,u)}}if(e===t){we=null;break}if(n=e.sibling,n!==null){n.return=e.return,we=n;break}we=e.return}}function Tg(t){for(;we!==null;){var e=we;if(e===t){we=null;break}var n=e.sibling;if(n!==null){n.return=e.return,we=n;break}we=e.return}}function bg(t){for(;we!==null;){var e=we;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{Su(4,e)}catch(c){Rt(e,n,c)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(c){Rt(e,r,c)}}var s=e.return;try{Hh(e)}catch(c){Rt(e,s,c)}break;case 5:var a=e.return;try{Hh(e)}catch(c){Rt(e,a,c)}}}catch(c){Rt(e,e.return,c)}if(e===t){we=null;break}var o=e.sibling;if(o!==null){o.return=e.return,we=o;break}we=e.return}}var sE=Math.ceil,Wc=vr.ReactCurrentDispatcher,Cp=vr.ReactCurrentOwner,ai=vr.ReactCurrentBatchConfig,Qe=0,Jt=null,Ut=null,sn=0,zn=0,aa=Zr(0),Vt=0,Uo=null,Ss=0,Mu=0,Pp=0,mo=null,Nn=null,Np=0,wa=1/0,Ki=null,jc=!1,Wh=null,Gr=null,_l=!1,Ir=null,Xc=0,go=0,jh=null,mc=-1,gc=0;function wn(){return Qe&6?Nt():mc!==-1?mc:mc=Nt()}function Vr(t){return t.mode&1?Qe&2&&sn!==0?sn&-sn:GM.transition!==null?(gc===0&&(gc=ev()),gc):(t=ot,t!==0||(t=window.event,t=t===void 0?16:ov(t.type)),t):1}function yi(t,e,n,i){if(50<go)throw go=0,jh=null,Error(se(185));Wo(t,n,i),(!(Qe&2)||t!==Jt)&&(t===Jt&&(!(Qe&2)&&(Mu|=n),Vt===4&&Nr(t,sn)),On(t,i),n===1&&Qe===0&&!(e.mode&1)&&(wa=Nt()+500,vu&&Jr()))}function On(t,e){var n=t.callbackNode;GS(t,e);var i=Cc(t,t===Jt?sn:0);if(i===0)n!==null&&Um(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Um(n),e===1)t.tag===0?HM(Ag.bind(null,t)):bv(Ag.bind(null,t)),OM(function(){!(Qe&6)&&Jr()}),n=null;else{switch(tv(i)){case 1:n=ip;break;case 4:n=J_;break;case 16:n=Rc;break;case 536870912:n=Q_;break;default:n=Rc}n=wx(n,_x.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function _x(t,e){if(mc=-1,gc=0,Qe&6)throw Error(se(327));var n=t.callbackNode;if(fa()&&t.callbackNode!==n)return null;var i=Cc(t,t===Jt?sn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=$c(t,i);else{e=i;var r=Qe;Qe|=2;var s=xx();(Jt!==t||sn!==e)&&(Ki=null,wa=Nt()+500,ms(t,e));do try{lE();break}catch(o){vx(t,o)}while(!0);gp(),Wc.current=s,Qe=r,Ut!==null?e=0:(Jt=null,sn=0,e=Vt)}if(e!==0){if(e===2&&(r=vh(t),r!==0&&(i=r,e=Xh(t,r))),e===1)throw n=Uo,ms(t,0),Nr(t,i),On(t,Nt()),n;if(e===6)Nr(t,i);else{if(r=t.current.alternate,!(i&30)&&!aE(r)&&(e=$c(t,i),e===2&&(s=vh(t),s!==0&&(i=s,e=Xh(t,s))),e===1))throw n=Uo,ms(t,0),Nr(t,i),On(t,Nt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(se(345));case 2:ls(t,Nn,Ki);break;case 3:if(Nr(t,i),(i&130023424)===i&&(e=Np+500-Nt(),10<e)){if(Cc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){wn(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=bh(ls.bind(null,t,Nn,Ki),e);break}ls(t,Nn,Ki);break;case 4:if(Nr(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-xi(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Nt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*sE(i/1960))-i,10<i){t.timeoutHandle=bh(ls.bind(null,t,Nn,Ki),i);break}ls(t,Nn,Ki);break;case 5:ls(t,Nn,Ki);break;default:throw Error(se(329))}}}return On(t,Nt()),t.callbackNode===n?_x.bind(null,t):null}function Xh(t,e){var n=mo;return t.current.memoizedState.isDehydrated&&(ms(t,e).flags|=256),t=$c(t,e),t!==2&&(e=Nn,Nn=n,e!==null&&$h(e)),t}function $h(t){Nn===null?Nn=t:Nn.push.apply(Nn,t)}function aE(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Si(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function Nr(t,e){for(e&=~Pp,e&=~Mu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-xi(e),i=1<<n;t[n]=-1,e&=~i}}function Ag(t){if(Qe&6)throw Error(se(327));fa();var e=Cc(t,0);if(!(e&1))return On(t,Nt()),null;var n=$c(t,e);if(t.tag!==0&&n===2){var i=vh(t);i!==0&&(e=i,n=Xh(t,i))}if(n===1)throw n=Uo,ms(t,0),Nr(t,e),On(t,Nt()),n;if(n===6)throw Error(se(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,ls(t,Nn,Ki),On(t,Nt()),null}function Lp(t,e){var n=Qe;Qe|=1;try{return t(e)}finally{Qe=n,Qe===0&&(wa=Nt()+500,vu&&Jr())}}function Ms(t){Ir!==null&&Ir.tag===0&&!(Qe&6)&&fa();var e=Qe;Qe|=1;var n=ai.transition,i=ot;try{if(ai.transition=null,ot=1,t)return t()}finally{ot=i,ai.transition=n,Qe=e,!(Qe&6)&&Jr()}}function Dp(){zn=aa.current,gt(aa)}function ms(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,FM(n)),Ut!==null)for(n=Ut.return;n!==null;){var i=n;switch(fp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Ic();break;case 3:Ma(),gt(Un),gt(mn),Mp();break;case 5:Sp(i);break;case 4:Ma();break;case 13:gt(Et);break;case 19:gt(Et);break;case 10:_p(i.type._context);break;case 22:case 23:Dp()}n=n.return}if(Jt=t,Ut=t=Wr(t.current,null),sn=zn=e,Vt=0,Uo=null,Pp=Mu=Ss=0,Nn=mo=null,us!==null){for(e=0;e<us.length;e++)if(n=us[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}us=null}return t}function vx(t,e){do{var n=Ut;try{if(gp(),hc.current=Vc,Gc){for(var i=bt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Gc=!1}if(ys=0,Kt=Gt=bt=null,fo=!1,Lo=0,Cp.current=null,n===null||n.return===null){Vt=1,Uo=e,Ut=null;break}e:{var s=t,a=n.return,o=n,c=e;if(e=sn,o.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var l=c,h=o,d=h.tag;if(!(h.mode&1)&&(d===0||d===11||d===15)){var u=h.alternate;u?(h.updateQueue=u.updateQueue,h.memoizedState=u.memoizedState,h.lanes=u.lanes):(h.updateQueue=null,h.memoizedState=null)}var f=pg(a);if(f!==null){f.flags&=-257,mg(f,a,o,s,e),f.mode&1&&fg(s,l,e),e=f,c=l;var g=e.updateQueue;if(g===null){var y=new Set;y.add(c),e.updateQueue=y}else g.add(c);break e}else{if(!(e&1)){fg(s,l,e),Ip();break e}c=Error(se(426))}}else if(xt&&o.mode&1){var _=pg(a);if(_!==null){!(_.flags&65536)&&(_.flags|=256),mg(_,a,o,s,e),pp(Ea(c,o));break e}}s=c=Ea(c,o),Vt!==4&&(Vt=2),mo===null?mo=[s]:mo.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var p=tx(s,c,e);og(s,p);break e;case 1:o=c;var v=s.type,S=s.stateNode;if(!(s.flags&128)&&(typeof v.getDerivedStateFromError=="function"||S!==null&&typeof S.componentDidCatch=="function"&&(Gr===null||!Gr.has(S)))){s.flags|=65536,e&=-e,s.lanes|=e;var E=nx(s,o,e);og(s,E);break e}}s=s.return}while(s!==null)}Sx(n)}catch(M){e=M,Ut===n&&n!==null&&(Ut=n=n.return);continue}break}while(!0)}function xx(){var t=Wc.current;return Wc.current=Vc,t===null?Vc:t}function Ip(){(Vt===0||Vt===3||Vt===2)&&(Vt=4),Jt===null||!(Ss&268435455)&&!(Mu&268435455)||Nr(Jt,sn)}function $c(t,e){var n=Qe;Qe|=2;var i=xx();(Jt!==t||sn!==e)&&(Ki=null,ms(t,e));do try{oE();break}catch(r){vx(t,r)}while(!0);if(gp(),Qe=n,Wc.current=i,Ut!==null)throw Error(se(261));return Jt=null,sn=0,Vt}function oE(){for(;Ut!==null;)yx(Ut)}function lE(){for(;Ut!==null&&!DS();)yx(Ut)}function yx(t){var e=Ex(t.alternate,t,zn);t.memoizedProps=t.pendingProps,e===null?Sx(t):Ut=e,Cp.current=null}function Sx(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=tE(n,e),n!==null){n.flags&=32767,Ut=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Vt=6,Ut=null;return}}else if(n=eE(n,e,zn),n!==null){Ut=n;return}if(e=e.sibling,e!==null){Ut=e;return}Ut=e=t}while(e!==null);Vt===0&&(Vt=5)}function ls(t,e,n){var i=ot,r=ai.transition;try{ai.transition=null,ot=1,cE(t,e,n,i)}finally{ai.transition=r,ot=i}return null}function cE(t,e,n,i){do fa();while(Ir!==null);if(Qe&6)throw Error(se(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(se(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(VS(t,s),t===Jt&&(Ut=Jt=null,sn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||_l||(_l=!0,wx(Rc,function(){return fa(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=ai.transition,ai.transition=null;var a=ot;ot=1;var o=Qe;Qe|=4,Cp.current=null,iE(t,n),mx(n,t),CM(wh),Pc=!!Eh,wh=Eh=null,t.current=n,rE(n),IS(),Qe=o,ot=a,ai.transition=s}else t.current=n;if(_l&&(_l=!1,Ir=t,Xc=r),s=t.pendingLanes,s===0&&(Gr=null),OS(n.stateNode),On(t,Nt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(jc)throw jc=!1,t=Wh,Wh=null,t;return Xc&1&&t.tag!==0&&fa(),s=t.pendingLanes,s&1?t===jh?go++:(go=0,jh=t):go=0,Jr(),null}function fa(){if(Ir!==null){var t=tv(Xc),e=ai.transition,n=ot;try{if(ai.transition=null,ot=16>t?16:t,Ir===null)var i=!1;else{if(t=Ir,Ir=null,Xc=0,Qe&6)throw Error(se(331));var r=Qe;for(Qe|=4,we=t.current;we!==null;){var s=we,a=s.child;if(we.flags&16){var o=s.deletions;if(o!==null){for(var c=0;c<o.length;c++){var l=o[c];for(we=l;we!==null;){var h=we;switch(h.tag){case 0:case 11:case 15:po(8,h,s)}var d=h.child;if(d!==null)d.return=h,we=d;else for(;we!==null;){h=we;var u=h.sibling,f=h.return;if(hx(h),h===l){we=null;break}if(u!==null){u.return=f,we=u;break}we=f}}}var g=s.alternate;if(g!==null){var y=g.child;if(y!==null){g.child=null;do{var _=y.sibling;y.sibling=null,y=_}while(y!==null)}}we=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,we=a;else e:for(;we!==null;){if(s=we,s.flags&2048)switch(s.tag){case 0:case 11:case 15:po(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,we=p;break e}we=s.return}}var v=t.current;for(we=v;we!==null;){a=we;var S=a.child;if(a.subtreeFlags&2064&&S!==null)S.return=a,we=S;else e:for(a=v;we!==null;){if(o=we,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:Su(9,o)}}catch(M){Rt(o,o.return,M)}if(o===a){we=null;break e}var E=o.sibling;if(E!==null){E.return=o.return,we=E;break e}we=o.return}}if(Qe=r,Jr(),Fi&&typeof Fi.onPostCommitFiberRoot=="function")try{Fi.onPostCommitFiberRoot(fu,t)}catch{}i=!0}return i}finally{ot=n,ai.transition=e}}return!1}function Rg(t,e,n){e=Ea(n,e),e=tx(t,e,1),t=Hr(t,e,1),e=wn(),t!==null&&(Wo(t,1,e),On(t,e))}function Rt(t,e,n){if(t.tag===3)Rg(t,t,n);else for(;e!==null;){if(e.tag===3){Rg(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(Gr===null||!Gr.has(i))){t=Ea(n,t),t=nx(e,t,1),e=Hr(e,t,1),t=wn(),e!==null&&(Wo(e,1,t),On(e,t));break}}e=e.return}}function uE(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=wn(),t.pingedLanes|=t.suspendedLanes&n,Jt===t&&(sn&n)===n&&(Vt===4||Vt===3&&(sn&130023424)===sn&&500>Nt()-Np?ms(t,0):Pp|=n),On(t,e)}function Mx(t,e){e===0&&(t.mode&1?(e=ol,ol<<=1,!(ol&130023424)&&(ol=4194304)):e=1);var n=wn();t=fr(t,e),t!==null&&(Wo(t,e,n),On(t,n))}function dE(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),Mx(t,n)}function hE(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(se(314))}i!==null&&i.delete(e),Mx(t,n)}var Ex;Ex=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Un.current)Ln=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Ln=!1,QM(t,e,n);Ln=!!(t.flags&131072)}else Ln=!1,xt&&e.flags&1048576&&Av(e,Oc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;pc(t,e),t=e.pendingProps;var r=xa(e,mn.current);ha(e,n),r=wp(null,e,i,t,r,n);var s=Tp();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,Fn(i)?(s=!0,Uc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,xp(e),r.updater=yu,e.stateNode=r,r._reactInternals=e,Dh(e,i,t,n),e=Fh(null,e,i,!0,s,n)):(e.tag=0,xt&&s&&hp(e),Mn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(pc(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=pE(i),t=mi(i,t),r){case 0:e=Uh(null,e,i,t,n);break e;case 1:e=vg(null,e,i,t,n);break e;case 11:e=gg(null,e,i,t,n);break e;case 14:e=_g(null,e,i,mi(i.type,t),n);break e}throw Error(se(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:mi(i,r),Uh(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:mi(i,r),vg(t,e,i,r,n);case 3:e:{if(ax(e),t===null)throw Error(se(387));i=e.pendingProps,s=e.memoizedState,r=s.element,Dv(t,e),zc(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=Ea(Error(se(423)),e),e=xg(t,e,i,n,r);break e}else if(i!==r){r=Ea(Error(se(424)),e),e=xg(t,e,i,n,r);break e}else for(Wn=zr(e.stateNode.containerInfo.firstChild),Xn=e,xt=!0,_i=null,n=Nv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(ya(),i===r){e=pr(t,e,n);break e}Mn(t,e,i,n)}e=e.child}return e;case 5:return Iv(e),t===null&&Ph(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,Th(i,r)?a=null:s!==null&&Th(i,s)&&(e.flags|=32),sx(t,e),Mn(t,e,a,n),e.child;case 6:return t===null&&Ph(e),null;case 13:return ox(t,e,n);case 4:return yp(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=Sa(e,null,i,n):Mn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:mi(i,r),gg(t,e,i,r,n);case 7:return Mn(t,e,e.pendingProps,n),e.child;case 8:return Mn(t,e,e.pendingProps.children,n),e.child;case 12:return Mn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,pt(kc,i._currentValue),i._currentValue=a,s!==null)if(Si(s.value,a)){if(s.children===r.children&&!Un.current){e=pr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var c=o.firstContext;c!==null;){if(c.context===i){if(s.tag===1){c=or(-1,n&-n),c.tag=2;var l=s.updateQueue;if(l!==null){l=l.shared;var h=l.pending;h===null?c.next=c:(c.next=h.next,h.next=c),l.pending=c}}s.lanes|=n,c=s.alternate,c!==null&&(c.lanes|=n),Nh(s.return,n,e),o.lanes|=n;break}c=c.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(se(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),Nh(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}Mn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,ha(e,n),r=oi(r),i=i(r),e.flags|=1,Mn(t,e,i,n),e.child;case 14:return i=e.type,r=mi(i,e.pendingProps),r=mi(i.type,r),_g(t,e,i,r,n);case 15:return ix(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:mi(i,r),pc(t,e),e.tag=1,Fn(i)?(t=!0,Uc(e)):t=!1,ha(e,n),ex(e,i,r),Dh(e,i,r,n),Fh(null,e,i,!0,t,n);case 19:return lx(t,e,n);case 22:return rx(t,e,n)}throw Error(se(156,e.tag))};function wx(t,e){return Z_(t,e)}function fE(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function si(t,e,n,i){return new fE(t,e,n,i)}function Up(t){return t=t.prototype,!(!t||!t.isReactComponent)}function pE(t){if(typeof t=="function")return Up(t)?1:0;if(t!=null){if(t=t.$$typeof,t===ep)return 11;if(t===tp)return 14}return 2}function Wr(t,e){var n=t.alternate;return n===null?(n=si(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function _c(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")Up(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case Ks:return gs(n.children,r,s,e);case Qf:a=8,r|=8;break;case ih:return t=si(12,n,e,r|2),t.elementType=ih,t.lanes=s,t;case rh:return t=si(13,n,e,r),t.elementType=rh,t.lanes=s,t;case sh:return t=si(19,n,e,r),t.elementType=sh,t.lanes=s,t;case I_:return Eu(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case L_:a=10;break e;case D_:a=9;break e;case ep:a=11;break e;case tp:a=14;break e;case Rr:a=16,i=null;break e}throw Error(se(130,t==null?t:typeof t,""))}return e=si(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function gs(t,e,n,i){return t=si(7,t,i,e),t.lanes=n,t}function Eu(t,e,n,i){return t=si(22,t,i,e),t.elementType=I_,t.lanes=n,t.stateNode={isHidden:!1},t}function ld(t,e,n){return t=si(6,t,null,e),t.lanes=n,t}function cd(t,e,n){return e=si(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function mE(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Vu(0),this.expirationTimes=Vu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Vu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Fp(t,e,n,i,r,s,a,o,c){return t=new mE(t,e,n,o,c),e===1?(e=1,s===!0&&(e|=8)):e=0,s=si(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},xp(s),t}function gE(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:qs,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function Tx(t){if(!t)return Xr;t=t._reactInternals;e:{if(bs(t)!==t||t.tag!==1)throw Error(se(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(Fn(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(se(171))}if(t.tag===1){var n=t.type;if(Fn(n))return Tv(t,n,e)}return e}function bx(t,e,n,i,r,s,a,o,c){return t=Fp(n,i,!0,t,r,s,a,o,c),t.context=Tx(null),n=t.current,i=wn(),r=Vr(n),s=or(i,r),s.callback=e??null,Hr(n,s,r),t.current.lanes=r,Wo(t,r,i),On(t,i),t}function wu(t,e,n,i){var r=e.current,s=wn(),a=Vr(r);return n=Tx(n),e.context===null?e.context=n:e.pendingContext=n,e=or(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Hr(r,e,a),t!==null&&(yi(t,r,a,s),dc(t,r,a)),a}function Yc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function Cg(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Op(t,e){Cg(t,e),(t=t.alternate)&&Cg(t,e)}function _E(){return null}var Ax=typeof reportError=="function"?reportError:function(t){console.error(t)};function kp(t){this._internalRoot=t}Tu.prototype.render=kp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(se(409));wu(t,e,null,null)};Tu.prototype.unmount=kp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;Ms(function(){wu(null,t,null,null)}),e[hr]=null}};function Tu(t){this._internalRoot=t}Tu.prototype.unstable_scheduleHydration=function(t){if(t){var e=rv();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Pr.length&&e!==0&&e<Pr[n].priority;n++);Pr.splice(n,0,t),n===0&&av(t)}};function Bp(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function bu(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Pg(){}function vE(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var l=Yc(a);s.call(l)}}var a=bx(e,i,t,0,null,!1,!1,"",Pg);return t._reactRootContainer=a,t[hr]=a.current,Ao(t.nodeType===8?t.parentNode:t),Ms(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var l=Yc(c);o.call(l)}}var c=Fp(t,0,!1,null,null,!1,!1,"",Pg);return t._reactRootContainer=c,t[hr]=c.current,Ao(t.nodeType===8?t.parentNode:t),Ms(function(){wu(e,c,n,i)}),c}function Au(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var c=Yc(a);o.call(c)}}wu(e,a,t,r)}else a=vE(n,e,t,r,i);return Yc(a)}nv=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=no(e.pendingLanes);n!==0&&(rp(e,n|1),On(e,Nt()),!(Qe&6)&&(wa=Nt()+500,Jr()))}break;case 13:Ms(function(){var i=fr(t,1);if(i!==null){var r=wn();yi(i,t,1,r)}}),Op(t,1)}};sp=function(t){if(t.tag===13){var e=fr(t,134217728);if(e!==null){var n=wn();yi(e,t,134217728,n)}Op(t,134217728)}};iv=function(t){if(t.tag===13){var e=Vr(t),n=fr(t,e);if(n!==null){var i=wn();yi(n,t,e,i)}Op(t,e)}};rv=function(){return ot};sv=function(t,e){var n=ot;try{return ot=t,e()}finally{ot=n}};mh=function(t,e,n){switch(e){case"input":if(lh(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=_u(i);if(!r)throw Error(se(90));F_(i),lh(i,r)}}}break;case"textarea":k_(t,n);break;case"select":e=n.value,e!=null&&la(t,!!n.multiple,e,!1)}};j_=Lp;X_=Ms;var xE={usingClientEntryPoint:!1,Events:[Xo,ea,_u,V_,W_,Lp]},Va={findFiberByHostInstance:cs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},yE={bundleType:Va.bundleType,version:Va.version,rendererPackageName:Va.rendererPackageName,rendererConfig:Va.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:vr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=q_(t),t===null?null:t.stateNode},findFiberByHostInstance:Va.findFiberByHostInstance||_E,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var vl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!vl.isDisabled&&vl.supportsFiber)try{fu=vl.inject(yE),Fi=vl}catch{}}qn.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=xE;qn.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Bp(e))throw Error(se(200));return gE(t,e,null,n)};qn.createRoot=function(t,e){if(!Bp(t))throw Error(se(299));var n=!1,i="",r=Ax;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Fp(t,1,!1,null,null,n,!1,i,r),t[hr]=e.current,Ao(t.nodeType===8?t.parentNode:t),new kp(e)};qn.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(se(188)):(t=Object.keys(t).join(","),Error(se(268,t)));return t=q_(e),t=t===null?null:t.stateNode,t};qn.flushSync=function(t){return Ms(t)};qn.hydrate=function(t,e,n){if(!bu(e))throw Error(se(200));return Au(null,t,e,!0,n)};qn.hydrateRoot=function(t,e,n){if(!Bp(t))throw Error(se(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=Ax;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=bx(e,null,t,1,n??null,r,!1,s,a),t[hr]=e.current,Ao(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new Tu(e)};qn.render=function(t,e,n){if(!bu(e))throw Error(se(200));return Au(null,t,e,!1,n)};qn.unmountComponentAtNode=function(t){if(!bu(t))throw Error(se(40));return t._reactRootContainer?(Ms(function(){Au(null,null,t,!1,function(){t._reactRootContainer=null,t[hr]=null})}),!0):!1};qn.unstable_batchedUpdates=Lp;qn.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!bu(n))throw Error(se(200));if(t==null||t._reactInternals===void 0)throw Error(se(38));return Au(t,e,n,!1,i)};qn.version="18.3.1-next-f1338f8080-20240426";function Rx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Rx)}catch(t){console.error(t)}}Rx(),R_.exports=qn;var SE=R_.exports,Cx,Ng=SE;Cx=Ng.createRoot,Ng.hydrateRoot;const nr=2e4,Px={uiScale:1,telemetryFirst:!0,smooth:!0,showHud:!0,leftW:270,rightW:350,bottomH:230,showLeft:!0,showRight:!0,showBottom:!0,rateFull:5,linkFx:!0},Nx="sc1.ui.";function xl(t,e){try{const n=localStorage.getItem(Nx+t);return n===null?e:JSON.parse(n)}catch{return e}}function qc(t,e){try{localStorage.setItem(Nx+t,JSON.stringify(e))}catch{}}const B={connected:!1,schema:null,entities:new Map,params:new Map,channels:new Map,state:null,slow:null,events:[],selected:"sc",hovered:null,truthView:!0,chartChannels:xl("chart",["eps.soc","thermal.t.battery","eps.p_net"]),naming:xl("naming","id"),page:"live",overlay:"none",xray:!1,fieldLines:!1,bottomTall:xl("bottomTall",!1),settings:{...Px,...xl("settings",{})},tempAbsolute:!1,recvAt:0,ops:null,opsAvailable:null,version:0,history:{met:new Float64Array(nr),t:new Float64Array(nr),v:[],len:0,head:0,width:0}},Yh=new Set;let ud=!1;function Mi(){B.version++,!ud&&(ud=!0,requestAnimationFrame(()=>{ud=!1,Yh.forEach(t=>t())}))}function Lx(t){return Yh.add(t),()=>Yh.delete(t)}function ME(t){return Se.useSyncExternalStore(Lx,()=>t(B))}function Ot(){return Se.useSyncExternalStore(Lx,()=>B.version)}function zp(t){B.selected=t,Mi()}function qh(t){B.hovered!==t&&(B.hovered=t,Mi())}function Lg(t){B.truthView=t,Mi()}function Kh(t){B.chartChannels=t,qc("chart",t),Mi()}function lr(t){Object.assign(B,t),t.naming&&qc("naming",t.naming),t.bottomTall!==void 0&&qc("bottomTall",t.bottomTall),Mi()}function jn(t){B.settings={...B.settings,...t},qc("settings",B.settings),Mi()}function Dg(t){B.tempAbsolute=t,Mi()}function Ig(t,e){B.ops=t,B.opsAvailable=e,Mi()}function wt(t){const e=B.channels.get(t),n=B.state;if(!e||!n)return null;const i=[];for(let r=0;r<e.size;r++)i.push(n.v[e.offset+r]??NaN);return i}function Ae(t){const e=wt(t);return e?e[0]:NaN}let hs=null,EE=0;const Zh=new Map;function wE(){return`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws`}function Dx(){hs=new WebSocket(wE()),hs.onopen=()=>{B.connected=!0,Mi()},hs.onclose=()=>{B.connected=!1,Mi(),setTimeout(Dx,1e3)},hs.onmessage=t=>TE(JSON.parse(t.data))}function dd(t){return new Promise(e=>{if(!hs||hs.readyState!==WebSocket.OPEN){e({ok:!1,error:"not connected"});return}const n=++EE;Zh.set(n,e),hs.send(JSON.stringify({...t,req:n}))})}const $r={setParam:(t,e)=>dd({type:"set_param",id:t,value:e}),control:t=>dd({type:"control",...t}),restart:(t={})=>dd({type:"restart",overrides:t})};function TE(t){switch(t.type){case"schema":{B.schema=t,B.entities=new Map(t.entities.map(n=>[n.id,n])),B.params=new Map(t.params.map(n=>[n.id,n])),B.channels=new Map(t.channels.map(n=>[n.id,n]));const e=B.history;e.width=t.tm_length,e.v=[];for(let n=0;n<t.tm_length;n++)e.v.push(new Float32Array(nr));e.len=0,e.head=0;break}case"state":{const e=B.state;e&&e.mission_id!==t.mission_id&&(B.history.len=0,B.events=[]),B.state=t,B.recvAt=performance.now(),bE(t);break}case"slow":B.slow=t,t.ops!==void 0&&(B.ops=t.ops??null,B.opsAvailable=!!t.ops);break;case"events":B.events=B.events.concat(t.events).slice(-2e3);break;case"params":for(const e of t.params)B.params.set(e.id,e);B.params=new Map(B.params);break;case"ack":{const e=Zh.get(t.req);Zh.delete(t.req),e==null||e(t);break}}Mi()}function bE(t){const e=B.history;if(e.width!==t.v.length)return;const n=e.len?e.met[(e.head-1+nr)%nr]:-1/0;if(t.met!==n){t.met<n&&(e.len=0),e.met[e.head]=t.met,e.t[e.head]=t.t;for(let i=0;i<e.width;i++)e.v[i][e.head]=t.v[i]??NaN;e.head=(e.head+1)%nr,e.len=Math.min(e.len+1,nr)}}function Ix(t,e=-1/0){const n=B.history;for(let i=0;i<n.len;i++){const r=(n.head-n.len+i+nr)%nr;n.met[r]>=e&&t(r,n.met[r])}}async function Dn(t,e,n){const i=await fetch(e,{method:t,headers:n!==void 0?{"Content-Type":"application/json"}:void 0,body:n!==void 0?JSON.stringify(n):void 0});if(!i.ok){let r=`${i.status}`;try{r=(await i.json()).detail??r}catch{}throw new Error(r)}return await i.json()}function AE({onClose:t}){Ot();const e=B.settings,n=(i,r,s)=>m.jsxs("label",{className:"set-row",title:s,children:[m.jsx("input",{type:"checkbox",checked:!!e[i],onChange:a=>jn({[i]:a.target.checked})})," ",r]});return m.jsxs("div",{className:"settings",onMouseLeave:t,children:[m.jsx("div",{className:"pgroup-name",children:"SETTINGS"}),m.jsxs("label",{className:"set-row",title:"Scales the whole interface",children:["UI size",m.jsx("input",{type:"range",min:.7,max:1.6,step:.05,value:e.uiScale,onChange:i=>jn({uiScale:+i.target.value})}),m.jsxs("span",{className:"num",children:[Math.round(e.uiScale*100)," %"]})]}),m.jsx("div",{className:"set-sub",children:"LAYOUT"}),n("showLeft","Left bar (systems)","Show or hide the left bar"),n("showRight","Right bar (inspector)","Show or hide the inspector"),n("showBottom","Bottom bar","Show or hide the bottom bar"),m.jsx("div",{className:"dim set-note",children:"Drag a bar edge to resize it; double-click the edge for the default size."}),m.jsx("div",{className:"set-sub",children:"INSPECTOR"}),n("telemetryFirst","Telemetry above parameters","Order of the inspector sections"),m.jsxs("label",{className:"set-row",title:"Variable ids (eps.soc) or plain names everywhere",children:["Names",m.jsxs("select",{className:"vt-select",value:B.naming,onChange:i=>lr({naming:i.target.value}),children:[m.jsx("option",{value:"name",children:"plain names"}),m.jsx("option",{value:"id",children:"variable ids"})]})]}),m.jsx("div",{className:"set-sub",children:"3D VIEWS"}),n("smooth","Smooth motion","Interpolate position, attitude and Earth rotation between telemetry snapshots"),n("showHud","Show HUD boxes","Readout boxes in the 3D views (each can also be collapsed)"),n("linkFx","Animated radio link","Moving dots on the link line: downlink and uplink data flow"),m.jsxs("label",{className:"set-row",title:"Body rate drawn as a half-circle arc",children:["Rotation arc full scale",m.jsx("input",{className:"pinput set-num",type:"number",min:.1,step:.5,value:e.rateFull,onChange:i=>+i.target.value>0&&jn({rateFull:+i.target.value})})," °/s"]}),m.jsx("button",{className:"btn wide",onClick:()=>jn({...Px}),children:"RESET SETTINGS"})]})}const RE=Date.UTC(2e3,0,1,12,0,0);function CE(t){return new Date(RE+t*1e3)}function En(t,e=!0){const n=CE(t).toISOString();return e?n.slice(0,19).replace("T"," "):n.slice(11,19)}function Ta(t){const e=t<0?"-":"+";t=Math.abs(t);const n=Math.floor(t/86400),i=Math.floor(t%86400/3600),r=Math.floor(t%3600/60),s=Math.floor(t%60);return`${e}${String(n).padStart(3,"0")}d ${pa(i)}:${pa(r)}:${pa(s)}`}function Yr(t){if(!isFinite(t))return"--";t=Math.max(0,t);const e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=Math.floor(t%60);return e>0?`${e}h${pa(n)}m`:`${pa(n)}:${pa(i)}`}function pa(t){return String(t).padStart(2,"0")}function it(t,e=4){if(t==null||!isFinite(t))return"—";const n=Math.abs(t);if(n!==0&&(n>=1e6||n<.001))return t.toExponential(Math.max(0,e-2));const i=n>=1e3?0:n>=100?1:n>=10?2:3;return t.toFixed(Math.min(i,e))}function Ug(t){return isFinite(t)?String(+t.toPrecision(6)):"—"}const Fo=(t,e,n)=>t*e+n,Fg=(t,e,n)=>(t-n)/e;function hd(t,e=t.value){return t.type==="float"?Ug(Fo(e,t.scale,t.offset)):t.type==="vec"?e.map(n=>Ug(Fo(n,t.scale,t.offset))).join(", "):String(e)}function Og(t,e){var n;return t.kind==="bool"?e?"YES":"NO":t.kind==="enum"?((n=t.enum)==null?void 0:n[Math.round(e)])??String(e):it(Fo(e,t.scale,t.disp_offset))}const nt=180/Math.PI,ro=273.15,PE=["zp","zm","yp","ym","xp","xm","wing_xp","wing_xm","battery","obc","radio","camera","vat","frame","antenna"],ir=t=>{var n;const e=(n=B.params.get(t))==null?void 0:n.value;return typeof e=="number"?e:null};function Hp(t){const e=ir(`limits.t_${t}_min`),n=ir(`limits.t_${t}_max`);if(e===null||n===null)return null;const i={min:e-ro,max:n-ro};if(t==="battery"){const r=ir("limits.t_battery_chg_min"),s=ir("limits.t_battery_chg_max");r!==null&&s!==null&&(i.chgMin=r-ro,i.chgMax=s-ro)}return i}function NE(t){const e=t.match(/^thermal\.t\.(\w+)$/)??(t==="thermal.t_batt"?[t,"battery"]:null);if(e){const n=Hp(e[1]);if(!n)return[];const i=[[n.min,"min",2],[n.max,"max",2]];return n.chgMin!==void 0&&i.push([n.chgMin,"chg min",1],[n.chgMax,"chg max",1]),i}if(t==="eps.soc"){const n=ir("limits.soc_min");return n===null?[]:[[n*100,"low",2]]}if(t==="comms.margin"||t==="comms.margin_fast"||t==="comms.ul_margin"){const n=ir("limits.margin_min");return n===null?[]:[[n,"min",2]]}return[]}function Da(t,e,n=Ae("gs.in_view")>.5){if(!isFinite(e))return 0;const i=t.match(/^thermal\.t\.(\w+)$/)??(t==="thermal.t_batt"?[t,"battery"]:null);if(i){const r=Hp(i[1]);if(!r)return 0;const s=e-ro,a=ir("limits.warn_band")??5;return s<r.min||s>r.max?2:s<r.min+a||s>r.max-a||r.chgMin!==void 0&&(s<r.chgMin||s>r.chgMax)?1:0}if(t==="eps.soc"){const r=ir("limits.soc_min");return r===null?0:e<r?2:e<r+.1?1:0}if(t==="comms.margin"){const r=ir("limits.margin_min");return r===null||!n?0:e<r?2:e<r+3?1:0}return 0}const Ux=()=>[...PE.map(t=>`thermal.t.${t}`),"eps.soc","comms.margin"];function LE(t){let e=0;for(const n of Ux()){const i=B.channels.get(n);if(!i||i.entity!==t)continue;const r=Da(n,Ae(n));r>e&&(e=r)}return e}function DE(){const t=[];for(const e of Ux()){if(!B.channels.has(e))continue;const n=Da(e,Ae(e));n&&t.push({id:e,level:n})}return t}function IE(){Ot();const t=DE();return{red:t.filter(e=>e.level===2).length,amber:t.filter(e=>e.level===1).length,text:t.map(e=>`${e.level===2?"ALARM":"warn"}: ${e.id}`).join(`
`)}}const Ru=t=>t===2?"lv-red":t===1?"lv-amber":"",UE=["ok","warn","dark"],FE=[["live","LIVE"],["params","PARAMS"],["research","RESEARCH"]];function OE(){var g,y,_,p;Ot();const t=B.state,e=((g=B.schema)==null?void 0:g.warp_steps)??[1,10,100,1e3],n=Math.round(Ae("env.eclipse")),i=["SUNLIT","PENUMBRA","UMBRA"][n]??"—",r=Ae("gs.in_view")>.5,s=Ae("gs.el")*nt,a=Ae("gs.next_aos_in"),o=Ae("env.sun_fraction"),c=((_=(y=B.channels.get("adcs.mode"))==null?void 0:y.enum)==null?void 0:_[Math.round(Ae("adcs.mode"))])??"—",l=B.ops?((p=B.ops.modes.find(v=>v.id===B.ops.mode))==null?void 0:p.name)??B.ops.mode:null,h=IE(),[d,u]=Se.useState(!1),f=B.settings;return m.jsxs("header",{className:"top",children:[m.jsxs("div",{className:"tb-left",children:[m.jsxs("div",{className:"tb-group warp first",children:[m.jsx("button",{className:"btn play"+(t!=null&&t.paused?" paused":""),title:"Pause / resume",onClick:()=>$r.control({paused:!(t!=null&&t.paused)}),children:t!=null&&t.paused?"▶ RUN":"❚❚ PAUSE"}),m.jsx("div",{className:"warp-steps",children:e.map(v=>m.jsx("button",{className:"btn step"+((t==null?void 0:t.warp)===v?" on":""),onClick:()=>$r.control({warp:v}),children:v>=1e3?`${v/1e3}k`:v},v))}),m.jsxs("div",{className:"achieved"+(t!=null&&t.lagging?" lag":""),title:"Achieved warp (1 s window)",children:[m.jsx("label",{children:"ACH"}),m.jsxs("span",{className:"num",children:[t?t.warp_achieved.toFixed(t.warp_achieved<10?1:0):"—","×"]})]})]}),m.jsxs("div",{className:"tb-group utc",children:[m.jsx("label",{children:"UTC"}),m.jsx("span",{className:"num big",children:t?En(t.t):"—"})]}),m.jsxs("div",{className:"tb-group",title:t?`UTC ${En(t.t)}`:"",children:[m.jsx("label",{children:"MET"}),m.jsx("span",{className:"num big",children:t?Ta(t.met):"—"})]}),m.jsxs("div",{className:"badge "+(UE[n]??""),title:`Sun fraction ${(o*100).toFixed(0)} %`,children:[m.jsx("span",{className:"dot"}),i]}),m.jsxs("div",{className:"badge "+(r?"ok":""),title:"Ground station Gliwice",children:[m.jsx("span",{className:"dot"}),r?`AOS EL ${s.toFixed(0)}°`:`LOS · AOS ${Yr(a)}`]}),m.jsx("div",{className:"badge",title:l?"Spacecraft mode (sequencer)":"Active ADCS mode (no sequencer connected)",children:l?`MODE ${l.toUpperCase()}`:`ADCS ${c.toUpperCase()}`}),h.red+h.amber>0&&m.jsxs("div",{className:"badge "+(h.red?"alarm":"warn"),title:h.text,children:[m.jsx("span",{className:"dot"}),h.red?`${h.red} ALARM`:`${h.amber} WARN`]})]}),m.jsxs("div",{className:"tb-right",children:[m.jsx("div",{className:"seg",title:"Page",children:FE.map(([v,S])=>m.jsx("button",{className:B.page===v?"on":"",onClick:()=>lr({page:v}),children:S},v))}),m.jsxs("div",{className:"seg",title:"Show variable ids or natural-language names",children:[m.jsx("button",{className:B.naming==="id"?"on":"",onClick:()=>lr({naming:"id"}),children:"ID"}),m.jsx("button",{className:B.naming==="name"?"on":"",onClick:()=>lr({naming:"name"}),children:"NAME"})]}),m.jsxs("div",{className:"seg",title:"Truth vs ground knowledge (GROUND dims truth-only channels)",children:[m.jsx("button",{className:B.truthView?"on":"",onClick:()=>Lg(!0),children:"TRUTH"}),m.jsx("button",{className:B.truthView?"":"on",onClick:()=>Lg(!1),children:"GROUND"})]}),m.jsxs("div",{className:"seg",title:"Show / hide the left, bottom and right bars",children:[m.jsx("button",{className:f.showLeft?"on":"",onClick:()=>jn({showLeft:!f.showLeft}),title:"Left bar",children:"◧"}),m.jsx("button",{className:f.showBottom?"on":"",onClick:()=>jn({showBottom:!f.showBottom}),title:"Bottom bar",children:"⬓"}),m.jsx("button",{className:f.showRight?"on":"",onClick:()=>jn({showRight:!f.showRight}),title:"Right bar",children:"◨"})]}),m.jsxs("div",{className:"settings-anchor",children:[m.jsx("button",{className:"btn gear"+(d?" on":""),title:"Settings",onClick:()=>u(!d),children:"⚙"}),d&&m.jsx(AE,{onClose:()=>u(!1)})]}),m.jsx("span",{className:"brand-mark",title:"SpaceCoffee-1 mission simulator"}),m.jsx("div",{className:"conn "+(B.connected?"ok":"bad"),title:B.connected?"connected":"disconnected"})]})]})}const kE={spacecraft:"◇",group:"▤",face:"▭",wing:"◿",antenna:"⌇",subsystem:"▣",mppt:"⊡",groundstation:"⊥",orbit:"◯",environment:"☼",mission:"◷"};function BE(){Ot();const t=[...B.entities.values()],e=new Map;for(const n of t){const i=n.parent??null;e.has(i)||e.set(i,[]),e.get(i).push(n)}return m.jsxs("div",{className:"tree",children:[m.jsx("div",{className:"panel-title",children:"ENTITIES"}),(e.get(null)??[]).map(n=>m.jsx(Fx,{e:n,kids:e,depth:0},n.id))]})}function Fx({e:t,kids:e,depth:n}){const[i,r]=Se.useState(n<2),s=e.get(t.id)??[],a=B.selected===t.id,o=B.hovered===t.id;return m.jsxs("div",{children:[m.jsxs("div",{className:"tree-row"+(a?" sel":"")+(o?" hov":""),style:{paddingLeft:6+n*12},onClick:()=>zp(t.id),children:[m.jsx("span",{className:"twisty",onClick:c=>{c.stopPropagation(),r(!i)},children:s.length?i?"▾":"▸":""}),m.jsx("span",{className:"glyph",children:kE[t.kind]??"·"}),m.jsx("span",{className:"tree-name",children:t.name}),m.jsx("span",{className:"tree-id",children:t.id})]}),i&&s.map(c=>m.jsx(Fx,{e:c,kids:e,depth:n+1},c.id))]})}const Ct=t=>B.channels.has(t)?Ae(t):NaN,Vi=t=>{var e;return(e=B.params.get(t))==null?void 0:e.value},bi=(t,e)=>{var n;return((n=B.entities.get(t))==null?void 0:n.name)??e};function zE(){var u,f;const t=Ct("eps.load_cutoff")>.5,e=g=>-(Ct(`eps.load_${g}.p_batt`)||0),n=((f=(u=B.channels.get("adcs.mode"))==null?void 0:u.enum)==null?void 0:f[Math.round(Ct("adcs.mode"))])??"?",i=String(Vi("radio.mode")??""),r=String(Vi("obc.mode")??""),s=Ct("comms.sf"),a=[{id:"obc",name:bi("obc","OBC"),temp:"thermal.t.obc",power:e("obc"),state:t?"off":r==="light-sleep"?"standby":"active",aux:r},{id:"radio",name:bi("radio","Radio"),temp:"thermal.t.radio",power:e("comms"),state:t||i==="off"?"off":Ct("comms.tx_frac")>.01?"active":"standby",aux:Ct("comms.link_up")>.5?`SF${isFinite(s)?s.toFixed(0):"?"} link`:i},{id:"adcs",name:bi("adcs","ADCS"),temp:"thermal.t.frame",power:e("adcs"),state:t||n==="off"?"off":"active",aux:n,title:"temperature: frame node"},{id:"camera",name:bi("camera","Camera"),temp:"thermal.t.camera",power:e("camera"),state:t?"off":Vi("camera.capture_duty")>0?"active":"off"},{id:"vat",name:bi("vat","Thruster"),temp:"thermal.t.vat",power:e("vat"),state:t?"off":Vi("vat.duty")>0?"active":"off"}],o=Ct("eps.soc"),c=[{id:"eps",name:bi("eps","EPS"),temp:"thermal.t.frame",power:Ct("eps.p_bus_in")-Ct("eps.p_load"),state:t?"off":"active",aux:`gen ${it(Ct("eps.p_bus_in")*1e3)}`,title:"power: MPPT output − total consumption (mW)"},{id:"battery",name:bi("battery","Battery"),temp:"thermal.t.battery",power:Ct("eps.p_net"),state:t?"off":"active",aux:`${isFinite(o)?(o*100).toFixed(0):"—"} %`,title:"power: + charging, − discharging"},{id:"battery",name:"Battery heater",power:e("heater"),state:Vi("battery.heater_enabled")===!1?"off":Ct("thermal.heater_on")>.5?"active":"standby"}],l=(g,y,_)=>{const p=_.reduce((S,E)=>S+(Ct(`eps.panel_${E}.p_out`)||0),0),v=Vi(`${g}.enabled`);return{id:g,name:bi(g,y),temp:`thermal.t.${y}`,power:p,state:v===!1?"off":p>1e-4?"active":"standby",aux:`${(Math.max(0,..._.map(S=>Ct(`illum.${S}`)||0))*(Ct("env.sun_fraction")||0)*100).toFixed(0)} % lit`}},h=[l("face.zm","zm",["zm"]),l("face.yp","yp",["yp"]),l("face.ym","ym",["ym"]),l("face.xp","xp",["xp"]),l("face.xm","xm",["xm"]),l("wing.xp","wing_xp",["wing_xp_outer","wing_xp_inner"]),l("wing.xm","wing_xm",["wing_xm_outer","wing_xm_inner"]),{id:"face.zp",name:bi("face.zp","Z+ front"),temp:"thermal.t.zp",power:0,state:"off",aux:"no cells"}],d=[{id:"antenna",name:bi("antenna","Antenna"),temp:"thermal.t.antenna",power:e("burn_antenna"),state:Vi("antenna.burn_on")?"active":Vi("sc.deployed")?"standby":"off",aux:Vi("sc.deployed")?"deployed":"stowed"}];return[{title:"SUBSYSTEMS",rows:a},{title:"POWER",rows:c},{title:"SOLAR PANELS",rows:h},{title:"DEPLOYABLES",rows:d}]}function HE(){const[t,e]=Se.useState("sys");return m.jsxs("div",{className:"leftbar",children:[m.jsxs("div",{className:"tabs left-tabs",children:[m.jsx("button",{className:"tab"+(t==="sys"?" on":""),onClick:()=>e("sys"),children:"SYSTEMS"}),m.jsx("button",{className:"tab"+(t==="tree"?" on":""),onClick:()=>e("tree"),children:"ENTITY TREE"})]}),t==="sys"?m.jsx(GE,{}):m.jsx(BE,{})]})}function GE(){Ot();const t=zE(),e=Ct("eps.p_net");return m.jsxs("div",{className:"overview",children:[m.jsxs("div",{className:"ov-summary",children:[m.jsxs("span",{children:["NET ",m.jsxs("b",{className:"num "+(e>=0?"pos":"neg"),children:[e>=0?"+":"",it(e*1e3)]})," mW"]}),m.jsxs("span",{className:Ru(Da("eps.soc",Ct("eps.soc"))),children:["SOC ",m.jsx("b",{className:"num",children:(Ct("eps.soc")*100).toFixed(0)})," %"]}),m.jsxs("span",{children:["ORB AVG ",m.jsx("b",{className:"num",children:it((Ct("eps.p_gen_avg")-Ct("eps.p_cons_avg"))*1e3)})]})]}),m.jsxs("div",{className:"ov-head",children:[m.jsx("span",{children:"UNIT"}),m.jsx("span",{children:"TEMP °C"}),m.jsx("span",{children:"POWER mW"}),m.jsx("span",{children:"STATE"})]}),t.map(n=>m.jsxs("div",{children:[m.jsx("div",{className:"ov-group",children:n.title}),n.rows.map((i,r)=>m.jsx(VE,{r:i},n.title+r))]},n.title)),m.jsx("div",{className:"ov-foot dim",children:"Power: + generation / charging, − consumption (battery side). Click a row to inspect."})]})}function VE({r:t}){const e=t.temp?Ct(t.temp):NaN,n=t.temp?Da(t.temp,e):0,i=LE(t.id),r=B.selected===t.id;return m.jsxs("div",{className:"ov-row"+(r?" sel":"")+(i===2?" row-red":i===1?" row-amber":""),onClick:()=>zp(t.id),onMouseEnter:()=>qh(t.id),onMouseLeave:()=>qh(null),title:(t.title?t.title+`
`:"")+t.id,children:[m.jsxs("span",{className:"ov-name",children:[t.name,t.aux&&m.jsx("i",{children:t.aux})]}),m.jsx("span",{className:"num ov-t "+Ru(n),children:isFinite(e)?(e-273.15).toFixed(0):""}),m.jsx("span",{className:"num ov-p "+(t.power>5e-4?"pos":t.power<-5e-4?"neg":"zero"),children:Math.abs(t.power)<5e-4?"0":(t.power>0?"+":"−")+it(Math.abs(t.power)*1e3)}),m.jsx("span",{className:"ov-st st-"+t.state,children:t.state==="active"?"ACT":t.state==="standby"?"STBY":"OFF"})]})}const Mr={zp:"Z+ front",zm:"Z- back",yp:"Y+ top",ym:"Y- plate",xp:"X+ side",xm:"X- side",wing_xp:"Wing X+",wing_xm:"Wing X-",wing_xp_outer:"Wing X+ outer",wing_xp_inner:"Wing X+ inner",wing_xm_outer:"Wing X- outer",wing_xm_inner:"Wing X- inner",battery:"Battery",antenna:"Antenna tape",obc:"OBC",radio:"Radio",camera:"Camera",vat:"Thruster",frame:"Frame",housekeeping:"Housekeeping",adcs:"ADCS",comms:"Radio",heater:"Battery heater",burn_xp:"Wing X+ burn wire",burn_xm:"Wing X- burn wire",burn_antenna:"Antenna burn wire"};function Ox(t,e=42){let n=t.replace(/\s*\([^)]*\)/g,"").trim();if(n=n.split(/;| - |\. /)[0].trim(),n.length>e){const i=n.lastIndexOf(" ",e-1);n=n.slice(0,i>15?i:e-1)+"…"}return n}const WE=[[/^thermal\.t\.(\w+)$/,t=>`${Mr[t[1]]??t[1]} temperature`],[/^eps\.panel_(\w+)\.p_out$/,t=>`${Mr[t[1]]??t[1]} solar power`],[/^eps\.panel_(\w+)\.q_abs$/,t=>`${Mr[t[1]]??t[1]} absorbed heat`],[/^eps\.mppt_(\w+)\.p_out$/,t=>`MPPT ${Mr[t[1]]??t[1]} output`],[/^eps\.mppt_(\w+)\.p_in$/,t=>`MPPT ${Mr[t[1]]??t[1]} input`],[/^eps\.load_(\w+)\.p_batt$/,t=>`${Mr[t[1]]??t[1]} power draw`],[/^illum\.vf\.(\w+)$/,t=>`${Mr[t[1]]??t[1]} Earth view factor`],[/^illum\.(\w+)$/,t=>t[1]==="albedo_cos"?"Albedo factor":`${Mr[t[1]]??t[1]} illumination`]],kg={"eps.soc":"Battery charge","eps.p_net":"Battery net power","eps.p_bus_in":"Solar generation","eps.p_load":"Total consumption","gs.el":"Elevation","gs.az":"Azimuth","comms.margin":"Link margin","orbit.alt":"Altitude","env.sun_fraction":"Sunlight","adcs.point_err":"Pointing error","att.rate":"Body rate"};function kx(t){if(kg[t.id])return kg[t.id];for(const[e,n]of WE){const i=t.id.match(e);if(i)return n(i)}return Ox(t.description)||t.id}function Bx(t){return t.label||Ox(t.description)||t.id.slice(t.entity.length+1)}function Jh(t,e,n=!1){return t?B.naming==="name"?kx(t):n?t.id.split(".").slice(1).join("."):t.id:e}function Bg(t,e=!1){var a;const n=t.match(/^(.*)\[(\d+)\]$/),i=n?n[1]:t,r=B.channels.get(i),s=Jh(r,i,e);return n?`${s} [${((a=r==null?void 0:r.labels)==null?void 0:a[+n[2]])??n[2]}]`:s}function zg(t,e=!0){return B.naming==="name"?Bx(t):e?t.id.slice(t.entity.length+1):t.id}function jE(){Ot();const t=B.selected,e=B.entities.get(t);if(!e)return m.jsx("div",{className:"inspector",children:m.jsx("div",{className:"panel-title",children:"INSPECTOR"})});const n=[...B.params.values()].filter(h=>h.entity===t),i=new Map;for(const h of n)i.has(h.group)||i.set(h.group,[]),i.get(h.group).push(h);const r=[...B.channels.values()].filter(h=>h.entity===t&&h.group!=="internal"),s=e.parent?B.entities.get(e.parent):null,a=n.some(h=>h.restart_required),o=n.filter(fs).length,c=m.jsxs(m.Fragment,{children:[m.jsxs("div",{className:"section-title",children:["PARAMETERS ",m.jsx("span",{className:"dim",children:n.length})]}),n.length===0&&m.jsx("div",{className:"empty",children:"No parameters."}),[...i.entries()].map(([h,d])=>m.jsxs("div",{className:"pgroup",children:[m.jsx("div",{className:"pgroup-name",children:h}),d.map(u=>m.jsx(zx,{p:u},u.id))]},h)),a&&m.jsx("button",{className:"btn wide accent",onClick:()=>$r.restart(),title:"Restart the mission (MET 0) using the current parameter values",children:"RESTART MISSION WITH THESE VALUES"})]}),l=m.jsxs(m.Fragment,{children:[m.jsxs("div",{className:"section-title",children:["TELEMETRY ",m.jsx("span",{className:"dim",children:r.length})]}),r.length===0&&m.jsx("div",{className:"empty",children:"No channels on this entity."}),m.jsx("table",{className:"tm-table",children:m.jsx("tbody",{children:r.map(h=>m.jsx($E,{c:h},h.id))})})]});return m.jsxs("div",{className:"inspector",children:[m.jsx("div",{className:"panel-title",children:"INSPECTOR"}),m.jsxs("div",{className:"insp-head",children:[m.jsx("div",{className:"insp-name",children:e.name}),m.jsxs("div",{className:"insp-meta",children:[m.jsx("span",{className:"tag",children:e.kind}),m.jsx("span",{className:"mono dim",children:e.id}),s&&m.jsxs("span",{className:"dim",children:["in ",s.name]}),o>0&&m.jsxs("span",{className:"tag mod",title:"Parameters differing from the default config",children:[o," MODIFIED"]})]}),e.description&&m.jsx("div",{className:"insp-desc",children:e.description}),m.jsx(XE,{id:t})]}),B.settings.telemetryFirst?m.jsxs(m.Fragment,{children:[l,c]}):m.jsxs(m.Fragment,{children:[c,l]})]})}const fs=t=>JSON.stringify(t.value)!==JSON.stringify(t.default);function XE({id:t}){var c;const e=B.params.get(`${t}.enabled`);if(!e||!(t.startsWith("face.")||t.startsWith("wing.")))return null;const n=t.replace(".","_").replace(/^face_/,""),i=t.startsWith("wing.")?[`eps.panel_${n}_outer.p_out`,`eps.panel_${n}_inner.p_out`]:[`eps.panel_${n}.p_out`],r=String(((c=B.params.get(`${t}.mppt`))==null?void 0:c.value)??""),s=r.replace("mppt.",""),a=l=>it(Ae(l)*1e3),o=i.reduce((l,h)=>l+(Ae(h)||0),0);return m.jsxs("div",{className:"panel-ctl",children:[m.jsx("button",{className:"bigtoggle"+(e.value?" on":""),onClick:()=>$r.setParam(e.id,!e.value),title:"Connect / disconnect this panel from its MPPT",children:e.value?"● PANEL ON":"○ PANEL OFF"}),m.jsxs("div",{className:"panel-pw",children:[m.jsxs("div",{children:[m.jsx("span",{className:"dim",children:"panel"})," ",m.jsx("b",{className:"num",children:it(o*1e3)})," ",m.jsx("span",{className:"dim",children:"mW"})]}),i.length>1&&m.jsxs("div",{className:"dim num",children:["outer ",a(i[0])," · inner ",a(i[1])," mW"]}),r&&B.channels.has(`eps.mppt_${s}.p_out`)&&m.jsxs("div",{children:[m.jsx("span",{className:"dim",children:r})," in ",m.jsx("b",{className:"num",children:a(`eps.mppt_${s}.p_in`)})," → out"," ",m.jsx("b",{className:"num",children:a(`eps.mppt_${s}.p_out`)})," ",m.jsx("span",{className:"dim",children:"mW"})]})]})]})}function zx({p:t,showEntity:e=!1}){var h;const[n,i]=Se.useState(null),[r,s]=Se.useState(null);Se.useEffect(()=>i(null),[t.rev]);const a=async d=>{const u=await $r.setParam(t.id,d);s(u.ok?null:u.error??"error"),u.ok&&i(null)},o=t.min!==null&&t.max!==null&&(t.type==="float"||t.type==="int"||t.type==="vec")?`${+Fo(t.min,t.scale,t.offset).toPrecision(3)} … ${+Fo(t.max,t.scale,t.offset).toPrecision(3)}`:"",c=fs(t);let l;if(t.type==="bool")l=m.jsx("button",{className:"toggle"+(t.value?" on":""),onClick:()=>a(!t.value),children:t.value?"ON":"OFF"});else if(t.type==="enum")l=m.jsx("select",{value:String(t.value),onChange:d=>a(d.target.value),children:(h=t.options)==null?void 0:h.map(d=>m.jsx("option",{value:d,children:d},d))});else{const d=n??hd(t),u=()=>{if(t.type==="str")return d;if(t.type==="vec"){const g=d.split(/[,\s]+/).filter(Boolean).map(Number);return g.some(isNaN)?null:g.map(y=>Fg(y,t.scale,t.offset))}const f=Number(d);return isNaN(f)?null:t.type==="int"?Math.round(f):Fg(f,t.scale,t.offset)};l=m.jsx("input",{className:"pinput"+(n!==null?" dirty":""),value:d,spellCheck:!1,onChange:f=>i(f.target.value),onKeyDown:f=>{if(f.key==="Enter"){const g=u();g===null?s("not a number"):a(g)}else f.key==="Escape"&&(i(null),s(null))},onBlur:()=>{if(n!==null){const f=u();f!==null&&a(f)}}})}return m.jsxs("div",{className:"prow"+(c?" modified":""),title:`${t.id}
${t.description}`,children:[m.jsxs("div",{className:"prow-top",children:[m.jsx("span",{className:"pkey",title:`${zg(t)}
${t.id}
${t.description}`,children:e&&B.naming==="id"?t.id:zg(t)}),c&&m.jsx("span",{className:"tag mod",title:`Modified; default ${hd(t,t.default)}`,children:"MOD"}),t.assumed&&m.jsx("span",{className:"tag warn",title:"ASSUMED placeholder value",children:"ASSUMED"}),t.restart_required&&m.jsx("span",{className:"tag",title:"Applies on mission restart",children:"RESTART"}),c&&m.jsx("button",{className:"reset",title:`Reset to default (${hd(t,t.default)})`,onClick:()=>a(t.default),children:"↺"})]}),m.jsxs("div",{className:"prow-ctl",children:[l,m.jsx("span",{className:"unit",children:t.display_unit!=="-"?t.display_unit:""})]}),m.jsxs("div",{className:"prow-foot",children:[m.jsx("span",{className:"pdesc",children:B.naming==="name"?t.id:t.description}),m.jsx("span",{className:"plim",children:o})]}),r&&m.jsx("div",{className:"perr",children:r})]})}function $E({c:t}){const e=wt(t.id)??[],n=!B.truthView&&t.truth_only,i=B.chartChannels.includes(t.id),r=()=>{const a=B.chartChannels;Kh(i?a.filter(o=>o!==t.id):[...a,t.id].slice(-8))},s=t.size===1?Da(t.id,e[0]):0;return m.jsxs("tr",{className:(n?"dimmed ":"")+Ru(s),title:`${t.id}
${t.description}${t.truth_only?`
(truth only)`:""}`,children:[m.jsxs("td",{className:"tm-name",title:`${Jh(t,t.id)}
${t.id}
${t.description}`,children:[Jh(t,t.id,!0),t.truth_only&&m.jsx("span",{className:"truth",children:"T"})]}),m.jsx("td",{className:"tm-val num",children:t.size===1?Og(t,e[0]):m.jsx("span",{className:"vec",children:e.map((a,o)=>{var c;return m.jsxs("span",{children:[m.jsx("i",{children:((c=t.labels)==null?void 0:c[o])??o}),Og(t,a)]},o)})})}),m.jsx("td",{className:"tm-unit",children:t.kind==="float"&&t.display_unit!=="-"?t.display_unit:""}),m.jsx("td",{children:t.size===1&&t.kind!=="enum"&&m.jsx("button",{className:"chart-btn"+(i?" on":""),title:"Plot in strip chart",onClick:r,children:"∿"})})]})}const fd=[1,2,5,10,15,30,60,120,300,600,900,1800,3600,7200,10800,21600,43200,86400,2*86400,5*86400,10*86400,30*86400];function Qh(t,e){const n=Math.round(t),i=n<0?"-":"",r=Math.abs(n),s=Math.floor(r/86400),a=Math.floor(r%86400/3600),o=Math.floor(r%3600/60),c=r%60,l=h=>String(h).padStart(2,"0");return e>=86400?`${i}${s}d`:e>=60?`${i}${s?s+"d ":""}${l(a)}:${l(o)}`:`${i}${l(a)}:${l(o)}:${l(c)}`}function YE(t,e,n=4){const i=e-t;if(!(i>0))return[t];const r=i/n,s=10**Math.floor(Math.log10(r)),a=r/s,o=(a<1.5?1:a<3?2:a<7?5:10)*s,c=[];for(let l=Math.ceil(t/o)*o;l<=e+o*1e-9;l+=o)c.push(Math.abs(l)<o*1e-9?0:l);return c}function pd(t,e,n){let i=0,r=e;for(;i<r;){const s=i+r>>1;t[s]<n?i=s+1:r=s}return i}function Hx(t,e,n,i){const c=Math.max(10,e-54-12),l=i.x1-i.x0||1,h=v=>54+(v-i.x0)/l*c;t.fillStyle="#07090b",t.fillRect(0,0,e,n),t.font="10px ui-monospace, Consolas, monospace";const d=new Map;for(const v of i.traces){const S=v.lane??v.unit;d.has(S)||d.set(S,[]),d.get(S).push(v)}const u=Math.max(1,d.size),f=(n-4-20)/u,g=(v,S,E,M)=>{if(v){t.fillStyle=S;for(const w of v){if(w.x1<i.x0||w.x0>i.x1)continue;const x=Math.max(54,h(w.x0)),T=Math.min(54+c,h(w.x1));t.fillRect(x,E,Math.max(1,T-x),M)}}};g(i.eclipse,"rgba(70,90,170,0.16)",4,n-4-20),g(i.pass,"rgba(123,216,143,0.13)",4,n-4-20);let y=fd[fd.length-1];for(const v of fd)if(l/v<=Math.max(3,c/110)){y=v;break}t.textAlign="center";for(let v=Math.ceil(i.x0/y)*y;v<=i.x1;v+=y){const S=Math.round(h(v))+.5;t.strokeStyle="#141c22",t.beginPath(),t.moveTo(S,4),t.lineTo(S,n-20),t.stroke(),t.fillStyle="#5c6c75",t.fillText((i.xFmt??Qh)(v,y),S,n-6)}i.xTitle&&(t.textAlign="left",t.fillStyle="#3b4a53",t.fillText(i.xTitle,4,n-6));const _=i.hoverPx!=null&&i.hoverPx>=54&&i.hoverPx<=54+c?i.x0+(i.hoverPx-54)/c*l:null;let p=0;for(const[v,S]of d){const E=4+p*f;p++;let M=1/0,w=-1/0;for(const L of S){const O=Math.max(0,pd(L.x,L.n,i.x0)-1);for(let U=O;U<L.n&&!(L.x[U]>i.x1);U++){const G=L.y[U];isFinite(G)&&(G<M&&(M=G),G>w&&(w=G))}if(i.showLimits)for(const[U]of L.limits??[])M=Math.min(M,U),w=Math.max(w,U)}isFinite(M)||(M=0,w=1),w-M<1e-9&&(w+=Math.max(.5,Math.abs(w)*.05),M-=Math.max(.5,Math.abs(M)*.05));const x=(w-M)*.08;M-=x,w+=x;const T=f-22,I=E+16,C=L=>I+(1-(L-M)/(w-M))*T;t.strokeStyle="#1c252b",t.beginPath(),t.moveTo(0,E+f-.5),t.lineTo(e,E+f-.5),t.stroke(),t.textAlign="right";const F=YE(M,w,Math.max(2,Math.floor(T/28))),V=F.length>1?F[1]-F[0]:1,z=Math.max(0,Math.min(6,-Math.floor(Math.log10(V)+1e-9)));t.strokeStyle="#0e1418";for(let L=(F[0]??M)-V;L<=w;L+=V/5){if(L<M)continue;const O=Math.round(C(L))+.5;t.beginPath(),t.moveTo(54,O),t.lineTo(54+c,O),t.stroke()}for(const L of F){const O=Math.round(C(L))+.5;t.strokeStyle="#131a1f",t.beginPath(),t.moveTo(54,O),t.lineTo(54+c,O),t.stroke(),t.fillStyle="#5c6c75",t.fillText(Math.abs(L)>=1e5||L!==0&&Math.abs(L)<1e-4?L.toExponential(1):L.toFixed(z),49,O+3)}t.save(),t.translate(10,I+T/2),t.rotate(-Math.PI/2),t.textAlign="center",t.fillStyle="#7f8f98",t.fillText(v&&v!=="-"?v:"",0,0),t.restore();const P=[];for(const L of S)for(const O of L.limits??[])P.some(U=>U[0]===O[0])||P.push(O);for(const[L,O,U]of P){if(L<M||L>w)continue;const G=Math.round(C(L))+.5;t.strokeStyle=U===2?"rgba(255,107,107,0.8)":"rgba(255,179,71,0.7)",t.setLineDash(U===2?[6,4]:[2,4]),t.beginPath(),t.moveTo(54,G),t.lineTo(54+c,G),t.stroke(),t.setLineDash([]),t.textAlign="left",t.fillStyle=t.strokeStyle,t.fillText(`${O} ${+L.toPrecision(3)}`,54+c-70,G-3)}t.save(),t.beginPath(),t.rect(54,I-2,c,T+4),t.clip();const W=L=>{t.beginPath();let O=!1;const U=Math.max(0,pd(L.x,L.n,i.x0)-1);let G=0;for(let Y=U;Y<L.n;Y++){const ie=L.y[Y],Te=h(L.x[Y]);if(!isFinite(ie)){O=!1;continue}const q=C(ie);if(O?(L.step&&t.lineTo(Te,G),t.lineTo(Te,q)):(t.moveTo(Te,q),O=!0),G=q,L.x[Y]>i.x1)break}};for(const L of S){t.strokeStyle=L.color,t.lineWidth=1.3,t.setLineDash(L.dashed?[5,3]:[]),W(L),t.stroke();const O=(L.limits??[]).filter(U=>U[2]===2).map(U=>U[0]).sort((U,G)=>U-G);if(O.length>=2)for(const[U,G]of[[I-2,C(O[O.length-1])],[C(O[0]),I+T+2]])G<=U||(t.save(),t.beginPath(),t.rect(54,U,c,G-U),t.clip(),t.strokeStyle="#ff4d4d",t.lineWidth=2.2,W(L),t.stroke(),t.restore());else O.length===1&&(t.save(),t.beginPath(),t.rect(54,C(O[0]),c,I+T+2-C(O[0])),t.clip(),t.strokeStyle="#ff4d4d",t.lineWidth=2.2,W(L),t.stroke(),t.restore())}t.setLineDash([]),t.restore();let K=58;t.textAlign="left";for(const L of S){let O=NaN;if(L.n)if(_!==null){const G=Math.min(L.n-1,pd(L.x,L.n,_)),Y=G>0&&Math.abs(L.x[G-1]-_)<Math.abs(L.x[G]-_)?G-1:G;O=L.y[Y]}else O=L.y[L.n-1];const U=`${L.label} ${it(O)}`;t.fillStyle=L.color,t.fillRect(K,E+6,10,L.dashed?1:2),t.fillStyle="#c9d4da",t.fillText(U,K+13,E+11),K+=t.measureText(U).width+26}}if(_!==null){const v=Math.round(h(_))+.5;t.strokeStyle="rgba(255,179,71,0.6)",t.beginPath(),t.moveTo(v,4),t.lineTo(v,n-20),t.stroke(),t.fillStyle="#0b0f12";const S=(i.xFmt??Qh)(_,1),E=t.measureText(S).width+8;t.fillRect(v-E/2,n-20+2,E,14),t.fillStyle="#ffb347",t.textAlign="center",t.fillText(S,v,n-6)}return{L:54,R:12,PW:c,x0:i.x0,x1:i.x1}}function Hg(t,e,n){const i=[];let r=null;for(let s=0;s<e;s++){const a=n(s);a&&r===null&&(r=t[s]),!a&&r!==null&&(i.push({x0:r,x1:t[s]}),r=null)}return r!==null&&e&&i.push({x0:r,x1:t[e-1]}),i}const Sn=["#5ad1e6","#ffb347","#7bd88f","#d98cff","#ff8a80","#e6e65a","#8fa6ff","#f2a2c0","#9de0c8","#c9a37a"];function qE(t,e,n="text/csv"){const i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e],{type:n})),i.download=t,document.body.appendChild(i),i.click(),setTimeout(()=>{URL.revokeObjectURL(i.href),i.remove()},1e3)}const KE=[["2m",120],["10m",600],["1h",3600],["6h",21600],["1d",86400],["all",1/0]];function md(t){const e=t.match(/^(.*)\[(\d+)\]$/);return e?{base:e[1],k:+e[2]}:{base:t,k:0}}function Gg(t){const e=B.history,n=e.len,i=new Float64Array(n),r=new Int32Array(n);let s=0;return Ix((o,c)=>{i[s]=c,r[s]=o,s++},t),{x:i,n:s,col:(o,c,l)=>{const h=new Float32Array(s),d=e.v[o];for(let u=0;u<s;u++)h[u]=d[r[u]]*c+l;return h},idx:r}}function ZE(){Ot();const[t,e]=Se.useState(3600),[n,i]=Se.useState(!0),[r,s]=Se.useState(!1),a=Se.useRef(null),o=Se.useRef(null),c=Se.useRef({win:t,limits:n,utc:r});c.current={win:t,limits:n,utc:r};const l=[...B.channels.values()].filter(u=>u.size===1&&u.kind!=="enum"&&u.group!=="internal"),h=new Map;for(const u of l){const f=u.id.split(".")[0];h.has(f)||h.set(f,[]),h.get(f).push(u)}Se.useEffect(()=>{let u=0,f=0;const g=y=>{if(u=requestAnimationFrame(g),y-f<120)return;f=y;const _=a.current;if(!_)return;const p=window.devicePixelRatio||1,v=_.clientWidth,S=_.clientHeight;if(!v||!S)return;(_.width!==v*p||_.height!==S*p)&&(_.width=v*p,_.height=S*p);const E=_.getContext("2d");E.setTransform(p,0,0,p,0,0);const M=B.history,{win:w,limits:x,utc:T}=c.current;if(!M.len){E.fillStyle="#07090b",E.fillRect(0,0,v,S);return}const I=M.met[(M.head-1+M.met.length)%M.met.length];let C=I-w;if(!isFinite(C)){let O=I;Ix((U,G)=>{G<O&&(O=G)}),C=O}const F=Gg(C),V=[];B.chartChannels.forEach((O,U)=>{const{base:G,k:Y}=md(O),ie=B.channels.get(G);ie&&V.push({label:Bg(O),color:Sn[U%Sn.length],unit:ie.kind==="bool"?"on/off":ie.display_unit,x:F.x,y:F.col(ie.offset+Y,ie.scale,ie.disp_offset),n:F.n,limits:NE(G),step:ie.kind==="bool"})});const z=B.channels.get("env.eclipse"),P=B.channels.get("gs.in_view"),W=z?F.col(z.offset,1,0):null,K=P?F.col(P.offset,1,0):null,L=B.state?B.state.t-B.state.met:0;Hx(E,v,S,{x0:C,x1:I,traces:V,showLimits:x,hoverPx:o.current,eclipse:W?Hg(F.x,F.n,O=>W[O]>.5):[],pass:K?Hg(F.x,F.n,O=>K[O]>.5):[],xFmt:T?(O,U)=>En(L+O,!1).slice(0,U>=60?5:8):Qh,xTitle:T?"UTC":"MET"})};return u=requestAnimationFrame(g),()=>cancelAnimationFrame(u)},[]);const d=()=>{const u=B.history;if(!u.len)return;const f=B.chartChannels.filter(v=>B.channels.has(md(v).base)),g=u.met[(u.head-1+u.met.length)%u.met.length],y=Gg(isFinite(t)?g-t:-1/0),_=f.map(v=>{const{base:S,k:E}=md(v),M=B.channels.get(S);return{head:`${v} [${M.display_unit}]`,y:y.col(M.offset+E,M.scale,M.disp_offset)}}),p=[["met_s","utc",..._.map(v=>v.head)].join(",")];for(let v=0;v<y.n;v++)p.push([y.x[v].toFixed(1),En(u.t[y.idx[v]]),..._.map(S=>String(+S.y[v].toPrecision(7)))].join(","));qE(`stripchart_${Math.round(g)}s.csv`,p.join(`
`)+`
`)};return m.jsxs("div",{className:"chart",children:[m.jsxs("div",{className:"chart-ctl",children:[KE.map(([u,f])=>m.jsx("button",{className:"chip"+(t===f?" on":""),onClick:()=>e(f),children:u},u)),m.jsx("span",{className:"sep"}),B.chartChannels.map((u,f)=>m.jsxs("span",{className:"chip on",style:{borderColor:Sn[f%Sn.length]},title:u,children:[Bg(u),m.jsx("i",{onClick:()=>Kh(B.chartChannels.filter(g=>g!==u)),children:" ×"})]},u)),m.jsxs("select",{value:"",onChange:u=>u.target.value&&Kh([...B.chartChannels,u.target.value].slice(-10)),children:[m.jsx("option",{value:"",children:"+ channel…"}),[...h.entries()].map(([u,f])=>m.jsx("optgroup",{label:u,children:f.filter(g=>!B.chartChannels.includes(g.id)).map(g=>m.jsx("option",{value:g.id,children:B.naming==="name"?`${kx(g)} (${g.id})`:g.id},g.id))},u))]}),m.jsx("span",{className:"spacer"}),m.jsx("button",{className:"chip"+(n?" on":""),title:"Include operating limits in the y range",onClick:()=>i(!n),children:"LIMITS"}),m.jsx("button",{className:"chip"+(r?" on":""),title:"Time axis in UTC instead of MET",onClick:()=>s(!r),children:"UTC"}),m.jsx("button",{className:"chip",title:"Download the charted channels (window) as CSV",onClick:d,children:"CSV ⤓"}),m.jsxs("span",{className:"chart-key",children:[m.jsx("i",{className:"k-ecl"}),"eclipse ",m.jsx("i",{className:"k-pass"}),"in view"]})]}),m.jsx("canvas",{ref:a,className:"chart-canvas",onMouseMove:u=>{const f=u.currentTarget.getBoundingClientRect();o.current=u.clientX-f.left},onMouseLeave:()=>o.current=null})]})}const JE={pending_uplink:"st-standby",uplinked:"st-active",executed:"pos",failed:"neg",cancelled:"zero"};function QE(t,e){if(t=t.trim(),!t)return null;const n=t.startsWith("+");n&&(t=t.slice(1));let i=0;const r=t.match(/^(\d+)\s*d\s*(.*)$/);r&&(i=+r[1],t=r[2]);const s=t?t.split(":").map(Number):[0];if(s.some(isNaN))return NaN;let a=0;for(const o of s)a=a*60+o;return s.length===1&&!r&&(a=s[0]),a+=i*86400,n?e+a:a}function ew(){var o,c;Ot();const[t,e]=Se.useState(null);Se.useEffect(()=>{let l=!0;const h=()=>{var u;B.opsAvailable&&((u=B.slow)!=null&&u.ops)||Dn("GET","/api/ops").then(f=>l&&Ig(f,!0)).catch(()=>l&&Ig(null,!1))};h();const d=setInterval(h,2e3);return()=>{l=!1,clearInterval(d)}},[]);const n=B.ops;if(B.opsAvailable===!1||!n&&B.opsAvailable!==null)return m.jsxs("div",{className:"empty",style:{padding:16},children:["Mission sequencer not available on this server (GET /api/ops). It comes with the ops module (branch ",m.jsx("span",{className:"mono",children:"phase3-ops"}),"); this panel activates automatically once that is merged.",m.jsx(Vg,{})]});if(!n)return m.jsx("div",{className:"empty",children:"Loading sequencer…"});const i=((o=B.state)==null?void 0:o.met)??0,r=((c=n.modes.find(l=>l.id===n.mode))==null?void 0:c.name)??n.mode,s=async l=>{try{await Dn("DELETE",`/api/ops/command/${encodeURIComponent(String(l))}`),e(null)}catch(h){e(String(h.message))}},a=[...n.schedule].reverse();return m.jsxs("div",{className:"ops",children:[m.jsxs("div",{className:"ops-col ops-left",children:[m.jsxs("div",{className:"ops-mode",children:[m.jsx("span",{className:"dim",children:"MODE"})," ",m.jsx("b",{children:r.toUpperCase()}),typeof n.mode_time=="number"&&m.jsxs("span",{className:"dim mono",children:[" for ",Yr(n.mode_time)]})]}),m.jsx("div",{className:"ops-modes",children:n.modes.map(l=>m.jsx("span",{className:"chip"+(l.id===n.mode?" on":""),title:l.id,children:l.name},l.id))}),m.jsxs("div",{className:"dim mono rsmall",style:{marginTop:4},children:["last contact ",n.ground.last_contact_met==null?"never":`${Ta(n.ground.last_contact_met)} (${Yr(n.ground.age_s??0)} ago)`]}),m.jsx(tw,{commands:n.commands,modes:n.modes,met:i,onErr:e}),t&&m.jsx("div",{className:"perr",children:t})]}),m.jsxs("div",{className:"ops-col ops-mid",children:[m.jsxs("div",{className:"pgroup-name",children:["SCHEDULE (",n.schedule.length,")"]}),m.jsxs("table",{className:"grid ops-sched",children:[m.jsx("thead",{children:m.jsxs("tr",{children:[m.jsx("th",{children:"ID"}),m.jsx("th",{children:"COMMAND"}),m.jsx("th",{children:"ARGS"}),m.jsx("th",{children:"EXEC MET"}),m.jsx("th",{children:"VIA"}),m.jsx("th",{children:"STATE"}),m.jsx("th",{})]})}),m.jsxs("tbody",{children:[a.map(l=>m.jsxs("tr",{title:l.error??"",children:[m.jsx("td",{className:"num dim",children:String(l.id)}),m.jsx("td",{children:l.command}),m.jsx("td",{className:"mono rsmall",children:Object.entries(l.args??{}).map(([h,d])=>`${h}=${JSON.stringify(d)}`).join(" ")}),m.jsx("td",{className:"num",children:l.exec_met==null?"now":Ta(l.exec_met)}),m.jsx("td",{className:"dim",children:l.via}),m.jsx("td",{children:m.jsx("span",{className:"ov-st "+(JE[l.state]??""),children:l.state.replace("_"," ")})}),m.jsx("td",{children:(l.state==="pending_uplink"||l.state==="uplinked")&&m.jsx("button",{className:"chip",onClick:()=>s(l.id),children:"cancel"})})]},String(l.id))),!a.length&&m.jsx("tr",{children:m.jsx("td",{colSpan:7,className:"dim",children:"No commands."})})]})]})]}),m.jsxs("div",{className:"ops-col ops-right",children:[m.jsxs("div",{className:"pgroup-name",children:["DOWNLINK QUEUE (",n.queue.length,")"]}),n.queue.map(l=>{const h=l.size_kb>0?Math.min(1,l.sent_kb/l.size_kb):0;return m.jsxs("div",{className:"ops-q",children:[m.jsxs("div",{className:"ops-q-top",children:[m.jsx("span",{children:l.name}),m.jsx("span",{className:"dim",children:l.kind}),m.jsxs("span",{className:"num",children:[it(l.sent_kb)," / ",it(l.size_kb)," kB"]})]}),m.jsx("div",{className:"rprog-bar",children:m.jsx("span",{style:{width:`${h*100}%`}})})]},String(l.id))}),!n.queue.length&&m.jsx("div",{className:"dim rsmall",children:"Queue empty."}),m.jsx(Vg,{})]})]})}function Vg(){var i;const t=B.slow,e=((i=B.state)==null?void 0:i.t)??0,n=B.state?B.state.t-B.state.met:0;return t?m.jsxs(m.Fragment,{children:[m.jsx("div",{className:"pgroup-name",style:{marginTop:8},children:"NEXT PASSES (uplink possible while the link is up)"}),m.jsx("table",{className:"grid",children:m.jsx("tbody",{children:t.passes.slice(0,5).map(r=>{const s=e>=r.aos&&e<=r.los;return m.jsxs("tr",{className:s?"live":"",children:[m.jsx("td",{className:"num",children:En(r.aos,!1)}),m.jsxs("td",{className:"num dim",children:["MET ",Ta(r.aos-n)]}),m.jsx("td",{className:"num",children:s?"IN VIEW":`in ${Yr(r.aos-e)}`}),m.jsx("td",{className:"num",children:Yr(r.duration)}),m.jsxs("td",{className:"num",children:[(r.max_el*nt).toFixed(0),"°"]})]},r.aos)})})})]}):null}function tw({commands:t,modes:e,met:n,onErr:i}){var E;const[r,s]=Se.useState(((E=t[0])==null?void 0:E.id)??""),[a,o]=Se.useState({}),[c,l]=Se.useState("now"),[h,d]=Se.useState(""),[u,f]=Se.useState("uplink"),[g,y]=Se.useState(null),_=t.find(M=>M.id===r),p=M=>{var w;return a[M.name]??(M.default!==void 0&&M.default!==null?String(M.default):((w=M.options)==null?void 0:w[0])??"")},v=(M,w)=>{if(M.type==="int")return Math.round(Number(w));if(M.type==="float")return Number(w);if(M.type==="any")try{return JSON.parse(w)}catch{return w}return w},S=async()=>{if(!_)return;let M=null;if(c==="at"){const x=QE(h,n);if(x===null||isNaN(x)){i("mission time: seconds, hh:mm:ss, Nd hh:mm:ss, or +seconds from now");return}M=x}const w={};for(const x of _.args)w[x.name]=v(x,p(x));try{const x=await Dn("POST","/api/ops/command",{command:r,args:w,exec_met:M,via:u});i(null),y(`queued #${x.id}`)}catch(x){i(String(x.message)),y(null)}};return m.jsxs("div",{className:"ops-comp",children:[m.jsx("div",{className:"pgroup-name",children:"COMMAND"}),m.jsx("select",{className:"vt-select",value:r,onChange:M=>{s(M.target.value),o({})},children:t.map(M=>m.jsx("option",{value:M.id,children:M.name},M.id))}),_==null?void 0:_.args.map(M=>m.jsxs("div",{className:"ops-arg",children:[m.jsx("span",{className:"mono",children:M.name}),M.options||M.name==="mode"&&r==="set_mode"?m.jsx("select",{className:"vt-select",value:p(M),onChange:w=>o({...a,[M.name]:w.target.value}),children:(M.options??e.map(w=>w.id)).map(w=>m.jsx("option",{value:w,children:w},w))}):m.jsx("input",{className:"pinput",value:p(M),onChange:w=>o({...a,[M.name]:w.target.value})}),m.jsx("span",{className:"dim mono rsmall",children:M.unit&&M.unit!=="-"?M.unit:M.type})]},M.name)),m.jsxs("div",{className:"ops-arg",children:[m.jsxs("span",{className:"seg",children:[m.jsx("button",{className:c==="now"?"on":"",onClick:()=>l("now"),children:"NOW"}),m.jsx("button",{className:c==="at"?"on":"",onClick:()=>l("at"),children:"AT MET"})]}),c==="at"&&m.jsx("input",{className:"pinput",placeholder:"e.g. 1d 02:30:00 or +600",value:h,onChange:M=>d(M.target.value)})]}),m.jsxs("div",{className:"ops-arg",children:[m.jsxs("span",{className:"seg",children:[m.jsx("button",{className:u==="uplink"?"on":"",title:"Wait for the next pass with uplink",onClick:()=>f("uplink"),children:"UPLINK"}),m.jsx("button",{className:u==="direct"?"on":"",title:"Operator god mode: deliver immediately",onClick:()=>f("direct"),children:"DIRECT"})]}),m.jsx("button",{className:"btn accent",onClick:S,children:"SEND"}),g&&m.jsx("span",{className:"mono rsmall pos",children:g})]})]})}const nw=new Set(["mission","ops","comms","alarm","eps","thermal","adcs","pass","warn","module","info"]),iw={mission:"◆",ops:"▶",comms:"⇅",alarm:"⚠",eps:"⚡",thermal:"♨",adcs:"↻",pass:"⌖",warn:"!",module:"·",info:"·"},Wg=[["all",()=>!0],["warnings",t=>t.level==="warn"||t.level==="error"||t.kind==="alarm"],["modes",t=>t.kind==="ops"&&/Mode|Deploy/i.test(t.msg)||t.kind==="adcs"],["data",t=>t.kind==="comms"||t.kind==="ops"&&/Image|Log/.test(t.msg)],["power",t=>t.kind==="eps"||t.kind==="alarm"&&t.msg.startsWith("eps")||t.kind==="thermal"&&/heater/i.test(t.msg)],["thermal",t=>t.kind==="thermal"||t.kind==="alarm"&&t.msg.startsWith("thermal")],["commands",t=>t.kind==="ops"&&/Command/.test(t.msg)],["passes",t=>t.kind==="pass"]];function rw(){Ot();const[t,e]=Se.useState("all"),n=Wg.find(r=>r[0]===t)[1],i=B.events.filter(r=>nw.has(r.kind)&&n(r)).slice(-500).reverse();return m.jsxs("div",{className:"events",children:[m.jsxs("div",{className:"ev-filter",children:[Wg.map(([r])=>m.jsx("button",{className:"chip"+(r===t?" on":""),onClick:()=>e(r),children:r},r)),m.jsx("span",{className:"dim rsmall",style:{marginLeft:8},children:"major events only; the EVENT LOG tab has everything"})]}),m.jsxs("div",{className:"ev-list mlog",children:[i.map(r=>m.jsxs("div",{className:"mlog-row "+r.level+" mk-"+r.kind,title:`${En(r.t)} · ${r.kind} · ${r.source}`,children:[m.jsx("span",{className:"mlog-ic",children:iw[r.kind]??"·"}),m.jsx("span",{className:"num dim",children:Ta(r.met)}),m.jsx("span",{className:"mlog-msg",children:r.msg})]},r.seq)),!i.length&&m.jsx("div",{className:"empty",children:"No events yet."})]})]})}function sw(){const[t,e]=Se.useState("passes");return Ot(),m.jsxs("div",{className:"bottom-inner",children:[m.jsxs("div",{className:"tabs",children:[["passes","log","events","chart","ops"].map(n=>m.jsx("button",{className:"tab"+(t===n?" on":""),onClick:()=>e(n),children:n==="passes"?`PASSES ${B.slow?`(${B.slow.passes.length})`:""}`:n==="log"?"LOG":n==="events"?`EVENT LOG (${B.events.length})`:n==="chart"?"STRIP CHART":"OPS"},n)),m.jsx("div",{className:"spacer"}),m.jsx("button",{className:"chip tall-btn",title:"Enlarge / shrink the bottom bar (or drag its top edge)",onClick:()=>jn({bottomH:B.settings.bottomH>300?230:Math.round(window.innerHeight*.46/B.settings.uiScale)}),children:B.settings.bottomH>300?"▼":"▲"}),m.jsx("button",{className:"chip tall-btn",title:"Hide the bottom bar (Settings to show it again)",onClick:()=>jn({showBottom:!1}),children:"✕"})]}),m.jsxs("div",{className:"tab-body",children:[t==="passes"&&m.jsx(aw,{}),t==="events"&&m.jsx(lw,{}),t==="chart"&&m.jsx(ZE,{}),t==="ops"&&m.jsx(ew,{}),t==="log"&&m.jsx(rw,{})]})]})}function aw(){var n;const t=B.slow,e=((n=B.state)==null?void 0:n.t)??0;return t?m.jsxs("table",{className:"grid",children:[m.jsx("thead",{children:m.jsxs("tr",{children:[m.jsx("th",{children:"#"}),m.jsx("th",{children:"AOS (UTC)"}),m.jsx("th",{children:"IN"}),m.jsx("th",{children:"LOS (UTC)"}),m.jsx("th",{children:"DUR"}),m.jsx("th",{children:"MAX EL"}),m.jsx("th",{children:"TCA"}),m.jsx("th",{children:"AZ AOS → LOS"}),m.jsx("th",{children:"STATUS"})]})}),m.jsx("tbody",{children:t.passes.map((i,r)=>{const s=e>=i.aos&&e<=i.los;return m.jsxs("tr",{className:s?"live":"",children:[m.jsx("td",{className:"num dim",children:r+1}),m.jsx("td",{className:"num",children:En(i.aos)}),m.jsx("td",{className:"num",children:s?"IN VIEW":Yr(i.aos-e)}),m.jsx("td",{className:"num",children:En(i.los,!1)}),m.jsx("td",{className:"num",children:Yr(i.duration)}),m.jsxs("td",{className:"num",children:[m.jsx("span",{className:"elbar",children:m.jsx("span",{style:{width:`${i.max_el*nt/.9}%`}})}),(i.max_el*nt).toFixed(0),"°"]}),m.jsx("td",{className:"num",children:En(i.tca,!1)}),m.jsxs("td",{className:"num",children:[(i.aos_az*nt).toFixed(0).padStart(3,"0"),"° → ",(i.los_az*nt).toFixed(0).padStart(3,"0"),"°"]}),m.jsx("td",{className:"dim",children:i.in_progress?"in progress":i.complete?"":"truncated at horizon"})]},i.aos)})}),m.jsxs("caption",{className:"dim",children:["Gliwice, min elev ",((t.gs.min_elev??0)*nt).toFixed(1),"° · prediction to ",En(t.ephemeris.end)," · step ",t.ephemeris.step," s"]})]}):m.jsx("div",{className:"empty",children:"Waiting for prediction…"})}const ow=["all","alarm","mission","control","param","eclipse","pass","eps","thermal","comms","adcs","ops","warn"];function lw(){const[t,e]=Se.useState("all"),n=B.events.filter(i=>t==="all"||i.kind===t).slice(-400).reverse();return m.jsxs("div",{className:"events",children:[m.jsx("div",{className:"ev-filter",children:ow.map(i=>m.jsx("button",{className:"chip"+(i===t?" on":""),onClick:()=>e(i),children:i},i))}),m.jsxs("div",{className:"ev-list",children:[n.map(i=>m.jsxs("div",{className:"ev "+i.level,children:[m.jsx("span",{className:"num dim",children:Ta(i.met)}),m.jsx("span",{className:"num dim",children:En(i.t)}),m.jsx("span",{className:"kind k-"+i.kind,children:i.kind}),m.jsx("span",{className:"src",children:i.source}),m.jsx("span",{className:"msg",children:i.msg})]},i.seq)),n.length===0&&m.jsx("div",{className:"empty",children:"No events."})]})]})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Gp="187",ma={ROTATE:0,DOLLY:1,PAN:2},oa={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},cw=0,jg=1,uw=2,vc=1,dw=2,so=3,Es=0,Tn=1,Qi=2,ga=0,_o=1,ef=2,Xg=3,$g=4,hw=5,Ys=100,fw=101,pw=102,mw=103,gw=104,_w=200,vw=201,xw=202,yw=203,Gx=204,Vx=205,Sw=206,Mw=207,Ew=208,ww=209,Tw=210,bw=211,Aw=212,Rw=213,Cw=214,tf=0,nf=1,rf=2,Oo=3,sf=4,af=5,of=6,lf=7,Vp=0,Pw=1,Nw=2,cr=0,Wx=1,jx=2,Xx=3,Wp=4,$x=5,Yx=6,qx=7,Kx=300,ba=301,ko=302,gd=303,_d=304,cf=1e3,rr=1001,uf=1002,nn=1003,Lw=1004,yl=1005,In=1006,vd=1007,Ur=1008,Gn=1009,Zx=1010,Jx=1011,Bo=1012,jp=1013,Bi=1014,Ii=1015,zi=1016,Xp=1017,$p=1018,Aa=1020,Qx=35902,ey=35899,ty=1021,ny=1022,Ui=1023,qr=1026,Fr=1027,iy=1028,Yp=1029,ws=1030,qp=1031,Kp=1033,xc=33776,yc=33777,Sc=33778,Mc=33779,df=35840,hf=35841,ff=35842,pf=35843,mf=36196,gf=37492,_f=37496,vf=37488,xf=37489,Kc=37490,yf=37491,Sf=37808,Mf=37809,Ef=37810,wf=37811,Tf=37812,bf=37813,Af=37814,Rf=37815,Cf=37816,Pf=37817,Nf=37818,Lf=37819,Df=37820,If=37821,Uf=36492,Ff=36494,Of=36495,kf=36283,Bf=36284,Zc=36285,zf=36286,Dw=3200,Jc=0,Iw=1,Lr="",Zt="srgb",Qc="srgb-linear",eu="linear",at="srgb",xd=7680,Uw=519,Fw=512,Ow=513,kw=514,ry=515,Bw=516,zw=517,sy=518,ay=519,oy=35044,Yg="300 es",vi=2e3,zo=2001;function Hw(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function tu(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function Gw(){const t=tu("canvas");return t.style.display="block",t}const qg={};function nu(...t){const e="THREE."+t.shift();console.log(e,...t)}function ly(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Oe(...t){t=ly(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Je(...t){t=ly(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function Ec(...t){const e=t.join(" ");e in qg||(qg[e]=!0,Oe(...t))}function Vw(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const Ww={[tf]:tf,[rf]:of,[sf]:sf,[Oo]:af,[nf]:nf,[of]:rf,[lf]:lf,[af]:Oo};class Qr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const hn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],vo=Math.PI/180,Hf=180/Math.PI;function As(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(hn[t&255]+hn[t>>8&255]+hn[t>>16&255]+hn[t>>24&255]+"-"+hn[e&255]+hn[e>>8&255]+"-"+hn[e>>16&15|64]+hn[e>>24&255]+"-"+hn[n&63|128]+hn[n>>8&255]+"-"+hn[n>>16&255]+hn[n>>24&255]+hn[i&255]+hn[i>>8&255]+hn[i>>16&255]+hn[i>>24&255]).toLowerCase()}function je(t,e,n){return Math.max(e,Math.min(n,t))}function jw(t,e){return(t%e+e)%e}function yd(t,e,n){return(1-n)*t+n*e}function Xw(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Cu(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function cy(t,e){if(e.constructor===Float32Array)return t;const n=Cu(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function uy(t,e){if(e.constructor===Float32Array)return t;const n=Cu(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const $w={DEG2RAD:vo},lm=class lm{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=je(this.x,e.x,n.x),this.y=je(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=je(this.x,e,n),this.y=je(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};lm.prototype.isVector2=!0;let Le=lm;class Hi{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let c=i[r+0],l=i[r+1],h=i[r+2],d=i[r+3],u=s[a+0],f=s[a+1],g=s[a+2],y=s[a+3];if(d!==y||c!==u||l!==f||h!==g){let _=c*u+l*f+h*g+d*y;_<0&&(u=-u,f=-f,g=-g,y=-y,_=-_);let p=1-o;if(_<.9995){const v=Math.acos(_),S=Math.sin(v);p=Math.sin(p*v)/S,o=Math.sin(o*v)/S,c=c*p+u*o,l=l*p+f*o,h=h*p+g*o,d=d*p+y*o}else{c=c*p+u*o,l=l*p+f*o,h=h*p+g*o,d=d*p+y*o;const v=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=v,l*=v,h*=v,d*=v}}e[n]=c,e[n+1]=l,e[n+2]=h,e[n+3]=d}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],c=i[r+1],l=i[r+2],h=i[r+3],d=s[a],u=s[a+1],f=s[a+2],g=s[a+3];return e[n]=o*g+h*d+c*f-l*u,e[n+1]=c*g+h*u+l*d-o*f,e[n+2]=l*g+h*f+o*u-c*d,e[n+3]=h*g-o*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(r/2),d=o(s/2),u=c(i/2),f=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"YXZ":this._x=u*h*d+l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"ZXY":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d-u*f*g;break;case"ZYX":this._x=u*h*d-l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d+u*f*g;break;case"YZX":this._x=u*h*d+l*f*g,this._y=l*f*d+u*h*g,this._z=l*h*g-u*f*d,this._w=l*h*d-u*f*g;break;case"XZY":this._x=u*h*d-l*f*g,this._y=l*f*d-u*h*g,this._z=l*h*g+u*f*d,this._w=l*h*d+u*f*g;break;default:Oe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],c=n[9],l=n[2],h=n[6],d=n[10],u=i+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(s-l)*f,this._z=(a-r)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(s-l)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-r)/f,this._x=(s+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,c=n._y,l=n._z,h=n._w;return this._x=i*h+a*o+r*l-s*c,this._y=r*h+a*c+s*o-i*l,this._z=s*h+a*l+i*c-r*o,this._w=a*h-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let c=1-n;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,n=Math.sin(n*l)/h,this._x=this._x*c+i*n,this._y=this._y*c+r*n,this._z=this._z*c+s*n,this._w=this._w*c+a*n,this._onChangeCallback()}else this._x=this._x*c+i*n,this._y=this._y*c+r*n,this._z=this._z*c+s*n,this._w=this._w*c+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const cm=class cm{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Kg.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Kg.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),h=2*(o*n-s*r),d=2*(s*i-a*n);return this.x=n+c*l+a*d-o*h,this.y=i+c*h+o*l-s*d,this.z=r+c*d+s*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=je(this.x,e.x,n.x),this.y=je(this.y,e.y,n.y),this.z=je(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=je(this.x,e,n),this.y=je(this.y,e,n),this.z=je(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,c=n.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Sd.copy(this).projectOnVector(e),this.sub(Sd)}reflect(e){return this.sub(Sd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};cm.prototype.isVector3=!0;let N=cm;const Sd=new N,Kg=new Hi,um=class um{constructor(e,n,i,r,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,c,l)}set(e,n,i,r,s,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=r,h[2]=o,h[3]=n,h[4]=s,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],g=i[8],y=r[0],_=r[3],p=r[6],v=r[1],S=r[4],E=r[7],M=r[2],w=r[5],x=r[8];return s[0]=a*y+o*v+c*M,s[3]=a*_+o*S+c*w,s[6]=a*p+o*E+c*x,s[1]=l*y+h*v+d*M,s[4]=l*_+h*S+d*w,s[7]=l*p+h*E+d*x,s[2]=u*y+f*v+g*M,s[5]=u*_+f*S+g*w,s[8]=u*p+f*E+g*x,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return n*a*h-n*o*l-i*s*h+i*o*c+r*s*l-r*a*c}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*s,f=l*s-a*c,g=n*d+i*u+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const y=1/g;return e[0]=d*y,e[1]=(r*l-h*i)*y,e[2]=(o*i-r*a)*y,e[3]=u*y,e[4]=(h*n-r*c)*y,e[5]=(r*s-o*n)*y,e[6]=f*y,e[7]=(i*c-l*n)*y,e[8]=(a*n-i*s)*y,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+n,0,0,1),this}scale(e,n){return Ec("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Md.makeScale(e,n)),this}rotate(e){return Ec("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Md.makeRotation(-e)),this}translate(e,n){return Ec("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Md.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};um.prototype.isMatrix3=!0;let ze=um;const Md=new ze,Zg=new ze().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Jg=new ze().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Yw(){const t={enabled:!0,workingColorSpace:Qc,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===at&&(r.r=ur(r.r),r.g=ur(r.g),r.b=ur(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===at&&(r.r=_a(r.r),r.g=_a(r.g),r.b=_a(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Lr?eu:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[Qc]:{primaries:e,whitePoint:i,transfer:eu,toXYZ:Zg,fromXYZ:Jg,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Zt},outputColorSpaceConfig:{drawingBufferColorSpace:Zt}},[Zt]:{primaries:e,whitePoint:i,transfer:at,toXYZ:Zg,fromXYZ:Jg,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Zt}}}),t}const Ke=Yw();function ur(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function _a(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Cs;class qw{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Cs===void 0&&(Cs=tu("canvas")),Cs.width=e.width,Cs.height=e.height;const r=Cs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Cs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=tu("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ur(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(ur(n[i]/255)*255):n[i]=ur(n[i]);return{data:n,width:e.width,height:e.height}}else return Oe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Kw=0;class Zp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Kw++}),this.uuid=As(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ed(r[a].image)):s.push(Ed(r[a]))}else s=Ed(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function Ed(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?qw.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Oe("Texture: Unable to serialize Texture."),{})}let Zw=0;const wd=new N;class an extends Qr{constructor(e=an.DEFAULT_IMAGE,n=an.DEFAULT_MAPPING,i=rr,r=rr,s=In,a=Ur,o=Ui,c=Gn,l=an.DEFAULT_ANISOTROPY,h=Lr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Zw++}),this.uuid=As(),this.name="",this.source=new Zp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Le(0,0),this.repeat=new Le(1,1),this.center=new Le(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ze,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(wd).x}get height(){return this.source.getSize(wd).y}get depth(){return this.source.getSize(wd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Oe(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Oe(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Kx)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cf:e.x=e.x-Math.floor(e.x);break;case rr:e.x=e.x<0?0:1;break;case uf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cf:e.y=e.y-Math.floor(e.y);break;case rr:e.y=e.y<0?0:1;break;case uf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Kx;an.DEFAULT_ANISOTROPY=1;const dm=class dm{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],g=c[9],y=c[2],_=c[6],p=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-y)<.01&&Math.abs(g-_)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+y)<.1&&Math.abs(g+_)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const S=(l+1)/2,E=(f+1)/2,M=(p+1)/2,w=(h+u)/4,x=(d+y)/4,T=(g+_)/4;return S>E&&S>M?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=w/i,s=x/i):E>M?E<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),i=w/r,s=T/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=x/s,r=T/s),this.set(i,r,s,n),this}let v=Math.sqrt((_-g)*(_-g)+(d-y)*(d-y)+(u-h)*(u-h));return Math.abs(v)<.001&&(v=1),this.x=(_-g)/v,this.y=(d-y)/v,this.z=(u-h)/v,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=je(this.x,e.x,n.x),this.y=je(this.y,e.y,n.y),this.z=je(this.z,e.z,n.z),this.w=je(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=je(this.x,e,n),this.y=je(this.y,e,n),this.z=je(this.z,e,n),this.w=je(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};dm.prototype.isVector4=!0;let Tt=dm;class Jw extends Qr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Tt(0,0,e,n),this.scissorTest=!1,this.viewport=new Tt(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new an({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:In,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new Zp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ki extends Jw{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class dy extends an{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Qw extends an{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=nn,this.minFilter=nn,this.wrapR=rr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const du=class du{constructor(e,n,i,r,s,a,o,c,l,h,d,u,f,g,y,_){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,c,l,h,d,u,f,g,y,_)}set(e,n,i,r,s,a,o,c,l,h,d,u,f,g,y,_){const p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=g,p[11]=y,p[15]=_,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new du().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Ps.setFromMatrixColumn(e,0).length(),s=1/Ps.setFromMatrixColumn(e,1).length(),a=1/Ps.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),h=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const u=a*h,f=a*d,g=o*h,y=o*d;n[0]=c*h,n[4]=-c*d,n[8]=l,n[1]=f+g*l,n[5]=u-y*l,n[9]=-o*c,n[2]=y-u*l,n[6]=g+f*l,n[10]=a*c}else if(e.order==="YXZ"){const u=c*h,f=c*d,g=l*h,y=l*d;n[0]=u+y*o,n[4]=g*o-f,n[8]=a*l,n[1]=a*d,n[5]=a*h,n[9]=-o,n[2]=f*o-g,n[6]=y+u*o,n[10]=a*c}else if(e.order==="ZXY"){const u=c*h,f=c*d,g=l*h,y=l*d;n[0]=u-y*o,n[4]=-a*d,n[8]=g+f*o,n[1]=f+g*o,n[5]=a*h,n[9]=y-u*o,n[2]=-a*l,n[6]=o,n[10]=a*c}else if(e.order==="ZYX"){const u=a*h,f=a*d,g=o*h,y=o*d;n[0]=c*h,n[4]=g*l-f,n[8]=u*l+y,n[1]=c*d,n[5]=y*l+u,n[9]=f*l-g,n[2]=-l,n[6]=o*c,n[10]=a*c}else if(e.order==="YZX"){const u=a*c,f=a*l,g=o*c,y=o*l;n[0]=c*h,n[4]=y-u*d,n[8]=g*d+f,n[1]=d,n[5]=a*h,n[9]=-o*h,n[2]=-l*h,n[6]=f*d+g,n[10]=u-y*d}else if(e.order==="XZY"){const u=a*c,f=a*l,g=o*c,y=o*l;n[0]=c*h,n[4]=-d,n[8]=l*h,n[1]=u*d+y,n[5]=a*h,n[9]=f*d-g,n[2]=g*d-f,n[6]=o*h,n[10]=y*d+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(e1,e,t1)}lookAt(e,n,i){const r=this.elements;return kn.subVectors(e,n),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Er.crossVectors(i,kn),Er.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Er.crossVectors(i,kn)),Er.normalize(),Sl.crossVectors(kn,Er),r[0]=Er.x,r[4]=Sl.x,r[8]=kn.x,r[1]=Er.y,r[5]=Sl.y,r[9]=kn.y,r[2]=Er.z,r[6]=Sl.z,r[10]=kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],g=i[2],y=i[6],_=i[10],p=i[14],v=i[3],S=i[7],E=i[11],M=i[15],w=r[0],x=r[4],T=r[8],I=r[12],C=r[1],F=r[5],V=r[9],z=r[13],P=r[2],W=r[6],K=r[10],L=r[14],O=r[3],U=r[7],G=r[11],Y=r[15];return s[0]=a*w+o*C+c*P+l*O,s[4]=a*x+o*F+c*W+l*U,s[8]=a*T+o*V+c*K+l*G,s[12]=a*I+o*z+c*L+l*Y,s[1]=h*w+d*C+u*P+f*O,s[5]=h*x+d*F+u*W+f*U,s[9]=h*T+d*V+u*K+f*G,s[13]=h*I+d*z+u*L+f*Y,s[2]=g*w+y*C+_*P+p*O,s[6]=g*x+y*F+_*W+p*U,s[10]=g*T+y*V+_*K+p*G,s[14]=g*I+y*z+_*L+p*Y,s[3]=v*w+S*C+E*P+M*O,s[7]=v*x+S*F+E*W+M*U,s[11]=v*T+S*V+E*K+M*G,s[15]=v*I+S*z+E*L+M*Y,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],g=e[3],y=e[7],_=e[11],p=e[15],v=c*f-l*u,S=o*f-l*d,E=o*u-c*d,M=a*f-l*h,w=a*u-c*h,x=a*d-o*h;return n*(y*v-_*S+p*E)-i*(g*v-_*M+p*w)+r*(g*S-y*M+p*x)-s*(g*E-y*w+_*x)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return n*(a*h-o*l)-i*(s*h-o*c)+r*(s*l-a*c)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],g=e[12],y=e[13],_=e[14],p=e[15],v=n*o-i*a,S=n*c-r*a,E=n*l-s*a,M=i*c-r*o,w=i*l-s*o,x=r*l-s*c,T=h*y-d*g,I=h*_-u*g,C=h*p-f*g,F=d*_-u*y,V=d*p-f*y,z=u*p-f*_,P=v*z-S*V+E*F+M*C-w*I+x*T;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const W=1/P;return e[0]=(o*z-c*V+l*F)*W,e[1]=(r*V-i*z-s*F)*W,e[2]=(y*x-_*w+p*M)*W,e[3]=(u*w-d*x-f*M)*W,e[4]=(c*C-a*z-l*I)*W,e[5]=(n*z-r*C+s*I)*W,e[6]=(_*E-g*x-p*S)*W,e[7]=(h*x-u*E+f*S)*W,e[8]=(a*V-o*C+l*T)*W,e[9]=(i*C-n*V-s*T)*W,e[10]=(g*w-y*E+p*v)*W,e[11]=(d*E-h*w-f*v)*W,e[12]=(o*I-a*F-c*T)*W,e[13]=(n*F-i*I+r*T)*W,e[14]=(y*S-g*M-_*v)*W,e[15]=(h*M-d*S+u*v)*W,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,h=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,h*o+i,h*c-r*a,0,l*c-r*o,h*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,c=n._w,l=s+s,h=a+a,d=o+o,u=s*l,f=s*h,g=s*d,y=a*h,_=a*d,p=o*d,v=c*l,S=c*h,E=c*d,M=i.x,w=i.y,x=i.z;return r[0]=(1-(y+p))*M,r[1]=(f+E)*M,r[2]=(g-S)*M,r[3]=0,r[4]=(f-E)*w,r[5]=(1-(u+p))*w,r[6]=(_+v)*w,r[7]=0,r[8]=(g+S)*x,r[9]=(_-v)*x,r[10]=(1-(u+y))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=Ps.set(r[0],r[1],r[2]).length();const o=Ps.set(r[4],r[5],r[6]).length(),c=Ps.set(r[8],r[9],r[10]).length();s<0&&(a=-a),di.copy(this);const l=1/a,h=1/o,d=1/c;return di.elements[0]*=l,di.elements[1]*=l,di.elements[2]*=l,di.elements[4]*=h,di.elements[5]*=h,di.elements[6]*=h,di.elements[8]*=d,di.elements[9]*=d,di.elements[10]*=d,n.setFromRotationMatrix(di),i.x=a,i.y=o,i.z=c,this}makePerspective(e,n,i,r,s,a,o=vi,c=!1){const l=this.elements,h=2*s/(n-e),d=2*s/(i-r),u=(n+e)/(n-e),f=(i+r)/(i-r);let g,y;if(c)g=s/(a-s),y=a*s/(a-s);else if(o===vi)g=-(a+s)/(a-s),y=-2*a*s/(a-s);else if(o===zo)g=-a/(a-s),y=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=vi,c=!1){const l=this.elements,h=2/(n-e),d=2/(i-r),u=-(n+e)/(n-e),f=-(i+r)/(i-r);let g,y;if(c)g=1/(a-s),y=a/(a-s);else if(o===vi)g=-2/(a-s),y=-(a+s)/(a-s);else if(o===zo)g=-1/(a-s),y=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=y,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};du.prototype.isMatrix4=!0;let dt=du;const Ps=new N,di=new dt,e1=new N(0,0,0),t1=new N(1,1,1),Er=new N,Sl=new N,kn=new N,Qg=new dt,e0=new Hi;class mr{constructor(e=0,n=0,i=0,r=mr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],h=r[9],d=r[2],u=r[6],f=r[10];switch(n){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Oe("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return Qg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Qg,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return e0.setFromEuler(this),this.setFromQuaternion(e0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}mr.DEFAULT_ORDER="XYZ";class Jp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let n1=0;const t0=new N,Ns=new Hi,Wi=new dt,Ml=new N,Wa=new N,i1=new N,r1=new Hi,n0=new N(1,0,0),i0=new N(0,1,0),r0=new N(0,0,1),s0={type:"added"},s1={type:"removed"},Ls={type:"childadded",child:null},Td={type:"childremoved",child:null};class Lt extends Qr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:n1++}),this.uuid=As(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();const e=new N,n=new mr,i=new Hi,r=new N(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new dt},normalMatrix:{value:new ze}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ns.setFromAxisAngle(e,n),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,n){return Ns.setFromAxisAngle(e,n),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(n0,e)}rotateY(e){return this.rotateOnAxis(i0,e)}rotateZ(e){return this.rotateOnAxis(r0,e)}translateOnAxis(e,n){return t0.copy(e).applyQuaternion(this.quaternion),this.position.add(t0.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(n0,e)}translateY(e){return this.translateOnAxis(i0,e)}translateZ(e){return this.translateOnAxis(r0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?Ml.copy(e):Ml.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wi.lookAt(Wa,Ml,this.up):Wi.lookAt(Ml,Wa,this.up),this.quaternion.setFromRotationMatrix(Wi),r&&(Wi.extractRotation(r.matrixWorld),Ns.setFromRotationMatrix(Wi),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(s0),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(s1),Td.child=e,this.dispatchEvent(Td),Td.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(s0),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,e,i1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,r1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];s(e.shapes,d)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(n){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Lt.DEFAULT_UP=new N(0,1,0);Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class rn extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const a1={type:"move"};class bd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new rn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new rn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new rn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const y of e.hand.values()){const _=n.getJointPose(y,i),p=this._getHandJoint(l,y);_!==null&&(p.matrix.fromArray(_.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=_.radius),p.visible=_!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(a1)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new rn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const hy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},wr={h:0,s:0,l:0},El={h:0,s:0,l:0};function Ad(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Fe{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Zt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=Ke.workingColorSpace){return this.r=e,this.g=n,this.b=i,Ke.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=Ke.workingColorSpace){if(e=jw(e,1),n=je(n,0,1),i=je(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Ad(a,s,e+1/3),this.g=Ad(a,s,e),this.b=Ad(a,s,e-1/3)}return Ke.colorSpaceToWorking(this,r),this}setStyle(e,n=Zt){function i(s){s!==void 0&&parseFloat(s)<1&&Oe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Oe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);Oe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Zt){const i=hy[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Oe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}copyLinearToSRGB(e){return this.r=_a(e.r),this.g=_a(e.g),this.b=_a(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Zt){return Ke.workingToColorSpace(fn.copy(this),e),Math.round(je(fn.r*255,0,255))*65536+Math.round(je(fn.g*255,0,255))*256+Math.round(je(fn.b*255,0,255))}getHexString(e=Zt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Ke.workingColorSpace){Ke.workingToColorSpace(fn.copy(this),n);const i=fn.r,r=fn.g,s=fn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case i:c=(r-s)/d+(r<s?6:0);break;case r:c=(s-i)/d+2;break;case s:c=(i-r)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,n=Ke.workingColorSpace){return Ke.workingToColorSpace(fn.copy(this),n),e.r=fn.r,e.g=fn.g,e.b=fn.b,e}getStyle(e=Zt){Ke.workingToColorSpace(fn.copy(this),e);const n=fn.r,i=fn.g,r=fn.b;return e!==Zt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(wr),this.setHSL(wr.h+e,wr.s+n,wr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(wr),e.getHSL(El);const i=yd(wr.h,El.h,n),r=yd(wr.s,El.s,n),s=yd(wr.l,El.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const fn=new Fe;Fe.NAMES=hy;class Qp extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mr,this.environmentIntensity=1,this.environmentRotation=new mr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const hi=new N,ji=new N,Rd=new N,Xi=new N,Ds=new N,Is=new N,a0=new N,Cd=new N,Pd=new N,Nd=new N,Ld=new Tt,Dd=new Tt,Id=new Tt;class Vn{constructor(e=new N,n=new N,i=new N){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),hi.subVectors(e,n),r.cross(hi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){hi.subVectors(r,n),ji.subVectors(i,n),Rd.subVectors(e,n);const a=hi.dot(hi),o=hi.dot(ji),c=hi.dot(Rd),l=ji.dot(ji),h=ji.dot(Rd),d=a*l-o*o;if(d===0)return s.set(0,0,0),null;const u=1/d,f=(l*c-o*h)*u,g=(a*h-o*c)*u;return s.set(1-f-g,g,f)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Xi)===null?!1:Xi.x>=0&&Xi.y>=0&&Xi.x+Xi.y<=1}static getInterpolation(e,n,i,r,s,a,o,c){return this.getBarycoord(e,n,i,r,Xi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Xi.x),c.addScaledVector(a,Xi.y),c.addScaledVector(o,Xi.z),c)}static getInterpolatedAttribute(e,n,i,r,s,a){return Ld.setScalar(0),Dd.setScalar(0),Id.setScalar(0),Ld.fromBufferAttribute(e,n),Dd.fromBufferAttribute(e,i),Id.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Ld,s.x),a.addScaledVector(Dd,s.y),a.addScaledVector(Id,s.z),a}static isFrontFacing(e,n,i,r){return hi.subVectors(i,n),ji.subVectors(e,n),hi.cross(ji).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return hi.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),hi.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Vn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Vn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Vn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Vn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Vn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;Ds.subVectors(r,i),Is.subVectors(s,i),Cd.subVectors(e,i);const c=Ds.dot(Cd),l=Is.dot(Cd);if(c<=0&&l<=0)return n.copy(i);Pd.subVectors(e,r);const h=Ds.dot(Pd),d=Is.dot(Pd);if(h>=0&&d<=h)return n.copy(r);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),n.copy(i).addScaledVector(Ds,a);Nd.subVectors(e,s);const f=Ds.dot(Nd),g=Is.dot(Nd);if(g>=0&&f<=g)return n.copy(s);const y=f*l-c*g;if(y<=0&&l>=0&&g<=0)return o=l/(l-g),n.copy(i).addScaledVector(Is,o);const _=h*g-f*d;if(_<=0&&d-h>=0&&f-g>=0)return a0.subVectors(s,r),o=(d-h)/(d-h+(f-g)),n.copy(r).addScaledVector(a0,o);const p=1/(_+y+u);return a=y*p,o=u*p,n.copy(i).addScaledVector(Ds,a).addScaledVector(Is,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Yo{constructor(e=new N(1/0,1/0,1/0),n=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(fi.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(fi.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=fi.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fi):fi.fromBufferAttribute(s,a),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),wl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),wl.copy(i.boundingBox)),wl.applyMatrix4(e.matrixWorld),this.union(wl)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ja),Tl.subVectors(this.max,ja),Us.subVectors(e.a,ja),Fs.subVectors(e.b,ja),Os.subVectors(e.c,ja),Tr.subVectors(Fs,Us),br.subVectors(Os,Fs),is.subVectors(Us,Os);let n=[0,-Tr.z,Tr.y,0,-br.z,br.y,0,-is.z,is.y,Tr.z,0,-Tr.x,br.z,0,-br.x,is.z,0,-is.x,-Tr.y,Tr.x,0,-br.y,br.x,0,-is.y,is.x,0];return!Ud(n,Us,Fs,Os,Tl)||(n=[1,0,0,0,1,0,0,0,1],!Ud(n,Us,Fs,Os,Tl))?!1:(bl.crossVectors(Tr,br),n=[bl.x,bl.y,bl.z],Ud(n,Us,Fs,Os,Tl))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:($i[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),$i[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),$i[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),$i[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),$i[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),$i[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),$i[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),$i[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints($i),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const $i=[new N,new N,new N,new N,new N,new N,new N,new N],fi=new N,wl=new Yo,Us=new N,Fs=new N,Os=new N,Tr=new N,br=new N,is=new N,ja=new N,Tl=new N,bl=new N,rs=new N;function Ud(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){rs.fromArray(t,s);const o=r.x*Math.abs(rs.x)+r.y*Math.abs(rs.y)+r.z*Math.abs(rs.z),c=e.dot(rs),l=n.dot(rs),h=i.dot(rs);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const It=new N,Al=new Le;let o1=0;class bn extends Qr{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:o1++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=oy,this.updateRanges=[],this.gpuType=Ii,this.version=0,this._normalizationScale=e!==void 0?Cu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)Al.fromBufferAttribute(this,n),Al.applyMatrix3(e),this.setXY(n,Al.x,Al.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)It.fromBufferAttribute(this,n),It.applyMatrix3(e),this.setXYZ(n,It.x,It.y,It.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)It.fromBufferAttribute(this,n),It.applyMatrix4(e),this.setXYZ(n,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)It.fromBufferAttribute(this,n),It.applyNormalMatrix(e),this.setXYZ(n,It.x,It.y,It.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)It.fromBufferAttribute(this,n),It.transformDirection(e),this.setXYZ(n,It.x,It.y,It.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):cy(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):uy(e,this.array)}}class fy extends bn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class py extends bn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class lt extends bn{constructor(e,n,i){super(new Float32Array(e),n,i)}}const l1=new Yo,Xa=new N,Fd=new N;class qo{constructor(e=new N,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):l1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Xa.subVectors(e,this.center);const n=Xa.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Xa,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Fd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Xa.copy(e.center).add(Fd)),this.expandByPoint(Xa.copy(e.center).sub(Fd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let c1=0;const ti=new dt,Od=new Lt,ks=new N,Bn=new Yo,$a=new Yo,qt=new N;class ht extends Qr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:c1++}),this.uuid=As(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hw(e)?py:fy)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new ze().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ti.makeRotationFromQuaternion(e),this.applyMatrix4(ti),this}rotateX(e){return ti.makeRotationX(e),this.applyMatrix4(ti),this}rotateY(e){return ti.makeRotationY(e),this.applyMatrix4(ti),this}rotateZ(e){return ti.makeRotationZ(e),this.applyMatrix4(ti),this}translate(e,n,i){return ti.makeTranslation(e,n,i),this.applyMatrix4(ti),this}scale(e,n,i){return ti.makeScale(e,n,i),this.applyMatrix4(ti),this}lookAt(e){return Od.lookAt(e),Od.updateMatrix(),this.applyMatrix4(Od.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new lt(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Oe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];Bn.setFromBufferAttribute(s),this.morphTargetsRelative?(qt.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(qt),qt.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(qt)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];$a.setFromBufferAttribute(o),this.morphTargetsRelative?(qt.addVectors(Bn.min,$a.min),Bn.expandByPoint(qt),qt.addVectors(Bn.max,$a.max),Bn.expandByPoint(qt)):(Bn.expandByPoint($a.min),Bn.expandByPoint($a.max))}Bn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)qt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(qt));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)qt.fromBufferAttribute(o,l),c&&(ks.fromBufferAttribute(e,l),qt.add(ks)),r=Math.max(r,i.distanceToSquared(qt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new bn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new N,c[I]=new N;const h=new N,d=new N,u=new N,f=new Le,g=new Le,y=new Le,_=new N,p=new N;function v(I,C,F){l[I]=l[C]=l[F]=1,h.fromBufferAttribute(i,I),d.fromBufferAttribute(i,C),u.fromBufferAttribute(i,F),f.fromBufferAttribute(s,I),g.fromBufferAttribute(s,C),y.fromBufferAttribute(s,F),d.sub(h),u.sub(h),g.sub(f),y.sub(f);const V=1/(g.x*y.y-y.x*g.y);isFinite(V)&&(_.copy(d).multiplyScalar(y.y).addScaledVector(u,-g.y).multiplyScalar(V),p.copy(u).multiplyScalar(g.x).addScaledVector(d,-y.x).multiplyScalar(V),o[I].add(_),o[C].add(_),o[F].add(_),c[I].add(p),c[C].add(p),c[F].add(p))}let S=this.groups;S.length===0&&(S=[{start:0,count:e.count}]);for(let I=0,C=S.length;I<C;++I){const F=S[I],V=F.start,z=F.count;for(let P=V,W=V+z;P<W;P+=3)v(e.getX(P+0),e.getX(P+1),e.getX(P+2))}const E=new N,M=new N,w=new N,x=new N;function T(I){w.fromBufferAttribute(r,I),x.copy(w);const C=o[I];E.copy(C),E.sub(w.multiplyScalar(w.dot(C))).normalize(),M.crossVectors(x,C);const V=M.dot(c[I])<0?-1:1;a.setXYZW(I,E.x,E.y,E.z,V)}for(let I=0,C=i.count;I<C;++I)l[I]&&T(I);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new bn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const r=new N,s=new N,a=new N,o=new N,c=new N,l=new N,h=new N,d=new N;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),y=e.getX(u+1),_=e.getX(u+2);r.fromBufferAttribute(n,g),s.fromBufferAttribute(n,y),a.fromBufferAttribute(n,_),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,y),l.fromBufferAttribute(i,_),o.add(h),c.add(h),l.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(y,c.x,c.y,c.z),i.setXYZ(_,l.x,l.y,l.z)}else for(let u=0,f=n.count;u<f;u+=3)r.fromBufferAttribute(n,u+0),s.fromBufferAttribute(n,u+1),a.fromBufferAttribute(n,u+2),h.subVectors(a,s),d.subVectors(r,s),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)qt.fromBufferAttribute(e,n),qt.normalize(),e.setXYZ(n,qt.x,qt.y,qt.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h);let f=0,g=0;for(let y=0,_=c.length;y<_;y++){o.isInterleavedBufferAttribute?f=c[y]*o.data.stride+o.offset:f=c[y]*h;for(let p=0;p<h;p++)u[g++]=l[f++]}return new bn(u,h,d)}if(this.index===null)return Oe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new ht,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,i);n.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=e(u,i);c.push(f)}n.morphAttributes[o]=c}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(r[c]=h,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const h=r[l];this.setAttribute(l,h.clone(n))}const s=e.morphAttributes;for(const l in s){const h=[],d=s[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(n));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class u1{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=oy,this.updateRanges=[],this.version=0,this.uuid=As()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=o0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[n]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=o0(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function o0(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=As()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}const _n=new N;class iu{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Cu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)_n.fromBufferAttribute(this,n),_n.applyMatrix4(e),this.setXYZ(n,_n.x,_n.y,_n.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)_n.fromBufferAttribute(this,n),_n.applyNormalMatrix(e),this.setXYZ(n,_n.x,_n.y,_n.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)_n.fromBufferAttribute(this,n),_n.transformDirection(e),this.setXYZ(n,_n.x,_n.y,_n.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){nu("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new bn(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new iu(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){nu("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):cy(e,this.data.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):uy(e,this.data.array)}}const kd=new N,d1=new N,h1=new ze;class Ji{constructor(e=new N(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=kd.subVectors(i,n).cross(d1.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(kd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||h1.getNormalMatrix(e),r=this.coplanarPoint(kd).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let f1=0;class Ei extends Qr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:f1++}),this.uuid=As(),this.name="",this.type="Material",this.blending=_o,this.side=Es,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Gx,this.blendDst=Vx,this.blendEquation=Ys,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Fe(0,0,0),this.blendAlpha=0,this.depthFunc=Oo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uw,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xd,this.stencilZFail=xd,this.stencilZPass=xd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Oe(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Oe(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Fe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ji().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Le().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Le().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class Ho extends Ei{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Bs;const Ya=new N,zs=new N,Hs=new N,Gs=new Le,qa=new Le,my=new dt,Rl=new N,Ka=new N,Cl=new N,l0=new Le,Bd=new Le,c0=new Le;class ru extends Lt{constructor(e=new Ho){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new ht;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new u1(n,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new iu(i,3,0,!1)),Bs.setAttribute("uv",new iu(i,2,3,!1))}this.geometry=Bs,this.material=e,this.center=new Le(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,n){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zs.setFromMatrixScale(this.matrixWorld),my.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zs.multiplyScalar(-Hs.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;Pl(Rl.set(-.5,-.5,0),Hs,a,zs,r,s),Pl(Ka.set(.5,-.5,0),Hs,a,zs,r,s),Pl(Cl.set(.5,.5,0),Hs,a,zs,r,s),l0.set(0,0),Bd.set(1,0),c0.set(1,1);let o=e.ray.intersectTriangle(Rl,Ka,Cl,!1,Ya);if(o===null&&(Pl(Ka.set(-.5,.5,0),Hs,a,zs,r,s),Bd.set(0,1),o=e.ray.intersectTriangle(Rl,Cl,Ka,!1,Ya),o===null))return;const c=e.ray.origin.distanceTo(Ya);c<e.near||c>e.far||n.push({distance:c,point:Ya.clone(),uv:Vn.getInterpolation(Ya,Rl,Ka,Cl,l0,Bd,c0,new Le),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const n=super.toJSON(e);return n.object.center=this.center.toArray(),n}}function Pl(t,e,n,i,r,s){Gs.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(qa.x=s*Gs.x-r*Gs.y,qa.y=r*Gs.x+s*Gs.y):qa.copy(Gs),t.copy(e),t.x+=qa.x,t.y+=qa.y,t.applyMatrix4(my)}const Yi=new N,zd=new N,Nl=new N,Ll=new N;class Ko{constructor(e=new N,n=new N(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Yi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Yi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Yi.copy(this.origin).addScaledVector(this.direction,n),Yi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){zd.copy(e).add(n).multiplyScalar(.5),Nl.copy(n).sub(e).normalize(),Ll.copy(this.origin).sub(zd);const s=e.distanceTo(n)*.5,a=-this.direction.dot(Nl),o=Ll.dot(this.direction),c=-Ll.dot(Nl),l=Ll.lengthSq(),h=Math.abs(1-a*a);let d,u,f,g;if(h>0)if(d=a*c-o,u=a*o-c,g=s*h,d>=0)if(u>=-g)if(u<=g){const y=1/h;d*=y,u*=y,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-g?(d=Math.max(0,-(-a*s+o)),u=d>0?-s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l):u<=g?(d=0,u=Math.min(Math.max(-s,-c),s),f=u*(u+2*c)+l):(d=Math.max(0,-(a*s+o)),u=d>0?s:Math.min(Math.max(-s,-c),s),f=-d*d+u*(u+2*c)+l);else u=a>0?-s:s,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(zd).addScaledVector(Nl,u),f}intersectSphere(e,n){if(e.radius<0)return null;Yi.subVectors(e.center,this.origin);const i=Yi.dot(this.direction),r=Yi.dot(Yi)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),h>=0?(s=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(s=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Yi)!==null}intersectTriangle(e,n,i,r,s){const a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=n.x-a.x,y=n.y-a.y,_=n.z-a.z,p=i.x-a.x,v=i.y-a.y,S=i.z-a.z,E=Math.abs(c),M=Math.abs(l),w=Math.abs(h);let x,T,I,C,F,V,z,P,W,K,L,O;if(E>=M&&E>=w?(I=c,V=d,W=g,O=p,c>=0?(x=l,T=h,C=u,F=f,z=y,P=_,K=v,L=S):(x=h,T=l,C=f,F=u,z=_,P=y,K=S,L=v)):M>=w?(I=l,V=u,W=y,O=v,l>=0?(x=h,T=c,C=f,F=d,z=_,P=g,K=S,L=p):(x=c,T=h,C=d,F=f,z=g,P=_,K=p,L=S)):(I=h,V=f,W=_,O=S,h>=0?(x=c,T=l,C=d,F=u,z=g,P=y,K=p,L=v):(x=l,T=c,C=u,F=d,z=y,P=g,K=v,L=p)),I===0)return null;const U=x/I,G=T/I,Y=1/I,ie=C-U*V,Te=F-G*V,q=z-U*W,le=P-G*W,ge=K-U*O,Ee=L-G*O,ve=ge*le-Ee*q,ke=ie*Ee-Te*ge,yt=q*Te-le*ie;if(r){if(ve<0||ke<0||yt<0)return null}else if((ve<0||ke<0||yt<0)&&(ve>0||ke>0||yt>0))return null;const Ie=ve+ke+yt;if(Ie===0)return null;const rt=Y*(ve*V+ke*W+yt*O);return(Ie>0?rt<0:rt>0)?null:this.at(rt/Ie,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Pu extends Ei{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Fe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.combine=Vp,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const u0=new dt,ss=new Ko,Dl=new qo,d0=new N,Il=new N,Ul=new N,Fl=new N,Hd=new N,Ol=new N,h0=new N,kl=new N;class Ft extends Lt{constructor(e=new ht,n=new Pu){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Ol.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const h=o[c],d=s[c];h!==0&&(Hd.fromBufferAttribute(d,e),a?Ol.addScaledVector(Hd,h):Ol.addScaledVector(Hd.sub(n),h))}n.add(Ol)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Dl.copy(i.boundingSphere),Dl.applyMatrix4(s),ss.copy(e.ray).recast(e.near),!(Dl.containsPoint(ss.origin)===!1&&(ss.intersectSphere(Dl,d0)===null||ss.origin.distanceToSquared(d0)>(e.far-e.near)**2))&&(u0.copy(s).invert(),ss.copy(e.ray).applyMatrix4(u0),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,ss)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,h=s.attributes.uv1,d=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){const _=u[g],p=a[_.materialIndex],v=Math.max(_.start,f.start),S=Math.min(o.count,Math.min(_.start+_.count,f.start+f.count));for(let E=v,M=S;E<M;E+=3){const w=o.getX(E),x=o.getX(E+1),T=o.getX(E+2);r=Bl(this,p,e,i,l,h,d,w,x,T),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=_.materialIndex,n.push(r))}}else{const g=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let _=g,p=y;_<p;_+=3){const v=o.getX(_),S=o.getX(_+1),E=o.getX(_+2);r=Bl(this,a,e,i,l,h,d,v,S,E),r&&(r.faceIndex=Math.floor(_/3),n.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,y=u.length;g<y;g++){const _=u[g],p=a[_.materialIndex],v=Math.max(_.start,f.start),S=Math.min(c.count,Math.min(_.start+_.count,f.start+f.count));for(let E=v,M=S;E<M;E+=3){const w=E,x=E+1,T=E+2;r=Bl(this,p,e,i,l,h,d,w,x,T),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=_.materialIndex,n.push(r))}}else{const g=Math.max(0,f.start),y=Math.min(c.count,f.start+f.count);for(let _=g,p=y;_<p;_+=3){const v=_,S=_+1,E=_+2;r=Bl(this,a,e,i,l,h,d,v,S,E),r&&(r.faceIndex=Math.floor(_/3),n.push(r))}}}}function p1(t,e,n,i,r,s,a,o){let c;if(e.side===Tn?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===Es,o),c===null)return null;kl.copy(o),kl.applyMatrix4(t.matrixWorld);const l=n.ray.origin.distanceTo(kl);return l<n.near||l>n.far?null:{distance:l,point:kl.clone(),object:t}}function Bl(t,e,n,i,r,s,a,o,c,l){t.getVertexPosition(o,Il),t.getVertexPosition(c,Ul),t.getVertexPosition(l,Fl);const h=p1(t,e,n,i,Il,Ul,Fl,h0);if(h){const d=new N;Vn.getBarycoord(h0,Il,Ul,Fl,d),r&&(h.uv=Vn.getInterpolatedAttribute(r,o,c,l,d,new Le)),s&&(h.uv1=Vn.getInterpolatedAttribute(s,o,c,l,d,new Le)),a&&(h.normal=Vn.getInterpolatedAttribute(a,o,c,l,d,new N),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new N,materialIndex:0};Vn.getNormal(Il,Ul,Fl,u.normal),h.face=u,h.barycoord=d}return h}class m1 extends an{constructor(e=null,n=1,i=1,r,s,a,o,c,l=nn,h=nn,d,u){super(null,a,o,c,l,h,r,s,d,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const as=new qo,g1=new Le(.5,.5),zl=new N;class Go{constructor(e=new Ji,n=new Ji,i=new Ji,r=new Ji,s=new Ji,a=new Ji){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=vi,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],h=s[4],d=s[5],u=s[6],f=s[7],g=s[8],y=s[9],_=s[10],p=s[11],v=s[12],S=s[13],E=s[14],M=s[15];if(r[0].setComponents(l-a,f-h,p-g,M-v).normalize(),r[1].setComponents(l+a,f+h,p+g,M+v).normalize(),r[2].setComponents(l+o,f+d,p+y,M+S).normalize(),r[3].setComponents(l-o,f-d,p-y,M-S).normalize(),i)r[4].setComponents(c,u,_,E).normalize(),r[5].setComponents(l-c,f-u,p-_,M-E).normalize();else if(r[4].setComponents(l-c,f-u,p-_,M-E).normalize(),n===vi)r[5].setComponents(l+c,f+u,p+_,M+E).normalize();else if(n===zo)r[5].setComponents(c,u,_,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),as.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(e){as.center.set(0,0,0);const n=g1.distanceTo(e.center);return as.radius=.7071067811865476+n,as.applyMatrix4(e.matrixWorld),this.intersectsSphere(as)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(zl.x=r.normal.x>0?e.max.x:e.min.x,zl.y=r.normal.y>0?e.max.y:e.min.y,zl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(zl)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const f0=new dt;class em{constructor(){this.coordinateSystem=vi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];f0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Go),i[r].setFromProjectionMatrix(f0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Go),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new em().copy(this)}}class $n extends Ei{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Fe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const su=new N,au=new N,p0=new dt,Za=new Ko,Hl=new qo,Gd=new N,m0=new N;class gr extends Lt{constructor(e=new ht,n=new $n){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)su.fromBufferAttribute(n,r-1),au.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=su.distanceTo(au);e.setAttribute("lineDistance",new lt(i,1))}else Oe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hl.copy(i.boundingSphere),Hl.applyMatrix4(r),Hl.radius+=s,e.ray.intersectsSphere(Hl)===!1)return;p0.copy(r).invert(),Za.copy(e.ray).applyMatrix4(p0);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,h=i.index,u=i.attributes.position;if(h!==null){const f=Math.max(0,a.start),g=Math.min(h.count,a.start+a.count);for(let y=f,_=g-1;y<_;y+=l){const p=h.getX(y),v=h.getX(y+1),S=Gl(this,e,Za,c,p,v,y);S&&n.push(S)}if(this.isLineLoop){const y=h.getX(g-1),_=h.getX(f),p=Gl(this,e,Za,c,y,_,g-1);p&&n.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let y=f,_=g-1;y<_;y+=l){const p=Gl(this,e,Za,c,y,y+1,y);p&&n.push(p)}if(this.isLineLoop){const y=Gl(this,e,Za,c,g-1,f,g-1);y&&n.push(y)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Gl(t,e,n,i,r,s,a){const o=t.geometry.attributes.position;if(su.fromBufferAttribute(o,r),au.fromBufferAttribute(o,s),n.distanceSqToSegment(su,au,Gd,m0)>i)return;Gd.applyMatrix4(t.matrixWorld);const l=e.ray.origin.distanceTo(Gd);if(!(l<e.near||l>e.far))return{distance:l,point:m0.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}const g0=new N,_0=new N;class ou extends gr{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)g0.fromBufferAttribute(n,r),_0.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+g0.distanceTo(_0);e.setAttribute("lineDistance",new lt(i,1))}else Oe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class sr extends Ei{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Fe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const v0=new dt,Gf=new Ko,Vl=new qo,Wl=new N;class _s extends Lt{constructor(e=new ht,n=new sr){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Vl.copy(i.boundingSphere),Vl.applyMatrix4(r),Vl.radius+=s,e.ray.intersectsSphere(Vl)===!1)return;v0.copy(r).invert(),Gf.copy(e.ray).applyMatrix4(v0);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,d=i.attributes.position;if(l!==null){const u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=u,y=f;g<y;g++){const _=l.getX(g);Wl.fromBufferAttribute(d,_),x0(Wl,_,c,r,e,n,this)}}else{const u=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let g=u,y=f;g<y;g++)Wl.fromBufferAttribute(d,g),x0(Wl,g,c,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function x0(t,e,n,i,r,s,a){const o=Gf.distanceSqToPoint(t);if(o<n){const c=new N;Gf.closestPointToPoint(t,c),c.applyMatrix4(i);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class gy extends an{constructor(e=[],n=ba,i,r,s,a,o,c,l,h){super(e,n,i,r,s,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Zo extends an{constructor(e,n,i,r,s,a,o,c,l){super(e,n,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ra extends an{constructor(e,n,i=Bi,r,s,a,o=nn,c=nn,l,h=qr,d=1){if(h!==qr&&h!==Fr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:n,depth:d};super(u,r,s,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Zp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class _y extends Ra{constructor(e,n=Bi,i=ba,r,s,a=nn,o=nn,c,l=qr){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,n,i,r,s,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class vy extends an{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ht extends ht{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],h=[],d=[];let u=0,f=0;g("z","y","x",-1,-1,i,n,e,a,s,0),g("z","y","x",1,-1,i,n,-e,a,s,1),g("x","z","y",1,1,e,i,n,r,a,2),g("x","z","y",1,-1,e,i,-n,r,a,3),g("x","y","z",1,-1,e,n,i,r,s,4),g("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new lt(l,3)),this.setAttribute("normal",new lt(h,3)),this.setAttribute("uv",new lt(d,2));function g(y,_,p,v,S,E,M,w,x,T,I){const C=E/x,F=M/T,V=E/2,z=M/2,P=w/2,W=x+1,K=T+1;let L=0,O=0;const U=new N;for(let G=0;G<K;G++){const Y=G*F-z;for(let ie=0;ie<W;ie++){const Te=ie*C-V;U[y]=Te*v,U[_]=Y*S,U[p]=P,l.push(U.x,U.y,U.z),U[y]=0,U[_]=0,U[p]=w>0?1:-1,h.push(U.x,U.y,U.z),d.push(ie/x),d.push(1-G/T),L+=1}}for(let G=0;G<T;G++)for(let Y=0;Y<x;Y++){const ie=u+Y+W*G,Te=u+Y+W*(G+1),q=u+(Y+1)+W*(G+1),le=u+(Y+1)+W*G;c.push(ie,Te,le),c.push(Te,q,le),O+=6}o.addGroup(f,O,I),f+=O,u+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ht(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class tm extends ht{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],a=[],o=[],c=[],l=new N,h=new Le;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let d=0,u=3;d<=n;d++,u+=3){const f=i+d/n*r;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[u]/e+1)/2,h.y=(a[u+1]/e+1)/2,c.push(h.x,h.y)}for(let d=1;d<=n;d++)s.push(d,d+1,0);this.setIndex(s),this.setAttribute("position",new lt(a,3)),this.setAttribute("normal",new lt(o,3)),this.setAttribute("uv",new lt(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new tm(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class ps extends ht{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const h=[],d=[],u=[],f=[];let g=0;const y=[],_=i/2;let p=0;v(),a===!1&&(e>0&&S(!0),n>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new lt(d,3)),this.setAttribute("normal",new lt(u,3)),this.setAttribute("uv",new lt(f,2));function v(){const E=new N,M=new N;let w=0;const x=(n-e)/i;for(let T=0;T<=s;T++){const I=[],C=T/s,F=C*(n-e)+e;for(let V=0;V<=r;V++){const z=V/r,P=z*c+o,W=Math.sin(P),K=Math.cos(P);M.x=F*W,M.y=-C*i+_,M.z=F*K,d.push(M.x,M.y,M.z),E.set(W,x,K).normalize(),u.push(E.x,E.y,E.z),f.push(z,1-C),I.push(g++)}y.push(I)}for(let T=0;T<r;T++)for(let I=0;I<s;I++){const C=y[I][T],F=y[I+1][T],V=y[I+1][T+1],z=y[I][T+1];(e>0||I!==0)&&(h.push(C,F,z),w+=3),(n>0||I!==s-1)&&(h.push(F,V,z),w+=3)}l.addGroup(p,w,0),p+=w}function S(E){const M=g,w=new Le,x=new N;let T=0;const I=E===!0?e:n,C=E===!0?1:-1;for(let V=1;V<=r;V++)d.push(0,_*C,0),u.push(0,C,0),f.push(.5,.5),g++;const F=g;for(let V=0;V<=r;V++){const P=V/r*c+o,W=Math.cos(P),K=Math.sin(P);x.x=I*K,x.y=_*C,x.z=I*W,d.push(x.x,x.y,x.z),u.push(0,C,0),w.x=W*.5+.5,w.y=K*.5*C+.5,f.push(w.x,w.y),g++}for(let V=0;V<r;V++){const z=M+V,P=F+V;E===!0?h.push(P,P+1,z):h.push(P+1,P,z),T+=3}l.addGroup(p,T,E===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ps(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Jo extends ps{constructor(e=1,n=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,n,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Jo(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const jl=new N,Xl=new N,Vd=new N,$l=new Vn;class xy extends ht{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){const r=Math.pow(10,4),s=Math.cos(vo*n),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],h=["a","b","c"],d=new Array(3),u=new Map,f=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:y,b:_,c:p}=$l;if(y.fromBufferAttribute(o,l[0]),_.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),$l.getNormal(Vd),d[0]=`${Math.round(y.x*r)},${Math.round(y.y*r)},${Math.round(y.z*r)}`,d[1]=`${Math.round(_.x*r)},${Math.round(_.y*r)},${Math.round(_.z*r)}`,d[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(d[0]===d[1]||d[1]===d[2]||d[2]===d[0]))for(let v=0;v<3;v++){const S=(v+1)%3,E=d[v],M=d[S],w=$l[h[v]],x=$l[h[S]],T=`${E}_${M}`,I=`${M}_${E}`,C=u.get(I);C?(Vd.dot(C.normal)<=s&&(f.push(w.x,w.y,w.z),f.push(x.x,x.y,x.z)),u.set(I,null)):u.has(T)||u.set(T,{index0:l[v],index1:l[S],normal:Vd.clone()})}}for(const g of u.values())if(g){const{index0:y,index1:_}=g;jl.fromBufferAttribute(o,y),Xl.fromBufferAttribute(o,_),f.push(jl.x,jl.y,jl.z),f.push(Xl.x,Xl.y,Xl.z)}this.setAttribute("position",new lt(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Nu extends ht{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),c=Math.floor(r),l=o+1,h=c+1,d=e/o,u=n/c,f=[],g=[],y=[],_=[];for(let p=0;p<h;p++){const v=p*u-a;for(let S=0;S<l;S++){const E=S*d-s;g.push(E,-v,0),y.push(0,0,1),_.push(S/o),_.push(1-p/c)}}for(let p=0;p<c;p++)for(let v=0;v<o;v++){const S=v+l*p,E=v+l*(p+1),M=v+1+l*(p+1),w=v+1+l*p;f.push(S,E,w),f.push(E,M,w)}this.setIndex(f),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(y,3)),this.setAttribute("uv",new lt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nu(e.width,e.height,e.widthSegments,e.heightSegments)}}class lu extends ht{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const h=[],d=new N,u=new N,f=[],g=[],y=[],_=[];for(let p=0;p<=i;p++){const v=[],S=p/i,E=a+S*o,M=e*Math.cos(E),w=Math.sqrt(e*e-M*M);let x=0;p===0&&a===0?x=.5/n:p===i&&c===Math.PI&&(x=-.5/n);for(let T=0;T<=n;T++){const I=T/n,C=r+I*s;d.x=-w*Math.cos(C),d.y=M,d.z=w*Math.sin(C),g.push(d.x,d.y,d.z),u.copy(d).normalize(),y.push(u.x,u.y,u.z),_.push(I+x,1-S),v.push(l++)}h.push(v)}for(let p=0;p<i;p++)for(let v=0;v<n;v++){const S=h[p][v+1],E=h[p][v],M=h[p+1][v],w=h[p+1][v+1];(p!==0||a>0)&&f.push(S,E,w),(p!==i-1||c<Math.PI)&&f.push(E,M,w)}this.setIndex(f),this.setAttribute("position",new lt(g,3)),this.setAttribute("normal",new lt(y,3)),this.setAttribute("uv",new lt(_,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new lu(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Ca(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(y0(r))r.isRenderTargetTexture?(Oe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(y0(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function xn(t){const e={};for(let n=0;n<t.length;n++){const i=Ca(t[n]);for(const r in i)e[r]=i[r]}return e}function y0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function _1(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function yy(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const v1={clone:Ca,merge:xn};var x1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,y1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _r extends Ei{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=x1,this.fragmentShader=y1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ca(e.uniforms),this.uniformsGroups=_1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Fe().setHex(r.value);break;case"v2":this.uniforms[i].value=new Le().fromArray(r.value);break;case"v3":this.uniforms[i].value=new N().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Tt().fromArray(r.value);break;case"m3":this.uniforms[i].value=new ze().fromArray(r.value);break;case"m4":this.uniforms[i].value=new dt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class S1 extends _r{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Sy extends Ei{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Fe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class M1 extends Ei{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Fe(16777215),this.specular=new Fe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Fe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Jc,this.normalScale=new Le(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mr,this.combine=Vp,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class E1 extends Ei{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Dw,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class w1 extends Ei{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Lu extends $n{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}const S0={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(M0(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!M0(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function M0(t){try{const e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class T1{constructor(e,n,i){const r=this;let s=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,s===!1&&r.onStart!==void 0&&r.onStart(h,a,o),s=!0},this.itemEnd=function(h){a++,r.onProgress!==void 0&&r.onProgress(h,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(h){r.onError!==void 0&&r.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,d){return l.push(h,d),this},this.removeHandler=function(h){const d=l.indexOf(h);return d!==-1&&l.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=l.length;d<u;d+=2){const f=l[d],g=l[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const b1=new T1;class nm{constructor(e){this.manager=e!==void 0?e:b1,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){const i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}nm.DEFAULT_MATERIAL_NAME="__DEFAULT";const qi={};class A1 extends Error{constructor(e,n){super(e),this.response=n}}class R1 extends nm{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,n,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=S0.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{n&&n(s),this.manager.itemEnd(e)},0);return}if(qi[e]!==void 0){qi[e].push({onLoad:n,onProgress:i,onError:r});return}qi[e]=[],qi[e].push({onLoad:n,onProgress:i,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Oe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const h=qi[e],d=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0;let y=0;const _=new ReadableStream({start(p){v();function v(){d.read().then(({done:S,value:E})=>{if(S)p.close();else{y+=E.byteLength;const M=new ProgressEvent("progress",{lengthComputable:g,loaded:y,total:f});for(let w=0,x=h.length;w<x;w++){const T=h[w];T.onProgress&&T.onProgress(M)}p.enqueue(E),v()}},S=>{p.error(S)})}}});return new Response(_)}else throw new A1(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return l.json();default:if(o==="")return l.text();{const d=/charset="?([^;"\s]*)"?/i.exec(o),u=d&&d[1]?d[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{S0.add(`file:${e}`,l);const h=qi[e];delete qi[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onLoad&&f.onLoad(l)}}).catch(l=>{const h=qi[e];if(h===void 0)throw this.manager.itemError(e),l;delete qi[e];for(let d=0,u=h.length;d<u;d++){const f=h[d];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class im extends Lt{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Fe(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class C1 extends im{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Fe(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const Wd=new dt,E0=new N,w0=new N;class P1{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Le(512,512),this.mapType=Gn,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Go,this._frameExtents=new Le(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;E0.setFromMatrixPosition(e.matrixWorld),n.position.copy(E0),w0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(w0),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){Wd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Wd,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===zo||e.reversedDepth?n.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),n.multiply(Wd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Yl=new N,ql=new Hi,Ai=new N;class My extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=vi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Yl,ql,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yl,ql,Ai.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(Yl,ql,Ai),Ai.x===1&&Ai.y===1&&Ai.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Yl,ql,Ai.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ar=new N,T0=new Le,b0=new Le;class Hn extends My{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Hf*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(vo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hf*2*Math.atan(Math.tan(vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Ar.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z),Ar.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ar.x,Ar.y).multiplyScalar(-e/Ar.z)}getViewSize(e,n){return this.getViewBounds(e,T0,b0),n.subVectors(b0,T0)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(vo*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,n-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class Ey extends My{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,c=r-n;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class N1 extends P1{constructor(){super(new Ey(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class A0 extends im{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Lt.DEFAULT_UP),this.updateMatrix(),this.target=new Lt,this.shadow=new N1}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}class L1 extends im{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}const Vs=-90,Ws=1;class Vf extends Lt{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Hn(Vs,Ws,e,n);r.layers=this.layers,this.add(r);const s=new Hn(Vs,Ws,e,n);s.layers=this.layers,this.add(s);const a=new Hn(Vs,Ws,e,n);a.layers=this.layers,this.add(a);const o=new Hn(Vs,Ws,e,n);o.layers=this.layers,this.add(o);const c=new Hn(Vs,Ws,e,n);c.layers=this.layers,this.add(c);const l=new Hn(Vs,Ws,e,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,c]=n;for(const l of n)this.remove(l);if(e===vi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===zo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of n)this.add(l),l.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let _=!1;e.isWebGLRenderer===!0?_=e.state.buffers.depth.getReversed():_=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(i,4,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),i.texture.mipmapsAutoUpdate=y,e.setRenderTarget(i,5,r),_&&e.autoClear===!1&&e.clearDepth(),e.render(n,h),e.setRenderTarget(d,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class D1 extends Hn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const R0=new dt;class wy{constructor(e,n,i=0,r=1/0){this.ray=new Ko(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new Jp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):Je("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return R0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(R0),this}intersectObject(e,n=!0,i=[]){return Wf(e,this,i,n),i.sort(C0),i}intersectObjects(e,n=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Wf(e[r],this,i,n);return i.sort(C0),i}}function C0(t,e){return t.distance-e.distance}function Wf(t,e,n,i){let r=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(r=!1),r===!0&&i===!0){const s=t.children;for(let a=0,o=s.length;a<o;a++)Wf(s[a],e,n,!0)}}class P0{constructor(e=1,n=0,i=0){this.radius=e,this.phi=n,this.theta=i}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(je(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const N0=new N;let Kl,jd;class L0 extends Lt{constructor(e=new N(0,0,1),n=new N(0,0,0),i=1,r=16776960,s=i*.2,a=s*.2){super(),this.type="ArrowHelper",Kl===void 0&&(Kl=new ht,Kl.setAttribute("position",new lt([0,0,0,0,1,0],3)),jd=new Jo(.5,1,5,1),jd.translate(0,-.5,0)),this.position.copy(n),this.line=new gr(Kl,new $n({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new Ft(jd,new Pu({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(i,s,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{N0.set(e.z,0,-e.x).normalize();const n=Math.acos(e.y);this.quaternion.setFromAxisAngle(N0,n)}}setLength(e,n=e*.2,i=n*.2){this.line.scale.set(1,Math.max(1e-4,e-n),1),this.line.updateMatrix(),this.cone.scale.set(i,n,i),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class I1 extends Qr{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function D0(t,e,n,i){const r=U1(i);switch(n){case ty:return t*e;case iy:return t*e/r.components*r.byteLength;case Yp:return t*e/r.components*r.byteLength;case ws:return t*e*2/r.components*r.byteLength;case qp:return t*e*2/r.components*r.byteLength;case ny:return t*e*3/r.components*r.byteLength;case Ui:return t*e*4/r.components*r.byteLength;case Kp:return t*e*4/r.components*r.byteLength;case xc:case yc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case Sc:case Mc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case hf:case pf:return Math.max(t,16)*Math.max(e,8)/4;case df:case ff:return Math.max(t,8)*Math.max(e,8)/2;case mf:case gf:case vf:case xf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case _f:case Kc:case yf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Sf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case Mf:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case Ef:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case wf:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case Tf:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case bf:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case Af:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Rf:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case Cf:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Pf:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Nf:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case Lf:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Df:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case If:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case Uf:case Ff:case Of:return Math.ceil(t/4)*Math.ceil(e/4)*16;case kf:case Bf:return Math.ceil(t/4)*Math.ceil(e/4)*8;case Zc:case zf:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function U1(t){switch(t){case Gn:case Zx:return{byteLength:1,components:1};case Bo:case Jx:case zi:return{byteLength:2,components:1};case Xp:case $p:return{byteLength:2,components:4};case Bi:case jp:case Ii:return{byteLength:4,components:1};case Qx:case ey:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Gp}}));typeof window<"u"&&(window.__THREE__?Oe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Gp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Ty(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function F1(t){const e=new WeakMap;function n(o,c){const l=o.array,h=o.usage,d=l.byteLength,u=t.createBuffer();t.bindBuffer(c,u),t.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=t.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=t.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=t.HALF_FLOAT:f=t.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=t.SHORT;else if(l instanceof Uint32Array)f=t.UNSIGNED_INT;else if(l instanceof Int32Array)f=t.INT;else if(l instanceof Int8Array)f=t.BYTE;else if(l instanceof Uint8Array)f=t.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){const h=c.array,d=c.updateRanges;if(t.bindBuffer(l,o),d.length===0)t.bufferSubData(l,0,h);else{d.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<d.length;f++){const g=d[u],y=d[f];y.start<=g.start+g.count+1?g.count=Math.max(g.count,y.start+y.count-g.start):(++u,d[u]=y)}d.length=u+1;for(let f=0,g=d.length;f<g;f++){const y=d[f];t.bufferSubData(l,y.start*h.BYTES_PER_ELEMENT,h,y.start,y.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(t.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,n(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var O1=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,k1=`#ifdef USE_ALPHAHASH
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
#endif`,B1=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,z1=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,H1=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,G1=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,V1=`#ifdef USE_AOMAP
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
#endif`,W1=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,j1=`#ifdef USE_BATCHING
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
#endif`,X1=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,$1=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Y1=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,q1=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,K1=`#ifdef USE_IRIDESCENCE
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
#endif`,Z1=`#ifdef USE_BUMPMAP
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
#endif`,J1=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Q1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eT=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tT=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,nT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,iT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,rT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,sT=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,aT=`#define PI 3.141592653589793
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
} // validated`,oT=`vec3 transformedNormal = objectNormal;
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
#endif`,lT=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cT=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uT=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dT=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hT="gl_FragColor = linearToOutputTexel( gl_FragColor );",fT=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pT=`#ifdef USE_ENVMAP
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
#endif`,mT=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,gT=`#ifdef USE_ENVMAP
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
#endif`,_T=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vT=`#ifdef USE_ENVMAP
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
#endif`,xT=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yT=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ST=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,MT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ET=`#ifdef USE_GRADIENTMAP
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
}`,wT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,TT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,bT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,AT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,RT=`#ifdef USE_ENVMAP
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
#endif`,CT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,PT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,NT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,LT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,DT=`PhysicalMaterial material;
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
#endif`,IT=`uniform sampler2D dfgLUT;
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
}`,UT=`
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
#endif`,FT=`#if defined( RE_IndirectDiffuse )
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
#endif`,OT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kT=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,BT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,GT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,VT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,WT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,jT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,XT=`#if defined( USE_POINTS_UV )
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
#endif`,$T=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,YT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,KT=`#if defined( USE_MORPHCOLORS )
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
#endif`,ZT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,JT=`#ifdef USE_MORPHTARGETS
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
#endif`,QT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,eb=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tb=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nb=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ib=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rb=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,sb=`#ifdef USE_NORMALMAP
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
#endif`,ab=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ob=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lb=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cb=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ub=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,db=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hb=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fb=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pb=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mb=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gb=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_b=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xb=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yb=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Sb=`float getShadowMask() {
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
}`,Mb=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Eb=`#ifdef USE_SKINNING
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
#endif`,wb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tb=`#ifdef USE_SKINNING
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
#endif`,bb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ab=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Cb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pb=`#ifdef USE_TRANSMISSION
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
#endif`,Nb=`#ifdef USE_TRANSMISSION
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
#endif`,Lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Db=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ib=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ub=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Fb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ob=`uniform sampler2D t2D;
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
}`,kb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bb=`uniform float backgroundBlurriness;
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
}`,zb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gb=`#include <common>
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
}`,Vb=`#if DEPTH_PACKING == 3200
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
}`,Wb=`#define DISTANCE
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
}`,jb=`#define DISTANCE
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
}`,Xb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$b=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Yb=`uniform float scale;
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
}`,qb=`uniform vec3 diffuse;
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
}`,Kb=`#include <common>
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
}`,Zb=`uniform vec3 diffuse;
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
}`,Jb=`#define LAMBERT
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
}`,Qb=`#define LAMBERT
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
}`,eA=`#define MATCAP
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
}`,tA=`#define MATCAP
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
}`,nA=`#define NORMAL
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
}`,iA=`#define NORMAL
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
}`,rA=`#define PHONG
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
}`,sA=`#define PHONG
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
}`,aA=`#define STANDARD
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
}`,oA=`#define STANDARD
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
}`,lA=`#define TOON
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
}`,cA=`#define TOON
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
}`,uA=`uniform float size;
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
}`,dA=`uniform vec3 diffuse;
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
}`,hA=`#include <common>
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
}`,fA=`uniform vec3 color;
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
}`,pA=`uniform float rotation;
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
}`,mA=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:O1,alphahash_pars_fragment:k1,alphamap_fragment:B1,alphamap_pars_fragment:z1,alphatest_fragment:H1,alphatest_pars_fragment:G1,aomap_fragment:V1,aomap_pars_fragment:W1,batching_pars_vertex:j1,batching_vertex:X1,begin_vertex:$1,beginnormal_vertex:Y1,bsdfs:q1,iridescence_fragment:K1,bumpmap_pars_fragment:Z1,clipping_planes_fragment:J1,clipping_planes_pars_fragment:Q1,clipping_planes_pars_vertex:eT,clipping_planes_vertex:tT,color_fragment:nT,color_pars_fragment:iT,color_pars_vertex:rT,color_vertex:sT,common:aT,defaultnormal_vertex:oT,displacementmap_pars_vertex:lT,displacementmap_vertex:cT,emissivemap_fragment:uT,emissivemap_pars_fragment:dT,colorspace_fragment:hT,colorspace_pars_fragment:fT,envmap_fragment:pT,envmap_common_pars_fragment:mT,envmap_pars_fragment:gT,envmap_pars_vertex:_T,envmap_physical_pars_fragment:RT,envmap_vertex:vT,fog_vertex:xT,fog_pars_vertex:yT,fog_fragment:ST,fog_pars_fragment:MT,gradientmap_pars_fragment:ET,lightmap_pars_fragment:wT,lights_lambert_fragment:TT,lights_lambert_pars_fragment:bT,lights_pars_begin:AT,lights_toon_fragment:CT,lights_toon_pars_fragment:PT,lights_phong_fragment:NT,lights_phong_pars_fragment:LT,lights_physical_fragment:DT,lights_physical_pars_fragment:IT,lights_fragment_begin:UT,lights_fragment_maps:FT,lights_fragment_end:OT,lightprobes_pars_fragment:kT,logdepthbuf_fragment:BT,logdepthbuf_pars_fragment:zT,logdepthbuf_pars_vertex:HT,logdepthbuf_vertex:GT,map_fragment:VT,map_pars_fragment:WT,map_particle_fragment:jT,map_particle_pars_fragment:XT,metalnessmap_fragment:$T,metalnessmap_pars_fragment:YT,morphinstance_vertex:qT,morphcolor_vertex:KT,morphnormal_vertex:ZT,morphtarget_pars_vertex:JT,morphtarget_vertex:QT,normal_fragment_begin:eb,normal_fragment_maps:tb,normal_pars_fragment:nb,normal_pars_vertex:ib,normal_vertex:rb,normalmap_pars_fragment:sb,clearcoat_normal_fragment_begin:ab,clearcoat_normal_fragment_maps:ob,clearcoat_pars_fragment:lb,iridescence_pars_fragment:cb,opaque_fragment:ub,packing:db,premultiplied_alpha_fragment:hb,project_vertex:fb,dithering_fragment:pb,dithering_pars_fragment:mb,roughnessmap_fragment:gb,roughnessmap_pars_fragment:_b,shadowmap_pars_fragment:vb,shadowmap_pars_vertex:xb,shadowmap_vertex:yb,shadowmask_pars_fragment:Sb,skinbase_vertex:Mb,skinning_pars_vertex:Eb,skinning_vertex:wb,skinnormal_vertex:Tb,specularmap_fragment:bb,specularmap_pars_fragment:Ab,tonemapping_fragment:Rb,tonemapping_pars_fragment:Cb,transmission_fragment:Pb,transmission_pars_fragment:Nb,uv_pars_fragment:Lb,uv_pars_vertex:Db,uv_vertex:Ib,worldpos_vertex:Ub,background_vert:Fb,background_frag:Ob,backgroundCube_vert:kb,backgroundCube_frag:Bb,cube_vert:zb,cube_frag:Hb,depth_vert:Gb,depth_frag:Vb,distance_vert:Wb,distance_frag:jb,equirect_vert:Xb,equirect_frag:$b,linedashed_vert:Yb,linedashed_frag:qb,meshbasic_vert:Kb,meshbasic_frag:Zb,meshlambert_vert:Jb,meshlambert_frag:Qb,meshmatcap_vert:eA,meshmatcap_frag:tA,meshnormal_vert:nA,meshnormal_frag:iA,meshphong_vert:rA,meshphong_frag:sA,meshphysical_vert:aA,meshphysical_frag:oA,meshtoon_vert:lA,meshtoon_frag:cA,points_vert:uA,points_frag:dA,shadow_vert:hA,shadow_frag:fA,sprite_vert:pA,sprite_frag:mA},ye={common:{diffuse:{value:new Fe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ze}},envmap:{envMap:{value:null},envMapRotation:{value:new ze},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ze}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ze}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ze},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ze},normalScale:{value:new Le(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ze},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ze}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ze}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ze}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Fe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Fe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0},uvTransform:{value:new ze}},sprite:{diffuse:{value:new Fe(16777215)},opacity:{value:1},center:{value:new Le(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ze},alphaMap:{value:null},alphaMapTransform:{value:new ze},alphaTest:{value:0}}},Li={basic:{uniforms:xn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:xn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Fe(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:xn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Fe(0)},specular:{value:new Fe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:xn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Fe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:xn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Fe(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:xn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:xn([ye.points,ye.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:xn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:xn([ye.common,ye.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:xn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:xn([ye.sprite,ye.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new ze},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ze}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:xn([ye.common,ye.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:xn([ye.lights,ye.fog,{color:{value:new Fe(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Li.physical={uniforms:xn([Li.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ze},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ze},clearcoatNormalScale:{value:new Le(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ze},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ze},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ze},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ze},sheen:{value:0},sheenColor:{value:new Fe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ze},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ze},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ze},transmissionSamplerSize:{value:new Le},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ze},attenuationDistance:{value:0},attenuationColor:{value:new Fe(0)},specularColor:{value:new Fe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ze},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ze},anisotropyVector:{value:new Le},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ze}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const Zl={r:0,b:0,g:0},gA=new dt,by=new ze;by.set(-1,0,0,0,1,0,0,0,1);function _A(t,e,n,i,r,s){const a=new Fe(0);let o=r===!0?0:1,c,l,h=null,d=0,u=null;function f(v){let S=v.isScene===!0?v.background:null;if(S&&S.isTexture){const E=v.backgroundBlurriness>0;S=e.get(S,E)}return S}function g(v){let S=!1;const E=f(v);E===null?_(a,o):E&&E.isColor&&(_(E,1),S=!0);const M=t.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||S)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function y(v,S){const E=f(S);E&&E.isCubeTexture?(l===void 0&&(l=new Ft(new Ht(1,1,1),new _r({name:"BackgroundCubeMaterial",uniforms:Ca(Li.backgroundCube.uniforms),vertexShader:Li.backgroundCube.vertexShader,fragmentShader:Li.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=E,l.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(gA.makeRotationFromEuler(S.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(by),l.material.toneMapped=Ke.getTransfer(E.colorSpace)!==at,(h!==E||d!==E.version||u!==t.toneMapping)&&(l.material.needsUpdate=!0,h=E,d=E.version,u=t.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new Ft(new Nu(2,2),new _r({name:"BackgroundMaterial",uniforms:Ca(Li.background.uniforms),vertexShader:Li.background.vertexShader,fragmentShader:Li.background.fragmentShader,side:Es,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(E.colorSpace)!==at,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(h!==E||d!==E.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,h=E,d=E.version,u=t.toneMapping),c.layers.enableAll(),v.unshift(c,c.geometry,c.material,0,0,null))}function _(v,S){v.getRGB(Zl,yy(t)),n.buffers.color.setClear(Zl.r,Zl.g,Zl.b,S,s)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(v,S=1){a.set(v),o=S,_(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(v){o=v,_(a,o)},render:g,addToRenderList:y,dispose:p}}function vA(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=u(null);let s=r,a=!1;function o(F,V,z,P,W){let K=!1;const L=d(F,P,z,V);s!==L&&(s=L,l(s.object)),K=f(F,P,z,W),K&&g(F,P,z,W),W!==null&&e.update(W,t.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,E(F,V,z,P),W!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function c(){return t.createVertexArray()}function l(F){return t.bindVertexArray(F)}function h(F){return t.deleteVertexArray(F)}function d(F,V,z,P){const W=P.wireframe===!0;let K=i[V.id];K===void 0&&(K={},i[V.id]=K);const L=F.isInstancedMesh===!0?F.id:0;let O=K[L];O===void 0&&(O={},K[L]=O);let U=O[z.id];U===void 0&&(U={},O[z.id]=U);let G=U[W];return G===void 0&&(G=u(c()),U[W]=G),G}function u(F){const V=[],z=[],P=[];for(let W=0;W<n;W++)V[W]=0,z[W]=0,P[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:V,enabledAttributes:z,attributeDivisors:P,object:F,attributes:{},index:null}}function f(F,V,z,P){const W=s.attributes,K=V.attributes;let L=0;const O=z.getAttributes();for(const U in O)if(O[U].location>=0){const Y=W[U];let ie=K[U];if(ie===void 0&&(U==="instanceMatrix"&&F.instanceMatrix&&(ie=F.instanceMatrix),U==="instanceColor"&&F.instanceColor&&(ie=F.instanceColor)),Y===void 0||Y.attribute!==ie||ie&&Y.data!==ie.data)return!0;L++}return s.attributesNum!==L||s.index!==P}function g(F,V,z,P){const W={},K=V.attributes;let L=0;const O=z.getAttributes();for(const U in O)if(O[U].location>=0){let Y=K[U];Y===void 0&&(U==="instanceMatrix"&&F.instanceMatrix&&(Y=F.instanceMatrix),U==="instanceColor"&&F.instanceColor&&(Y=F.instanceColor));const ie={};ie.attribute=Y,Y&&Y.data&&(ie.data=Y.data),W[U]=ie,L++}s.attributes=W,s.attributesNum=L,s.index=P}function y(){const F=s.newAttributes;for(let V=0,z=F.length;V<z;V++)F[V]=0}function _(F){p(F,0)}function p(F,V){const z=s.newAttributes,P=s.enabledAttributes,W=s.attributeDivisors;z[F]=1,P[F]===0&&(t.enableVertexAttribArray(F),P[F]=1),W[F]!==V&&(t.vertexAttribDivisor(F,V),W[F]=V)}function v(){const F=s.newAttributes,V=s.enabledAttributes;for(let z=0,P=V.length;z<P;z++)V[z]!==F[z]&&(t.disableVertexAttribArray(z),V[z]=0)}function S(F,V,z,P,W,K,L){L===!0?t.vertexAttribIPointer(F,V,z,W,K):t.vertexAttribPointer(F,V,z,P,W,K)}function E(F,V,z,P){y();const W=P.attributes,K=z.getAttributes(),L=V.defaultAttributeValues;for(const O in K){const U=K[O];if(U.location>=0){let G=W[O];if(G===void 0&&(O==="instanceMatrix"&&F.instanceMatrix&&(G=F.instanceMatrix),O==="instanceColor"&&F.instanceColor&&(G=F.instanceColor)),G!==void 0){const Y=G.normalized,ie=G.itemSize,Te=e.get(G);if(Te===void 0)continue;const q=Te.buffer,le=Te.type,ge=Te.bytesPerElement,Ee=le===t.INT||le===t.UNSIGNED_INT||G.gpuType===jp;if(G.isInterleavedBufferAttribute){const ve=G.data,ke=ve.isInterleavedBuffer===!0?ve.stride:ve.itemSize,yt=G.offset;if(ve.isInstancedInterleavedBuffer||ve.isInstancedBufferAttribute){for(let Ie=0;Ie<U.locationSize;Ie++)p(U.location+Ie,ve.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let Ie=0;Ie<U.locationSize;Ie++)_(U.location+Ie);t.bindBuffer(t.ARRAY_BUFFER,q);for(let Ie=0;Ie<U.locationSize;Ie++)S(U.location+Ie,ie/U.locationSize,le,Y,ke*ge,(yt+ie/U.locationSize*Ie)*ge,Ee)}else{if(G.isInstancedBufferAttribute){for(let ve=0;ve<U.locationSize;ve++)p(U.location+ve,G.meshPerAttribute);F.isInstancedMesh!==!0&&P._maxInstanceCount===void 0&&(P._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ve=0;ve<U.locationSize;ve++)_(U.location+ve);t.bindBuffer(t.ARRAY_BUFFER,q);for(let ve=0;ve<U.locationSize;ve++)S(U.location+ve,ie/U.locationSize,le,Y,ie*ge,ie/U.locationSize*ve*ge,Ee)}}else if(L!==void 0){const Y=L[O];if(Y!==void 0)switch(Y.length){case 2:t.vertexAttrib2fv(U.location,Y);break;case 3:t.vertexAttrib3fv(U.location,Y);break;case 4:t.vertexAttrib4fv(U.location,Y);break;default:t.vertexAttrib1fv(U.location,Y)}}}}v()}function M(){I();for(const F in i){const V=i[F];for(const z in V){const P=V[z];for(const W in P){const K=P[W];for(const L in K)h(K[L].object),delete K[L];delete P[W]}}delete i[F]}}function w(F){if(i[F.id]===void 0)return;const V=i[F.id];for(const z in V){const P=V[z];for(const W in P){const K=P[W];for(const L in K)h(K[L].object),delete K[L];delete P[W]}}delete i[F.id]}function x(F){for(const V in i){const z=i[V];for(const P in z){const W=z[P];if(W[F.id]===void 0)continue;const K=W[F.id];for(const L in K)h(K[L].object),delete K[L];delete W[F.id]}}}function T(F){for(const V in i){const z=i[V],P=F.isInstancedMesh===!0?F.id:0,W=z[P];if(W!==void 0){for(const K in W){const L=W[K];for(const O in L)h(L[O].object),delete L[O];delete W[K]}delete z[P],Object.keys(z).length===0&&delete i[V]}}}function I(){C(),a=!0,s!==r&&(s=r,l(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:I,resetDefaultState:C,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:_,disableUnusedAttributes:v}}function xA(t,e,n){let i;function r(c){i=c}function s(c,l){t.drawArrays(i,c,l),n.update(l,i,1)}function a(c,l,h){h!==0&&(t.drawArraysInstanced(i,c,l,h),n.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];n.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function yA(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==Ui&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const T=x===zi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==Gn&&x!==Ii&&!T&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp";const h=c(l);h!==l&&(Oe("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&Oe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&d===!0&&Oe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=t.getParameter(t.MAX_TEXTURE_SIZE),_=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),v=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),S=t.getParameter(t.MAX_VARYING_VECTORS),E=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),M=t.getParameter(t.MAX_SAMPLES),w=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:y,maxCubemapSize:_,maxAttributes:p,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:E,maxSamples:M,samples:w}}function SA(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new Ji,o=new ze,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||r;return r=u,i=d.length,f},this.beginShadows=function(){s=!0,h(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,u){n=h(d,u,0)},this.setState=function(d,u,f){const g=d.clippingPlanes,y=d.clipIntersection,_=d.clipShadows,p=t.get(d);if(!r||g===null||g.length===0||s&&!_)s?h(null):l();else{const v=s?0:i,S=v*4;let E=p.clippingState||null;c.value=E,E=h(g,u,S,f);for(let M=0;M!==S;++M)E[M]=n[M];p.clippingState=E,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,g){const y=d!==null?d.length:0;let _=null;if(y!==0){if(_=c.value,g!==!0||_===null){const p=f+y*4,v=u.matrixWorldInverse;o.getNormalMatrix(v),(_===null||_.length<p)&&(_=new Float32Array(p));for(let S=0,E=f;S!==y;++S,E+=4)a.copy(d[S]).applyMatrix4(v,o),a.normal.toArray(_,E),_[E+3]=a.constant}c.value=_,c.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,_}}class rm extends ki{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new gy(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ht(5,5,5),s=new _r({name:"CubemapFromEquirect",uniforms:Ca(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:ga});s.uniforms.tEquirect.value=n;const a=new Ft(r,s),o=n.minFilter;return n.minFilter===Ur&&(n.minFilter=In),new Vf(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}const I0=256,MA=3,EA=20,Ay=256,Ry=16,wA=3,TA=new N,bA=new Fe;class cu{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Vf(1,10,null),this._boxMesh=new Ft(new Ht(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:o=TA}=s,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);n>0&&(h.texture.mipmapsAutoUpdate=!1);const d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,y=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,y===null&&(e.background=c.getClearColor(bA));const _=new Vf(i,r,h);return _.position.copy(o),_.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=g,e.background=y,n>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,n)),this._applyPMREM(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=O0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=F0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(I0,Xw(e))}_fromTexture(e,n){e.mapping===ba||e.mapping===ko?this._setSize(e.image.length===0?I0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=U0(e,!1,!1),i=Math.log2(e)-MA;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=U0(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===ba||e.mapping===ko?(this._cubemapMaterial===null&&(this._cubemapMaterial=O0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=F0()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=AA(),this._integrationMaterial=RA());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/Ry);for(let a=0;a<=i;a++){const o=cu.lodToRoughness(a,i);if(a>i-wA)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(n)+.5*Math.log2(6/(Ay*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=CA());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function U0(t,e,n){return new rm(t,{minFilter:Ur,generateMipmaps:e,type:zi,colorSpace:Qc,depthBuffer:n})}function Qo(t,e,n){return new _r({name:t,uniforms:e,vertexShader:We.cube_vert,fragmentShader:n,side:Tn,blending:ga,depthTest:!1,depthWrite:!1})}function AA(){return Qo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Ay}u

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
	`)}function RA(){return Qo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ry}},`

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
	`)}function CA(){return Qo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${EA}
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
	`)}function F0(){return Qo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function O0(){return Qo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function PA(t){let e=new WeakMap,n=new WeakMap,i=null;function r(u,f=!1){return u==null?null:f?a(u):s(u)}function s(u){if(u&&u.isTexture){const f=u.mapping;if(f===gd||f===_d)if(e.has(u)){const g=e.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const y=new rm(g.height);return y.fromEquirectangularTexture(t,u),e.set(u,y),u.addEventListener("dispose",l),o(y.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,g=f===gd||f===_d,y=f===ba||f===ko;if(g||y){let _=n.get(u);const p=_!==void 0?_.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new cu(t)),_=g?i.fromEquirectangular(u,_):i.fromCubemap(u,_),_.texture.pmremVersion=u.pmremVersion,n.set(u,_),_.texture;if(_!==void 0)return _.texture;{const v=u.image;return g&&v&&v.height>0||y&&v&&c(v)?(i===null&&(i=new cu(t)),_=g?i.fromEquirectangular(u):i.fromCubemap(u),_.texture.pmremVersion=u.pmremVersion,n.set(u,_),u.addEventListener("dispose",h),_.texture):null}}}return u}function o(u,f){return f===gd?u.mapping=ba:f===_d&&(u.mapping=ko),u}function c(u){let f=0;const g=6;for(let y=0;y<g;y++)u[y]!==void 0&&f++;return f===g}function l(u){const f=u.target;f.removeEventListener("dispose",l);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const g=n.get(f);g!==void 0&&(n.delete(f),g.dispose())}function d(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:d}}function NA(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&Ec("WebGLRenderer: "+i+" extension not supported."),r}}}function LA(t,e,n,i){const r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(const _ in g.attributes)e.remove(g.attributes[_]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);const y=s.get(g);y&&(e.remove(y),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,n.memory.geometries--}function l(g,y){return r[y.id]!==void 0||(y.addEventListener("dispose",o),r[y.id]=new WeakRef(y),a.register(y,y.id,y),n.memory.geometries++),y}function h(g){const y=g.attributes;for(const _ in y)e.update(y[_],t.ARRAY_BUFFER)}function d(g){const y=g.index,_=g.attributes.position;let p=0;if(_===void 0)return;const v=y!==null?y.array.length:_.array.length/3-1,S=_.count>=65535?py:fy,E=new S(Math.ceil(v/3)*6,1),M=E.array;if(y!==null){const x=y.array;p=y.version;for(let T=0,I=0;T<v;T+=3){const C=x[T+0],F=x[T+1],V=x[T+2];M[I++]=C,M[I++]=F,M[I++]=F,M[I++]=V,M[I++]=V,M[I++]=C}}else{p=_.version;for(let x=0,T=0;x<v;x+=3){const I=x+0,C=x+1,F=x+2;M[T++]=I,M[T++]=C,M[T++]=C,M[T++]=F,M[T++]=F,M[T++]=I}}E.version=p;const w=s.get(g);w&&e.remove(w),s.set(g,E)}function u(g){const y=s.get(g);if(y){const _=g.index;_!==null&&y.version<_.version&&d(g)}else d(g);return s.get(g)}function f(){for(const g in r){const y=r[g].deref();y!==void 0&&c(y)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function DA(t,e,n){let i;function r(d){i=d}let s,a;function o(d){s=d.type,a=d.bytesPerElement}function c(d,u){t.drawElements(i,u,s,d*a),n.update(u,i,1)}function l(d,u,f){f!==0&&(t.drawElementsInstanced(i,u,s,d*a,f),n.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,d,0,f);let y=0;for(let _=0;_<f;_++)y+=u[_];n.update(y,i,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function IA(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function UA(t,e,n){const i=new WeakMap,r=new Tt;function s(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let C=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",C)};var f=C;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,y=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let E=0;g===!0&&(E=1),y===!0&&(E=2),_===!0&&(E=3);let M=o.attributes.position.count*E,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const x=new Float32Array(M*w*4*d),T=new dy(x,M,w,d);T.type=Ii,T.needsUpdate=!0;const I=E*4;for(let F=0;F<d;F++){const V=p[F],z=v[F],P=S[F],W=M*w*4*F;for(let K=0;K<V.count;K++){const L=K*I;g===!0&&(r.fromBufferAttribute(V,K),x[W+L+0]=r.x,x[W+L+1]=r.y,x[W+L+2]=r.z,x[W+L+3]=0),y===!0&&(r.fromBufferAttribute(z,K),x[W+L+4]=r.x,x[W+L+5]=r.y,x[W+L+6]=r.z,x[W+L+7]=0),_===!0&&(r.fromBufferAttribute(P,K),x[W+L+8]=r.x,x[W+L+9]=r.y,x[W+L+10]=r.z,x[W+L+11]=P.itemSize===4?r.w:1)}}u={count:d,texture:T,size:new Le(M,w)},i.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let g=0;for(let _=0;_<l.length;_++)g+=l[_];const y=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(t,"morphTargetBaseInfluence",y),c.getUniforms().setValue(t,"morphTargetInfluences",l)}c.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:s}}function FA(t,e,n,i,r){let s=new WeakMap;function a(l){const h=r.render.frame,d=l.geometry,u=e.get(l,d);if(s.get(u)!==h&&(e.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==h&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function o(){s=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),n.remove(h.instanceMatrix),h.instanceColor!==null&&n.remove(h.instanceColor)}return{update:a,dispose:o}}const OA={[Wx]:"LINEAR_TONE_MAPPING",[jx]:"REINHARD_TONE_MAPPING",[Xx]:"CINEON_TONE_MAPPING",[Wp]:"ACES_FILMIC_TONE_MAPPING",[Yx]:"AGX_TONE_MAPPING",[qx]:"NEUTRAL_TONE_MAPPING",[$x]:"CUSTOM_TONE_MAPPING"};function kA(t,e,n,i,r,s){const a=new ki(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new ht;h.setAttribute("position",new lt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new lt([0,2,0,0,2,0],2));const d=new S1({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Ft(h,d),f=new Ey(-1,1,1,-1,0,1);let g=null,y=null,_=!1,p,v=null,S=[],E=!1;this.setSize=function(M,w){a.setSize(M,w),o!==null&&o.setSize(M,w),c!==null&&c.setSize(M,w);for(let x=0;x<S.length;x++){const T=S[x];T.setSize&&T.setSize(M,w)}},this.setEffects=function(M){S=M,E=S.length>0&&S[0].isRenderPass===!0;const w=a.width,x=a.height;S.length>0&&o===null&&(o=new ki(w,x,{type:zi,depthBuffer:!1,stencilBuffer:!1}),c=new ki(w,x,{type:zi,depthBuffer:!1,stencilBuffer:!1}));const T=r===!0&&S.some(I=>I.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&l===null&&(l=new Ra(w,x),s===!0&&(l.format=Fr,l.type=Aa)),a.dispose(),a.depthTexture=T?l:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let I=0;I<S.length;I++){const C=S[I];C.setSize&&C.setSize(w,x),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(M,w){if(_||M.toneMapping===cr&&S.length===0)return!1;if(v=w,w!==null){const x=w.width,T=w.height;(a.width!==x||a.height!==T)&&this.setSize(x,T)}return E===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=cr,!0},this.hasRenderPass=function(){return E},this.end=function(M,w){M.toneMapping=p,_=!0;let x=a,T=o;for(let I=0;I<S.length;I++){const C=S[I];C.enabled!==!1&&(C.render(M,T,x,w),C.needsSwap!==!1&&(x=T,T=T===o?c:o))}if(g!==M.outputColorSpace||y!==M.toneMapping){g=M.outputColorSpace,y=M.toneMapping,d.defines={},Ke.getTransfer(g)===at&&(d.defines.SRGB_TRANSFER="");const I=OA[y];I&&(d.defines[I]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=x.texture,M.setRenderTarget(v),M.render(u,f),v=null,_=!1},this.isCompositing=function(){return _},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}const Cy=new an,Py=new Ra(1,1),Ny=new _y(1),Ly=new dy,Dy=new Qw,Iy=new gy,k0=[],B0=[],z0=new Float32Array(16),H0=new Float32Array(9),G0=new Float32Array(4);function Ia(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=k0[r];if(s===void 0&&(s=new Float32Array(r),k0[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function Wt(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function jt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function Du(t,e){let n=B0[e];n===void 0&&(n=new Int32Array(e),B0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function BA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function zA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Wt(n,e))return;t.uniform2fv(this.addr,e),jt(n,e)}}function HA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Wt(n,e))return;t.uniform3fv(this.addr,e),jt(n,e)}}function GA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Wt(n,e))return;t.uniform4fv(this.addr,e),jt(n,e)}}function VA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Wt(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),jt(n,e)}else{if(Wt(n,i))return;G0.set(i),t.uniformMatrix2fv(this.addr,!1,G0),jt(n,i)}}function WA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Wt(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),jt(n,e)}else{if(Wt(n,i))return;H0.set(i),t.uniformMatrix3fv(this.addr,!1,H0),jt(n,i)}}function jA(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Wt(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),jt(n,e)}else{if(Wt(n,i))return;z0.set(i),t.uniformMatrix4fv(this.addr,!1,z0),jt(n,i)}}function XA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function $A(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Wt(n,e))return;t.uniform2iv(this.addr,e),jt(n,e)}}function YA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Wt(n,e))return;t.uniform3iv(this.addr,e),jt(n,e)}}function qA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Wt(n,e))return;t.uniform4iv(this.addr,e),jt(n,e)}}function KA(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function ZA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Wt(n,e))return;t.uniform2uiv(this.addr,e),jt(n,e)}}function JA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Wt(n,e))return;t.uniform3uiv(this.addr,e),jt(n,e)}}function QA(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Wt(n,e))return;t.uniform4uiv(this.addr,e),jt(n,e)}}function Iu(t){return t.version===0&&(t.compareFunction=ay,t.needsUpdate=!0),t}function eR(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Iu(Py):s=Cy,n.setTexture2D(e||s,r)}function tR(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||Dy,r)}function nR(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Iu(Ny):s=Iy,n.setTextureCube(e||s,r)}function iR(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||Ly,r)}function rR(t){switch(t){case 5126:return BA;case 35664:return zA;case 35665:return HA;case 35666:return GA;case 35674:return VA;case 35675:return WA;case 35676:return jA;case 5124:case 35670:return XA;case 35667:case 35671:return $A;case 35668:case 35672:return YA;case 35669:case 35673:return qA;case 5125:return KA;case 36294:return ZA;case 36295:return JA;case 36296:return QA;case 35678:case 36198:case 36298:case 36306:case 35682:return eR;case 35679:case 36299:case 36307:return tR;case 35680:case 36300:case 36308:case 36293:return nR;case 36289:case 36303:case 36311:case 36292:return iR}}function sR(t,e){t.uniform1fv(this.addr,e)}function aR(t,e){const n=Ia(e,this.size,2);t.uniform2fv(this.addr,n)}function oR(t,e){const n=Ia(e,this.size,3);t.uniform3fv(this.addr,n)}function lR(t,e){const n=Ia(e,this.size,4);t.uniform4fv(this.addr,n)}function cR(t,e){const n=Ia(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function uR(t,e){const n=Ia(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function dR(t,e){const n=Ia(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function hR(t,e){t.uniform1iv(this.addr,e)}function fR(t,e){t.uniform2iv(this.addr,e)}function pR(t,e){t.uniform3iv(this.addr,e)}function mR(t,e){t.uniform4iv(this.addr,e)}function gR(t,e){t.uniform1uiv(this.addr,e)}function _R(t,e){t.uniform2uiv(this.addr,e)}function vR(t,e){t.uniform3uiv(this.addr,e)}function xR(t,e){t.uniform4uiv(this.addr,e)}function yR(t,e,n){const i=this.cache,r=e.length,s=Du(n,r);Wt(i,s)||(t.uniform1iv(this.addr,s),jt(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=Iu(Py):a=Cy;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function SR(t,e,n){const i=this.cache,r=e.length,s=Du(n,r);Wt(i,s)||(t.uniform1iv(this.addr,s),jt(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||Dy,s[a])}function MR(t,e,n){const i=this.cache,r=e.length,s=Du(n,r);Wt(i,s)||(t.uniform1iv(this.addr,s),jt(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=Iu(Ny):a=Iy;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function ER(t,e,n){const i=this.cache,r=e.length,s=Du(n,r);Wt(i,s)||(t.uniform1iv(this.addr,s),jt(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||Ly,s[a])}function wR(t){switch(t){case 5126:return sR;case 35664:return aR;case 35665:return oR;case 35666:return lR;case 35674:return cR;case 35675:return uR;case 35676:return dR;case 5124:case 35670:return hR;case 35667:case 35671:return fR;case 35668:case 35672:return pR;case 35669:case 35673:return mR;case 5125:return gR;case 36294:return _R;case 36295:return vR;case 36296:return xR;case 35678:case 36198:case 36298:case 36306:case 35682:return yR;case 35679:case 36299:case 36307:return SR;case 35680:case 36300:case 36308:case 36293:return MR;case 36289:case 36303:case 36311:case 36292:return ER}}class TR{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=rR(n.type)}}class bR{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=wR(n.type)}}class AR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const Xd=/(\w+)(\])?(\[|\.)?/g;function V0(t,e){t.seq.push(e),t.map[e.id]=e}function RR(t,e,n){const i=t.name,r=i.length;for(Xd.lastIndex=0;;){const s=Xd.exec(i),a=Xd.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){V0(n,l===void 0?new TR(o,t,e):new bR(o,t,e));break}else{let d=n.map[o];d===void 0&&(d=new AR(o),V0(n,d)),n=d}}}class wc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),c=e.getUniformLocation(n,o.name);RR(o,c,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function W0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const CR=37297;let PR=0;function NR(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const j0=new ze;function LR(t){Ke._getMatrix(j0,Ke.workingColorSpace,t);const e=`mat3( ${j0.elements.map(n=>n.toFixed(4))} )`;switch(Ke.getTransfer(t)){case eu:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return Oe("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function X0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+NR(t.getShaderSource(e),o)}else return s}function DR(t,e){const n=LR(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const IR={[Wx]:"Linear",[jx]:"Reinhard",[Xx]:"Cineon",[Wp]:"ACESFilmic",[Yx]:"AgX",[qx]:"Neutral",[$x]:"Custom"};function UR(t,e){const n=IR[e];return n===void 0?(Oe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const Jl=new N;function FR(){Ke.getLuminanceCoefficients(Jl);const t=Jl.x.toFixed(4),e=Jl.y.toFixed(4),n=Jl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function OR(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ao).join(`
`)}function kR(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function BR(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function ao(t){return t!==""}function $0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Y0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const zR=/^[ \t]*#include +<([\w\d./]+)>/gm;function jf(t){return t.replace(zR,HR)}function HR(t,e){const n=We[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return jf(n)}const GR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function q0(t){return t.replace(GR,VR)}function VR(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function K0(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const WR={[vc]:"SHADOWMAP_TYPE_PCF",[so]:"SHADOWMAP_TYPE_VSM"};function jR(t){return WR[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const XR={[ko]:"ENVMAP_MODE_REFRACTION"};function $R(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":XR[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const YR={[Vp]:"ENVMAP_BLENDING_MULTIPLY",[Pw]:"ENVMAP_BLENDING_MIX",[Nw]:"ENVMAP_BLENDING_ADD"};function qR(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":YR[t.combine]||"ENVMAP_BLENDING_NONE"}function KR(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const c=jR(n),l=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=$R(n),d=qR(n),u=OR(n),f=kR(s),g=r.createProgram();let y,_,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(ao).join(`
`),y.length>0&&(y+=`
`),_=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(ao).join(`
`),_.length>0&&(_+=`
`)):(y=[K0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+h:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ao).join(`
`),_=[K0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+h:"",n.envMap?"#define "+d:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==cr?"#define TONE_MAPPING":"",n.toneMapping!==cr?We.tonemapping_pars_fragment:"",n.toneMapping!==cr?UR("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,DR("linearToOutputTexel",n.outputColorSpace),FR(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(ao).join(`
`)),a=jf(a),a=$0(a,n),a=Y0(a,n),o=jf(o),o=$0(o,n),o=Y0(o,n),a=q0(a),o=q0(o),n.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,y=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,_=["#define varying in",n.glslVersion===Yg?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Yg?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+_);const v=p+y+a,S=p+_+o,E=W0(r,r.VERTEX_SHADER,v),M=W0(r,r.FRAGMENT_SHADER,S);r.attachShader(g,E),r.attachShader(g,M),n.index0AttributeName!==void 0?r.bindAttribLocation(g,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function w(C){if(t.debug.checkShaderErrors){const F=r.getProgramInfoLog(g)||"",V=r.getShaderInfoLog(E)||"",z=r.getShaderInfoLog(M)||"",P=F.trim(),W=V.trim(),K=z.trim();let L=!0,O=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(L=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,g,E,M);else{const U=X0(r,E,"vertex"),G=X0(r,M,"fragment");Je("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+P+`
`+U+`
`+G)}else P!==""?Oe("WebGLProgram: Program Info Log:",P):(W===""||K==="")&&(O=!1);O&&(C.diagnostics={runnable:L,programLog:P,vertexShader:{log:W,prefix:y},fragmentShader:{log:K,prefix:_}})}r.deleteShader(E),r.deleteShader(M),x=new wc(r,g),T=BR(r,g)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let I=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=r.getProgramParameter(g,CR)),I},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=PR++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=M,this}let ZR=0;class JR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new QR(e),n.set(e,i)),i}}class QR{constructor(e){this.id=ZR++,this.code=e,this.usedTimes=0}}function eC(t){return t===ws||t===Kc||t===Zc}function tC(t,e,n,i,r,s){const a=new Jp,o=new JR,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,T,I,C,F,V){const z=C.fog,P=F.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,L=e.get(x.envMap||W,K),O=u[x.type];let U=i.precision;x.precision!==null&&(U=i.getMaxPrecision(x.precision),U!==x.precision&&Oe("WebGLProgram.getParameters:",x.precision,"not supported, using",U,"instead."));const G=P.morphAttributes.position||P.morphAttributes.normal||P.morphAttributes.color,Y=G!==void 0?G.length:0;let ie=0;P.morphAttributes.position!==void 0&&(ie=1),P.morphAttributes.normal!==void 0&&(ie=2),P.morphAttributes.color!==void 0&&(ie=3);let Te,q,le,ge;if(O){const xe=Li[O];Te=xe.vertexShader,q=xe.fragmentShader}else{Te=x.vertexShader,q=x.fragmentShader;const xe=o.getVertexShaderStage(x),st=o.getFragmentShaderStage(x);o.update(x,xe,st),le=xe.id,ge=st.id}const Ee=t.getRenderTarget(),ve=t.state.buffers.depth.getReversed(),ke=F.isInstancedMesh===!0,yt=F.isBatchedMesh===!0,Ie=!!x.map,rt=!!x.matcap,ct=!!L,$e=ct&&L.isPMREMTexture===!0,Qt=!!x.aoMap,kt=!!x.lightMap,Cn=!!x.bumpMap&&x.wireframe===!1,St=!!x.normalMap,wi=!!x.displacementMap,Xt=!!x.emissiveMap,Zn=!!x.metalnessMap,Jn=!!x.roughnessMap,Qn=x.anisotropy>0,H=x.clearcoat>0,ei=x.diffuseRoughness>0,_t=x.dispersion>0,vt=x.retroreflectivity>0,_e=x.iridescence>0,Bt=x.sheen>0,Ue=x.transmission>0,Be=Qn&&!!x.anisotropyMap,R=H&&!!x.clearcoatMap,b=H&&!!x.clearcoatNormalMap,X=H&&!!x.clearcoatRoughnessMap,re=ei&&!!x.diffuseRoughnessMap,ne=_e&&!!x.iridescenceMap,ce=_e&&!!x.iridescenceThicknessMap,pe=Bt&&!!x.sheenColorMap,Q=Bt&&!!x.sheenRoughnessMap,ee=!!x.specularMap,de=!!x.specularColorMap,D=!!x.specularIntensityMap,te=Ue&&!!x.transmissionMap,J=Ue&&!!x.thicknessMap,he=!!x.gradientMap,oe=!!x.alphaMap,ue=x.alphaTest>0,Ne=!!x.alphaHash,Ve=!!x.extensions;let ae=cr;x.toneMapped&&(Ee===null||Ee.isXRRenderTarget===!0)&&(ae=t.toneMapping);const De=$e?L.isCompressedCubeTexture?L.image[0].mipmaps:L.mipmaps:null,Ge={shaderID:O,shaderType:x.type,shaderName:x.name,vertexShader:Te,fragmentShader:q,defines:x.defines,customVertexShaderID:le,customFragmentShaderID:ge,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:U,batching:yt,batchingColor:yt&&F._colorsTexture!==null,instancing:ke,instancingColor:ke&&F.instanceColor!==null,instancingMorph:ke&&F.morphTexture!==null,outputColorSpace:Ee===null?t.outputColorSpace:Ee.isXRRenderTarget===!0?Ee.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ie,matcap:rt,envMap:ct,envMapMode:ct&&L.mapping,envMapPMREM:$e,envMapMaxLod:$e?De.length-1:null,envMapSize:$e?De[0].width:null,aoMap:Qt,lightMap:kt,bumpMap:Cn,normalMap:St,displacementMap:wi,emissiveMap:Xt,normalMapObjectSpace:St&&x.normalMapType===Iw,normalMapTangentSpace:St&&x.normalMapType===Jc,packedNormalMap:St&&x.normalMapType===Jc&&eC(x.normalMap.format),metalnessMap:Zn,roughnessMap:Jn,anisotropy:Qn,anisotropyMap:Be,clearcoat:H,clearcoatMap:R,clearcoatNormalMap:b,clearcoatRoughnessMap:X,diffuseRoughness:ei,diffuseRoughnessMap:re,dispersion:_t,retroreflection:vt,iridescence:_e,iridescenceMap:ne,iridescenceThicknessMap:ce,sheen:Bt,sheenColorMap:pe,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:de,specularIntensityMap:D,transmission:Ue,transmissionMap:te,thicknessMap:J,gradientMap:he,opaque:x.transparent===!1&&x.blending===_o&&x.alphaToCoverage===!1,alphaMap:oe,alphaTest:ue,alphaHash:Ne,combine:x.combine,mapUv:Ie&&f(x.map.channel),aoMapUv:Qt&&f(x.aoMap.channel),lightMapUv:kt&&f(x.lightMap.channel),bumpMapUv:Cn&&f(x.bumpMap.channel),normalMapUv:St&&f(x.normalMap.channel),displacementMapUv:wi&&f(x.displacementMap.channel),emissiveMapUv:Xt&&f(x.emissiveMap.channel),metalnessMapUv:Zn&&f(x.metalnessMap.channel),roughnessMapUv:Jn&&f(x.roughnessMap.channel),anisotropyMapUv:Be&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:b&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:ee&&f(x.specularMap.channel),specularColorMapUv:de&&f(x.specularColorMap.channel),specularIntensityMapUv:D&&f(x.specularIntensityMap.channel),transmissionMapUv:te&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:oe&&f(x.alphaMap.channel),vertexTangents:!!P.attributes.tangent&&(St||Qn),vertexNormals:!!P.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!P.attributes.color&&P.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!P.attributes.uv&&(Ie||oe),fog:!!z,useFog:x.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||P.attributes.normal===void 0&&St===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ve,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:P.attributes.position!==void 0,morphTargets:P.morphAttributes.position!==void 0,morphNormals:P.morphAttributes.normal!==void 0,morphColors:P.morphAttributes.color!==void 0,morphTargetsCount:Y,morphTextureStride:ie,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:V.filter(xe=>xe.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:t.shadowMap.enabled&&I.length>0,shadowMapType:t.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ie&&x.map.isVideoTexture===!0&&Ke.getTransfer(x.map.colorSpace)===at,decodeVideoTextureEmissive:Xt&&x.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(x.emissiveMap.colorSpace)===at,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Qi,flipSided:x.side===Tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ve&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&x.extensions.multiDraw===!0||yt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function y(x){const T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(const I in x.defines)T.push(I),T.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(_(T,x),p(T,x),T.push(t.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function _(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function p(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function v(x){const T=u[x.type];let I;if(T){const C=Li[T];I=v1.clone(C.uniforms)}else I=x.uniforms;return I}function S(x,T){let I=h.get(T);return I!==void 0?++I.usedTimes:(I=new KR(t,T,x,r),l.push(I),h.set(T,I)),I}function E(x){if(--x.usedTimes===0){const T=l.indexOf(x);l[T]=l[l.length-1],l.pop(),h.delete(x.cacheKey),x.destroy()}}function M(x){o.remove(x)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:y,getUniforms:v,acquireProgram:S,releaseProgram:E,releaseShaderCache:M,programs:l,dispose:w}}function nC(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,c){t.get(a)[o]=c}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function iC(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function Z0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function J0(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,y,_,p){let v=t[e];return v===void 0?(v={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:y,renderOrder:u.renderOrder,z:_,group:p},t[e]=v):(v.id=u.id,v.object=u,v.geometry=f,v.material=g,v.materialVariant=a(u),v.groupOrder=y,v.renderOrder=u.renderOrder,v.z=_,v.group=p),e++,v}function c(u,f,g,y,_,p,v){v.reversedDepth===!0&&(_=-_);const S=o(u,f,g,y,_,p);g.transmission>0?i.push(S):g.transparent===!0?r.push(S):n.push(S)}function l(u,f,g,y,_,p){const v=o(u,f,g,y,_,p);g.transmission>0?i.unshift(v):g.transparent===!0?r.unshift(v):n.unshift(v)}function h(u,f){n.length>1&&n.sort(u||iC),i.length>1&&i.sort(f||Z0),r.length>1&&r.sort(f||Z0)}function d(){for(let u=e,f=t.length;u<f;u++){const g=t[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:d,sort:h}}function rC(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new J0,t.set(i,[a])):r>=s.length?(a=new J0,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function sC(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new N,color:new Fe};break;case"SpotLight":n={position:new N,direction:new N,color:new Fe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new N,color:new Fe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new N,skyColor:new Fe,groundColor:new Fe};break;case"RectAreaLight":n={color:new Fe,position:new N,halfWidth:new N,halfHeight:new N};break}return t[e.id]=n,n}}}function aC(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Le,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let oC=0;function lC(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function cC(t){const e=new sC,n=aC(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new N);const r=new N,s=new dt,a=new dt;function o(l){let h=0,d=0,u=0;for(let V=0;V<9;V++)i.probe[V].set(0,0,0);let f=0,g=0,y=0,_=0,p=0,v=0,S=0,E=0,M=0,w=0,x=0,T=0,I=0,C=0;l.sort(lC);for(let V=0,z=l.length;V<z;V++){const P=l[V],W=P.color,K=P.intensity,L=P.distance;let O=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===ws?O=P.shadow.map.texture:O=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)h+=W.r*K,d+=W.g*K,u+=W.b*K;else if(P.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(P.sh.coefficients[U],K);C++}else if(P.isSunLight){const U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const G=P.shadow,Y=n.get(P);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize.copy(G.mapSize).multiply(G.getFrameExtents()),i.sunShadow[g]=Y,i.sunShadowMap[g]=O;const ie=G.getViewportCount();for(let Te=0;Te<ie;Te++)i.sunShadowMatrix[y+Te]=G.getMatrix(Te),i.sunShadowCascade[y+Te]=G._cascadeData[Te];y+=ie,g++}i.sun[f]=U,f++}else if(P.isDirectionalLight){const U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){const G=P.shadow,Y=n.get(P);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,i.directionalShadow[_]=Y,i.directionalShadowMap[_]=O,i.directionalShadowMatrix[_]=P.shadow.matrix,M++}i.directional[_]=U,_++}else if(P.isSpotLight){const U=e.get(P);U.position.setFromMatrixPosition(P.matrixWorld),U.color.copy(W).multiplyScalar(K),U.distance=L,U.coneCos=Math.cos(P.angle),U.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),U.decay=P.decay,i.spot[v]=U;const G=P.shadow;if(P.map&&(i.spotLightMap[T]=P.map,T++,G.updateMatrices(P),P.castShadow&&I++),i.spotLightMatrix[v]=G.matrix,P.castShadow){const Y=n.get(P);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,i.spotShadow[v]=Y,i.spotShadowMap[v]=O,x++}v++}else if(P.isRectAreaLight){const U=e.get(P);U.color.copy(W).multiplyScalar(K),U.halfWidth.set(P.width*.5,0,0),U.halfHeight.set(0,P.height*.5,0),i.rectArea[S]=U,S++}else if(P.isPointLight){const U=e.get(P);if(U.color.copy(P.color).multiplyScalar(P.intensity),U.distance=P.distance,U.decay=P.decay,P.castShadow){const G=P.shadow,Y=n.get(P);Y.shadowIntensity=G.intensity,Y.shadowBias=G.bias,Y.shadowNormalBias=G.normalBias,Y.shadowRadius=G.radius,Y.shadowMapSize=G.mapSize,Y.shadowCameraNear=G.camera.near,Y.shadowCameraFar=G.camera.far,i.pointShadow[p]=Y,i.pointShadowMap[p]=O,i.pointShadowMatrix[p]=P.shadow.matrix,w++}i.point[p]=U,p++}else if(P.isHemisphereLight){const U=e.get(P);U.skyColor.copy(P.color).multiplyScalar(K),U.groundColor.copy(P.groundColor).multiplyScalar(K),i.hemi[E]=U,E++}}S>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const F=i.hash;(F.sunLength!==f||F.directionalLength!==_||F.pointLength!==p||F.spotLength!==v||F.rectAreaLength!==S||F.hemiLength!==E||F.numSunShadows!==g||F.numDirectionalShadows!==M||F.numPointShadows!==w||F.numSpotShadows!==x||F.numSpotMaps!==T||F.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=_,i.spot.length=v,i.rectArea.length=S,i.point.length=p,i.hemi.length=E,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+T-I,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=I,i.numLightProbes=C,F.sunLength=f,F.directionalLength=_,F.pointLength=p,F.spotLength=v,F.rectAreaLength=S,F.hemiLength=E,F.numSunShadows=g,F.numDirectionalShadows=M,F.numPointShadows=w,F.numSpotShadows=x,F.numSpotMaps=T,F.numLightProbes=C,i.version=oC++)}function c(l,h){let d=0,u=0,f=0,g=0,y=0,_=0;const p=h.matrixWorldInverse;for(let v=0,S=l.length;v<S;v++){const E=l[v];if(E.isSunLight){const M=i.sun[d];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(p),d++}else if(E.isDirectionalLight){const M=i.directional[u];M.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),u++}else if(E.isSpotLight){const M=i.spot[g];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),g++}else if(E.isRectAreaLight){const M=i.rectArea[y];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),a.identity(),s.copy(E.matrixWorld),s.premultiply(p),a.extractRotation(s),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),y++}else if(E.isPointLight){const M=i.point[f];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),f++}else if(E.isHemisphereLight){const M=i.hemi[_];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(p),_++}}}return{setup:o,setupView:c,state:i}}function Q0(t){const e=new cC(t),n=[],i=[],r=[];function s(d){h.camera=d,n.length=0,i.length=0,r.length=0}function a(d){d.isLightProbeGrid?r.push(d):n.push(d)}function o(d){i.push(d)}function c(){e.setup(n),r.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(n,d)}const h={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function uC(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Q0(t),e.set(r,[o])):s>=a.length?(o=new Q0(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const dC=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,hC=`uniform sampler2D shadow_pass;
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
}`,fC=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],pC=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],e_=new dt,Ja=new N,$d=new N;function mC(t,e,n){let i=new Go;const r=new Le,s=new Le,a=new Tt,o=new E1,c=new w1,l={},h=n.maxTextureSize,d={[Es]:Tn,[Tn]:Es,[Qi]:Qi},u=new _r({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Le},radius:{value:4}},vertexShader:dC,fragmentShader:hC}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new ht;g.setAttribute("position",new bn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const y=new Ft(g,u),_=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=vc;let p=this.type;this.render=function(w,x,T){if(_.enabled===!1||_.autoUpdate===!1&&_.needsUpdate===!1||w.length===0)return;this.type===dw&&(Oe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=vc);const I=t.getRenderTarget(),C=t.getActiveCubeFace(),F=t.getActiveMipmapLevel(),V=t.state;V.setBlending(ga),V.buffers.depth.getReversed()===!0?V.buffers.color.setClear(0,0,0,0):V.buffers.color.setClear(1,1,1,1),V.buffers.depth.setTest(!0),V.setScissorTest(!1);const z=p!==this.type;z&&x.traverse(function(P){P.material&&(Array.isArray(P.material)?P.material.forEach(W=>W.needsUpdate=!0):P.material.needsUpdate=!0)});for(let P=0,W=w.length;P<W;P++){const K=w[P],L=K.shadow;if(L===void 0){Oe("WebGLShadowMap:",K,"has no shadow.");continue}if(L.autoUpdate===!1&&L.needsUpdate===!1)continue;r.copy(L.mapSize);const O=L.getFrameExtents();r.multiply(O),s.copy(L.mapSize),(r.x>h||r.y>h)&&(r.x>h&&(s.x=Math.floor(h/O.x),r.x=s.x*O.x,L.mapSize.x=s.x),r.y>h&&(s.y=Math.floor(h/O.y),r.y=s.y*O.y,L.mapSize.y=s.y));const U=t.state.buffers.depth.getReversed();if(L.camera._reversedDepth=U,L.map===null||z===!0){if(L.map!==null&&(L.map.depthTexture!==null&&(L.map.depthTexture.dispose(),L.map.depthTexture=null),L.map.dispose()),this.type===so){if(K.isPointLight){Oe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}L.map=new ki(r.x,r.y,{format:ws,type:zi,minFilter:In,magFilter:In,generateMipmaps:!1}),L.map.texture.name=K.name+".shadowMap",L.map.depthTexture=new Ra(r.x,r.y,Ii),L.map.depthTexture.name=K.name+".shadowMapDepth",L.map.depthTexture.format=qr,L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=nn,L.map.depthTexture.magFilter=nn}else K.isPointLight?(L.map=new rm(r.x),L.map.depthTexture=new _y(r.x,Bi)):(L.map=new ki(r.x,r.y),L.map.depthTexture=new Ra(r.x,r.y,Bi)),L.map.depthTexture.name=K.name+".shadowMap",L.map.depthTexture.format=qr,this.type===vc?(L.map.depthTexture.compareFunction=U?sy:ry,L.map.depthTexture.minFilter=In,L.map.depthTexture.magFilter=In):(L.map.depthTexture.compareFunction=null,L.map.depthTexture.minFilter=nn,L.map.depthTexture.magFilter=nn);L.camera.updateProjectionMatrix()}L.map.isWebGLCubeRenderTarget!==!0&&(L.map.width!==r.x||L.map.height!==r.y)&&L.map.setSize(r.x,r.y);const G=L.map.isWebGLCubeRenderTarget?6:L.getViewportCount();K.isPointLight!==!0&&L.updateMatrices(K,T);const Y=L.camera.layers.mask&4294967294?L.camera.layers:T.layers;for(let ie=0;ie<G;ie++){const Te=L.getCamera(ie);if(K.isPointLight){const q=L.camera,le=L.matrix,ge=K.distance||q.far;ge!==q.far&&(q.far=ge,q.updateProjectionMatrix()),Ja.setFromMatrixPosition(K.matrixWorld),q.position.copy(Ja),$d.copy(q.position),$d.add(fC[ie]),q.up.copy(pC[ie]),q.lookAt($d),q.updateMatrixWorld(),le.makeTranslation(-Ja.x,-Ja.y,-Ja.z),e_.multiplyMatrices(q.projectionMatrix,q.matrixWorldInverse),L._frustum.setFromProjectionMatrix(e_,q.coordinateSystem,q.reversedDepth)}if(L.map.isWebGLCubeRenderTarget)t.setRenderTarget(L.map,ie),t.clear();else{ie===0&&(t.setRenderTarget(L.map),t.clear());const q=L.getViewport(ie);a.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),V.viewport(a)}i=L.getFrustum(ie),E(x,T,Te,K,Y,this.type)}L.isPointLightShadow!==!0&&this.type===so&&v(L,T),L.needsUpdate=!1}p=this.type,_.needsUpdate=!1,t.setRenderTarget(I,C,F)};function v(w,x){const T=e.update(y);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new ki(r.x,r.y,{format:ws,type:zi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(x,null,T,u,y,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(x,null,T,f,y,null)}function S(w,x,T,I){let C=null;const F=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)C=F;else if(C=T.isPointLight===!0?c:o,t.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const V=C.uuid,z=x.uuid;let P=l[V];P===void 0&&(P={},l[V]=P);let W=P[z];W===void 0&&(W=C.clone(),P[z]=W,x.addEventListener("dispose",M)),C=W}if(C.visible=x.visible,C.wireframe=x.wireframe,I===so?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:d[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const V=t.properties.get(C);V.light=T}return C}function E(w,x,T,I,C,F){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&F===so)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);const P=e.update(w),W=w.material;if(Array.isArray(W)){const K=P.groups;for(let L=0,O=K.length;L<O;L++){const U=K[L],G=W[U.materialIndex];if(G&&G.visible){const Y=S(w,G,I,F);w.onBeforeShadow(t,w,x,T,P,Y,U),t.renderBufferDirect(T,null,P,Y,w,U),w.onAfterShadow(t,w,x,T,P,Y,U)}}}else if(W.visible){const K=S(w,W,I,F);w.onBeforeShadow(t,w,x,T,P,K,null),t.renderBufferDirect(T,null,P,K,w,null),w.onAfterShadow(t,w,x,T,P,K,null)}}const z=w.children;for(let P=0,W=z.length;P<W;P++)E(z[P],x,T,I,C,F)}function M(w){w.target.removeEventListener("dispose",M);for(const T in l){const I=l[T],C=w.target.uuid;C in I&&(I[C].dispose(),delete I[C])}}}function gC(t,e){function n(){let D=!1;const te=new Tt;let J=null;const he=new Tt(0,0,0,0);return{setMask:function(oe){J!==oe&&!D&&(t.colorMask(oe,oe,oe,oe),J=oe)},setLocked:function(oe){D=oe},setClear:function(oe,ue,Ne,Ve,ae){ae===!0&&(oe*=Ve,ue*=Ve,Ne*=Ve),te.set(oe,ue,Ne,Ve),he.equals(te)===!1&&(t.clearColor(oe,ue,Ne,Ve),he.copy(te))},reset:function(){D=!1,J=null,he.set(-1,0,0,0)}}}function i(){let D=!1,te=!1,J=null,he=null,oe=null;return{setReversed:function(ue){if(te!==ue){const Ne=e.get("EXT_clip_control");ue?Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.ZERO_TO_ONE_EXT):Ne.clipControlEXT(Ne.LOWER_LEFT_EXT,Ne.NEGATIVE_ONE_TO_ONE_EXT),te=ue;const Ve=oe;oe=null,this.setClear(Ve)}},getReversed:function(){return te},setTest:function(ue){ue?ve(t.DEPTH_TEST):ke(t.DEPTH_TEST)},setMask:function(ue){J!==ue&&!D&&(t.depthMask(ue),J=ue)},setFunc:function(ue){if(te&&(ue=Ww[ue]),he!==ue){switch(ue){case tf:t.depthFunc(t.NEVER);break;case nf:t.depthFunc(t.ALWAYS);break;case rf:t.depthFunc(t.LESS);break;case Oo:t.depthFunc(t.LEQUAL);break;case sf:t.depthFunc(t.EQUAL);break;case af:t.depthFunc(t.GEQUAL);break;case of:t.depthFunc(t.GREATER);break;case lf:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}he=ue}},setLocked:function(ue){D=ue},setClear:function(ue){oe!==ue&&(oe=ue,te&&(ue=1-ue),t.clearDepth(ue))},reset:function(){D=!1,J=null,he=null,oe=null,te=!1}}}function r(){let D=!1,te=null,J=null,he=null,oe=null,ue=null,Ne=null,Ve=null,ae=null;return{setTest:function(De){D||(De?ve(t.STENCIL_TEST):ke(t.STENCIL_TEST))},setMask:function(De){te!==De&&!D&&(t.stencilMask(De),te=De)},setFunc:function(De,Ge,xe){(J!==De||he!==Ge||oe!==xe)&&(t.stencilFunc(De,Ge,xe),J=De,he=Ge,oe=xe)},setOp:function(De,Ge,xe){(ue!==De||Ne!==Ge||Ve!==xe)&&(t.stencilOp(De,Ge,xe),ue=De,Ne=Ge,Ve=xe)},setLocked:function(De){D=De},setClear:function(De){ae!==De&&(t.clearStencil(De),ae=De)},reset:function(){D=!1,te=null,J=null,he=null,oe=null,ue=null,Ne=null,Ve=null,ae=null}}}const s=new n,a=new i,o=new r;let c={};const l=new WeakMap;let h={},d={},u={},f=new WeakMap,g=[],y=null,_=!1,p=null,v=null,S=null,E=null,M=null,w=null,x=null,T=new Fe(0,0,0),I=0,C=!1,F=null,V=null,z=null,P=null,W=null;const K=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let L=!1,O=0;const U=t.getParameter(t.VERSION);U.indexOf("WebGL")!==-1?(O=parseFloat(/^WebGL (\d)/.exec(U)[1]),L=O>=1):U.indexOf("OpenGL ES")!==-1&&(O=parseFloat(/^OpenGL ES (\d)/.exec(U)[1]),L=O>=2);let G=null,Y={};const ie=t.getParameter(t.SCISSOR_BOX),Te=t.getParameter(t.VIEWPORT),q=new Tt().fromArray(ie),le=new Tt().fromArray(Te);function ge(D,te,J,he){const oe=new Uint8Array(4),ue=t.createTexture();t.bindTexture(D,ue),t.texParameteri(D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(D,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Ne=0;Ne<J;Ne++)D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY?t.texImage3D(te,0,t.RGBA,1,1,he,0,t.RGBA,t.UNSIGNED_BYTE,oe):t.texImage2D(te+Ne,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,oe);return ue}const Ee={};Ee[t.TEXTURE_2D]=ge(t.TEXTURE_2D,t.TEXTURE_2D,1),Ee[t.TEXTURE_CUBE_MAP]=ge(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ee[t.TEXTURE_2D_ARRAY]=ge(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ee[t.TEXTURE_3D]=ge(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ve(t.DEPTH_TEST),a.setFunc(Oo),Cn(!1),St(jg),ve(t.CULL_FACE),Qt(ga);function ve(D){h[D]!==!0&&(t.enable(D),h[D]=!0)}function ke(D){h[D]!==!1&&(t.disable(D),h[D]=!1)}function yt(D,te){return u[D]!==te?(t.bindFramebuffer(D,te),u[D]=te,D===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=te),D===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=te),!0):!1}function Ie(D,te){let J=g,he=!1;if(D){J=f.get(te),J===void 0&&(J=[],f.set(te,J));const oe=D.textures;if(J.length!==oe.length||J[0]!==t.COLOR_ATTACHMENT0){for(let ue=0,Ne=oe.length;ue<Ne;ue++)J[ue]=t.COLOR_ATTACHMENT0+ue;J.length=oe.length,he=!0}}else J[0]!==t.BACK&&(J[0]=t.BACK,he=!0);he&&t.drawBuffers(J)}function rt(D){return y!==D?(t.useProgram(D),y=D,!0):!1}const ct={[Ys]:t.FUNC_ADD,[fw]:t.FUNC_SUBTRACT,[pw]:t.FUNC_REVERSE_SUBTRACT};ct[mw]=t.MIN,ct[gw]=t.MAX;const $e={[_w]:t.ZERO,[vw]:t.ONE,[xw]:t.SRC_COLOR,[Gx]:t.SRC_ALPHA,[Tw]:t.SRC_ALPHA_SATURATE,[Ew]:t.DST_COLOR,[Sw]:t.DST_ALPHA,[yw]:t.ONE_MINUS_SRC_COLOR,[Vx]:t.ONE_MINUS_SRC_ALPHA,[ww]:t.ONE_MINUS_DST_COLOR,[Mw]:t.ONE_MINUS_DST_ALPHA,[bw]:t.CONSTANT_COLOR,[Aw]:t.ONE_MINUS_CONSTANT_COLOR,[Rw]:t.CONSTANT_ALPHA,[Cw]:t.ONE_MINUS_CONSTANT_ALPHA};function Qt(D,te,J,he,oe,ue,Ne,Ve,ae,De){if(D===ga){_===!0&&(ke(t.BLEND),_=!1);return}if(_===!1&&(ve(t.BLEND),_=!0),D!==hw){if(D!==p||De!==C){if((v!==Ys||M!==Ys)&&(t.blendEquation(t.FUNC_ADD),v=Ys,M=Ys),De)switch(D){case _o:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ef:t.blendFunc(t.ONE,t.ONE);break;case Xg:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case $g:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Je("WebGLState: Invalid blending: ",D);break}else switch(D){case _o:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case ef:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Xg:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case $g:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",D);break}S=null,E=null,w=null,x=null,T.set(0,0,0),I=0,p=D,C=De}return}oe=oe||te,ue=ue||J,Ne=Ne||he,(te!==v||oe!==M)&&(t.blendEquationSeparate(ct[te],ct[oe]),v=te,M=oe),(J!==S||he!==E||ue!==w||Ne!==x)&&(t.blendFuncSeparate($e[J],$e[he],$e[ue],$e[Ne]),S=J,E=he,w=ue,x=Ne),(Ve.equals(T)===!1||ae!==I)&&(t.blendColor(Ve.r,Ve.g,Ve.b,ae),T.copy(Ve),I=ae),p=D,C=!1}function kt(D,te){D.side===Qi?ke(t.CULL_FACE):ve(t.CULL_FACE);let J=D.side===Tn;te&&(J=!J),Cn(J),D.blending===_o&&D.transparent===!1?Qt(ga):Qt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);const he=D.stencilWrite;o.setTest(he),he&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Xt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ve(t.SAMPLE_ALPHA_TO_COVERAGE):ke(t.SAMPLE_ALPHA_TO_COVERAGE)}function Cn(D){F!==D&&(D?t.frontFace(t.CW):t.frontFace(t.CCW),F=D)}function St(D){D!==cw?(ve(t.CULL_FACE),D!==V&&(D===jg?t.cullFace(t.BACK):D===uw?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):ke(t.CULL_FACE),V=D}function wi(D){D!==z&&(L&&t.lineWidth(D),z=D)}function Xt(D,te,J){D?(ve(t.POLYGON_OFFSET_FILL),(P!==te||W!==J)&&(P=te,W=J,a.getReversed()&&(te=-te,J=-J),t.polygonOffset(te,J))):ke(t.POLYGON_OFFSET_FILL)}function Zn(D){D?ve(t.SCISSOR_TEST):ke(t.SCISSOR_TEST)}function Jn(D){D===void 0&&(D=t.TEXTURE0+K-1),G!==D&&(t.activeTexture(D),G=D)}function Qn(D,te,J){J===void 0&&(G===null?J=t.TEXTURE0+K-1:J=G);let he=Y[J];he===void 0&&(he={type:void 0,texture:void 0},Y[J]=he),(he.type!==D||he.texture!==te)&&(G!==J&&(t.activeTexture(J),G=J),t.bindTexture(D,te||Ee[D]),he.type=D,he.texture=te)}function H(){const D=Y[G];D!==void 0&&D.type!==void 0&&(t.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ei(){try{t.compressedTexImage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function _t(){try{t.compressedTexImage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function vt(){try{t.texSubImage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function _e(){try{t.texSubImage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function Bt(){try{t.compressedTexSubImage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function Ue(){try{t.compressedTexSubImage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function Be(){try{t.texStorage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function R(){try{t.texStorage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function b(){try{t.texImage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function X(){try{t.texImage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function re(D){return d[D]!==void 0?d[D]:t.getParameter(D)}function ne(D,te){d[D]!==te&&(t.pixelStorei(D,te),d[D]=te)}function ce(D){q.equals(D)===!1&&(t.scissor(D.x,D.y,D.z,D.w),q.copy(D))}function pe(D){le.equals(D)===!1&&(t.viewport(D.x,D.y,D.z,D.w),le.copy(D))}function Q(D,te){let J=l.get(te);J===void 0&&(J=new WeakMap,l.set(te,J));let he=J.get(D);he===void 0&&(he=t.getUniformBlockIndex(te,D.name),t.uniformBlockBinding(te,he,he),J.set(D,he))}function ee(D,te,J){const oe=l.get(te).get(D);c[oe]!==J&&(t.bindBufferBase(t.UNIFORM_BUFFER,oe,J),c[oe]=J)}function de(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),h={},d={},G=null,Y={},u={},c={},f=new WeakMap,g=[],y=null,_=!1,p=null,v=null,S=null,E=null,M=null,w=null,x=null,T=new Fe(0,0,0),I=0,C=!1,F=null,V=null,z=null,P=null,W=null,q.set(0,0,t.canvas.width,t.canvas.height),le.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ve,disable:ke,bindFramebuffer:yt,drawBuffers:Ie,useProgram:rt,setBlending:Qt,setMaterial:kt,setFlipSided:Cn,setCullFace:St,setLineWidth:wi,setPolygonOffset:Xt,setScissorTest:Zn,activeTexture:Jn,bindTexture:Qn,unbindTexture:H,compressedTexImage2D:ei,compressedTexImage3D:_t,texImage2D:b,texImage3D:X,pixelStorei:ne,getParameter:re,updateUBOMapping:Q,uniformBlockBinding:ee,texStorage2D:Be,texStorage3D:R,texSubImage2D:vt,texSubImage3D:_e,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Ue,scissor:ce,viewport:pe,reset:de}}function _C(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Le,h=new WeakMap,d=new Set;let u;const f=new WeakMap,g=new Set,y=new FinalizationRegistry(R=>g.delete(R));let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,b){return _?new OffscreenCanvas(R,b):tu("canvas")}function v(R,b,X){let re=1;const ne=Be(R);if((ne.width>X||ne.height>X)&&(re=X/Math.max(ne.width,ne.height)),re<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ce=Math.floor(re*ne.width),pe=Math.floor(re*ne.height);u===void 0&&(u=p(ce,pe));const Q=b?p(ce,pe):u;return Q.width=ce,Q.height=pe,Q.getContext("2d").drawImage(R,0,0,ce,pe),Oe("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ce+"x"+pe+")."),Q}else return"data"in R&&Oe("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function S(R){return R.generateMipmaps}function E(R){t.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?t.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function w(R,b,X,re,ne,ce=!1){if(R!==null){if(t[R]!==void 0)return t[R];Oe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pe;re&&(pe=e.get("EXT_texture_norm16"),pe||Oe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=b;if(b===t.RED&&(X===t.FLOAT&&(Q=t.R32F),X===t.HALF_FLOAT&&(Q=t.R16F),X===t.UNSIGNED_BYTE&&(Q=t.R8),X===t.UNSIGNED_SHORT&&pe&&(Q=pe.R16_EXT),X===t.SHORT&&pe&&(Q=pe.R16_SNORM_EXT)),b===t.RED_INTEGER&&(X===t.UNSIGNED_BYTE&&(Q=t.R8UI),X===t.UNSIGNED_SHORT&&(Q=t.R16UI),X===t.UNSIGNED_INT&&(Q=t.R32UI),X===t.BYTE&&(Q=t.R8I),X===t.SHORT&&(Q=t.R16I),X===t.INT&&(Q=t.R32I)),b===t.RG&&(X===t.FLOAT&&(Q=t.RG32F),X===t.HALF_FLOAT&&(Q=t.RG16F),X===t.UNSIGNED_BYTE&&(Q=t.RG8),X===t.UNSIGNED_SHORT&&pe&&(Q=pe.RG16_EXT),X===t.SHORT&&pe&&(Q=pe.RG16_SNORM_EXT)),b===t.RG_INTEGER&&(X===t.UNSIGNED_BYTE&&(Q=t.RG8UI),X===t.UNSIGNED_SHORT&&(Q=t.RG16UI),X===t.UNSIGNED_INT&&(Q=t.RG32UI),X===t.BYTE&&(Q=t.RG8I),X===t.SHORT&&(Q=t.RG16I),X===t.INT&&(Q=t.RG32I)),b===t.RGB_INTEGER&&(X===t.UNSIGNED_BYTE&&(Q=t.RGB8UI),X===t.UNSIGNED_SHORT&&(Q=t.RGB16UI),X===t.UNSIGNED_INT&&(Q=t.RGB32UI),X===t.BYTE&&(Q=t.RGB8I),X===t.SHORT&&(Q=t.RGB16I),X===t.INT&&(Q=t.RGB32I)),b===t.RGBA_INTEGER&&(X===t.UNSIGNED_BYTE&&(Q=t.RGBA8UI),X===t.UNSIGNED_SHORT&&(Q=t.RGBA16UI),X===t.UNSIGNED_INT&&(Q=t.RGBA32UI),X===t.BYTE&&(Q=t.RGBA8I),X===t.SHORT&&(Q=t.RGBA16I),X===t.INT&&(Q=t.RGBA32I)),b===t.RGB&&(X===t.UNSIGNED_SHORT&&pe&&(Q=pe.RGB16_EXT),X===t.SHORT&&pe&&(Q=pe.RGB16_SNORM_EXT),X===t.UNSIGNED_INT_5_9_9_9_REV&&(Q=t.RGB9_E5),X===t.UNSIGNED_INT_10F_11F_11F_REV&&(Q=t.R11F_G11F_B10F)),b===t.RGBA){const ee=ce?eu:Ke.getTransfer(ne);X===t.FLOAT&&(Q=t.RGBA32F),X===t.HALF_FLOAT&&(Q=t.RGBA16F),X===t.UNSIGNED_BYTE&&(Q=ee===at?t.SRGB8_ALPHA8:t.RGBA8),X===t.UNSIGNED_SHORT&&pe&&(Q=pe.RGBA16_EXT),X===t.SHORT&&pe&&(Q=pe.RGBA16_SNORM_EXT),X===t.UNSIGNED_SHORT_4_4_4_4&&(Q=t.RGBA4),X===t.UNSIGNED_SHORT_5_5_5_1&&(Q=t.RGB5_A1)}return(Q===t.R16F||Q===t.R32F||Q===t.RG16F||Q===t.RG32F||Q===t.RGBA16F||Q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(R,b){let X;return R?b===null||b===Bi||b===Aa?X=t.DEPTH24_STENCIL8:b===Ii?X=t.DEPTH32F_STENCIL8:b===Bo&&(X=t.DEPTH24_STENCIL8,Oe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===Bi||b===Aa?X=t.DEPTH_COMPONENT24:b===Ii?X=t.DEPTH_COMPONENT32F:b===Bo&&(X=t.DEPTH_COMPONENT16),X}function T(R,b){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==nn&&R.minFilter!==In?Math.log2(Math.max(b.width,b.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?b.mipmaps.length:1}function I(R){const b=new WeakRef(R);i.get(R).__ref=b,g.add(b),y.register(R,b,b)}function C(R){const b=i.get(R).__ref;b!==void 0&&(g.delete(b),y.unregister(b))}function F(R){z(R.target)}function V(R){P(R.target)}function z(R){R.removeEventListener("dispose",F),C(R),K(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&d.delete(R)}function P(R){R.removeEventListener("dispose",V),C(R),O(R)}function W(){for(const R of g){const b=R.deref();b!==void 0&&(b.isRenderTarget===!0?P(b):z(b))}g.clear(),d.clear()}function K(R){const b=i.get(R);if(b.__webglInit===void 0)return;const X=R.source,re=f.get(X);if(re){const ne=re[b.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&L(R),Object.keys(re).length===0&&f.delete(X)}i.remove(R)}function L(R){const b=i.get(R);t.deleteTexture(b.__webglTexture);const X=R.source,re=f.get(X);delete re[b.__cacheKey],a.memory.textures--}function O(R){const b=i.get(R);b.__depthDisposeCallback&&b.__depthDisposeCallback();const X=R.depthTexture;if(X&&X.renderTarget===R&&z(X),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(b.__webglFramebuffer[ne]))for(let ce=0;ce<b.__webglFramebuffer[ne].length;ce++)t.deleteFramebuffer(b.__webglFramebuffer[ne][ce]);else t.deleteFramebuffer(b.__webglFramebuffer[ne]);b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer[ne])}else{if(Array.isArray(b.__webglFramebuffer))for(let ne=0;ne<b.__webglFramebuffer.length;ne++)t.deleteFramebuffer(b.__webglFramebuffer[ne]);else t.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&t.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&t.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let ne=0;ne<b.__webglColorRenderbuffer.length;ne++)b.__webglColorRenderbuffer[ne]&&t.deleteRenderbuffer(b.__webglColorRenderbuffer[ne]);b.__webglDepthRenderbuffer&&t.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const re=R.textures;for(let ne=0,ce=re.length;ne<ce;ne++){const pe=i.get(re[ne]);pe.__webglTexture&&(t.deleteTexture(pe.__webglTexture),a.memory.textures--),i.remove(re[ne])}i.remove(R)}let U=0;function G(){U=0}function Y(){return U}function ie(R){U=R}function Te(){const R=U;return R>=r.maxTextures&&Oe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),U+=1,R}function q(R){const b=[];return b.push(R.wrapS),b.push(R.wrapT),b.push(R.wrapR||0),b.push(R.magFilter),b.push(R.minFilter),b.push(R.anisotropy),b.push(R.internalFormat),b.push(R.format),b.push(R.type),b.push(R.generateMipmaps),b.push(R.mipmapsAutoUpdate),b.push(R.premultiplyAlpha),b.push(R.flipY),b.push(R.unpackAlignment),b.push(R.colorSpace),b.join()}function le(R,b){const X=i.get(R);if(R.isVideoTexture&&Bt(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){const re=R.image;if(re===null)Oe("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Oe("WebGLRenderer: Texture marked for update but image is incomplete");else{kt(X,R,b);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,X.__webglTexture,t.TEXTURE0+b)}function ge(R,b){const X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){kt(X,R,b);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,X.__webglTexture,t.TEXTURE0+b)}function Ee(R,b){const X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){kt(X,R,b);return}n.bindTexture(t.TEXTURE_3D,X.__webglTexture,t.TEXTURE0+b)}function ve(R,b){const X=i.get(R);if(R.version>0&&X.__version!==R.version){Cn(X,R,b);return}n.bindTexture(t.TEXTURE_CUBE_MAP,X.__webglTexture,t.TEXTURE0+b)}const ke={[cf]:t.REPEAT,[rr]:t.CLAMP_TO_EDGE,[uf]:t.MIRRORED_REPEAT},yt={[nn]:t.NEAREST,[Lw]:t.NEAREST_MIPMAP_NEAREST,[yl]:t.NEAREST_MIPMAP_LINEAR,[In]:t.LINEAR,[vd]:t.LINEAR_MIPMAP_NEAREST,[Ur]:t.LINEAR_MIPMAP_LINEAR},Ie={[Fw]:t.NEVER,[ay]:t.ALWAYS,[Ow]:t.LESS,[ry]:t.LEQUAL,[kw]:t.EQUAL,[sy]:t.GEQUAL,[Bw]:t.GREATER,[zw]:t.NOTEQUAL};function rt(R,b){if(b.type===Ii&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===In||b.magFilter===vd||b.magFilter===yl||b.magFilter===Ur||b.minFilter===In||b.minFilter===vd||b.minFilter===yl||b.minFilter===Ur)&&Oe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(R,t.TEXTURE_WRAP_S,ke[b.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,ke[b.wrapT]),(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)&&t.texParameteri(R,t.TEXTURE_WRAP_R,ke[b.wrapR]),t.texParameteri(R,t.TEXTURE_MAG_FILTER,yt[b.magFilter]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,yt[b.minFilter]),b.compareFunction&&(t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,Ie[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===nn||b.minFilter!==yl&&b.minFilter!==Ur||b.type===Ii&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");t.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function ct(R,b){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,b.addEventListener("dispose",F),I(b));const re=b.source;let ne=f.get(re);ne===void 0&&(ne={},f.set(re,ne));const ce=q(b);if(ce!==R.__cacheKey){ne[ce]===void 0&&(ne[ce]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ne[ce].usedTimes++;const pe=ne[R.__cacheKey];pe!==void 0&&(ne[R.__cacheKey].usedTimes--,pe.usedTimes===0&&L(b)),R.__cacheKey=ce,R.__webglTexture=ne[ce].texture}return X}function $e(R,b,X){return Math.floor(Math.floor(R/X)/b)}function Qt(R,b,X,re){const ce=R.updateRanges;if(ce.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,b.width,b.height,X,re,b.data);else{ce.sort((D,te)=>D.start-te.start);let pe=0;for(let D=1;D<ce.length;D++){const te=ce[pe],J=ce[D],he=te.start+te.count,oe=$e(J.start,b.width,4),ue=$e(te.start,b.width,4);J.start<=he+1&&oe===ue&&$e(J.start+J.count-1,b.width,4)===oe?te.count=Math.max(te.count,J.start+J.count-te.start):(++pe,ce[pe]=J)}ce.length=pe+1;const Q=n.getParameter(t.UNPACK_ROW_LENGTH),ee=n.getParameter(t.UNPACK_SKIP_PIXELS),de=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,b.width);for(let D=0,te=ce.length;D<te;D++){const J=ce[D],he=Math.floor(J.start/4),oe=Math.ceil(J.count/4),ue=he%b.width,Ne=Math.floor(he/b.width),Ve=oe,ae=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,ue),n.pixelStorei(t.UNPACK_SKIP_ROWS,Ne),n.texSubImage2D(t.TEXTURE_2D,0,ue,Ne,Ve,ae,X,re,b.data)}R.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Q),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(t.UNPACK_SKIP_ROWS,de)}}function kt(R,b,X){let re=t.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(re=t.TEXTURE_2D_ARRAY),b.isData3DTexture&&(re=t.TEXTURE_3D);const ne=ct(R,b),ce=b.source;n.bindTexture(re,R.__webglTexture,t.TEXTURE0+X);const pe=i.get(ce);if(ce.version!==pe.__version||ne===!0){if(n.activeTexture(t.TEXTURE0+X),(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)===!1){const ae=Ke.getPrimaries(Ke.workingColorSpace),De=b.colorSpace===Lr?null:Ke.getPrimaries(b.colorSpace),Ge=b.colorSpace===Lr||ae===De?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment);let ee=v(b.image,!1,r.maxTextureSize);ee=Ue(b,ee);const de=s.convert(b.format,b.colorSpace),D=s.convert(b.type);let te=w(b.internalFormat,de,D,b.normalized,b.colorSpace,b.isVideoTexture);rt(re,b);let J;const he=b.mipmaps,oe=b.isVideoTexture!==!0,ue=pe.__version===void 0||ne===!0,Ne=ce.dataReady,Ve=T(b,ee);if(b.isDepthTexture)te=x(b.format===Fr,b.type),ue&&(oe?n.texStorage2D(t.TEXTURE_2D,1,te,ee.width,ee.height):n.texImage2D(t.TEXTURE_2D,0,te,ee.width,ee.height,0,de,D,null));else if(b.isDataTexture)if(he.length>0){oe&&ue&&n.texStorage2D(t.TEXTURE_2D,Ve,te,he[0].width,he[0].height);for(let ae=0,De=he.length;ae<De;ae++)J=he[ae],oe?Ne&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,J.width,J.height,de,D,J.data):n.texImage2D(t.TEXTURE_2D,ae,te,J.width,J.height,0,de,D,J.data);b.generateMipmaps=!1}else oe?(ue&&n.texStorage2D(t.TEXTURE_2D,Ve,te,ee.width,ee.height),Ne&&Qt(b,ee,de,D)):n.texImage2D(t.TEXTURE_2D,0,te,ee.width,ee.height,0,de,D,ee.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){oe&&ue&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ve,te,he[0].width,he[0].height,ee.depth);for(let ae=0,De=he.length;ae<De;ae++)if(J=he[ae],b.format!==Ui)if(de!==null)if(oe){if(Ne)if(b.layerUpdates.size>0){const Ge=D0(J.width,J.height,b.format,b.type);for(const xe of b.layerUpdates){const st=J.data.subarray(xe*Ge/J.data.BYTES_PER_ELEMENT,(xe+1)*Ge/J.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,xe,J.width,J.height,1,de,st)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,J.width,J.height,ee.depth,de,J.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ae,te,J.width,J.height,ee.depth,0,J.data,0,0);else Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Ne&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,J.width,J.height,ee.depth,de,D,J.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ae,te,J.width,J.height,ee.depth,0,de,D,J.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{oe&&ue&&n.texStorage2D(t.TEXTURE_2D,Ve,te,he[0].width,he[0].height);for(let ae=0,De=he.length;ae<De;ae++)J=he[ae],b.format!==Ui?de!==null?oe?Ne&&n.compressedTexSubImage2D(t.TEXTURE_2D,ae,0,0,J.width,J.height,de,J.data):n.compressedTexImage2D(t.TEXTURE_2D,ae,te,J.width,J.height,0,J.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Ne&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,J.width,J.height,de,D,J.data):n.texImage2D(t.TEXTURE_2D,ae,te,J.width,J.height,0,de,D,J.data)}else if(b.isDataArrayTexture)if(oe){if(ue&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ve,te,ee.width,ee.height,ee.depth),Ne)if(b.layerUpdates.size>0){const ae=D0(ee.width,ee.height,b.format,b.type);for(const De of b.layerUpdates){const Ge=ee.data.subarray(De*ae/ee.data.BYTES_PER_ELEMENT,(De+1)*ae/ee.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,De,ee.width,ee.height,1,de,D,Ge)}b.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,de,D,ee.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,de,D,ee.data);else if(b.isData3DTexture)oe?(ue&&n.texStorage3D(t.TEXTURE_3D,Ve,te,ee.width,ee.height,ee.depth),Ne&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,de,D,ee.data)):n.texImage3D(t.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,de,D,ee.data);else if(b.isFramebufferTexture){if(ue)if(oe)n.texStorage2D(t.TEXTURE_2D,Ve,te,ee.width,ee.height);else{let ae=ee.width,De=ee.height;for(let Ge=0;Ge<Ve;Ge++)n.texImage2D(t.TEXTURE_2D,Ge,te,ae,De,0,de,D,null),ae>>=1,De>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in t){const ae=t.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),ee.parentNode!==ae){ae.appendChild(ee),d.add(b),ae.onpaint=De=>{const Ge=De.changedElements;for(const xe of d)Ge.includes(xe.image)&&(xe.needsUpdate=!0)},ae.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,ee);else{const Ge=t.RGBA,xe=t.RGBA,st=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Ge,xe,st,ee)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(he.length>0){if(oe&&ue){const ae=Be(he[0]);n.texStorage2D(t.TEXTURE_2D,Ve,te,ae.width,ae.height)}for(let ae=0,De=he.length;ae<De;ae++)J=he[ae],oe?Ne&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,de,D,J):n.texImage2D(t.TEXTURE_2D,ae,te,de,D,J);b.generateMipmaps=!1}else if(oe){if(ue){const ae=Be(ee);n.texStorage2D(t.TEXTURE_2D,Ve,te,ae.width,ae.height)}Ne&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,de,D,ee)}else n.texImage2D(t.TEXTURE_2D,0,te,de,D,ee);S(b)&&b.mipmapsAutoUpdate===!0&&E(re),pe.__version=ce.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function Cn(R,b,X){if(b.image.length!==6)return;const re=ct(R,b),ne=b.source;n.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+X);const ce=i.get(ne);if(ne.version!==ce.__version||re===!0){n.activeTexture(t.TEXTURE0+X);const pe=Ke.getPrimaries(Ke.workingColorSpace),Q=b.colorSpace===Lr?null:Ke.getPrimaries(b.colorSpace),ee=b.colorSpace===Lr||pe===Q?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,b.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,b.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const de=b.isCompressedTexture||b.image[0].isCompressedTexture,D=b.image[0]&&b.image[0].isDataTexture,te=[];for(let xe=0;xe<6;xe++)!de&&!D?te[xe]=v(b.image[xe],!0,r.maxCubemapSize):te[xe]=D?b.image[xe].image:b.image[xe],te[xe]=Ue(b,te[xe]);const J=te[0],he=s.convert(b.format,b.colorSpace),oe=s.convert(b.type);let ue=w(b.internalFormat,he,oe,b.normalized,b.colorSpace);const Ne=b.isVideoTexture!==!0,Ve=ce.__version===void 0||re===!0,ae=ne.dataReady;let De=T(b,J);rt(t.TEXTURE_CUBE_MAP,b);let Ge;if(b.isDepthTexture){if(ue=x(b.format===Fr,b.type),Ve)if(Ne)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,ue,J.width,J.height);else for(let xe=0;xe<6;xe++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ue,J.width,J.height,0,he,oe,null)}else if(de){Ne&&Ve&&n.texStorage2D(t.TEXTURE_CUBE_MAP,De,ue,J.width,J.height);for(let xe=0;xe<6;xe++){Ge=te[xe].mipmaps;for(let st=0;st<Ge.length;st++){const $t=Ge[st];b.format!==Ui?he!==null?Ne?ae&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st,0,0,$t.width,$t.height,he,$t.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st,ue,$t.width,$t.height,0,$t.data):Oe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ne?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st,0,0,$t.width,$t.height,he,oe,$t.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st,ue,$t.width,$t.height,0,he,oe,$t.data)}}}else{if(Ge=b.mipmaps,Ne&&Ve){Ge.length>0&&De++;const xe=Be(te[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,De,ue,xe.width,xe.height)}for(let xe=0;xe<6;xe++)if(D){Ne?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,te[xe].width,te[xe].height,he,oe,te[xe].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ue,te[xe].width,te[xe].height,0,he,oe,te[xe].data);for(let st=0;st<Ge.length;st++){const xr=Ge[st].image[xe].image;Ne?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st+1,0,0,xr.width,xr.height,he,oe,xr.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st+1,ue,xr.width,xr.height,0,he,oe,xr.data)}}else{Ne?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,0,0,he,oe,te[xe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,0,ue,he,oe,te[xe]);for(let st=0;st<Ge.length;st++){const $t=Ge[st];Ne?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st+1,0,0,he,oe,$t.image[xe]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+xe,st+1,ue,he,oe,$t.image[xe])}}}S(b)&&b.mipmapsAutoUpdate===!0&&E(t.TEXTURE_CUBE_MAP),ce.__version=ne.version,b.onUpdate&&b.onUpdate(b)}R.__version=b.version}function St(R,b,X,re,ne,ce){const pe=s.convert(X.format,X.colorSpace),Q=s.convert(X.type),ee=w(X.internalFormat,pe,Q,X.normalized,X.colorSpace),de=i.get(b),D=i.get(X);if(D.__renderTarget=b,!de.__hasExternalTextures){const te=Math.max(1,b.width>>ce),J=Math.max(1,b.height>>ce);ne===t.TEXTURE_3D||ne===t.TEXTURE_2D_ARRAY?n.texImage3D(ne,ce,ee,te,J,b.depth,0,pe,Q,null):n.texImage2D(ne,ce,ee,te,J,0,pe,Q,null)}n.bindFramebuffer(t.FRAMEBUFFER,R),_e(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,re,ne,D.__webglTexture,0,vt(b)):(ne===t.TEXTURE_2D||ne>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,re,ne,D.__webglTexture,ce),n.bindFramebuffer(t.FRAMEBUFFER,null)}function wi(R,b,X){if(t.bindRenderbuffer(t.RENDERBUFFER,R),b.depthBuffer){const re=b.depthTexture,ne=re&&re.isDepthTexture?re.type:null,ce=x(b.stencilBuffer,ne),pe=b.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;_e(b)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,vt(b),ce,b.width,b.height):X?t.renderbufferStorageMultisample(t.RENDERBUFFER,vt(b),ce,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,ce,b.width,b.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,pe,t.RENDERBUFFER,R)}else{const re=b.textures;for(let ne=0;ne<re.length;ne++){const ce=re[ne],pe=s.convert(ce.format,ce.colorSpace),Q=s.convert(ce.type),ee=w(ce.internalFormat,pe,Q,ce.normalized,ce.colorSpace);_e(b)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,vt(b),ee,b.width,b.height):X?t.renderbufferStorageMultisample(t.RENDERBUFFER,vt(b),ee,b.width,b.height):t.renderbufferStorage(t.RENDERBUFFER,ee,b.width,b.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Xt(R,b,X){const re=b.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,R),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=i.get(b.depthTexture);ne.__renderTarget=b;const ce=re?b.depthTexture.image[0]:b.depthTexture.image;(!ne.__webglTexture||ce.width!==b.width||ce.height!==b.height)&&(ce.width=b.width,ce.height=b.height,b.depthTexture.needsUpdate=!0),re?ve(b.depthTexture,0):le(b.depthTexture,0);const pe=ne.__webglTexture,Q=vt(b),ee=re?t.TEXTURE_CUBE_MAP_POSITIVE_X+X:t.TEXTURE_2D,de=b.depthTexture.format===Fr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(b.depthTexture.format===qr)_e(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,de,ee,pe,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,de,ee,pe,0);else if(b.depthTexture.format===Fr)_e(b)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,de,ee,pe,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,de,ee,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Zn(R){const b=i.get(R),X=R.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==R.depthTexture){const re=R.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),re){const ne=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,re.removeEventListener("dispose",ne)};re.addEventListener("dispose",ne),b.__depthDisposeCallback=ne}b.__boundDepthTexture=re}if(R.depthTexture&&!b.__autoAllocateDepthBuffer)if(X)for(let re=0;re<6;re++)Xt(b.__webglFramebuffer[re],R,re);else R.texture.mipmaps.length>0?Xt(b.__webglFramebuffer[0],R,0):Xt(b.__webglFramebuffer,R,0);else if(X){b.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[re]),b.__webglDepthbuffer[re]===void 0)b.__webglDepthbuffer[re]=t.createRenderbuffer(),wi(b.__webglDepthbuffer[re],R,!1);else{const ne=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ce=b.__webglDepthbuffer[re];t.bindRenderbuffer(t.RENDERBUFFER,ce),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,ce)}}else if(R.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=t.createRenderbuffer(),wi(b.__webglDepthbuffer,R,!1);else{const ne=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ce=b.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ce),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,ce)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Jn(R,b,X){const re=i.get(R);b!==void 0&&St(re.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),X!==void 0&&Zn(R)}function Qn(R){const b=R.texture,X=i.get(R),re=i.get(b);R.addEventListener("dispose",V),I(R);const ne=R.textures,ce=R.isWebGLCubeRenderTarget===!0,pe=ne.length>1;if(pe||(re.__webglTexture===void 0&&(re.__webglTexture=t.createTexture()),re.__version=b.version,a.memory.textures++),ce){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let ee=0;ee<b.mipmaps.length;ee++)X.__webglFramebuffer[Q][ee]=t.createFramebuffer()}else X.__webglFramebuffer[Q]=t.createFramebuffer()}else{if(b.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<b.mipmaps.length;Q++)X.__webglFramebuffer[Q]=t.createFramebuffer()}else X.__webglFramebuffer=t.createFramebuffer();if(pe)for(let Q=0,ee=ne.length;Q<ee;Q++){const de=i.get(ne[Q]);de.__webglTexture===void 0&&(de.__webglTexture=t.createTexture(),a.memory.textures++)}if(R.samples>0&&_e(R)===!1){X.__webglMultisampledFramebuffer=t.createFramebuffer(),X.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<ne.length;Q++){const ee=ne[Q];X.__webglColorRenderbuffer[Q]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);const de=s.convert(ee.format,ee.colorSpace),D=s.convert(ee.type),te=w(ee.internalFormat,de,D,ee.normalized,ee.colorSpace,R.isXRRenderTarget===!0),J=vt(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,J,te,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Q,t.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=t.createRenderbuffer(),wi(X.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ce){n.bindTexture(t.TEXTURE_CUBE_MAP,re.__webglTexture),rt(t.TEXTURE_CUBE_MAP,b);for(let Q=0;Q<6;Q++)if(b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)St(X.__webglFramebuffer[Q][ee],R,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else St(X.__webglFramebuffer[Q],R,b,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);S(b)?E(t.TEXTURE_CUBE_MAP):b.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),n.unbindTexture()}else if(pe){for(let Q=0,ee=ne.length;Q<ee;Q++){const de=ne[Q],D=i.get(de);let te=t.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(te=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(te,D.__webglTexture),rt(te,de),St(X.__webglFramebuffer,R,de,t.COLOR_ATTACHMENT0+Q,te,0),S(de)&&E(te)}n.unbindTexture()}else{let Q=t.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Q,re.__webglTexture),rt(Q,b),b.mipmaps.length>0)for(let ee=0;ee<b.mipmaps.length;ee++)St(X.__webglFramebuffer[ee],R,b,t.COLOR_ATTACHMENT0,Q,ee);else St(X.__webglFramebuffer,R,b,t.COLOR_ATTACHMENT0,Q,0);S(b)?E(Q):b.mipmaps.length>0&&t.texParameteri(Q,t.TEXTURE_MAX_LEVEL,b.mipmaps.length-1),n.unbindTexture()}R.depthBuffer&&Zn(R)}function H(R){const b=R.textures;for(let X=0,re=b.length;X<re;X++){const ne=b[X];if(S(ne)&&ne.mipmapsAutoUpdate===!0){const ce=M(R),pe=i.get(ne).__webglTexture;n.bindTexture(ce,pe),E(ce),n.unbindTexture()}}}const ei=[];function _t(R){if(R.samples>0){if(_e(R)===!1){const b=R.textures,X=R.width,re=R.height;let ne=t.COLOR_BUFFER_BIT;const ce=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pe=i.get(R),Q=b.length>1;if(Q)for(let de=0;de<b.length;de++)n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+de,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+de,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let de=0;de<b.length;de++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=t.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=t.STENCIL_BUFFER_BIT)),Q){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);const D=i.get(b[de]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,D,0)}t.blitFramebuffer(0,0,X,re,0,0,X,re,ne,t.NEAREST),c===!0&&(ei.length=0,ei.push(t.COLOR_ATTACHMENT0+de),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&ei.push(ce),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,ei))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Q)for(let de=0;de<b.length;de++){n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+de,t.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);const D=i.get(b[de]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+de,t.TEXTURE_2D,D,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){const b=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[b])}}}function vt(R){return Math.min(r.maxSamples,R.samples)}function _e(R){const b=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function Bt(R){const b=a.render.frame;h.get(R)!==b&&(h.set(R,b),R.update())}function Ue(R,b){const X=R.colorSpace,re=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==Qc&&X!==Lr&&(Ke.getTransfer(X)===at?(re!==Ui||ne!==Gn)&&Oe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",X)),b}function Be(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Te,this.resetTextureUnits=G,this.getTextureUnits=Y,this.setTextureUnits=ie,this.setTexture2D=le,this.setTexture2DArray=ge,this.setTexture3D=Ee,this.setTextureCube=ve,this.rebindTextures=Jn,this.setupRenderTarget=Qn,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=_t,this.setupDepthRenderbuffer=Zn,this.setupFrameBufferTexture=St,this.useMultisampledRTT=_e,this.dispose=W}function vC(t,e){function n(i,r=Lr){let s;const a=Ke.getTransfer(r);if(i===Gn)return t.UNSIGNED_BYTE;if(i===Xp)return t.UNSIGNED_SHORT_4_4_4_4;if(i===$p)return t.UNSIGNED_SHORT_5_5_5_1;if(i===Qx)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===ey)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Zx)return t.BYTE;if(i===Jx)return t.SHORT;if(i===Bo)return t.UNSIGNED_SHORT;if(i===jp)return t.INT;if(i===Bi)return t.UNSIGNED_INT;if(i===Ii)return t.FLOAT;if(i===zi)return t.HALF_FLOAT;if(i===ty)return t.ALPHA;if(i===ny)return t.RGB;if(i===Ui)return t.RGBA;if(i===qr)return t.DEPTH_COMPONENT;if(i===Fr)return t.DEPTH_STENCIL;if(i===iy)return t.RED;if(i===Yp)return t.RED_INTEGER;if(i===ws)return t.RG;if(i===qp)return t.RG_INTEGER;if(i===Kp)return t.RGBA_INTEGER;if(i===xc||i===yc||i===Sc||i===Mc)if(a===at)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===xc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===yc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Sc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Mc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===xc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===yc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Sc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Mc)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===df||i===hf||i===ff||i===pf)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===df)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===hf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ff)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===pf)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===mf||i===gf||i===_f||i===vf||i===xf||i===Kc||i===yf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===mf||i===gf)return a===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===_f)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===vf)return s.COMPRESSED_R11_EAC;if(i===xf)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Kc)return s.COMPRESSED_RG11_EAC;if(i===yf)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Sf||i===Mf||i===Ef||i===wf||i===Tf||i===bf||i===Af||i===Rf||i===Cf||i===Pf||i===Nf||i===Lf||i===Df||i===If)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Sf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ef)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===wf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Tf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===bf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Af)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Rf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Cf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Pf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Lf)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Df)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===If)return a===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Uf||i===Ff||i===Of)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Uf)return a===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ff)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Of)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===kf||i===Bf||i===Zc||i===zf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===kf)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Bf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Zc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===zf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Aa?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const xC=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yC=`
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

}`;class SC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new vy(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new _r({vertexShader:xC,fragmentShader:yC,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Ft(new Nu(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class MC extends Qr{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,g=null;const y=typeof XRWebGLBinding<"u",_=new SC,p={},v=n.getContextAttributes();let S=null,E=null;const M=[],w=[],x=new Le;let T=null,I=null;const C=new Hn;C.viewport=new Tt;const F=new Hn;F.viewport=new Tt;const V=[C,F],z=new D1;let P=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let le=M[q];return le===void 0&&(le=new bd,M[q]=le),le.getTargetRaySpace()},this.getControllerGrip=function(q){let le=M[q];return le===void 0&&(le=new bd,M[q]=le),le.getGripSpace()},this.getHand=function(q){let le=M[q];return le===void 0&&(le=new bd,M[q]=le),le.getHandSpace()};function K(q){const le=w.indexOf(q.inputSource);if(le===-1)return;const ge=M[le];ge!==void 0&&(ge.update(q.inputSource,q.frame,l||a),ge.dispatchEvent({type:q.type,data:q.inputSource}))}function L(){r.removeEventListener("select",K),r.removeEventListener("selectstart",K),r.removeEventListener("selectend",K),r.removeEventListener("squeeze",K),r.removeEventListener("squeezestart",K),r.removeEventListener("squeezeend",K),r.removeEventListener("end",L),r.removeEventListener("inputsourceschange",O);for(let q=0;q<M.length;q++){const le=w[q];le!==null&&(w[q]=null,M[q].disconnect(le))}P=null,W=null,_.reset();for(const q in p)delete p[q];if(e.setRenderTarget(S),f=null,u=null,d=null,r=null,E=null,Te.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),I!==null){const q=I.camera;q.fov=I.fov,q.zoom=I.zoom,q.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){s=q,i.isPresenting===!0&&Oe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,i.isPresenting===!0&&Oe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(q){l=q},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&y&&(d=new XRWebGLBinding(r,n)),d},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(q){if(r=q,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",K),r.addEventListener("selectstart",K),r.addEventListener("selectend",K),r.addEventListener("squeeze",K),r.addEventListener("squeezestart",K),r.addEventListener("squeezeend",K),r.addEventListener("end",L),r.addEventListener("inputsourceschange",O),v.xrCompatible!==!0&&await n.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Ee=null,ve=null;v.depth&&(ve=v.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ge=v.stencil?Fr:qr,Ee=v.stencil?Aa:Bi);const ke={colorFormat:n.RGBA8,depthFormat:ve,scaleFactor:s};d=this.getBinding(),u=d.createProjectionLayer(ke),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new ki(u.textureWidth,u.textureHeight,{format:Ui,type:Gn,depthTexture:new Ra(u.textureWidth,u.textureHeight,Ee,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const ge={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,n,ge),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new ki(f.framebufferWidth,f.framebufferHeight,{format:Ui,type:Gn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Te.setContext(r),Te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function O(q){for(let le=0;le<q.removed.length;le++){const ge=q.removed[le],Ee=w.indexOf(ge);Ee>=0&&(w[Ee]=null,M[Ee].disconnect(ge))}for(let le=0;le<q.added.length;le++){const ge=q.added[le];let Ee=w.indexOf(ge);if(Ee===-1){for(let ke=0;ke<M.length;ke++)if(ke>=w.length){w.push(ge),Ee=ke;break}else if(w[ke]===null){w[ke]=ge,Ee=ke;break}if(Ee===-1)break}const ve=M[Ee];ve&&ve.connect(ge)}}function U(q,le){le===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(le.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(r===null)return;let le=q.near,ge=q.far;_.texture!==null&&(_.depthNear>0&&(le=_.depthNear),_.depthFar>0&&(ge=_.depthFar)),z.near=F.near=C.near=le,z.far=F.far=C.far=ge,(P!==z.near||W!==z.far)&&(r.updateRenderState({depthNear:z.near,depthFar:z.far}),P=z.near,W=z.far),z.layers.mask=q.layers.mask|6,C.layers.mask=z.layers.mask&-5,F.layers.mask=z.layers.mask&-3;const Ee=q.parent,ve=z.cameras;U(z,Ee);for(let ke=0;ke<ve.length;ke++)U(ve[ke],Ee);z.projectionMatrix.copy(C.projectionMatrix),z.projectionMatrixInverse.copy(C.projectionMatrixInverse),I===null&&q.isPerspectiveCamera&&(I={camera:q,fov:q.fov,zoom:q.zoom}),G(q,z,Ee)};function G(q,le,ge){ge===null?q.matrix.copy(le.matrixWorld):(q.matrix.copy(ge.matrixWorld),q.matrix.invert(),q.matrix.multiply(le.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(le.projectionMatrix),q.projectionMatrixInverse.copy(le.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=Hf*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return z},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(q){c=q,u!==null&&(u.fixedFoveation=q),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=q)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(z)},this.getCameraTexture=function(q){return p[q]};let Y=null;function ie(q,le){if(h=le.getViewerPose(l||a),g=le,h!==null){const ge=h.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let Ee=!1;ge.length!==z.cameras.length&&(z.cameras.length=0,Ee=!0);for(let Ie=0;Ie<ge.length;Ie++){const rt=ge[Ie];let ct=null;if(f!==null)ct=f.getViewport(rt);else{const Qt=d.getViewSubImage(u,rt);ct=Qt.viewport,Ie===0&&(e.setRenderTargetTextures(E,Qt.colorTexture,Qt.depthStencilTexture),e.setRenderTarget(E))}let $e=V[Ie];$e===void 0&&($e=new Hn,$e.layers.enable(Ie),$e.viewport=new Tt,V[Ie]=$e),$e.matrix.fromArray(rt.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(rt.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(ct.x,ct.y,ct.width,ct.height),Ie===0&&(z.matrix.copy($e.matrix),z.matrix.decompose(z.position,z.quaternion,z.scale)),Ee===!0&&z.cameras.push($e)}const ve=r.enabledFeatures;if(ve&&ve.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){d=i.getBinding();const Ie=d.getDepthInformation(ge[0]);Ie&&Ie.isValid&&Ie.texture&&_.init(Ie,r.renderState)}if(ve&&ve.includes("camera-access")&&y){e.state.unbindTexture(),d=i.getBinding();for(let Ie=0;Ie<ge.length;Ie++){const rt=ge[Ie].camera;if(rt){let ct=p[rt];ct||(ct=new vy,p[rt]=ct);const $e=d.getCameraImage(rt);ct.sourceTexture=$e}}}}for(let ge=0;ge<M.length;ge++){const Ee=w[ge],ve=M[ge];Ee!==null&&ve!==void 0&&ve.update(Ee,le,l||a)}Y&&Y(q,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),g=null}const Te=new Ty;Te.setAnimationLoop(ie),this.setAnimationLoop=function(q){Y=q},this.dispose=function(){}}}const EC=new dt,Uy=new ze;Uy.set(-1,0,0,0,1,0,0,0,1);function wC(t,e){function n(_,p){_.matrixAutoUpdate===!0&&_.updateMatrix(),p.value.copy(_.matrix)}function i(_,p){p.color.getRGB(_.fogColor.value,yy(t)),p.isFog?(_.fogNear.value=p.near,_.fogFar.value=p.far):p.isFogExp2&&(_.fogDensity.value=p.density)}function r(_,p,v,S,E){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(_,p):p.isMeshLambertMaterial?(s(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(_,p),d(_,p)):p.isMeshPhongMaterial?(s(_,p),h(_,p),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(_,p),u(_,p),p.isMeshPhysicalMaterial&&f(_,p,E)):p.isMeshMatcapMaterial?(s(_,p),g(_,p)):p.isMeshDepthMaterial?s(_,p):p.isMeshDistanceMaterial?(s(_,p),y(_,p)):p.isMeshNormalMaterial?s(_,p):p.isLineBasicMaterial?(a(_,p),p.isLineDashedMaterial&&o(_,p)):p.isPointsMaterial?c(_,p,v,S):p.isSpriteMaterial?l(_,p):p.isShadowMaterial?(_.color.value.copy(p.color),_.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(_,p){_.opacity.value=p.opacity,p.color&&_.diffuse.value.copy(p.color),p.emissive&&_.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(_.map.value=p.map,n(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,n(p.alphaMap,_.alphaMapTransform)),p.bumpMap&&(_.bumpMap.value=p.bumpMap,n(p.bumpMap,_.bumpMapTransform),_.bumpScale.value=p.bumpScale,p.side===Tn&&(_.bumpScale.value*=-1)),p.normalMap&&(_.normalMap.value=p.normalMap,n(p.normalMap,_.normalMapTransform),_.normalScale.value.copy(p.normalScale),p.side===Tn&&_.normalScale.value.negate()),p.displacementMap&&(_.displacementMap.value=p.displacementMap,n(p.displacementMap,_.displacementMapTransform),_.displacementScale.value=p.displacementScale,_.displacementBias.value=p.displacementBias),p.emissiveMap&&(_.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,_.emissiveMapTransform)),p.specularMap&&(_.specularMap.value=p.specularMap,n(p.specularMap,_.specularMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest);const v=e.get(p),S=v.envMap,E=v.envMapRotation;S&&(_.envMap.value=S,_.envMapRotation.value.setFromMatrix4(EC.makeRotationFromEuler(E)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&_.envMapRotation.value.premultiply(Uy),_.reflectivity.value=p.reflectivity,_.ior.value=p.ior,_.refractionRatio.value=p.refractionRatio),p.lightMap&&(_.lightMap.value=p.lightMap,_.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,_.lightMapTransform)),p.aoMap&&(_.aoMap.value=p.aoMap,_.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,_.aoMapTransform))}function a(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,p.map&&(_.map.value=p.map,n(p.map,_.mapTransform))}function o(_,p){_.dashSize.value=p.dashSize,_.totalSize.value=p.dashSize+p.gapSize,_.scale.value=p.scale}function c(_,p,v,S){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.size.value=p.size*v,_.scale.value=S*.5,p.map&&(_.map.value=p.map,n(p.map,_.uvTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,n(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function l(_,p){_.diffuse.value.copy(p.color),_.opacity.value=p.opacity,_.rotation.value=p.rotation,p.map&&(_.map.value=p.map,n(p.map,_.mapTransform)),p.alphaMap&&(_.alphaMap.value=p.alphaMap,n(p.alphaMap,_.alphaMapTransform)),p.alphaTest>0&&(_.alphaTest.value=p.alphaTest)}function h(_,p){_.specular.value.copy(p.specular),_.shininess.value=Math.max(p.shininess,1e-4)}function d(_,p){p.gradientMap&&(_.gradientMap.value=p.gradientMap)}function u(_,p){_.metalness.value=p.metalness,p.metalnessMap&&(_.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,_.metalnessMapTransform)),_.roughness.value=p.roughness,p.roughnessMap&&(_.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,_.roughnessMapTransform)),p.envMap&&(_.envMapIntensity.value=p.envMapIntensity)}function f(_,p,v){_.ior.value=p.ior,p.diffuseRoughness>0&&(_.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(_.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,_.diffuseRoughnessMapTransform))),p.sheen>0&&(_.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),_.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(_.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,_.sheenColorMapTransform)),p.sheenRoughnessMap&&(_.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,_.sheenRoughnessMapTransform))),p.clearcoat>0&&(_.clearcoat.value=p.clearcoat,_.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(_.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,_.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(_.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,_.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(_.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,_.clearcoatNormalMapTransform),_.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Tn&&_.clearcoatNormalScale.value.negate())),p.dispersion>0&&(_.dispersion.value=p.dispersion),p.retroreflectivity>0&&(_.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(_.iridescence.value=p.iridescence,_.iridescenceIOR.value=p.iridescenceIOR,_.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,_.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(_.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,_.iridescenceMapTransform)),p.iridescenceThicknessMap&&(_.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,_.iridescenceThicknessMapTransform))),p.transmission>0&&(_.transmission.value=p.transmission,_.transmissionSamplerMap.value=v.texture,_.transmissionSamplerSize.value.set(v.width,v.height),p.transmissionMap&&(_.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,_.transmissionMapTransform)),_.thickness.value=p.thickness,p.thicknessMap&&(_.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,_.thicknessMapTransform)),_.attenuationDistance.value=p.attenuationDistance,_.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(_.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(_.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,_.anisotropyMapTransform))),_.specularIntensity.value=p.specularIntensity,_.specularColor.value.copy(p.specularColor),p.specularColorMap&&(_.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,_.specularColorMapTransform)),p.specularIntensityMap&&(_.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,_.specularIntensityMapTransform))}function g(_,p){p.matcap&&(_.matcap.value=p.matcap)}function y(_,p){const v=e.get(p).light;_.referencePosition.value.setFromMatrixPosition(v.matrixWorld),_.nearDistance.value=v.shadow.camera.near,_.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function TC(t,e,n,i){let r={},s={};function a(v,S){const E=S.program;i.uniformBlockBinding(v,E,r[v.id])}function o(v,S){let E=r[v.id];E===void 0&&(g(v),E=c(v),r[v.id]=E,v.addEventListener("dispose",_));const M=S.program;i.updateUBOMapping(v,M);const w=e.render.frame;s[v.id]!==w&&(l(v),s[v.id]=w)}function c(v){const S=t.createBuffer(),E=v.__size,M=v.usage;return t.bindBuffer(t.UNIFORM_BUFFER,S),t.bufferData(t.UNIFORM_BUFFER,E,M),t.bindBuffer(t.UNIFORM_BUFFER,null),S}function l(v){const S=r[v.id],E=v.uniforms,M=v.__cache;t.bindBuffer(t.UNIFORM_BUFFER,S);for(let w=0,x=E.length;w<x;w++){const T=E[w];if(Array.isArray(T))for(let I=0,C=T.length;I<C;I++)h(T[I],w,I,M);else h(T,w,0,M)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function h(v,S,E,M){if(u(v,S,E,M)===!0){const w=v.__offset,x=v.value;if(Array.isArray(x)){let T=0;for(let I=0;I<x.length;I++){const C=x[I],F=y(C,!0);d(C,v.__data,T),T+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else d(x,v.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,w,v.__data)}}function d(v,S,E){typeof v=="number"||typeof v=="boolean"?S[E]=v:v.isMatrix3?(S[E]=v.elements[0],S[E+1]=v.elements[1],S[E+2]=v.elements[2],S[E+3]=0,S[E+4]=v.elements[3],S[E+5]=v.elements[4],S[E+6]=v.elements[5],S[E+7]=0,S[E+8]=v.elements[6],S[E+9]=v.elements[7],S[E+10]=v.elements[8],S[E+11]=0):ArrayBuffer.isView(v)?S.set(v.subarray(0,S.length-E),E):v.toArray(S,E)}function u(v,S,E,M){const w=v.value,x=S+"_"+E;if(Array.isArray(w)){M[x]===void 0&&(M[x]=[]);const T=M[x];let I=!1;for(let C=0;C<w.length;C++)f(w[C],T,C)===!0&&(I=!0);return I}return f(w,M,x)}function f(v,S,E){if(S[E]===void 0)return typeof v=="number"||typeof v=="boolean"?S[E]=v:ArrayBuffer.isView(v)?S[E]=v.slice():S[E]=v.clone(),!0;{const M=S[E];if(typeof v=="number"||typeof v=="boolean"){if(M!==v)return S[E]=v,!0}else{if(ArrayBuffer.isView(v))return!0;if(M.equals(v)===!1)return M.copy(v),!0}}return!1}function g(v){const S=v.uniforms;let E=0;const M=16;for(let x=0,T=S.length;x<T;x++){const I=Array.isArray(S[x])?S[x]:[S[x]];for(let C=0,F=I.length;C<F;C++){const V=I[C],z=Array.isArray(V.value)?V.value:[V.value],P=Array.isArray(S[x])||Array.isArray(V.value);let W=E;for(let L=0,O=z.length;L<O;L++){const U=z[L],G=y(U,P),Y=E%M,ie=Y%G.boundary,Te=Y+ie;E+=ie,Te!==0&&M-Te<G.storage&&(E+=M-Te),L===0&&(W=E),E+=G.storage}const K=V.type==="int"?Int32Array:V.type==="uint"?Uint32Array:Float32Array;V.__data=new K((E-W)/Float32Array.BYTES_PER_ELEMENT),V.__offset=W}}const w=E%M;return w>0&&(E+=M-w),v.__size=E,v.__cache={},this}function y(v,S){const E={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(E.boundary=4,E.storage=4):v.isVector2?(E.boundary=8,E.storage=8):v.isVector3||v.isColor?(E.boundary=16,E.storage=12):v.isVector4?(E.boundary=16,E.storage=16):v.isMatrix3?(E.boundary=16,E.storage=48):v.isMatrix4?(E.boundary=16,E.storage=64):v.isTexture?Oe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(v)?(E.boundary=16,E.storage=v.byteLength):Oe("WebGLRenderer: Unsupported uniform value type.",v),S===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function _(v){const S=v.target;S.removeEventListener("dispose",_),t.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function p(){for(const v in r)t.deleteBuffer(r[v]);r={},s={}}return{bind:a,update:o,dispose:p}}const bC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ri=null;function AC(){return Ri===null&&(Ri=new m1(bC,16,16,ws,zi),Ri.name="DFG_LUT",Ri.minFilter=In,Ri.magFilter=In,Ri.wrapS=rr,Ri.wrapT=rr,Ri.generateMipmaps=!1,Ri.needsUpdate=!0),Ri}class RC{constructor(e={}){const{canvas:n=Gw(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=Gn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const y=f,_=new Set([Kp,qp,Yp]),p=new Set([Gn,Bi,Bo,Aa,Xp,$p]),v=new Uint32Array(4),S=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]};let M=null,w=null;const x=[],T=[];let I=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=cr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let F=!1,V=null,z=null,P=null,W=null;this._outputColorSpace=Zt;let K=0,L=0,O=null,U=-1,G=null;const Y=new Tt,ie=new Tt;let Te=null;const q=new Fe(0);let le=0,ge=n.width,Ee=n.height,ve=1,ke=null,yt=null;const Ie=new Tt(0,0,ge,Ee),rt=new Tt(0,0,ge,Ee);let ct=!1;const $e=new Go,Qt=new em;let kt=!1,Cn=!1;const St=new dt,wi=new N,Xt=new Tt,Zn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Jn=!1;function Qn(){return O===null?ve:1}let H=i;function ei(A,k){return n.getContext(A,k)}let _t,vt,_e,Bt,Ue,Be,R,b,X,re,ne,ce,pe,Q,ee,de,D,te,J,he,oe,ue,Ne;try{const A={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Gp}`),n.addEventListener("webglcontextlost",De,!1),n.addEventListener("webglcontextrestored",Ge,!1),n.addEventListener("webglcontextcreationerror",xe,!1),H===null){const k="webgl2";if(H=ei(k,A),H===null)throw ei(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(A){throw n.removeEventListener("webglcontextlost",De,!1),n.removeEventListener("webglcontextrestored",Ge,!1),n.removeEventListener("webglcontextcreationerror",xe,!1),Je("WebGLRenderer: "+A.message),A}function Ve(){_t=new NA(H),_t.init(),oe=new vC(H,_t),vt=new yA(H,_t,e,oe),_e=new gC(H,_t),vt.reversedDepthBuffer&&u&&_e.buffers.depth.setReversed(!0),z=H.createFramebuffer(),P=H.createFramebuffer(),W=H.createFramebuffer(),Bt=new IA(H),Ue=new nC,Be=new _C(H,_t,_e,Ue,vt,oe,Bt),R=new PA(C),b=new F1(H),ue=new vA(H,b),X=new LA(H,b,Bt,ue),re=new FA(H,X,b,ue,Bt),te=new UA(H,vt,Be),ee=new SA(Ue),ne=new tC(C,R,_t,vt,ue,ee),ce=new wC(C,Ue),pe=new rC,Q=new uC(_t),D=new _A(C,R,_e,re,g,c),de=new mC(C,re,vt),Ne=new TC(H,Bt,vt,_e),J=new xA(H,_t,Bt),he=new DA(H,_t,Bt),Bt.programs=ne.programs,C.capabilities=vt,C.extensions=_t,C.properties=Ue,C.renderLists=pe,C.shadowMap=de,C.state=_e,C.info=Bt}y!==Gn&&(I=new kA(y,n.width,n.height,o,r,s));const ae=new MC(C,H);this.xr=ae,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const A=_t.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){const A=_t.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(A){A!==void 0&&(ve=A,this.setSize(ge,Ee,!1))},this.getSize=function(A){return A.set(ge,Ee)},this.setSize=function(A,k,Z=!0){if(ae.isPresenting){Oe("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=A,Ee=k,n.width=Math.floor(A*ve),n.height=Math.floor(k*ve),Z===!0&&(n.style.width=A+"px",n.style.height=k+"px"),I!==null&&I.setSize(n.width,n.height),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(ge*ve,Ee*ve).floor()},this.setDrawingBufferSize=function(A,k,Z){ge=A,Ee=k,ve=Z,n.width=Math.floor(A*Z),n.height=Math.floor(k*Z),this.setViewport(0,0,A,k)},this.setEffects=function(A){if(y===Gn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let k=0;k<A.length;k++)if(A[k].isOutputPass===!0){Oe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(Y)},this.getViewport=function(A){return A.copy(Ie)},this.setViewport=function(A,k,Z,j){A.isVector4?Ie.set(A.x,A.y,A.z,A.w):Ie.set(A,k,Z,j),_e.viewport(Y.copy(Ie).multiplyScalar(Qn()).round())},this.getScissor=function(A){return A.copy(rt)},this.setScissor=function(A,k,Z,j){A.isVector4?rt.set(A.x,A.y,A.z,A.w):rt.set(A,k,Z,j),_e.scissor(ie.copy(rt).multiplyScalar(Qn()).round())},this.getScissorTest=function(){return ct},this.setScissorTest=function(A){_e.setScissorTest(ct=A)},this.setOpaqueSort=function(A){ke=A},this.setTransparentSort=function(A){yt=A},this.getClearColor=function(A){return A.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(A=!0,k=!0,Z=!0){let j=0;if(A){let $=!1;if(O!==null){const me=O.texture.format;$=_.has(me)}if($){const me=O.texture.type,be=p.has(me),fe=D.getClearColor(),Me=D.getClearAlpha(),Pe=fe.r,He=fe.g,Ye=fe.b;be?(v[0]=Pe,v[1]=He,v[2]=Ye,v[3]=Me,H.clearBufferuiv(H.COLOR,0,v)):(S[0]=Pe,S[1]=He,S[2]=Ye,S[3]=Me,H.clearBufferiv(H.COLOR,0,S))}else j|=H.COLOR_BUFFER_BIT}k&&(j|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(j|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&H.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),V=A},this.dispose=function(){n.removeEventListener("webglcontextlost",De,!1),n.removeEventListener("webglcontextrestored",Ge,!1),n.removeEventListener("webglcontextcreationerror",xe,!1),D.dispose(),pe.dispose(),Q.dispose(),Be.dispose(),Ue.dispose(),R.dispose(),re.dispose(),X.dispose(),ue.dispose(),Ne.dispose(),ne.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",fm),ae.removeEventListener("sessionend",pm),es.stop()};function De(A){A.preventDefault(),nu("WebGLRenderer: Context Lost."),F=!0}function Ge(){nu("WebGLRenderer: Context Restored."),F=!1;const A=Bt.autoReset,k=de.enabled,Z=de.autoUpdate,j=de.needsUpdate,$=de.type;Ve(),Bt.autoReset=A,de.enabled=k,de.autoUpdate=Z,de.needsUpdate=j,de.type=$}function xe(A){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function st(A){const k=A.target;k.removeEventListener("dispose",st),$t(k)}function $t(A){xr(A),Ue.remove(A)}function xr(A){const k=Ue.get(A).programs;k!==void 0&&(k.forEach(function(Z){ne.releaseProgram(Z)}),A.isShaderMaterial&&ne.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,Z,j,$,me){k===null&&(k=Zn);const be=$.isMesh&&$.matrixWorld.determinantAffine()<0,fe=$y(A,k,Z,j,$);_e.setMaterial(j,be);let Me=Z.index,Pe=1;if(j.wireframe===!0){if(Me=X.getWireframeAttribute(Z),Me===void 0)return;Pe=2}const He=Z.drawRange,Ye=Z.attributes.position;let Re=He.start*Pe,qe=(He.start+He.count)*Pe;me!==null&&(Re=Math.max(Re,me.start*Pe),qe=Math.min(qe,(me.start+me.count)*Pe)),Me!==null?(Re=Math.max(Re,0),qe=Math.min(qe,Me.count)):Ye!=null&&(Re=Math.max(Re,0),qe=Math.min(qe,Ye.count));const Dt=qe-Re;if(Dt<0||Dt===1/0)return;ue.setup($,j,fe,Z,Me);let ft,ut=J;if(Me!==null&&(ft=b.get(Me),ut=he,ut.setIndex(ft)),$.isMesh)j.wireframe===!0?(_e.setLineWidth(j.wireframeLinewidth*Qn()),ut.setMode(H.LINES)):ut.setMode(H.TRIANGLES);else if($.isLine){let ln=j.linewidth;ln===void 0&&(ln=1),_e.setLineWidth(ln*Qn()),$.isLineSegments?ut.setMode(H.LINES):$.isLineLoop?ut.setMode(H.LINE_LOOP):ut.setMode(H.LINE_STRIP)}else $.isPoints?ut.setMode(H.POINTS):$.isSprite&&ut.setMode(H.TRIANGLES);if($.isBatchedMesh)if(_t.get("WEBGL_multi_draw"))ut.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const ln=$._multiDrawStarts,Ce=$._multiDrawCounts,gn=$._multiDrawCount,et=Me?b.get(Me).bytesPerElement:1,ts=Ue.get(j).currentProgram.getUniforms();for(let cn=0;cn<gn;cn++)ts.setValue(H,"_gl_DrawID",cn),ut.render(ln[cn]/et,Ce[cn])}else if($.isInstancedMesh)ut.renderInstances(Re,Dt,$.count);else if(Z.isInstancedBufferGeometry){const ln=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ce=Math.min(Z.instanceCount,ln);ut.renderInstances(Re,Dt,Ce)}else ut.render(Re,Dt)};function hm(A,k,Z,j){V!==null&&A.isNodeMaterial&&V.setObject(j,A),kt===!0&&ee.setState(A,Z,!1),A.transparent===!0&&A.side===Qi&&A.forceSinglePass===!1?(A.side=Tn,A.needsUpdate=!0,Ua(A,k,j),A.side=Es,A.needsUpdate=!0,Ua(A,k,j),A.side=Qi):Ua(A,k,j)}this.compile=function(A,k,Z=null){Z===null&&(Z=A),V!==null&&V.renderStart(A,k,Z),w=Q.get(Z),w.init(k),T.push(w),Z.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),A!==Z&&A.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),V!==null&&V.updateLights(w.state.lightsArray),Cn=this.localClippingEnabled,kt=ee.init(this.clippingPlanes,Cn),kt===!0&&ee.setGlobalState(this.clippingPlanes,k),V!==null&&de.render(w.state.shadowsArray,Z,k);const j=new Set;return A.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const me=$.material;if(me)if(Array.isArray(me))for(let be=0;be<me.length;be++){const fe=me[be];hm(fe,Z,k,$),j.add(fe)}else hm(me,Z,k,$),j.add(me)}),w=T.pop(),V!==null&&V.renderEnd(),j},this.compileAsync=function(A,k,Z=null){const j=this.compile(A,k,Z);return new Promise($=>{function me(){if(j.forEach(function(be){const Me=Ue.get(be).currentProgram;(Me===void 0||Me.isReady())&&j.delete(be)}),j.size===0){$(A);return}setTimeout(me,10)}_t.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Fu=null;function jy(A){Fu&&Fu(A)}function fm(){es.stop()}function pm(){es.start()}const es=new Ty;es.setAnimationLoop(jy),typeof self<"u"&&es.setContext(self),this.setAnimationLoop=function(A){Fu=A,ae.setAnimationLoop(A),A===null?es.stop():es.start()},ae.addEventListener("sessionstart",fm),ae.addEventListener("sessionend",pm),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;V!==null&&V.renderStart(A,k);const Z=ae.enabled===!0&&ae.isPresenting===!0,j=I!==null&&(O===null||Z)&&I.begin(C,O);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(k),k=ae.getCamera()),A.isScene===!0&&A.onBeforeRender(C,A,k,O),w=Q.get(A,T.length),w.init(k),w.state.textureUnits=Be.getTextureUnits(),T.push(w),St.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Qt.setFromArrayCamera(k):$e.setFromProjectionMatrix(St,vi,k.reversedDepth),Cn=this.localClippingEnabled,kt=ee.init(this.clippingPlanes,Cn),M=pe.get(A,x.length),M.init(),x.push(M),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){const be=C.xr.getDepthSensingMesh();be!==null&&Ou(be,k,-1/0,C.sortObjects)}Ou(A,k,0,C.sortObjects),M.finish(),V!==null&&V.updateLights(w.state.lightsArray),C.sortObjects===!0&&M.sort(ke,yt),Jn=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Jn&&D.addToRenderList(M,A),this.info.autoReset===!0&&this.info.reset(),kt===!0&&ee.beginShadows();const $=w.state.shadowsArray;if(de.render($,A,k),kt===!0&&ee.endShadows(),(j&&I.hasRenderPass())===!1){const be=M.opaque,fe=M.transmissive;if(w.setupLights(),k.isArrayCamera){const Me=k.cameras;if(fe.length>0)for(let Pe=0,He=Me.length;Pe<He;Pe++){const Ye=Me[Pe];gm(be,fe,A,Ye)}Jn&&D.render(A);for(let Pe=0,He=Me.length;Pe<He;Pe++){const Ye=Me[Pe];mm(M,A,Ye,Ye.viewport)}}else fe.length>0&&gm(be,fe,A,k),Jn&&D.render(A),mm(M,A,k)}O!==null&&L===0&&(Be.updateMultisampleRenderTarget(O),Be.updateRenderTargetMipmap(O)),j&&I.end(C),A.isScene===!0&&A.onAfterRender(C,A,k),ue.resetDefaultState(),U=-1,G=null,T.pop(),T.length>0?(w=T[T.length-1],Be.setTextureUnits(w.state.textureUnits),kt===!0&&ee.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,V!==null&&V.renderEnd()};function Ou(A,k,Z,j){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)w.pushLight(A),A.castShadow&&w.pushShadow(A);else if(A.isSprite){const be=k.isArrayCamera?Qt:$e;if(!A.frustumCulled||A.intersectsFrustum(be)){j&&Xt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(St);const fe=re.update(A),Me=A.material;Me.visible&&M.push(A,fe,Me,Z,Xt.z,null,k)}}else if(A.isMesh||A.isLine||A.isPoints){const be=k.isArrayCamera?Qt:$e;if(!A.frustumCulled||A.intersectsFrustum(be)){const fe=re.update(A),Me=A.material;if(j&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Xt.copy(A.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Xt.copy(fe.boundingSphere.center)),Xt.applyMatrix4(A.matrixWorld).applyMatrix4(St)),Array.isArray(Me)){const Pe=fe.groups;for(let He=0,Ye=Pe.length;He<Ye;He++){const Re=Pe[He],qe=Me[Re.materialIndex];qe&&qe.visible&&M.push(A,fe,qe,Z,Xt.z,Re,k)}}else Me.visible&&M.push(A,fe,Me,Z,Xt.z,null,k)}}}const me=A.children;for(let be=0,fe=me.length;be<fe;be++)Ou(me[be],k,Z,j)}function mm(A,k,Z,j){const{opaque:$,transmissive:me,transparent:be}=A;w.setupLightsView(Z),kt===!0&&ee.setGlobalState(C.clippingPlanes,Z),j&&_e.viewport(Y.copy(j)),$.length>0&&el($,k,Z),me.length>0&&el(me,k,Z),be.length>0&&el(be,k,Z),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function gm(A,k,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[j.id]===void 0){const Re=_t.has("EXT_color_buffer_half_float")||_t.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[j.id]=new ki(1,1,{generateMipmaps:!0,type:Re?zi:Gn,minFilter:Ur,samples:Math.max(4,vt.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}const me=w.state.transmissionRenderTarget[j.id],be=j.viewport||Y;me.setSize(be.z*C.transmissionResolutionScale,be.w*C.transmissionResolutionScale);const fe=C.getRenderTarget(),Me=C.getActiveCubeFace(),Pe=C.getActiveMipmapLevel();C.setRenderTarget(me),C.getClearColor(q),le=C.getClearAlpha(),le<1&&C.setClearColor(16777215,.5),C.clear(),Jn&&D.render(Z);const He=C.toneMapping;C.toneMapping=cr;const Ye=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),w.setupLightsView(j),kt===!0&&ee.setGlobalState(C.clippingPlanes,j),el(A,Z,j),Be.updateMultisampleRenderTarget(me),Be.updateRenderTargetMipmap(me),_t.has("WEBGL_multisampled_render_to_texture")===!1){let Re=!1;for(let qe=0,Dt=k.length;qe<Dt;qe++){const ft=k[qe],{object:ut,geometry:ln,material:Ce,group:gn}=ft;if(Ce.side===Qi&&ut.layers.test(j.layers)){const et=Ce.side;Ce.side=Tn,Ce.needsUpdate=!0,_m(ut,Z,j,ln,Ce,gn),Ce.side=et,Ce.needsUpdate=!0,Re=!0}}Re===!0&&(Be.updateMultisampleRenderTarget(me),Be.updateRenderTargetMipmap(me))}C.setRenderTarget(fe,Me,Pe),C.setClearColor(q,le),Ye!==void 0&&(j.viewport=Ye),C.toneMapping=He}function el(A,k,Z){const j=k.isScene===!0?k.overrideMaterial:null;for(let $=0,me=A.length;$<me;$++){const be=A[$],{object:fe,geometry:Me,group:Pe}=be;let He=be.material;He.allowOverride===!0&&j!==null&&(He=j),fe.layers.test(Z.layers)&&_m(fe,k,Z,Me,He,Pe)}}function _m(A,k,Z,j,$,me){V!==null&&$.isNodeMaterial&&V.setObject(A,$),A.onBeforeRender(C,k,Z,j,$,me),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(C,k,Z,j,A,me),$.transparent===!0&&$.side===Qi&&$.forceSinglePass===!1?($.side=Tn,$.needsUpdate=!0,C.renderBufferDirect(Z,k,j,$,A,me),$.side=Es,$.needsUpdate=!0,C.renderBufferDirect(Z,k,j,$,A,me),$.side=Qi):C.renderBufferDirect(Z,k,j,$,A,me),A.onAfterRender(C,k,Z,j,$,me)}function vm(A){let k=0;for(const Z of A)Z.texture!==null&&k++;return k}function Ua(A,k,Z){k.isScene!==!0&&(k=Zn);const j=Ue.get(A),$=w.state.lights,me=w.state.shadowsArray,be=$.state.version,fe=ne.getParameters(A,$.state,me,k,Z,w.state.lightProbeGridArray),Me=ne.getProgramCacheKey(fe);let Pe=j.programs;j.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?k.environment:null,j.fog=k.fog;const He=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;j.envMap=R.get(A.envMap||j.environment,He),j.envMapRotation=j.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Pe===void 0&&(A.addEventListener("dispose",st),Pe=new Map,j.programs=Pe,j.programVariants=new Map);let Ye=Pe.get(Me);if(Ye!==void 0){if(j.currentProgram===Ye&&j.lightsStateVersion===be)return ym(A,fe),Ye}else fe.uniforms=ne.getUniforms(A),V!==null&&A.isNodeMaterial&&V.build(A,Z,fe),A.onBeforeCompile(fe,C),Ye=ne.acquireProgram(fe,Me),Pe.set(Me,Ye),j.uniforms=fe.uniforms;const Re=j.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Re.clippingPlanes=ee.uniform),ym(A,fe),j.needsLights=qy(A),j.lightsStateVersion=be,j.needsLights&&(Re.ambientLightColor.value=$.state.ambient,Re.lightProbe.value=$.state.probe,Re.sunLights.value=$.state.sun,Re.sunLightShadows.value=$.state.sunShadow,Re.directionalLights.value=$.state.directional,Re.directionalLightShadows.value=$.state.directionalShadow,Re.spotLights.value=$.state.spot,Re.spotLightShadows.value=$.state.spotShadow,Re.rectAreaLights.value=$.state.rectArea,Re.ltc_1.value=$.state.rectAreaLTC1,Re.ltc_2.value=$.state.rectAreaLTC2,Re.pointLights.value=$.state.point,Re.pointLightShadows.value=$.state.pointShadow,Re.hemisphereLights.value=$.state.hemi,Re.sunShadowMatrix.value=$.state.sunShadowMatrix,Re.sunShadowCascade.value=$.state.sunShadowCascade,Re.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Re.spotLightMatrix.value=$.state.spotLightMatrix,Re.spotLightMap.value=$.state.spotLightMap,Re.pointShadowMatrix.value=$.state.pointShadowMatrix),j.numLightProbeGrids=vm(w.state.lightProbeGridArray),j.currentProgram=Ye,j.uniformsList=null,Ye}function Xy(A,k,Z,j,$){const me=Ue.get(A),be=me.currentProgram.id+","+j+","+$;let fe=me.programVariants.get(be);return fe===void 0?(fe=Ua(A,k,Z),me.programVariants.set(be,fe)):(me.currentProgram=fe,me.uniformsList=null,me.outputColorSpace=j,me.toneMapping=$),fe}function xm(A){if(A.uniformsList===null){const k=A.currentProgram.getUniforms();A.uniformsList=wc.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function ym(A,k){const Z=Ue.get(A);Z.outputColorSpace=k.outputColorSpace,Z.batching=k.batching,Z.batchingColor=k.batchingColor,Z.instancing=k.instancing,Z.instancingColor=k.instancingColor,Z.instancingMorph=k.instancingMorph,Z.skinning=k.skinning,Z.morphTargets=k.morphTargets,Z.morphNormals=k.morphNormals,Z.morphColors=k.morphColors,Z.morphTargetsCount=k.morphTargetsCount,Z.numClippingPlanes=k.numClippingPlanes,Z.numIntersection=k.numClipIntersection,Z.vertexAlphas=k.vertexAlphas,Z.vertexTangents=k.vertexTangents,Z.toneMapping=k.toneMapping}function $y(A,k,Z,j,$){k.isScene!==!0&&(k=Zn),Be.resetTextureUnits();const me=k.fog,be=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?k.environment:null,fe=O===null?C.outputColorSpace:O.isXRRenderTarget===!0?O.texture.colorSpace:Ke.workingColorSpace,Me=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Pe=R.get(j.envMap||be,Me),He=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Ye=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Re=!!Z.morphAttributes.position,qe=!!Z.morphAttributes.normal,Dt=!!Z.morphAttributes.color;let ft=cr;j.toneMapped&&(O===null||O.isXRRenderTarget===!0)&&(ft=C.toneMapping);const ut=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ln=ut!==void 0?ut.length:0,Ce=Ue.get(j),gn=w.state.lights;if(kt===!0&&(Cn===!0||A!==G)){const Mt=A===G&&j.id===U;ee.setState(j,A,Mt)}let et=!1,ts=!1;j.version===Ce.__version?Ce.needsLights&&Ce.lightsStateVersion!==gn.state.version||$.isBatchedMesh&&Ce.batching===!1||!$.isBatchedMesh&&Ce.batching===!0||$.isBatchedMesh&&Ce.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&Ce.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&Ce.instancing===!1||!$.isInstancedMesh&&Ce.instancing===!0||$.isSkinnedMesh&&Ce.skinning===!1||!$.isSkinnedMesh&&Ce.skinning===!0||$.isInstancedMesh&&Ce.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&Ce.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&Ce.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&Ce.instancingMorph===!1&&$.morphTexture!==null||Ce.envMap!==Pe||j.fog===!0&&Ce.fog!==me||Ce.numClippingPlanes!==void 0&&(Ce.numClippingPlanes!==ee.numPlanes||Ce.numIntersection!==ee.numIntersection)||Ce.vertexAlphas!==He||Ce.vertexTangents!==Ye||Ce.morphTargets!==Re||Ce.morphNormals!==qe||Ce.morphColors!==Dt||Ce.morphTargetsCount!==ln||Ce.numLightProbeGrids!==vm(w.state.lightProbeGridArray)?et=!0:(Ce.outputColorSpace!==fe||Ce.toneMapping!==ft)&&(ts=!0):(et=!0,Ce.__version=j.version);let cn=Ce.currentProgram;(et===!0||ts===!0)&&(cn=ts===!0?Xy(j,k,$,fe,ft):Ua(j,k,$),V&&j.isNodeMaterial&&V.onUpdateProgram(j,cn,Ce));let tl=!1,yr=!1,ns=!1;const Ze=cn.getUniforms(),en=Ce.uniforms;if(_e.useProgram(cn.program)&&(tl=!0,yr=!0,ns=!0),j.id!==U&&(U=j.id,yr=!0),tl||G!==A){_e.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ze.setValue(H,"projectionMatrix",A.projectionMatrix),Ze.setValue(H,"viewMatrix",A.matrixWorldInverse);const Yt=Ze.map.cameraPosition;Yt!==void 0&&Yt.setValue(H,wi.setFromMatrixPosition(A.matrixWorld)),vt.logarithmicDepthBuffer&&Ze.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ze.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),G!==A&&(G=A,yr=!0,ns=!0)}if(Ce.needsLights&&(gn.state.sunShadowMap.length>0&&Ze.setValue(H,"sunShadowMap",gn.state.sunShadowMap,Be),gn.state.directionalShadowMap.length>0&&Ze.setValue(H,"directionalShadowMap",gn.state.directionalShadowMap,Be),gn.state.spotShadowMap.length>0&&Ze.setValue(H,"spotShadowMap",gn.state.spotShadowMap,Be),gn.state.pointShadowMap.length>0&&Ze.setValue(H,"pointShadowMap",gn.state.pointShadowMap,Be)),$.isSkinnedMesh){Ze.setOptional(H,$,"bindMatrix"),Ze.setOptional(H,$,"bindMatrixInverse");const Mt=$.skeleton;Mt&&(Mt.boneTexture===null&&Mt.computeBoneTexture(),Ze.setValue(H,"boneTexture",Mt.boneTexture,Be))}$.isBatchedMesh&&(Ze.setOptional(H,$,"batchingTexture"),Ze.setValue(H,"batchingTexture",$._matricesTexture,Be),Ze.setOptional(H,$,"batchingIdTexture"),Ze.setValue(H,"batchingIdTexture",$._indirectTexture,Be),Ze.setOptional(H,$,"batchingColorTexture"),$._colorsTexture!==null&&Ze.setValue(H,"batchingColorTexture",$._colorsTexture,Be));const ci=Z.morphAttributes;if((ci.position!==void 0||ci.normal!==void 0||ci.color!==void 0)&&te.update($,Z,cn),(yr||Ce.receiveShadow!==$.receiveShadow)&&(Ce.receiveShadow=$.receiveShadow,Ze.setValue(H,"receiveShadow",$.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&k.environment!==null&&(en.envMapIntensity.value=k.environmentIntensity),en.dfgLUT!==void 0&&(en.dfgLUT.value=AC()),yr){if(Ze.setValue(H,"toneMappingExposure",C.toneMappingExposure),Ce.needsLights&&Yy(en,ns),me&&j.fog===!0&&ce.refreshFogUniforms(en,me),ce.refreshMaterialUniforms(en,j,ve,Ee,w.state.transmissionRenderTarget[A.id]),Ce.needsLights&&Ce.numLightProbeGrids>0){const Mt=E;let Yt=0;for(const Gi of w.state.lightProbeGridArray)Gi.texture!==null&&(Mt.textures[Yt]=Gi.texture,Mt.min[Yt]=Gi.boundingBox.min,Mt.max[Yt]=Gi.boundingBox.max,Mt.resolution[Yt]=Gi.resolution,Yt++);for(const Gi in Mt)Mt[Gi].length=Yt;en.probesSH.value=Mt.textures,en.probesMin.value=Mt.min,en.probesMax.value=Mt.max,en.probesResolution.value=Mt.resolution}wc.upload(H,xm(Ce),en,Be)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(wc.upload(H,xm(Ce),en,Be),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ze.setValue(H,"center",$.center),Ze.setValue(H,"modelViewMatrix",$.modelViewMatrix),Ze.setValue(H,"normalMatrix",$.normalMatrix),Ze.setValue(H,"modelMatrix",$.matrixWorld),j.uniformsGroups!==void 0){const Mt=j.uniformsGroups;for(let Yt=0,Gi=Mt.length;Yt<Gi;Yt++){const Mm=Mt[Yt];Ne.update(Mm,cn),Ne.bind(Mm,cn)}}return cn}function Yy(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.sunLights.needsUpdate=k,A.sunLightShadows.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function qy(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return L},this.getRenderTarget=function(){return O},this.setRenderTargetTextures=function(A,k,Z){const j=Ue.get(A);j.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),Ue.get(A.texture).__webglTexture=k,Ue.get(A.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Z,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,k){const Z=Ue.get(A);Z.__webglFramebuffer=k,Z.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,Z=0){O=A,K=k,L=Z;let j=null,$=!1,me=!1;if(A){const fe=Ue.get(A);if(fe.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(H.FRAMEBUFFER,fe.__webglFramebuffer),Y.copy(A.viewport),ie.copy(A.scissor),Te=A.scissorTest,_e.viewport(Y),_e.scissor(ie),_e.setScissorTest(Te),U=-1;return}else if(fe.__webglFramebuffer===void 0)Be.setupRenderTarget(A);else if(fe.__hasExternalTextures)Be.rebindTextures(A,Ue.get(A.texture).__webglTexture,Ue.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){const He=A.depthTexture;if(fe.__boundDepthTexture!==He){if(He!==null&&Ue.has(He)&&(A.width!==He.image.width||A.height!==He.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Be.setupDepthRenderbuffer(A)}}const Me=A.texture;(Me.isData3DTexture||Me.isDataArrayTexture||Me.isCompressedArrayTexture)&&(me=!0);const Pe=Ue.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Pe[k])?j=Pe[k][Z]:j=Pe[k],$=!0):A.samples>0&&Be.useMultisampledRTT(A)===!1?j=Ue.get(A).__webglMultisampledFramebuffer:Array.isArray(Pe)?j=Pe[Z]:j=Pe,Y.copy(A.viewport),ie.copy(A.scissor),Te=A.scissorTest}else Y.copy(Ie).multiplyScalar(ve).floor(),ie.copy(rt).multiplyScalar(ve).floor(),Te=ct;if(Z!==0&&(j=z),_e.bindFramebuffer(H.FRAMEBUFFER,j)&&_e.drawBuffers(A,j),_e.viewport(Y),_e.scissor(ie),_e.setScissorTest(Te),$){const fe=Ue.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+k,fe.__webglTexture,Z)}else if(me){const fe=k;for(let Me=0;Me<A.textures.length;Me++){const Pe=Ue.get(A.textures[Me]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+Me,Pe.__webglTexture,Z,fe)}}else if(A!==null&&Z!==0){const fe=Ue.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,fe.__webglTexture,Z)}U=-1};function Sm(A){const k=Ue.get(A);return(k.__readFormat!==A.format||k.__readType!==A.type)&&(k.__readFormat=A.format,k.__readType=A.type,k.__formatReadable=vt.textureFormatReadable(A.format),k.__typeReadable=vt.textureTypeReadable(A.type)),k}this.readRenderTargetPixels=function(A,k,Z,j,$,me,be,fe=0){if(!(A&&A.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Me=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(Me=Me[be],Array.isArray(Me)&&(Me=Me[0])),Me){_e.bindFramebuffer(H.FRAMEBUFFER,Me);try{const Pe=A.textures[fe],He=Pe.format,Ye=Pe.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+fe);const Re=Sm(Pe);if(Re.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Re.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-j&&Z>=0&&Z<=A.height-$&&H.readPixels(k,Z,j,$,oe.convert(He),oe.convert(Ye),me)}finally{const Pe=O!==null?Ue.get(O).__webglFramebuffer:null;_e.bindFramebuffer(H.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(A,k,Z,j,$,me,be,fe=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Me=Ue.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&be!==void 0&&(Me=Me[be],Array.isArray(Me)&&(Me=Me[0])),Me)if(k>=0&&k<=A.width-j&&Z>=0&&Z<=A.height-$){_e.bindFramebuffer(H.FRAMEBUFFER,Me);const Pe=A.textures[fe],He=Pe.format,Ye=Pe.type;A.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+fe);const Re=Sm(Pe);if(Re.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Re.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const qe=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,qe),H.bufferData(H.PIXEL_PACK_BUFFER,me.byteLength,H.STREAM_READ),H.readPixels(k,Z,j,$,oe.convert(He),oe.convert(Ye),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);const Dt=O!==null?Ue.get(O).__webglFramebuffer:null;_e.bindFramebuffer(H.FRAMEBUFFER,Dt);const ft=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await Vw(H,ft,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,qe),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,me),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(qe),H.deleteSync(ft),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,k=null,Z=0){const j=Math.pow(2,-Z),$=Math.floor(A.image.width*j),me=Math.floor(A.image.height*j),be=k!==null?k.x:0,fe=k!==null?k.y:0;Be.setTexture2D(A,0),H.copyTexSubImage2D(H.TEXTURE_2D,Z,0,0,be,fe,$,me),_e.unbindTexture()},this.copyTextureToTexture=function(A,k,Z=null,j=null,$=0,me=0){let be,fe,Me,Pe,He,Ye,Re,qe,Dt;const ft=A.isCompressedTexture?A.mipmaps[me]:A.image;if(Z!==null)be=Z.max.x-Z.min.x,fe=Z.max.y-Z.min.y,Me=Z.isBox3?Z.max.z-Z.min.z:1,Pe=Z.min.x,He=Z.min.y,Ye=Z.isBox3?Z.min.z:0;else{const Ze=Math.pow(2,-$);be=Math.floor(ft.width*Ze),fe=Math.floor(ft.height*Ze),A.isDataArrayTexture?Me=ft.depth:A.isData3DTexture?Me=Math.floor(ft.depth*Ze):Me=1,Pe=0,He=0,Ye=0}j!==null?(Re=j.x,qe=j.y,Dt=j.z):(Re=0,qe=0,Dt=0);const ut=oe.convert(k.format),ln=oe.convert(k.type);let Ce;k.isData3DTexture?(Be.setTexture3D(k,0),Ce=H.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(Be.setTexture2DArray(k,0),Ce=H.TEXTURE_2D_ARRAY):(Be.setTexture2D(k,0),Ce=H.TEXTURE_2D),_e.activeTexture(H.TEXTURE0),_e.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,k.flipY),_e.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),_e.pixelStorei(H.UNPACK_ALIGNMENT,k.unpackAlignment);const gn=_e.getParameter(H.UNPACK_ROW_LENGTH),et=_e.getParameter(H.UNPACK_IMAGE_HEIGHT),ts=_e.getParameter(H.UNPACK_SKIP_PIXELS),cn=_e.getParameter(H.UNPACK_SKIP_ROWS),tl=_e.getParameter(H.UNPACK_SKIP_IMAGES);_e.pixelStorei(H.UNPACK_ROW_LENGTH,ft.width),_e.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ft.height),_e.pixelStorei(H.UNPACK_SKIP_PIXELS,Pe),_e.pixelStorei(H.UNPACK_SKIP_ROWS,He),_e.pixelStorei(H.UNPACK_SKIP_IMAGES,Ye);const yr=A.isDataArrayTexture||A.isData3DTexture,ns=k.isDataArrayTexture||k.isData3DTexture;if(A.isDepthTexture){const Ze=Ue.get(A),en=Ue.get(k),ci=Ue.get(Ze.__renderTarget),Mt=Ue.get(en.__renderTarget);_e.bindFramebuffer(H.READ_FRAMEBUFFER,ci.__webglFramebuffer),_e.bindFramebuffer(H.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let Yt=0;Yt<Me;Yt++)yr&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ue.get(A).__webglTexture,$,Ye+Yt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ue.get(k).__webglTexture,me,Dt+Yt)),H.blitFramebuffer(Pe,He,Pe+be,He+fe,Re,qe,Re+be,qe+fe,H.DEPTH_BUFFER_BIT,H.NEAREST);_e.bindFramebuffer(H.READ_FRAMEBUFFER,null),_e.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if($!==0||A.isRenderTargetTexture||Ue.has(A)){const Ze=Ue.get(A),en=Ue.get(k);_e.bindFramebuffer(H.READ_FRAMEBUFFER,P),_e.bindFramebuffer(H.DRAW_FRAMEBUFFER,W);for(let ci=0;ci<Me;ci++)yr?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ze.__webglTexture,$,Ye+ci):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ze.__webglTexture,$),ns?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,en.__webglTexture,me,Dt+ci):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,en.__webglTexture,me),$!==0?H.blitFramebuffer(Pe,He,Pe+be,He+fe,Re,qe,Re+be,qe+fe,H.COLOR_BUFFER_BIT,H.NEAREST):ns?H.copyTexSubImage3D(Ce,me,Re,qe,Dt+ci,Pe,He,be,fe):H.copyTexSubImage2D(Ce,me,Re,qe,Pe,He,be,fe);_e.bindFramebuffer(H.READ_FRAMEBUFFER,null),_e.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else ns?A.isDataTexture||A.isData3DTexture?H.texSubImage3D(Ce,me,Re,qe,Dt,be,fe,Me,ut,ln,ft.data):k.isCompressedArrayTexture?H.compressedTexSubImage3D(Ce,me,Re,qe,Dt,be,fe,Me,ut,ft.data):H.texSubImage3D(Ce,me,Re,qe,Dt,be,fe,Me,ut,ln,ft):A.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,me,Re,qe,be,fe,ut,ln,ft.data):A.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,me,Re,qe,ft.width,ft.height,ut,ft.data):H.texSubImage2D(H.TEXTURE_2D,me,Re,qe,be,fe,ut,ln,ft);_e.pixelStorei(H.UNPACK_ROW_LENGTH,gn),_e.pixelStorei(H.UNPACK_IMAGE_HEIGHT,et),_e.pixelStorei(H.UNPACK_SKIP_PIXELS,ts),_e.pixelStorei(H.UNPACK_SKIP_ROWS,cn),_e.pixelStorei(H.UNPACK_SKIP_IMAGES,tl),me===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&H.generateMipmap(Ce),_e.unbindTexture()},this.initRenderTarget=function(A){Ue.get(A).__webglFramebuffer===void 0&&Be.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Be.setTextureCube(A,0):A.isData3DTexture?Be.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Be.setTexture2DArray(A,0):Be.setTexture2D(A,0),_e.unbindTexture()},this.resetState=function(){K=0,L=0,O=null,_e.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),n.unpackColorSpace=Ke._getUnpackColorSpace()}}const t_={type:"change"},sm={type:"start"},Fy={type:"end"},Ql=new Ko,n_=new Ji,CC=Math.cos(70*$w.DEG2RAD),zt=new N,Pn=2*Math.PI,tt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Yd=1e-6;class Oy extends I1{constructor(e,n=null){super(e,n),this.state=tt.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ma.ROTATE,MIDDLE:ma.DOLLY,RIGHT:ma.PAN},this.touches={ONE:oa.ROTATE,TWO:oa.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new Hi,this._lastTargetPosition=new N,this._quat=new Hi().setFromUnitVectors(e.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new P0,this._sphericalDelta=new P0,this._scale=1,this._panOffset=new N,this._rotateStart=new Le,this._rotateEnd=new Le,this._rotateDelta=new Le,this._panStart=new Le,this._panEnd=new Le,this._panDelta=new Le,this._dollyStart=new Le,this._dollyEnd=new Le,this._dollyDelta=new Le,this._dollyDirection=new N,this._mouse=new Le,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=NC.bind(this),this._onPointerDown=PC.bind(this),this._onPointerUp=LC.bind(this),this._onContextMenu=BC.bind(this),this._onMouseWheel=UC.bind(this),this._onKeyDown=FC.bind(this),this._onTouchStart=OC.bind(this),this._onTouchMove=kC.bind(this),this._onMouseDown=DC.bind(this),this._onMouseMove=IC.bind(this),this._interceptControlDown=zC.bind(this),this._interceptControlUp=HC.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=tt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(t_),this.update(),this.state=tt.NONE}pan(e,n){this._pan(e,n),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const n=this.object.position;zt.copy(n).sub(this.target),zt.applyQuaternion(this._quat),this._spherical.setFromVector3(zt),this.autoRotate&&this.state===tt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Pn:i>Math.PI&&(i-=Pn),r<-Math.PI?r+=Pn:r>Math.PI&&(r-=Pn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(zt.setFromSpherical(this._spherical),zt.applyQuaternion(this._quatInverse),n.copy(this.target).add(zt),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=zt.length();a=this._clampDistance(o*this._scale);const c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){const o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;const l=new N(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=zt.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Ql.origin.copy(this.object.position),Ql.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Ql.direction))<CC?this.object.lookAt(this.target):(n_.setFromNormalAndCoplanarPoint(this.object.up,this.target),Ql.intersectPlane(n_,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Yd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Yd||this._lastTargetPosition.distanceToSquared(this.target)>Yd?(this.dispatchEvent(t_),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Pn/60*this.autoRotateSpeed*e:Pn/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){zt.setFromMatrixColumn(n,0),zt.multiplyScalar(-e),this._panOffset.add(zt)}_panUp(e,n){this.screenSpacePanning===!0?zt.setFromMatrixColumn(n,1):(zt.setFromMatrixColumn(n,0),zt.crossVectors(this.object.up,zt)),zt.multiplyScalar(e),this._panOffset.add(zt)}_pan(e,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;zt.copy(r).sub(this.target);let s=zt.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*n*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=n-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Pn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Pn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Pn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+n.x)*.5,o=(e.pageY+n.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new Le,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function PC(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function NC(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function LC(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(Fy),this.state=tt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function DC(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case ma.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=tt.DOLLY;break;case ma.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=tt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=tt.ROTATE}break;case ma.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=tt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=tt.PAN}break;default:this.state=tt.NONE}this.state!==tt.NONE&&this.dispatchEvent(sm)}function IC(t){switch(this.state){case tt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case tt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function UC(t){this.enabled===!1||this.enableZoom===!1||this.state!==tt.NONE||(t.preventDefault(),this.dispatchEvent(sm),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(Fy))}function FC(t){this.enabled!==!1&&this._handleKeyDown(t)}function OC(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case oa.ROTATE:if(this.enableRotate===!1){this.state=tt.NONE;break}this._handleTouchStartRotate(t),this.state=tt.TOUCH_ROTATE;break;case oa.PAN:if(this.enablePan===!1){this.state=tt.NONE;break}this._handleTouchStartPan(t),this.state=tt.TOUCH_PAN;break;default:this.state=tt.NONE}break;case 2:switch(this.touches.TWO){case oa.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=tt.TOUCH_DOLLY_PAN;break;case oa.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=tt.TOUCH_DOLLY_ROTATE;break;default:this.state=tt.NONE}break;default:this.state=tt.NONE}this.state!==tt.NONE&&this.dispatchEvent(sm)}function kC(t){switch(this._trackPointer(t),this.state){case tt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case tt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case tt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case tt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=tt.NONE}}function BC(t){this.enabled!==!1&&t.preventDefault()}function zC(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function HC(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const GC=7292115e-11;let ec=null,i_=-1;function VC(){const t=B.state;if(!t)return 0;if(!B.settings.smooth||t.paused)return t.t;const e=t.lagging?t.warp_achieved:t.warp,n=Math.min(.25,Math.max(0,(performance.now()-B.recvAt)/1e3));return t.t+n*e}function Uu(){const t=performance.now();if(ec&&t-i_<4)return ec;i_=t;const e=B.state,n=wt("orbit.r_eci"),i=wt("orbit.v_eci"),r=wt("att.q_bi"),s=wt("att.w_b"),a=wt("env.sun_eci"),o={t:(e==null?void 0:e.t)??0,r:new N,v:new N,q:new Hi,gmst:Ae("env.gmst")||0,sunEci:new N(1,0,0),sunB:new N(1,0,0),nadirB:new N(0,0,1),velB:new N(1,0,0),ok:!1};if(!e||!n||!i||!r||!a||!r.every(isFinite)||!n.every(isFinite))return ec=o,o;const c=VC();o.t=c;const l=c-Ae("orbit.t_state"),h=new N(n[0],n[1],n[2]),d=new N(i[0],i[1],i[2]);if(isFinite(l)&&Math.abs(l)<30){const y=h.clone().multiplyScalar(-3986004418e5/h.lengthSq()/h.length());o.r.copy(h).addScaledVector(d,l).addScaledVector(y,.5*l*l),o.v.copy(d).addScaledVector(y,l)}else o.r.copy(h),o.v.copy(d);o.q.set(r[1],r[2],r[3],r[0]);const u=c-e.t;if(s&&s.every(isFinite)&&u>0){const y=new N(s[0],s[1],s[2]),_=y.length()*u;_>1e-9&&o.q.multiply(new Hi().setFromAxisAngle(y.normalize(),_))}o.q.normalize();const f=e.t-(e.met%1+1)%1;o.gmst=(Ae("env.gmst")||0)+GC*(c-f);const g=o.q.clone().invert();return o.sunEci.set(a[0],a[1],a[2]).normalize(),o.sunB.copy(o.sunEci).applyQuaternion(g),o.nadirB.copy(o.r).negate().normalize().applyQuaternion(g),o.velB.copy(o.v).normalize().applyQuaternion(g),o.ok=!0,ec=o,o}function ky(t){var g;const e=(g=B.slow)==null?void 0:g.gs;if(!e||!t.ok)return null;const n=6378137,i=1/298.257223563,r=i*(2-i),s=Math.sin(e.lat),a=Math.cos(e.lat),o=n/Math.sqrt(1-r*s*s),c=(o+e.alt)*a*Math.cos(e.lon),l=(o+e.alt)*a*Math.sin(e.lon),h=(o*(1-r)+e.alt)*s,d=Math.cos(t.gmst),u=Math.sin(t.gmst);return new N(d*c-u*l,u*c+d*l,h).sub(t.r).applyQuaternion(t.q.clone().invert())}const qd=10;class am{constructor(e=5){this.group=new rn,this.a=new N,this.b=new N,this.phase=0;const n=new ht().setFromPoints([new N,new N(1,0,0)]);this.line=new gr(n,new $n({color:8116367,transparent:!0,opacity:.9,depthTest:!1})),this.line.renderOrder=8;const i=()=>{const r=new ht;return r.setAttribute("position",new bn(new Float32Array(qd*3),3)),r};this.dl=new _s(i(),new sr({color:8255999,size:e,sizeAttenuation:!1,depthTest:!1,transparent:!0})),this.ul=new _s(i(),new sr({color:16757575,size:e,sizeAttenuation:!1,depthTest:!1,transparent:!0})),this.dl.renderOrder=this.ul.renderOrder=9,this.group.add(this.line,this.dl,this.ul),this.group.visible=!1}update(e,n,i){var g;const r=Ae("gs.in_view")>.5;if(this.group.visible=r,!r)return;this.a.copy(e),this.b.copy(n);const s=this.line.geometry.getAttribute("position");s.setXYZ(0,e.x,e.y,e.z),s.setXYZ(1,n.x,n.y,n.z),s.needsUpdate=!0,this.line.geometry.computeBoundingSphere();const a=Ae("comms.margin"),o=((g=B.params.get("limits.margin_min"))==null?void 0:g.value)??0,c=Ae("comms.link_up")>.5,l=!c||a<o?16739179:a<o+3?16757575:8116367;this.line.material.color.setHex(l);const h=B.settings.linkFx,d=h&&c&&Ae("comms.tx_frac")>.05,u=h&&Ae("comms.ul_ok")>.5;this.dl.visible=d,this.ul.visible=u,this.phase=(this.phase+i*.5)%1;const f=(y,_,p)=>{const v=y.geometry.getAttribute("position");for(let S=0;S<qd;S++){const E=(S/qd+this.phase)%1;v.setXYZ(S,_.x+(p.x-_.x)*E,_.y+(p.y-_.y)*E,_.z+(p.z-_.z)*E)}v.needsUpdate=!0,y.geometry.computeBoundingSphere()};d&&f(this.dl,this.a,this.b),u&&f(this.ul,this.b,this.a)}}function By(){var n;const t=Ae("comms.margin"),e=((n=B.params.get("limits.margin_min"))==null?void 0:n.value)??0;return Ae("comms.link_up")<.5||t<e?"#ff6b6b":t<e+3?"#ffb347":"#7bd88f"}const WC="modulepreload",jC=function(t){return"/"+t},r_={},XC=function(e,n,i){let r=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),o=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));r=Promise.allSettled(n.map(c=>{if(c=jC(c),c in r_)return;r_[c]=!0;const l=c.endsWith(".css"),h=l?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${h}`))return;const d=document.createElement("link");if(d.rel=l?"stylesheet":WC,l||(d.as="script"),d.crossOrigin="",d.href=c,o&&d.setAttribute("nonce",o),document.head.appendChild(d),l)return new Promise((u,f)=>{d.addEventListener("load",u),d.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${c}`)))})}))}function s(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return r.then(a=>{for(const o of a||[])o.status==="rejected"&&s(o.reason);return e().catch(s)})};function $C(t){return t}function YC(t){if(t==null)return $C;var e,n,i=t.scale[0],r=t.scale[1],s=t.translate[0],a=t.translate[1];return function(o,c){c||(e=n=0);var l=2,h=o.length,d=new Array(h);for(d[0]=(e+=o[0])*i+s,d[1]=(n+=o[1])*r+a;l<h;)d[l]=o[l],++l;return d}}function qC(t,e){for(var n,i=t.length,r=i-e;r<--i;)n=t[r],t[r++]=t[i],t[i]=n}function KC(t,e){return typeof e=="string"&&(e=t.objects[e]),e.type==="GeometryCollection"?{type:"FeatureCollection",features:e.geometries.map(function(n){return s_(t,n)})}:s_(t,e)}function s_(t,e){var n=e.id,i=e.bbox,r=e.properties==null?{}:e.properties,s=zy(t,e);return n==null&&i==null?{type:"Feature",properties:r,geometry:s}:i==null?{type:"Feature",id:n,properties:r,geometry:s}:{type:"Feature",id:n,bbox:i,properties:r,geometry:s}}function zy(t,e){var n=YC(t.transform),i=t.arcs;function r(h,d){d.length&&d.pop();for(var u=i[h<0?~h:h],f=0,g=u.length;f<g;++f)d.push(n(u[f],f));h<0&&qC(d,g)}function s(h){return n(h)}function a(h){for(var d=[],u=0,f=h.length;u<f;++u)r(h[u],d);return d.length<2&&d.push(d[0]),d}function o(h){for(var d=a(h);d.length<4;)d.push(d[0]);return d}function c(h){return h.map(o)}function l(h){var d=h.type,u;switch(d){case"GeometryCollection":return{type:d,geometries:h.geometries.map(l)};case"Point":u=s(h.coordinates);break;case"MultiPoint":u=h.coordinates.map(s);break;case"LineString":u=a(h.arcs);break;case"MultiLineString":u=h.arcs.map(a);break;case"Polygon":u=c(h.arcs);break;case"MultiPolygon":u=h.arcs.map(c);break;default:return null}return{type:d,coordinates:u}}return l(e)}function ZC(t,e){var n={},i={},r={},s=[],a=-1;e.forEach(function(l,h){var d=t.arcs[l<0?~l:l],u;d.length<3&&!d[1][0]&&!d[1][1]&&(u=e[++a],e[a]=l,e[h]=u)}),e.forEach(function(l){var h=o(l),d=h[0],u=h[1],f,g;if(f=r[d])if(delete r[f.end],f.push(l),f.end=u,g=i[u]){delete i[g.start];var y=g===f?f:f.concat(g);i[y.start=f.start]=r[y.end=g.end]=y}else i[f.start]=r[f.end]=f;else if(f=i[u])if(delete i[f.start],f.unshift(l),f.start=d,g=r[d]){delete r[g.end];var _=g===f?f:g.concat(f);i[_.start=g.start]=r[_.end=f.end]=_}else i[f.start]=r[f.end]=f;else f=[l],i[f.start=d]=r[f.end=u]=f});function o(l){var h=t.arcs[l<0?~l:l],d=h[0],u;return t.transform?(u=[0,0],h.forEach(function(f){u[0]+=f[0],u[1]+=f[1]})):u=h[h.length-1],l<0?[u,d]:[d,u]}function c(l,h){for(var d in l){var u=l[d];delete h[u.start],delete u.start,delete u.end,u.forEach(function(f){n[f<0?~f:f]=1}),s.push(u)}}return c(r,i),c(i,r),e.forEach(function(l){n[l<0?~l:l]||s.push([l])}),s}function a_(t){return zy(t,JC.apply(this,arguments))}function JC(t,e,n){var i,r,s;if(arguments.length>1)i=QC(t,e,n);else for(r=0,i=new Array(s=t.arcs.length);r<s;++r)i[r]=r;return{type:"MultiLineString",arcs:ZC(t,i)}}function QC(t,e,n){var i=[],r=[],s;function a(d){var u=d<0?~d:d;(r[u]||(r[u]=[])).push({i:d,g:s})}function o(d){d.forEach(a)}function c(d){d.forEach(o)}function l(d){d.forEach(c)}function h(d){switch(s=d,d.type){case"GeometryCollection":d.geometries.forEach(h);break;case"LineString":o(d.arcs);break;case"MultiLineString":case"Polygon":c(d.arcs);break;case"MultiPolygon":l(d.arcs);break}}return h(e),r.forEach(n==null?function(d){i.push(d[0].i)}:function(d){n(d[0].g,d[d.length-1].g)&&i.push(d[0].i)}),i}const yn=6378.137;async function eP(){const n=document.createElement("canvas");n.width=4096,n.height=2048;const i=n.getContext("2d"),r=i.createLinearGradient(0,0,0,2048);r.addColorStop(0,"#10283a"),r.addColorStop(.5,"#15364d"),r.addColorStop(1,"#10283a"),i.fillStyle=r,i.fillRect(0,0,4096,2048);const s=o=>(o+180)/360*4096,a=o=>(90-o)/180*2048;i.lineWidth=1;for(let o=-180;o<=180;o+=15)i.strokeStyle=o===0?"rgba(120,170,190,0.35)":"rgba(90,140,160,0.13)",i.beginPath(),i.moveTo(s(o),0),i.lineTo(s(o),2048),i.stroke();for(let o=-75;o<=75;o+=15)i.strokeStyle=o===0?"rgba(120,170,190,0.35)":"rgba(90,140,160,0.13)",i.beginPath(),i.moveTo(0,a(o)),i.lineTo(4096,a(o)),i.stroke();try{const o=(await XC(async()=>{const{default:g}=await import("./countries-50m-DSKO3Yzx.js");return{default:g}},[])).default,c=o.objects.countries,l=KC(o,o.objects.land),h=g=>{let y=null;g.forEach(([_,p],v)=>{v===0||y!==null&&Math.abs(_-y)>180?i.moveTo(s(_),a(p)):i.lineTo(s(_),a(p)),y=_})};i.fillStyle="#3a6458",i.beginPath();const d="features"in l?l.features:[l];for(const g of d){const y=g.geometry;if(!y)continue;const _=y.type==="Polygon"?[y.coordinates]:y.type==="MultiPolygon"?y.coordinates:[];for(const p of _)for(const v of p)h(v),i.closePath()}i.fill("evenodd");const u=a_(o,c,(g,y)=>g!==y);i.strokeStyle="rgba(140,190,180,0.28)",i.lineWidth=1.2,i.beginPath();for(const g of u.coordinates)h(g);i.stroke();const f=a_(o,c,(g,y)=>g===y);i.strokeStyle="rgba(150,215,205,0.55)",i.lineWidth=1.6,i.beginPath();for(const g of f.coordinates)h(g);i.stroke()}catch(o){console.warn("world-atlas not available, plain globe",o)}return n}const tP=`
varying vec2 vUv;
varying vec3 vNormalW;
void main() {
  vUv = uv;
  vNormalW = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,nP=`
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
}`,iP=`
uniform vec3 sunDir;
varying vec3 vNormalW;
varying vec3 vView;
void main() {
  float rim = pow(1.0 - abs(dot(normalize(vNormalW), normalize(vView))), 3.0);
  float lit = smoothstep(-0.35, 0.35, dot(normalize(vNormalW), normalize(sunDir)));
  gl_FragColor = vec4(vec3(0.30, 0.65, 0.90) * rim * (0.12 + 0.88 * lit), rim * (0.15 + 0.6 * lit));
}`,rP=`
varying vec3 vNormalW;
varying vec3 vView;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vNormalW = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
  vView = cameraPosition - wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;let Kd=null;function sP(){if(Kd)return Kd;const t=new an;return t.colorSpace=Zt,t.anisotropy=8,eP().then(e=>{t.image=e,t.needsUpdate=!0}),Kd=t,t}function aP(t,e=3e3,n=1.6){let i=7;const r=()=>(i=i*16807%2147483647)/2147483647,s=new Float32Array(e*3),a=new Float32Array(e*3);for(let c=0;c<e;c++){const l=r()*2-1,h=r()*Math.PI*2,d=Math.sqrt(1-l*l);s.set([t*d*Math.cos(h),t*d*Math.sin(h),t*l],c*3);const u=.25+.75*r()**3;a.set([u*.9,u*.95,u],c*3)}const o=new ht;return o.setAttribute("position",new bn(s,3)),o.setAttribute("color",new bn(a,3)),new _s(o,new sr({size:n,sizeAttenuation:!1,vertexColors:!0}))}function Hy(){const t=new rn,e=new rn;t.add(e);const n={value:new N(1,0,0)},i=sP(),r=new lu(yn,160,80);r.rotateX(Math.PI/2);const s=new _r({uniforms:{map:{value:i},sunDir:n},vertexShader:tP,fragmentShader:nP});e.add(new Ft(r,s));const a=new Ft(new lu(yn*1.025,96,48),new _r({uniforms:{sunDir:n},vertexShader:rP,fragmentShader:iP,transparent:!0,blending:ef,side:Tn,depthWrite:!1}));return t.add(a),{root:t,ecef:e,setSun:o=>n.value.copy(o).normalize()}}function o_(t,e,n=yn){return new N(n*Math.cos(t)*Math.cos(e),n*Math.cos(t)*Math.sin(e),n*Math.sin(t))}function ar(t,e="#c9d4da",n=13){const i=document.createElement("canvas"),r=i.getContext("2d"),s=`${n*2}px "JetBrains Mono", Consolas, ui-monospace, monospace`;r.font=s;const a=Math.ceil(r.measureText(t).width)+12;i.width=a,i.height=n*2+10,r.font=s,r.fillStyle=e,r.textBaseline="middle",r.fillText(t,6,i.height/2);const o=new Zo(i);o.colorSpace=Zt;const c=new ru(new Ho({map:o,depthTest:!1,transparent:!0,sizeAttenuation:!1})),l=.032*(n/13);return c.scale.set(l*i.width/i.height,l,1),c.center.set(-.08,.5),c.renderOrder=10,c}function js(t,e=1,n=!1){const i=new ht;i.setAttribute("position",new bn(new Float32Array(3*2048),3)),i.setDrawRange(0,0);const r=n?new Lu({color:t,dashSize:120,gapSize:90,transparent:!0,opacity:e}):new $n({color:t,transparent:e<1,opacity:e});return new gr(i,r)}function Xs(t,e){const n=t.geometry.getAttribute("position"),i=Math.min(e.length,n.count);for(let r=0;r<i;r++)n.setXYZ(r,e[r].x,e[r].y,e[r].z);n.needsUpdate=!0,t.geometry.setDrawRange(0,i),t.geometry.computeBoundingSphere(),t.material instanceof Lu&&t.computeLineDistances()}function oP(){let t=7;const e=()=>(t=t*16807%2147483647)/2147483647,n=3e3,i=new Float32Array(n*3),r=new Float32Array(n*3);for(let a=0;a<n;a++){const o=e()*2-1,c=e()*Math.PI*2,l=9e5,h=Math.sqrt(1-o*o);i.set([l*h*Math.cos(c),l*h*Math.sin(c),l*o],a*3);const d=.25+.75*e()**3;r.set([d*.9,d*.95,d],a*3)}const s=new ht;return s.setAttribute("position",new bn(i,3)),s.setAttribute("color",new bn(r,3)),new _s(s,new sr({size:1.6,sizeAttenuation:!1,vertexColors:!0}))}class lP{constructor(e){this.scene=new Qp,this.camera=new Hn(40,1,1,3e6),this.follow=!1,this.gsCircle=js(16757575,.75),this.trackPast=js(5951974,.35),this.trackFuture=js(5951974,.9),this.orbitPath=js(943e4,.55),this.sunLine=js(16765562,.7),this.nadirLine=js(5951974,.5,!0),this.link=new am(5),this.slowSeen=null,this.satPos=new N,this.ray=new wy,this.framed=!1,this.fieldGroup=new rn,this.fieldMission=-1,this.dtWall=0,this.camera.up.set(0,0,1),this.camera.position.set(24e3,-26e3,12e3),this.controls=new Oy(this.camera,e),this.controls.enableDamping=!0,this.controls.minDistance=7e3,this.controls.maxDistance=4e5,this.scene.background=new Fe(329482),this.scene.add(oP()),this.earth=Hy(),this.scene.add(this.earth.root),this.sat=new ru(new Ho({map:cP("#ffb347"),sizeAttenuation:!1,depthTest:!1})),this.sat.scale.set(.028,.028,1),this.sat.renderOrder=11,this.sat.userData.entity="sc",this.scene.add(this.sat),this.satLabel=ar("SC-1","#ffb347"),this.scene.add(this.satLabel),this.gs=new Ft(new Jo(70,220,4),new Pu({color:16757575})),this.gs.userData.entity="gs",this.earth.ecef.add(this.gs),this.gsLabel=ar("GLIWICE","#ffb347",11),this.earth.ecef.add(this.gsLabel,this.gsCircle,this.trackPast,this.trackFuture),this.orbitPath.userData.entity="orbit",this.scene.add(this.orbitPath,this.sunLine,this.nadirLine,this.link.group),this.sunSprite=new ru(new Ho({map:uP(),color:16769696,sizeAttenuation:!1,depthWrite:!1,transparent:!0})),this.sunSprite.scale.set(.09,.09,1),this.scene.add(this.sunSprite);const n=ar("SUN","#ffd27a",11);this.sunSprite.add(n),this.fieldGroup.visible=!1,this.earth.ecef.add(this.fieldGroup)}buildField(e){this.fieldGroup.clear();const n=new N(e[0],e[1],e[2]).normalize(),r=(Math.abs(n.z)<.9?new N(0,0,1):new N(1,0,0)).clone().cross(n).normalize(),s=n.clone().cross(r),a=new $n({color:10354538,transparent:!0,opacity:.35,depthWrite:!1}),o=new Lu({color:10354538,dashSize:300,gapSize:200,transparent:!0,opacity:.6});for(const h of[1.3,1.8,2.6,3.8,5.5]){const d=Math.acos(Math.sqrt(1/h));for(let u=0;u<10;u++){const f=u/10*Math.PI*2,g=r.clone().multiplyScalar(Math.cos(f)).add(s.clone().multiplyScalar(Math.sin(f))),y=[];for(let _=0;_<=80;_++){const p=-d+2*d*_/80,v=yn*h*Math.cos(p)**2;y.push(g.clone().multiplyScalar(v*Math.cos(p)).add(n.clone().multiplyScalar(v*Math.sin(p))))}this.fieldGroup.add(new gr(new ht().setFromPoints(y),a))}}const c=new gr(new ht().setFromPoints([n.clone().multiplyScalar(-yn*1.6),n.clone().multiplyScalar(yn*1.6)]),o);c.computeLineDistances(),this.fieldGroup.add(c);const l=ar("GEOMAG N","#9dff6a",10);l.position.copy(n.clone().multiplyScalar(-yn*1.65)),this.fieldGroup.add(l)}setActive(e){this.controls.enabled=e}resize(e,n){this.camera.aspect=e/n,this.camera.updateProjectionMatrix()}setFollow(e){if(this.follow=e,this.controls.minDistance=e?30:7e3,e){const n=this.camera.position.clone().sub(this.controls.target).setLength(3500);this.controls.target.copy(this.satPos),this.camera.position.copy(this.satPos).add(n)}else{const n=this.camera.position.clone().sub(this.controls.target);this.controls.target.set(0,0,0),this.camera.position.copy(n.setLength(Math.max(n.length(),4e4)))}}update(e=0){this.dtWall=e;const n=B.state;if(n){const a=Uu();this.earth.ecef.rotation.z=a.ok?a.gmst:Ae("env.gmst")||0;const o=wt("env.sun_eci");if(o){const c=new N(o[0],o[1],o[2]);if(this.earth.setSun(c),Xs(this.sunLine,[new N,c.clone().multiplyScalar(yn*2.2)]),this.sunSprite.position.copy(c.clone().multiplyScalar(6e5)),!this.framed){this.framed=!0;const l=new N(0,0,1).cross(c).normalize();this.camera.position.copy(c.clone().multiplyScalar(3e4).add(l.multiplyScalar(-22e3)).add(new N(0,0,14e3)))}}if(a.ok){const c=this.satPos.clone();if(this.satPos.copy(a.r).multiplyScalar(.001),this.sat.position.copy(this.satPos),this.satLabel.position.copy(this.satPos),Xs(this.nadirLine,[this.satPos,this.satPos.clone().setLength(yn)]),this.follow){const h=this.satPos.clone().sub(c);h.length()<2e3?this.camera.position.add(h):this.camera.position.add(this.satPos.clone().sub(this.controls.target)),this.controls.target.copy(this.satPos)}const l=this.gs.getWorldPosition(new N);this.link.update(this.satPos,l,this.dtWall)}}B.slow&&B.slow!==this.slowSeen&&this.updateSlow(),this.fieldGroup.visible=B.fieldLines,B.fieldLines&&n&&n.mission_id!==this.fieldMission&&(this.fieldMission=n.mission_id,fetch("/api/field").then(a=>a.json()).then(a=>this.buildField(a.dipole_ecef)).catch(()=>this.fieldMission=-1)),this.controls.update();const i=this.occluded(this.satPos);this.sat.material.opacity=i?.25:1,this.satLabel.material.opacity=i?.25:1,this.gsLabel.visible=!this.occluded(this.gsLabel.getWorldPosition(new N));const r=this.camera.position.distanceTo(this.controls.target),s=Math.max(.5,Math.min(r*.02,this.camera.position.length()-yn*1.05));Math.abs(s-this.camera.near)>.05*this.camera.near&&(this.camera.near=Math.max(.5,s),this.camera.far=25e5,this.camera.updateProjectionMatrix())}updateSlow(){var l;const e=B.slow;this.slowSeen=e,Xs(this.orbitPath,e.orbit_path.r.map(h=>new N(h[0],h[1],h[2]).multiplyScalar(.001)));const n=((l=B.state)==null?void 0:l.t)??e.t,i=[],r=[];e.ground_track.t.forEach((h,d)=>{const[u,f]=e.ground_track.latlon[d],g=o_(u,f,yn*1.002);h<=n&&i.push(g),h>=n-30&&r.push(g)}),Xs(this.trackPast,i),Xs(this.trackFuture,r);const{lat:s,lon:a}=e.gs,o=o_(s,a,1);this.gs.position.copy(o.clone().multiplyScalar(yn+60)),this.gs.quaternion.setFromUnitVectors(new N(0,1,0),o),this.gsLabel.position.copy(o.clone().multiplyScalar(yn+150));const c=Ae("gs.footprint");if(isFinite(c)){const h=new N(0,0,1).cross(o).normalize(),d=o.clone().cross(h),u=[];for(let f=0;f<=128;f++){const g=f/128*Math.PI*2;u.push(o.clone().multiplyScalar(Math.cos(c)).add(h.clone().multiplyScalar(Math.sin(c)*Math.cos(g))).add(d.clone().multiplyScalar(Math.sin(c)*Math.sin(g))).multiplyScalar(yn*1.003))}Xs(this.gsCircle,u)}}occluded(e){const n=this.camera.position,i=e.clone().sub(n),r=i.length();i.divideScalar(r);const s=n.dot(i),a=n.lengthSq()-(yn*.998)**2,o=s*s-a;if(o<0)return!1;const c=-s-Math.sqrt(o);return c>0&&c<r}pick(e){this.ray.setFromCamera(e,this.camera);const n=r=>r.clone().project(this.camera),i=r=>Math.hypot(n(r).x-e.x,n(r).y-e.y);return i(this.satPos)<.03?"sc":i(this.gs.getWorldPosition(new N))<.03?"gs":(this.ray.params.Line={threshold:this.camera.position.distanceTo(this.controls.target)*.01},this.ray.intersectObject(this.orbitPath).length?"orbit":this.ray.intersectObject(this.earth.root,!0).length?"env":null)}}function cP(t){const e=document.createElement("canvas");e.width=e.height=64;const n=e.getContext("2d");return n.strokeStyle=t,n.lineWidth=5,n.beginPath(),n.moveTo(32,6),n.lineTo(58,32),n.lineTo(32,58),n.lineTo(6,32),n.closePath(),n.stroke(),n.fillStyle=t,n.beginPath(),n.arc(32,32,7,0,Math.PI*2),n.fill(),new Zo(e)}function uP(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,"rgba(255,250,230,1)"),n.addColorStop(.15,"rgba(255,225,150,0.9)"),n.addColorStop(.4,"rgba(255,180,80,0.25)"),n.addColorStop(1,"rgba(255,160,60,0)"),e.fillStyle=n,e.fillRect(0,0,128,128),new Zo(t)}const dP=[[48,18,59],[65,69,171],[70,117,237],[57,162,252],[27,207,212],[36,236,166],[97,252,108],[164,252,59],[209,232,52],[243,198,58],[254,155,45],[243,99,21],[217,56,6],[177,25,1],[122,4,3]],hP=[[68,1,84],[72,40,120],[62,74,137],[49,104,142],[38,130,142],[31,158,137],[53,183,121],[109,205,89],[180,222,44],[253,231,37]];function fP(t,e){if(!isFinite(e))return[90,90,90];e=Math.min(1,Math.max(0,e))*(t.length-1);const n=Math.min(t.length-2,Math.floor(e)),i=e-n,r=t[n],s=t[n+1];return[r[0]+(s[0]-r[0])*i,r[1]+(s[1]-r[1])*i,r[2]+(s[2]-r[2])*i]}function Gy(t,e){return fP(t==="turbo"?dP:hP,e)}function pP(t,e){const[n,i,r]=Gy(t,e);return`rgb(${n|0},${i|0},${r|0})`}function mP(t){return`linear-gradient(90deg, ${Array.from({length:11},(n,i)=>`${pP(t,i/10)} ${i*10}%`).join(",")})`}const gP=/^[og]\s*(.+)?/,_P=/^mtllib /,vP=/^usemtl /,xP=/^usemap /,tc=/\s+/,l_=new N,Zd=new N,c_=new N,u_=new N,ni=new N,nc=new Fe;function yP(){const t={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(e,n){if(this.object&&this.object.fromDeclaration===!1){this.object.name=e,this.object.fromDeclaration=n!==!1;return}const i=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:e||"",fromDeclaration:n!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(r,s){const a=this._finalize(!1);a&&(a.inherited||a.groupCount<=0)&&this.materials.splice(a.index,1);const o={index:this.materials.length,name:r||"",mtllib:Array.isArray(s)&&s.length>0?s[s.length-1]:"",smooth:a!==void 0?a.smooth:this.smooth,groupStart:a!==void 0?a.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(c){const l={index:typeof c=="number"?c:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return l.clone=this.clone.bind(l),l}};return this.materials.push(o),o},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(r){const s=this.currentMaterial();if(s&&s.groupEnd===-1&&(s.groupEnd=this.geometry.vertices.length/3,s.groupCount=s.groupEnd-s.groupStart,s.inherited=!1),r&&this.materials.length>1)for(let a=this.materials.length-1;a>=0;a--)this.materials[a].groupCount<=0&&this.materials.splice(a,1);return r&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),s}},i&&i.name&&typeof i.clone=="function"){const r=i.clone(0);r.inherited=!0,this.object.materials.push(r)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(e,n){const i=parseInt(e,10);return(i>=0?i-1:i+n/3)*3},parseNormalIndex:function(e,n){const i=parseInt(e,10);return(i>=0?i-1:i+n/3)*3},parseUVIndex:function(e,n){const i=parseInt(e,10);return(i>=0?i-1:i+n/2)*2},addVertex:function(e,n,i){const r=this.vertices,s=this.object.geometry.vertices;s.push(r[e+0],r[e+1],r[e+2]),s.push(r[n+0],r[n+1],r[n+2]),s.push(r[i+0],r[i+1],r[i+2])},addVertexPoint:function(e){const n=this.vertices;this.object.geometry.vertices.push(n[e+0],n[e+1],n[e+2])},addVertexLine:function(e){const n=this.vertices;this.object.geometry.vertices.push(n[e+0],n[e+1],n[e+2])},addNormal:function(e,n,i){const r=this.normals,s=this.object.geometry.normals;s.push(r[e+0],r[e+1],r[e+2]),s.push(r[n+0],r[n+1],r[n+2]),s.push(r[i+0],r[i+1],r[i+2])},addFaceNormal:function(e,n,i){const r=this.vertices,s=this.object.geometry.normals;l_.fromArray(r,e),Zd.fromArray(r,n),c_.fromArray(r,i),ni.subVectors(c_,Zd),u_.subVectors(l_,Zd),ni.cross(u_),ni.normalize(),s.push(ni.x,ni.y,ni.z),s.push(ni.x,ni.y,ni.z),s.push(ni.x,ni.y,ni.z)},addColor:function(e,n,i){const r=this.colors,s=this.object.geometry.colors;r[e]!==void 0&&s.push(r[e+0],r[e+1],r[e+2]),r[n]!==void 0&&s.push(r[n+0],r[n+1],r[n+2]),r[i]!==void 0&&s.push(r[i+0],r[i+1],r[i+2])},addUV:function(e,n,i){const r=this.uvs,s=this.object.geometry.uvs;s.push(r[e+0],r[e+1]),s.push(r[n+0],r[n+1]),s.push(r[i+0],r[i+1])},addDefaultUV:function(){const e=this.object.geometry.uvs;e.push(0,0),e.push(0,0),e.push(0,0)},addUVLine:function(e){const n=this.uvs;this.object.geometry.uvs.push(n[e+0],n[e+1])},addFace:function(e,n,i,r,s,a,o,c,l){const h=this.vertices.length;let d=this.parseVertexIndex(e,h),u=this.parseVertexIndex(n,h),f=this.parseVertexIndex(i,h);if(this.addVertex(d,u,f),this.addColor(d,u,f),o!==void 0&&o!==""){const g=this.normals.length;d=this.parseNormalIndex(o,g),u=this.parseNormalIndex(c,g),f=this.parseNormalIndex(l,g),this.addNormal(d,u,f)}else this.addFaceNormal(d,u,f);if(r!==void 0&&r!==""){const g=this.uvs.length;d=this.parseUVIndex(r,g),u=this.parseUVIndex(s,g),f=this.parseUVIndex(a,g),this.addUV(d,u,f),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(e){this.object.geometry.type="Points";const n=this.vertices.length;for(let i=0,r=e.length;i<r;i++){const s=this.parseVertexIndex(e[i],n);this.addVertexPoint(s),this.addColor(s)}},addLineGeometry:function(e,n){this.object.geometry.type="Line";const i=this.vertices.length,r=this.uvs.length;for(let s=0,a=e.length-1;s<a;s++)this.addVertexLine(this.parseVertexIndex(e[s],i)),this.addVertexLine(this.parseVertexIndex(e[s+1],i));for(let s=0,a=n.length-1;s<a;s++)this.addUVLine(this.parseUVIndex(n[s],r)),this.addUVLine(this.parseUVIndex(n[s+1],r))}};return t.startObject("",!1),t}class SP extends nm{constructor(e){super(e),this.materials=null}load(e,n,i,r){const s=this,a=new R1(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{n(s.parse(o))}catch(c){r?r(c):console.error(c),s.manager.itemError(e)}},i,r)}setMaterials(e){return this.materials=e,this}parse(e){const n=new yP;e.indexOf(`\r
`)!==-1&&(e=e.replace(/\r\n/g,`
`)),e.indexOf(`\\
`)!==-1&&(e=e.replace(/\\\n/g,""));const i=e.split(`
`);let r=[];for(let o=0,c=i.length;o<c;o++){const l=i[o].trimStart();if(l.length===0)continue;const h=l.charAt(0);if(h!=="#")if(h==="v"){const d=l.split(tc);switch(d[0]){case"v":n.vertices.push(parseFloat(d[1]),parseFloat(d[2]),parseFloat(d[3])),d.length>=7?(nc.setRGB(parseFloat(d[4]),parseFloat(d[5]),parseFloat(d[6]),Zt),n.colors.push(nc.r,nc.g,nc.b)):n.colors.push(void 0,void 0,void 0);break;case"vn":n.normals.push(parseFloat(d[1]),parseFloat(d[2]),parseFloat(d[3]));break;case"vt":n.uvs.push(parseFloat(d[1]),parseFloat(d[2]));break}}else if(h==="f"){const u=l.slice(1).trim().split(tc),f=[];for(let y=0,_=u.length;y<_;y++){const p=u[y];if(p.length>0){const v=p.split("/");f.push(v)}}const g=f[0];for(let y=1,_=f.length-1;y<_;y++){const p=f[y],v=f[y+1];n.addFace(g[0],p[0],v[0],g[1],p[1],v[1],g[2],p[2],v[2])}}else if(h==="l"){const d=l.substring(1).trim().split(tc);let u=[];const f=[];if(l.indexOf("/")===-1)u=d;else for(let g=0,y=d.length;g<y;g++){const _=d[g].split("/");_[0]!==""&&u.push(_[0]),_[1]!==""&&f.push(_[1])}n.addLineGeometry(u,f)}else if(h==="p"){const u=l.slice(1).trim().split(tc);n.addPointGeometry(u)}else if((r=gP.exec(l))!==null){const d=(" "+r[0].slice(1).trim()).slice(1);n.startObject(d)}else if(vP.test(l))n.object.startMaterial(l.substring(7).trim(),n.materialLibraries);else if(_P.test(l))n.materialLibraries.push(l.substring(7).trim());else if(xP.test(l))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(h==="s"){if(r=l.split(" "),r.length>1){const u=r[1].trim().toLowerCase();n.object.smooth=u!=="0"&&u!=="off"}else n.object.smooth=!0;const d=n.object.currentMaterial();d&&(d.smooth=n.object.smooth)}else{if(l==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+l+'"')}}n.finalize();const s=new rn;if(s.materialLibraries=[].concat(n.materialLibraries),!(n.objects.length===1&&n.objects[0].geometry.vertices.length===0)===!0)for(let o=0,c=n.objects.length;o<c;o++){const l=n.objects[o],h=l.geometry,d=l.materials,u=h.type==="Line",f=h.type==="Points";let g=!1;if(h.vertices.length===0)continue;const y=new ht;y.setAttribute("position",new lt(h.vertices,3)),h.normals.length>0&&y.setAttribute("normal",new lt(h.normals,3)),h.colors.length>0&&(g=!0,y.setAttribute("color",new lt(h.colors,3))),h.hasUVIndices===!0&&y.setAttribute("uv",new lt(h.uvs,2));const _=[];for(let v=0,S=d.length;v<S;v++){const E=d[v],M=E.name+"_"+E.smooth+"_"+g;let w=n.materials[M];if(this.materials!==null){if(w=this.materials.create(E.name),u&&w&&!(w instanceof $n)){const x=new $n;Ei.prototype.copy.call(x,w),x.color.copy(w.color),w=x}else if(f&&w&&!(w instanceof sr)){const x=new sr({size:10,sizeAttenuation:!1});Ei.prototype.copy.call(x,w),x.color.copy(w.color),x.map=w.map,w=x}}w===void 0&&(u?w=new $n:f?w=new sr({size:1,sizeAttenuation:!1}):w=new M1,w.name=E.name,w.flatShading=!E.smooth,w.vertexColors=g,n.materials[M]=w),_.push(w)}let p;if(_.length>1){for(let v=0,S=d.length;v<S;v++){const E=d[v];y.addGroup(E.groupStart,E.groupCount,v)}u?p=new ou(y,_):f?p=new _s(y,_):p=new Ft(y,_)}else u?p=new ou(y,_[0]):f?p=new _s(y,_[0]):p=new Ft(y,_[0]);p.name=l.name,s.add(p)}else if(n.vertices.length>0){const o=new sr({size:1,sizeAttenuation:!1}),c=new ht;c.setAttribute("position",new lt(n.vertices,3)),n.colors.length>0&&n.colors[0]!==void 0&&(c.setAttribute("color",new lt(n.colors,3)),o.vertexColors=!0);const l=new _s(c,o);s.add(l)}return s}}const Ci=(t,e,n)=>{var r;const i=(r=t.get(e))==null?void 0:r.value;return typeof i=="number"?i*1e3:n},d_=(t,e,n)=>{var r;const i=(r=t.get(e))==null?void 0:r.value;return typeof i=="number"?i:n},Jd=-19;function MP(t,e=.06,n=.06,i=.94,r=.94){if(t<=0)return[];const s=Math.ceil(Math.sqrt(t)),a=Math.ceil(t/s),o=.02,c=(i-e-o*(s-1))/s,l=(r-n-o*(a-1))/a,h=[];for(let d=0;d<t;d++){const u=d%s,f=Math.floor(d/s);h.push([e+u*(c+o),n+f*(l+o),e+u*(c+o)+c,n+f*(l+o)+l])}return h}function h_(t,e,n,i,r,s=1){const a=[],o=Math.ceil(t/s),c=.015,l=(i-e-c*(s-1))/s,h=(r-n-c*(o-1))/o;for(let d=0;d<t;d++){const u=d%s,f=Math.floor(d/s);a.push([e+u*(l+c),n+f*(h+c),e+u*(l+c)+l,n+f*(h+c)+h])}return a}function Qa(t,e){const i={zm:[[.05,.05,.495,.3],[.505,.05,.95,.3],[.05,.7,.495,.95],[.505,.7,.95,.95],[.05,.315,.3,.495],[.05,.505,.3,.685],[.7,.315,.95,.495],[.7,.505,.95,.685]],yp:[[.05,.06,.495,.94],[.505,.06,.95,.94]],ym:[...h_(6,.06,.04,.94,.58,2),...h_(3,.3,.6,.7,.96)],xp:[[.05,.06,.495,.94],[.505,.06,.95,.94]],xm:[[.05,.06,.495,.94],[.505,.06,.95,.94]],wing:[[.04,.04,.495,.96],[.505,.04,.96,.96]]}[t];return i&&(t==="wing"||i.length===e)?i:MP(e)}const EP="#1c2846";function $s(t,e={}){const i=document.createElement("canvas");i.width=i.height=512;const r=i.getContext("2d");r.fillStyle=e.front?"#2c4f86":EP,r.fillRect(0,0,512,512),r.strokeStyle=e.front?"#5f86bd":"#34446a",r.lineWidth=6,r.strokeRect(3,3,506,506);for(const[a,o,c,l]of t){const h=a*512,d=o*512,u=(c-a)*512,f=(l-o)*512,g=r.createLinearGradient(h,d,h+u,d+f);g.addColorStop(0,"#2d3f78"),g.addColorStop(1,"#151f45"),r.fillStyle=g,r.fillRect(h,d,u,f),r.strokeStyle="rgba(170,190,230,0.35)",r.lineWidth=1.5,r.strokeRect(h+1,d+1,u-2,f-2);for(let y=1;y<3;y++)r.beginPath(),r.moveTo(h+u*y/3,d+3),r.lineTo(h+u*y/3,d+f-3),r.stroke()}e.hole&&(r.fillStyle="#0d1117",r.beginPath(),r.arc(512/2,512/2,40,0,Math.PI*2),r.fill(),r.strokeStyle="#8a7a62",r.lineWidth=4,r.stroke()),e.front&&(r.fillStyle="#dbe6f5",r.font="bold 50px Bahnschrift, 'Arial Narrow', sans-serif",r.textAlign="center",r.fillText("SPACECOFFEE-1",512/2,95),r.fillRect(512/2-150,118,300,3),r.fillRect(512/2-80,130,160,3),r.font="34px Bahnschrift, 'Arial Narrow', sans-serif",r.textAlign="left",r.fillText("Politechnika",512/2-70,205),r.fillText("Śląska",512/2-70,245),r.beginPath(),r.arc(512/2-120,215,34,0,Math.PI*2),r.lineWidth=6,r.strokeStyle="#dbe6f5",r.stroke(),r.fillRect(512/2-86,175,3,80));const s=new Zo(i);return s.colorSpace=Zt,s.anisotropy=4,s}function vn(t,e=16777215,n=.08,i=.6){const r=new Sy({color:e,metalness:n,roughness:i});return t&&(r.map=t),r}function pi(t,e,n,i,r={}){const s=new Ft(t,e);s.userData.entity=n,Object.assign(s.userData,r);const a=new ou(new xy(t,30),new $n({color:3820116,transparent:!0,opacity:.9}));return a.userData.isEdge=!0,s.add(a),i.push(s),s}function wP(t){var L,O,U,G;const e=new rn,n=[],i=[],r=((O=(L=t.get("sc.body_size"))==null?void 0:L.value)==null?void 0:O.map(Y=>Y*1e3))??[55,55,55],[s,a,o]=r,c=1,l=Y=>d_(t,`${Y}.cells`,0),h={shell:!0},d=new Ft(new Ht(s-1,a-1,o-1),vn(void 0,3818064,.3,.5));d.userData.core=!0,e.add(d),i.push(d);const u=pi(new Ht(s,a,c),vn($s([],{front:!0})),"face.zp",n,{...h,surface:"zp"});u.position.z=o/2+c/2,e.add(u);const f=pi(new Ht(s,a,c),vn($s(Qa("zm",l("face.zm")),{hole:!0})),"face.zm",n,{...h,surface:"zm"});f.position.z=-o/2-c/2,e.add(f);const g=pi(new Ht(s,c,o),vn($s(Qa("yp",l("face.yp")))),"face.yp",n,{...h,surface:"yp"});g.position.y=a/2+c/2,e.add(g);const y=Ci(t,"face.ym.plate_x",58),_=Ci(t,"face.ym.plate_z",64),p=Ci(t,"face.ym.plate_t",1.6),v=pi(new Ht(y,p,_),vn($s(Qa("ym",l("face.ym")))),"face.ym",n,{...h,surface:"ym"});v.position.y=-a/2-p/2,e.add(v);for(const Y of[1,-1]){const ie=new Ft(new Ht(8,4,12),vn(void 0,1119256,.4,.5));ie.position.set(Y*(y/2-5),-a/2-p-2,_/2-8),ie.userData.shell=!0,e.add(ie),i.push(ie)}for(const Y of[1,-1]){const ie=Y>0?"face.xp":"face.xm",Te=Y>0?"xp":"xm",q=pi(new Ht(c,a,o),vn($s(Qa(Te,l(ie)))),ie,n,{...h,surface:Te});q.position.x=Y*(s/2+c/2),e.add(q)}const S=((U=t.get("sc.deployed"))==null?void 0:U.value)!==!1;for(const Y of[1,-1]){const ie=Y>0?"wing.xp":"wing.xm",Te=Y>0?"wing_xp":"wing_xm",q=Ci(t,`${ie}.hinge_len`,50),le=Ci(t,`${ie}.span`,45),ge=S?d_(t,`${ie}.deploy_angle`,135*Math.PI/180):0,Ee=new rn;Ee.position.set(Y*(s/2+c),a/2,0);const ve=$s(Qa("wing",2));for(const yt of["outer","inner"]){const Ie=pi(new Ht(c/2,le,q),vn(ve),ie,n,{...h,surface:`${Te}_${yt}`});Ie.position.set(Y*(yt==="outer"?3*c/4:c/4),-le/2,0),Ee.add(Ie)}Ee.rotation.z=Y*ge;const ke=new Ft(new ps(1.2,1.2,q,12),vn(void 0,9081753,.8,.3));ke.rotation.x=Math.PI/2,ke.userData.shell=!0,Ee.add(ke),i.push(ke),e.add(Ee)}const E=Ci(t,"antenna.element_len",162),M=Ci(t,"antenna.tape_width",10),w=Ci(t,"antenna.mount_y",-6),x=vn(void 0,12104876,.85,.3),T=S?E:12;for(const Y of[1,-1]){const ie=pi(new Ht(T,M,.3),x.clone(),"antenna",n,{surface:"antenna"});ie.position.set(Y*(T/2+1),w,o/2+c+1),e.add(ie)}const I=pi(new Ht(22,M+2,1.2),vn(void 0,2969471,.3,.5),"antenna",n,{surface:"antenna"});I.position.set(0,w,o/2+c+.6),e.add(I);const C=pi(new ps(7,8,5,32),vn(void 0,1053720,.2,.15),"camera",n,{surface:"camera"});C.rotation.x=Math.PI/2,C.position.set(0,Jd,o/2+c+2.5),e.add(C);const F=new Ft(new tm(5,32),new Sy({color:13223096,metalness:.9,roughness:.15}));F.position.set(0,Jd,o/2+c+5.05),e.add(F),i.push(F);const V=Ci(t,"vat.diameter",16),z=Ci(t,"vat.length",8),P=pi(new ps(V/2,V/2,z,28),vn(void 0,9075300,.85,.3),"vat",n,{surface:"vat"});P.rotation.x=Math.PI/2,P.position.z=-o/2-c+2-z/2,e.add(P);const W=(Y,ie,Te,q,le,ge)=>{const Ee=pi(Y,vn(void 0,ie,.2,.55),Te,n,{internal:!0,surface:q});return Ee.position.set(...le),ge&&Ee.rotation.set(...ge),Ee.visible=!1,e.add(Ee),Ee},K=(((G=t.get("radio.size"))==null?void 0:G.value)??[.026,.016,.003]).map(Y=>Y*1e3);return W(new Ht(K[0],K[1],K[2]),3107642,"radio","radio",[0,8,o/2-.5-K[2]/2]),W(new Ht(16,16,14),3159098,"camera","camera",[0,Jd+2,o/2-13]),W(new Ht(48,48,1.6),2776942,"obc","obc",[0,0,2]),W(new ps(9,9,35,24),9071146,"battery","battery",[0,12,-10],[0,0,Math.PI/2]),W(new Ht(48,30,1.6),4868720,"eps","frame",[0,-14,-o/2+22]),{group:e,pickables:n,extras:i}}async function TP(t,e){if(!t.length)return null;const n=new SP,i=new rn,r=[],s=e.bodies??{},a=Object.keys(s),o=d=>s[d]??s[a.find(u=>d.toLowerCase().startsWith(u.toLowerCase()))??""],c={"face.zp":"zp","face.zm":"zm","face.yp":"yp","face.ym":"ym","face.xp":"xp","face.xm":"xm","wing.xp":"wing_xp_outer","wing.xm":"wing_xm_outer",battery:"battery",obc:"obc",radio:"radio",camera:"camera",vat:"vat"};for(const d of t){const u=await n.loadAsync(d);u.traverse(f=>{var y;if(!(f instanceof Ft))return;f.material=vn(void 0,10134699,.4,.5);const g=o(f.name)??o(((y=f.parent)==null?void 0:y.name)??"");if(g){f.userData.entity=g,f.userData.surface=c[g];const _=new ou(new xy(f.geometry,30),new $n({color:3820116}));_.userData.isEdge=!0,f.add(_),r.push(f)}}),i.add(u)}const l=e.units_to_mm??1;i.scale.setScalar(l);const h=e.origin_mm??[0,0,0];return i.position.set(h[0],h[1],h[2]),{group:i,pickables:r,extras:[]}}function bP(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,"rgba(255,252,240,1)"),n.addColorStop(.12,"rgba(255,236,180,0.95)"),n.addColorStop(.35,"rgba(255,190,90,0.3)"),n.addColorStop(1,"rgba(255,160,60,0)"),e.fillStyle=n,e.fillRect(0,0,128,128),new Zo(t)}class Vy{constructor(e,n,i,r=.08){this.earthDist=e,this.sunDist=i,this.group=new rn,this.holder=new rn,this.starHolder=new rn,this.earth=Hy(),this.holder.add(this.earth.root),this.stars=aP(n,3500,1.5),this.starHolder.add(this.stars),this.sun=new ru(new Ho({map:bP(),color:16773320,sizeAttenuation:!1,depthWrite:!1,transparent:!0})),this.sun.scale.set(r,r,1),this.group.add(this.starHolder,this.holder,this.sun)}update(){const e=Uu();if(!e.ok)return!1;const n=e.q.clone().invert(),i=e.r.length()/1e3;if(!(i>6e3))return!1;const r=this.earthDist>0?this.earthDist/i:1;return this.earth.ecef.rotation.z=e.gmst,this.holder.quaternion.copy(n),this.holder.scale.setScalar(r),this.holder.position.copy(e.r.clone().multiplyScalar(-.001).applyQuaternion(n).multiplyScalar(r)),this.earth.setSun(e.sunB),this.starHolder.quaternion.copy(n),this.sun.position.copy(e.sunB.clone().multiplyScalar(this.sunDist)),!0}}const Qd=48;class f_{constructor(e,n,i,r,s){this.radius=n,this.group=new rn,this.start=0;const a=new N().setComponent(e,1);this.u=new N().setComponent((e+1)%3,1),this.v=a.clone().cross(this.u);const o=new ht;o.setAttribute("position",new bn(new Float32Array((Qd+1)*3),3)),this.line=new gr(o,new $n({color:r,depthTest:!1,transparent:!0,linewidth:2})),this.head=new Ft(new Jo(n*.1,n*.28,10),new Pu({color:r,depthTest:!1,transparent:!0})),this.label=ar(s,"#"+new Fe(r).getHexString(),10),this.line.renderOrder=this.head.renderOrder=7,this.group.add(this.line,this.head,this.label),this.group.position.copy(a.multiplyScalar(i)),this.group.visible=!1}set(e,n){if(!isFinite(e)||Math.abs(e)<.005){this.group.visible=!1;return}this.group.visible=!0;const i=Math.max(-1,Math.min(1,e)),r=Math.PI*Math.abs(i),s=Math.sign(i);this.start+=s*n*(.6+2.5*Math.abs(i));const a=this.line.geometry.getAttribute("position"),o=this.radius,c=u=>this.u.clone().multiplyScalar(o*Math.cos(u)).add(this.v.clone().multiplyScalar(o*Math.sin(u)));for(let u=0;u<=Qd;u++){const f=c(this.start+s*r*(u/Qd));a.setXYZ(u,f.x,f.y,f.z)}a.needsUpdate=!0,this.line.geometry.computeBoundingSphere();const l=this.start+s*r,h=c(l),d=this.u.clone().multiplyScalar(-Math.sin(l)).add(this.v.clone().multiplyScalar(Math.cos(l))).multiplyScalar(s);this.head.position.copy(h),this.head.quaternion.setFromUnitVectors(new N(0,1,0),d.normalize()),this.label.position.copy(c(this.start+s*r*.5).multiplyScalar(1.25))}}const AP=/^(sc|face\.|wing\.|antenna|radio|vat)$|^(face|wing)\./,RP=new Fe(16757575),CP={temp:{label:"Temperature",unit:"°C",map:"turbo",value:t=>{const n=`thermal.t.${t.replace(/_(outer|inner)$/,"")}`;return B.channels.has(n)?Ae(n)-273.15:null}},power:{label:"Solar power",unit:"mW",map:"viridis",value:t=>B.channels.has(`eps.panel_${t}.p_out`)?Ae(`eps.panel_${t}.p_out`)*1e3:null},illum:{label:"Illumination (cos × lit)",unit:"",map:"viridis",range:[0,1],value:t=>B.channels.has(`illum.${t}`)?Ae(`illum.${t}`):null},heat:{label:"Absorbed heat",unit:"mW",map:"turbo",value:t=>B.channels.has(`eps.panel_${t}.q_abs`)?Ae(`eps.panel_${t}.q_abs`)*1e3:null}},Wy={min:0,max:1,label:"",unit:"",map:"turbo"};class PP{constructor(e){this.scene=new Qp,this.camera=new Hn(38,1,1,2e6),this.model=null,this.objModel=!1,this.geomRev=-1,this.sunLight=new A0(16773596,2.6),this.earthLight=new A0(7317720,.45),this.arrows={},this.tauArcs=[],this.rateArcs=[],this.link=new am(5),this.field=new rn,this.ray=new wy,this.lastSel="",this.lastHov="",this.lastLook={overlay:"",xray:!1},this.tOverlay=0,this.lastAbs=!1,this.camera.position.set(190,130,230),this.controls=new Oy(this.camera,e),this.controls.enableDamping=!0,this.controls.minDistance=50,this.controls.maxDistance=3e3,this.scene.background=new Fe(131845),this.scene.add(new L1(8952234,1.15)),this.scene.add(new C1(10466504,1712680,.6)),this.scene.add(this.sunLight,this.earthLight),this.sky=new Vy(1e5,6e5,8e5,.12),this.scene.add(this.sky.group);const n=[["+X",16736086,new N(1,0,0)],["+Y",8116367,new N(0,1,0)],["+Z",5938175,new N(0,0,1)]];for(const[s,a,o]of n){const c=new ht().setFromPoints([new N,o.clone().multiplyScalar(85)]),l=new gr(c,new $n({color:a,depthTest:!1,transparent:!0,opacity:.85}));l.renderOrder=5,this.scene.add(l);const h=ar(s,"#"+new Fe(a).getHexString(),11);h.position.copy(o.clone().multiplyScalar(90)),this.scene.add(h)}for(const[s,a,o]of[["sun",16761165,"SUN"],["nadir",5951974,"NADIR"],["vel",14257407,"VEL"]]){const c=new L0(new N(1,0,0),new N,140,a,12,6);c.line.material.depthTest=!1,c.renderOrder=6,this.scene.add(c);const l=ar(o,"#"+new Fe(a).getHexString(),11);this.scene.add(l),this.arrows[s]={arrow:c,label:l}}for(let s=0;s<3;s++){const a="XYZ"[s];this.tauArcs.push(new f_(s,15,62,16742973,`τ${a}`)),this.rateArcs.push(new f_(s,25,62,5951974,`ω${a}`)),this.scene.add(this.tauArcs[s].group,this.rateArcs[s].group)}this.scene.add(this.link.group),this.fieldArrow=new L0(new N(1,0,0),new N,260,10354538,14,7),this.fieldArrow.traverse(s=>{const a=s.material;a&&(a.depthTest=!1,a.transparent=!0)}),this.fieldArrow.renderOrder=6,this.field.add(this.fieldArrow);const i=new Lu({color:10354538,dashSize:10,gapSize:8,transparent:!0,opacity:.45});for(const[s,a]of[[-1,-1],[-1,1],[1,-1],[1,1],[0,1.6],[0,-1.6],[1.6,0],[-1.6,0]]){const o=new gr(new ht().setFromPoints([new N(-400,s*70,a*70),new N(400,s*70,a*70)]),i);o.computeLineDistances(),this.field.add(o)}const r=ar("B","#9dff6a",12);r.position.set(270,0,0),this.field.add(r),this.field.visible=!1,this.scene.add(this.field),fetch("/api/model").then(s=>s.json()).then(async s=>{const a=await TP(s.files,s.map);a&&(this.model&&this.scene.remove(this.model.group),this.model=a,this.objModel=!0,this.scene.add(a.group),this.lastSel="",this.lastLook.overlay="?")}).catch(()=>{})}setActive(e){this.controls.enabled=e}resize(e,n){this.camera.aspect=e/n,this.camera.updateProjectionMatrix()}rebuildIfNeeded(){if(this.objModel||!B.params.size)return;let e=0;for(const n of B.params.values())AP.test(n.entity)&&(e=Math.max(e,n.rev));if(!(e===this.geomRev&&this.model)){this.geomRev=e,this.model&&this.scene.remove(this.model.group),this.model=wP(B.params);for(const n of this.model.pickables){const i=n.material;n.userData.baseMap=i.map,n.userData.baseColor=i.color.clone()}this.scene.add(this.model.group),this.lastSel="",this.lastLook.overlay="?"}}applyLook(e){if(!this.model)return;const n=B.overlay,i=B.xray||n!=="none",r=n!==this.lastLook.overlay||i!==this.lastLook.xray||n==="temp"&&B.tempAbsolute!==this.lastAbs;if(this.lastAbs=B.tempAbsolute,r){this.lastLook={overlay:n,xray:i};for(const d of this.model.pickables){const u=d.material;d.userData.internal&&(d.visible=i);const f=!!d.userData.shell;u.transparent=i&&f,u.opacity=i&&f?n!=="none"?.55:.18:1,u.depthWrite=!(i&&f),n==="none"&&(u.map=d.userData.baseMap??null,u.color.copy(d.userData.baseColor)),u.needsUpdate=!0}for(const d of this.model.extras){d.visible=!(i&&d.userData.core);const u=d.material;u&&d.userData.shell&&(u.transparent=i,u.opacity=i?.18:1,u.depthWrite=!i)}this.tOverlay=0}if(n==="none"||e-this.tOverlay<250)return;this.tOverlay=e;const s=CP[n],a=n==="temp"&&B.tempAbsolute,o=d=>{const u=s.value(d);if(!a||u===null)return u;const f=Hp(d.replace(/_(outer|inner)$/,""));return f?(u-f.min)/(f.max-f.min):null},c=this.model.pickables.map(d=>[d,d.userData.surface?o(d.userData.surface):null]);let l=1/0,h=-1/0;for(const[,d]of c)d!==null&&isFinite(d)&&(l=Math.min(l,d),h=Math.max(h,d));if(a)[l,h]=[0,1];else if(s.range)[l,h]=s.range;else if(!isFinite(l))[l,h]=[0,1];else{const d=Math.max(h-l,n==="temp"?10:50),u=d>200?50:d>50?10:5;l=Math.floor(l/u)*u,h=Math.max(l+u,Math.ceil((l+d)/u)*u,Math.ceil(h/u)*u),(n==="power"||n==="heat")&&(l=Math.min(0,l))}Object.assign(Wy,a?{min:0,max:1,label:"Temperature within operating limits",unit:"0 = min, 1 = max",map:s.map}:{min:l,max:h,label:s.label,unit:s.unit,map:s.map});for(const[d,u]of c){const f=d.material;if(f.map=null,u===null||!isFinite(u))f.color.setRGB(.25,.27,.3);else{const[g,y,_]=Gy(s.map,(u-l)/(h-l||1));f.color.setRGB(g/255,y/255,_/255,Zt)}f.needsUpdate=!0}}update(e=0){var f;this.rebuildIfNeeded(),this.sky.update();const n=g=>{const y=wt(g);return y?new N(y[0],y[1],y[2]):null},i=Uu(),r=Ae("env.sun_fraction");for(const[g,y]of[["sun","att.sun_b"],["nadir","att.nadir_b"],["vel","att.vel_b"]]){const _=i.ok?(g==="sun"?i.sunB:g==="nadir"?i.nadirB:i.velB).clone():n(y);if(!_||_.lengthSq()<.5)continue;const p=this.arrows[g];p.arrow.setDirection(_.clone().normalize()),p.label.position.copy(_.clone().normalize().multiplyScalar(150)),g==="sun"&&(this.sunLight.position.copy(_.clone().multiplyScalar(500)),this.sunLight.intensity=2.6*(isFinite(r)?r:1)),g==="nadir"&&this.earthLight.position.copy(_.clone().multiplyScalar(500))}const s=wt("att.tau_mtq"),a=wt("att.w_b"),o=wt("att.b_b"),l=(((f=B.params.get("adcs.mtq_dipole"))==null?void 0:f.value)||.05)*(o?Math.hypot(o[0],o[1],o[2]):0),h=B.settings.rateFull*Math.PI/180;for(let g=0;g<3;g++)this.tauArcs[g].set(s&&l>0?s[g]/l:0,e),this.rateArcs[g].set(a?a[g]/h:0,e);const d=ky(i);d?this.link.update(new N,d.normalize().multiplyScalar(420),e):this.link.group.visible=!1,this.field.visible=B.fieldLines;const u=n("att.b_b");if(B.fieldLines&&u&&u.lengthSq()>0&&this.field.quaternion.setFromUnitVectors(new N(1,0,0),u.normalize()),this.applyLook(performance.now()),this.model&&(B.selected!==this.lastSel||B.hovered!==this.lastHov)){this.lastSel=B.selected,this.lastHov=B.hovered;for(const g of this.model.pickables){const y=g.userData.entity,_=g.material,p=y===B.selected,v=y===B.hovered;_.emissive=p?RP:v?new Fe(5951974):new Fe(0),_.emissiveIntensity=p?.35:v?.18:0;for(const S of g.children)S.userData.isEdge&&S.material.color.set(p?16757575:v?5951974:3820116)}}this.controls.update()}pick(e){if(!this.model)return null;this.ray.setFromCamera(e,this.camera);const n=this.model.pickables.filter(a=>{var o;return a.visible&&((o=a.parent)==null?void 0:o.visible)!==!1}),i=this.ray.intersectObjects(n,!1),s=(B.xray||B.overlay!=="none")&&i.find(a=>a.object.userData.internal)||i[0];return(s==null?void 0:s.object.userData.entity)??null}}class NP{constructor(){this.scene=new Qp,this.camera=new Hn(30,1,.5,3e6),this.aspect=1,this.link=new am(6),this.scene.background=new Fe(0),this.sky=new Vy(0,15e5,25e5,.05),this.scene.add(this.sky.group,this.link.group),this.gsMark=ar("◎ GLIWICE","#ffb347",12),this.gsMark.material.depthTest=!1,this.scene.add(this.gsMark),this.camera.quaternion.setFromAxisAngle(new N(0,1,0),Math.PI)}setActive(){}resize(e,n){this.aspect=e/n,this.applyFov()}applyFov(){var r;const e=((r=B.params.get("camera.fov_h"))==null?void 0:r.value)??50*Math.PI/180,i=2*Math.atan(Math.tan(e/2)/this.aspect)*180/Math.PI;(Math.abs(i-this.camera.fov)>1e-6||this.camera.aspect!==this.aspect)&&(this.camera.fov=i,this.camera.aspect=this.aspect,this.camera.updateProjectionMatrix())}update(e=0){this.applyFov(),this.sky.update();const n=ky(Uu()),i=!!n&&Ae("gs.in_view")>.5;if(this.gsMark.visible=i,n&&i){const r=n.multiplyScalar(.001);this.gsMark.position.copy(r),this.link.update(new N(0,-.3,1.5),r,e)}else this.link.group.visible=!1}}class LP{constructor(e){this.host=e,this.views={},this.active="orbit",this.raf=0,this.last=performance.now(),this.down=null,this.onPick=()=>{},this.onHover=()=>{},this.renderer=new RC({antialias:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.outputColorSpace=Zt,this.renderer.toneMapping=Wp,this.renderer.toneMappingExposure=1.05,e.appendChild(this.renderer.domElement);const n=this.renderer.domElement;this.views.orbit=new lP(n),this.views.satellite=new PP(n),this.views.camera=new NP,this.setView("orbit"),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(e),this.resize(),n.addEventListener("pointerdown",r=>this.down={x:r.clientX,y:r.clientY}),n.addEventListener("pointerup",r=>{if(this.down&&Math.hypot(r.clientX-this.down.x,r.clientY-this.down.y)<4){const s=this.pickAt(r);s&&this.onPick(s)}this.down=null}),n.addEventListener("pointermove",r=>{r.buttons||this.onHover(this.pickAt(r))});const i=()=>{this.raf=requestAnimationFrame(i);const r=performance.now(),s=(r-this.last)/1e3;this.last=r;const a=this.views[this.active];if(!a){this.renderer.setClearColor(461067),this.renderer.clear();return}a.update(s),this.renderer.render(a.scene,a.camera)};i()}setView(e){this.active=e;for(const[n,i]of Object.entries(this.views))i==null||i.setActive(n===e);this.resize()}view(e){return this.views[e]}pickAt(e){const n=this.views[this.active];if(!(n!=null&&n.pick))return null;const i=this.renderer.domElement.getBoundingClientRect(),r=new Le((e.clientX-i.left)/i.width*2-1,-((e.clientY-i.top)/i.height)*2+1);return n.pick(r)}resize(){const e=this.host.clientWidth,n=this.host.clientHeight;if(!(!e||!n)){this.renderer.setSize(e,n);for(const i of Object.values(this.views))i==null||i.resize(e,n)}}dispose(){cancelAnimationFrame(this.raf),this.ro.disconnect(),this.renderer.dispose(),this.renderer.domElement.remove()}}function DP(){const t=Se.useRef(null),[e,n]=Se.useState(null),i=Se.useRef(null);return i.current=e,Se.useEffect(()=>{let r=!0;const s=()=>Dn("GET","/api/sky").then(o=>r&&n(o)).catch(()=>{});s();const a=setInterval(s,3e3);return()=>{r=!1,clearInterval(a)}},[]),Se.useEffect(()=>{let r=0,s=0;const a=o=>{var C,F,V;if(r=requestAnimationFrame(a),o-s<100)return;s=o;const c=t.current;if(!c)return;const l=window.devicePixelRatio||1,h=c.clientWidth,d=c.clientHeight;(c.width!==h*l||c.height!==d*l)&&(c.width=h*l,c.height=d*l);const u=c.getContext("2d");u.setTransform(l,0,0,l,0,0),u.fillStyle="#05080b",u.fillRect(0,0,h,d);const f=Math.min(h,d)/2-36,g=h/2,y=d/2+6,_=(z,P)=>{const W=f*(1-Math.max(-.05555555555555555,P/(Math.PI/2)));return[g+W*Math.sin(z),y-W*Math.cos(z)]},p=u.createRadialGradient(g,y,0,g,y,f);p.addColorStop(0,"#0b1620"),p.addColorStop(1,"#08111a"),u.fillStyle=p,u.beginPath(),u.arc(g,y,f,0,2*Math.PI),u.fill(),u.font="10px ui-monospace, Consolas, monospace";for(const z of[0,15,30,45,60,75])u.strokeStyle=z===0?"#3a5866":"#1a2a33",u.lineWidth=z===0?1.5:1,u.beginPath(),u.arc(g,y,f*(1-z/90),0,2*Math.PI),u.stroke(),z&&(u.fillStyle="#3b4a53",u.fillText(`${z}°`,g+3,y-f*(1-z/90)+11));const v=((C=B.slow)==null?void 0:C.gs.min_elev)??0;u.strokeStyle="rgba(255,179,71,0.35)",u.setLineDash([4,4]),u.beginPath(),u.arc(g,y,f*(1-v/(Math.PI/2)),0,2*Math.PI),u.stroke(),u.setLineDash([]);for(let z=0;z<360;z+=30){const[P,W]=_(z*Math.PI/180,0);u.strokeStyle="#16242c",u.beginPath(),u.moveTo(g,y),u.lineTo(P,W),u.stroke();const[K,L]=[g+(f+16)*Math.sin(z*Math.PI/180),y-(f+16)*Math.cos(z*Math.PI/180)];u.fillStyle=z%90===0?"#ffb347":"#4c5d66",u.font=z%90===0?"bold 13px Bahnschrift, sans-serif":"10px ui-monospace, monospace",u.textAlign="center",u.textBaseline="middle",u.fillText(z%90===0?["N","E","S","W"][z/90]:`${z}`,K,L)}u.textAlign="left",u.textBaseline="alphabetic";const S=i.current,E=((F=B.state)==null?void 0:F.t)??0;if(S!=null&&S.pass){const z=S.pass.track;u.lineWidth=2;for(let W=1;W<z.length;W++){if(z[W][2]<-.09&&z[W-1][2]<-.09)continue;u.strokeStyle=z[W][0]<E?"rgba(90,209,230,0.35)":"#5ad1e6";const[K,L]=_(z[W-1][1],z[W-1][2]),[O,U]=_(z[W][1],z[W][2]);u.beginPath(),u.moveTo(K,L),u.lineTo(O,U),u.stroke()}u.lineWidth=1;const P=(W,K,L)=>{const[O,U]=_(W,K);u.fillStyle="#5ad1e6",u.beginPath(),u.arc(O,U,3,0,2*Math.PI),u.fill(),u.fillStyle="#8fb8c4",u.font="10px ui-monospace, monospace",u.fillText(L,O+6,U-4)};P(S.pass.aos_az,v,`AOS ${En(S.pass.aos,!1)}`),P(S.pass.los_az,v,`LOS ${En(S.pass.los,!1)}`),P(S.pass.tca_az,S.pass.max_el,`TCA ${(S.pass.max_el*nt).toFixed(0)}°`)}if(S!=null&&S.sun){const[z,P]=_(S.sun.az,S.sun.el);S.sun.el>-5/nt?(u.fillStyle="#ffd27a",u.beginPath(),u.arc(z,P,7,0,2*Math.PI),u.fill(),u.fillText("SUN",z+10,P+4)):(u.fillStyle="#5a5040",u.font="10px ui-monospace, monospace",u.fillText(`SUN below horizon (${(S.sun.el*nt).toFixed(0)}°)`,10,d-10))}const M=Ae("comms.rot_az"),w=Ae("comms.rot_el"),x=((V=B.params.get("gs.rf.beamwidth"))==null?void 0:V.value)??.6;if(isFinite(M)&&isFinite(w)){u.fillStyle="rgba(255,179,71,0.12)",u.strokeStyle="rgba(255,179,71,0.6)",u.beginPath();const z=[Math.cos(w)*Math.sin(M),Math.cos(w)*Math.cos(M),Math.sin(w)],P=Math.abs(z[2])>.95?[0,1,0]:[0,0,1],W=IP(p_(P,z)),K=p_(z,W);for(let U=0;U<=48;U++){const G=U/48*2*Math.PI,Y=Math.cos(x/2),ie=Math.sin(x/2),Te=[0,1,2].map(ge=>Y*z[ge]+ie*(Math.cos(G)*W[ge]+Math.sin(G)*K[ge])),[q,le]=_(Math.atan2(Te[0],Te[1]),Math.asin(Math.max(-1,Math.min(1,Te[2]))));U===0?u.moveTo(q,le):u.lineTo(q,le)}u.fill(),u.stroke();const[L,O]=_(M,w);u.strokeStyle="#ffb347",u.lineWidth=2,u.beginPath(),u.moveTo(L-7,O),u.lineTo(L+7,O),u.moveTo(L,O-7),u.lineTo(L,O+7),u.stroke(),u.lineWidth=1,u.fillStyle="#ffb347",u.font="10px ui-monospace, monospace",u.fillText("YAGI",L+9,O+12)}const T=Ae("gs.az"),I=Ae("gs.el");if(isFinite(T)&&I>-5/nt){const[z,P]=_(T,I),W=Ae("gs.in_view")>.5;u.fillStyle=W?"#7bd88f":"#66767f",u.beginPath(),u.moveTo(z,P-7),u.lineTo(z+7,P),u.lineTo(z,P+7),u.lineTo(z-7,P),u.closePath(),u.fill(),u.fillText("SC-1",z+9,P-6)}};return r=requestAnimationFrame(a),()=>cancelAnimationFrame(r)},[]),m.jsxs("div",{className:"groundview",children:[m.jsx("canvas",{ref:t}),m.jsx(UP,{sky:e})]})}function p_(t,e){return[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]]}function IP(t){const e=Math.hypot(t[0],t[1],t[2])||1;return t.map(n=>n/e)}function UP({sky:t}){var s,a,o;Ot();const e=Ae("gs.in_view")>.5,n=((s=B.state)==null?void 0:s.t)??0,i=t==null?void 0:t.pass,r=Ae("comms.margin");return m.jsxs("div",{className:"hud",children:[m.jsx(Pi,{k:"STATUS",v:e?"IN VIEW":i?`AOS in ${Yr(i.aos-n)}`:"—"}),m.jsx(Pi,{k:"AZ / EL",v:`${(Ae("gs.az")*nt).toFixed(0)}° / ${(Ae("gs.el")*nt).toFixed(1)}°`}),m.jsx(Pi,{k:"RANGE",v:`${it(Ae("gs.range")/1e3)} km`}),m.jsx(Pi,{k:"DOPPLER",v:`${it(Ae("gs.doppler")/1e3)} kHz`}),m.jsx(Pi,{k:"MARGIN",v:`${it(r)} dB`,cls:Ru(Da("comms.margin",r))}),m.jsx(Pi,{k:"SF",v:`SF${Ae("comms.sf").toFixed(0)}${Ae("comms.link_up")>.5?" · LINK":""}`}),m.jsx(Pi,{k:"ROTATOR",v:`${(Ae("comms.rot_az")*nt).toFixed(0)}° / ${(Ae("comms.rot_el")*nt).toFixed(0)}° ${((o=(a=B.channels.get("comms.rot_state"))==null?void 0:a.enum)==null?void 0:o[Math.round(Ae("comms.rot_state"))])??""}`}),m.jsx(Pi,{k:"ROT SPEED",v:`${(Ae("comms.rot_az_rate")*nt).toFixed(1)} / ${(Ae("comms.rot_el_rate")*nt).toFixed(1)} °/s`}),m.jsx(Pi,{k:"POINT ERR",v:`${(Ae("comms.point_err")*nt).toFixed(1)}°`}),i&&m.jsx(Pi,{k:"PASS",v:`${En(i.aos,!1)}–${En(i.los,!1)} max ${(i.max_el*nt).toFixed(0)}°`}),m.jsxs("div",{className:"hud-legend",children:[m.jsxs("span",{children:[m.jsx("i",{style:{background:"#5ad1e6"}}),"PASS TRACK"]}),m.jsxs("span",{children:[m.jsx("i",{style:{background:"#ffb347"}}),"YAGI + BEAM"]}),m.jsxs("span",{children:[m.jsx("i",{style:{background:"#ffd27a"}}),"SUN"]})]})]})}function Pi({k:t,v:e,cls:n=""}){return m.jsxs("div",{className:"hud-row",children:[m.jsx("span",{children:t}),m.jsx("b",{className:"num "+n,children:e})]})}const FP=[["orbit","ORBIT"],["satellite","SATELLITE"],["ground","GROUND"],["camera","CAMERA"]],OP=[["none","none"],["temp","temperature"],["power","solar power"],["illum","illumination"],["heat","absorbed heat"]];function kP(){const t=Se.useRef(null),e=Se.useRef(null),[n,i]=Se.useState("orbit"),[r,s]=Se.useState(!1);return Ot(),Se.useEffect(()=>{const a=new LP(t.current);return a.onPick=zp,a.onHover=qh,e.current=a,()=>a.dispose()},[]),Se.useEffect(()=>{var a;return(a=e.current)==null?void 0:a.setView(n)},[n]),Se.useEffect(()=>{var a,o;return(o=(a=e.current)==null?void 0:a.view("orbit"))==null?void 0:o.setFollow(r)},[r]),m.jsxs("div",{className:"viewer",children:[m.jsxs("div",{className:"view-tabs",children:[FP.map(([a,o])=>m.jsx("button",{className:"tab"+(n===a?" on":""),onClick:()=>i(a),children:o},a)),m.jsx("div",{className:"spacer"}),(n==="orbit"||n==="satellite")&&m.jsx("button",{className:"chip"+(B.fieldLines?" on":""),title:"Geomagnetic field lines",onClick:()=>lr({fieldLines:!B.fieldLines}),children:"B FIELD"}),n==="satellite"&&m.jsxs(m.Fragment,{children:[m.jsx("span",{className:"vt-label",children:"OVERLAY"}),m.jsx("select",{className:"vt-select",value:B.overlay,onChange:a=>lr({overlay:a.target.value}),children:OP.map(([a,o])=>m.jsx("option",{value:a,children:o},a))}),B.overlay==="temp"&&m.jsxs("span",{className:"seg",title:"Relative: colours span the current min..max. Absolute: each part coloured within its own operating limits (0 = min, 1 = max).",children:[m.jsx("button",{className:B.tempAbsolute?"":"on",onClick:()=>Dg(!1),children:"REL"}),m.jsx("button",{className:B.tempAbsolute?"on":"",onClick:()=>Dg(!0),children:"ABS"})]}),m.jsx("button",{className:"chip"+(B.xray||B.overlay!=="none"?" on":""),title:"Translucent shell, internal blocks visible (always on with an overlay)",onClick:()=>lr({xray:!B.xray}),children:"X-RAY"})]}),n==="orbit"&&m.jsx("button",{className:"chip"+(r?" on":""),onClick:()=>s(!r),children:"FOLLOW SAT"})]}),m.jsx("div",{className:"view-host",ref:t}),n==="orbit"&&m.jsx(BP,{}),n==="satellite"&&m.jsx(zP,{}),n==="satellite"&&B.overlay!=="none"&&m.jsx(HP,{}),n==="ground"&&m.jsx("div",{className:"view-overlay",children:m.jsx(DP,{})}),n==="camera"&&m.jsx(GP,{})]})}function om({title:t,children:e}){const[n,i]=Se.useState(!0);return B.settings.showHud?m.jsxs("div",{className:"hud"+(n?"":" closed"),children:[m.jsxs("div",{className:"hud-title",onClick:()=>i(!n),title:"Collapse / expand",children:[t," ",m.jsx("span",{children:n?"▾":"▸"})]}),n&&e]}):null}function BP(){return Ot(),m.jsxs(om,{title:"ORBIT",children:[m.jsx(Pt,{k:"Altitude",v:`${it(Ae("orbit.alt")/1e3)} km`,tip:"Geodetic altitude (orbit.alt)"}),m.jsx(Pt,{k:"Lat / lon",v:`${(Ae("orbit.lat")*nt).toFixed(1)}° ${(Ae("orbit.lon")*nt).toFixed(1)}°`,tip:"Sub-satellite point (orbit.lat, orbit.lon)"}),m.jsx(Pt,{k:"Inclination",v:`${(Ae("orbit.inc")*nt).toFixed(2)}°`,tip:"Osculating inclination (orbit.inc)"}),m.jsx(Pt,{k:"Beta angle",v:`${(Ae("env.beta")*nt).toFixed(0)}°`,tip:"Angle between the Sun and the orbit plane (env.beta)"}),m.jsx(Pt,{k:"Local time",v:`${it(Ae("env.lst")/3600)} h`,tip:"Mean local solar time below the satellite (env.lst)"}),m.jsx(Pt,{k:"Period",v:`${it(Ae("orbit.period")/60)} min`,tip:"Orbital period (orbit.period)"}),m.jsxs("div",{className:"hud-legend",children:[m.jsxs("span",{children:[m.jsx("i",{style:{background:"#ffb347"}}),"SC / GS"]}),m.jsxs("span",{children:[m.jsx("i",{style:{background:"#5ad1e6"}}),"TRACK"]}),m.jsxs("span",{children:[m.jsx("i",{style:{background:By()}}),"LINK"]}),B.fieldLines&&m.jsxs("span",{children:[m.jsx("i",{style:{background:"#9dff6a"}}),"B"]})]})]})}const ic=(t,e)=>t?t.map(e).join(" "):"—";function zP(){var a,o;Ot();const t=wt("att.q_bi"),e=wt("att.w_b"),n=wt("adcs.mtq_dipole"),i=wt("att.tau_mtq"),r=((o=(a=B.channels.get("adcs.mode"))==null?void 0:a.enum)==null?void 0:o[Math.round(Ae("adcs.mode"))])??"—",s=wt("att.b_b");return m.jsxs(om,{title:"ATTITUDE",children:[m.jsx(m_,{id:"att.model",label:"Model",tip:"att.model: ideal = attitude follows the target exactly; dynamic = rigid-body dynamics with magnetorquers"}),m.jsx(m_,{id:"adcs.mode",label:"ADCS mode",tip:"adcs.mode: commanded ADCS mode (live)"}),m.jsx(Pt,{k:"Active mode",v:r,tip:"adcs.mode channel: the mode the ADCS is running (can differ after an automatic transition)"}),m.jsx(Pt,{k:"Rotation rate",v:`${it(Ae("att.rate")*nt)} °/s`,tip:"att.rate: magnitude of the body angular rate (truth)"}),m.jsx(Pt,{k:"  x y z",v:ic(e,c=>(c*nt).toFixed(2)),tip:"att.w_b: body angular rate per axis, °/s (cyan arcs)"}),m.jsx(Pt,{k:"Pointing error",v:`${it(Ae("adcs.point_err")*nt)}°`,tip:"adcs.point_err: angle between the mode's primary axis and its target (0 in off/detumble)"}),m.jsx(Pt,{k:"MTQ torque",v:ic(i,c=>it(c*1e6,3)),tip:"att.tau_mtq: magnetorquer torque per body axis, µN·m (orange arcs; half circle = maximum m_max·|B|)"}),m.jsx(Pt,{k:"MTQ dipole",v:ic(n,c=>it(c*1e3,3)),tip:"adcs.mtq_dipole: commanded magnetic moment per axis, mA·m²"}),s&&m.jsx(Pt,{k:"Field |B|",v:`${it(Math.hypot(s[0],s[1],s[2])*1e6)} µT`,tip:"att.b_b: geomagnetic field strength at the satellite"}),m.jsx(Pt,{k:"Sunlight",v:`${(Ae("env.sun_fraction")*100).toFixed(0)} %`,tip:"env.sun_fraction: visible part of the solar disc"}),m.jsx(Pt,{k:"Attitude",v:ic(t,c=>c.toFixed(2)),tip:"att.q_bi: quaternion w x y z rotating body vectors into the inertial frame"}),m.jsxs("div",{className:"hud-legend",children:[m.jsxs("span",{children:[m.jsx("i",{style:{background:"#ffc14d"}}),"SUN"]}),m.jsxs("span",{children:[m.jsx("i",{style:{background:"#5ad1e6"}}),"NADIR / ω"]}),m.jsxs("span",{children:[m.jsx("i",{style:{background:"#d98cff"}}),"VEL"]}),m.jsxs("span",{children:[m.jsx("i",{style:{background:"#ff7a3d"}}),"τ MTQ"]}),m.jsxs("span",{children:[m.jsx("i",{style:{background:By()}}),"LINK"]})]})]})}function HP(){Ot();const t=Wy;return m.jsxs("div",{className:"legend",children:[m.jsxs("div",{className:"legend-title",children:[t.label," ",t.unit&&m.jsxs("span",{className:"dim",children:["[",t.unit,"]"]})]}),m.jsx("div",{className:"legend-bar",style:{background:mP(t.map)}}),m.jsx("div",{className:"legend-ticks num",children:[0,.25,.5,.75,1].map(e=>m.jsx("span",{children:it(t.min+e*(t.max-t.min),3)},e))}),m.jsx("div",{className:"legend-note dim",children:"grey = no value for that part"})]})}function GP(){var c;Ot();const t=wt("att.nadir_b"),e=wt("att.sun_b"),n=(((c=B.params.get("camera.fov_h"))==null?void 0:c.value)??0)*nt,i=t?Math.acos(Math.max(-1,Math.min(1,t[2])))*nt:NaN,r=e?Math.acos(Math.max(-1,Math.min(1,e[2])))*nt:NaN,s=wt("orbit.r_eci"),a=s?Math.asin(6378.137/(Math.hypot(s[0],s[1],s[2])/1e3))*nt:NaN,o=Ae("gs.in_view")>.5;return m.jsxs(m.Fragment,{children:[m.jsxs(om,{title:"CAMERA",children:[m.jsx(Pt,{k:"Field of view",v:`${n.toFixed(0)}°`,tip:"camera.fov_h: horizontal field of view (edit on the Camera entity)"}),m.jsx(Pt,{k:"Off nadir",v:`${i.toFixed(0)}°`,tip:"Angle between the boresight (+Z) and nadir"}),m.jsx(Pt,{k:"Earth disc",v:`${(a*2).toFixed(0)}° wide`,tip:"Angular diameter of the Earth from this altitude"}),m.jsx(Pt,{k:"Sun angle",v:`${r.toFixed(0)}°${r<n/2&&Ae("env.sun_fraction")>0?" IN FOV":""}`,tip:"Angle between the boresight and the Sun"}),m.jsx(Pt,{k:"Light",v:["SUNLIT","PENUMBRA","UMBRA"][Math.round(Ae("env.eclipse"))]??"—",tip:"env.eclipse"}),o&&m.jsx(Pt,{k:"Link margin",v:`${it(Ae("comms.margin"))} dB`,tip:"comms.margin: downlink margin (link line colour)"}),m.jsx("div",{className:"hud-legend",children:m.jsx("span",{className:"dim",children:"view along +Z, +Y up"})})]}),m.jsx(VP,{}),m.jsx("div",{className:"cam-reticle"})]})}function VP(){var a;if(Ot(),!B.settings.showHud)return null;const t=wt("att.w_b")??[0,0,0],e=wt("att.tau_mtq")??[0,0,0],n=wt("att.b_b"),i=(((a=B.params.get("adcs.mtq_dipole"))==null?void 0:a.value)||.05)*(n?Math.hypot(n[0],n[1],n[2]):0),r=B.settings.rateFull*Math.PI/180,s=(o,c,l,h)=>{const d=Math.max(-1,Math.min(1,isFinite(c)?c:0));if(Math.abs(d)<.005)return null;const u=-Math.PI/2,f=u+Math.PI*d,g=p=>`${30+o*Math.cos(p)},${30+o*Math.sin(p)}`,y=Math.abs(f-u)>Math.PI?1:0,_=d>0?1:0;return m.jsxs("g",{className:"arc-spin "+(d>0?"cw":"ccw"),style:{animationDuration:`${3/(.3+Math.abs(d))}s`},children:[m.jsx("path",{d:`M${g(u)} A${o},${o} 0 ${y} ${_} ${g(f)}`,stroke:l,strokeWidth:2.5,fill:"none"}),m.jsx("circle",{cx:30+o*Math.cos(f),cy:30+o*Math.sin(f),r:3,fill:l})]},h)};return m.jsx("div",{className:"arc-gadget",title:`Body rate (cyan, half circle = ${B.settings.rateFull} °/s, Settings) and magnetorquer torque (orange, half circle = m_max·|B|) per body axis. Sense: right-hand rule about the axis.`,children:[0,1,2].map(o=>m.jsxs("div",{className:"arc-cell",children:[m.jsxs("svg",{viewBox:"0 0 60 60",width:56,height:56,children:[m.jsx("circle",{cx:30,cy:30,r:22,stroke:"#1d272e",fill:"none"}),m.jsx("circle",{cx:30,cy:30,r:14,stroke:"#1d272e",fill:"none"}),s(22,t[o]/r,"#5ad1e6","w"),s(14,i>0?e[o]/i:0,"#ff7a3d","t"),m.jsx("text",{x:30,y:34,textAnchor:"middle",fill:"#c9d4da",fontSize:11,children:"XYZ"[o]})]}),m.jsxs("div",{className:"num",children:[(t[o]*nt).toFixed(2),"°/s"]}),m.jsxs("div",{className:"num",style:{color:"#ff9a5d"},children:[it(e[o]*1e6,3)," µN·m"]})]},o))})}function m_({id:t,label:e,tip:n}){const i=B.params.get(t);return!i||!i.options?null:m.jsxs("div",{className:"hud-row hud-ctl",title:n,children:[m.jsx("span",{children:e}),m.jsx("select",{value:String(i.value),onChange:r=>$r.setParam(t,r.target.value),children:i.options.map(r=>m.jsx("option",{value:r,children:r},r))})]})}function Pt({k:t,v:e,tip:n}){return m.jsxs("div",{className:"hud-row",title:n,children:[m.jsx("span",{children:t}),m.jsx("b",{className:"num",children:e})]})}function WP(){Ot();const[t,e]=Se.useState(""),[n,i]=Se.useState(!1),[r,s]=Se.useState(!1),[a,o]=Se.useState(!1),c=[...B.params.values()],l=c.filter(fs).length,h=Se.useMemo(()=>{const y=t.toLowerCase().split(/\s+/).filter(Boolean);return c.filter(_=>{var S;if(n&&!fs(_)||r&&!_.assumed||a&&!_.restart_required)return!1;if(!y.length)return!0;const p=((S=B.entities.get(_.entity))==null?void 0:S.name)??"",v=`${_.id} ${Bx(_)} ${_.description} ${_.group} ${p}`.toLowerCase();return y.every(E=>v.includes(E))})},[t,n,r,a,B.params]),d=new Map;for(const y of h)d.has(y.entity)||d.set(y.entity,[]),d.get(y.entity).push(y);const u=[...B.entities.keys()],f=[...d.keys()].sort((y,_)=>u.indexOf(y)-u.indexOf(_)),g=async()=>{if(confirm(`Reset ${l} modified parameters to the default config?`))for(const y of c.filter(fs))await $r.setParam(y.id,y.default)};return m.jsxs("div",{className:"ppage",children:[m.jsxs("div",{className:"ppage-side",children:[m.jsx("div",{className:"panel-title",children:"PARAMETERS"}),m.jsxs("div",{className:"pp-block",children:[m.jsx("input",{className:"pinput pp-search",placeholder:"search id, name, description…",value:t,autoFocus:!0,onChange:y=>e(y.target.value)}),m.jsxs("div",{className:"pp-filters",children:[m.jsxs("button",{className:"chip"+(n?" on":""),onClick:()=>i(!n),children:["MODIFIED (",l,")"]}),m.jsx("button",{className:"chip"+(r?" on":""),onClick:()=>s(!r),children:"ASSUMED"}),m.jsx("button",{className:"chip"+(a?" on":""),onClick:()=>o(!a),children:"RESTART"})]}),m.jsxs("div",{className:"dim pp-count",children:[h.length," of ",c.length," parameters · ",f.length," entities"]}),m.jsx("button",{className:"btn wide",disabled:!l,onClick:g,children:"RESET ALL MODIFIED TO DEFAULT"}),m.jsx("button",{className:"btn wide accent",onClick:()=>$r.restart(),children:"RESTART MISSION WITH CURRENT VALUES"}),m.jsx("button",{className:"btn wide",onClick:()=>lr({page:"live"}),children:"← BACK TO LIVE VIEW"})]}),m.jsx(jP,{nMod:l}),m.jsxs("div",{className:"pp-block dim pp-help",children:["Edit a value and press Enter. ",m.jsx("b",{children:"MOD"})," marks values that differ from ",m.jsx("span",{className:"mono",children:"config/*.yaml"}),"; ↺ resets one. ",m.jsx("b",{children:"RESTART"})," values (orbit, epoch, seed) apply on mission restart. Toggle ID / NAME in the top bar for variable ids or plain names."]})]}),m.jsxs("div",{className:"ppage-main",children:[f.map(y=>{const _=B.entities.get(y),p=d.get(y),v=p.filter(fs).length;return m.jsxs("section",{className:"pp-ent",children:[m.jsxs("div",{className:"pp-ent-head",children:[m.jsx("span",{children:(_==null?void 0:_.name)??y}),m.jsx("span",{className:"mono dim",children:y}),v>0&&m.jsxs("span",{className:"tag mod",children:[v," MOD"]})]}),p.map(S=>m.jsx(zx,{p:S},S.id))]},y)}),!f.length&&m.jsx("div",{className:"empty",children:"No parameter matches."})]})]})}function jP({nMod:t}){const[e,n]=Se.useState([]),[i,r]=Se.useState(""),[s,a]=Se.useState(""),[o,c]=Se.useState(null),l=()=>Dn("GET","/api/presets").then(n).catch(f=>c(String(f)));Se.useEffect(()=>{l()},[]);const h=async()=>{try{const f=await Dn("POST","/api/presets",{name:i.trim(),note:s});c(`saved '${f.name}' (${f.n_params} modified parameters)`),r(""),a(""),l()}catch(f){c(String(f.message))}},d=async f=>{try{const g=await Dn("POST",`/api/presets/${encodeURIComponent(f)}/load`);c(`loaded '${f}': ${g.applied.length} changed`+(g.skipped.length?`, ${g.skipped.length} skipped`:"")+(g.restart_required.length?` · ${g.restart_required.length} need a mission restart`:""))}catch(g){c(String(g.message))}},u=async f=>{if(confirm(`Delete preset '${f}'?`))try{await Dn("DELETE",`/api/presets/${encodeURIComponent(f)}`),l()}catch(g){c(String(g.message))}};return m.jsxs("div",{className:"pp-block",children:[m.jsx("div",{className:"pgroup-name",style:{padding:"0 0 4px"},children:"DESIGN PRESETS"}),m.jsxs("div",{className:"dim pp-help",children:["A preset stores the ",t," values that differ from the default config. Loading one sets those and resets every other parameter to default."]}),m.jsxs("div",{className:"pp-row",children:[m.jsx("input",{className:"pinput",placeholder:"preset name",value:i,onChange:f=>r(f.target.value),onKeyDown:f=>f.key==="Enter"&&i.trim()&&h()}),m.jsx("button",{className:"btn",disabled:!i.trim(),onClick:h,children:"SAVE"})]}),m.jsx("input",{className:"pinput",placeholder:"note (optional)",value:s,onChange:f=>a(f.target.value),style:{width:"100%",marginTop:4}}),o&&m.jsx("div",{className:"pp-msg",children:o}),m.jsx("table",{className:"grid pp-presets",children:m.jsxs("tbody",{children:[e.map(f=>{var g;return m.jsxs("tr",{title:f.note,children:[m.jsxs("td",{children:[f.name,m.jsxs("div",{className:"dim mono",style:{fontSize:9.5},children:[((g=f.saved_utc)==null?void 0:g.replace("T"," ").replace("Z",""))??""," · ",f.n_params," params"]})]}),m.jsxs("td",{style:{textAlign:"right"},children:[m.jsx("button",{className:"chip",onClick:()=>d(f.name),children:"LOAD"}),m.jsx("button",{className:"chip",onClick:()=>u(f.name),children:"✕"})]})]},f.file)}),!e.length&&m.jsx("tr",{children:m.jsx("td",{className:"dim",children:"No presets yet (files in presets/)."})})]})})]})}const XP=["battery","obc","radio","camera","vat","frame","zp","zm","yp","ym","xp","xm","wing_xp","wing_xm","antenna"],g_={zp:"Z+",zm:"Z-",yp:"Y+",ym:"Y-",xp:"X+",xm:"X-",wing_xp:"wing X+",wing_xm:"wing X-"};function $P(){Ot();const[t,e]=Se.useState([]),[n,i]=Se.useState({state:"idle"}),[r,s]=Se.useState(null),[a,o]=Se.useState(null),[c,l]=Se.useState({}),[h,d]=Se.useState(null),u=Se.useRef("idle"),f=()=>Dn("GET","/api/research/runs").then(e).catch(()=>{});Se.useEffect(()=>{f()},[]),Se.useEffect(()=>{let _=!0;const p=()=>Dn("GET","/api/research/status").then(S=>{_&&(i(S),u.current==="running"&&S.state!=="running"&&(f(),S.state==="done"&&S.id&&s(S.id)),u.current=S.state)}).catch(()=>{});p();const v=setInterval(p,700);return()=>{_=!1,clearInterval(v)}},[]),Se.useEffect(()=>{for(const _ of[r,a])_&&!c[_]&&Dn("GET",`/api/research/runs/${_}`).then(p=>l(v=>({...v,[_]:p}))).catch(p=>d(String(p)))},[r,a]);const g=r?c[r]:void 0,y=a?c[a]:void 0;return m.jsxs("div",{className:"rpage",children:[m.jsxs("div",{className:"rpage-side",children:[m.jsx("div",{className:"panel-title",children:"RESEARCH · LONG RUNS"}),m.jsx(YP,{status:n,onErr:d}),h&&m.jsx("div",{className:"pp-msg",style:{padding:"0 10px"},children:h}),m.jsxs("div",{className:"pp-block",children:[m.jsx("div",{className:"pgroup-name",style:{padding:"0 0 4px"},children:"STORED RUNS (runs/)"}),m.jsx("div",{className:"dim pp-help",children:"A = shown, B = overlaid (dashed) for comparison."}),m.jsx("table",{className:"grid rruns",children:m.jsxs("tbody",{children:[t.map(_=>m.jsxs("tr",{className:_.id===r?"ra":_.id===a?"rb":"",children:[m.jsxs("td",{children:[m.jsx("div",{children:_.name}),m.jsxs("div",{className:"dim mono rsmall",children:[_.created_utc.replace("T"," ").slice(0,16)," · ",uu(_.duration_s)," · ",_.att_model," · ",_.n_overrides," mod"]})]}),m.jsxs("td",{className:"rbtns",children:[m.jsx("button",{className:"chip"+(_.id===r?" on":""),onClick:()=>s(_.id),children:"A"}),m.jsx("button",{className:"chip"+(_.id===a?" on":""),onClick:()=>o(_.id===a?null:_.id),children:"B"}),m.jsx("button",{className:"chip",title:"Delete",onClick:async()=>{confirm(`Delete run '${_.name}'?`)&&(await Dn("DELETE",`/api/research/runs/${_.id}`).catch(()=>{}),r===_.id&&s(null),a===_.id&&o(null),f())},children:"✕"})]})]},_.id)),!t.length&&m.jsx("tr",{children:m.jsx("td",{className:"dim",children:"No runs yet."})})]})})]}),m.jsx("div",{className:"pp-block",children:m.jsx("button",{className:"btn wide",onClick:()=>lr({page:"live"}),children:"← BACK TO LIVE VIEW"})})]}),m.jsx("div",{className:"rpage-main",children:g?m.jsx(qP,{A:g,B:y}):m.jsx("div",{className:"empty",children:"Start a run or pick a stored run (A) on the left."})})]})}function uu(t){return t>=86400?`${+(t/86400).toFixed(1)} d`:`${+(t/3600).toFixed(1)} h`}function YP({status:t,onErr:e}){var y;const[n,i]=Se.useState(""),[r,s]=Se.useState("2"),[a,o]=Se.useState("orbits"),[c,l]=Se.useState(String(((y=B.params.get("att.model"))==null?void 0:y.value)??"ideal")),h=[...B.params.values()].filter(fs).length,d=B.channels.has("orbit.period")&&B.state?B.state.v[B.channels.get("orbit.period").offset]:5700,u=(Number(r)||0)*(a==="orbits"?d:a==="hours"?3600:86400),f=t.state==="running",g=async()=>{e(null);try{await Dn("POST","/api/research/start",{name:n.trim()||`${c} ${r} ${a}`,duration_s:Math.round(u),att_model:c})}catch(_){e(String(_.message))}};return m.jsxs("div",{className:"pp-block",children:[m.jsx("div",{className:"pgroup-name",style:{padding:"0 0 4px"},children:"NEW RUN"}),m.jsx("input",{className:"pinput",style:{width:"100%"},placeholder:"run name",value:n,onChange:_=>i(_.target.value)}),m.jsxs("div",{className:"pp-row",children:[m.jsx("input",{className:"pinput",style:{width:70,flex:"none"},value:r,onChange:_=>s(_.target.value)}),m.jsxs("select",{className:"vt-select",value:a,onChange:_=>o(_.target.value),children:[m.jsx("option",{value:"orbits",children:"orbits"}),m.jsx("option",{value:"hours",children:"hours"}),m.jsx("option",{value:"days",children:"days"})]}),m.jsxs("select",{className:"vt-select",value:c,onChange:_=>l(_.target.value),title:"Attitude model for this run",children:[m.jsx("option",{value:"ideal",children:"ideal attitude"}),m.jsx("option",{value:"dynamic",children:"dynamic attitude"})]})]}),m.jsxs("div",{className:"dim pp-help",style:{marginTop:6},children:["= ",uu(u)," simulated, from MET 0 with the ",m.jsx("b",{children:"current parameter set"})," (",h," modified vs default). Runs in a separate process; the live view keeps running."]}),!f&&m.jsx("button",{className:"btn wide accent",disabled:u<60,onClick:g,children:"▶ START RUN"}),f&&m.jsxs("div",{className:"rprog",children:[m.jsx("div",{className:"rprog-bar",children:m.jsx("span",{style:{width:`${(t.progress??0)*100}%`}})}),m.jsxs("div",{className:"mono rsmall",children:[t.name," · ",((t.progress??0)*100).toFixed(0)," % · ",it(t.elapsed_s??0,3)," s",t.eta_s!=null&&` · ETA ${Math.round(t.eta_s)} s`]}),m.jsx("button",{className:"btn wide",onClick:()=>Dn("POST","/api/research/cancel").catch(()=>{}),children:"CANCEL"})]}),!f&&t.state!=="idle"&&m.jsxs("div",{className:"mono rsmall "+(t.state==="done"?"pos":"neg"),style:{marginTop:6},children:["last: ",t.name," ",t.state,t.error?`: ${t.error.split(`
`)[0]}`:""]})]})}function rc(t,e){const n=t.series[e]??[],i=new Float32Array(n.length);for(let r=0;r<n.length;r++)i[r]=n[r]??NaN;return i}function qP({A:t,B:e}){const[n,i]=Se.useState(["battery","obc","radio","camera","frame"]),r=Se.useMemo(()=>Float64Array.from(t.series.met_s),[t]),s=Se.useMemo(()=>e?Float64Array.from(e.series.met_s):null,[e]),a=Math.max(t.duration_s,(e==null?void 0:e.duration_s)??0),o=Se.useMemo(()=>{const M=rc(t,"sun_frac"),w=[];let x=null;for(let T=0;T<M.length;T++)M[T]<.5&&x===null&&(x=r[T]),M[T]>=.5&&x!==null&&(w.push({x0:x,x1:r[T]}),x=null);return x!==null&&w.push({x0:x,x1:r[r.length-1]}),w},[t,r]),c=t.passes.map(M=>({x0:M.aos_met,x1:M.aos_met+M.duration_s})),l=(M,w,x,T,I,C,F={})=>{const V=rc(M,x);return{label:C?`B ${T}`:T,color:I,unit:M.units[x]??"",x:w,y:V,n:Math.min(w.length,V.length),dashed:C,...F}},h=(M,w,x,T={})=>{const I=[l(t,r,M,w,x,!1,T)];return e&&s&&I.push(l(e,s,M,w,x,!0,T)),I},d=M=>{const w=t.limits[M],x=[];if(Array.isArray(w)&&x.push([w[0],"min",2],[w[1],"max",2]),M==="t_battery_C"&&Array.isArray(t.limits.t_battery_chg_C)){const T=t.limits.t_battery_chg_C;x.push([T[0],"chg min",1],[T[1],"chg max",1])}return x},u=M=>{const w=rc(M,"margin_dB"),x=rc(M,"in_view_frac");for(let T=0;T<w.length;T++)x[T]>0||(w[T]=NaN);return w},f=typeof t.limits.soc_min_pct=="number"?[[t.limits.soc_min_pct,"low",2]]:[],g=typeof t.limits.margin_min_dB=="number"?[[t.limits.margin_min_dB,"min",2]]:[],y={x0:0,x1:a,eclipse:o,pass:c},_=[...h("gen_mW","generation",Sn[2]),...h("cons_mW","consumption",Sn[4]),...h("net_mW","battery net",Sn[0]),...h("soc_pct","SOC",Sn[1],{limits:f})],p=n.flatMap((M,w)=>h(`t_${M}_C`,g_[M]??M,Sn[w%Sn.length],{limits:d(`t_${M}_C`)})),v=[{label:"margin in view",color:Sn[0],unit:"dB",x:r,y:u(t),n:r.length,limits:g}];e&&s&&v.push({label:"B margin in view",color:Sn[0],unit:"dB",x:s,y:u(e),n:s.length,dashed:!0,limits:g});const S=(M,w)=>{const x=Float64Array.from(M.passes.map(I=>I.aos_met+I.duration_s/2)),T=Float32Array.from(M.passes.map(I=>I.capacity_kB));return[{label:`${w?"B ":""}capacity per pass`,color:Sn[2],unit:"kB/pass",x,y:T,n:x.length,dashed:w}]};v.push(...S(t,!1)),e&&v.push(...S(e,!0));const E=[...h("point_err_deg","pointing error",Sn[3]),...h("rate_deg_s","body rate",Sn[5])];return m.jsxs("div",{className:"results",children:[m.jsxs("div",{className:"rhead",children:[m.jsxs("div",{children:[m.jsx("div",{className:"insp-name",children:t.name}),m.jsxs("div",{className:"dim mono rsmall",children:[t.id," · ",uu(t.duration_s)," · ",t.att_model," attitude · sample ",t.sample_s," s · epoch ",t.epoch," · seed ",t.seed," · ",t.wall_s.toFixed(0)," s wall · ",Object.keys(t.overrides).length," parameters modified"]}),e&&m.jsxs("div",{className:"mono rsmall",style:{color:"#8fa6ff"},children:["B (dashed): ",e.name," · ",uu(e.duration_s)," · ",e.att_model]})]}),m.jsx("div",{className:"spacer"}),m.jsx("a",{className:"chip",href:`/api/research/runs/${t.id}/series.csv`,children:"A series.csv ⤓"}),m.jsx("a",{className:"chip",href:`/api/research/runs/${t.id}/summary.csv`,children:"A summary.csv ⤓"}),e&&m.jsx("a",{className:"chip",href:`/api/research/runs/${e.id}/series.csv`,children:"B series.csv ⤓"})]}),m.jsx("h4",{className:"rh",children:"POWER AND STATE OF CHARGE"}),m.jsx(sc,{opts:{...y,traces:_,showLimits:!1},height:250}),m.jsxs("h4",{className:"rh",children:["NODE TEMPERATURES WITH LIMITS",m.jsx("span",{className:"rnodes",children:XP.map(M=>m.jsx("button",{className:"chip"+(n.includes(M)?" on":""),onClick:()=>i(n.includes(M)?n.filter(w=>w!==M):[...n,M]),children:g_[M]??M},M))})]}),m.jsx(sc,{opts:{...y,traces:p,showLimits:!1},height:240}),m.jsx("h4",{className:"rh",children:"LINK MARGIN AND DATA PER PASS"}),m.jsx(sc,{opts:{...y,traces:v,showLimits:!0},height:230}),m.jsx("h4",{className:"rh",children:"POINTING ERROR AND BODY RATE"}),m.jsx(sc,{opts:{...y,traces:E},height:210}),m.jsxs("div",{className:"dim rsmall",style:{margin:"4px 0 10px"},children:["Series are interval means over ",t.sample_s," s. Shading: blue = eclipse, green = pass (A)."]}),m.jsx(ZP,{A:t,B:e}),m.jsxs("h4",{className:"rh",children:["PASSES (",t.passes.length,")"]}),m.jsxs("table",{className:"grid",children:[m.jsx("thead",{children:m.jsxs("tr",{children:[m.jsx("th",{children:"#"}),m.jsx("th",{children:"AOS MET"}),m.jsx("th",{children:"DUR"}),m.jsx("th",{children:"MAX EL"}),m.jsx("th",{children:"LINK UP"}),m.jsx("th",{children:"CAPACITY"}),m.jsx("th",{children:"MARGIN MIN / MAX"}),m.jsx("th",{children:"SF7"})]})}),m.jsx("tbody",{children:t.passes.map((M,w)=>m.jsxs("tr",{children:[m.jsx("td",{className:"num dim",children:w+1}),m.jsx("td",{className:"num",children:KP(M.aos_met)}),m.jsxs("td",{className:"num",children:[(M.duration_s/60).toFixed(1)," min"]}),m.jsxs("td",{className:"num",children:[M.max_el_deg.toFixed(0),"°"]}),m.jsxs("td",{className:"num",children:[(M.link_up_s/60).toFixed(1)," min"]}),m.jsxs("td",{className:"num",children:[it(M.capacity_kB)," kB"]}),m.jsxs("td",{className:"num",children:[M.min_margin_dB==null?"—":it(M.min_margin_dB)," / ",M.max_margin_dB==null?"—":it(M.max_margin_dB)," dB"]}),m.jsxs("td",{className:"num",children:[(M.sf7_s/60).toFixed(1)," min"]})]},w))})]})]})}function KP(t){const e=Math.floor(t/86400),n=Math.floor(t%86400/3600),i=Math.floor(t%3600/60);return`+${e}d ${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function ZP({A:t,B:e}){const[n,i]=Se.useState({temperatures:!1}),r=new Map(((e==null?void 0:e.summary)??[]).map(a=>[a.key,a.value])),s=new Map;for(const a of t.summary)s.has(a.group)||s.set(a.group,[]),s.get(a.group).push(a);return m.jsxs(m.Fragment,{children:[m.jsx("h4",{className:"rh",children:"SUMMARY"}),m.jsxs("table",{className:"grid rsum",children:[m.jsx("thead",{children:m.jsxs("tr",{children:[m.jsx("th",{children:"METRIC"}),m.jsx("th",{style:{textAlign:"right"},children:"A"}),e&&m.jsx("th",{style:{textAlign:"right"},children:"B"}),e&&m.jsx("th",{style:{textAlign:"right"},children:"B − A"}),m.jsx("th",{children:"UNIT"})]})}),[...s.entries()].map(([a,o])=>{const c=n[a]===!1;return m.jsxs("tbody",{children:[m.jsx("tr",{className:"rsum-g",onClick:()=>i({...n,[a]:c}),children:m.jsxs("td",{colSpan:e?5:3,children:[c?"▸":"▾"," ",a.toUpperCase()," ",m.jsxs("span",{className:"dim",children:["(",o.length,")"]})]})}),!c&&o.map(l=>{const h=r.get(l.key),d=h!=null&&l.value!=null?h-l.value:null;return m.jsxs("tr",{children:[m.jsx("td",{title:l.key,children:B.naming==="id"?l.key:l.label}),m.jsx("td",{className:"num",style:{textAlign:"right"},children:l.value==null?"—":it(l.value)}),e&&m.jsx("td",{className:"num",style:{textAlign:"right"},children:h==null?"—":it(h)}),e&&m.jsx("td",{className:"num "+(d==null||Math.abs(d)<1e-9?"zero":d>0?"pos":"neg"),style:{textAlign:"right"},children:d==null?"—":(d>0?"+":"")+it(d)}),m.jsx("td",{className:"dim mono",children:l.unit})]},l.key)})]},a)})]})]})}function sc({opts:t,height:e}){const n=Se.useRef(null),i=Se.useRef(null),r=Se.useRef(t);return r.current=t,Se.useEffect(()=>{const s=()=>{const h=n.current;if(!h)return;const d=window.devicePixelRatio||1,u=h.clientWidth,f=h.clientHeight;if(!u||!f)return;(h.width!==u*d||h.height!==f*d)&&(h.width=u*d,h.height=f*d);const g=h.getContext("2d");g.setTransform(d,0,0,d,0,0),Hx(g,u,f,{...r.current,hoverPx:i.current,xTitle:"MET"})};s();const a=n.current,o=h=>{i.current=h.clientX-a.getBoundingClientRect().left,requestAnimationFrame(s)},c=()=>{i.current=null,requestAnimationFrame(s)};a.addEventListener("mousemove",o),a.addEventListener("mouseleave",c);const l=new ResizeObserver(s);return l.observe(a),()=>{a.removeEventListener("mousemove",o),a.removeEventListener("mouseleave",c),l.disconnect()}},[t]),m.jsx("canvas",{ref:n,className:"rplot",style:{height:e}})}function JP(){Ot();const t=ME(a=>a.schema!==null),e=B.page,n=B.settings,i=n.uiScale,r=`${n.showLeft?n.leftW:0}px minmax(0, 1fr) ${n.showRight?n.rightW:0}px`,s=`44px minmax(0, 1fr) ${n.showBottom?n.bottomH:0}px`;return m.jsxs("div",{className:"app",style:{gridTemplateColumns:r,gridTemplateRows:s,zoom:i,width:`${100/i}vw`,height:`${100/i}vh`},children:[m.jsx(OE,{}),m.jsx("aside",{className:"left panel",style:{display:n.showLeft?void 0:"none"},children:t&&m.jsx(HE,{})}),m.jsx("main",{className:"centre",children:m.jsx(kP,{})}),m.jsx("aside",{className:"right panel",style:{display:n.showRight?void 0:"none"},children:t&&m.jsx(jE,{})}),m.jsx("section",{className:"bottom panel",style:{display:n.showBottom?void 0:"none"},children:t&&m.jsx(sw,{})}),e==="live"&&n.showLeft&&m.jsx(eh,{kind:"left"}),e==="live"&&n.showRight&&m.jsx(eh,{kind:"right"}),e==="live"&&n.showBottom&&m.jsx(eh,{kind:"bottom"}),t&&e==="params"&&m.jsx("div",{className:"page",children:m.jsx(WP,{})}),t&&e==="research"&&m.jsx("div",{className:"page",children:m.jsx($P,{})})]})}function eh({kind:t}){const e=B.settings,n=Se.useRef(null),i=t==="left"?{left:e.leftW-3,top:44,bottom:0,width:6,cursor:"col-resize"}:t==="right"?{right:e.rightW-3,top:44,bottom:0,width:6,cursor:"col-resize"}:{left:e.showLeft?e.leftW:0,right:e.showRight?e.rightW:0,bottom:e.bottomH-3,height:6,cursor:"row-resize"},r=o=>{o.target.setPointerCapture(o.pointerId),n.current={x:o.clientX,y:o.clientY,v:t==="left"?e.leftW:t==="right"?e.rightW:e.bottomH}},s=o=>{const c=n.current;if(!c)return;const l=B.settings.uiScale,h=(o.clientX-c.x)/l,d=(o.clientY-c.y)/l;jn(t==="left"?{leftW:th(c.v+h,160,700)}:t==="right"?{rightW:th(c.v-h,220,800)}:{bottomH:th(c.v-d,80,900)})},a=()=>jn(t==="left"?{leftW:270}:t==="right"?{rightW:350}:{bottomH:230});return m.jsx("div",{className:"splitter",style:i,onPointerDown:r,onPointerMove:s,onPointerUp:()=>n.current=null,onDoubleClick:a,title:"Drag to resize; double-click for the default size"})}const th=(t,e,n)=>Math.max(e,Math.min(n,t));Dx();Cx(document.getElementById("root")).render(m.jsx(JP,{}));
