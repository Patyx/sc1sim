(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function n(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=n(r);fetch(r.href,s)}})();var t_={exports:{}},au={},n_={exports:{}},Xe={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Go=Symbol.for("react.element"),DS=Symbol.for("react.portal"),IS=Symbol.for("react.fragment"),US=Symbol.for("react.strict_mode"),FS=Symbol.for("react.profiler"),OS=Symbol.for("react.provider"),kS=Symbol.for("react.context"),BS=Symbol.for("react.forward_ref"),zS=Symbol.for("react.suspense"),HS=Symbol.for("react.memo"),GS=Symbol.for("react.lazy"),fm=Symbol.iterator;function VS(t){return t===null||typeof t!="object"?null:(t=fm&&t[fm]||t["@@iterator"],typeof t=="function"?t:null)}var i_={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},r_=Object.assign,s_={};function ba(t,e,n){this.props=t,this.context=e,this.refs=s_,this.updater=n||i_}ba.prototype.isReactComponent={};ba.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};ba.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function a_(){}a_.prototype=ba.prototype;function kf(t,e,n){this.props=t,this.context=e,this.refs=s_,this.updater=n||i_}var Bf=kf.prototype=new a_;Bf.constructor=kf;r_(Bf,ba.prototype);Bf.isPureReactComponent=!0;var pm=Array.isArray,o_=Object.prototype.hasOwnProperty,zf={current:null},l_={key:!0,ref:!0,__self:!0,__source:!0};function c_(t,e,n){var i,r={},s=null,a=null;if(e!=null)for(i in e.ref!==void 0&&(a=e.ref),e.key!==void 0&&(s=""+e.key),e)o_.call(e,i)&&!l_.hasOwnProperty(i)&&(r[i]=e[i]);var o=arguments.length-2;if(o===1)r.children=n;else if(1<o){for(var c=Array(o),l=0;l<o;l++)c[l]=arguments[l+2];r.children=c}if(t&&t.defaultProps)for(i in o=t.defaultProps,o)r[i]===void 0&&(r[i]=o[i]);return{$$typeof:Go,type:t,key:s,ref:a,props:r,_owner:zf.current}}function WS(t,e){return{$$typeof:Go,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function Hf(t){return typeof t=="object"&&t!==null&&t.$$typeof===Go}function jS(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var mm=/\/+/g;function Nu(t,e){return typeof t=="object"&&t!==null&&t.key!=null?jS(""+t.key):e.toString(36)}function tc(t,e,n,i,r){var s=typeof t;(s==="undefined"||s==="boolean")&&(t=null);var a=!1;if(t===null)a=!0;else switch(s){case"string":case"number":a=!0;break;case"object":switch(t.$$typeof){case Go:case DS:a=!0}}if(a)return a=t,r=r(a),t=i===""?"."+Nu(a,0):i,pm(r)?(n="",t!=null&&(n=t.replace(mm,"$&/")+"/"),tc(r,e,n,"",function(l){return l})):r!=null&&(Hf(r)&&(r=WS(r,n+(!r.key||a&&a.key===r.key?"":(""+r.key).replace(mm,"$&/")+"/")+t)),e.push(r)),1;if(a=0,i=i===""?".":i+":",pm(t))for(var o=0;o<t.length;o++){s=t[o];var c=i+Nu(s,o);a+=tc(s,e,n,c,r)}else if(c=VS(t),typeof c=="function")for(t=c.call(t),o=0;!(s=t.next()).done;)s=s.value,c=i+Nu(s,o++),a+=tc(s,e,n,c,r);else if(s==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return a}function el(t,e,n){if(t==null)return t;var i=[],r=0;return tc(t,i,"","",function(s){return e.call(n,s,r++)}),i}function XS(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var Tn={current:null},nc={transition:null},$S={ReactCurrentDispatcher:Tn,ReactCurrentBatchConfig:nc,ReactCurrentOwner:zf};function u_(){throw Error("act(...) is not supported in production builds of React.")}Xe.Children={map:el,forEach:function(t,e,n){el(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return el(t,function(){e++}),e},toArray:function(t){return el(t,function(e){return e})||[]},only:function(t){if(!Hf(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};Xe.Component=ba;Xe.Fragment=IS;Xe.Profiler=FS;Xe.PureComponent=kf;Xe.StrictMode=US;Xe.Suspense=zS;Xe.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=$S;Xe.act=u_;Xe.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var i=r_({},t.props),r=t.key,s=t.ref,a=t._owner;if(e!=null){if(e.ref!==void 0&&(s=e.ref,a=zf.current),e.key!==void 0&&(r=""+e.key),t.type&&t.type.defaultProps)var o=t.type.defaultProps;for(c in e)o_.call(e,c)&&!l_.hasOwnProperty(c)&&(i[c]=e[c]===void 0&&o!==void 0?o[c]:e[c])}var c=arguments.length-2;if(c===1)i.children=n;else if(1<c){o=Array(c);for(var l=0;l<c;l++)o[l]=arguments[l+2];i.children=o}return{$$typeof:Go,type:t.type,key:r,ref:s,props:i,_owner:a}};Xe.createContext=function(t){return t={$$typeof:kS,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:OS,_context:t},t.Consumer=t};Xe.createElement=c_;Xe.createFactory=function(t){var e=c_.bind(null,t);return e.type=t,e};Xe.createRef=function(){return{current:null}};Xe.forwardRef=function(t){return{$$typeof:BS,render:t}};Xe.isValidElement=Hf;Xe.lazy=function(t){return{$$typeof:GS,_payload:{_status:-1,_result:t},_init:XS}};Xe.memo=function(t,e){return{$$typeof:HS,type:t,compare:e===void 0?null:e}};Xe.startTransition=function(t){var e=nc.transition;nc.transition={};try{t()}finally{nc.transition=e}};Xe.unstable_act=u_;Xe.useCallback=function(t,e){return Tn.current.useCallback(t,e)};Xe.useContext=function(t){return Tn.current.useContext(t)};Xe.useDebugValue=function(){};Xe.useDeferredValue=function(t){return Tn.current.useDeferredValue(t)};Xe.useEffect=function(t,e){return Tn.current.useEffect(t,e)};Xe.useId=function(){return Tn.current.useId()};Xe.useImperativeHandle=function(t,e,n){return Tn.current.useImperativeHandle(t,e,n)};Xe.useInsertionEffect=function(t,e){return Tn.current.useInsertionEffect(t,e)};Xe.useLayoutEffect=function(t,e){return Tn.current.useLayoutEffect(t,e)};Xe.useMemo=function(t,e){return Tn.current.useMemo(t,e)};Xe.useReducer=function(t,e,n){return Tn.current.useReducer(t,e,n)};Xe.useRef=function(t){return Tn.current.useRef(t)};Xe.useState=function(t){return Tn.current.useState(t)};Xe.useSyncExternalStore=function(t,e,n){return Tn.current.useSyncExternalStore(t,e,n)};Xe.useTransition=function(){return Tn.current.useTransition()};Xe.version="18.3.1";n_.exports=Xe;var Me=n_.exports;/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var YS=Me,qS=Symbol.for("react.element"),KS=Symbol.for("react.fragment"),ZS=Object.prototype.hasOwnProperty,JS=YS.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,QS={key:!0,ref:!0,__self:!0,__source:!0};function d_(t,e,n){var i,r={},s=null,a=null;n!==void 0&&(s=""+n),e.key!==void 0&&(s=""+e.key),e.ref!==void 0&&(a=e.ref);for(i in e)ZS.call(e,i)&&!QS.hasOwnProperty(i)&&(r[i]=e[i]);if(t&&t.defaultProps)for(i in e=t.defaultProps,e)r[i]===void 0&&(r[i]=e[i]);return{$$typeof:qS,type:t,key:s,ref:a,props:r,_owner:JS.current}}au.Fragment=KS;au.jsx=d_;au.jsxs=d_;t_.exports=au;var v=t_.exports,h_={exports:{}},$n={},f_={exports:{}},p_={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(L,I){var z=L.length;L.push(I);e:for(;0<z;){var Z=z-1>>>1,ie=L[Z];if(0<r(ie,I))L[Z]=I,L[z]=ie,z=Z;else break e}}function n(L){return L.length===0?null:L[0]}function i(L){if(L.length===0)return null;var I=L[0],z=L.pop();if(z!==I){L[0]=z;e:for(var Z=0,ie=L.length,Ee=ie>>>1;Z<Ee;){var K=2*(Z+1)-1,le=L[K],ge=K+1,Ce=L[ge];if(0>r(le,z))ge<ie&&0>r(Ce,le)?(L[Z]=Ce,L[ge]=z,Z=ge):(L[Z]=le,L[K]=z,Z=K);else if(ge<ie&&0>r(Ce,z))L[Z]=Ce,L[ge]=z,Z=ge;else break e}}return I}function r(L,I){var z=L.sortIndex-I.sortIndex;return z!==0?z:L.id-I.id}if(typeof performance=="object"&&typeof performance.now=="function"){var s=performance;t.unstable_now=function(){return s.now()}}else{var a=Date,o=a.now();t.unstable_now=function(){return a.now()-o}}var c=[],l=[],d=1,h=null,u=3,f=!1,g=!1,S=!1,m=typeof setTimeout=="function"?setTimeout:null,p=typeof clearTimeout=="function"?clearTimeout:null,_=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function y(L){for(var I=n(l);I!==null;){if(I.callback===null)i(l);else if(I.startTime<=L)i(l),I.sortIndex=I.expirationTime,e(c,I);else break;I=n(l)}}function E(L){if(S=!1,y(L),!g)if(n(c)!==null)g=!0,q(M);else{var I=n(l);I!==null&&P(E,I.startTime-L)}}function M(L,I){g=!1,S&&(S=!1,p(T),T=-1),f=!0;var z=u;try{for(y(I),h=n(c);h!==null&&(!(h.expirationTime>I)||L&&!F());){var Z=h.callback;if(typeof Z=="function"){h.callback=null,u=h.priorityLevel;var ie=Z(h.expirationTime<=I);I=t.unstable_now(),typeof ie=="function"?h.callback=ie:h===n(c)&&i(c),y(I)}else i(c);h=n(c)}if(h!==null)var Ee=!0;else{var K=n(l);K!==null&&P(E,K.startTime-I),Ee=!1}return Ee}finally{h=null,u=z,f=!1}}var w=!1,x=null,T=-1,U=5,C=-1;function F(){return!(t.unstable_now()-C<U)}function G(){if(x!==null){var L=t.unstable_now();C=L;var I=!0;try{I=x(!0,L)}finally{I?B():(w=!1,x=null)}}else w=!1}var B;if(typeof _=="function")B=function(){_(G)};else if(typeof MessageChannel<"u"){var N=new MessageChannel,V=N.port2;N.port1.onmessage=G,B=function(){V.postMessage(null)}}else B=function(){m(G,0)};function q(L){x=L,w||(w=!0,B())}function P(L,I){T=m(function(){L(t.unstable_now())},I)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(L){L.callback=null},t.unstable_continueExecution=function(){g||f||(g=!0,q(M))},t.unstable_forceFrameRate=function(L){0>L||125<L?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):U=0<L?Math.floor(1e3/L):5},t.unstable_getCurrentPriorityLevel=function(){return u},t.unstable_getFirstCallbackNode=function(){return n(c)},t.unstable_next=function(L){switch(u){case 1:case 2:case 3:var I=3;break;default:I=u}var z=u;u=I;try{return L()}finally{u=z}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(L,I){switch(L){case 1:case 2:case 3:case 4:case 5:break;default:L=3}var z=u;u=L;try{return I()}finally{u=z}},t.unstable_scheduleCallback=function(L,I,z){var Z=t.unstable_now();switch(typeof z=="object"&&z!==null?(z=z.delay,z=typeof z=="number"&&0<z?Z+z:Z):z=Z,L){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=z+ie,L={id:d++,callback:I,priorityLevel:L,startTime:z,expirationTime:ie,sortIndex:-1},z>Z?(L.sortIndex=z,e(l,L),n(c)===null&&L===n(l)&&(S?(p(T),T=-1):S=!0,P(E,z-Z))):(L.sortIndex=ie,e(c,L),g||f||(g=!0,q(M))),L},t.unstable_shouldYield=F,t.unstable_wrapCallback=function(L){var I=u;return function(){var z=u;u=I;try{return L.apply(this,arguments)}finally{u=z}}}})(p_);f_.exports=p_;var ey=f_.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var ty=Me,Xn=ey;function se(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var m_=new Set,_o={};function Ts(t,e){ga(t,e),ga(t+"Capture",e)}function ga(t,e){for(_o[t]=e,t=0;t<e.length;t++)m_.add(e[t])}var sr=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Yd=Object.prototype.hasOwnProperty,ny=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,gm={},_m={};function iy(t){return Yd.call(_m,t)?!0:Yd.call(gm,t)?!1:ny.test(t)?_m[t]=!0:(gm[t]=!0,!1)}function ry(t,e,n,i){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return i?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function sy(t,e,n,i){if(e===null||typeof e>"u"||ry(t,e,n,i))return!0;if(i)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function An(t,e,n,i,r,s,a){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=i,this.attributeNamespace=r,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=s,this.removeEmptyString=a}var sn={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){sn[t]=new An(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];sn[e]=new An(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){sn[t]=new An(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){sn[t]=new An(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){sn[t]=new An(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){sn[t]=new An(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){sn[t]=new An(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){sn[t]=new An(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){sn[t]=new An(t,5,!1,t.toLowerCase(),null,!1,!1)});var Gf=/[\-:]([a-z])/g;function Vf(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(Gf,Vf);sn[e]=new An(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(Gf,Vf);sn[e]=new An(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(Gf,Vf);sn[e]=new An(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){sn[t]=new An(t,1,!1,t.toLowerCase(),null,!1,!1)});sn.xlinkHref=new An("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){sn[t]=new An(t,1,!1,t.toLowerCase(),null,!0,!0)});function Wf(t,e,n,i){var r=sn.hasOwnProperty(e)?sn[e]:null;(r!==null?r.type!==0:i||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(sy(e,n,r,i)&&(n=null),i||r===null?iy(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):r.mustUseProperty?t[r.propertyName]=n===null?r.type===3?!1:"":n:(e=r.attributeName,i=r.attributeNamespace,n===null?t.removeAttribute(e):(r=r.type,n=r===3||r===4&&n===!0?"":""+n,i?t.setAttributeNS(i,e,n):t.setAttribute(e,n))))}var fr=ty.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,tl=Symbol.for("react.element"),$s=Symbol.for("react.portal"),Ys=Symbol.for("react.fragment"),jf=Symbol.for("react.strict_mode"),qd=Symbol.for("react.profiler"),g_=Symbol.for("react.provider"),__=Symbol.for("react.context"),Xf=Symbol.for("react.forward_ref"),Kd=Symbol.for("react.suspense"),Zd=Symbol.for("react.suspense_list"),$f=Symbol.for("react.memo"),wr=Symbol.for("react.lazy"),v_=Symbol.for("react.offscreen"),vm=Symbol.iterator;function Da(t){return t===null||typeof t!="object"?null:(t=vm&&t[vm]||t["@@iterator"],typeof t=="function"?t:null)}var Tt=Object.assign,Lu;function Za(t){if(Lu===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Lu=e&&e[1]||""}return`
`+Lu+t}var Du=!1;function Iu(t,e){if(!t||Du)return"";Du=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(l){var i=l}Reflect.construct(t,[],e)}else{try{e.call()}catch(l){i=l}t.call(e.prototype)}else{try{throw Error()}catch(l){i=l}t()}}catch(l){if(l&&i&&typeof l.stack=="string"){for(var r=l.stack.split(`
`),s=i.stack.split(`
`),a=r.length-1,o=s.length-1;1<=a&&0<=o&&r[a]!==s[o];)o--;for(;1<=a&&0<=o;a--,o--)if(r[a]!==s[o]){if(a!==1||o!==1)do if(a--,o--,0>o||r[a]!==s[o]){var c=`
`+r[a].replace(" at new "," at ");return t.displayName&&c.includes("<anonymous>")&&(c=c.replace("<anonymous>",t.displayName)),c}while(1<=a&&0<=o);break}}}finally{Du=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Za(t):""}function ay(t){switch(t.tag){case 5:return Za(t.type);case 16:return Za("Lazy");case 13:return Za("Suspense");case 19:return Za("SuspenseList");case 0:case 2:case 15:return t=Iu(t.type,!1),t;case 11:return t=Iu(t.type.render,!1),t;case 1:return t=Iu(t.type,!0),t;default:return""}}function Jd(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Ys:return"Fragment";case $s:return"Portal";case qd:return"Profiler";case jf:return"StrictMode";case Kd:return"Suspense";case Zd:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case __:return(t.displayName||"Context")+".Consumer";case g_:return(t._context.displayName||"Context")+".Provider";case Xf:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case $f:return e=t.displayName||null,e!==null?e:Jd(t.type)||"Memo";case wr:e=t._payload,t=t._init;try{return Jd(t(e))}catch{}}return null}function oy(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Jd(e);case 8:return e===jf?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Vr(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function x_(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function ly(t){var e=x_(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),i=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var r=n.get,s=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return r.call(this)},set:function(a){i=""+a,s.call(this,a)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return i},setValue:function(a){i=""+a},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function nl(t){t._valueTracker||(t._valueTracker=ly(t))}function S_(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),i="";return t&&(i=x_(t)?t.checked?"true":"false":t.value),t=i,t!==n?(e.setValue(t),!0):!1}function Sc(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Qd(t,e){var n=e.checked;return Tt({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function xm(t,e){var n=e.defaultValue==null?"":e.defaultValue,i=e.checked!=null?e.checked:e.defaultChecked;n=Vr(e.value!=null?e.value:n),t._wrapperState={initialChecked:i,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function y_(t,e){e=e.checked,e!=null&&Wf(t,"checked",e,!1)}function eh(t,e){y_(t,e);var n=Vr(e.value),i=e.type;if(n!=null)i==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(i==="submit"||i==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?th(t,e.type,n):e.hasOwnProperty("defaultValue")&&th(t,e.type,Vr(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function Sm(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var i=e.type;if(!(i!=="submit"&&i!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function th(t,e,n){(e!=="number"||Sc(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Ja=Array.isArray;function aa(t,e,n,i){if(t=t.options,e){e={};for(var r=0;r<n.length;r++)e["$"+n[r]]=!0;for(n=0;n<t.length;n++)r=e.hasOwnProperty("$"+t[n].value),t[n].selected!==r&&(t[n].selected=r),r&&i&&(t[n].defaultSelected=!0)}else{for(n=""+Vr(n),e=null,r=0;r<t.length;r++){if(t[r].value===n){t[r].selected=!0,i&&(t[r].defaultSelected=!0);return}e!==null||t[r].disabled||(e=t[r])}e!==null&&(e.selected=!0)}}function nh(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(se(91));return Tt({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function ym(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(se(92));if(Ja(n)){if(1<n.length)throw Error(se(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Vr(n)}}function M_(t,e){var n=Vr(e.value),i=Vr(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),i!=null&&(t.defaultValue=""+i)}function Mm(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function E_(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function ih(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?E_(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var il,w_=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,i,r){MSApp.execUnsafeLocalFunction(function(){return t(e,n,i,r)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(il=il||document.createElement("div"),il.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=il.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function vo(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var ro={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},cy=["Webkit","ms","Moz","O"];Object.keys(ro).forEach(function(t){cy.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),ro[e]=ro[t]})});function T_(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||ro.hasOwnProperty(t)&&ro[t]?(""+e).trim():e+"px"}function A_(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var i=n.indexOf("--")===0,r=T_(n,e[n],i);n==="float"&&(n="cssFloat"),i?t.setProperty(n,r):t[n]=r}}var uy=Tt({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function rh(t,e){if(e){if(uy[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(se(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(se(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(se(61))}if(e.style!=null&&typeof e.style!="object")throw Error(se(62))}}function sh(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var ah=null;function Yf(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var oh=null,oa=null,la=null;function Em(t){if(t=jo(t)){if(typeof oh!="function")throw Error(se(280));var e=t.stateNode;e&&(e=du(e),oh(t.stateNode,t.type,e))}}function b_(t){oa?la?la.push(t):la=[t]:oa=t}function R_(){if(oa){var t=oa,e=la;if(la=oa=null,Em(t),e)for(t=0;t<e.length;t++)Em(e[t])}}function C_(t,e){return t(e)}function P_(){}var Uu=!1;function N_(t,e,n){if(Uu)return t(e,n);Uu=!0;try{return C_(t,e,n)}finally{Uu=!1,(oa!==null||la!==null)&&(P_(),R_())}}function xo(t,e){var n=t.stateNode;if(n===null)return null;var i=du(n);if(i===null)return null;n=i[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(i=!i.disabled)||(t=t.type,i=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!i;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(se(231,e,typeof n));return n}var lh=!1;if(sr)try{var Ia={};Object.defineProperty(Ia,"passive",{get:function(){lh=!0}}),window.addEventListener("test",Ia,Ia),window.removeEventListener("test",Ia,Ia)}catch{lh=!1}function dy(t,e,n,i,r,s,a,o,c){var l=Array.prototype.slice.call(arguments,3);try{e.apply(n,l)}catch(d){this.onError(d)}}var so=!1,yc=null,Mc=!1,ch=null,hy={onError:function(t){so=!0,yc=t}};function fy(t,e,n,i,r,s,a,o,c){so=!1,yc=null,dy.apply(hy,arguments)}function py(t,e,n,i,r,s,a,o,c){if(fy.apply(this,arguments),so){if(so){var l=yc;so=!1,yc=null}else throw Error(se(198));Mc||(Mc=!0,ch=l)}}function As(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function L_(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function wm(t){if(As(t)!==t)throw Error(se(188))}function my(t){var e=t.alternate;if(!e){if(e=As(t),e===null)throw Error(se(188));return e!==t?null:t}for(var n=t,i=e;;){var r=n.return;if(r===null)break;var s=r.alternate;if(s===null){if(i=r.return,i!==null){n=i;continue}break}if(r.child===s.child){for(s=r.child;s;){if(s===n)return wm(r),t;if(s===i)return wm(r),e;s=s.sibling}throw Error(se(188))}if(n.return!==i.return)n=r,i=s;else{for(var a=!1,o=r.child;o;){if(o===n){a=!0,n=r,i=s;break}if(o===i){a=!0,i=r,n=s;break}o=o.sibling}if(!a){for(o=s.child;o;){if(o===n){a=!0,n=s,i=r;break}if(o===i){a=!0,i=s,n=r;break}o=o.sibling}if(!a)throw Error(se(189))}}if(n.alternate!==i)throw Error(se(190))}if(n.tag!==3)throw Error(se(188));return n.stateNode.current===n?t:e}function D_(t){return t=my(t),t!==null?I_(t):null}function I_(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=I_(t);if(e!==null)return e;t=t.sibling}return null}var U_=Xn.unstable_scheduleCallback,Tm=Xn.unstable_cancelCallback,gy=Xn.unstable_shouldYield,_y=Xn.unstable_requestPaint,Rt=Xn.unstable_now,vy=Xn.unstable_getCurrentPriorityLevel,qf=Xn.unstable_ImmediatePriority,F_=Xn.unstable_UserBlockingPriority,Ec=Xn.unstable_NormalPriority,xy=Xn.unstable_LowPriority,O_=Xn.unstable_IdlePriority,ou=null,Li=null;function Sy(t){if(Li&&typeof Li.onCommitFiberRoot=="function")try{Li.onCommitFiberRoot(ou,t,void 0,(t.current.flags&128)===128)}catch{}}var _i=Math.clz32?Math.clz32:Ey,yy=Math.log,My=Math.LN2;function Ey(t){return t>>>=0,t===0?32:31-(yy(t)/My|0)|0}var rl=64,sl=4194304;function Qa(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function wc(t,e){var n=t.pendingLanes;if(n===0)return 0;var i=0,r=t.suspendedLanes,s=t.pingedLanes,a=n&268435455;if(a!==0){var o=a&~r;o!==0?i=Qa(o):(s&=a,s!==0&&(i=Qa(s)))}else a=n&~r,a!==0?i=Qa(a):s!==0&&(i=Qa(s));if(i===0)return 0;if(e!==0&&e!==i&&!(e&r)&&(r=i&-i,s=e&-e,r>=s||r===16&&(s&4194240)!==0))return e;if(i&4&&(i|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=i;0<e;)n=31-_i(e),r=1<<n,i|=t[n],e&=~r;return i}function wy(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Ty(t,e){for(var n=t.suspendedLanes,i=t.pingedLanes,r=t.expirationTimes,s=t.pendingLanes;0<s;){var a=31-_i(s),o=1<<a,c=r[a];c===-1?(!(o&n)||o&i)&&(r[a]=wy(o,e)):c<=e&&(t.expiredLanes|=o),s&=~o}}function uh(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function k_(){var t=rl;return rl<<=1,!(rl&4194240)&&(rl=64),t}function Fu(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Vo(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-_i(e),t[e]=n}function Ay(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var i=t.eventTimes;for(t=t.expirationTimes;0<n;){var r=31-_i(n),s=1<<r;e[r]=0,i[r]=-1,t[r]=-1,n&=~s}}function Kf(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var i=31-_i(n),r=1<<i;r&e|t[i]&e&&(t[i]|=e),n&=~r}}var st=0;function B_(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var z_,Zf,H_,G_,V_,dh=!1,al=[],Ur=null,Fr=null,Or=null,So=new Map,yo=new Map,Ar=[],by="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Am(t,e){switch(t){case"focusin":case"focusout":Ur=null;break;case"dragenter":case"dragleave":Fr=null;break;case"mouseover":case"mouseout":Or=null;break;case"pointerover":case"pointerout":So.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":yo.delete(e.pointerId)}}function Ua(t,e,n,i,r,s){return t===null||t.nativeEvent!==s?(t={blockedOn:e,domEventName:n,eventSystemFlags:i,nativeEvent:s,targetContainers:[r]},e!==null&&(e=jo(e),e!==null&&Zf(e)),t):(t.eventSystemFlags|=i,e=t.targetContainers,r!==null&&e.indexOf(r)===-1&&e.push(r),t)}function Ry(t,e,n,i,r){switch(e){case"focusin":return Ur=Ua(Ur,t,e,n,i,r),!0;case"dragenter":return Fr=Ua(Fr,t,e,n,i,r),!0;case"mouseover":return Or=Ua(Or,t,e,n,i,r),!0;case"pointerover":var s=r.pointerId;return So.set(s,Ua(So.get(s)||null,t,e,n,i,r)),!0;case"gotpointercapture":return s=r.pointerId,yo.set(s,Ua(yo.get(s)||null,t,e,n,i,r)),!0}return!1}function W_(t){var e=cs(t.target);if(e!==null){var n=As(e);if(n!==null){if(e=n.tag,e===13){if(e=L_(n),e!==null){t.blockedOn=e,V_(t.priority,function(){H_(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function ic(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=hh(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var i=new n.constructor(n.type,n);ah=i,n.target.dispatchEvent(i),ah=null}else return e=jo(n),e!==null&&Zf(e),t.blockedOn=n,!1;e.shift()}return!0}function bm(t,e,n){ic(t)&&n.delete(e)}function Cy(){dh=!1,Ur!==null&&ic(Ur)&&(Ur=null),Fr!==null&&ic(Fr)&&(Fr=null),Or!==null&&ic(Or)&&(Or=null),So.forEach(bm),yo.forEach(bm)}function Fa(t,e){t.blockedOn===e&&(t.blockedOn=null,dh||(dh=!0,Xn.unstable_scheduleCallback(Xn.unstable_NormalPriority,Cy)))}function Mo(t){function e(r){return Fa(r,t)}if(0<al.length){Fa(al[0],t);for(var n=1;n<al.length;n++){var i=al[n];i.blockedOn===t&&(i.blockedOn=null)}}for(Ur!==null&&Fa(Ur,t),Fr!==null&&Fa(Fr,t),Or!==null&&Fa(Or,t),So.forEach(e),yo.forEach(e),n=0;n<Ar.length;n++)i=Ar[n],i.blockedOn===t&&(i.blockedOn=null);for(;0<Ar.length&&(n=Ar[0],n.blockedOn===null);)W_(n),n.blockedOn===null&&Ar.shift()}var ca=fr.ReactCurrentBatchConfig,Tc=!0;function Py(t,e,n,i){var r=st,s=ca.transition;ca.transition=null;try{st=1,Jf(t,e,n,i)}finally{st=r,ca.transition=s}}function Ny(t,e,n,i){var r=st,s=ca.transition;ca.transition=null;try{st=4,Jf(t,e,n,i)}finally{st=r,ca.transition=s}}function Jf(t,e,n,i){if(Tc){var r=hh(t,e,n,i);if(r===null)Xu(t,e,i,Ac,n),Am(t,i);else if(Ry(r,t,e,n,i))i.stopPropagation();else if(Am(t,i),e&4&&-1<by.indexOf(t)){for(;r!==null;){var s=jo(r);if(s!==null&&z_(s),s=hh(t,e,n,i),s===null&&Xu(t,e,i,Ac,n),s===r)break;r=s}r!==null&&i.stopPropagation()}else Xu(t,e,i,null,n)}}var Ac=null;function hh(t,e,n,i){if(Ac=null,t=Yf(i),t=cs(t),t!==null)if(e=As(t),e===null)t=null;else if(n=e.tag,n===13){if(t=L_(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return Ac=t,null}function j_(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(vy()){case qf:return 1;case F_:return 4;case Ec:case xy:return 16;case O_:return 536870912;default:return 16}default:return 16}}var Pr=null,Qf=null,rc=null;function X_(){if(rc)return rc;var t,e=Qf,n=e.length,i,r="value"in Pr?Pr.value:Pr.textContent,s=r.length;for(t=0;t<n&&e[t]===r[t];t++);var a=n-t;for(i=1;i<=a&&e[n-i]===r[s-i];i++);return rc=r.slice(t,1<i?1-i:void 0)}function sc(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function ol(){return!0}function Rm(){return!1}function Yn(t){function e(n,i,r,s,a){this._reactName=n,this._targetInst=r,this.type=i,this.nativeEvent=s,this.target=a,this.currentTarget=null;for(var o in t)t.hasOwnProperty(o)&&(n=t[o],this[o]=n?n(s):s[o]);return this.isDefaultPrevented=(s.defaultPrevented!=null?s.defaultPrevented:s.returnValue===!1)?ol:Rm,this.isPropagationStopped=Rm,this}return Tt(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=ol)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=ol)},persist:function(){},isPersistent:ol}),e}var Ra={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ep=Yn(Ra),Wo=Tt({},Ra,{view:0,detail:0}),Ly=Yn(Wo),Ou,ku,Oa,lu=Tt({},Wo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tp,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Oa&&(Oa&&t.type==="mousemove"?(Ou=t.screenX-Oa.screenX,ku=t.screenY-Oa.screenY):ku=Ou=0,Oa=t),Ou)},movementY:function(t){return"movementY"in t?t.movementY:ku}}),Cm=Yn(lu),Dy=Tt({},lu,{dataTransfer:0}),Iy=Yn(Dy),Uy=Tt({},Wo,{relatedTarget:0}),Bu=Yn(Uy),Fy=Tt({},Ra,{animationName:0,elapsedTime:0,pseudoElement:0}),Oy=Yn(Fy),ky=Tt({},Ra,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),By=Yn(ky),zy=Tt({},Ra,{data:0}),Pm=Yn(zy),Hy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Gy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},Vy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Wy(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=Vy[t])?!!e[t]:!1}function tp(){return Wy}var jy=Tt({},Wo,{key:function(t){if(t.key){var e=Hy[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=sc(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?Gy[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tp,charCode:function(t){return t.type==="keypress"?sc(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?sc(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),Xy=Yn(jy),$y=Tt({},lu,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Nm=Yn($y),Yy=Tt({},Wo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tp}),qy=Yn(Yy),Ky=Tt({},Ra,{propertyName:0,elapsedTime:0,pseudoElement:0}),Zy=Yn(Ky),Jy=Tt({},lu,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Qy=Yn(Jy),eM=[9,13,27,32],np=sr&&"CompositionEvent"in window,ao=null;sr&&"documentMode"in document&&(ao=document.documentMode);var tM=sr&&"TextEvent"in window&&!ao,$_=sr&&(!np||ao&&8<ao&&11>=ao),Lm=" ",Dm=!1;function Y_(t,e){switch(t){case"keyup":return eM.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function q_(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var qs=!1;function nM(t,e){switch(t){case"compositionend":return q_(e);case"keypress":return e.which!==32?null:(Dm=!0,Lm);case"textInput":return t=e.data,t===Lm&&Dm?null:t;default:return null}}function iM(t,e){if(qs)return t==="compositionend"||!np&&Y_(t,e)?(t=X_(),rc=Qf=Pr=null,qs=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return $_&&e.locale!=="ko"?null:e.data;default:return null}}var rM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Im(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!rM[t.type]:e==="textarea"}function K_(t,e,n,i){b_(i),e=bc(e,"onChange"),0<e.length&&(n=new ep("onChange","change",null,n,i),t.push({event:n,listeners:e}))}var oo=null,Eo=null;function sM(t){ov(t,0)}function cu(t){var e=Js(t);if(S_(e))return t}function aM(t,e){if(t==="change")return e}var Z_=!1;if(sr){var zu;if(sr){var Hu="oninput"in document;if(!Hu){var Um=document.createElement("div");Um.setAttribute("oninput","return;"),Hu=typeof Um.oninput=="function"}zu=Hu}else zu=!1;Z_=zu&&(!document.documentMode||9<document.documentMode)}function Fm(){oo&&(oo.detachEvent("onpropertychange",J_),Eo=oo=null)}function J_(t){if(t.propertyName==="value"&&cu(Eo)){var e=[];K_(e,Eo,t,Yf(t)),N_(sM,e)}}function oM(t,e,n){t==="focusin"?(Fm(),oo=e,Eo=n,oo.attachEvent("onpropertychange",J_)):t==="focusout"&&Fm()}function lM(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return cu(Eo)}function cM(t,e){if(t==="click")return cu(e)}function uM(t,e){if(t==="input"||t==="change")return cu(e)}function dM(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var Si=typeof Object.is=="function"?Object.is:dM;function wo(t,e){if(Si(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),i=Object.keys(e);if(n.length!==i.length)return!1;for(i=0;i<n.length;i++){var r=n[i];if(!Yd.call(e,r)||!Si(t[r],e[r]))return!1}return!0}function Om(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function km(t,e){var n=Om(t);t=0;for(var i;n;){if(n.nodeType===3){if(i=t+n.textContent.length,t<=e&&i>=e)return{node:n,offset:e-t};t=i}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Om(n)}}function Q_(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Q_(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function ev(){for(var t=window,e=Sc();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=Sc(t.document)}return e}function ip(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function hM(t){var e=ev(),n=t.focusedElem,i=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Q_(n.ownerDocument.documentElement,n)){if(i!==null&&ip(n)){if(e=i.start,t=i.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var r=n.textContent.length,s=Math.min(i.start,r);i=i.end===void 0?s:Math.min(i.end,r),!t.extend&&s>i&&(r=i,i=s,s=r),r=km(n,s);var a=km(n,i);r&&a&&(t.rangeCount!==1||t.anchorNode!==r.node||t.anchorOffset!==r.offset||t.focusNode!==a.node||t.focusOffset!==a.offset)&&(e=e.createRange(),e.setStart(r.node,r.offset),t.removeAllRanges(),s>i?(t.addRange(e),t.extend(a.node,a.offset)):(e.setEnd(a.node,a.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var fM=sr&&"documentMode"in document&&11>=document.documentMode,Ks=null,fh=null,lo=null,ph=!1;function Bm(t,e,n){var i=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ph||Ks==null||Ks!==Sc(i)||(i=Ks,"selectionStart"in i&&ip(i)?i={start:i.selectionStart,end:i.selectionEnd}:(i=(i.ownerDocument&&i.ownerDocument.defaultView||window).getSelection(),i={anchorNode:i.anchorNode,anchorOffset:i.anchorOffset,focusNode:i.focusNode,focusOffset:i.focusOffset}),lo&&wo(lo,i)||(lo=i,i=bc(fh,"onSelect"),0<i.length&&(e=new ep("onSelect","select",null,e,n),t.push({event:e,listeners:i}),e.target=Ks)))}function ll(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Zs={animationend:ll("Animation","AnimationEnd"),animationiteration:ll("Animation","AnimationIteration"),animationstart:ll("Animation","AnimationStart"),transitionend:ll("Transition","TransitionEnd")},Gu={},tv={};sr&&(tv=document.createElement("div").style,"AnimationEvent"in window||(delete Zs.animationend.animation,delete Zs.animationiteration.animation,delete Zs.animationstart.animation),"TransitionEvent"in window||delete Zs.transitionend.transition);function uu(t){if(Gu[t])return Gu[t];if(!Zs[t])return t;var e=Zs[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in tv)return Gu[t]=e[n];return t}var nv=uu("animationend"),iv=uu("animationiteration"),rv=uu("animationstart"),sv=uu("transitionend"),av=new Map,zm="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function Yr(t,e){av.set(t,e),Ts(e,[t])}for(var Vu=0;Vu<zm.length;Vu++){var Wu=zm[Vu],pM=Wu.toLowerCase(),mM=Wu[0].toUpperCase()+Wu.slice(1);Yr(pM,"on"+mM)}Yr(nv,"onAnimationEnd");Yr(iv,"onAnimationIteration");Yr(rv,"onAnimationStart");Yr("dblclick","onDoubleClick");Yr("focusin","onFocus");Yr("focusout","onBlur");Yr(sv,"onTransitionEnd");ga("onMouseEnter",["mouseout","mouseover"]);ga("onMouseLeave",["mouseout","mouseover"]);ga("onPointerEnter",["pointerout","pointerover"]);ga("onPointerLeave",["pointerout","pointerover"]);Ts("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));Ts("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));Ts("onBeforeInput",["compositionend","keypress","textInput","paste"]);Ts("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));Ts("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));Ts("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var eo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),gM=new Set("cancel close invalid load scroll toggle".split(" ").concat(eo));function Hm(t,e,n){var i=t.type||"unknown-event";t.currentTarget=n,py(i,e,void 0,t),t.currentTarget=null}function ov(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var i=t[n],r=i.event;i=i.listeners;e:{var s=void 0;if(e)for(var a=i.length-1;0<=a;a--){var o=i[a],c=o.instance,l=o.currentTarget;if(o=o.listener,c!==s&&r.isPropagationStopped())break e;Hm(r,o,l),s=c}else for(a=0;a<i.length;a++){if(o=i[a],c=o.instance,l=o.currentTarget,o=o.listener,c!==s&&r.isPropagationStopped())break e;Hm(r,o,l),s=c}}}if(Mc)throw t=ch,Mc=!1,ch=null,t}function pt(t,e){var n=e[xh];n===void 0&&(n=e[xh]=new Set);var i=t+"__bubble";n.has(i)||(lv(e,t,2,!1),n.add(i))}function ju(t,e,n){var i=0;e&&(i|=4),lv(n,t,i,e)}var cl="_reactListening"+Math.random().toString(36).slice(2);function To(t){if(!t[cl]){t[cl]=!0,m_.forEach(function(n){n!=="selectionchange"&&(gM.has(n)||ju(n,!1,t),ju(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[cl]||(e[cl]=!0,ju("selectionchange",!1,e))}}function lv(t,e,n,i){switch(j_(e)){case 1:var r=Py;break;case 4:r=Ny;break;default:r=Jf}n=r.bind(null,e,n,t),r=void 0,!lh||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(r=!0),i?r!==void 0?t.addEventListener(e,n,{capture:!0,passive:r}):t.addEventListener(e,n,!0):r!==void 0?t.addEventListener(e,n,{passive:r}):t.addEventListener(e,n,!1)}function Xu(t,e,n,i,r){var s=i;if(!(e&1)&&!(e&2)&&i!==null)e:for(;;){if(i===null)return;var a=i.tag;if(a===3||a===4){var o=i.stateNode.containerInfo;if(o===r||o.nodeType===8&&o.parentNode===r)break;if(a===4)for(a=i.return;a!==null;){var c=a.tag;if((c===3||c===4)&&(c=a.stateNode.containerInfo,c===r||c.nodeType===8&&c.parentNode===r))return;a=a.return}for(;o!==null;){if(a=cs(o),a===null)return;if(c=a.tag,c===5||c===6){i=s=a;continue e}o=o.parentNode}}i=i.return}N_(function(){var l=s,d=Yf(n),h=[];e:{var u=av.get(t);if(u!==void 0){var f=ep,g=t;switch(t){case"keypress":if(sc(n)===0)break e;case"keydown":case"keyup":f=Xy;break;case"focusin":g="focus",f=Bu;break;case"focusout":g="blur",f=Bu;break;case"beforeblur":case"afterblur":f=Bu;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":f=Cm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":f=Iy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":f=qy;break;case nv:case iv:case rv:f=Oy;break;case sv:f=Zy;break;case"scroll":f=Ly;break;case"wheel":f=Qy;break;case"copy":case"cut":case"paste":f=By;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":f=Nm}var S=(e&4)!==0,m=!S&&t==="scroll",p=S?u!==null?u+"Capture":null:u;S=[];for(var _=l,y;_!==null;){y=_;var E=y.stateNode;if(y.tag===5&&E!==null&&(y=E,p!==null&&(E=xo(_,p),E!=null&&S.push(Ao(_,E,y)))),m)break;_=_.return}0<S.length&&(u=new f(u,g,null,n,d),h.push({event:u,listeners:S}))}}if(!(e&7)){e:{if(u=t==="mouseover"||t==="pointerover",f=t==="mouseout"||t==="pointerout",u&&n!==ah&&(g=n.relatedTarget||n.fromElement)&&(cs(g)||g[ar]))break e;if((f||u)&&(u=d.window===d?d:(u=d.ownerDocument)?u.defaultView||u.parentWindow:window,f?(g=n.relatedTarget||n.toElement,f=l,g=g?cs(g):null,g!==null&&(m=As(g),g!==m||g.tag!==5&&g.tag!==6)&&(g=null)):(f=null,g=l),f!==g)){if(S=Cm,E="onMouseLeave",p="onMouseEnter",_="mouse",(t==="pointerout"||t==="pointerover")&&(S=Nm,E="onPointerLeave",p="onPointerEnter",_="pointer"),m=f==null?u:Js(f),y=g==null?u:Js(g),u=new S(E,_+"leave",f,n,d),u.target=m,u.relatedTarget=y,E=null,cs(d)===l&&(S=new S(p,_+"enter",g,n,d),S.target=y,S.relatedTarget=m,E=S),m=E,f&&g)t:{for(S=f,p=g,_=0,y=S;y;y=Rs(y))_++;for(y=0,E=p;E;E=Rs(E))y++;for(;0<_-y;)S=Rs(S),_--;for(;0<y-_;)p=Rs(p),y--;for(;_--;){if(S===p||p!==null&&S===p.alternate)break t;S=Rs(S),p=Rs(p)}S=null}else S=null;f!==null&&Gm(h,u,f,S,!1),g!==null&&m!==null&&Gm(h,m,g,S,!0)}}e:{if(u=l?Js(l):window,f=u.nodeName&&u.nodeName.toLowerCase(),f==="select"||f==="input"&&u.type==="file")var M=aM;else if(Im(u))if(Z_)M=uM;else{M=lM;var w=oM}else(f=u.nodeName)&&f.toLowerCase()==="input"&&(u.type==="checkbox"||u.type==="radio")&&(M=cM);if(M&&(M=M(t,l))){K_(h,M,n,d);break e}w&&w(t,u,l),t==="focusout"&&(w=u._wrapperState)&&w.controlled&&u.type==="number"&&th(u,"number",u.value)}switch(w=l?Js(l):window,t){case"focusin":(Im(w)||w.contentEditable==="true")&&(Ks=w,fh=l,lo=null);break;case"focusout":lo=fh=Ks=null;break;case"mousedown":ph=!0;break;case"contextmenu":case"mouseup":case"dragend":ph=!1,Bm(h,n,d);break;case"selectionchange":if(fM)break;case"keydown":case"keyup":Bm(h,n,d)}var x;if(np)e:{switch(t){case"compositionstart":var T="onCompositionStart";break e;case"compositionend":T="onCompositionEnd";break e;case"compositionupdate":T="onCompositionUpdate";break e}T=void 0}else qs?Y_(t,n)&&(T="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(T="onCompositionStart");T&&($_&&n.locale!=="ko"&&(qs||T!=="onCompositionStart"?T==="onCompositionEnd"&&qs&&(x=X_()):(Pr=d,Qf="value"in Pr?Pr.value:Pr.textContent,qs=!0)),w=bc(l,T),0<w.length&&(T=new Pm(T,t,null,n,d),h.push({event:T,listeners:w}),x?T.data=x:(x=q_(n),x!==null&&(T.data=x)))),(x=tM?nM(t,n):iM(t,n))&&(l=bc(l,"onBeforeInput"),0<l.length&&(d=new Pm("onBeforeInput","beforeinput",null,n,d),h.push({event:d,listeners:l}),d.data=x))}ov(h,e)})}function Ao(t,e,n){return{instance:t,listener:e,currentTarget:n}}function bc(t,e){for(var n=e+"Capture",i=[];t!==null;){var r=t,s=r.stateNode;r.tag===5&&s!==null&&(r=s,s=xo(t,n),s!=null&&i.unshift(Ao(t,s,r)),s=xo(t,e),s!=null&&i.push(Ao(t,s,r))),t=t.return}return i}function Rs(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Gm(t,e,n,i,r){for(var s=e._reactName,a=[];n!==null&&n!==i;){var o=n,c=o.alternate,l=o.stateNode;if(c!==null&&c===i)break;o.tag===5&&l!==null&&(o=l,r?(c=xo(n,s),c!=null&&a.unshift(Ao(n,c,o))):r||(c=xo(n,s),c!=null&&a.push(Ao(n,c,o)))),n=n.return}a.length!==0&&t.push({event:e,listeners:a})}var _M=/\r\n?/g,vM=/\u0000|\uFFFD/g;function Vm(t){return(typeof t=="string"?t:""+t).replace(_M,`
`).replace(vM,"")}function ul(t,e,n){if(e=Vm(e),Vm(t)!==e&&n)throw Error(se(425))}function Rc(){}var mh=null,gh=null;function _h(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var vh=typeof setTimeout=="function"?setTimeout:void 0,xM=typeof clearTimeout=="function"?clearTimeout:void 0,Wm=typeof Promise=="function"?Promise:void 0,SM=typeof queueMicrotask=="function"?queueMicrotask:typeof Wm<"u"?function(t){return Wm.resolve(null).then(t).catch(yM)}:vh;function yM(t){setTimeout(function(){throw t})}function $u(t,e){var n=e,i=0;do{var r=n.nextSibling;if(t.removeChild(n),r&&r.nodeType===8)if(n=r.data,n==="/$"){if(i===0){t.removeChild(r),Mo(e);return}i--}else n!=="$"&&n!=="$?"&&n!=="$!"||i++;n=r}while(n);Mo(e)}function kr(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function jm(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var Ca=Math.random().toString(36).slice(2),Ci="__reactFiber$"+Ca,bo="__reactProps$"+Ca,ar="__reactContainer$"+Ca,xh="__reactEvents$"+Ca,MM="__reactListeners$"+Ca,EM="__reactHandles$"+Ca;function cs(t){var e=t[Ci];if(e)return e;for(var n=t.parentNode;n;){if(e=n[ar]||n[Ci]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=jm(t);t!==null;){if(n=t[Ci])return n;t=jm(t)}return e}t=n,n=t.parentNode}return null}function jo(t){return t=t[Ci]||t[ar],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Js(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(se(33))}function du(t){return t[bo]||null}var Sh=[],Qs=-1;function qr(t){return{current:t}}function mt(t){0>Qs||(t.current=Sh[Qs],Sh[Qs]=null,Qs--)}function ft(t,e){Qs++,Sh[Qs]=t.current,t.current=e}var Wr={},fn=qr(Wr),Dn=qr(!1),_s=Wr;function _a(t,e){var n=t.type.contextTypes;if(!n)return Wr;var i=t.stateNode;if(i&&i.__reactInternalMemoizedUnmaskedChildContext===e)return i.__reactInternalMemoizedMaskedChildContext;var r={},s;for(s in n)r[s]=e[s];return i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=r),r}function In(t){return t=t.childContextTypes,t!=null}function Cc(){mt(Dn),mt(fn)}function Xm(t,e,n){if(fn.current!==Wr)throw Error(se(168));ft(fn,e),ft(Dn,n)}function cv(t,e,n){var i=t.stateNode;if(e=e.childContextTypes,typeof i.getChildContext!="function")return n;i=i.getChildContext();for(var r in i)if(!(r in e))throw Error(se(108,oy(t)||"Unknown",r));return Tt({},n,i)}function Pc(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Wr,_s=fn.current,ft(fn,t),ft(Dn,Dn.current),!0}function $m(t,e,n){var i=t.stateNode;if(!i)throw Error(se(169));n?(t=cv(t,e,_s),i.__reactInternalMemoizedMergedChildContext=t,mt(Dn),mt(fn),ft(fn,t)):mt(Dn),ft(Dn,n)}var $i=null,hu=!1,Yu=!1;function uv(t){$i===null?$i=[t]:$i.push(t)}function wM(t){hu=!0,uv(t)}function Kr(){if(!Yu&&$i!==null){Yu=!0;var t=0,e=st;try{var n=$i;for(st=1;t<n.length;t++){var i=n[t];do i=i(!0);while(i!==null)}$i=null,hu=!1}catch(r){throw $i!==null&&($i=$i.slice(t+1)),U_(qf,Kr),r}finally{st=e,Yu=!1}}return null}var ea=[],ta=0,Nc=null,Lc=0,ti=[],ni=0,vs=null,Ki=1,Zi="";function os(t,e){ea[ta++]=Lc,ea[ta++]=Nc,Nc=t,Lc=e}function dv(t,e,n){ti[ni++]=Ki,ti[ni++]=Zi,ti[ni++]=vs,vs=t;var i=Ki;t=Zi;var r=32-_i(i)-1;i&=~(1<<r),n+=1;var s=32-_i(e)+r;if(30<s){var a=r-r%5;s=(i&(1<<a)-1).toString(32),i>>=a,r-=a,Ki=1<<32-_i(e)+r|n<<r|i,Zi=s+t}else Ki=1<<s|n<<r|i,Zi=t}function rp(t){t.return!==null&&(os(t,1),dv(t,1,0))}function sp(t){for(;t===Nc;)Nc=ea[--ta],ea[ta]=null,Lc=ea[--ta],ea[ta]=null;for(;t===vs;)vs=ti[--ni],ti[ni]=null,Zi=ti[--ni],ti[ni]=null,Ki=ti[--ni],ti[ni]=null}var Wn=null,Gn=null,vt=!1,mi=null;function hv(t,e){var n=ii(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function Ym(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Wn=t,Gn=kr(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Wn=t,Gn=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=vs!==null?{id:Ki,overflow:Zi}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=ii(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Wn=t,Gn=null,!0):!1;default:return!1}}function yh(t){return(t.mode&1)!==0&&(t.flags&128)===0}function Mh(t){if(vt){var e=Gn;if(e){var n=e;if(!Ym(t,e)){if(yh(t))throw Error(se(418));e=kr(n.nextSibling);var i=Wn;e&&Ym(t,e)?hv(i,n):(t.flags=t.flags&-4097|2,vt=!1,Wn=t)}}else{if(yh(t))throw Error(se(418));t.flags=t.flags&-4097|2,vt=!1,Wn=t}}}function qm(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Wn=t}function dl(t){if(t!==Wn)return!1;if(!vt)return qm(t),vt=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!_h(t.type,t.memoizedProps)),e&&(e=Gn)){if(yh(t))throw fv(),Error(se(418));for(;e;)hv(t,e),e=kr(e.nextSibling)}if(qm(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(se(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Gn=kr(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Gn=null}}else Gn=Wn?kr(t.stateNode.nextSibling):null;return!0}function fv(){for(var t=Gn;t;)t=kr(t.nextSibling)}function va(){Gn=Wn=null,vt=!1}function ap(t){mi===null?mi=[t]:mi.push(t)}var TM=fr.ReactCurrentBatchConfig;function ka(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(se(309));var i=n.stateNode}if(!i)throw Error(se(147,t));var r=i,s=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===s?e.ref:(e=function(a){var o=r.refs;a===null?delete o[s]:o[s]=a},e._stringRef=s,e)}if(typeof t!="string")throw Error(se(284));if(!n._owner)throw Error(se(290,t))}return t}function hl(t,e){throw t=Object.prototype.toString.call(e),Error(se(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Km(t){var e=t._init;return e(t._payload)}function pv(t){function e(p,_){if(t){var y=p.deletions;y===null?(p.deletions=[_],p.flags|=16):y.push(_)}}function n(p,_){if(!t)return null;for(;_!==null;)e(p,_),_=_.sibling;return null}function i(p,_){for(p=new Map;_!==null;)_.key!==null?p.set(_.key,_):p.set(_.index,_),_=_.sibling;return p}function r(p,_){return p=Gr(p,_),p.index=0,p.sibling=null,p}function s(p,_,y){return p.index=y,t?(y=p.alternate,y!==null?(y=y.index,y<_?(p.flags|=2,_):y):(p.flags|=2,_)):(p.flags|=1048576,_)}function a(p){return t&&p.alternate===null&&(p.flags|=2),p}function o(p,_,y,E){return _===null||_.tag!==6?(_=td(y,p.mode,E),_.return=p,_):(_=r(_,y),_.return=p,_)}function c(p,_,y,E){var M=y.type;return M===Ys?d(p,_,y.props.children,E,y.key):_!==null&&(_.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===wr&&Km(M)===_.type)?(E=r(_,y.props),E.ref=ka(p,_,y),E.return=p,E):(E=hc(y.type,y.key,y.props,null,p.mode,E),E.ref=ka(p,_,y),E.return=p,E)}function l(p,_,y,E){return _===null||_.tag!==4||_.stateNode.containerInfo!==y.containerInfo||_.stateNode.implementation!==y.implementation?(_=nd(y,p.mode,E),_.return=p,_):(_=r(_,y.children||[]),_.return=p,_)}function d(p,_,y,E,M){return _===null||_.tag!==7?(_=gs(y,p.mode,E,M),_.return=p,_):(_=r(_,y),_.return=p,_)}function h(p,_,y){if(typeof _=="string"&&_!==""||typeof _=="number")return _=td(""+_,p.mode,y),_.return=p,_;if(typeof _=="object"&&_!==null){switch(_.$$typeof){case tl:return y=hc(_.type,_.key,_.props,null,p.mode,y),y.ref=ka(p,null,_),y.return=p,y;case $s:return _=nd(_,p.mode,y),_.return=p,_;case wr:var E=_._init;return h(p,E(_._payload),y)}if(Ja(_)||Da(_))return _=gs(_,p.mode,y,null),_.return=p,_;hl(p,_)}return null}function u(p,_,y,E){var M=_!==null?_.key:null;if(typeof y=="string"&&y!==""||typeof y=="number")return M!==null?null:o(p,_,""+y,E);if(typeof y=="object"&&y!==null){switch(y.$$typeof){case tl:return y.key===M?c(p,_,y,E):null;case $s:return y.key===M?l(p,_,y,E):null;case wr:return M=y._init,u(p,_,M(y._payload),E)}if(Ja(y)||Da(y))return M!==null?null:d(p,_,y,E,null);hl(p,y)}return null}function f(p,_,y,E,M){if(typeof E=="string"&&E!==""||typeof E=="number")return p=p.get(y)||null,o(_,p,""+E,M);if(typeof E=="object"&&E!==null){switch(E.$$typeof){case tl:return p=p.get(E.key===null?y:E.key)||null,c(_,p,E,M);case $s:return p=p.get(E.key===null?y:E.key)||null,l(_,p,E,M);case wr:var w=E._init;return f(p,_,y,w(E._payload),M)}if(Ja(E)||Da(E))return p=p.get(y)||null,d(_,p,E,M,null);hl(_,E)}return null}function g(p,_,y,E){for(var M=null,w=null,x=_,T=_=0,U=null;x!==null&&T<y.length;T++){x.index>T?(U=x,x=null):U=x.sibling;var C=u(p,x,y[T],E);if(C===null){x===null&&(x=U);break}t&&x&&C.alternate===null&&e(p,x),_=s(C,_,T),w===null?M=C:w.sibling=C,w=C,x=U}if(T===y.length)return n(p,x),vt&&os(p,T),M;if(x===null){for(;T<y.length;T++)x=h(p,y[T],E),x!==null&&(_=s(x,_,T),w===null?M=x:w.sibling=x,w=x);return vt&&os(p,T),M}for(x=i(p,x);T<y.length;T++)U=f(x,p,T,y[T],E),U!==null&&(t&&U.alternate!==null&&x.delete(U.key===null?T:U.key),_=s(U,_,T),w===null?M=U:w.sibling=U,w=U);return t&&x.forEach(function(F){return e(p,F)}),vt&&os(p,T),M}function S(p,_,y,E){var M=Da(y);if(typeof M!="function")throw Error(se(150));if(y=M.call(y),y==null)throw Error(se(151));for(var w=M=null,x=_,T=_=0,U=null,C=y.next();x!==null&&!C.done;T++,C=y.next()){x.index>T?(U=x,x=null):U=x.sibling;var F=u(p,x,C.value,E);if(F===null){x===null&&(x=U);break}t&&x&&F.alternate===null&&e(p,x),_=s(F,_,T),w===null?M=F:w.sibling=F,w=F,x=U}if(C.done)return n(p,x),vt&&os(p,T),M;if(x===null){for(;!C.done;T++,C=y.next())C=h(p,C.value,E),C!==null&&(_=s(C,_,T),w===null?M=C:w.sibling=C,w=C);return vt&&os(p,T),M}for(x=i(p,x);!C.done;T++,C=y.next())C=f(x,p,T,C.value,E),C!==null&&(t&&C.alternate!==null&&x.delete(C.key===null?T:C.key),_=s(C,_,T),w===null?M=C:w.sibling=C,w=C);return t&&x.forEach(function(G){return e(p,G)}),vt&&os(p,T),M}function m(p,_,y,E){if(typeof y=="object"&&y!==null&&y.type===Ys&&y.key===null&&(y=y.props.children),typeof y=="object"&&y!==null){switch(y.$$typeof){case tl:e:{for(var M=y.key,w=_;w!==null;){if(w.key===M){if(M=y.type,M===Ys){if(w.tag===7){n(p,w.sibling),_=r(w,y.props.children),_.return=p,p=_;break e}}else if(w.elementType===M||typeof M=="object"&&M!==null&&M.$$typeof===wr&&Km(M)===w.type){n(p,w.sibling),_=r(w,y.props),_.ref=ka(p,w,y),_.return=p,p=_;break e}n(p,w);break}else e(p,w);w=w.sibling}y.type===Ys?(_=gs(y.props.children,p.mode,E,y.key),_.return=p,p=_):(E=hc(y.type,y.key,y.props,null,p.mode,E),E.ref=ka(p,_,y),E.return=p,p=E)}return a(p);case $s:e:{for(w=y.key;_!==null;){if(_.key===w)if(_.tag===4&&_.stateNode.containerInfo===y.containerInfo&&_.stateNode.implementation===y.implementation){n(p,_.sibling),_=r(_,y.children||[]),_.return=p,p=_;break e}else{n(p,_);break}else e(p,_);_=_.sibling}_=nd(y,p.mode,E),_.return=p,p=_}return a(p);case wr:return w=y._init,m(p,_,w(y._payload),E)}if(Ja(y))return g(p,_,y,E);if(Da(y))return S(p,_,y,E);hl(p,y)}return typeof y=="string"&&y!==""||typeof y=="number"?(y=""+y,_!==null&&_.tag===6?(n(p,_.sibling),_=r(_,y),_.return=p,p=_):(n(p,_),_=td(y,p.mode,E),_.return=p,p=_),a(p)):n(p,_)}return m}var xa=pv(!0),mv=pv(!1),Dc=qr(null),Ic=null,na=null,op=null;function lp(){op=na=Ic=null}function cp(t){var e=Dc.current;mt(Dc),t._currentValue=e}function Eh(t,e,n){for(;t!==null;){var i=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,i!==null&&(i.childLanes|=e)):i!==null&&(i.childLanes&e)!==e&&(i.childLanes|=e),t===n)break;t=t.return}}function ua(t,e){Ic=t,op=na=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Pn=!0),t.firstContext=null)}function si(t){var e=t._currentValue;if(op!==t)if(t={context:t,memoizedValue:e,next:null},na===null){if(Ic===null)throw Error(se(308));na=t,Ic.dependencies={lanes:0,firstContext:t}}else na=na.next=t;return e}var us=null;function up(t){us===null?us=[t]:us.push(t)}function gv(t,e,n,i){var r=e.interleaved;return r===null?(n.next=n,up(e)):(n.next=r.next,r.next=n),e.interleaved=n,or(t,i)}function or(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var Tr=!1;function dp(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function _v(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function tr(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function Br(t,e,n){var i=t.updateQueue;if(i===null)return null;if(i=i.shared,Qe&2){var r=i.pending;return r===null?e.next=e:(e.next=r.next,r.next=e),i.pending=e,or(t,n)}return r=i.interleaved,r===null?(e.next=e,up(i)):(e.next=r.next,r.next=e),i.interleaved=e,or(t,n)}function ac(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Kf(t,n)}}function Zm(t,e){var n=t.updateQueue,i=t.alternate;if(i!==null&&(i=i.updateQueue,n===i)){var r=null,s=null;if(n=n.firstBaseUpdate,n!==null){do{var a={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};s===null?r=s=a:s=s.next=a,n=n.next}while(n!==null);s===null?r=s=e:s=s.next=e}else r=s=e;n={baseState:i.baseState,firstBaseUpdate:r,lastBaseUpdate:s,shared:i.shared,effects:i.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function Uc(t,e,n,i){var r=t.updateQueue;Tr=!1;var s=r.firstBaseUpdate,a=r.lastBaseUpdate,o=r.shared.pending;if(o!==null){r.shared.pending=null;var c=o,l=c.next;c.next=null,a===null?s=l:a.next=l,a=c;var d=t.alternate;d!==null&&(d=d.updateQueue,o=d.lastBaseUpdate,o!==a&&(o===null?d.firstBaseUpdate=l:o.next=l,d.lastBaseUpdate=c))}if(s!==null){var h=r.baseState;a=0,d=l=c=null,o=s;do{var u=o.lane,f=o.eventTime;if((i&u)===u){d!==null&&(d=d.next={eventTime:f,lane:0,tag:o.tag,payload:o.payload,callback:o.callback,next:null});e:{var g=t,S=o;switch(u=e,f=n,S.tag){case 1:if(g=S.payload,typeof g=="function"){h=g.call(f,h,u);break e}h=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=S.payload,u=typeof g=="function"?g.call(f,h,u):g,u==null)break e;h=Tt({},h,u);break e;case 2:Tr=!0}}o.callback!==null&&o.lane!==0&&(t.flags|=64,u=r.effects,u===null?r.effects=[o]:u.push(o))}else f={eventTime:f,lane:u,tag:o.tag,payload:o.payload,callback:o.callback,next:null},d===null?(l=d=f,c=h):d=d.next=f,a|=u;if(o=o.next,o===null){if(o=r.shared.pending,o===null)break;u=o,o=u.next,u.next=null,r.lastBaseUpdate=u,r.shared.pending=null}}while(!0);if(d===null&&(c=h),r.baseState=c,r.firstBaseUpdate=l,r.lastBaseUpdate=d,e=r.shared.interleaved,e!==null){r=e;do a|=r.lane,r=r.next;while(r!==e)}else s===null&&(r.shared.lanes=0);Ss|=a,t.lanes=a,t.memoizedState=h}}function Jm(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var i=t[e],r=i.callback;if(r!==null){if(i.callback=null,i=n,typeof r!="function")throw Error(se(191,r));r.call(i)}}}var Xo={},Di=qr(Xo),Ro=qr(Xo),Co=qr(Xo);function ds(t){if(t===Xo)throw Error(se(174));return t}function hp(t,e){switch(ft(Co,e),ft(Ro,t),ft(Di,Xo),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:ih(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=ih(e,t)}mt(Di),ft(Di,e)}function Sa(){mt(Di),mt(Ro),mt(Co)}function vv(t){ds(Co.current);var e=ds(Di.current),n=ih(e,t.type);e!==n&&(ft(Ro,t),ft(Di,n))}function fp(t){Ro.current===t&&(mt(Di),mt(Ro))}var Mt=qr(0);function Fc(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var qu=[];function pp(){for(var t=0;t<qu.length;t++)qu[t]._workInProgressVersionPrimary=null;qu.length=0}var oc=fr.ReactCurrentDispatcher,Ku=fr.ReactCurrentBatchConfig,xs=0,wt=null,kt=null,$t=null,Oc=!1,co=!1,Po=0,AM=0;function ln(){throw Error(se(321))}function mp(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!Si(t[n],e[n]))return!1;return!0}function gp(t,e,n,i,r,s){if(xs=s,wt=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,oc.current=t===null||t.memoizedState===null?PM:NM,t=n(i,r),co){s=0;do{if(co=!1,Po=0,25<=s)throw Error(se(301));s+=1,$t=kt=null,e.updateQueue=null,oc.current=LM,t=n(i,r)}while(co)}if(oc.current=kc,e=kt!==null&&kt.next!==null,xs=0,$t=kt=wt=null,Oc=!1,e)throw Error(se(300));return t}function _p(){var t=Po!==0;return Po=0,t}function bi(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return $t===null?wt.memoizedState=$t=t:$t=$t.next=t,$t}function ai(){if(kt===null){var t=wt.alternate;t=t!==null?t.memoizedState:null}else t=kt.next;var e=$t===null?wt.memoizedState:$t.next;if(e!==null)$t=e,kt=t;else{if(t===null)throw Error(se(310));kt=t,t={memoizedState:kt.memoizedState,baseState:kt.baseState,baseQueue:kt.baseQueue,queue:kt.queue,next:null},$t===null?wt.memoizedState=$t=t:$t=$t.next=t}return $t}function No(t,e){return typeof e=="function"?e(t):e}function Zu(t){var e=ai(),n=e.queue;if(n===null)throw Error(se(311));n.lastRenderedReducer=t;var i=kt,r=i.baseQueue,s=n.pending;if(s!==null){if(r!==null){var a=r.next;r.next=s.next,s.next=a}i.baseQueue=r=s,n.pending=null}if(r!==null){s=r.next,i=i.baseState;var o=a=null,c=null,l=s;do{var d=l.lane;if((xs&d)===d)c!==null&&(c=c.next={lane:0,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null}),i=l.hasEagerState?l.eagerState:t(i,l.action);else{var h={lane:d,action:l.action,hasEagerState:l.hasEagerState,eagerState:l.eagerState,next:null};c===null?(o=c=h,a=i):c=c.next=h,wt.lanes|=d,Ss|=d}l=l.next}while(l!==null&&l!==s);c===null?a=i:c.next=o,Si(i,e.memoizedState)||(Pn=!0),e.memoizedState=i,e.baseState=a,e.baseQueue=c,n.lastRenderedState=i}if(t=n.interleaved,t!==null){r=t;do s=r.lane,wt.lanes|=s,Ss|=s,r=r.next;while(r!==t)}else r===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function Ju(t){var e=ai(),n=e.queue;if(n===null)throw Error(se(311));n.lastRenderedReducer=t;var i=n.dispatch,r=n.pending,s=e.memoizedState;if(r!==null){n.pending=null;var a=r=r.next;do s=t(s,a.action),a=a.next;while(a!==r);Si(s,e.memoizedState)||(Pn=!0),e.memoizedState=s,e.baseQueue===null&&(e.baseState=s),n.lastRenderedState=s}return[s,i]}function xv(){}function Sv(t,e){var n=wt,i=ai(),r=e(),s=!Si(i.memoizedState,r);if(s&&(i.memoizedState=r,Pn=!0),i=i.queue,vp(Ev.bind(null,n,i,t),[t]),i.getSnapshot!==e||s||$t!==null&&$t.memoizedState.tag&1){if(n.flags|=2048,Lo(9,Mv.bind(null,n,i,r,e),void 0,null),Zt===null)throw Error(se(349));xs&30||yv(n,e,r)}return r}function yv(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=wt.updateQueue,e===null?(e={lastEffect:null,stores:null},wt.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function Mv(t,e,n,i){e.value=n,e.getSnapshot=i,wv(e)&&Tv(t)}function Ev(t,e,n){return n(function(){wv(e)&&Tv(t)})}function wv(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!Si(t,n)}catch{return!0}}function Tv(t){var e=or(t,1);e!==null&&vi(e,t,1,-1)}function Qm(t){var e=bi();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:No,lastRenderedState:t},e.queue=t,t=t.dispatch=CM.bind(null,wt,t),[e.memoizedState,t]}function Lo(t,e,n,i){return t={tag:t,create:e,destroy:n,deps:i,next:null},e=wt.updateQueue,e===null?(e={lastEffect:null,stores:null},wt.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(i=n.next,n.next=t,t.next=i,e.lastEffect=t)),t}function Av(){return ai().memoizedState}function lc(t,e,n,i){var r=bi();wt.flags|=t,r.memoizedState=Lo(1|e,n,void 0,i===void 0?null:i)}function fu(t,e,n,i){var r=ai();i=i===void 0?null:i;var s=void 0;if(kt!==null){var a=kt.memoizedState;if(s=a.destroy,i!==null&&mp(i,a.deps)){r.memoizedState=Lo(e,n,s,i);return}}wt.flags|=t,r.memoizedState=Lo(1|e,n,s,i)}function eg(t,e){return lc(8390656,8,t,e)}function vp(t,e){return fu(2048,8,t,e)}function bv(t,e){return fu(4,2,t,e)}function Rv(t,e){return fu(4,4,t,e)}function Cv(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function Pv(t,e,n){return n=n!=null?n.concat([t]):null,fu(4,4,Cv.bind(null,e,t),n)}function xp(){}function Nv(t,e){var n=ai();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&mp(e,i[1])?i[0]:(n.memoizedState=[t,e],t)}function Lv(t,e){var n=ai();e=e===void 0?null:e;var i=n.memoizedState;return i!==null&&e!==null&&mp(e,i[1])?i[0]:(t=t(),n.memoizedState=[t,e],t)}function Dv(t,e,n){return xs&21?(Si(n,e)||(n=k_(),wt.lanes|=n,Ss|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Pn=!0),t.memoizedState=n)}function bM(t,e){var n=st;st=n!==0&&4>n?n:4,t(!0);var i=Ku.transition;Ku.transition={};try{t(!1),e()}finally{st=n,Ku.transition=i}}function Iv(){return ai().memoizedState}function RM(t,e,n){var i=Hr(t);if(n={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null},Uv(t))Fv(e,n);else if(n=gv(t,e,n,i),n!==null){var r=En();vi(n,t,i,r),Ov(n,e,i)}}function CM(t,e,n){var i=Hr(t),r={lane:i,action:n,hasEagerState:!1,eagerState:null,next:null};if(Uv(t))Fv(e,r);else{var s=t.alternate;if(t.lanes===0&&(s===null||s.lanes===0)&&(s=e.lastRenderedReducer,s!==null))try{var a=e.lastRenderedState,o=s(a,n);if(r.hasEagerState=!0,r.eagerState=o,Si(o,a)){var c=e.interleaved;c===null?(r.next=r,up(e)):(r.next=c.next,c.next=r),e.interleaved=r;return}}catch{}finally{}n=gv(t,e,r,i),n!==null&&(r=En(),vi(n,t,i,r),Ov(n,e,i))}}function Uv(t){var e=t.alternate;return t===wt||e!==null&&e===wt}function Fv(t,e){co=Oc=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function Ov(t,e,n){if(n&4194240){var i=e.lanes;i&=t.pendingLanes,n|=i,e.lanes=n,Kf(t,n)}}var kc={readContext:si,useCallback:ln,useContext:ln,useEffect:ln,useImperativeHandle:ln,useInsertionEffect:ln,useLayoutEffect:ln,useMemo:ln,useReducer:ln,useRef:ln,useState:ln,useDebugValue:ln,useDeferredValue:ln,useTransition:ln,useMutableSource:ln,useSyncExternalStore:ln,useId:ln,unstable_isNewReconciler:!1},PM={readContext:si,useCallback:function(t,e){return bi().memoizedState=[t,e===void 0?null:e],t},useContext:si,useEffect:eg,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,lc(4194308,4,Cv.bind(null,e,t),n)},useLayoutEffect:function(t,e){return lc(4194308,4,t,e)},useInsertionEffect:function(t,e){return lc(4,2,t,e)},useMemo:function(t,e){var n=bi();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var i=bi();return e=n!==void 0?n(e):e,i.memoizedState=i.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},i.queue=t,t=t.dispatch=RM.bind(null,wt,t),[i.memoizedState,t]},useRef:function(t){var e=bi();return t={current:t},e.memoizedState=t},useState:Qm,useDebugValue:xp,useDeferredValue:function(t){return bi().memoizedState=t},useTransition:function(){var t=Qm(!1),e=t[0];return t=bM.bind(null,t[1]),bi().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var i=wt,r=bi();if(vt){if(n===void 0)throw Error(se(407));n=n()}else{if(n=e(),Zt===null)throw Error(se(349));xs&30||yv(i,e,n)}r.memoizedState=n;var s={value:n,getSnapshot:e};return r.queue=s,eg(Ev.bind(null,i,s,t),[t]),i.flags|=2048,Lo(9,Mv.bind(null,i,s,n,e),void 0,null),n},useId:function(){var t=bi(),e=Zt.identifierPrefix;if(vt){var n=Zi,i=Ki;n=(i&~(1<<32-_i(i)-1)).toString(32)+n,e=":"+e+"R"+n,n=Po++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=AM++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},NM={readContext:si,useCallback:Nv,useContext:si,useEffect:vp,useImperativeHandle:Pv,useInsertionEffect:bv,useLayoutEffect:Rv,useMemo:Lv,useReducer:Zu,useRef:Av,useState:function(){return Zu(No)},useDebugValue:xp,useDeferredValue:function(t){var e=ai();return Dv(e,kt.memoizedState,t)},useTransition:function(){var t=Zu(No)[0],e=ai().memoizedState;return[t,e]},useMutableSource:xv,useSyncExternalStore:Sv,useId:Iv,unstable_isNewReconciler:!1},LM={readContext:si,useCallback:Nv,useContext:si,useEffect:vp,useImperativeHandle:Pv,useInsertionEffect:bv,useLayoutEffect:Rv,useMemo:Lv,useReducer:Ju,useRef:Av,useState:function(){return Ju(No)},useDebugValue:xp,useDeferredValue:function(t){var e=ai();return kt===null?e.memoizedState=t:Dv(e,kt.memoizedState,t)},useTransition:function(){var t=Ju(No)[0],e=ai().memoizedState;return[t,e]},useMutableSource:xv,useSyncExternalStore:Sv,useId:Iv,unstable_isNewReconciler:!1};function fi(t,e){if(t&&t.defaultProps){e=Tt({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function wh(t,e,n,i){e=t.memoizedState,n=n(i,e),n=n==null?e:Tt({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var pu={isMounted:function(t){return(t=t._reactInternals)?As(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var i=En(),r=Hr(t),s=tr(i,r);s.payload=e,n!=null&&(s.callback=n),e=Br(t,s,r),e!==null&&(vi(e,t,r,i),ac(e,t,r))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var i=En(),r=Hr(t),s=tr(i,r);s.tag=1,s.payload=e,n!=null&&(s.callback=n),e=Br(t,s,r),e!==null&&(vi(e,t,r,i),ac(e,t,r))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=En(),i=Hr(t),r=tr(n,i);r.tag=2,e!=null&&(r.callback=e),e=Br(t,r,i),e!==null&&(vi(e,t,i,n),ac(e,t,i))}};function tg(t,e,n,i,r,s,a){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(i,s,a):e.prototype&&e.prototype.isPureReactComponent?!wo(n,i)||!wo(r,s):!0}function kv(t,e,n){var i=!1,r=Wr,s=e.contextType;return typeof s=="object"&&s!==null?s=si(s):(r=In(e)?_s:fn.current,i=e.contextTypes,s=(i=i!=null)?_a(t,r):Wr),e=new e(n,s),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=pu,t.stateNode=e,e._reactInternals=t,i&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=r,t.__reactInternalMemoizedMaskedChildContext=s),e}function ng(t,e,n,i){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,i),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,i),e.state!==t&&pu.enqueueReplaceState(e,e.state,null)}function Th(t,e,n,i){var r=t.stateNode;r.props=n,r.state=t.memoizedState,r.refs={},dp(t);var s=e.contextType;typeof s=="object"&&s!==null?r.context=si(s):(s=In(e)?_s:fn.current,r.context=_a(t,s)),r.state=t.memoizedState,s=e.getDerivedStateFromProps,typeof s=="function"&&(wh(t,e,s,n),r.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof r.getSnapshotBeforeUpdate=="function"||typeof r.UNSAFE_componentWillMount!="function"&&typeof r.componentWillMount!="function"||(e=r.state,typeof r.componentWillMount=="function"&&r.componentWillMount(),typeof r.UNSAFE_componentWillMount=="function"&&r.UNSAFE_componentWillMount(),e!==r.state&&pu.enqueueReplaceState(r,r.state,null),Uc(t,n,r,i),r.state=t.memoizedState),typeof r.componentDidMount=="function"&&(t.flags|=4194308)}function ya(t,e){try{var n="",i=e;do n+=ay(i),i=i.return;while(i);var r=n}catch(s){r=`
Error generating stack: `+s.message+`
`+s.stack}return{value:t,source:e,stack:r,digest:null}}function Qu(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function Ah(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var DM=typeof WeakMap=="function"?WeakMap:Map;function Bv(t,e,n){n=tr(-1,n),n.tag=3,n.payload={element:null};var i=e.value;return n.callback=function(){zc||(zc=!0,Fh=i),Ah(t,e)},n}function zv(t,e,n){n=tr(-1,n),n.tag=3;var i=t.type.getDerivedStateFromError;if(typeof i=="function"){var r=e.value;n.payload=function(){return i(r)},n.callback=function(){Ah(t,e)}}var s=t.stateNode;return s!==null&&typeof s.componentDidCatch=="function"&&(n.callback=function(){Ah(t,e),typeof i!="function"&&(zr===null?zr=new Set([this]):zr.add(this));var a=e.stack;this.componentDidCatch(e.value,{componentStack:a!==null?a:""})}),n}function ig(t,e,n){var i=t.pingCache;if(i===null){i=t.pingCache=new DM;var r=new Set;i.set(e,r)}else r=i.get(e),r===void 0&&(r=new Set,i.set(e,r));r.has(n)||(r.add(n),t=$M.bind(null,t,e,n),e.then(t,t))}function rg(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function sg(t,e,n,i,r){return t.mode&1?(t.flags|=65536,t.lanes=r,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=tr(-1,1),e.tag=2,Br(n,e,1))),n.lanes|=1),t)}var IM=fr.ReactCurrentOwner,Pn=!1;function yn(t,e,n,i){e.child=t===null?mv(e,null,n,i):xa(e,t.child,n,i)}function ag(t,e,n,i,r){n=n.render;var s=e.ref;return ua(e,r),i=gp(t,e,n,i,s,r),n=_p(),t!==null&&!Pn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,lr(t,e,r)):(vt&&n&&rp(e),e.flags|=1,yn(t,e,i,r),e.child)}function og(t,e,n,i,r){if(t===null){var s=n.type;return typeof s=="function"&&!bp(s)&&s.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=s,Hv(t,e,s,i,r)):(t=hc(n.type,null,i,e,e.mode,r),t.ref=e.ref,t.return=e,e.child=t)}if(s=t.child,!(t.lanes&r)){var a=s.memoizedProps;if(n=n.compare,n=n!==null?n:wo,n(a,i)&&t.ref===e.ref)return lr(t,e,r)}return e.flags|=1,t=Gr(s,i),t.ref=e.ref,t.return=e,e.child=t}function Hv(t,e,n,i,r){if(t!==null){var s=t.memoizedProps;if(wo(s,i)&&t.ref===e.ref)if(Pn=!1,e.pendingProps=i=s,(t.lanes&r)!==0)t.flags&131072&&(Pn=!0);else return e.lanes=t.lanes,lr(t,e,r)}return bh(t,e,n,i,r)}function Gv(t,e,n){var i=e.pendingProps,r=i.children,s=t!==null?t.memoizedState:null;if(i.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},ft(ra,kn),kn|=n;else{if(!(n&1073741824))return t=s!==null?s.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,ft(ra,kn),kn|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},i=s!==null?s.baseLanes:n,ft(ra,kn),kn|=i}else s!==null?(i=s.baseLanes|n,e.memoizedState=null):i=n,ft(ra,kn),kn|=i;return yn(t,e,r,n),e.child}function Vv(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function bh(t,e,n,i,r){var s=In(n)?_s:fn.current;return s=_a(e,s),ua(e,r),n=gp(t,e,n,i,s,r),i=_p(),t!==null&&!Pn?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~r,lr(t,e,r)):(vt&&i&&rp(e),e.flags|=1,yn(t,e,n,r),e.child)}function lg(t,e,n,i,r){if(In(n)){var s=!0;Pc(e)}else s=!1;if(ua(e,r),e.stateNode===null)cc(t,e),kv(e,n,i),Th(e,n,i,r),i=!0;else if(t===null){var a=e.stateNode,o=e.memoizedProps;a.props=o;var c=a.context,l=n.contextType;typeof l=="object"&&l!==null?l=si(l):(l=In(n)?_s:fn.current,l=_a(e,l));var d=n.getDerivedStateFromProps,h=typeof d=="function"||typeof a.getSnapshotBeforeUpdate=="function";h||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==i||c!==l)&&ng(e,a,i,l),Tr=!1;var u=e.memoizedState;a.state=u,Uc(e,i,a,r),c=e.memoizedState,o!==i||u!==c||Dn.current||Tr?(typeof d=="function"&&(wh(e,n,d,i),c=e.memoizedState),(o=Tr||tg(e,n,o,i,u,c,l))?(h||typeof a.UNSAFE_componentWillMount!="function"&&typeof a.componentWillMount!="function"||(typeof a.componentWillMount=="function"&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount=="function"&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount=="function"&&(e.flags|=4194308)):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=i,e.memoizedState=c),a.props=i,a.state=c,a.context=l,i=o):(typeof a.componentDidMount=="function"&&(e.flags|=4194308),i=!1)}else{a=e.stateNode,_v(t,e),o=e.memoizedProps,l=e.type===e.elementType?o:fi(e.type,o),a.props=l,h=e.pendingProps,u=a.context,c=n.contextType,typeof c=="object"&&c!==null?c=si(c):(c=In(n)?_s:fn.current,c=_a(e,c));var f=n.getDerivedStateFromProps;(d=typeof f=="function"||typeof a.getSnapshotBeforeUpdate=="function")||typeof a.UNSAFE_componentWillReceiveProps!="function"&&typeof a.componentWillReceiveProps!="function"||(o!==h||u!==c)&&ng(e,a,i,c),Tr=!1,u=e.memoizedState,a.state=u,Uc(e,i,a,r);var g=e.memoizedState;o!==h||u!==g||Dn.current||Tr?(typeof f=="function"&&(wh(e,n,f,i),g=e.memoizedState),(l=Tr||tg(e,n,l,i,u,g,c)||!1)?(d||typeof a.UNSAFE_componentWillUpdate!="function"&&typeof a.componentWillUpdate!="function"||(typeof a.componentWillUpdate=="function"&&a.componentWillUpdate(i,g,c),typeof a.UNSAFE_componentWillUpdate=="function"&&a.UNSAFE_componentWillUpdate(i,g,c)),typeof a.componentDidUpdate=="function"&&(e.flags|=4),typeof a.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),e.memoizedProps=i,e.memoizedState=g),a.props=i,a.state=g,a.context=c,i=l):(typeof a.componentDidUpdate!="function"||o===t.memoizedProps&&u===t.memoizedState||(e.flags|=4),typeof a.getSnapshotBeforeUpdate!="function"||o===t.memoizedProps&&u===t.memoizedState||(e.flags|=1024),i=!1)}return Rh(t,e,n,i,s,r)}function Rh(t,e,n,i,r,s){Vv(t,e);var a=(e.flags&128)!==0;if(!i&&!a)return r&&$m(e,n,!1),lr(t,e,s);i=e.stateNode,IM.current=e;var o=a&&typeof n.getDerivedStateFromError!="function"?null:i.render();return e.flags|=1,t!==null&&a?(e.child=xa(e,t.child,null,s),e.child=xa(e,null,o,s)):yn(t,e,o,s),e.memoizedState=i.state,r&&$m(e,n,!0),e.child}function Wv(t){var e=t.stateNode;e.pendingContext?Xm(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Xm(t,e.context,!1),hp(t,e.containerInfo)}function cg(t,e,n,i,r){return va(),ap(r),e.flags|=256,yn(t,e,n,i),e.child}var Ch={dehydrated:null,treeContext:null,retryLane:0};function Ph(t){return{baseLanes:t,cachePool:null,transitions:null}}function jv(t,e,n){var i=e.pendingProps,r=Mt.current,s=!1,a=(e.flags&128)!==0,o;if((o=a)||(o=t!==null&&t.memoizedState===null?!1:(r&2)!==0),o?(s=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(r|=1),ft(Mt,r&1),t===null)return Mh(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(a=i.children,t=i.fallback,s?(i=e.mode,s=e.child,a={mode:"hidden",children:a},!(i&1)&&s!==null?(s.childLanes=0,s.pendingProps=a):s=_u(a,i,0,null),t=gs(t,i,n,null),s.return=e,t.return=e,s.sibling=t,e.child=s,e.child.memoizedState=Ph(n),e.memoizedState=Ch,t):Sp(e,a));if(r=t.memoizedState,r!==null&&(o=r.dehydrated,o!==null))return UM(t,e,a,i,o,r,n);if(s){s=i.fallback,a=e.mode,r=t.child,o=r.sibling;var c={mode:"hidden",children:i.children};return!(a&1)&&e.child!==r?(i=e.child,i.childLanes=0,i.pendingProps=c,e.deletions=null):(i=Gr(r,c),i.subtreeFlags=r.subtreeFlags&14680064),o!==null?s=Gr(o,s):(s=gs(s,a,n,null),s.flags|=2),s.return=e,i.return=e,i.sibling=s,e.child=i,i=s,s=e.child,a=t.child.memoizedState,a=a===null?Ph(n):{baseLanes:a.baseLanes|n,cachePool:null,transitions:a.transitions},s.memoizedState=a,s.childLanes=t.childLanes&~n,e.memoizedState=Ch,i}return s=t.child,t=s.sibling,i=Gr(s,{mode:"visible",children:i.children}),!(e.mode&1)&&(i.lanes=n),i.return=e,i.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=i,e.memoizedState=null,i}function Sp(t,e){return e=_u({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function fl(t,e,n,i){return i!==null&&ap(i),xa(e,t.child,null,n),t=Sp(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function UM(t,e,n,i,r,s,a){if(n)return e.flags&256?(e.flags&=-257,i=Qu(Error(se(422))),fl(t,e,a,i)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(s=i.fallback,r=e.mode,i=_u({mode:"visible",children:i.children},r,0,null),s=gs(s,r,a,null),s.flags|=2,i.return=e,s.return=e,i.sibling=s,e.child=i,e.mode&1&&xa(e,t.child,null,a),e.child.memoizedState=Ph(a),e.memoizedState=Ch,s);if(!(e.mode&1))return fl(t,e,a,null);if(r.data==="$!"){if(i=r.nextSibling&&r.nextSibling.dataset,i)var o=i.dgst;return i=o,s=Error(se(419)),i=Qu(s,i,void 0),fl(t,e,a,i)}if(o=(a&t.childLanes)!==0,Pn||o){if(i=Zt,i!==null){switch(a&-a){case 4:r=2;break;case 16:r=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:r=32;break;case 536870912:r=268435456;break;default:r=0}r=r&(i.suspendedLanes|a)?0:r,r!==0&&r!==s.retryLane&&(s.retryLane=r,or(t,r),vi(i,t,r,-1))}return Ap(),i=Qu(Error(se(421))),fl(t,e,a,i)}return r.data==="$?"?(e.flags|=128,e.child=t.child,e=YM.bind(null,t),r._reactRetry=e,null):(t=s.treeContext,Gn=kr(r.nextSibling),Wn=e,vt=!0,mi=null,t!==null&&(ti[ni++]=Ki,ti[ni++]=Zi,ti[ni++]=vs,Ki=t.id,Zi=t.overflow,vs=e),e=Sp(e,i.children),e.flags|=4096,e)}function ug(t,e,n){t.lanes|=e;var i=t.alternate;i!==null&&(i.lanes|=e),Eh(t.return,e,n)}function ed(t,e,n,i,r){var s=t.memoizedState;s===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:i,tail:n,tailMode:r}:(s.isBackwards=e,s.rendering=null,s.renderingStartTime=0,s.last=i,s.tail=n,s.tailMode=r)}function Xv(t,e,n){var i=e.pendingProps,r=i.revealOrder,s=i.tail;if(yn(t,e,i.children,n),i=Mt.current,i&2)i=i&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&ug(t,n,e);else if(t.tag===19)ug(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}i&=1}if(ft(Mt,i),!(e.mode&1))e.memoizedState=null;else switch(r){case"forwards":for(n=e.child,r=null;n!==null;)t=n.alternate,t!==null&&Fc(t)===null&&(r=n),n=n.sibling;n=r,n===null?(r=e.child,e.child=null):(r=n.sibling,n.sibling=null),ed(e,!1,r,n,s);break;case"backwards":for(n=null,r=e.child,e.child=null;r!==null;){if(t=r.alternate,t!==null&&Fc(t)===null){e.child=r;break}t=r.sibling,r.sibling=n,n=r,r=t}ed(e,!0,n,null,s);break;case"together":ed(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function cc(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function lr(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),Ss|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(se(153));if(e.child!==null){for(t=e.child,n=Gr(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Gr(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function FM(t,e,n){switch(e.tag){case 3:Wv(e),va();break;case 5:vv(e);break;case 1:In(e.type)&&Pc(e);break;case 4:hp(e,e.stateNode.containerInfo);break;case 10:var i=e.type._context,r=e.memoizedProps.value;ft(Dc,i._currentValue),i._currentValue=r;break;case 13:if(i=e.memoizedState,i!==null)return i.dehydrated!==null?(ft(Mt,Mt.current&1),e.flags|=128,null):n&e.child.childLanes?jv(t,e,n):(ft(Mt,Mt.current&1),t=lr(t,e,n),t!==null?t.sibling:null);ft(Mt,Mt.current&1);break;case 19:if(i=(n&e.childLanes)!==0,t.flags&128){if(i)return Xv(t,e,n);e.flags|=128}if(r=e.memoizedState,r!==null&&(r.rendering=null,r.tail=null,r.lastEffect=null),ft(Mt,Mt.current),i)break;return null;case 22:case 23:return e.lanes=0,Gv(t,e,n)}return lr(t,e,n)}var $v,Nh,Yv,qv;$v=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};Nh=function(){};Yv=function(t,e,n,i){var r=t.memoizedProps;if(r!==i){t=e.stateNode,ds(Di.current);var s=null;switch(n){case"input":r=Qd(t,r),i=Qd(t,i),s=[];break;case"select":r=Tt({},r,{value:void 0}),i=Tt({},i,{value:void 0}),s=[];break;case"textarea":r=nh(t,r),i=nh(t,i),s=[];break;default:typeof r.onClick!="function"&&typeof i.onClick=="function"&&(t.onclick=Rc)}rh(n,i);var a;n=null;for(l in r)if(!i.hasOwnProperty(l)&&r.hasOwnProperty(l)&&r[l]!=null)if(l==="style"){var o=r[l];for(a in o)o.hasOwnProperty(a)&&(n||(n={}),n[a]="")}else l!=="dangerouslySetInnerHTML"&&l!=="children"&&l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&l!=="autoFocus"&&(_o.hasOwnProperty(l)?s||(s=[]):(s=s||[]).push(l,null));for(l in i){var c=i[l];if(o=r!=null?r[l]:void 0,i.hasOwnProperty(l)&&c!==o&&(c!=null||o!=null))if(l==="style")if(o){for(a in o)!o.hasOwnProperty(a)||c&&c.hasOwnProperty(a)||(n||(n={}),n[a]="");for(a in c)c.hasOwnProperty(a)&&o[a]!==c[a]&&(n||(n={}),n[a]=c[a])}else n||(s||(s=[]),s.push(l,n)),n=c;else l==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,o=o?o.__html:void 0,c!=null&&o!==c&&(s=s||[]).push(l,c)):l==="children"?typeof c!="string"&&typeof c!="number"||(s=s||[]).push(l,""+c):l!=="suppressContentEditableWarning"&&l!=="suppressHydrationWarning"&&(_o.hasOwnProperty(l)?(c!=null&&l==="onScroll"&&pt("scroll",t),s||o===c||(s=[])):(s=s||[]).push(l,c))}n&&(s=s||[]).push("style",n);var l=s;(e.updateQueue=l)&&(e.flags|=4)}};qv=function(t,e,n,i){n!==i&&(e.flags|=4)};function Ba(t,e){if(!vt)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var i=null;n!==null;)n.alternate!==null&&(i=n),n=n.sibling;i===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:i.sibling=null}}function cn(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,i=0;if(e)for(var r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags&14680064,i|=r.flags&14680064,r.return=t,r=r.sibling;else for(r=t.child;r!==null;)n|=r.lanes|r.childLanes,i|=r.subtreeFlags,i|=r.flags,r.return=t,r=r.sibling;return t.subtreeFlags|=i,t.childLanes=n,e}function OM(t,e,n){var i=e.pendingProps;switch(sp(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return cn(e),null;case 1:return In(e.type)&&Cc(),cn(e),null;case 3:return i=e.stateNode,Sa(),mt(Dn),mt(fn),pp(),i.pendingContext&&(i.context=i.pendingContext,i.pendingContext=null),(t===null||t.child===null)&&(dl(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,mi!==null&&(Bh(mi),mi=null))),Nh(t,e),cn(e),null;case 5:fp(e);var r=ds(Co.current);if(n=e.type,t!==null&&e.stateNode!=null)Yv(t,e,n,i,r),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!i){if(e.stateNode===null)throw Error(se(166));return cn(e),null}if(t=ds(Di.current),dl(e)){i=e.stateNode,n=e.type;var s=e.memoizedProps;switch(i[Ci]=e,i[bo]=s,t=(e.mode&1)!==0,n){case"dialog":pt("cancel",i),pt("close",i);break;case"iframe":case"object":case"embed":pt("load",i);break;case"video":case"audio":for(r=0;r<eo.length;r++)pt(eo[r],i);break;case"source":pt("error",i);break;case"img":case"image":case"link":pt("error",i),pt("load",i);break;case"details":pt("toggle",i);break;case"input":xm(i,s),pt("invalid",i);break;case"select":i._wrapperState={wasMultiple:!!s.multiple},pt("invalid",i);break;case"textarea":ym(i,s),pt("invalid",i)}rh(n,s),r=null;for(var a in s)if(s.hasOwnProperty(a)){var o=s[a];a==="children"?typeof o=="string"?i.textContent!==o&&(s.suppressHydrationWarning!==!0&&ul(i.textContent,o,t),r=["children",o]):typeof o=="number"&&i.textContent!==""+o&&(s.suppressHydrationWarning!==!0&&ul(i.textContent,o,t),r=["children",""+o]):_o.hasOwnProperty(a)&&o!=null&&a==="onScroll"&&pt("scroll",i)}switch(n){case"input":nl(i),Sm(i,s,!0);break;case"textarea":nl(i),Mm(i);break;case"select":case"option":break;default:typeof s.onClick=="function"&&(i.onclick=Rc)}i=r,e.updateQueue=i,i!==null&&(e.flags|=4)}else{a=r.nodeType===9?r:r.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=E_(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=a.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof i.is=="string"?t=a.createElement(n,{is:i.is}):(t=a.createElement(n),n==="select"&&(a=t,i.multiple?a.multiple=!0:i.size&&(a.size=i.size))):t=a.createElementNS(t,n),t[Ci]=e,t[bo]=i,$v(t,e,!1,!1),e.stateNode=t;e:{switch(a=sh(n,i),n){case"dialog":pt("cancel",t),pt("close",t),r=i;break;case"iframe":case"object":case"embed":pt("load",t),r=i;break;case"video":case"audio":for(r=0;r<eo.length;r++)pt(eo[r],t);r=i;break;case"source":pt("error",t),r=i;break;case"img":case"image":case"link":pt("error",t),pt("load",t),r=i;break;case"details":pt("toggle",t),r=i;break;case"input":xm(t,i),r=Qd(t,i),pt("invalid",t);break;case"option":r=i;break;case"select":t._wrapperState={wasMultiple:!!i.multiple},r=Tt({},i,{value:void 0}),pt("invalid",t);break;case"textarea":ym(t,i),r=nh(t,i),pt("invalid",t);break;default:r=i}rh(n,r),o=r;for(s in o)if(o.hasOwnProperty(s)){var c=o[s];s==="style"?A_(t,c):s==="dangerouslySetInnerHTML"?(c=c?c.__html:void 0,c!=null&&w_(t,c)):s==="children"?typeof c=="string"?(n!=="textarea"||c!=="")&&vo(t,c):typeof c=="number"&&vo(t,""+c):s!=="suppressContentEditableWarning"&&s!=="suppressHydrationWarning"&&s!=="autoFocus"&&(_o.hasOwnProperty(s)?c!=null&&s==="onScroll"&&pt("scroll",t):c!=null&&Wf(t,s,c,a))}switch(n){case"input":nl(t),Sm(t,i,!1);break;case"textarea":nl(t),Mm(t);break;case"option":i.value!=null&&t.setAttribute("value",""+Vr(i.value));break;case"select":t.multiple=!!i.multiple,s=i.value,s!=null?aa(t,!!i.multiple,s,!1):i.defaultValue!=null&&aa(t,!!i.multiple,i.defaultValue,!0);break;default:typeof r.onClick=="function"&&(t.onclick=Rc)}switch(n){case"button":case"input":case"select":case"textarea":i=!!i.autoFocus;break e;case"img":i=!0;break e;default:i=!1}}i&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return cn(e),null;case 6:if(t&&e.stateNode!=null)qv(t,e,t.memoizedProps,i);else{if(typeof i!="string"&&e.stateNode===null)throw Error(se(166));if(n=ds(Co.current),ds(Di.current),dl(e)){if(i=e.stateNode,n=e.memoizedProps,i[Ci]=e,(s=i.nodeValue!==n)&&(t=Wn,t!==null))switch(t.tag){case 3:ul(i.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&ul(i.nodeValue,n,(t.mode&1)!==0)}s&&(e.flags|=4)}else i=(n.nodeType===9?n:n.ownerDocument).createTextNode(i),i[Ci]=e,e.stateNode=i}return cn(e),null;case 13:if(mt(Mt),i=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(vt&&Gn!==null&&e.mode&1&&!(e.flags&128))fv(),va(),e.flags|=98560,s=!1;else if(s=dl(e),i!==null&&i.dehydrated!==null){if(t===null){if(!s)throw Error(se(318));if(s=e.memoizedState,s=s!==null?s.dehydrated:null,!s)throw Error(se(317));s[Ci]=e}else va(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;cn(e),s=!1}else mi!==null&&(Bh(mi),mi=null),s=!0;if(!s)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(i=i!==null,i!==(t!==null&&t.memoizedState!==null)&&i&&(e.child.flags|=8192,e.mode&1&&(t===null||Mt.current&1?Bt===0&&(Bt=3):Ap())),e.updateQueue!==null&&(e.flags|=4),cn(e),null);case 4:return Sa(),Nh(t,e),t===null&&To(e.stateNode.containerInfo),cn(e),null;case 10:return cp(e.type._context),cn(e),null;case 17:return In(e.type)&&Cc(),cn(e),null;case 19:if(mt(Mt),s=e.memoizedState,s===null)return cn(e),null;if(i=(e.flags&128)!==0,a=s.rendering,a===null)if(i)Ba(s,!1);else{if(Bt!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(a=Fc(t),a!==null){for(e.flags|=128,Ba(s,!1),i=a.updateQueue,i!==null&&(e.updateQueue=i,e.flags|=4),e.subtreeFlags=0,i=n,n=e.child;n!==null;)s=n,t=i,s.flags&=14680066,a=s.alternate,a===null?(s.childLanes=0,s.lanes=t,s.child=null,s.subtreeFlags=0,s.memoizedProps=null,s.memoizedState=null,s.updateQueue=null,s.dependencies=null,s.stateNode=null):(s.childLanes=a.childLanes,s.lanes=a.lanes,s.child=a.child,s.subtreeFlags=0,s.deletions=null,s.memoizedProps=a.memoizedProps,s.memoizedState=a.memoizedState,s.updateQueue=a.updateQueue,s.type=a.type,t=a.dependencies,s.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return ft(Mt,Mt.current&1|2),e.child}t=t.sibling}s.tail!==null&&Rt()>Ma&&(e.flags|=128,i=!0,Ba(s,!1),e.lanes=4194304)}else{if(!i)if(t=Fc(a),t!==null){if(e.flags|=128,i=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),Ba(s,!0),s.tail===null&&s.tailMode==="hidden"&&!a.alternate&&!vt)return cn(e),null}else 2*Rt()-s.renderingStartTime>Ma&&n!==1073741824&&(e.flags|=128,i=!0,Ba(s,!1),e.lanes=4194304);s.isBackwards?(a.sibling=e.child,e.child=a):(n=s.last,n!==null?n.sibling=a:e.child=a,s.last=a)}return s.tail!==null?(e=s.tail,s.rendering=e,s.tail=e.sibling,s.renderingStartTime=Rt(),e.sibling=null,n=Mt.current,ft(Mt,i?n&1|2:n&1),e):(cn(e),null);case 22:case 23:return Tp(),i=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==i&&(e.flags|=8192),i&&e.mode&1?kn&1073741824&&(cn(e),e.subtreeFlags&6&&(e.flags|=8192)):cn(e),null;case 24:return null;case 25:return null}throw Error(se(156,e.tag))}function kM(t,e){switch(sp(e),e.tag){case 1:return In(e.type)&&Cc(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return Sa(),mt(Dn),mt(fn),pp(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return fp(e),null;case 13:if(mt(Mt),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(se(340));va()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return mt(Mt),null;case 4:return Sa(),null;case 10:return cp(e.type._context),null;case 22:case 23:return Tp(),null;case 24:return null;default:return null}}var pl=!1,hn=!1,BM=typeof WeakSet=="function"?WeakSet:Set,we=null;function ia(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(i){At(t,e,i)}else n.current=null}function Lh(t,e,n){try{n()}catch(i){At(t,e,i)}}var dg=!1;function zM(t,e){if(mh=Tc,t=ev(),ip(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var i=n.getSelection&&n.getSelection();if(i&&i.rangeCount!==0){n=i.anchorNode;var r=i.anchorOffset,s=i.focusNode;i=i.focusOffset;try{n.nodeType,s.nodeType}catch{n=null;break e}var a=0,o=-1,c=-1,l=0,d=0,h=t,u=null;t:for(;;){for(var f;h!==n||r!==0&&h.nodeType!==3||(o=a+r),h!==s||i!==0&&h.nodeType!==3||(c=a+i),h.nodeType===3&&(a+=h.nodeValue.length),(f=h.firstChild)!==null;)u=h,h=f;for(;;){if(h===t)break t;if(u===n&&++l===r&&(o=a),u===s&&++d===i&&(c=a),(f=h.nextSibling)!==null)break;h=u,u=h.parentNode}h=f}n=o===-1||c===-1?null:{start:o,end:c}}else n=null}n=n||{start:0,end:0}}else n=null;for(gh={focusedElem:t,selectionRange:n},Tc=!1,we=e;we!==null;)if(e=we,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,we=t;else for(;we!==null;){e=we;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var S=g.memoizedProps,m=g.memoizedState,p=e.stateNode,_=p.getSnapshotBeforeUpdate(e.elementType===e.type?S:fi(e.type,S),m);p.__reactInternalSnapshotBeforeUpdate=_}break;case 3:var y=e.stateNode.containerInfo;y.nodeType===1?y.textContent="":y.nodeType===9&&y.documentElement&&y.removeChild(y.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(se(163))}}catch(E){At(e,e.return,E)}if(t=e.sibling,t!==null){t.return=e.return,we=t;break}we=e.return}return g=dg,dg=!1,g}function uo(t,e,n){var i=e.updateQueue;if(i=i!==null?i.lastEffect:null,i!==null){var r=i=i.next;do{if((r.tag&t)===t){var s=r.destroy;r.destroy=void 0,s!==void 0&&Lh(e,n,s)}r=r.next}while(r!==i)}}function mu(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var i=n.create;n.destroy=i()}n=n.next}while(n!==e)}}function Dh(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function Kv(t){var e=t.alternate;e!==null&&(t.alternate=null,Kv(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[Ci],delete e[bo],delete e[xh],delete e[MM],delete e[EM])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function Zv(t){return t.tag===5||t.tag===3||t.tag===4}function hg(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||Zv(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Ih(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=Rc));else if(i!==4&&(t=t.child,t!==null))for(Ih(t,e,n),t=t.sibling;t!==null;)Ih(t,e,n),t=t.sibling}function Uh(t,e,n){var i=t.tag;if(i===5||i===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(i!==4&&(t=t.child,t!==null))for(Uh(t,e,n),t=t.sibling;t!==null;)Uh(t,e,n),t=t.sibling}var en=null,pi=!1;function gr(t,e,n){for(n=n.child;n!==null;)Jv(t,e,n),n=n.sibling}function Jv(t,e,n){if(Li&&typeof Li.onCommitFiberUnmount=="function")try{Li.onCommitFiberUnmount(ou,n)}catch{}switch(n.tag){case 5:hn||ia(n,e);case 6:var i=en,r=pi;en=null,gr(t,e,n),en=i,pi=r,en!==null&&(pi?(t=en,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):en.removeChild(n.stateNode));break;case 18:en!==null&&(pi?(t=en,n=n.stateNode,t.nodeType===8?$u(t.parentNode,n):t.nodeType===1&&$u(t,n),Mo(t)):$u(en,n.stateNode));break;case 4:i=en,r=pi,en=n.stateNode.containerInfo,pi=!0,gr(t,e,n),en=i,pi=r;break;case 0:case 11:case 14:case 15:if(!hn&&(i=n.updateQueue,i!==null&&(i=i.lastEffect,i!==null))){r=i=i.next;do{var s=r,a=s.destroy;s=s.tag,a!==void 0&&(s&2||s&4)&&Lh(n,e,a),r=r.next}while(r!==i)}gr(t,e,n);break;case 1:if(!hn&&(ia(n,e),i=n.stateNode,typeof i.componentWillUnmount=="function"))try{i.props=n.memoizedProps,i.state=n.memoizedState,i.componentWillUnmount()}catch(o){At(n,e,o)}gr(t,e,n);break;case 21:gr(t,e,n);break;case 22:n.mode&1?(hn=(i=hn)||n.memoizedState!==null,gr(t,e,n),hn=i):gr(t,e,n);break;default:gr(t,e,n)}}function fg(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new BM),e.forEach(function(i){var r=qM.bind(null,t,i);n.has(i)||(n.add(i),i.then(r,r))})}}function li(t,e){var n=e.deletions;if(n!==null)for(var i=0;i<n.length;i++){var r=n[i];try{var s=t,a=e,o=a;e:for(;o!==null;){switch(o.tag){case 5:en=o.stateNode,pi=!1;break e;case 3:en=o.stateNode.containerInfo,pi=!0;break e;case 4:en=o.stateNode.containerInfo,pi=!0;break e}o=o.return}if(en===null)throw Error(se(160));Jv(s,a,r),en=null,pi=!1;var c=r.alternate;c!==null&&(c.return=null),r.return=null}catch(l){At(r,e,l)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)Qv(e,t),e=e.sibling}function Qv(t,e){var n=t.alternate,i=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(li(e,t),Ei(t),i&4){try{uo(3,t,t.return),mu(3,t)}catch(S){At(t,t.return,S)}try{uo(5,t,t.return)}catch(S){At(t,t.return,S)}}break;case 1:li(e,t),Ei(t),i&512&&n!==null&&ia(n,n.return);break;case 5:if(li(e,t),Ei(t),i&512&&n!==null&&ia(n,n.return),t.flags&32){var r=t.stateNode;try{vo(r,"")}catch(S){At(t,t.return,S)}}if(i&4&&(r=t.stateNode,r!=null)){var s=t.memoizedProps,a=n!==null?n.memoizedProps:s,o=t.type,c=t.updateQueue;if(t.updateQueue=null,c!==null)try{o==="input"&&s.type==="radio"&&s.name!=null&&y_(r,s),sh(o,a);var l=sh(o,s);for(a=0;a<c.length;a+=2){var d=c[a],h=c[a+1];d==="style"?A_(r,h):d==="dangerouslySetInnerHTML"?w_(r,h):d==="children"?vo(r,h):Wf(r,d,h,l)}switch(o){case"input":eh(r,s);break;case"textarea":M_(r,s);break;case"select":var u=r._wrapperState.wasMultiple;r._wrapperState.wasMultiple=!!s.multiple;var f=s.value;f!=null?aa(r,!!s.multiple,f,!1):u!==!!s.multiple&&(s.defaultValue!=null?aa(r,!!s.multiple,s.defaultValue,!0):aa(r,!!s.multiple,s.multiple?[]:"",!1))}r[bo]=s}catch(S){At(t,t.return,S)}}break;case 6:if(li(e,t),Ei(t),i&4){if(t.stateNode===null)throw Error(se(162));r=t.stateNode,s=t.memoizedProps;try{r.nodeValue=s}catch(S){At(t,t.return,S)}}break;case 3:if(li(e,t),Ei(t),i&4&&n!==null&&n.memoizedState.isDehydrated)try{Mo(e.containerInfo)}catch(S){At(t,t.return,S)}break;case 4:li(e,t),Ei(t);break;case 13:li(e,t),Ei(t),r=t.child,r.flags&8192&&(s=r.memoizedState!==null,r.stateNode.isHidden=s,!s||r.alternate!==null&&r.alternate.memoizedState!==null||(Ep=Rt())),i&4&&fg(t);break;case 22:if(d=n!==null&&n.memoizedState!==null,t.mode&1?(hn=(l=hn)||d,li(e,t),hn=l):li(e,t),Ei(t),i&8192){if(l=t.memoizedState!==null,(t.stateNode.isHidden=l)&&!d&&t.mode&1)for(we=t,d=t.child;d!==null;){for(h=we=d;we!==null;){switch(u=we,f=u.child,u.tag){case 0:case 11:case 14:case 15:uo(4,u,u.return);break;case 1:ia(u,u.return);var g=u.stateNode;if(typeof g.componentWillUnmount=="function"){i=u,n=u.return;try{e=i,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(S){At(i,n,S)}}break;case 5:ia(u,u.return);break;case 22:if(u.memoizedState!==null){mg(h);continue}}f!==null?(f.return=u,we=f):mg(h)}d=d.sibling}e:for(d=null,h=t;;){if(h.tag===5){if(d===null){d=h;try{r=h.stateNode,l?(s=r.style,typeof s.setProperty=="function"?s.setProperty("display","none","important"):s.display="none"):(o=h.stateNode,c=h.memoizedProps.style,a=c!=null&&c.hasOwnProperty("display")?c.display:null,o.style.display=T_("display",a))}catch(S){At(t,t.return,S)}}}else if(h.tag===6){if(d===null)try{h.stateNode.nodeValue=l?"":h.memoizedProps}catch(S){At(t,t.return,S)}}else if((h.tag!==22&&h.tag!==23||h.memoizedState===null||h===t)&&h.child!==null){h.child.return=h,h=h.child;continue}if(h===t)break e;for(;h.sibling===null;){if(h.return===null||h.return===t)break e;d===h&&(d=null),h=h.return}d===h&&(d=null),h.sibling.return=h.return,h=h.sibling}}break;case 19:li(e,t),Ei(t),i&4&&fg(t);break;case 21:break;default:li(e,t),Ei(t)}}function Ei(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(Zv(n)){var i=n;break e}n=n.return}throw Error(se(160))}switch(i.tag){case 5:var r=i.stateNode;i.flags&32&&(vo(r,""),i.flags&=-33);var s=hg(t);Uh(t,s,r);break;case 3:case 4:var a=i.stateNode.containerInfo,o=hg(t);Ih(t,o,a);break;default:throw Error(se(161))}}catch(c){At(t,t.return,c)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function HM(t,e,n){we=t,ex(t)}function ex(t,e,n){for(var i=(t.mode&1)!==0;we!==null;){var r=we,s=r.child;if(r.tag===22&&i){var a=r.memoizedState!==null||pl;if(!a){var o=r.alternate,c=o!==null&&o.memoizedState!==null||hn;o=pl;var l=hn;if(pl=a,(hn=c)&&!l)for(we=r;we!==null;)a=we,c=a.child,a.tag===22&&a.memoizedState!==null?gg(r):c!==null?(c.return=a,we=c):gg(r);for(;s!==null;)we=s,ex(s),s=s.sibling;we=r,pl=o,hn=l}pg(t)}else r.subtreeFlags&8772&&s!==null?(s.return=r,we=s):pg(t)}}function pg(t){for(;we!==null;){var e=we;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:hn||mu(5,e);break;case 1:var i=e.stateNode;if(e.flags&4&&!hn)if(n===null)i.componentDidMount();else{var r=e.elementType===e.type?n.memoizedProps:fi(e.type,n.memoizedProps);i.componentDidUpdate(r,n.memoizedState,i.__reactInternalSnapshotBeforeUpdate)}var s=e.updateQueue;s!==null&&Jm(e,s,i);break;case 3:var a=e.updateQueue;if(a!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Jm(e,a,n)}break;case 5:var o=e.stateNode;if(n===null&&e.flags&4){n=o;var c=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":c.autoFocus&&n.focus();break;case"img":c.src&&(n.src=c.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var l=e.alternate;if(l!==null){var d=l.memoizedState;if(d!==null){var h=d.dehydrated;h!==null&&Mo(h)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(se(163))}hn||e.flags&512&&Dh(e)}catch(u){At(e,e.return,u)}}if(e===t){we=null;break}if(n=e.sibling,n!==null){n.return=e.return,we=n;break}we=e.return}}function mg(t){for(;we!==null;){var e=we;if(e===t){we=null;break}var n=e.sibling;if(n!==null){n.return=e.return,we=n;break}we=e.return}}function gg(t){for(;we!==null;){var e=we;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{mu(4,e)}catch(c){At(e,n,c)}break;case 1:var i=e.stateNode;if(typeof i.componentDidMount=="function"){var r=e.return;try{i.componentDidMount()}catch(c){At(e,r,c)}}var s=e.return;try{Dh(e)}catch(c){At(e,s,c)}break;case 5:var a=e.return;try{Dh(e)}catch(c){At(e,a,c)}}}catch(c){At(e,e.return,c)}if(e===t){we=null;break}var o=e.sibling;if(o!==null){o.return=e.return,we=o;break}we=e.return}}var GM=Math.ceil,Bc=fr.ReactCurrentDispatcher,yp=fr.ReactCurrentOwner,ri=fr.ReactCurrentBatchConfig,Qe=0,Zt=null,Dt=null,nn=0,kn=0,ra=qr(0),Bt=0,Do=null,Ss=0,gu=0,Mp=0,ho=null,Cn=null,Ep=0,Ma=1/0,Xi=null,zc=!1,Fh=null,zr=null,ml=!1,Nr=null,Hc=0,fo=0,Oh=null,uc=-1,dc=0;function En(){return Qe&6?Rt():uc!==-1?uc:uc=Rt()}function Hr(t){return t.mode&1?Qe&2&&nn!==0?nn&-nn:TM.transition!==null?(dc===0&&(dc=k_()),dc):(t=st,t!==0||(t=window.event,t=t===void 0?16:j_(t.type)),t):1}function vi(t,e,n,i){if(50<fo)throw fo=0,Oh=null,Error(se(185));Vo(t,n,i),(!(Qe&2)||t!==Zt)&&(t===Zt&&(!(Qe&2)&&(gu|=n),Bt===4&&br(t,nn)),Un(t,i),n===1&&Qe===0&&!(e.mode&1)&&(Ma=Rt()+500,hu&&Kr()))}function Un(t,e){var n=t.callbackNode;Ty(t,e);var i=wc(t,t===Zt?nn:0);if(i===0)n!==null&&Tm(n),t.callbackNode=null,t.callbackPriority=0;else if(e=i&-i,t.callbackPriority!==e){if(n!=null&&Tm(n),e===1)t.tag===0?wM(_g.bind(null,t)):uv(_g.bind(null,t)),SM(function(){!(Qe&6)&&Kr()}),n=null;else{switch(B_(i)){case 1:n=qf;break;case 4:n=F_;break;case 16:n=Ec;break;case 536870912:n=O_;break;default:n=Ec}n=lx(n,tx.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function tx(t,e){if(uc=-1,dc=0,Qe&6)throw Error(se(327));var n=t.callbackNode;if(da()&&t.callbackNode!==n)return null;var i=wc(t,t===Zt?nn:0);if(i===0)return null;if(i&30||i&t.expiredLanes||e)e=Gc(t,i);else{e=i;var r=Qe;Qe|=2;var s=ix();(Zt!==t||nn!==e)&&(Xi=null,Ma=Rt()+500,ms(t,e));do try{jM();break}catch(o){nx(t,o)}while(!0);lp(),Bc.current=s,Qe=r,Dt!==null?e=0:(Zt=null,nn=0,e=Bt)}if(e!==0){if(e===2&&(r=uh(t),r!==0&&(i=r,e=kh(t,r))),e===1)throw n=Do,ms(t,0),br(t,i),Un(t,Rt()),n;if(e===6)br(t,i);else{if(r=t.current.alternate,!(i&30)&&!VM(r)&&(e=Gc(t,i),e===2&&(s=uh(t),s!==0&&(i=s,e=kh(t,s))),e===1))throw n=Do,ms(t,0),br(t,i),Un(t,Rt()),n;switch(t.finishedWork=r,t.finishedLanes=i,e){case 0:case 1:throw Error(se(345));case 2:ls(t,Cn,Xi);break;case 3:if(br(t,i),(i&130023424)===i&&(e=Ep+500-Rt(),10<e)){if(wc(t,0)!==0)break;if(r=t.suspendedLanes,(r&i)!==i){En(),t.pingedLanes|=t.suspendedLanes&r;break}t.timeoutHandle=vh(ls.bind(null,t,Cn,Xi),e);break}ls(t,Cn,Xi);break;case 4:if(br(t,i),(i&4194240)===i)break;for(e=t.eventTimes,r=-1;0<i;){var a=31-_i(i);s=1<<a,a=e[a],a>r&&(r=a),i&=~s}if(i=r,i=Rt()-i,i=(120>i?120:480>i?480:1080>i?1080:1920>i?1920:3e3>i?3e3:4320>i?4320:1960*GM(i/1960))-i,10<i){t.timeoutHandle=vh(ls.bind(null,t,Cn,Xi),i);break}ls(t,Cn,Xi);break;case 5:ls(t,Cn,Xi);break;default:throw Error(se(329))}}}return Un(t,Rt()),t.callbackNode===n?tx.bind(null,t):null}function kh(t,e){var n=ho;return t.current.memoizedState.isDehydrated&&(ms(t,e).flags|=256),t=Gc(t,e),t!==2&&(e=Cn,Cn=n,e!==null&&Bh(e)),t}function Bh(t){Cn===null?Cn=t:Cn.push.apply(Cn,t)}function VM(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var i=0;i<n.length;i++){var r=n[i],s=r.getSnapshot;r=r.value;try{if(!Si(s(),r))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function br(t,e){for(e&=~Mp,e&=~gu,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-_i(e),i=1<<n;t[n]=-1,e&=~i}}function _g(t){if(Qe&6)throw Error(se(327));da();var e=wc(t,0);if(!(e&1))return Un(t,Rt()),null;var n=Gc(t,e);if(t.tag!==0&&n===2){var i=uh(t);i!==0&&(e=i,n=kh(t,i))}if(n===1)throw n=Do,ms(t,0),br(t,e),Un(t,Rt()),n;if(n===6)throw Error(se(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,ls(t,Cn,Xi),Un(t,Rt()),null}function wp(t,e){var n=Qe;Qe|=1;try{return t(e)}finally{Qe=n,Qe===0&&(Ma=Rt()+500,hu&&Kr())}}function ys(t){Nr!==null&&Nr.tag===0&&!(Qe&6)&&da();var e=Qe;Qe|=1;var n=ri.transition,i=st;try{if(ri.transition=null,st=1,t)return t()}finally{st=i,ri.transition=n,Qe=e,!(Qe&6)&&Kr()}}function Tp(){kn=ra.current,mt(ra)}function ms(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,xM(n)),Dt!==null)for(n=Dt.return;n!==null;){var i=n;switch(sp(i),i.tag){case 1:i=i.type.childContextTypes,i!=null&&Cc();break;case 3:Sa(),mt(Dn),mt(fn),pp();break;case 5:fp(i);break;case 4:Sa();break;case 13:mt(Mt);break;case 19:mt(Mt);break;case 10:cp(i.type._context);break;case 22:case 23:Tp()}n=n.return}if(Zt=t,Dt=t=Gr(t.current,null),nn=kn=e,Bt=0,Do=null,Mp=gu=Ss=0,Cn=ho=null,us!==null){for(e=0;e<us.length;e++)if(n=us[e],i=n.interleaved,i!==null){n.interleaved=null;var r=i.next,s=n.pending;if(s!==null){var a=s.next;s.next=r,i.next=a}n.pending=i}us=null}return t}function nx(t,e){do{var n=Dt;try{if(lp(),oc.current=kc,Oc){for(var i=wt.memoizedState;i!==null;){var r=i.queue;r!==null&&(r.pending=null),i=i.next}Oc=!1}if(xs=0,$t=kt=wt=null,co=!1,Po=0,yp.current=null,n===null||n.return===null){Bt=1,Do=e,Dt=null;break}e:{var s=t,a=n.return,o=n,c=e;if(e=nn,o.flags|=32768,c!==null&&typeof c=="object"&&typeof c.then=="function"){var l=c,d=o,h=d.tag;if(!(d.mode&1)&&(h===0||h===11||h===15)){var u=d.alternate;u?(d.updateQueue=u.updateQueue,d.memoizedState=u.memoizedState,d.lanes=u.lanes):(d.updateQueue=null,d.memoizedState=null)}var f=rg(a);if(f!==null){f.flags&=-257,sg(f,a,o,s,e),f.mode&1&&ig(s,l,e),e=f,c=l;var g=e.updateQueue;if(g===null){var S=new Set;S.add(c),e.updateQueue=S}else g.add(c);break e}else{if(!(e&1)){ig(s,l,e),Ap();break e}c=Error(se(426))}}else if(vt&&o.mode&1){var m=rg(a);if(m!==null){!(m.flags&65536)&&(m.flags|=256),sg(m,a,o,s,e),ap(ya(c,o));break e}}s=c=ya(c,o),Bt!==4&&(Bt=2),ho===null?ho=[s]:ho.push(s),s=a;do{switch(s.tag){case 3:s.flags|=65536,e&=-e,s.lanes|=e;var p=Bv(s,c,e);Zm(s,p);break e;case 1:o=c;var _=s.type,y=s.stateNode;if(!(s.flags&128)&&(typeof _.getDerivedStateFromError=="function"||y!==null&&typeof y.componentDidCatch=="function"&&(zr===null||!zr.has(y)))){s.flags|=65536,e&=-e,s.lanes|=e;var E=zv(s,o,e);Zm(s,E);break e}}s=s.return}while(s!==null)}sx(n)}catch(M){e=M,Dt===n&&n!==null&&(Dt=n=n.return);continue}break}while(!0)}function ix(){var t=Bc.current;return Bc.current=kc,t===null?kc:t}function Ap(){(Bt===0||Bt===3||Bt===2)&&(Bt=4),Zt===null||!(Ss&268435455)&&!(gu&268435455)||br(Zt,nn)}function Gc(t,e){var n=Qe;Qe|=2;var i=ix();(Zt!==t||nn!==e)&&(Xi=null,ms(t,e));do try{WM();break}catch(r){nx(t,r)}while(!0);if(lp(),Qe=n,Bc.current=i,Dt!==null)throw Error(se(261));return Zt=null,nn=0,Bt}function WM(){for(;Dt!==null;)rx(Dt)}function jM(){for(;Dt!==null&&!gy();)rx(Dt)}function rx(t){var e=ox(t.alternate,t,kn);t.memoizedProps=t.pendingProps,e===null?sx(t):Dt=e,yp.current=null}function sx(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=kM(n,e),n!==null){n.flags&=32767,Dt=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{Bt=6,Dt=null;return}}else if(n=OM(n,e,kn),n!==null){Dt=n;return}if(e=e.sibling,e!==null){Dt=e;return}Dt=e=t}while(e!==null);Bt===0&&(Bt=5)}function ls(t,e,n){var i=st,r=ri.transition;try{ri.transition=null,st=1,XM(t,e,n,i)}finally{ri.transition=r,st=i}return null}function XM(t,e,n,i){do da();while(Nr!==null);if(Qe&6)throw Error(se(327));n=t.finishedWork;var r=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(se(177));t.callbackNode=null,t.callbackPriority=0;var s=n.lanes|n.childLanes;if(Ay(t,s),t===Zt&&(Dt=Zt=null,nn=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ml||(ml=!0,lx(Ec,function(){return da(),null})),s=(n.flags&15990)!==0,n.subtreeFlags&15990||s){s=ri.transition,ri.transition=null;var a=st;st=1;var o=Qe;Qe|=4,yp.current=null,zM(t,n),Qv(n,t),hM(gh),Tc=!!mh,gh=mh=null,t.current=n,HM(n),_y(),Qe=o,st=a,ri.transition=s}else t.current=n;if(ml&&(ml=!1,Nr=t,Hc=r),s=t.pendingLanes,s===0&&(zr=null),Sy(n.stateNode),Un(t,Rt()),e!==null)for(i=t.onRecoverableError,n=0;n<e.length;n++)r=e[n],i(r.value,{componentStack:r.stack,digest:r.digest});if(zc)throw zc=!1,t=Fh,Fh=null,t;return Hc&1&&t.tag!==0&&da(),s=t.pendingLanes,s&1?t===Oh?fo++:(fo=0,Oh=t):fo=0,Kr(),null}function da(){if(Nr!==null){var t=B_(Hc),e=ri.transition,n=st;try{if(ri.transition=null,st=16>t?16:t,Nr===null)var i=!1;else{if(t=Nr,Nr=null,Hc=0,Qe&6)throw Error(se(331));var r=Qe;for(Qe|=4,we=t.current;we!==null;){var s=we,a=s.child;if(we.flags&16){var o=s.deletions;if(o!==null){for(var c=0;c<o.length;c++){var l=o[c];for(we=l;we!==null;){var d=we;switch(d.tag){case 0:case 11:case 15:uo(8,d,s)}var h=d.child;if(h!==null)h.return=d,we=h;else for(;we!==null;){d=we;var u=d.sibling,f=d.return;if(Kv(d),d===l){we=null;break}if(u!==null){u.return=f,we=u;break}we=f}}}var g=s.alternate;if(g!==null){var S=g.child;if(S!==null){g.child=null;do{var m=S.sibling;S.sibling=null,S=m}while(S!==null)}}we=s}}if(s.subtreeFlags&2064&&a!==null)a.return=s,we=a;else e:for(;we!==null;){if(s=we,s.flags&2048)switch(s.tag){case 0:case 11:case 15:uo(9,s,s.return)}var p=s.sibling;if(p!==null){p.return=s.return,we=p;break e}we=s.return}}var _=t.current;for(we=_;we!==null;){a=we;var y=a.child;if(a.subtreeFlags&2064&&y!==null)y.return=a,we=y;else e:for(a=_;we!==null;){if(o=we,o.flags&2048)try{switch(o.tag){case 0:case 11:case 15:mu(9,o)}}catch(M){At(o,o.return,M)}if(o===a){we=null;break e}var E=o.sibling;if(E!==null){E.return=o.return,we=E;break e}we=o.return}}if(Qe=r,Kr(),Li&&typeof Li.onPostCommitFiberRoot=="function")try{Li.onPostCommitFiberRoot(ou,t)}catch{}i=!0}return i}finally{st=n,ri.transition=e}}return!1}function vg(t,e,n){e=ya(n,e),e=Bv(t,e,1),t=Br(t,e,1),e=En(),t!==null&&(Vo(t,1,e),Un(t,e))}function At(t,e,n){if(t.tag===3)vg(t,t,n);else for(;e!==null;){if(e.tag===3){vg(e,t,n);break}else if(e.tag===1){var i=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof i.componentDidCatch=="function"&&(zr===null||!zr.has(i))){t=ya(n,t),t=zv(e,t,1),e=Br(e,t,1),t=En(),e!==null&&(Vo(e,1,t),Un(e,t));break}}e=e.return}}function $M(t,e,n){var i=t.pingCache;i!==null&&i.delete(e),e=En(),t.pingedLanes|=t.suspendedLanes&n,Zt===t&&(nn&n)===n&&(Bt===4||Bt===3&&(nn&130023424)===nn&&500>Rt()-Ep?ms(t,0):Mp|=n),Un(t,e)}function ax(t,e){e===0&&(t.mode&1?(e=sl,sl<<=1,!(sl&130023424)&&(sl=4194304)):e=1);var n=En();t=or(t,e),t!==null&&(Vo(t,e,n),Un(t,n))}function YM(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),ax(t,n)}function qM(t,e){var n=0;switch(t.tag){case 13:var i=t.stateNode,r=t.memoizedState;r!==null&&(n=r.retryLane);break;case 19:i=t.stateNode;break;default:throw Error(se(314))}i!==null&&i.delete(e),ax(t,n)}var ox;ox=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Dn.current)Pn=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Pn=!1,FM(t,e,n);Pn=!!(t.flags&131072)}else Pn=!1,vt&&e.flags&1048576&&dv(e,Lc,e.index);switch(e.lanes=0,e.tag){case 2:var i=e.type;cc(t,e),t=e.pendingProps;var r=_a(e,fn.current);ua(e,n),r=gp(null,e,i,t,r,n);var s=_p();return e.flags|=1,typeof r=="object"&&r!==null&&typeof r.render=="function"&&r.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,In(i)?(s=!0,Pc(e)):s=!1,e.memoizedState=r.state!==null&&r.state!==void 0?r.state:null,dp(e),r.updater=pu,e.stateNode=r,r._reactInternals=e,Th(e,i,t,n),e=Rh(null,e,i,!0,s,n)):(e.tag=0,vt&&s&&rp(e),yn(null,e,r,n),e=e.child),e;case 16:i=e.elementType;e:{switch(cc(t,e),t=e.pendingProps,r=i._init,i=r(i._payload),e.type=i,r=e.tag=ZM(i),t=fi(i,t),r){case 0:e=bh(null,e,i,t,n);break e;case 1:e=lg(null,e,i,t,n);break e;case 11:e=ag(null,e,i,t,n);break e;case 14:e=og(null,e,i,fi(i.type,t),n);break e}throw Error(se(306,i,""))}return e;case 0:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:fi(i,r),bh(t,e,i,r,n);case 1:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:fi(i,r),lg(t,e,i,r,n);case 3:e:{if(Wv(e),t===null)throw Error(se(387));i=e.pendingProps,s=e.memoizedState,r=s.element,_v(t,e),Uc(e,i,null,n);var a=e.memoizedState;if(i=a.element,s.isDehydrated)if(s={element:i,isDehydrated:!1,cache:a.cache,pendingSuspenseBoundaries:a.pendingSuspenseBoundaries,transitions:a.transitions},e.updateQueue.baseState=s,e.memoizedState=s,e.flags&256){r=ya(Error(se(423)),e),e=cg(t,e,i,n,r);break e}else if(i!==r){r=ya(Error(se(424)),e),e=cg(t,e,i,n,r);break e}else for(Gn=kr(e.stateNode.containerInfo.firstChild),Wn=e,vt=!0,mi=null,n=mv(e,null,i,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(va(),i===r){e=lr(t,e,n);break e}yn(t,e,i,n)}e=e.child}return e;case 5:return vv(e),t===null&&Mh(e),i=e.type,r=e.pendingProps,s=t!==null?t.memoizedProps:null,a=r.children,_h(i,r)?a=null:s!==null&&_h(i,s)&&(e.flags|=32),Vv(t,e),yn(t,e,a,n),e.child;case 6:return t===null&&Mh(e),null;case 13:return jv(t,e,n);case 4:return hp(e,e.stateNode.containerInfo),i=e.pendingProps,t===null?e.child=xa(e,null,i,n):yn(t,e,i,n),e.child;case 11:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:fi(i,r),ag(t,e,i,r,n);case 7:return yn(t,e,e.pendingProps,n),e.child;case 8:return yn(t,e,e.pendingProps.children,n),e.child;case 12:return yn(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(i=e.type._context,r=e.pendingProps,s=e.memoizedProps,a=r.value,ft(Dc,i._currentValue),i._currentValue=a,s!==null)if(Si(s.value,a)){if(s.children===r.children&&!Dn.current){e=lr(t,e,n);break e}}else for(s=e.child,s!==null&&(s.return=e);s!==null;){var o=s.dependencies;if(o!==null){a=s.child;for(var c=o.firstContext;c!==null;){if(c.context===i){if(s.tag===1){c=tr(-1,n&-n),c.tag=2;var l=s.updateQueue;if(l!==null){l=l.shared;var d=l.pending;d===null?c.next=c:(c.next=d.next,d.next=c),l.pending=c}}s.lanes|=n,c=s.alternate,c!==null&&(c.lanes|=n),Eh(s.return,n,e),o.lanes|=n;break}c=c.next}}else if(s.tag===10)a=s.type===e.type?null:s.child;else if(s.tag===18){if(a=s.return,a===null)throw Error(se(341));a.lanes|=n,o=a.alternate,o!==null&&(o.lanes|=n),Eh(a,n,e),a=s.sibling}else a=s.child;if(a!==null)a.return=s;else for(a=s;a!==null;){if(a===e){a=null;break}if(s=a.sibling,s!==null){s.return=a.return,a=s;break}a=a.return}s=a}yn(t,e,r.children,n),e=e.child}return e;case 9:return r=e.type,i=e.pendingProps.children,ua(e,n),r=si(r),i=i(r),e.flags|=1,yn(t,e,i,n),e.child;case 14:return i=e.type,r=fi(i,e.pendingProps),r=fi(i.type,r),og(t,e,i,r,n);case 15:return Hv(t,e,e.type,e.pendingProps,n);case 17:return i=e.type,r=e.pendingProps,r=e.elementType===i?r:fi(i,r),cc(t,e),e.tag=1,In(i)?(t=!0,Pc(e)):t=!1,ua(e,n),kv(e,i,r),Th(e,i,r,n),Rh(null,e,i,!0,t,n);case 19:return Xv(t,e,n);case 22:return Gv(t,e,n)}throw Error(se(156,e.tag))};function lx(t,e){return U_(t,e)}function KM(t,e,n,i){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=i,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ii(t,e,n,i){return new KM(t,e,n,i)}function bp(t){return t=t.prototype,!(!t||!t.isReactComponent)}function ZM(t){if(typeof t=="function")return bp(t)?1:0;if(t!=null){if(t=t.$$typeof,t===Xf)return 11;if(t===$f)return 14}return 2}function Gr(t,e){var n=t.alternate;return n===null?(n=ii(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function hc(t,e,n,i,r,s){var a=2;if(i=t,typeof t=="function")bp(t)&&(a=1);else if(typeof t=="string")a=5;else e:switch(t){case Ys:return gs(n.children,r,s,e);case jf:a=8,r|=8;break;case qd:return t=ii(12,n,e,r|2),t.elementType=qd,t.lanes=s,t;case Kd:return t=ii(13,n,e,r),t.elementType=Kd,t.lanes=s,t;case Zd:return t=ii(19,n,e,r),t.elementType=Zd,t.lanes=s,t;case v_:return _u(n,r,s,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case g_:a=10;break e;case __:a=9;break e;case Xf:a=11;break e;case $f:a=14;break e;case wr:a=16,i=null;break e}throw Error(se(130,t==null?t:typeof t,""))}return e=ii(a,n,e,r),e.elementType=t,e.type=i,e.lanes=s,e}function gs(t,e,n,i){return t=ii(7,t,i,e),t.lanes=n,t}function _u(t,e,n,i){return t=ii(22,t,i,e),t.elementType=v_,t.lanes=n,t.stateNode={isHidden:!1},t}function td(t,e,n){return t=ii(6,t,null,e),t.lanes=n,t}function nd(t,e,n){return e=ii(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function JM(t,e,n,i,r){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Fu(0),this.expirationTimes=Fu(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Fu(0),this.identifierPrefix=i,this.onRecoverableError=r,this.mutableSourceEagerHydrationData=null}function Rp(t,e,n,i,r,s,a,o,c){return t=new JM(t,e,n,o,c),e===1?(e=1,s===!0&&(e|=8)):e=0,s=ii(3,null,null,e),t.current=s,s.stateNode=t,s.memoizedState={element:i,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},dp(s),t}function QM(t,e,n){var i=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:$s,key:i==null?null:""+i,children:t,containerInfo:e,implementation:n}}function cx(t){if(!t)return Wr;t=t._reactInternals;e:{if(As(t)!==t||t.tag!==1)throw Error(se(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(In(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(se(171))}if(t.tag===1){var n=t.type;if(In(n))return cv(t,n,e)}return e}function ux(t,e,n,i,r,s,a,o,c){return t=Rp(n,i,!0,t,r,s,a,o,c),t.context=cx(null),n=t.current,i=En(),r=Hr(n),s=tr(i,r),s.callback=e??null,Br(n,s,r),t.current.lanes=r,Vo(t,r,i),Un(t,i),t}function vu(t,e,n,i){var r=e.current,s=En(),a=Hr(r);return n=cx(n),e.context===null?e.context=n:e.pendingContext=n,e=tr(s,a),e.payload={element:t},i=i===void 0?null:i,i!==null&&(e.callback=i),t=Br(r,e,a),t!==null&&(vi(t,r,a,s),ac(t,r,a)),a}function Vc(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function xg(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Cp(t,e){xg(t,e),(t=t.alternate)&&xg(t,e)}function eE(){return null}var dx=typeof reportError=="function"?reportError:function(t){console.error(t)};function Pp(t){this._internalRoot=t}xu.prototype.render=Pp.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(se(409));vu(t,e,null,null)};xu.prototype.unmount=Pp.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;ys(function(){vu(null,t,null,null)}),e[ar]=null}};function xu(t){this._internalRoot=t}xu.prototype.unstable_scheduleHydration=function(t){if(t){var e=G_();t={blockedOn:null,target:t,priority:e};for(var n=0;n<Ar.length&&e!==0&&e<Ar[n].priority;n++);Ar.splice(n,0,t),n===0&&W_(t)}};function Np(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function Su(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function Sg(){}function tE(t,e,n,i,r){if(r){if(typeof i=="function"){var s=i;i=function(){var l=Vc(a);s.call(l)}}var a=ux(e,i,t,0,null,!1,!1,"",Sg);return t._reactRootContainer=a,t[ar]=a.current,To(t.nodeType===8?t.parentNode:t),ys(),a}for(;r=t.lastChild;)t.removeChild(r);if(typeof i=="function"){var o=i;i=function(){var l=Vc(c);o.call(l)}}var c=Rp(t,0,!1,null,null,!1,!1,"",Sg);return t._reactRootContainer=c,t[ar]=c.current,To(t.nodeType===8?t.parentNode:t),ys(function(){vu(e,c,n,i)}),c}function yu(t,e,n,i,r){var s=n._reactRootContainer;if(s){var a=s;if(typeof r=="function"){var o=r;r=function(){var c=Vc(a);o.call(c)}}vu(e,a,t,r)}else a=tE(n,e,t,r,i);return Vc(a)}z_=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=Qa(e.pendingLanes);n!==0&&(Kf(e,n|1),Un(e,Rt()),!(Qe&6)&&(Ma=Rt()+500,Kr()))}break;case 13:ys(function(){var i=or(t,1);if(i!==null){var r=En();vi(i,t,1,r)}}),Cp(t,1)}};Zf=function(t){if(t.tag===13){var e=or(t,134217728);if(e!==null){var n=En();vi(e,t,134217728,n)}Cp(t,134217728)}};H_=function(t){if(t.tag===13){var e=Hr(t),n=or(t,e);if(n!==null){var i=En();vi(n,t,e,i)}Cp(t,e)}};G_=function(){return st};V_=function(t,e){var n=st;try{return st=t,e()}finally{st=n}};oh=function(t,e,n){switch(e){case"input":if(eh(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var i=n[e];if(i!==t&&i.form===t.form){var r=du(i);if(!r)throw Error(se(90));S_(i),eh(i,r)}}}break;case"textarea":M_(t,n);break;case"select":e=n.value,e!=null&&aa(t,!!n.multiple,e,!1)}};C_=wp;P_=ys;var nE={usingClientEntryPoint:!1,Events:[jo,Js,du,b_,R_,wp]},za={findFiberByHostInstance:cs,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},iE={bundleType:za.bundleType,version:za.version,rendererPackageName:za.rendererPackageName,rendererConfig:za.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:fr.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=D_(t),t===null?null:t.stateNode},findFiberByHostInstance:za.findFiberByHostInstance||eE,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var gl=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!gl.isDisabled&&gl.supportsFiber)try{ou=gl.inject(iE),Li=gl}catch{}}$n.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=nE;$n.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Np(e))throw Error(se(200));return QM(t,e,null,n)};$n.createRoot=function(t,e){if(!Np(t))throw Error(se(299));var n=!1,i="",r=dx;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(i=e.identifierPrefix),e.onRecoverableError!==void 0&&(r=e.onRecoverableError)),e=Rp(t,1,!1,null,null,n,!1,i,r),t[ar]=e.current,To(t.nodeType===8?t.parentNode:t),new Pp(e)};$n.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(se(188)):(t=Object.keys(t).join(","),Error(se(268,t)));return t=D_(e),t=t===null?null:t.stateNode,t};$n.flushSync=function(t){return ys(t)};$n.hydrate=function(t,e,n){if(!Su(e))throw Error(se(200));return yu(null,t,e,!0,n)};$n.hydrateRoot=function(t,e,n){if(!Np(t))throw Error(se(405));var i=n!=null&&n.hydratedSources||null,r=!1,s="",a=dx;if(n!=null&&(n.unstable_strictMode===!0&&(r=!0),n.identifierPrefix!==void 0&&(s=n.identifierPrefix),n.onRecoverableError!==void 0&&(a=n.onRecoverableError)),e=ux(e,null,t,1,n??null,r,!1,s,a),t[ar]=e.current,To(t),i)for(t=0;t<i.length;t++)n=i[t],r=n._getVersion,r=r(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,r]:e.mutableSourceEagerHydrationData.push(n,r);return new xu(e)};$n.render=function(t,e,n){if(!Su(e))throw Error(se(200));return yu(null,t,e,!1,n)};$n.unmountComponentAtNode=function(t){if(!Su(t))throw Error(se(40));return t._reactRootContainer?(ys(function(){yu(null,null,t,!1,function(){t._reactRootContainer=null,t[ar]=null})}),!0):!1};$n.unstable_batchedUpdates=wp;$n.unstable_renderSubtreeIntoContainer=function(t,e,n,i){if(!Su(n))throw Error(se(200));if(t==null||t._reactInternals===void 0)throw Error(se(38));return yu(t,e,n,!1,i)};$n.version="18.3.1-next-f1338f8080-20240426";function hx(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(hx)}catch(t){console.error(t)}}hx(),h_.exports=$n;var rE=h_.exports,fx,yg=rE;fx=yg.createRoot,yg.hydrateRoot;const Ji=2e4,px="sc1.ui.";function id(t,e){try{const n=localStorage.getItem(px+t);return n===null?e:JSON.parse(n)}catch{return e}}function zh(t,e){try{localStorage.setItem(px+t,JSON.stringify(e))}catch{}}const W={connected:!1,schema:null,entities:new Map,params:new Map,channels:new Map,state:null,slow:null,events:[],selected:"sc",hovered:null,truthView:!0,chartChannels:id("chart",["eps.soc","thermal.t.battery","eps.p_net"]),naming:id("naming","id"),page:"live",overlay:"none",xray:!1,fieldLines:!1,bottomTall:id("bottomTall",!1),ops:null,opsAvailable:null,version:0,history:{met:new Float64Array(Ji),t:new Float64Array(Ji),v:[],len:0,head:0,width:0}},Hh=new Set;let rd=!1;function cr(){W.version++,!rd&&(rd=!0,requestAnimationFrame(()=>{rd=!1,Hh.forEach(t=>t())}))}function mx(t){return Hh.add(t),()=>Hh.delete(t)}function sd(t){return Me.useSyncExternalStore(mx,()=>t(W))}function pn(){return Me.useSyncExternalStore(mx,()=>W.version)}function Lp(t){W.selected=t,cr()}function Gh(t){W.hovered!==t&&(W.hovered=t,cr())}function Mg(t){W.truthView=t,cr()}function Vh(t){W.chartChannels=t,zh("chart",t),cr()}function nr(t){Object.assign(W,t),t.naming&&zh("naming",t.naming),t.bottomTall!==void 0&&zh("bottomTall",t.bottomTall),cr()}function Eg(t,e){W.ops=t,W.opsAvailable=e,cr()}function Kt(t){const e=W.channels.get(t),n=W.state;if(!e||!n)return null;const i=[];for(let r=0;r<e.size;r++)i.push(n.v[e.offset+r]??NaN);return i}function Ie(t){const e=Kt(t);return e?e[0]:NaN}let hs=null,sE=0;const Wh=new Map;function aE(){return`${location.protocol==="https:"?"wss":"ws"}://${location.host}/ws`}function gx(){hs=new WebSocket(aE()),hs.onopen=()=>{W.connected=!0,cr()},hs.onclose=()=>{W.connected=!1,cr(),setTimeout(gx,1e3)},hs.onmessage=t=>oE(JSON.parse(t.data))}function ad(t){return new Promise(e=>{if(!hs||hs.readyState!==WebSocket.OPEN){e({ok:!1,error:"not connected"});return}const n=++sE;Wh.set(n,e),hs.send(JSON.stringify({...t,req:n}))})}const jr={setParam:(t,e)=>ad({type:"set_param",id:t,value:e}),control:t=>ad({type:"control",...t}),restart:(t={})=>ad({type:"restart",overrides:t})};function oE(t){switch(t.type){case"schema":{W.schema=t,W.entities=new Map(t.entities.map(n=>[n.id,n])),W.params=new Map(t.params.map(n=>[n.id,n])),W.channels=new Map(t.channels.map(n=>[n.id,n]));const e=W.history;e.width=t.tm_length,e.v=[];for(let n=0;n<t.tm_length;n++)e.v.push(new Float32Array(Ji));e.len=0,e.head=0;break}case"state":{const e=W.state;e&&e.mission_id!==t.mission_id&&(W.history.len=0,W.events=[]),W.state=t,lE(t);break}case"slow":W.slow=t,t.ops!==void 0&&(W.ops=t.ops??null,W.opsAvailable=!!t.ops);break;case"events":W.events=W.events.concat(t.events).slice(-2e3);break;case"params":for(const e of t.params)W.params.set(e.id,e);W.params=new Map(W.params);break;case"ack":{const e=Wh.get(t.req);Wh.delete(t.req),e==null||e(t);break}}cr()}function lE(t){const e=W.history;if(e.width!==t.v.length)return;const n=e.len?e.met[(e.head-1+Ji)%Ji]:-1/0;if(t.met!==n){t.met<n&&(e.len=0),e.met[e.head]=t.met,e.t[e.head]=t.t;for(let i=0;i<e.width;i++)e.v[i][e.head]=t.v[i]??NaN;e.head=(e.head+1)%Ji,e.len=Math.min(e.len+1,Ji)}}function _x(t,e=-1/0){const n=W.history;for(let i=0;i<n.len;i++){const r=(n.head-n.len+i+Ji)%Ji;n.met[r]>=e&&t(r,n.met[r])}}async function Nn(t,e,n){const i=await fetch(e,{method:t,headers:n!==void 0?{"Content-Type":"application/json"}:void 0,body:n!==void 0?JSON.stringify(n):void 0});if(!i.ok){let r=`${i.status}`;try{r=(await i.json()).detail??r}catch{}throw new Error(r)}return await i.json()}const cE=Date.UTC(2e3,0,1,12,0,0);function uE(t){return new Date(cE+t*1e3)}function Vn(t,e=!0){const n=uE(t).toISOString();return e?n.slice(0,19).replace("T"," "):n.slice(11,19)}function Io(t){const e=t<0?"-":"+";t=Math.abs(t);const n=Math.floor(t/86400),i=Math.floor(t%86400/3600),r=Math.floor(t%3600/60),s=Math.floor(t%60);return`${e}${String(n).padStart(3,"0")}d ${ha(i)}:${ha(r)}:${ha(s)}`}function Xr(t){if(!isFinite(t))return"--";t=Math.max(0,t);const e=Math.floor(t/3600),n=Math.floor(t%3600/60),i=Math.floor(t%60);return e>0?`${e}h${ha(n)}m`:`${ha(n)}:${ha(i)}`}function ha(t){return String(t).padStart(2,"0")}function ut(t,e=4){if(t==null||!isFinite(t))return"—";const n=Math.abs(t);if(n!==0&&(n>=1e6||n<.001))return t.toExponential(Math.max(0,e-2));const i=n>=1e3?0:n>=100?1:n>=10?2:3;return t.toFixed(Math.min(i,e))}function wg(t){return isFinite(t)?String(+t.toPrecision(6)):"—"}const Uo=(t,e,n)=>t*e+n,Tg=(t,e,n)=>(t-n)/e;function od(t,e=t.value){return t.type==="float"?wg(Uo(e,t.scale,t.offset)):t.type==="vec"?e.map(n=>wg(Uo(n,t.scale,t.offset))).join(", "):String(e)}function Ag(t,e){var n;return t.kind==="bool"?e?"YES":"NO":t.kind==="enum"?((n=t.enum)==null?void 0:n[Math.round(e)])??String(e):ut(Uo(e,t.scale,t.disp_offset))}const ct=180/Math.PI,to=273.15,dE=["zp","zm","yp","ym","xp","xm","wing_xp","wing_xm","battery","obc","radio","camera","vat","frame"],Qi=t=>{var n;const e=(n=W.params.get(t))==null?void 0:n.value;return typeof e=="number"?e:null};function vx(t){const e=Qi(`limits.t_${t}_min`),n=Qi(`limits.t_${t}_max`);if(e===null||n===null)return null;const i={min:e-to,max:n-to};if(t==="battery"){const r=Qi("limits.t_battery_chg_min"),s=Qi("limits.t_battery_chg_max");r!==null&&s!==null&&(i.chgMin=r-to,i.chgMax=s-to)}return i}function hE(t){const e=t.match(/^thermal\.t\.(\w+)$/)??(t==="thermal.t_batt"?[t,"battery"]:null);if(e){const n=vx(e[1]);if(!n)return[];const i=[[n.min,"min",2],[n.max,"max",2]];return n.chgMin!==void 0&&i.push([n.chgMin,"chg min",1],[n.chgMax,"chg max",1]),i}if(t==="eps.soc"){const n=Qi("limits.soc_min");return n===null?[]:[[n*100,"low",2]]}if(t==="comms.margin"||t==="comms.margin_fast"||t==="comms.ul_margin"){const n=Qi("limits.margin_min");return n===null?[]:[[n,"min",2]]}return[]}function Pa(t,e,n=Ie("gs.in_view")>.5){if(!isFinite(e))return 0;const i=t.match(/^thermal\.t\.(\w+)$/)??(t==="thermal.t_batt"?[t,"battery"]:null);if(i){const r=vx(i[1]);if(!r)return 0;const s=e-to,a=Qi("limits.warn_band")??5;return s<r.min||s>r.max?2:s<r.min+a||s>r.max-a||r.chgMin!==void 0&&(s<r.chgMin||s>r.chgMax)?1:0}if(t==="eps.soc"){const r=Qi("limits.soc_min");return r===null?0:e<r?2:e<r+.1?1:0}if(t==="comms.margin"){const r=Qi("limits.margin_min");return r===null||!n?0:e<r?2:e<r+3?1:0}return 0}const xx=()=>[...dE.map(t=>`thermal.t.${t}`),"eps.soc","comms.margin"];function fE(t){let e=0;for(const n of xx()){const i=W.channels.get(n);if(!i||i.entity!==t)continue;const r=Pa(n,Ie(n));r>e&&(e=r)}return e}function pE(){const t=[];for(const e of xx()){if(!W.channels.has(e))continue;const n=Pa(e,Ie(e));n&&t.push({id:e,level:n})}return t}function mE(){pn();const t=pE();return{red:t.filter(e=>e.level===2).length,amber:t.filter(e=>e.level===1).length,text:t.map(e=>`${e.level===2?"ALARM":"warn"}: ${e.id}`).join(`
`)}}const Mu=t=>t===2?"lv-red":t===1?"lv-amber":"",gE=["ok","warn","dark"],_E=[["live","LIVE"],["params","PARAMS"],["research","RESEARCH"]];function vE(){var h,u,f,g;pn();const t=W.state,e=((h=W.schema)==null?void 0:h.warp_steps)??[1,10,100,1e3],n=Math.round(Ie("env.eclipse")),i=["SUNLIT","PENUMBRA","UMBRA"][n]??"—",r=Ie("gs.in_view")>.5,s=Ie("gs.el")*ct,a=Ie("gs.next_aos_in"),o=Ie("env.sun_fraction"),c=((f=(u=W.channels.get("adcs.mode"))==null?void 0:u.enum)==null?void 0:f[Math.round(Ie("adcs.mode"))])??"—",l=W.ops?((g=W.ops.modes.find(S=>S.id===W.ops.mode))==null?void 0:g.name)??W.ops.mode:null,d=mE();return v.jsxs("header",{className:"top",children:[v.jsxs("div",{className:"tb-left",children:[v.jsxs("div",{className:"brand",children:[v.jsx("span",{className:"brand-mark"}),"SPACECOFFEE-1",v.jsx("span",{className:"dim",children:" // MISSION SIM"})]}),v.jsxs("div",{className:"tb-group",children:[v.jsx("label",{children:"UTC"}),v.jsx("span",{className:"num big",children:t?Vn(t.t):"—"})]}),v.jsxs("div",{className:"tb-group",children:[v.jsx("label",{children:"MET"}),v.jsx("span",{className:"num big",children:t?Io(t.met):"—"})]}),v.jsxs("div",{className:"tb-group warp",children:[v.jsx("button",{className:"btn play"+(t!=null&&t.paused?" paused":""),title:"Pause / resume",onClick:()=>jr.control({paused:!(t!=null&&t.paused)}),children:t!=null&&t.paused?"▶ RUN":"❚❚ PAUSE"}),v.jsx("div",{className:"warp-steps",children:e.map(S=>v.jsx("button",{className:"btn step"+((t==null?void 0:t.warp)===S?" on":""),onClick:()=>jr.control({warp:S}),children:S>=1e3?`${S/1e3}k`:S},S))}),v.jsxs("div",{className:"achieved"+(t!=null&&t.lagging?" lag":""),title:"Achieved warp (1 s window)",children:[v.jsx("label",{children:"ACH"}),v.jsxs("span",{className:"num",children:[t?t.warp_achieved.toFixed(t.warp_achieved<10?1:0):"—","×"]})]})]}),v.jsxs("div",{className:"badge "+(gE[n]??""),title:`Sun fraction ${(o*100).toFixed(0)} %`,children:[v.jsx("span",{className:"dot"}),i]}),v.jsxs("div",{className:"badge "+(r?"ok":""),title:"Ground station Gliwice",children:[v.jsx("span",{className:"dot"}),r?`AOS EL ${s.toFixed(0)}°`:`LOS · AOS ${Xr(a)}`]}),v.jsx("div",{className:"badge",title:l?"Spacecraft mode (sequencer)":"Active ADCS mode (no sequencer connected)",children:l?`MODE ${l.toUpperCase()}`:`ADCS ${c.toUpperCase()}`}),d.red+d.amber>0&&v.jsxs("div",{className:"badge "+(d.red?"alarm":"warn"),title:d.text,children:[v.jsx("span",{className:"dot"}),d.red?`${d.red} ALARM`:`${d.amber} WARN`]})]}),v.jsxs("div",{className:"tb-right",children:[v.jsx("div",{className:"seg",title:"Page",children:_E.map(([S,m])=>v.jsx("button",{className:W.page===S?"on":"",onClick:()=>nr({page:S}),children:m},S))}),v.jsxs("div",{className:"seg",title:"Show variable ids or natural-language names",children:[v.jsx("button",{className:W.naming==="id"?"on":"",onClick:()=>nr({naming:"id"}),children:"ID"}),v.jsx("button",{className:W.naming==="name"?"on":"",onClick:()=>nr({naming:"name"}),children:"NAME"})]}),v.jsxs("div",{className:"seg",title:"Truth vs ground knowledge (GROUND dims truth-only channels)",children:[v.jsx("button",{className:W.truthView?"on":"",onClick:()=>Mg(!0),children:"TRUTH"}),v.jsx("button",{className:W.truthView?"":"on",onClick:()=>Mg(!1),children:"GROUND"})]}),v.jsx("div",{className:"conn "+(W.connected?"ok":"bad"),title:W.connected?"connected":"disconnected"})]})]})}const xE={spacecraft:"◇",group:"▤",face:"▭",wing:"◿",antenna:"⌇",subsystem:"▣",mppt:"⊡",groundstation:"⊥",orbit:"◯",environment:"☼",mission:"◷"};function SE(){pn();const t=[...W.entities.values()],e=new Map;for(const n of t){const i=n.parent??null;e.has(i)||e.set(i,[]),e.get(i).push(n)}return v.jsxs("div",{className:"tree",children:[v.jsx("div",{className:"panel-title",children:"ENTITIES"}),(e.get(null)??[]).map(n=>v.jsx(Sx,{e:n,kids:e,depth:0},n.id))]})}function Sx({e:t,kids:e,depth:n}){const[i,r]=Me.useState(n<2),s=e.get(t.id)??[],a=W.selected===t.id,o=W.hovered===t.id;return v.jsxs("div",{children:[v.jsxs("div",{className:"tree-row"+(a?" sel":"")+(o?" hov":""),style:{paddingLeft:6+n*12},onClick:()=>Lp(t.id),children:[v.jsx("span",{className:"twisty",onClick:c=>{c.stopPropagation(),r(!i)},children:s.length?i?"▾":"▸":""}),v.jsx("span",{className:"glyph",children:xE[t.kind]??"·"}),v.jsx("span",{className:"tree-name",children:t.name}),v.jsx("span",{className:"tree-id",children:t.id})]}),i&&s.map(c=>v.jsx(Sx,{e:c,kids:e,depth:n+1},c.id))]})}const bt=t=>W.channels.has(t)?Ie(t):NaN,ki=t=>{var e;return(e=W.params.get(t))==null?void 0:e.value},wi=(t,e)=>{var n;return((n=W.entities.get(t))==null?void 0:n.name)??e};function yE(){var u,f;const t=bt("eps.load_cutoff")>.5,e=g=>-(bt(`eps.load_${g}.p_batt`)||0),n=((f=(u=W.channels.get("adcs.mode"))==null?void 0:u.enum)==null?void 0:f[Math.round(bt("adcs.mode"))])??"?",i=String(ki("radio.mode")??""),r=String(ki("obc.mode")??""),s=bt("comms.sf"),a=[{id:"obc",name:wi("obc","OBC"),temp:"thermal.t.obc",power:e("obc"),state:t?"off":r==="light-sleep"?"standby":"active",aux:r},{id:"radio",name:wi("radio","Radio"),temp:"thermal.t.radio",power:e("comms"),state:t||i==="off"?"off":bt("comms.tx_frac")>.01?"active":"standby",aux:bt("comms.link_up")>.5?`SF${isFinite(s)?s.toFixed(0):"?"} link`:i},{id:"adcs",name:wi("adcs","ADCS"),temp:"thermal.t.frame",power:e("adcs"),state:t||n==="off"?"off":"active",aux:n,title:"temperature: frame node"},{id:"camera",name:wi("camera","Camera"),temp:"thermal.t.camera",power:e("camera"),state:t?"off":ki("camera.capture_duty")>0?"active":"off"},{id:"vat",name:wi("vat","Thruster"),temp:"thermal.t.vat",power:e("vat"),state:t?"off":ki("vat.duty")>0?"active":"off"}],o=bt("eps.soc"),c=[{id:"eps",name:wi("eps","EPS"),temp:"thermal.t.frame",power:bt("eps.p_bus_in")-bt("eps.p_load"),state:t?"off":"active",aux:`gen ${ut(bt("eps.p_bus_in")*1e3)}`,title:"power: MPPT output − total consumption (mW)"},{id:"battery",name:wi("battery","Battery"),temp:"thermal.t.battery",power:bt("eps.p_net"),state:t?"off":"active",aux:`${isFinite(o)?(o*100).toFixed(0):"—"} %`,title:"power: + charging, − discharging"},{id:"battery",name:"Battery heater",power:e("heater"),state:ki("battery.heater_enabled")===!1?"off":bt("thermal.heater_on")>.5?"active":"standby"}],l=(g,S,m)=>{const p=m.reduce((y,E)=>y+(bt(`eps.panel_${E}.p_out`)||0),0),_=ki(`${g}.enabled`);return{id:g,name:wi(g,S),temp:`thermal.t.${S}`,power:p,state:_===!1?"off":p>1e-4?"active":"standby",aux:`${(Math.max(0,...m.map(y=>bt(`illum.${y}`)||0))*(bt("env.sun_fraction")||0)*100).toFixed(0)} % lit`}},d=[l("face.zm","zm",["zm"]),l("face.yp","yp",["yp"]),l("face.ym","ym",["ym"]),l("face.xp","xp",["xp"]),l("face.xm","xm",["xm"]),l("wing.xp","wing_xp",["wing_xp_outer","wing_xp_inner"]),l("wing.xm","wing_xm",["wing_xm_outer","wing_xm_inner"]),{id:"face.zp",name:wi("face.zp","Z+ front"),temp:"thermal.t.zp",power:0,state:"off",aux:"no cells"}],h=[{id:"antenna",name:wi("antenna","Antenna"),power:e("burn_antenna"),state:ki("antenna.burn_on")?"active":ki("sc.deployed")?"standby":"off",aux:ki("sc.deployed")?"deployed":"stowed"}];return[{title:"SUBSYSTEMS",rows:a},{title:"POWER",rows:c},{title:"SOLAR PANELS",rows:d},{title:"DEPLOYABLES",rows:h}]}function ME(){const[t,e]=Me.useState("sys");return v.jsxs("div",{className:"leftbar",children:[v.jsxs("div",{className:"tabs left-tabs",children:[v.jsx("button",{className:"tab"+(t==="sys"?" on":""),onClick:()=>e("sys"),children:"SYSTEMS"}),v.jsx("button",{className:"tab"+(t==="tree"?" on":""),onClick:()=>e("tree"),children:"ENTITY TREE"})]}),t==="sys"?v.jsx(EE,{}):v.jsx(SE,{})]})}function EE(){pn();const t=yE(),e=bt("eps.p_net");return v.jsxs("div",{className:"overview",children:[v.jsxs("div",{className:"ov-summary",children:[v.jsxs("span",{children:["NET ",v.jsxs("b",{className:"num "+(e>=0?"pos":"neg"),children:[e>=0?"+":"",ut(e*1e3)]})," mW"]}),v.jsxs("span",{className:Mu(Pa("eps.soc",bt("eps.soc"))),children:["SOC ",v.jsx("b",{className:"num",children:(bt("eps.soc")*100).toFixed(0)})," %"]}),v.jsxs("span",{children:["ORB AVG ",v.jsx("b",{className:"num",children:ut((bt("eps.p_gen_avg")-bt("eps.p_cons_avg"))*1e3)})]})]}),v.jsxs("div",{className:"ov-head",children:[v.jsx("span",{children:"UNIT"}),v.jsx("span",{children:"TEMP °C"}),v.jsx("span",{children:"POWER mW"}),v.jsx("span",{children:"STATE"})]}),t.map(n=>v.jsxs("div",{children:[v.jsx("div",{className:"ov-group",children:n.title}),n.rows.map((i,r)=>v.jsx(wE,{r:i},n.title+r))]},n.title)),v.jsx("div",{className:"ov-foot dim",children:"Power: + generation / charging, − consumption (battery side). Click a row to inspect."})]})}function wE({r:t}){const e=t.temp?bt(t.temp):NaN,n=t.temp?Pa(t.temp,e):0,i=fE(t.id),r=W.selected===t.id;return v.jsxs("div",{className:"ov-row"+(r?" sel":"")+(i===2?" row-red":i===1?" row-amber":""),onClick:()=>Lp(t.id),onMouseEnter:()=>Gh(t.id),onMouseLeave:()=>Gh(null),title:(t.title?t.title+`
`:"")+t.id,children:[v.jsxs("span",{className:"ov-name",children:[t.name,t.aux&&v.jsx("i",{children:t.aux})]}),v.jsx("span",{className:"num ov-t "+Mu(n),children:isFinite(e)?(e-273.15).toFixed(0):""}),v.jsx("span",{className:"num ov-p "+(t.power>5e-4?"pos":t.power<-5e-4?"neg":"zero"),children:Math.abs(t.power)<5e-4?"0":(t.power>0?"+":"−")+ut(Math.abs(t.power)*1e3)}),v.jsx("span",{className:"ov-st st-"+t.state,children:t.state==="active"?"ACT":t.state==="standby"?"STBY":"OFF"})]})}const _r={zp:"Z+ front",zm:"Z- back",yp:"Y+ top",ym:"Y- plate",xp:"X+ side",xm:"X- side",wing_xp:"Wing X+",wing_xm:"Wing X-",wing_xp_outer:"Wing X+ outer",wing_xp_inner:"Wing X+ inner",wing_xm_outer:"Wing X- outer",wing_xm_inner:"Wing X- inner",battery:"Battery",obc:"OBC",radio:"Radio",camera:"Camera",vat:"Thruster",frame:"Frame",housekeeping:"Housekeeping",adcs:"ADCS",comms:"Radio",heater:"Battery heater",burn_xp:"Wing X+ burn wire",burn_xm:"Wing X- burn wire",burn_antenna:"Antenna burn wire"};function yx(t,e=42){let n=t.replace(/\s*\([^)]*\)/g,"").trim();if(n=n.split(/;| - |\. /)[0].trim(),n.length>e){const i=n.lastIndexOf(" ",e-1);n=n.slice(0,i>15?i:e-1)+"…"}return n}const TE=[[/^thermal\.t\.(\w+)$/,t=>`${_r[t[1]]??t[1]} temperature`],[/^eps\.panel_(\w+)\.p_out$/,t=>`${_r[t[1]]??t[1]} solar power`],[/^eps\.panel_(\w+)\.q_abs$/,t=>`${_r[t[1]]??t[1]} absorbed heat`],[/^eps\.mppt_(\w+)\.p_out$/,t=>`MPPT ${_r[t[1]]??t[1]} output`],[/^eps\.mppt_(\w+)\.p_in$/,t=>`MPPT ${_r[t[1]]??t[1]} input`],[/^eps\.load_(\w+)\.p_batt$/,t=>`${_r[t[1]]??t[1]} power draw`],[/^illum\.vf\.(\w+)$/,t=>`${_r[t[1]]??t[1]} Earth view factor`],[/^illum\.(\w+)$/,t=>t[1]==="albedo_cos"?"Albedo factor":`${_r[t[1]]??t[1]} illumination`]],bg={"eps.soc":"Battery charge","eps.p_net":"Battery net power","eps.p_bus_in":"Solar generation","eps.p_load":"Total consumption","gs.el":"Elevation","gs.az":"Azimuth","comms.margin":"Link margin","orbit.alt":"Altitude","env.sun_fraction":"Sunlight","adcs.point_err":"Pointing error","att.rate":"Body rate"};function Mx(t){if(bg[t.id])return bg[t.id];for(const[e,n]of TE){const i=t.id.match(e);if(i)return n(i)}return yx(t.description)||t.id}function Ex(t){return t.label||yx(t.description)||t.id.slice(t.entity.length+1)}function wx(t,e,n=!1){return t?W.naming==="name"?Mx(t):n?t.id.split(".").slice(1).join("."):t.id:e}function Rg(t,e=!1){var a;const n=t.match(/^(.*)\[(\d+)\]$/),i=n?n[1]:t,r=W.channels.get(i),s=wx(r,i,e);return n?`${s} [${((a=r==null?void 0:r.labels)==null?void 0:a[+n[2]])??n[2]}]`:s}function AE(t,e=!0){return W.naming==="name"?Ex(t):e?t.id.slice(t.entity.length+1):t.id}function bE(){pn();const t=W.selected,e=W.entities.get(t);if(!e)return v.jsx("div",{className:"inspector",children:v.jsx("div",{className:"panel-title",children:"INSPECTOR"})});const n=[...W.params.values()].filter(c=>c.entity===t),i=new Map;for(const c of n)i.has(c.group)||i.set(c.group,[]),i.get(c.group).push(c);const r=[...W.channels.values()].filter(c=>c.entity===t&&c.group!=="internal"),s=e.parent?W.entities.get(e.parent):null,a=n.some(c=>c.restart_required),o=n.filter(fs).length;return v.jsxs("div",{className:"inspector",children:[v.jsx("div",{className:"panel-title",children:"INSPECTOR"}),v.jsxs("div",{className:"insp-head",children:[v.jsx("div",{className:"insp-name",children:e.name}),v.jsxs("div",{className:"insp-meta",children:[v.jsx("span",{className:"tag",children:e.kind}),v.jsx("span",{className:"mono dim",children:e.id}),s&&v.jsxs("span",{className:"dim",children:["in ",s.name]}),o>0&&v.jsxs("span",{className:"tag mod",title:"Parameters differing from the default config",children:[o," MODIFIED"]})]}),e.description&&v.jsx("div",{className:"insp-desc",children:e.description}),v.jsx(RE,{id:t})]}),v.jsxs("div",{className:"section-title",children:["PARAMETERS ",v.jsx("span",{className:"dim",children:n.length})]}),n.length===0&&v.jsx("div",{className:"empty",children:"No parameters."}),[...i.entries()].map(([c,l])=>v.jsxs("div",{className:"pgroup",children:[v.jsx("div",{className:"pgroup-name",children:c}),l.map(d=>v.jsx(Tx,{p:d},d.id))]},c)),a&&v.jsx("button",{className:"btn wide accent",onClick:()=>jr.restart(),title:"Restart the mission (MET 0) using the current parameter values",children:"RESTART MISSION WITH THESE VALUES"}),v.jsxs("div",{className:"section-title",children:["TELEMETRY ",v.jsx("span",{className:"dim",children:r.length})]}),r.length===0&&v.jsx("div",{className:"empty",children:"No channels on this entity."}),v.jsx("table",{className:"tm-table",children:v.jsx("tbody",{children:r.map(c=>v.jsx(CE,{c},c.id))})})]})}const fs=t=>JSON.stringify(t.value)!==JSON.stringify(t.default);function RE({id:t}){var c;const e=W.params.get(`${t}.enabled`);if(!e||!(t.startsWith("face.")||t.startsWith("wing.")))return null;const n=t.replace(".","_").replace(/^face_/,""),i=t.startsWith("wing.")?[`eps.panel_${n}_outer.p_out`,`eps.panel_${n}_inner.p_out`]:[`eps.panel_${n}.p_out`],r=String(((c=W.params.get(`${t}.mppt`))==null?void 0:c.value)??""),s=r.replace("mppt.",""),a=l=>ut(Ie(l)*1e3),o=i.reduce((l,d)=>l+(Ie(d)||0),0);return v.jsxs("div",{className:"panel-ctl",children:[v.jsx("button",{className:"bigtoggle"+(e.value?" on":""),onClick:()=>jr.setParam(e.id,!e.value),title:"Connect / disconnect this panel from its MPPT",children:e.value?"● PANEL ON":"○ PANEL OFF"}),v.jsxs("div",{className:"panel-pw",children:[v.jsxs("div",{children:[v.jsx("span",{className:"dim",children:"panel"})," ",v.jsx("b",{className:"num",children:ut(o*1e3)})," ",v.jsx("span",{className:"dim",children:"mW"})]}),i.length>1&&v.jsxs("div",{className:"dim num",children:["outer ",a(i[0])," · inner ",a(i[1])," mW"]}),r&&W.channels.has(`eps.mppt_${s}.p_out`)&&v.jsxs("div",{children:[v.jsx("span",{className:"dim",children:r})," in ",v.jsx("b",{className:"num",children:a(`eps.mppt_${s}.p_in`)})," → out"," ",v.jsx("b",{className:"num",children:a(`eps.mppt_${s}.p_out`)})," ",v.jsx("span",{className:"dim",children:"mW"})]})]})]})}function Tx({p:t,showEntity:e=!1}){var d;const[n,i]=Me.useState(null),[r,s]=Me.useState(null);Me.useEffect(()=>i(null),[t.rev]);const a=async h=>{const u=await jr.setParam(t.id,h);s(u.ok?null:u.error??"error"),u.ok&&i(null)},o=t.min!==null&&t.max!==null&&(t.type==="float"||t.type==="int"||t.type==="vec")?`${+Uo(t.min,t.scale,t.offset).toPrecision(3)} … ${+Uo(t.max,t.scale,t.offset).toPrecision(3)}`:"",c=fs(t);let l;if(t.type==="bool")l=v.jsx("button",{className:"toggle"+(t.value?" on":""),onClick:()=>a(!t.value),children:t.value?"ON":"OFF"});else if(t.type==="enum")l=v.jsx("select",{value:String(t.value),onChange:h=>a(h.target.value),children:(d=t.options)==null?void 0:d.map(h=>v.jsx("option",{value:h,children:h},h))});else{const h=n??od(t),u=()=>{if(t.type==="str")return h;if(t.type==="vec"){const g=h.split(/[,\s]+/).filter(Boolean).map(Number);return g.some(isNaN)?null:g.map(S=>Tg(S,t.scale,t.offset))}const f=Number(h);return isNaN(f)?null:t.type==="int"?Math.round(f):Tg(f,t.scale,t.offset)};l=v.jsx("input",{className:"pinput"+(n!==null?" dirty":""),value:h,spellCheck:!1,onChange:f=>i(f.target.value),onKeyDown:f=>{if(f.key==="Enter"){const g=u();g===null?s("not a number"):a(g)}else f.key==="Escape"&&(i(null),s(null))},onBlur:()=>{if(n!==null){const f=u();f!==null&&a(f)}}})}return v.jsxs("div",{className:"prow"+(c?" modified":""),title:`${t.id}
${t.description}`,children:[v.jsxs("div",{className:"prow-top",children:[v.jsx("span",{className:"pkey",children:e&&W.naming==="id"?t.id:AE(t)}),c&&v.jsx("span",{className:"tag mod",title:`Modified; default ${od(t,t.default)}`,children:"MOD"}),t.assumed&&v.jsx("span",{className:"tag warn",title:"ASSUMED placeholder value",children:"ASSUMED"}),t.restart_required&&v.jsx("span",{className:"tag",title:"Applies on mission restart",children:"RESTART"}),c&&v.jsx("button",{className:"reset",title:`Reset to default (${od(t,t.default)})`,onClick:()=>a(t.default),children:"↺"})]}),v.jsxs("div",{className:"prow-ctl",children:[l,v.jsx("span",{className:"unit",children:t.display_unit!=="-"?t.display_unit:""})]}),v.jsxs("div",{className:"prow-foot",children:[v.jsx("span",{className:"pdesc",children:W.naming==="name"?t.id:t.description}),v.jsx("span",{className:"plim",children:o})]}),r&&v.jsx("div",{className:"perr",children:r})]})}function CE({c:t}){const e=Kt(t.id)??[],n=!W.truthView&&t.truth_only,i=W.chartChannels.includes(t.id),r=()=>{const a=W.chartChannels;Vh(i?a.filter(o=>o!==t.id):[...a,t.id].slice(-8))},s=t.size===1?Pa(t.id,e[0]):0;return v.jsxs("tr",{className:(n?"dimmed ":"")+Mu(s),title:`${t.id}
${t.description}${t.truth_only?`
(truth only)`:""}`,children:[v.jsxs("td",{className:"tm-name",children:[wx(t,t.id,!0),t.truth_only&&v.jsx("span",{className:"truth",children:"T"})]}),v.jsx("td",{className:"tm-val num",children:t.size===1?Ag(t,e[0]):v.jsx("span",{className:"vec",children:e.map((a,o)=>{var c;return v.jsxs("span",{children:[v.jsx("i",{children:((c=t.labels)==null?void 0:c[o])??o}),Ag(t,a)]},o)})})}),v.jsx("td",{className:"tm-unit",children:t.kind==="float"&&t.display_unit!=="-"?t.display_unit:""}),v.jsx("td",{children:t.size===1&&t.kind!=="enum"&&v.jsx("button",{className:"chart-btn"+(i?" on":""),title:"Plot in strip chart",onClick:r,children:"∿"})})]})}const ld=[1,2,5,10,15,30,60,120,300,600,900,1800,3600,7200,10800,21600,43200,86400,2*86400,5*86400,10*86400,30*86400];function jh(t,e){const n=Math.round(t),i=n<0?"-":"",r=Math.abs(n),s=Math.floor(r/86400),a=Math.floor(r%86400/3600),o=Math.floor(r%3600/60),c=r%60,l=d=>String(d).padStart(2,"0");return e>=86400?`${i}${s}d`:e>=60?`${i}${s?s+"d ":""}${l(a)}:${l(o)}`:`${i}${l(a)}:${l(o)}:${l(c)}`}function PE(t,e,n=4){const i=e-t;if(!(i>0))return[t];const r=i/n,s=10**Math.floor(Math.log10(r)),a=r/s,o=(a<1.5?1:a<3?2:a<7?5:10)*s,c=[];for(let l=Math.ceil(t/o)*o;l<=e+o*1e-9;l+=o)c.push(Math.abs(l)<o*1e-9?0:l);return c}function cd(t,e,n){let i=0,r=e;for(;i<r;){const s=i+r>>1;t[s]<n?i=s+1:r=s}return i}function Ax(t,e,n,i){const c=Math.max(10,e-54-12),l=i.x1-i.x0||1,d=_=>54+(_-i.x0)/l*c;t.fillStyle="#07090b",t.fillRect(0,0,e,n),t.font="10px ui-monospace, Consolas, monospace";const h=new Map;for(const _ of i.traces){const y=_.lane??_.unit;h.has(y)||h.set(y,[]),h.get(y).push(_)}const u=Math.max(1,h.size),f=(n-4-20)/u,g=(_,y,E,M)=>{if(_){t.fillStyle=y;for(const w of _){if(w.x1<i.x0||w.x0>i.x1)continue;const x=Math.max(54,d(w.x0)),T=Math.min(54+c,d(w.x1));t.fillRect(x,E,Math.max(1,T-x),M)}}};g(i.eclipse,"rgba(70,90,170,0.16)",4,n-4-20),g(i.pass,"rgba(123,216,143,0.13)",4,n-4-20);let S=ld[ld.length-1];for(const _ of ld)if(l/_<=Math.max(3,c/110)){S=_;break}t.textAlign="center";for(let _=Math.ceil(i.x0/S)*S;_<=i.x1;_+=S){const y=Math.round(d(_))+.5;t.strokeStyle="#141c22",t.beginPath(),t.moveTo(y,4),t.lineTo(y,n-20),t.stroke(),t.fillStyle="#5c6c75",t.fillText((i.xFmt??jh)(_,S),y,n-6)}i.xTitle&&(t.textAlign="left",t.fillStyle="#3b4a53",t.fillText(i.xTitle,4,n-6));const m=i.hoverPx!=null&&i.hoverPx>=54&&i.hoverPx<=54+c?i.x0+(i.hoverPx-54)/c*l:null;let p=0;for(const[_,y]of h){const E=4+p*f;p++;let M=1/0,w=-1/0;for(const P of y){const L=Math.max(0,cd(P.x,P.n,i.x0)-1);for(let I=L;I<P.n&&!(P.x[I]>i.x1);I++){const z=P.y[I];isFinite(z)&&(z<M&&(M=z),z>w&&(w=z))}if(i.showLimits)for(const[I]of P.limits??[])M=Math.min(M,I),w=Math.max(w,I)}isFinite(M)||(M=0,w=1),w-M<1e-9&&(w+=Math.max(.5,Math.abs(w)*.05),M-=Math.max(.5,Math.abs(M)*.05));const x=(w-M)*.08;M-=x,w+=x;const T=f-22,U=E+16,C=P=>U+(1-(P-M)/(w-M))*T;t.strokeStyle="#1c252b",t.beginPath(),t.moveTo(0,E+f-.5),t.lineTo(e,E+f-.5),t.stroke(),t.textAlign="right";const F=PE(M,w,Math.max(2,Math.floor(T/28))),G=F.length>1?F[1]-F[0]:1,B=Math.max(0,Math.min(6,-Math.floor(Math.log10(G)+1e-9)));for(const P of F){const L=Math.round(C(P))+.5;t.strokeStyle="#131a1f",t.beginPath(),t.moveTo(54,L),t.lineTo(54+c,L),t.stroke(),t.fillStyle="#5c6c75",t.fillText(Math.abs(P)>=1e5||P!==0&&Math.abs(P)<1e-4?P.toExponential(1):P.toFixed(B),49,L+3)}t.save(),t.translate(10,U+T/2),t.rotate(-Math.PI/2),t.textAlign="center",t.fillStyle="#7f8f98",t.fillText(_&&_!=="-"?_:"",0,0),t.restore();const N=[];for(const P of y)for(const L of P.limits??[])N.some(I=>I[0]===L[0])||N.push(L);for(const[P,L,I]of N){if(P<M||P>w)continue;const z=Math.round(C(P))+.5;t.strokeStyle=I===2?"rgba(255,107,107,0.8)":"rgba(255,179,71,0.7)",t.setLineDash(I===2?[6,4]:[2,4]),t.beginPath(),t.moveTo(54,z),t.lineTo(54+c,z),t.stroke(),t.setLineDash([]),t.textAlign="left",t.fillStyle=t.strokeStyle,t.fillText(`${L} ${+P.toPrecision(3)}`,54+c-70,z-3)}t.save(),t.beginPath(),t.rect(54,U-2,c,T+4),t.clip();const V=P=>{t.beginPath();let L=!1;const I=Math.max(0,cd(P.x,P.n,i.x0)-1);let z=0;for(let Z=I;Z<P.n;Z++){const ie=P.y[Z],Ee=d(P.x[Z]);if(!isFinite(ie)){L=!1;continue}const K=C(ie);if(L?(P.step&&t.lineTo(Ee,z),t.lineTo(Ee,K)):(t.moveTo(Ee,K),L=!0),z=K,P.x[Z]>i.x1)break}};for(const P of y){t.strokeStyle=P.color,t.lineWidth=1.3,t.setLineDash(P.dashed?[5,3]:[]),V(P),t.stroke();const L=(P.limits??[]).filter(I=>I[2]===2).map(I=>I[0]).sort((I,z)=>I-z);if(L.length>=2)for(const[I,z]of[[U-2,C(L[L.length-1])],[C(L[0]),U+T+2]])z<=I||(t.save(),t.beginPath(),t.rect(54,I,c,z-I),t.clip(),t.strokeStyle="#ff4d4d",t.lineWidth=2.2,V(P),t.stroke(),t.restore());else L.length===1&&(t.save(),t.beginPath(),t.rect(54,C(L[0]),c,U+T+2-C(L[0])),t.clip(),t.strokeStyle="#ff4d4d",t.lineWidth=2.2,V(P),t.stroke(),t.restore())}t.setLineDash([]),t.restore();let q=58;t.textAlign="left";for(const P of y){let L=NaN;if(P.n)if(m!==null){const z=Math.min(P.n-1,cd(P.x,P.n,m)),Z=z>0&&Math.abs(P.x[z-1]-m)<Math.abs(P.x[z]-m)?z-1:z;L=P.y[Z]}else L=P.y[P.n-1];const I=`${P.label} ${ut(L)}`;t.fillStyle=P.color,t.fillRect(q,E+6,10,P.dashed?1:2),t.fillStyle="#c9d4da",t.fillText(I,q+13,E+11),q+=t.measureText(I).width+26}}if(m!==null){const _=Math.round(d(m))+.5;t.strokeStyle="rgba(255,179,71,0.6)",t.beginPath(),t.moveTo(_,4),t.lineTo(_,n-20),t.stroke(),t.fillStyle="#0b0f12";const y=(i.xFmt??jh)(m,1),E=t.measureText(y).width+8;t.fillRect(_-E/2,n-20+2,E,14),t.fillStyle="#ffb347",t.textAlign="center",t.fillText(y,_,n-6)}return{L:54,R:12,PW:c,x0:i.x0,x1:i.x1}}function Cg(t,e,n){const i=[];let r=null;for(let s=0;s<e;s++){const a=n(s);a&&r===null&&(r=t[s]),!a&&r!==null&&(i.push({x0:r,x1:t[s]}),r=null)}return r!==null&&e&&i.push({x0:r,x1:t[e-1]}),i}const Sn=["#5ad1e6","#ffb347","#7bd88f","#d98cff","#ff8a80","#e6e65a","#8fa6ff","#f2a2c0","#9de0c8","#c9a37a"];function NE(t,e,n="text/csv"){const i=document.createElement("a");i.href=URL.createObjectURL(new Blob([e],{type:n})),i.download=t,document.body.appendChild(i),i.click(),setTimeout(()=>{URL.revokeObjectURL(i.href),i.remove()},1e3)}const LE=[["2m",120],["10m",600],["1h",3600],["6h",21600],["1d",86400],["all",1/0]];function ud(t){const e=t.match(/^(.*)\[(\d+)\]$/);return e?{base:e[1],k:+e[2]}:{base:t,k:0}}function Pg(t){const e=W.history,n=e.len,i=new Float64Array(n),r=new Int32Array(n);let s=0;return _x((o,c)=>{i[s]=c,r[s]=o,s++},t),{x:i,n:s,col:(o,c,l)=>{const d=new Float32Array(s),h=e.v[o];for(let u=0;u<s;u++)d[u]=h[r[u]]*c+l;return d},idx:r}}function DE(){pn();const[t,e]=Me.useState(3600),[n,i]=Me.useState(!0),[r,s]=Me.useState(!1),a=Me.useRef(null),o=Me.useRef(null),c=Me.useRef({win:t,limits:n,utc:r});c.current={win:t,limits:n,utc:r};const l=[...W.channels.values()].filter(u=>u.size===1&&u.kind!=="enum"&&u.group!=="internal"),d=new Map;for(const u of l){const f=u.id.split(".")[0];d.has(f)||d.set(f,[]),d.get(f).push(u)}Me.useEffect(()=>{let u=0,f=0;const g=S=>{if(u=requestAnimationFrame(g),S-f<120)return;f=S;const m=a.current;if(!m)return;const p=window.devicePixelRatio||1,_=m.clientWidth,y=m.clientHeight;if(!_||!y)return;(m.width!==_*p||m.height!==y*p)&&(m.width=_*p,m.height=y*p);const E=m.getContext("2d");E.setTransform(p,0,0,p,0,0);const M=W.history,{win:w,limits:x,utc:T}=c.current;if(!M.len){E.fillStyle="#07090b",E.fillRect(0,0,_,y);return}const U=M.met[(M.head-1+M.met.length)%M.met.length];let C=U-w;if(!isFinite(C)){let L=U;_x((I,z)=>{z<L&&(L=z)}),C=L}const F=Pg(C),G=[];W.chartChannels.forEach((L,I)=>{const{base:z,k:Z}=ud(L),ie=W.channels.get(z);ie&&G.push({label:Rg(L),color:Sn[I%Sn.length],unit:ie.kind==="bool"?"on/off":ie.display_unit,x:F.x,y:F.col(ie.offset+Z,ie.scale,ie.disp_offset),n:F.n,limits:hE(z),step:ie.kind==="bool"})});const B=W.channels.get("env.eclipse"),N=W.channels.get("gs.in_view"),V=B?F.col(B.offset,1,0):null,q=N?F.col(N.offset,1,0):null,P=W.state?W.state.t-W.state.met:0;Ax(E,_,y,{x0:C,x1:U,traces:G,showLimits:x,hoverPx:o.current,eclipse:V?Cg(F.x,F.n,L=>V[L]>.5):[],pass:q?Cg(F.x,F.n,L=>q[L]>.5):[],xFmt:T?(L,I)=>Vn(P+L,!1).slice(0,I>=60?5:8):jh,xTitle:T?"UTC":"MET"})};return u=requestAnimationFrame(g),()=>cancelAnimationFrame(u)},[]);const h=()=>{const u=W.history;if(!u.len)return;const f=W.chartChannels.filter(_=>W.channels.has(ud(_).base)),g=u.met[(u.head-1+u.met.length)%u.met.length],S=Pg(isFinite(t)?g-t:-1/0),m=f.map(_=>{const{base:y,k:E}=ud(_),M=W.channels.get(y);return{head:`${_} [${M.display_unit}]`,y:S.col(M.offset+E,M.scale,M.disp_offset)}}),p=[["met_s","utc",...m.map(_=>_.head)].join(",")];for(let _=0;_<S.n;_++)p.push([S.x[_].toFixed(1),Vn(u.t[S.idx[_]]),...m.map(y=>String(+y.y[_].toPrecision(7)))].join(","));NE(`stripchart_${Math.round(g)}s.csv`,p.join(`
`)+`
`)};return v.jsxs("div",{className:"chart",children:[v.jsxs("div",{className:"chart-ctl",children:[LE.map(([u,f])=>v.jsx("button",{className:"chip"+(t===f?" on":""),onClick:()=>e(f),children:u},u)),v.jsx("span",{className:"sep"}),W.chartChannels.map((u,f)=>v.jsxs("span",{className:"chip on",style:{borderColor:Sn[f%Sn.length]},title:u,children:[Rg(u),v.jsx("i",{onClick:()=>Vh(W.chartChannels.filter(g=>g!==u)),children:" ×"})]},u)),v.jsxs("select",{value:"",onChange:u=>u.target.value&&Vh([...W.chartChannels,u.target.value].slice(-10)),children:[v.jsx("option",{value:"",children:"+ channel…"}),[...d.entries()].map(([u,f])=>v.jsx("optgroup",{label:u,children:f.filter(g=>!W.chartChannels.includes(g.id)).map(g=>v.jsx("option",{value:g.id,children:W.naming==="name"?`${Mx(g)} (${g.id})`:g.id},g.id))},u))]}),v.jsx("span",{className:"spacer"}),v.jsx("button",{className:"chip"+(n?" on":""),title:"Include operating limits in the y range",onClick:()=>i(!n),children:"LIMITS"}),v.jsx("button",{className:"chip"+(r?" on":""),title:"Time axis in UTC instead of MET",onClick:()=>s(!r),children:"UTC"}),v.jsx("button",{className:"chip",title:"Download the charted channels (window) as CSV",onClick:h,children:"CSV ⤓"}),v.jsxs("span",{className:"chart-key",children:[v.jsx("i",{className:"k-ecl"}),"eclipse ",v.jsx("i",{className:"k-pass"}),"in view"]})]}),v.jsx("canvas",{ref:a,className:"chart-canvas",onMouseMove:u=>{const f=u.currentTarget.getBoundingClientRect();o.current=u.clientX-f.left},onMouseLeave:()=>o.current=null})]})}const IE={pending_uplink:"st-standby",uplinked:"st-active",executed:"pos",failed:"neg",cancelled:"zero"};function UE(t,e){if(t=t.trim(),!t)return null;const n=t.startsWith("+");n&&(t=t.slice(1));let i=0;const r=t.match(/^(\d+)\s*d\s*(.*)$/);r&&(i=+r[1],t=r[2]);const s=t?t.split(":").map(Number):[0];if(s.some(isNaN))return NaN;let a=0;for(const o of s)a=a*60+o;return s.length===1&&!r&&(a=s[0]),a+=i*86400,n?e+a:a}function FE(){var o,c;pn();const[t,e]=Me.useState(null);Me.useEffect(()=>{let l=!0;const d=()=>{var u;W.opsAvailable&&((u=W.slow)!=null&&u.ops)||Nn("GET","/api/ops").then(f=>l&&Eg(f,!0)).catch(()=>l&&Eg(null,!1))};d();const h=setInterval(d,2e3);return()=>{l=!1,clearInterval(h)}},[]);const n=W.ops;if(W.opsAvailable===!1||!n&&W.opsAvailable!==null)return v.jsxs("div",{className:"empty",style:{padding:16},children:["Mission sequencer not available on this server (GET /api/ops). It comes with the ops module (branch ",v.jsx("span",{className:"mono",children:"phase3-ops"}),"); this panel activates automatically once that is merged.",v.jsx(Ng,{})]});if(!n)return v.jsx("div",{className:"empty",children:"Loading sequencer…"});const i=((o=W.state)==null?void 0:o.met)??0,r=((c=n.modes.find(l=>l.id===n.mode))==null?void 0:c.name)??n.mode,s=async l=>{try{await Nn("DELETE",`/api/ops/command/${encodeURIComponent(String(l))}`),e(null)}catch(d){e(String(d.message))}},a=[...n.schedule].reverse();return v.jsxs("div",{className:"ops",children:[v.jsxs("div",{className:"ops-col ops-left",children:[v.jsxs("div",{className:"ops-mode",children:[v.jsx("span",{className:"dim",children:"MODE"})," ",v.jsx("b",{children:r.toUpperCase()}),typeof n.mode_time=="number"&&v.jsxs("span",{className:"dim mono",children:[" for ",Xr(n.mode_time)]})]}),v.jsx("div",{className:"ops-modes",children:n.modes.map(l=>v.jsx("span",{className:"chip"+(l.id===n.mode?" on":""),title:l.id,children:l.name},l.id))}),v.jsxs("div",{className:"dim mono rsmall",style:{marginTop:4},children:["last contact ",n.ground.last_contact_met==null?"never":`${Io(n.ground.last_contact_met)} (${Xr(n.ground.age_s??0)} ago)`]}),v.jsx(OE,{commands:n.commands,modes:n.modes,met:i,onErr:e}),t&&v.jsx("div",{className:"perr",children:t})]}),v.jsxs("div",{className:"ops-col ops-mid",children:[v.jsxs("div",{className:"pgroup-name",children:["SCHEDULE (",n.schedule.length,")"]}),v.jsxs("table",{className:"grid ops-sched",children:[v.jsx("thead",{children:v.jsxs("tr",{children:[v.jsx("th",{children:"ID"}),v.jsx("th",{children:"COMMAND"}),v.jsx("th",{children:"ARGS"}),v.jsx("th",{children:"EXEC MET"}),v.jsx("th",{children:"VIA"}),v.jsx("th",{children:"STATE"}),v.jsx("th",{})]})}),v.jsxs("tbody",{children:[a.map(l=>v.jsxs("tr",{title:l.error??"",children:[v.jsx("td",{className:"num dim",children:String(l.id)}),v.jsx("td",{children:l.command}),v.jsx("td",{className:"mono rsmall",children:Object.entries(l.args??{}).map(([d,h])=>`${d}=${JSON.stringify(h)}`).join(" ")}),v.jsx("td",{className:"num",children:l.exec_met==null?"now":Io(l.exec_met)}),v.jsx("td",{className:"dim",children:l.via}),v.jsx("td",{children:v.jsx("span",{className:"ov-st "+(IE[l.state]??""),children:l.state.replace("_"," ")})}),v.jsx("td",{children:(l.state==="pending_uplink"||l.state==="uplinked")&&v.jsx("button",{className:"chip",onClick:()=>s(l.id),children:"cancel"})})]},String(l.id))),!a.length&&v.jsx("tr",{children:v.jsx("td",{colSpan:7,className:"dim",children:"No commands."})})]})]})]}),v.jsxs("div",{className:"ops-col ops-right",children:[v.jsxs("div",{className:"pgroup-name",children:["DOWNLINK QUEUE (",n.queue.length,")"]}),n.queue.map(l=>{const d=l.size_kb>0?Math.min(1,l.sent_kb/l.size_kb):0;return v.jsxs("div",{className:"ops-q",children:[v.jsxs("div",{className:"ops-q-top",children:[v.jsx("span",{children:l.name}),v.jsx("span",{className:"dim",children:l.kind}),v.jsxs("span",{className:"num",children:[ut(l.sent_kb)," / ",ut(l.size_kb)," kB"]})]}),v.jsx("div",{className:"rprog-bar",children:v.jsx("span",{style:{width:`${d*100}%`}})})]},String(l.id))}),!n.queue.length&&v.jsx("div",{className:"dim rsmall",children:"Queue empty."}),v.jsx(Ng,{})]})]})}function Ng(){var i;const t=W.slow,e=((i=W.state)==null?void 0:i.t)??0,n=W.state?W.state.t-W.state.met:0;return t?v.jsxs(v.Fragment,{children:[v.jsx("div",{className:"pgroup-name",style:{marginTop:8},children:"NEXT PASSES (uplink possible while the link is up)"}),v.jsx("table",{className:"grid",children:v.jsx("tbody",{children:t.passes.slice(0,5).map(r=>{const s=e>=r.aos&&e<=r.los;return v.jsxs("tr",{className:s?"live":"",children:[v.jsx("td",{className:"num",children:Vn(r.aos,!1)}),v.jsxs("td",{className:"num dim",children:["MET ",Io(r.aos-n)]}),v.jsx("td",{className:"num",children:s?"IN VIEW":`in ${Xr(r.aos-e)}`}),v.jsx("td",{className:"num",children:Xr(r.duration)}),v.jsxs("td",{className:"num",children:[(r.max_el*ct).toFixed(0),"°"]})]},r.aos)})})})]}):null}function OE({commands:t,modes:e,met:n,onErr:i}){var E;const[r,s]=Me.useState(((E=t[0])==null?void 0:E.id)??""),[a,o]=Me.useState({}),[c,l]=Me.useState("now"),[d,h]=Me.useState(""),[u,f]=Me.useState("uplink"),[g,S]=Me.useState(null),m=t.find(M=>M.id===r),p=M=>{var w;return a[M.name]??(M.default!==void 0&&M.default!==null?String(M.default):((w=M.options)==null?void 0:w[0])??"")},_=(M,w)=>{if(M.type==="int")return Math.round(Number(w));if(M.type==="float")return Number(w);if(M.type==="any")try{return JSON.parse(w)}catch{return w}return w},y=async()=>{if(!m)return;let M=null;if(c==="at"){const x=UE(d,n);if(x===null||isNaN(x)){i("mission time: seconds, hh:mm:ss, Nd hh:mm:ss, or +seconds from now");return}M=x}const w={};for(const x of m.args)w[x.name]=_(x,p(x));try{const x=await Nn("POST","/api/ops/command",{command:r,args:w,exec_met:M,via:u});i(null),S(`queued #${x.id}`)}catch(x){i(String(x.message)),S(null)}};return v.jsxs("div",{className:"ops-comp",children:[v.jsx("div",{className:"pgroup-name",children:"COMMAND"}),v.jsx("select",{className:"vt-select",value:r,onChange:M=>{s(M.target.value),o({})},children:t.map(M=>v.jsx("option",{value:M.id,children:M.name},M.id))}),m==null?void 0:m.args.map(M=>v.jsxs("div",{className:"ops-arg",children:[v.jsx("span",{className:"mono",children:M.name}),M.options||M.name==="mode"&&r==="set_mode"?v.jsx("select",{className:"vt-select",value:p(M),onChange:w=>o({...a,[M.name]:w.target.value}),children:(M.options??e.map(w=>w.id)).map(w=>v.jsx("option",{value:w,children:w},w))}):v.jsx("input",{className:"pinput",value:p(M),onChange:w=>o({...a,[M.name]:w.target.value})}),v.jsx("span",{className:"dim mono rsmall",children:M.unit&&M.unit!=="-"?M.unit:M.type})]},M.name)),v.jsxs("div",{className:"ops-arg",children:[v.jsxs("span",{className:"seg",children:[v.jsx("button",{className:c==="now"?"on":"",onClick:()=>l("now"),children:"NOW"}),v.jsx("button",{className:c==="at"?"on":"",onClick:()=>l("at"),children:"AT MET"})]}),c==="at"&&v.jsx("input",{className:"pinput",placeholder:"e.g. 1d 02:30:00 or +600",value:d,onChange:M=>h(M.target.value)})]}),v.jsxs("div",{className:"ops-arg",children:[v.jsxs("span",{className:"seg",children:[v.jsx("button",{className:u==="uplink"?"on":"",title:"Wait for the next pass with uplink",onClick:()=>f("uplink"),children:"UPLINK"}),v.jsx("button",{className:u==="direct"?"on":"",title:"Operator god mode: deliver immediately",onClick:()=>f("direct"),children:"DIRECT"})]}),v.jsx("button",{className:"btn accent",onClick:y,children:"SEND"}),g&&v.jsx("span",{className:"mono rsmall pos",children:g})]})]})}function kE(){const[t,e]=Me.useState("passes");return pn(),v.jsxs("div",{className:"bottom-inner",children:[v.jsxs("div",{className:"tabs",children:[["passes","events","chart","ops"].map(n=>v.jsx("button",{className:"tab"+(t===n?" on":""),onClick:()=>e(n),children:n==="passes"?`PASSES ${W.slow?`(${W.slow.passes.length})`:""}`:n==="events"?`EVENT LOG (${W.events.length})`:n==="chart"?"STRIP CHART":"OPS"},n)),v.jsx("div",{className:"spacer"}),v.jsx("button",{className:"chip tall-btn",title:"Enlarge / shrink the bottom bar",onClick:()=>nr({bottomTall:!W.bottomTall}),children:W.bottomTall?"▼":"▲"})]}),v.jsxs("div",{className:"tab-body",children:[t==="passes"&&v.jsx(BE,{}),t==="events"&&v.jsx(HE,{}),t==="chart"&&v.jsx(DE,{}),t==="ops"&&v.jsx(FE,{})]})]})}function BE(){var n;const t=W.slow,e=((n=W.state)==null?void 0:n.t)??0;return t?v.jsxs("table",{className:"grid",children:[v.jsx("thead",{children:v.jsxs("tr",{children:[v.jsx("th",{children:"#"}),v.jsx("th",{children:"AOS (UTC)"}),v.jsx("th",{children:"IN"}),v.jsx("th",{children:"LOS (UTC)"}),v.jsx("th",{children:"DUR"}),v.jsx("th",{children:"MAX EL"}),v.jsx("th",{children:"TCA"}),v.jsx("th",{children:"AZ AOS → LOS"}),v.jsx("th",{children:"STATUS"})]})}),v.jsx("tbody",{children:t.passes.map((i,r)=>{const s=e>=i.aos&&e<=i.los;return v.jsxs("tr",{className:s?"live":"",children:[v.jsx("td",{className:"num dim",children:r+1}),v.jsx("td",{className:"num",children:Vn(i.aos)}),v.jsx("td",{className:"num",children:s?"IN VIEW":Xr(i.aos-e)}),v.jsx("td",{className:"num",children:Vn(i.los,!1)}),v.jsx("td",{className:"num",children:Xr(i.duration)}),v.jsxs("td",{className:"num",children:[v.jsx("span",{className:"elbar",children:v.jsx("span",{style:{width:`${i.max_el*ct/.9}%`}})}),(i.max_el*ct).toFixed(0),"°"]}),v.jsx("td",{className:"num",children:Vn(i.tca,!1)}),v.jsxs("td",{className:"num",children:[(i.aos_az*ct).toFixed(0).padStart(3,"0"),"° → ",(i.los_az*ct).toFixed(0).padStart(3,"0"),"°"]}),v.jsx("td",{className:"dim",children:i.in_progress?"in progress":i.complete?"":"truncated at horizon"})]},i.aos)})}),v.jsxs("caption",{className:"dim",children:["Gliwice, min elev ",((t.gs.min_elev??0)*ct).toFixed(1),"° · prediction to ",Vn(t.ephemeris.end)," · step ",t.ephemeris.step," s"]})]}):v.jsx("div",{className:"empty",children:"Waiting for prediction…"})}const zE=["all","alarm","mission","control","param","eclipse","pass","eps","comms","adcs","ops","warn"];function HE(){const[t,e]=Me.useState("all"),n=W.events.filter(i=>t==="all"||i.kind===t).slice(-400).reverse();return v.jsxs("div",{className:"events",children:[v.jsx("div",{className:"ev-filter",children:zE.map(i=>v.jsx("button",{className:"chip"+(i===t?" on":""),onClick:()=>e(i),children:i},i))}),v.jsxs("div",{className:"ev-list",children:[n.map(i=>v.jsxs("div",{className:"ev "+i.level,children:[v.jsx("span",{className:"num dim",children:Io(i.met)}),v.jsx("span",{className:"num dim",children:Vn(i.t)}),v.jsx("span",{className:"kind k-"+i.kind,children:i.kind}),v.jsx("span",{className:"src",children:i.source}),v.jsx("span",{className:"msg",children:i.msg})]},i.seq)),n.length===0&&v.jsx("div",{className:"empty",children:"No events."})]})]})}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Dp="187",fa={ROTATE:0,DOLLY:1,PAN:2},sa={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},GE=0,Lg=1,VE=2,fc=1,WE=2,no=3,Ms=0,wn=1,qi=2,pa=0,po=1,Xh=2,Dg=3,Ig=4,jE=5,Xs=100,XE=101,$E=102,YE=103,qE=104,KE=200,ZE=201,JE=202,QE=203,bx=204,Rx=205,e1=206,t1=207,n1=208,i1=209,r1=210,s1=211,a1=212,o1=213,l1=214,$h=0,Yh=1,qh=2,Fo=3,Kh=4,Zh=5,Jh=6,Qh=7,Ip=0,c1=1,u1=2,ir=0,Cx=1,Px=2,Nx=3,Up=4,Lx=5,Dx=6,Ix=7,Ux=300,Ea=301,Oo=302,dd=303,hd=304,ef=1e3,er=1001,tf=1002,tn=1003,d1=1004,_l=1005,Ln=1006,fd=1007,Lr=1008,zn=1009,Fx=1010,Ox=1011,ko=1012,Fp=1013,Ui=1014,Pi=1015,Fi=1016,Op=1017,kp=1018,wa=1020,kx=35902,Bx=35899,zx=1021,Hx=1022,Ni=1023,$r=1026,Dr=1027,Gx=1028,Bp=1029,Es=1030,zp=1031,Hp=1033,pc=33776,mc=33777,gc=33778,_c=33779,nf=35840,rf=35841,sf=35842,af=35843,of=36196,lf=37492,cf=37496,uf=37488,df=37489,Wc=37490,hf=37491,ff=37808,pf=37809,mf=37810,gf=37811,_f=37812,vf=37813,xf=37814,Sf=37815,yf=37816,Mf=37817,Ef=37818,wf=37819,Tf=37820,Af=37821,bf=36492,Rf=36494,Cf=36495,Pf=36283,Nf=36284,jc=36285,Lf=36286,h1=3200,Xc=0,f1=1,Rr="",Yt="srgb",$c="srgb-linear",Yc="linear",rt="srgb",pd=7680,p1=519,m1=512,g1=513,_1=514,Vx=515,v1=516,x1=517,Wx=518,jx=519,Xx=35044,Ug="300 es",gi=2e3,Bo=2001;function S1(t){for(let e=t.length-1;e>=0;--e)if(t[e]>=65535)return!0;return!1}function qc(t){return document.createElementNS("http://www.w3.org/1999/xhtml",t)}function y1(){const t=qc("canvas");return t.style.display="block",t}const Fg={};function Kc(...t){const e="THREE."+t.shift();console.log(e,...t)}function $x(t){const e=t[0];if(typeof e=="string"&&e.startsWith("TSL:")){const n=t[1];n&&n.isStackTrace?t[0]+=" "+n.getLocation():t[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return t}function Fe(...t){t=$x(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.warn(n.getError(e)):console.warn(e,...t)}}function Je(...t){t=$x(t);const e="THREE."+t.shift();{const n=t[0];n&&n.isStackTrace?console.error(n.getError(e)):console.error(e,...t)}}function vc(...t){const e=t.join(" ");e in Fg||(Fg[e]=!0,Fe(...t))}function M1(t,e,n){return new Promise(function(i,r){function s(){switch(t.clientWaitSync(e,t.SYNC_FLUSH_COMMANDS_BIT,0)){case t.WAIT_FAILED:r();break;case t.TIMEOUT_EXPIRED:setTimeout(s,n);break;default:i()}}setTimeout(s,n)})}const E1={[$h]:$h,[qh]:Jh,[Kh]:Kh,[Fo]:Zh,[Yh]:Yh,[Jh]:qh,[Qh]:Qh,[Zh]:Fo};class Zr{addEventListener(e,n){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(n)===-1&&i[e].push(n)}hasEventListener(e,n){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(n)!==-1}removeEventListener(e,n){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(n);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const n=this._listeners;if(n===void 0)return;const i=n[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],mo=Math.PI/180,Df=180/Math.PI;function bs(){const t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[t&255]+un[t>>8&255]+un[t>>16&255]+un[t>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[n&63|128]+un[n>>8&255]+"-"+un[n>>16&255]+un[n>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function je(t,e,n){return Math.max(e,Math.min(n,t))}function w1(t,e){return(t%e+e)%e}function md(t,e,n){return(1-n)*t+n*e}function T1(t){return Math.pow(2,Math.floor(Math.log(t)/Math.LN2))}function Eu(t){switch(t.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yx(t,e){if(e.constructor===Float32Array)return t;const n=Eu(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(t/n,-1)}function qx(t,e){if(e.constructor===Float32Array)return t;const n=Eu(e);if(n===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(t*n)}const A1={DEG2RAD:mo},Jp=class Jp{constructor(e=0,n=0){this.x=e,this.y=n}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,n){return this.x=e,this.y=n,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const n=this.x,i=this.y,r=e.elements;return this.x=r[0]*n+r[3]*i+r[6],this.y=r[1]*n+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,n){return this.x=je(this.x,e.x,n.x),this.y=je(this.y,e.y,n.y),this}clampScalar(e,n){return this.x=je(this.x,e,n),this.y=je(this.y,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y;return n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this}rotateAround(e,n){const i=Math.cos(n),r=Math.sin(n),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Jp.prototype.isVector2=!0;let Ne=Jp;class ur{constructor(e=0,n=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=n,this._z=i,this._w=r}static slerpFlat(e,n,i,r,s,a,o){let c=i[r+0],l=i[r+1],d=i[r+2],h=i[r+3],u=s[a+0],f=s[a+1],g=s[a+2],S=s[a+3];if(h!==S||c!==u||l!==f||d!==g){let m=c*u+l*f+d*g+h*S;m<0&&(u=-u,f=-f,g=-g,S=-S,m=-m);let p=1-o;if(m<.9995){const _=Math.acos(m),y=Math.sin(_);p=Math.sin(p*_)/y,o=Math.sin(o*_)/y,c=c*p+u*o,l=l*p+f*o,d=d*p+g*o,h=h*p+S*o}else{c=c*p+u*o,l=l*p+f*o,d=d*p+g*o,h=h*p+S*o;const _=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=_,l*=_,d*=_,h*=_}}e[n]=c,e[n+1]=l,e[n+2]=d,e[n+3]=h}static multiplyQuaternionsFlat(e,n,i,r,s,a){const o=i[r],c=i[r+1],l=i[r+2],d=i[r+3],h=s[a],u=s[a+1],f=s[a+2],g=s[a+3];return e[n]=o*g+d*h+c*f-l*u,e[n+1]=c*g+d*u+l*h-o*f,e[n+2]=l*g+d*f+o*u-c*h,e[n+3]=d*g-o*h-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,n,i,r){return this._x=e,this._y=n,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,n=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(r/2),h=o(s/2),u=c(i/2),f=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=u*d*h+l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h-u*f*g;break;case"YXZ":this._x=u*d*h+l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h+u*f*g;break;case"ZXY":this._x=u*d*h-l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h-u*f*g;break;case"ZYX":this._x=u*d*h-l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h+u*f*g;break;case"YZX":this._x=u*d*h+l*f*g,this._y=l*f*h+u*d*g,this._z=l*d*g-u*f*h,this._w=l*d*h-u*f*g;break;case"XZY":this._x=u*d*h-l*f*g,this._y=l*f*h-u*d*g,this._z=l*d*g+u*f*h,this._w=l*d*h+u*f*g;break;default:Fe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,n){const i=n/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const n=e.elements,i=n[0],r=n[4],s=n[8],a=n[1],o=n[5],c=n[9],l=n[2],d=n[6],h=n[10],u=i+o+h;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(d-c)*f,this._y=(s-l)*f,this._z=(a-r)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(d-c)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+l)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(s-l)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(a-r)/f,this._x=(s+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,n){let i=e.dot(n)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*n.z-e.z*n.y,this._y=e.z*n.x-e.x*n.z,this._z=e.x*n.y-e.y*n.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,n){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,n/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,n){const i=e._x,r=e._y,s=e._z,a=e._w,o=n._x,c=n._y,l=n._z,d=n._w;return this._x=i*d+a*o+r*l-s*c,this._y=r*d+a*c+s*o-i*l,this._z=s*d+a*l+i*c-r*o,this._w=a*d-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,n){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let c=1-n;if(o<.9995){const l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,n=Math.sin(n*l)/d,this._x=this._x*c+i*n,this._y=this._y*c+r*n,this._z=this._z*c+s*n,this._w=this._w*c+a*n,this._onChangeCallback()}else this._x=this._x*c+i*n,this._y=this._y*c+r*n,this._z=this._z*c+s*n,this._w=this._w*c+a*n,this.normalize();return this}slerpQuaternions(e,n,i){return this.copy(e).slerp(n,i)}random(){const e=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(n),s*Math.cos(n))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,n=0){return this._x=e[n],this._y=e[n+1],this._z=e[n+2],this._w=e[n+3],this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._w,e}fromBufferAttribute(e,n){return this._x=e.getX(n),this._y=e.getY(n),this._z=e.getZ(n),this._w=e.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Qp=class Qp{constructor(e=0,n=0,i=0){this.x=e,this.y=n,this.z=i}set(e,n,i){return i===void 0&&(i=this.z),this.x=e,this.y=n,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,n){return this.x=e.x*n.x,this.y=e.y*n.y,this.z=e.z*n.z,this}applyEuler(e){return this.applyQuaternion(Og.setFromEuler(e))}applyAxisAngle(e,n){return this.applyQuaternion(Og.setFromAxisAngle(e,n))}applyMatrix3(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[3]*i+s[6]*r,this.y=s[1]*n+s[4]*i+s[7]*r,this.z=s[2]*n+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*n+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*n+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*n+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*n+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const n=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),d=2*(o*n-s*r),h=2*(s*i-a*n);return this.x=n+c*l+a*h-o*d,this.y=i+c*d+o*l-s*h,this.z=r+c*h+s*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const n=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*n+s[4]*i+s[8]*r,this.y=s[1]*n+s[5]*i+s[9]*r,this.z=s[2]*n+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,n){return this.x=je(this.x,e.x,n.x),this.y=je(this.y,e.y,n.y),this.z=je(this.z,e.z,n.z),this}clampScalar(e,n){return this.x=je(this.x,e,n),this.y=je(this.y,e,n),this.z=je(this.z,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,n){const i=e.x,r=e.y,s=e.z,a=n.x,o=n.y,c=n.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){const n=e.lengthSq();if(n===0)return this.set(0,0,0);const i=e.dot(this)/n;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return gd.copy(this).projectOnVector(e),this.sub(gd)}reflect(e){return this.sub(gd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const n=Math.sqrt(this.lengthSq()*e.lengthSq());if(n===0)return Math.PI/2;const i=this.dot(e)/n;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const n=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return n*n+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,n,i){const r=Math.sin(n)*e;return this.x=r*Math.sin(i),this.y=Math.cos(n)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,n,i){return this.x=e*Math.sin(n),this.y=i,this.z=e*Math.cos(n),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(e){const n=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=n,this.y=i,this.z=r,this}setFromMatrixColumn(e,n){return this.fromArray(e.elements,n*4)}setFromMatrix3Column(e,n){return this.fromArray(e.elements,n*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,n=Math.random()*2-1,i=Math.sqrt(1-n*n);return this.x=i*Math.cos(e),this.y=n,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Qp.prototype.isVector3=!0;let O=Qp;const gd=new O,Og=new ur,em=class em{constructor(e,n,i,r,s,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,c,l)}set(e,n,i,r,s,a,o,c,l){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=n,d[4]=s,d[5]=c,d[6]=i,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],this}extractBasis(e,n,i){return e.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const n=e.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],d=i[4],h=i[7],u=i[2],f=i[5],g=i[8],S=r[0],m=r[3],p=r[6],_=r[1],y=r[4],E=r[7],M=r[2],w=r[5],x=r[8];return s[0]=a*S+o*_+c*M,s[3]=a*m+o*y+c*w,s[6]=a*p+o*E+c*x,s[1]=l*S+d*_+h*M,s[4]=l*m+d*y+h*w,s[7]=l*p+d*E+h*x,s[2]=u*S+f*_+g*M,s[5]=u*m+f*y+g*w,s[8]=u*p+f*E+g*x,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[3]*=e,n[6]*=e,n[1]*=e,n[4]*=e,n[7]*=e,n[2]*=e,n[5]*=e,n[8]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return n*a*d-n*o*l-i*s*d+i*o*c+r*s*l-r*a*c}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=d*a-o*l,u=o*c-d*s,f=l*s-a*c,g=n*h+i*u+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const S=1/g;return e[0]=h*S,e[1]=(r*l-d*i)*S,e[2]=(o*i-r*a)*S,e[3]=u*S,e[4]=(d*n-r*c)*S,e[5]=(r*s-o*n)*S,e[6]=f*S,e[7]=(i*c-l*n)*S,e[8]=(a*n-i*s)*S,this}transpose(){let e;const n=this.elements;return e=n[1],n[1]=n[3],n[3]=e,e=n[2],n[2]=n[6],n[6]=e,e=n[5],n[5]=n[7],n[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const n=this.elements;return e[0]=n[0],e[1]=n[3],e[2]=n[6],e[3]=n[1],e[4]=n[4],e[5]=n[7],e[6]=n[2],e[7]=n[5],e[8]=n[8],this}setUvTransform(e,n,i,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+n,0,0,1),this}scale(e,n){return vc("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(_d.makeScale(e,n)),this}rotate(e){return vc("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(_d.makeRotation(-e)),this}translate(e,n){return vc("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(_d.makeTranslation(e,n)),this}makeTranslation(e,n){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,n,0,0,1),this}makeRotation(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,i,n,0,0,0,1),this}makeScale(e,n){return this.set(e,0,0,0,n,0,0,0,1),this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<9;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<9;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};em.prototype.isMatrix3=!0;let Be=em;const _d=new Be,kg=new Be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bg=new Be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function b1(){const t={enabled:!0,workingColorSpace:$c,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===rt&&(r.r=rr(r.r),r.g=rr(r.g),r.b=rr(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===rt&&(r.r=ma(r.r),r.g=ma(r.g),r.b=ma(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Rr?Yc:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[a].fromXYZ).multiply(this.spaces[s].toXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],i=[.3127,.329];return t.define({[$c]:{primaries:e,whitePoint:i,transfer:Yc,toXYZ:kg,fromXYZ:Bg,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:i,transfer:rt,toXYZ:kg,fromXYZ:Bg,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),t}const Ke=b1();function rr(t){return t<.04045?t*.0773993808:Math.pow(t*.9478672986+.0521327014,2.4)}function ma(t){return t<.0031308?t*12.92:1.055*Math.pow(t,.41666)-.055}let Cs;class R1{static getDataURL(e,n="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Cs===void 0&&(Cs=qc("canvas")),Cs.width=e.width,Cs.height=e.height;const r=Cs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Cs}return i.toDataURL(n)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const n=qc("canvas");n.width=e.width,n.height=e.height;const i=n.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=rr(s[a]/255)*255;return i.putImageData(r,0,0),n}else if(e.data){const n=e.data.slice(0);for(let i=0;i<n.length;i++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[i]=Math.floor(rr(n[i]/255)*255):n[i]=rr(n[i]);return{data:n,width:e.width,height:e.height}}else return Fe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let C1=0;class Gp{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:C1++}),this.uuid=bs(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?e.set(n.videoWidth,n.videoHeight,0):typeof VideoFrame<"u"&&n instanceof VideoFrame?e.set(n.displayWidth,n.displayHeight,0):n!==null?e.set(n.width||0,n.height||0,n.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(vd(r[a].image)):s.push(vd(r[a]))}else s=vd(r);i.url=s}return n||(e.images[this.uuid]=i),i}}function vd(t){return typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap?R1.getDataURL(t):t.data?{data:Array.from(t.data),width:t.width,height:t.height,type:t.data.constructor.name}:(Fe("Texture: Unable to serialize Texture."),{})}let P1=0;const xd=new O;class rn extends Zr{constructor(e=rn.DEFAULT_IMAGE,n=rn.DEFAULT_MAPPING,i=er,r=er,s=Ln,a=Lr,o=Ni,c=zn,l=rn.DEFAULT_ANISOTROPY,d=Rr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:P1++}),this.uuid=bs(),this.name="",this.source=new Gp(e),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Be,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(xd).x}get height(){return this.source.getSize(xd).y}get depth(){return this.source.getSize(xd).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const n in e){const i=e[n];if(i===void 0){Fe(`Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Fe(`Texture.setValues(): property '${n}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";if(!n&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),n||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Ux)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ef:e.x=e.x-Math.floor(e.x);break;case er:e.x=e.x<0?0:1;break;case tf:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ef:e.y=e.y-Math.floor(e.y);break;case er:e.y=e.y<0?0:1;break;case tf:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}rn.DEFAULT_IMAGE=null;rn.DEFAULT_MAPPING=Ux;rn.DEFAULT_ANISOTROPY=1;const tm=class tm{constructor(e=0,n=0,i=0,r=1){this.x=e,this.y=n,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,n,i,r){return this.x=e,this.y=n,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,n){switch(e){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,n){return this.x=e.x+n.x,this.y=e.y+n.y,this.z=e.z+n.z,this.w=e.w+n.w,this}addScaledVector(e,n){return this.x+=e.x*n,this.y+=e.y*n,this.z+=e.z*n,this.w+=e.w*n,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,n){return this.x=e.x-n.x,this.y=e.y-n.y,this.z=e.z-n.z,this.w=e.w-n.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const n=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*n+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*n+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*n+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*n+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const n=Math.sqrt(1-e.w*e.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let n,i,r,s;const c=e.elements,l=c[0],d=c[4],h=c[8],u=c[1],f=c[5],g=c[9],S=c[2],m=c[6],p=c[10];if(Math.abs(d-u)<.01&&Math.abs(h-S)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+u)<.1&&Math.abs(h+S)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const y=(l+1)/2,E=(f+1)/2,M=(p+1)/2,w=(d+u)/4,x=(h+S)/4,T=(g+m)/4;return y>E&&y>M?y<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(y),r=w/i,s=x/i):E>M?E<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(E),i=w/r,s=T/r):M<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(M),i=x/s,r=T/s),this.set(i,r,s,n),this}let _=Math.sqrt((m-g)*(m-g)+(h-S)*(h-S)+(u-d)*(u-d));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-S)/_,this.z=(u-d)/_,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(e){const n=e.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,n){return this.x=je(this.x,e.x,n.x),this.y=je(this.y,e.y,n.y),this.z=je(this.z,e.z,n.z),this.w=je(this.w,e.w,n.w),this}clampScalar(e,n){return this.x=je(this.x,e,n),this.y=je(this.y,e,n),this.z=je(this.z,e,n),this.w=je(this.w,e,n),this}clampLength(e,n){const i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,n){return this.x+=(e.x-this.x)*n,this.y+=(e.y-this.y)*n,this.z+=(e.z-this.z)*n,this.w+=(e.w-this.w)*n,this}lerpVectors(e,n,i){return this.x=e.x+(n.x-e.x)*i,this.y=e.y+(n.y-e.y)*i,this.z=e.z+(n.z-e.z)*i,this.w=e.w+(n.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,n=0){return this.x=e[n],this.y=e[n+1],this.z=e[n+2],this.w=e[n+3],this}toArray(e=[],n=0){return e[n]=this.x,e[n+1]=this.y,e[n+2]=this.z,e[n+3]=this.w,e}fromBufferAttribute(e,n){return this.x=e.getX(n),this.y=e.getY(n),this.z=e.getZ(n),this.w=e.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};tm.prototype.isVector4=!0;let Et=tm;class N1 extends Zr{constructor(e=1,n=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ln,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=n,this.depth=i.depth,this.scissor=new Et(0,0,e,n),this.scissorTest=!1,this.viewport=new Et(0,0,e,n),this.textures=[];const r=i.count;for(let s=0;s<r;s++)this.textures[s]=new rn({width:e,height:n,depth:i.depth}),this.textures[s].isRenderTargetTexture=!0,this.textures[s].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const n={minFilter:Ln,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(n.mapping=e.mapping),e.wrapS!==void 0&&(n.wrapS=e.wrapS),e.wrapT!==void 0&&(n.wrapT=e.wrapT),e.wrapR!==void 0&&(n.wrapR=e.wrapR),e.magFilter!==void 0&&(n.magFilter=e.magFilter),e.minFilter!==void 0&&(n.minFilter=e.minFilter),e.format!==void 0&&(n.format=e.format),e.type!==void 0&&(n.type=e.type),e.anisotropy!==void 0&&(n.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(n.colorSpace=e.colorSpace),e.flipY!==void 0&&(n.flipY=e.flipY),e.generateMipmaps!==void 0&&(n.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(n.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(n.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(n)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,n,i=1){if(this.width!==e||this.height!==n||this.depth!==i){this.width=e,this.height=n,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=n,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,n),this.scissor.set(0,0,e,n)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let n=0,i=e.textures.length;n<i;n++){this.textures[n]=e.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const r=Object.assign({},e.textures[n].image);this.textures[n].source=new Gp(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const n=e.depthTexture.clone();n.renderTarget=null,this.depthTexture=n}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ii extends N1{constructor(e=1,n=1,i={}){super(e,n,i),this.isWebGLRenderTarget=!0}}class Kx extends rn{constructor(e=null,n=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=tn,this.minFilter=tn,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class L1 extends rn{constructor(e=null,n=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:n,height:i,depth:r},this.magFilter=tn,this.minFilter=tn,this.wrapR=er,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const su=class su{constructor(e,n,i,r,s,a,o,c,l,d,h,u,f,g,S,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,n,i,r,s,a,o,c,l,d,h,u,f,g,S,m)}set(e,n,i,r,s,a,o,c,l,d,h,u,f,g,S,m){const p=this.elements;return p[0]=e,p[4]=n,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=d,p[10]=h,p[14]=u,p[3]=f,p[7]=g,p[11]=S,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new su().fromArray(this.elements)}copy(e){const n=this.elements,i=e.elements;return n[0]=i[0],n[1]=i[1],n[2]=i[2],n[3]=i[3],n[4]=i[4],n[5]=i[5],n[6]=i[6],n[7]=i[7],n[8]=i[8],n[9]=i[9],n[10]=i[10],n[11]=i[11],n[12]=i[12],n[13]=i[13],n[14]=i[14],n[15]=i[15],this}copyPosition(e){const n=this.elements,i=e.elements;return n[12]=i[12],n[13]=i[13],n[14]=i[14],this}setFromMatrix3(e){const n=e.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(e,n,i){return this.determinantAffine()===0?(e.set(1,0,0),n.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,n,i){return this.set(e.x,n.x,i.x,0,e.y,n.y,i.y,0,e.z,n.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const n=this.elements,i=e.elements,r=1/Ps.setFromMatrixColumn(e,0).length(),s=1/Ps.setFromMatrixColumn(e,1).length(),a=1/Ps.setFromMatrixColumn(e,2).length();return n[0]=i[0]*r,n[1]=i[1]*r,n[2]=i[2]*r,n[3]=0,n[4]=i[4]*s,n[5]=i[5]*s,n[6]=i[6]*s,n[7]=0,n[8]=i[8]*a,n[9]=i[9]*a,n[10]=i[10]*a,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(e){const n=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),d=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const u=a*d,f=a*h,g=o*d,S=o*h;n[0]=c*d,n[4]=-c*h,n[8]=l,n[1]=f+g*l,n[5]=u-S*l,n[9]=-o*c,n[2]=S-u*l,n[6]=g+f*l,n[10]=a*c}else if(e.order==="YXZ"){const u=c*d,f=c*h,g=l*d,S=l*h;n[0]=u+S*o,n[4]=g*o-f,n[8]=a*l,n[1]=a*h,n[5]=a*d,n[9]=-o,n[2]=f*o-g,n[6]=S+u*o,n[10]=a*c}else if(e.order==="ZXY"){const u=c*d,f=c*h,g=l*d,S=l*h;n[0]=u-S*o,n[4]=-a*h,n[8]=g+f*o,n[1]=f+g*o,n[5]=a*d,n[9]=S-u*o,n[2]=-a*l,n[6]=o,n[10]=a*c}else if(e.order==="ZYX"){const u=a*d,f=a*h,g=o*d,S=o*h;n[0]=c*d,n[4]=g*l-f,n[8]=u*l+S,n[1]=c*h,n[5]=S*l+u,n[9]=f*l-g,n[2]=-l,n[6]=o*c,n[10]=a*c}else if(e.order==="YZX"){const u=a*c,f=a*l,g=o*c,S=o*l;n[0]=c*d,n[4]=S-u*h,n[8]=g*h+f,n[1]=h,n[5]=a*d,n[9]=-o*d,n[2]=-l*d,n[6]=f*h+g,n[10]=u-S*h}else if(e.order==="XZY"){const u=a*c,f=a*l,g=o*c,S=o*l;n[0]=c*d,n[4]=-h,n[8]=l*d,n[1]=u*h+S,n[5]=a*d,n[9]=f*h-g,n[2]=g*h-f,n[6]=o*d,n[10]=S*h+u}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(e){return this.compose(D1,e,I1)}lookAt(e,n,i){const r=this.elements;return Fn.subVectors(e,n),Fn.lengthSq()===0&&(Fn.z=1),Fn.normalize(),vr.crossVectors(i,Fn),vr.lengthSq()===0&&(Math.abs(i.z)===1?Fn.x+=1e-4:Fn.z+=1e-4,Fn.normalize(),vr.crossVectors(i,Fn)),vr.normalize(),vl.crossVectors(Fn,vr),r[0]=vr.x,r[4]=vl.x,r[8]=Fn.x,r[1]=vr.y,r[5]=vl.y,r[9]=Fn.y,r[2]=vr.z,r[6]=vl.z,r[10]=Fn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,n){const i=e.elements,r=n.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],d=i[1],h=i[5],u=i[9],f=i[13],g=i[2],S=i[6],m=i[10],p=i[14],_=i[3],y=i[7],E=i[11],M=i[15],w=r[0],x=r[4],T=r[8],U=r[12],C=r[1],F=r[5],G=r[9],B=r[13],N=r[2],V=r[6],q=r[10],P=r[14],L=r[3],I=r[7],z=r[11],Z=r[15];return s[0]=a*w+o*C+c*N+l*L,s[4]=a*x+o*F+c*V+l*I,s[8]=a*T+o*G+c*q+l*z,s[12]=a*U+o*B+c*P+l*Z,s[1]=d*w+h*C+u*N+f*L,s[5]=d*x+h*F+u*V+f*I,s[9]=d*T+h*G+u*q+f*z,s[13]=d*U+h*B+u*P+f*Z,s[2]=g*w+S*C+m*N+p*L,s[6]=g*x+S*F+m*V+p*I,s[10]=g*T+S*G+m*q+p*z,s[14]=g*U+S*B+m*P+p*Z,s[3]=_*w+y*C+E*N+M*L,s[7]=_*x+y*F+E*V+M*I,s[11]=_*T+y*G+E*q+M*z,s[15]=_*U+y*B+E*P+M*Z,this}multiplyScalar(e){const n=this.elements;return n[0]*=e,n[4]*=e,n[8]*=e,n[12]*=e,n[1]*=e,n[5]*=e,n[9]*=e,n[13]*=e,n[2]*=e,n[6]*=e,n[10]*=e,n[14]*=e,n[3]*=e,n[7]*=e,n[11]*=e,n[15]*=e,this}determinant(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],h=e[6],u=e[10],f=e[14],g=e[3],S=e[7],m=e[11],p=e[15],_=c*f-l*u,y=o*f-l*h,E=o*u-c*h,M=a*f-l*d,w=a*u-c*d,x=a*h-o*d;return n*(S*_-m*y+p*E)-i*(g*_-m*M+p*w)+r*(g*y-S*M+p*x)-s*(g*E-S*w+m*x)}determinantAffine(){const e=this.elements,n=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return n*(a*d-o*l)-i*(s*d-o*c)+r*(s*l-a*c)}transpose(){const e=this.elements;let n;return n=e[1],e[1]=e[4],e[4]=n,n=e[2],e[2]=e[8],e[8]=n,n=e[6],e[6]=e[9],e[9]=n,n=e[3],e[3]=e[12],e[12]=n,n=e[7],e[7]=e[13],e[13]=n,n=e[11],e[11]=e[14],e[14]=n,this}setPosition(e,n,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=n,r[14]=i),this}invert(){const e=this.elements,n=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=e[9],u=e[10],f=e[11],g=e[12],S=e[13],m=e[14],p=e[15],_=n*o-i*a,y=n*c-r*a,E=n*l-s*a,M=i*c-r*o,w=i*l-s*o,x=r*l-s*c,T=d*S-h*g,U=d*m-u*g,C=d*p-f*g,F=h*m-u*S,G=h*p-f*S,B=u*p-f*m,N=_*B-y*G+E*F+M*C-w*U+x*T;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/N;return e[0]=(o*B-c*G+l*F)*V,e[1]=(r*G-i*B-s*F)*V,e[2]=(S*x-m*w+p*M)*V,e[3]=(u*w-h*x-f*M)*V,e[4]=(c*C-a*B-l*U)*V,e[5]=(n*B-r*C+s*U)*V,e[6]=(m*E-g*x-p*y)*V,e[7]=(d*x-u*E+f*y)*V,e[8]=(a*G-o*C+l*T)*V,e[9]=(i*C-n*G-s*T)*V,e[10]=(g*w-S*E+p*_)*V,e[11]=(h*E-d*w-f*_)*V,e[12]=(o*U-a*F-c*T)*V,e[13]=(n*F-i*U+r*T)*V,e[14]=(S*y-g*M-m*_)*V,e[15]=(d*M-h*y+u*_)*V,this}scale(e){const n=this.elements,i=e.x,r=e.y,s=e.z;return n[0]*=i,n[4]*=r,n[8]*=s,n[1]*=i,n[5]*=r,n[9]*=s,n[2]*=i,n[6]*=r,n[10]*=s,n[3]*=i,n[7]*=r,n[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,n=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(n,i,r))}makeTranslation(e,n,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,n,0,0,1,i,0,0,0,1),this}makeRotationX(e){const n=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,n,-i,0,0,i,n,0,0,0,0,1),this}makeRotationY(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,0,i,0,0,1,0,0,-i,0,n,0,0,0,0,1),this}makeRotationZ(e){const n=Math.cos(e),i=Math.sin(e);return this.set(n,-i,0,0,i,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,n){const i=Math.cos(n),r=Math.sin(n),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,d=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,d*o+i,d*c-r*a,0,l*c-r*o,d*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,n,i){return this.set(e,0,0,0,0,n,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,n,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,n,r,1,0,0,0,0,1),this}compose(e,n,i){const r=this.elements,s=n._x,a=n._y,o=n._z,c=n._w,l=s+s,d=a+a,h=o+o,u=s*l,f=s*d,g=s*h,S=a*d,m=a*h,p=o*h,_=c*l,y=c*d,E=c*h,M=i.x,w=i.y,x=i.z;return r[0]=(1-(S+p))*M,r[1]=(f+E)*M,r[2]=(g-y)*M,r[3]=0,r[4]=(f-E)*w,r[5]=(1-(u+p))*w,r[6]=(m+_)*w,r[7]=0,r[8]=(g+y)*x,r[9]=(m-_)*x,r[10]=(1-(u+S))*x,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,n,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),n.identity(),this;let a=Ps.set(r[0],r[1],r[2]).length();const o=Ps.set(r[4],r[5],r[6]).length(),c=Ps.set(r[8],r[9],r[10]).length();s<0&&(a=-a),ci.copy(this);const l=1/a,d=1/o,h=1/c;return ci.elements[0]*=l,ci.elements[1]*=l,ci.elements[2]*=l,ci.elements[4]*=d,ci.elements[5]*=d,ci.elements[6]*=d,ci.elements[8]*=h,ci.elements[9]*=h,ci.elements[10]*=h,n.setFromRotationMatrix(ci),i.x=a,i.y=o,i.z=c,this}makePerspective(e,n,i,r,s,a,o=gi,c=!1){const l=this.elements,d=2*s/(n-e),h=2*s/(i-r),u=(n+e)/(n-e),f=(i+r)/(i-r);let g,S;if(c)g=s/(a-s),S=a*s/(a-s);else if(o===gi)g=-(a+s)/(a-s),S=-2*a*s/(a-s);else if(o===Bo)g=-a/(a-s),S=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=S,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,n,i,r,s,a,o=gi,c=!1){const l=this.elements,d=2/(n-e),h=2/(i-r),u=-(n+e)/(n-e),f=-(i+r)/(i-r);let g,S;if(c)g=1/(a-s),S=a/(a-s);else if(o===gi)g=-2/(a-s),S=-(a+s)/(a-s);else if(o===Bo)g=-1/(a-s),S=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=S,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const n=this.elements,i=e.elements;for(let r=0;r<16;r++)if(n[r]!==i[r])return!1;return!0}fromArray(e,n=0){for(let i=0;i<16;i++)this.elements[i]=e[i+n];return this}toArray(e=[],n=0){const i=this.elements;return e[n]=i[0],e[n+1]=i[1],e[n+2]=i[2],e[n+3]=i[3],e[n+4]=i[4],e[n+5]=i[5],e[n+6]=i[6],e[n+7]=i[7],e[n+8]=i[8],e[n+9]=i[9],e[n+10]=i[10],e[n+11]=i[11],e[n+12]=i[12],e[n+13]=i[13],e[n+14]=i[14],e[n+15]=i[15],e}};su.prototype.isMatrix4=!0;let dt=su;const Ps=new O,ci=new dt,D1=new O(0,0,0),I1=new O(1,1,1),vr=new O,vl=new O,Fn=new O,zg=new dt,Hg=new ur;class dr{constructor(e=0,n=0,i=0,r=dr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=n,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,n,i,r=this._order){return this._x=e,this._y=n,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,n=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],d=r[9],h=r[2],u=r[6],f=r[10];switch(n){case"XYZ":this._y=Math.asin(je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-je(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(je(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Fe("Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,n,i){return zg.makeRotationFromQuaternion(e),this.setFromRotationMatrix(zg,n,i)}setFromVector3(e,n=this._order){return this.set(e.x,e.y,e.z,n)}reorder(e){return Hg.setFromEuler(this),this.setFromQuaternion(Hg,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],n=0){return e[n]=this._x,e[n+1]=this._y,e[n+2]=this._z,e[n+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}dr.DEFAULT_ORDER="XYZ";class Vp{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let U1=0;const Gg=new O,Ns=new ur,Bi=new dt,xl=new O,Ha=new O,F1=new O,O1=new ur,Vg=new O(1,0,0),Wg=new O(0,1,0),jg=new O(0,0,1),Xg={type:"added"},k1={type:"removed"},Ls={type:"childadded",child:null},Sd={type:"childremoved",child:null};class Ct extends Zr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:U1++}),this.uuid=bs(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ct.DEFAULT_UP.clone();const e=new O,n=new dr,i=new ur,r=new O(1,1,1);function s(){i.setFromEuler(n,!1)}function a(){n.setFromQuaternion(i,void 0,!1)}n._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new dt},normalMatrix:{value:new Be}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=Ct.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vp,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,n){this.quaternion.setFromAxisAngle(e,n)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,n){return Ns.setFromAxisAngle(e,n),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(e,n){return Ns.setFromAxisAngle(e,n),this.quaternion.premultiply(Ns),this}rotateX(e){return this.rotateOnAxis(Vg,e)}rotateY(e){return this.rotateOnAxis(Wg,e)}rotateZ(e){return this.rotateOnAxis(jg,e)}translateOnAxis(e,n){return Gg.copy(e).applyQuaternion(this.quaternion),this.position.add(Gg.multiplyScalar(n)),this}translateX(e){return this.translateOnAxis(Vg,e)}translateY(e){return this.translateOnAxis(Wg,e)}translateZ(e){return this.translateOnAxis(jg,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Bi.copy(this.matrixWorld).invert())}lookAt(e,n,i){e.isVector3?xl.copy(e):xl.set(e,n,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Ha.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Bi.lookAt(Ha,xl,this.up):Bi.lookAt(xl,Ha,this.up),this.quaternion.setFromRotationMatrix(Bi),r&&(Bi.extractRotation(r.matrixWorld),Ns.setFromRotationMatrix(Bi),this.quaternion.premultiply(Ns.invert()))}add(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return e===this?(Je("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Xg),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null):Je("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const n=this.children.indexOf(e);return n!==-1&&(e.parent=null,this.children.splice(n,1),e.dispatchEvent(k1),Sd.child=e,this.dispatchEvent(Sd),Sd.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Bi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Bi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Bi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Xg),Ls.child=e,this.dispatchEvent(Ls),Ls.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,n){if(this[e]===n)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,n);if(a!==void 0)return a}}getObjectsByProperty(e,n,i=[]){this[e]===n&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,n,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ha,e,F1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ha,O1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return e.set(n[8],n[9],n[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].traverseVisible(e)}traverseAncestors(e){const n=this.parent;n!==null&&(e(n),n.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const n=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=n-s[0]*n-s[4]*i-s[8]*r,s[13]+=i-s[1]*n-s[5]*i-s[9]*r,s[14]+=r-s[2]*n-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const n=this.children;for(let i=0,r=n.length;i<r;i++)n[i].updateMatrixWorld(e)}updateWorldMatrix(e,n,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),n===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const n=e===void 0||typeof e=="string",i={};n&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(n){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),h=a(e.shapes),u=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,n=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),n===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ct.DEFAULT_UP=new O(0,1,0);Ct.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ct.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Mn extends Ct{constructor(){super(),this.isGroup=!0,this.type="Group"}}const B1={type:"move"};class yd{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Mn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Mn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Mn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const n=this._hand;if(n)for(const i of e.hand.values())this._getHandJoint(n,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,n,i){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&n.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const S of e.hand.values()){const m=n.getJointPose(S,i),p=this._getHandJoint(l,S);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&u>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=n.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=n.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(B1)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,n){if(e.joints[n.jointName]===void 0){const i=new Mn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[n.jointName]=i,e.add(i)}return e.joints[n.jointName]}}const Zx={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xr={h:0,s:0,l:0},Sl={h:0,s:0,l:0};function Md(t,e,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?t+(e-t)*6*n:n<1/2?e:n<2/3?t+(e-t)*6*(2/3-n):t}class Oe{constructor(e,n,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,n,i)}set(e,n,i){if(n===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,n,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,n=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ke.colorSpaceToWorking(this,n),this}setRGB(e,n,i,r=Ke.workingColorSpace){return this.r=e,this.g=n,this.b=i,Ke.colorSpaceToWorking(this,r),this}setHSL(e,n,i,r=Ke.workingColorSpace){if(e=w1(e,1),n=je(n,0,1),i=je(i,0,1),n===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+n):i+n-i*n,a=2*i-s;this.r=Md(a,s,e+1/3),this.g=Md(a,s,e),this.b=Md(a,s,e-1/3)}return Ke.colorSpaceToWorking(this,r),this}setStyle(e,n=Yt){function i(s){s!==void 0&&parseFloat(s)<1&&Fe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,n);if(s=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseFloat(s[1]))/100,Math.min(100,parseFloat(s[2]))/100,Math.min(100,parseFloat(s[3]))/100,n);break;case"hsl":case"hsla":if(s=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,n);break;default:Fe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,n);if(a===6)return this.setHex(parseInt(s,16),n);Fe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,n);return this}setColorName(e,n=Yt){const i=Zx[e.toLowerCase()];return i!==void 0?this.setHex(i,n):Fe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=rr(e.r),this.g=rr(e.g),this.b=rr(e.b),this}copyLinearToSRGB(e){return this.r=ma(e.r),this.g=ma(e.g),this.b=ma(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return Ke.workingToColorSpace(dn.copy(this),e),Math.round(je(dn.r*255,0,255))*65536+Math.round(je(dn.g*255,0,255))*256+Math.round(je(dn.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,n=Ke.workingColorSpace){Ke.workingToColorSpace(dn.copy(this),n);const i=dn.r,r=dn.g,s=dn.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let c,l;const d=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=d<=.5?h/(a+o):h/(2-a-o),a){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,n=Ke.workingColorSpace){return Ke.workingToColorSpace(dn.copy(this),n),e.r=dn.r,e.g=dn.g,e.b=dn.b,e}getStyle(e=Yt){Ke.workingToColorSpace(dn.copy(this),e);const n=dn.r,i=dn.g,r=dn.b;return e!==Yt?`color(${e} ${n.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,n,i){return this.getHSL(xr),this.setHSL(xr.h+e,xr.s+n,xr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,n){return this.r=e.r+n.r,this.g=e.g+n.g,this.b=e.b+n.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,n){return this.r+=(e.r-this.r)*n,this.g+=(e.g-this.g)*n,this.b+=(e.b-this.b)*n,this}lerpColors(e,n,i){return this.r=e.r+(n.r-e.r)*i,this.g=e.g+(n.g-e.g)*i,this.b=e.b+(n.b-e.b)*i,this}lerpHSL(e,n){this.getHSL(xr),e.getHSL(Sl);const i=md(xr.h,Sl.h,n),r=md(xr.s,Sl.s,n),s=md(xr.l,Sl.l,n);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const n=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*n+s[3]*i+s[6]*r,this.g=s[1]*n+s[4]*i+s[7]*r,this.b=s[2]*n+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,n=0){return this.r=e[n],this.g=e[n+1],this.b=e[n+2],this}toArray(e=[],n=0){return e[n]=this.r,e[n+1]=this.g,e[n+2]=this.b,e}fromBufferAttribute(e,n){return this.r=e.getX(n),this.g=e.getY(n),this.b=e.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const dn=new Oe;Oe.NAMES=Zx;class Wp extends Ct{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new dr,this.environmentIntensity=1,this.environmentRotation=new dr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,n){return super.copy(e,n),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const n=super.toJSON(e);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),n.object.backgroundBlurriness=this.backgroundBlurriness,n.object.backgroundIntensity=this.backgroundIntensity,n.object.backgroundRotation=this.backgroundRotation.toArray(),n.object.environmentIntensity=this.environmentIntensity,n.object.environmentRotation=this.environmentRotation.toArray(),n}}const ui=new O,zi=new O,Ed=new O,Hi=new O,Ds=new O,Is=new O,$g=new O,wd=new O,Td=new O,Ad=new O,bd=new Et,Rd=new Et,Cd=new Et;class Hn{constructor(e=new O,n=new O,i=new O){this.a=e,this.b=n,this.c=i}static getNormal(e,n,i,r){r.subVectors(i,n),ui.subVectors(e,n),r.cross(ui);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,n,i,r,s){ui.subVectors(r,n),zi.subVectors(i,n),Ed.subVectors(e,n);const a=ui.dot(ui),o=ui.dot(zi),c=ui.dot(Ed),l=zi.dot(zi),d=zi.dot(Ed),h=a*l-o*o;if(h===0)return s.set(0,0,0),null;const u=1/h,f=(l*c-o*d)*u,g=(a*d-o*c)*u;return s.set(1-f-g,g,f)}static containsPoint(e,n,i,r){return this.getBarycoord(e,n,i,r,Hi)===null?!1:Hi.x>=0&&Hi.y>=0&&Hi.x+Hi.y<=1}static getInterpolation(e,n,i,r,s,a,o,c){return this.getBarycoord(e,n,i,r,Hi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Hi.x),c.addScaledVector(a,Hi.y),c.addScaledVector(o,Hi.z),c)}static getInterpolatedAttribute(e,n,i,r,s,a){return bd.setScalar(0),Rd.setScalar(0),Cd.setScalar(0),bd.fromBufferAttribute(e,n),Rd.fromBufferAttribute(e,i),Cd.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(bd,s.x),a.addScaledVector(Rd,s.y),a.addScaledVector(Cd,s.z),a}static isFrontFacing(e,n,i,r){return ui.subVectors(i,n),zi.subVectors(e,n),ui.cross(zi).dot(r)<0}set(e,n,i){return this.a.copy(e),this.b.copy(n),this.c.copy(i),this}setFromPointsAndIndices(e,n,i,r){return this.a.copy(e[n]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,n,i,r){return this.a.fromBufferAttribute(e,n),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ui.subVectors(this.c,this.b),zi.subVectors(this.a,this.b),ui.cross(zi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Hn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,n){return Hn.getBarycoord(e,this.a,this.b,this.c,n)}getInterpolation(e,n,i,r,s){return Hn.getInterpolation(e,this.a,this.b,this.c,n,i,r,s)}containsPoint(e){return Hn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Hn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,n){const i=this.a,r=this.b,s=this.c;let a,o;Ds.subVectors(r,i),Is.subVectors(s,i),wd.subVectors(e,i);const c=Ds.dot(wd),l=Is.dot(wd);if(c<=0&&l<=0)return n.copy(i);Td.subVectors(e,r);const d=Ds.dot(Td),h=Is.dot(Td);if(d>=0&&h<=d)return n.copy(r);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0&&c-d>0)return a=c/(c-d),n.copy(i).addScaledVector(Ds,a);Ad.subVectors(e,s);const f=Ds.dot(Ad),g=Is.dot(Ad);if(g>=0&&f<=g)return n.copy(s);const S=f*l-c*g;if(S<=0&&l>=0&&g<=0)return o=l/(l-g),n.copy(i).addScaledVector(Is,o);const m=d*g-f*h;if(m<=0&&h-d>=0&&f-g>=0)return $g.subVectors(s,r),o=(h-d)/(h-d+(f-g)),n.copy(r).addScaledVector($g,o);const p=1/(m+S+u);return a=S*p,o=u*p,n.copy(i).addScaledVector(Ds,a).addScaledVector(Is,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class $o{constructor(e=new O(1/0,1/0,1/0),n=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=n}set(e,n){return this.min.copy(e),this.max.copy(n),this}setFromArray(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n+=3)this.expandByPoint(di.fromArray(e,n));return this}setFromBufferAttribute(e){this.makeEmpty();for(let n=0,i=e.count;n<i;n++)this.expandByPoint(di.fromBufferAttribute(e,n));return this}setFromPoints(e){this.makeEmpty();for(let n=0,i=e.length;n<i;n++)this.expandByPoint(e[n]);return this}setFromCenterAndSize(e,n){const i=di.copy(n).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,n=!1){return this.makeEmpty(),this.expandByObject(e,n)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,n=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(n===!0&&s!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,di):di.fromBufferAttribute(s,a),di.applyMatrix4(e.matrixWorld),this.expandByPoint(di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),yl.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),yl.copy(i.boundingBox)),yl.applyMatrix4(e.matrixWorld),this.union(yl)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],n);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,n){return n.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,di),di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let n,i;return e.normal.x>0?(n=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(n=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(n+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(n+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(n+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(n+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),n<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ga),Ml.subVectors(this.max,Ga),Us.subVectors(e.a,Ga),Fs.subVectors(e.b,Ga),Os.subVectors(e.c,Ga),Sr.subVectors(Fs,Us),yr.subVectors(Os,Fs),ts.subVectors(Us,Os);let n=[0,-Sr.z,Sr.y,0,-yr.z,yr.y,0,-ts.z,ts.y,Sr.z,0,-Sr.x,yr.z,0,-yr.x,ts.z,0,-ts.x,-Sr.y,Sr.x,0,-yr.y,yr.x,0,-ts.y,ts.x,0];return!Pd(n,Us,Fs,Os,Ml)||(n=[1,0,0,0,1,0,0,0,1],!Pd(n,Us,Fs,Os,Ml))?!1:(El.crossVectors(Sr,yr),n=[El.x,El.y,El.z],Pd(n,Us,Fs,Os,Ml))}clampPoint(e,n){return n.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Gi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Gi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Gi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Gi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Gi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Gi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Gi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Gi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Gi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Gi=[new O,new O,new O,new O,new O,new O,new O,new O],di=new O,yl=new $o,Us=new O,Fs=new O,Os=new O,Sr=new O,yr=new O,ts=new O,Ga=new O,Ml=new O,El=new O,ns=new O;function Pd(t,e,n,i,r){for(let s=0,a=t.length-3;s<=a;s+=3){ns.fromArray(t,s);const o=r.x*Math.abs(ns.x)+r.y*Math.abs(ns.y)+r.z*Math.abs(ns.z),c=e.dot(ns),l=n.dot(ns),d=i.dot(ns);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const Lt=new O,wl=new Ne;let z1=0;class jn extends Zr{constructor(e,n,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:z1++}),this.name="",this.array=e,this.itemSize=n,this.count=e!==void 0?e.length/n:0,this.normalized=i,this.usage=Xx,this.updateRanges=[],this.gpuType=Pi,this.version=0,this._normalizationScale=e!==void 0?Eu(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,n,i){e*=this.itemSize,i*=n.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=n.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let n=0,i=this.count;n<i;n++)wl.fromBufferAttribute(this,n),wl.applyMatrix3(e),this.setXY(n,wl.x,wl.y);else if(this.itemSize===3)for(let n=0,i=this.count;n<i;n++)Lt.fromBufferAttribute(this,n),Lt.applyMatrix3(e),this.setXYZ(n,Lt.x,Lt.y,Lt.z);return this}applyMatrix4(e){for(let n=0,i=this.count;n<i;n++)Lt.fromBufferAttribute(this,n),Lt.applyMatrix4(e),this.setXYZ(n,Lt.x,Lt.y,Lt.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)Lt.fromBufferAttribute(this,n),Lt.applyNormalMatrix(e),this.setXYZ(n,Lt.x,Lt.y,Lt.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)Lt.fromBufferAttribute(this,n),Lt.transformDirection(e),this.setXYZ(n,Lt.x,Lt.y,Lt.z);return this}set(e,n=0){return this.array.set(e,n),this}getComponent(e,n){let i=this.array[e*this.itemSize+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+n]=i,this}getX(e){let n=this.array[e*this.itemSize];return this.normalized&&(n=this._denormalize(n)),n}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize]=n,this}getY(e){let n=this.array[e*this.itemSize+1];return this.normalized&&(n=this._denormalize(n)),n}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+1]=n,this}getZ(e){let n=this.array[e*this.itemSize+2];return this.normalized&&(n=this._denormalize(n)),n}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+2]=n,this}getW(e){let n=this.array[e*this.itemSize+3];return this.normalized&&(n=this._denormalize(n)),n}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+3]=n,this}setXY(e,n,i){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.array[e+0]=n,this.array[e+1]=i,this}setXYZ(e,n,i,r){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e*=this.itemSize,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.array[e+0]=n,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Yx(e,this.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):qx(e,this.array)}}class Jx extends jn{constructor(e,n,i){super(new Uint16Array(e),n,i)}}class Qx extends jn{constructor(e,n,i){super(new Uint32Array(e),n,i)}}class at extends jn{constructor(e,n,i){super(new Float32Array(e),n,i)}}const H1=new $o,Va=new O,Nd=new O;class Yo{constructor(e=new O,n=-1){this.isSphere=!0,this.center=e,this.radius=n}set(e,n){return this.center.copy(e),this.radius=n,this}setFromPoints(e,n){const i=this.center;n!==void 0?i.copy(n):H1.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const n=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=n*n}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,n){const i=this.center.distanceToSquared(e);return n.copy(e),i>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Va.subVectors(e,this.center);const n=Va.lengthSq();if(n>this.radius*this.radius){const i=Math.sqrt(n),r=(i-this.radius)*.5;this.center.addScaledVector(Va,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Nd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Va.copy(e.center).add(Nd)),this.expandByPoint(Va.copy(e.center).sub(Nd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let G1=0;const Qn=new dt,Ld=new Ct,ks=new O,On=new $o,Wa=new $o,Xt=new O;class xt extends Zr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:G1++}),this.uuid=bs(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(S1(e)?Qx:Jx)(e,1):this.index=e,this}setIndirect(e,n=0){return this.indirect=e,this.indirectOffset=n,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,n){return this.attributes[e]=n,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,n,i=0){this.groups.push({start:e,count:n,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,n){this.drawRange.start=e,this.drawRange.count=n}applyMatrix4(e){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(e),n.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Be().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Qn.makeRotationFromQuaternion(e),this.applyMatrix4(Qn),this}rotateX(e){return Qn.makeRotationX(e),this.applyMatrix4(Qn),this}rotateY(e){return Qn.makeRotationY(e),this.applyMatrix4(Qn),this}rotateZ(e){return Qn.makeRotationZ(e),this.applyMatrix4(Qn),this}translate(e,n,i){return Qn.makeTranslation(e,n,i),this.applyMatrix4(Qn),this}scale(e,n,i){return Qn.makeScale(e,n,i),this.applyMatrix4(Qn),this}lookAt(e){return Ld.lookAt(e),Ld.updateMatrix(),this.applyMatrix4(Ld.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(e){const n=this.getAttribute("position");if(n===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new at(i,3))}else{const i=Math.min(e.length,n.count);for(let r=0;r<i;r++){const s=e[r];n.setXYZ(r,s.x,s.y,s.z||0)}e.length>n.count&&Fe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $o);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),n)for(let i=0,r=n.length;i<r;i++){const s=n[i];On.setFromBufferAttribute(s),this.morphTargetsRelative?(Xt.addVectors(this.boundingBox.min,On.min),this.boundingBox.expandByPoint(Xt),Xt.addVectors(this.boundingBox.max,On.max),this.boundingBox.expandByPoint(Xt)):(this.boundingBox.expandByPoint(On.min),this.boundingBox.expandByPoint(On.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Je('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Yo);const e=this.attributes.position,n=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Je("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){const i=this.boundingSphere.center;if(On.setFromBufferAttribute(e),n)for(let s=0,a=n.length;s<a;s++){const o=n[s];Wa.setFromBufferAttribute(o),this.morphTargetsRelative?(Xt.addVectors(On.min,Wa.min),On.expandByPoint(Xt),Xt.addVectors(On.max,Wa.max),On.expandByPoint(Xt)):(On.expandByPoint(Wa.min),On.expandByPoint(Wa.max))}On.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Xt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Xt));if(n)for(let s=0,a=n.length;s<a;s++){const o=n[s],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)Xt.fromBufferAttribute(o,l),c&&(ks.fromBufferAttribute(e,l),Xt.add(ks)),r=Math.max(r,i.distanceToSquared(Xt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&Je('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,n=this.attributes;if(e===null||n.position===void 0||n.normal===void 0||n.uv===void 0){Je("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=n.position,r=n.normal,s=n.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new jn(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(i.count);for(let U=0;U<i.count;U++)o[U]=new O,c[U]=new O;const d=new O,h=new O,u=new O,f=new Ne,g=new Ne,S=new Ne,m=new O,p=new O;function _(U,C,F){l[U]=l[C]=l[F]=1,d.fromBufferAttribute(i,U),h.fromBufferAttribute(i,C),u.fromBufferAttribute(i,F),f.fromBufferAttribute(s,U),g.fromBufferAttribute(s,C),S.fromBufferAttribute(s,F),h.sub(d),u.sub(d),g.sub(f),S.sub(f);const G=1/(g.x*S.y-S.x*g.y);isFinite(G)&&(m.copy(h).multiplyScalar(S.y).addScaledVector(u,-g.y).multiplyScalar(G),p.copy(u).multiplyScalar(g.x).addScaledVector(h,-S.x).multiplyScalar(G),o[U].add(m),o[C].add(m),o[F].add(m),c[U].add(p),c[C].add(p),c[F].add(p))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let U=0,C=y.length;U<C;++U){const F=y[U],G=F.start,B=F.count;for(let N=G,V=G+B;N<V;N+=3)_(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const E=new O,M=new O,w=new O,x=new O;function T(U){w.fromBufferAttribute(r,U),x.copy(w);const C=o[U];E.copy(C),E.sub(w.multiplyScalar(w.dot(C))).normalize(),M.crossVectors(x,C);const G=M.dot(c[U])<0?-1:1;a.setXYZW(U,E.x,E.y,E.z,G)}for(let U=0,C=i.count;U<C;++U)l[U]&&T(U);this._transformed=!0}computeVertexNormals(){const e=this.index,n=this.getAttribute("position");if(n!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==n.count)i=new jn(new Float32Array(n.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const r=new O,s=new O,a=new O,o=new O,c=new O,l=new O,d=new O,h=new O;if(e)for(let u=0,f=e.count;u<f;u+=3){const g=e.getX(u+0),S=e.getX(u+1),m=e.getX(u+2);r.fromBufferAttribute(n,g),s.fromBufferAttribute(n,S),a.fromBufferAttribute(n,m),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,S),l.fromBufferAttribute(i,m),o.add(d),c.add(d),l.add(d),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(S,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=n.count;u<f;u+=3)r.fromBufferAttribute(n,u+0),s.fromBufferAttribute(n,u+1),a.fromBufferAttribute(n,u+2),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let n=0,i=e.count;n<i;n++)Xt.fromBufferAttribute(e,n),Xt.normalize(),e.setXYZ(n,Xt.x,Xt.y,Xt.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,h=o.normalized,u=new l.constructor(c.length*d);let f=0,g=0;for(let S=0,m=c.length;S<m;S++){o.isInterleavedBufferAttribute?f=c[S]*o.data.stride+o.offset:f=c[S]*d;for(let p=0;p<d;p++)u[g++]=l[f++]}return new jn(u,d,h)}if(this.index===null)return Fe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new xt,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,i);n.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let d=0,h=l.length;d<h;d++){const u=l[d],f=e(u,i);c.push(f)}n.morphAttributes[o]=c}n.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];n.addGroup(l.start,l.count,l.materialIndex)}return n}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const n=this.index;n!==null&&(e.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const f=l[h];d.push(f.toJSON(e.data))}d.length>0&&(r[c]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const d=r[l];this.setAttribute(l,d.clone(n))}const s=e.morphAttributes;for(const l in s){const d=[],h=s[l];for(let u=0,f=h.length;u<f;u++)d.push(h[u].clone(n));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,d=a.length;l<d;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}class V1{constructor(e,n){this.isInterleavedBuffer=!0,this.array=e,this.stride=n,this.count=e!==void 0?e.length/n:0,this.usage=Xx,this.updateRanges=[],this.version=0,this.uuid=bs()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,n){this.updateRanges.push({start:e,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,n,i){e*=this.stride,i*=n.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=n.array[i+r];return this}set(e,n=0){return this.array.set(e,n),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=Yg(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=this.array.slice(0).buffer);const i=new this.array.constructor(e.arrayBuffers[n]),r=new this.constructor(i,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});const n=Yg(this.array);e.arrayBuffers[n]===void 0&&(e.arrayBuffers[n]=Array.from(new Uint32Array(this.array.slice(0).buffer)));const i={uuid:this.uuid,buffer:n,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}}function Yg(t){return t.buffer._uuid===void 0&&(t.buffer._uuid=bs()),t.byteOffset===0&&t.byteLength===t.buffer.byteLength?t.buffer._uuid:t.buffer._uuid+":"+t.byteOffset+":"+t.byteLength}const gn=new O;class Zc{constructor(e,n,i,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=n,this.offset=i,this.normalized=r,this._normalizationScale=e!==void 0?Eu(e.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let n=0,i=this.data.count;n<i;n++)gn.fromBufferAttribute(this,n),gn.applyMatrix4(e),this.setXYZ(n,gn.x,gn.y,gn.z);return this}applyNormalMatrix(e){for(let n=0,i=this.count;n<i;n++)gn.fromBufferAttribute(this,n),gn.applyNormalMatrix(e),this.setXYZ(n,gn.x,gn.y,gn.z);return this}transformDirection(e){for(let n=0,i=this.count;n<i;n++)gn.fromBufferAttribute(this,n),gn.transformDirection(e),this.setXYZ(n,gn.x,gn.y,gn.z);return this}getComponent(e,n){let i=this.array[e*this.data.stride+this.offset+n];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,n,i){return this.normalized&&(i=this._normalize(i)),this.data.array[e*this.data.stride+this.offset+n]=i,this}setX(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset]=n,this}setY(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+1]=n,this}setZ(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+2]=n,this}setW(e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+3]=n,this}getX(e){let n=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(n=this._denormalize(n)),n}getY(e){let n=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(n=this._denormalize(n)),n}getZ(e){let n=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(n=this._denormalize(n)),n}getW(e){let n=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(n=this._denormalize(n)),n}setXY(e,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i)),this.data.array[e+0]=n,this.data.array[e+1]=i,this}setXYZ(e,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this}setXYZW(e,n,i,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(n=this._normalize(n),i=this._normalize(i),r=this._normalize(r),s=this._normalize(s)),this.data.array[e+0]=n,this.data.array[e+1]=i,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){Kc("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return new jn(new this.array.constructor(n),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Zc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){Kc("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const n=[];for(let i=0;i<this.count;i++){const r=i*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)n.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:n,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){const n=this._normalizationScale;return n!==void 0?Math.max(e/n,-1):Yx(e,this.data.array)}_normalize(e){const n=this._normalizationScale;return n!==void 0?Math.round(e*n):qx(e,this.data.array)}}const Dd=new O,W1=new O,j1=new Be;class Yi{constructor(e=new O(1,0,0),n=0){this.isPlane=!0,this.normal=e,this.constant=n}set(e,n){return this.normal.copy(e),this.constant=n,this}setComponents(e,n,i,r){return this.normal.set(e,n,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,n){return this.normal.copy(e),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(e,n,i){const r=Dd.subVectors(i,n).cross(W1.subVectors(e,n)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,n){return n.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,n,i=!0){const r=e.delta(Dd),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?n.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:n.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const n=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return n<0&&i>0||i<0&&n>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,n){const i=n||j1.getNormalMatrix(e),r=this.coplanarPoint(Dd).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let X1=0;class yi extends Zr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=bs(),this.name="",this.type="Material",this.blending=po,this.side=Ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=bx,this.blendDst=Rx,this.blendEquation=Xs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Oe(0,0,0),this.blendAlpha=0,this.depthFunc=Fo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=p1,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=pd,this.stencilZFail=pd,this.stencilZPass=pd,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const n in e){const i=e[n];if(i===void 0){Fe(`Material: parameter '${n}' has value of undefined.`);continue}const r=this[n];if(r===void 0){Fe(`Material: '${n}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[n]=i}}toJSON(e){const n=e===void 0||typeof e=="string";n&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(n){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,n){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Oe().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Yi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=n[e.map]||null),e.matcap!==void 0&&(this.matcap=n[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=n[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=n[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=n[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ne().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=n[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=n[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=n[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=n[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=n[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=n[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=n[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=n[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=n[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=n[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=n[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=n[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=n[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=n[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ne().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=n[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=n[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=n[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=n[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=n[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=n[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=n[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=n[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const n=e.clippingPlanes;let i=null;if(n!==null){const r=n.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=n[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class zo extends yi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Bs;const ja=new O,zs=new O,Hs=new O,Gs=new Ne,Xa=new Ne,eS=new dt,Tl=new O,$a=new O,Al=new O,qg=new Ne,Id=new Ne,Kg=new Ne;class Jc extends Ct{constructor(e=new zo){if(super(),this.isSprite=!0,this.type="Sprite",Bs===void 0){Bs=new xt;const n=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new V1(n,5);Bs.setIndex([0,1,2,0,2,3]),Bs.setAttribute("position",new Zc(i,3,0,!1)),Bs.setAttribute("uv",new Zc(i,2,3,!1))}this.geometry=Bs,this.material=e,this.center=new Ne(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,n){e.camera===null&&Je('Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),zs.setFromMatrixScale(this.matrixWorld),eS.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Hs.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&zs.multiplyScalar(-Hs.z);const i=this.material.rotation;let r,s;i!==0&&(s=Math.cos(i),r=Math.sin(i));const a=this.center;bl(Tl.set(-.5,-.5,0),Hs,a,zs,r,s),bl($a.set(.5,-.5,0),Hs,a,zs,r,s),bl(Al.set(.5,.5,0),Hs,a,zs,r,s),qg.set(0,0),Id.set(1,0),Kg.set(1,1);let o=e.ray.intersectTriangle(Tl,$a,Al,!1,ja);if(o===null&&(bl($a.set(-.5,.5,0),Hs,a,zs,r,s),Id.set(0,1),o=e.ray.intersectTriangle(Tl,Al,$a,!1,ja),o===null))return;const c=e.ray.origin.distanceTo(ja);c<e.near||c>e.far||n.push({distance:c,point:ja.clone(),uv:Hn.getInterpolation(ja,Tl,$a,Al,qg,Id,Kg,new Ne),face:null,object:this})}copy(e,n){return super.copy(e,n),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}toJSON(e){const n=super.toJSON(e);return n.object.center=this.center.toArray(),n}}function bl(t,e,n,i,r,s){Gs.subVectors(t,n).addScalar(.5).multiply(i),r!==void 0?(Xa.x=s*Gs.x-r*Gs.y,Xa.y=r*Gs.x+s*Gs.y):Xa.copy(Gs),t.copy(e),t.x+=Xa.x,t.y+=Xa.y,t.applyMatrix4(eS)}const Vi=new O,Ud=new O,Rl=new O,Cl=new O;class qo{constructor(e=new O,n=new O(0,0,-1)){this.origin=e,this.direction=n}set(e,n){return this.origin.copy(e),this.direction.copy(n),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,n){return n.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vi)),this}closestPointToPoint(e,n){n.subVectors(e,this.origin);const i=n.dot(this.direction);return i<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const n=Vi.subVectors(e,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(e):(Vi.copy(this.origin).addScaledVector(this.direction,n),Vi.distanceToSquared(e))}distanceSqToSegment(e,n,i,r){Ud.copy(e).add(n).multiplyScalar(.5),Rl.copy(n).sub(e).normalize(),Cl.copy(this.origin).sub(Ud);const s=e.distanceTo(n)*.5,a=-this.direction.dot(Rl),o=Cl.dot(this.direction),c=-Cl.dot(Rl),l=Cl.lengthSq(),d=Math.abs(1-a*a);let h,u,f,g;if(d>0)if(h=a*c-o,u=a*o-c,g=s*d,h>=0)if(u>=-g)if(u<=g){const S=1/d;h*=S,u*=S,f=h*(h+a*u+2*o)+u*(a*h+u+2*c)+l}else u=s,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;else u=-s,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;else u<=-g?(h=Math.max(0,-(-a*s+o)),u=h>0?-s:Math.min(Math.max(-s,-c),s),f=-h*h+u*(u+2*c)+l):u<=g?(h=0,u=Math.min(Math.max(-s,-c),s),f=u*(u+2*c)+l):(h=Math.max(0,-(a*s+o)),u=h>0?s:Math.min(Math.max(-s,-c),s),f=-h*h+u*(u+2*c)+l);else u=a>0?-s:s,h=Math.max(0,-(a*u+o)),f=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ud).addScaledVector(Rl,u),f}intersectSphere(e,n){if(e.radius<0)return null;Vi.subVectors(e.center,this.origin);const i=Vi.dot(this.direction),r=Vi.dot(Vi)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,n):this.at(o,n)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const n=e.normal.dot(this.direction);if(n===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/n;return i>=0?i:null}intersectPlane(e,n){const i=this.distanceToPlane(e);return i===null?null:this.at(i,n)}intersectsPlane(e){const n=e.distanceToPoint(this.origin);return n===0||e.normal.dot(this.direction)*n<0}intersectBox(e,n){let i,r,s,a,o,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,r=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,r=(e.min.x-u.x)*l),d>=0?(s=(e.min.y-u.y)*d,a=(e.max.y-u.y)*d):(s=(e.max.y-u.y)*d,a=(e.min.y-u.y)*d),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,n)}intersectsBox(e){return this.intersectBox(e,Vi)!==null}intersectTriangle(e,n,i,r,s){const a=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,h=e.x-a.x,u=e.y-a.y,f=e.z-a.z,g=n.x-a.x,S=n.y-a.y,m=n.z-a.z,p=i.x-a.x,_=i.y-a.y,y=i.z-a.z,E=Math.abs(c),M=Math.abs(l),w=Math.abs(d);let x,T,U,C,F,G,B,N,V,q,P,L;if(E>=M&&E>=w?(U=c,G=h,V=g,L=p,c>=0?(x=l,T=d,C=u,F=f,B=S,N=m,q=_,P=y):(x=d,T=l,C=f,F=u,B=m,N=S,q=y,P=_)):M>=w?(U=l,G=u,V=S,L=_,l>=0?(x=d,T=c,C=f,F=h,B=m,N=g,q=y,P=p):(x=c,T=d,C=h,F=f,B=g,N=m,q=p,P=y)):(U=d,G=f,V=m,L=y,d>=0?(x=c,T=l,C=h,F=u,B=g,N=S,q=p,P=_):(x=l,T=c,C=u,F=h,B=S,N=g,q=_,P=p)),U===0)return null;const I=x/U,z=T/U,Z=1/U,ie=C-I*G,Ee=F-z*G,K=B-I*V,le=N-z*V,ge=q-I*L,Ce=P-z*L,Se=ge*le-Ce*K,He=ie*Ce-Ee*ge,Pt=K*Ee-le*ie;if(r){if(Se<0||He<0||Pt<0)return null}else if((Se<0||He<0||Pt<0)&&(Se>0||He>0||Pt>0))return null;const Ue=Se+He+Pt;if(Ue===0)return null;const nt=Z*(Se*G+He*V+Pt*L);return(Ue>0?nt<0:nt>0)?null:this.at(nt/Ue,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jp extends yi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Oe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.combine=Ip,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Zg=new dt,is=new qo,Pl=new Yo,Jg=new O,Nl=new O,Ll=new O,Dl=new O,Fd=new O,Il=new O,Qg=new O,Ul=new O;class zt extends Ct{constructor(e=new xt,n=new jp){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,n){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;n.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Il.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const d=o[c],h=s[c];d!==0&&(Fd.fromBufferAttribute(h,e),a?Il.addScaledVector(Fd,d):Il.addScaledVector(Fd.sub(n),d))}n.add(Il)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Pl.copy(i.boundingSphere),Pl.applyMatrix4(s),is.copy(e.ray).recast(e.near),!(Pl.containsPoint(is.origin)===!1&&(is.intersectSphere(Pl,Jg)===null||is.origin.distanceToSquared(Jg)>(e.far-e.near)**2))&&(Zg.copy(s).invert(),is.copy(e.ray).applyMatrix4(Zg),!(i.boundingBox!==null&&is.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,n,is)))}_computeIntersections(e,n,i){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,u=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,S=u.length;g<S;g++){const m=u[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let E=_,M=y;E<M;E+=3){const w=o.getX(E),x=o.getX(E+1),T=o.getX(E+2);r=Fl(this,p,e,i,l,d,h,w,x,T),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const g=Math.max(0,f.start),S=Math.min(o.count,f.start+f.count);for(let m=g,p=S;m<p;m+=3){const _=o.getX(m),y=o.getX(m+1),E=o.getX(m+2);r=Fl(this,a,e,i,l,d,h,_,y,E),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,S=u.length;g<S;g++){const m=u[g],p=a[m.materialIndex],_=Math.max(m.start,f.start),y=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let E=_,M=y;E<M;E+=3){const w=E,x=E+1,T=E+2;r=Fl(this,p,e,i,l,d,h,w,x,T),r&&(r.faceIndex=Math.floor(E/3),r.face.materialIndex=m.materialIndex,n.push(r))}}else{const g=Math.max(0,f.start),S=Math.min(c.count,f.start+f.count);for(let m=g,p=S;m<p;m+=3){const _=m,y=m+1,E=m+2;r=Fl(this,a,e,i,l,d,h,_,y,E),r&&(r.faceIndex=Math.floor(m/3),n.push(r))}}}}function $1(t,e,n,i,r,s,a,o){let c;if(e.side===wn?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===Ms,o),c===null)return null;Ul.copy(o),Ul.applyMatrix4(t.matrixWorld);const l=n.ray.origin.distanceTo(Ul);return l<n.near||l>n.far?null:{distance:l,point:Ul.clone(),object:t}}function Fl(t,e,n,i,r,s,a,o,c,l){t.getVertexPosition(o,Nl),t.getVertexPosition(c,Ll),t.getVertexPosition(l,Dl);const d=$1(t,e,n,i,Nl,Ll,Dl,Qg);if(d){const h=new O;Hn.getBarycoord(Qg,Nl,Ll,Dl,h),r&&(d.uv=Hn.getInterpolatedAttribute(r,o,c,l,h,new Ne)),s&&(d.uv1=Hn.getInterpolatedAttribute(s,o,c,l,h,new Ne)),a&&(d.normal=Hn.getInterpolatedAttribute(a,o,c,l,h,new O),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new O,materialIndex:0};Hn.getNormal(Nl,Ll,Dl,u.normal),d.face=u,d.barycoord=h}return d}class Y1 extends rn{constructor(e=null,n=1,i=1,r,s,a,o,c,l=tn,d=tn,h,u){super(null,a,o,c,l,d,r,s,h,u),this.isDataTexture=!0,this.image={data:e,width:n,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const rs=new Yo,q1=new Ne(.5,.5),Ol=new O;class Ho{constructor(e=new Yi,n=new Yi,i=new Yi,r=new Yi,s=new Yi,a=new Yi){this.planes=[e,n,i,r,s,a]}set(e,n,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(n),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const n=this.planes;for(let i=0;i<6;i++)n[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,n=gi,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],d=s[4],h=s[5],u=s[6],f=s[7],g=s[8],S=s[9],m=s[10],p=s[11],_=s[12],y=s[13],E=s[14],M=s[15];if(r[0].setComponents(l-a,f-d,p-g,M-_).normalize(),r[1].setComponents(l+a,f+d,p+g,M+_).normalize(),r[2].setComponents(l+o,f+h,p+S,M+y).normalize(),r[3].setComponents(l-o,f-h,p-S,M-y).normalize(),i)r[4].setComponents(c,u,m,E).normalize(),r[5].setComponents(l-c,f-u,p-m,M-E).normalize();else if(r[4].setComponents(l-c,f-u,p-m,M-E).normalize(),n===gi)r[5].setComponents(l+c,f+u,p+m,M+E).normalize();else if(n===Bo)r[5].setComponents(c,u,m,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const n=e.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),rs.copy(n.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(e){rs.center.set(0,0,0);const n=q1.distanceTo(e.center);return rs.radius=.7071067811865476+n,rs.applyMatrix4(e.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(e){const n=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(n[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const n=this.planes;for(let i=0;i<6;i++){const r=n[i];if(Ol.x=r.normal.x>0?e.max.x:e.min.x,Ol.y=r.normal.y>0?e.max.y:e.min.y,Ol.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ol)<0)return!1}return!0}containsPoint(e){const n=this.planes;for(let i=0;i<6;i++)if(n[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const e0=new dt;class Xp{constructor(){this.coordinateSystem=gi,this._frustums=[],this._count=0}setFromArrayCamera(e){const n=e.cameras,i=this._frustums;for(let r=0;r<n.length;r++){const s=n[r];e0.multiplyMatrices(s.projectionMatrix,s.matrixWorldInverse),i[r]===void 0&&(i[r]=new Ho),i[r].setFromProjectionMatrix(e0,s.coordinateSystem,s.reversedDepth)}return this._count=n.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].intersectsBox(e))return!0;return!1}containsPoint(e){const n=this._frustums;for(let i=0;i<this._count;i++)if(n[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const n=this._frustums,i=e._frustums;for(let r=0;r<e._count;r++)n[r]===void 0&&(n[r]=new Ho),n[r].copy(i[r]);return this._count=e._count,this}clone(){return new Xp().copy(this)}}class xi extends yi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Oe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Qc=new O,eu=new O,t0=new dt,Ya=new qo,kl=new Yo,Od=new O,n0=new O;class ws extends Ct{constructor(e=new xt,n=new xi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[0];for(let r=1,s=n.count;r<s;r++)Qc.fromBufferAttribute(n,r-1),eu.fromBufferAttribute(n,r),i[r]=i[r-1],i[r]+=Qc.distanceTo(eu);e.setAttribute("lineDistance",new at(i,1))}else Fe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),kl.copy(i.boundingSphere),kl.applyMatrix4(r),kl.radius+=s,e.ray.intersectsSphere(kl)===!1)return;t0.copy(r).invert(),Ya.copy(e.ray).applyMatrix4(t0);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let S=f,m=g-1;S<m;S+=l){const p=d.getX(S),_=d.getX(S+1),y=Bl(this,e,Ya,c,p,_,S);y&&n.push(y)}if(this.isLineLoop){const S=d.getX(g-1),m=d.getX(f),p=Bl(this,e,Ya,c,S,m,g-1);p&&n.push(p)}}else{const f=Math.max(0,a.start),g=Math.min(u.count,a.start+a.count);for(let S=f,m=g-1;S<m;S+=l){const p=Bl(this,e,Ya,c,S,S+1,S);p&&n.push(p)}if(this.isLineLoop){const S=Bl(this,e,Ya,c,g-1,f,g-1);S&&n.push(S)}}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Bl(t,e,n,i,r,s,a){const o=t.geometry.attributes.position;if(Qc.fromBufferAttribute(o,r),eu.fromBufferAttribute(o,s),n.distanceSqToSegment(Qc,eu,Od,n0)>i)return;Od.applyMatrix4(t.matrixWorld);const l=e.ray.origin.distanceTo(Od);if(!(l<e.near||l>e.far))return{distance:l,point:n0.clone().applyMatrix4(t.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:t}}const i0=new O,r0=new O;class tu extends ws{constructor(e,n){super(e,n),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const n=e.attributes.position,i=[];for(let r=0,s=n.count;r<s;r+=2)i0.fromBufferAttribute(n,r),r0.fromBufferAttribute(n,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+i0.distanceTo(r0);e.setAttribute("lineDistance",new at(i,1))}else Fe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class ps extends yi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Oe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const s0=new dt,If=new qo,zl=new Yo,Hl=new O;class go extends Ct{constructor(e=new xt,n=new ps){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,n){return super.copy(e,n),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,n){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),zl.copy(i.boundingSphere),zl.applyMatrix4(r),zl.radius+=s,e.ray.intersectsSphere(zl)===!1)return;s0.copy(r).invert(),If.copy(e.ray).applyMatrix4(s0);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,h=i.attributes.position;if(l!==null){const u=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=u,S=f;g<S;g++){const m=l.getX(g);Hl.fromBufferAttribute(h,m),a0(Hl,m,c,r,e,n,this)}}else{const u=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=u,S=f;g<S;g++)Hl.fromBufferAttribute(h,g),a0(Hl,g,c,r,e,n,this)}}updateMorphTargets(){const n=this.geometry.morphAttributes,i=Object.keys(n);if(i.length>0){const r=n[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function a0(t,e,n,i,r,s,a){const o=If.distanceSqToPoint(t);if(o<n){const c=new O;If.closestPointToPoint(t,c),c.applyMatrix4(i);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class tS extends rn{constructor(e=[],n=Ea,i,r,s,a,o,c,l,d){super(e,n,i,r,s,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Ko extends rn{constructor(e,n,i,r,s,a,o,c,l){super(e,n,i,r,s,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Ta extends rn{constructor(e,n,i=Ui,r,s,a,o=tn,c=tn,l,d=$r,h=1){if(d!==$r&&d!==Dr)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:n,depth:h};super(u,r,s,a,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Gp(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const n=super.toJSON(e);return n.compareFunction=this.compareFunction,n}}class nS extends Ta{constructor(e,n=Ui,i=Ea,r,s,a=tn,o=tn,c,l=$r){const d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,n,i,r,s,a,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class iS extends rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ot extends xt{constructor(e=1,n=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:n,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],d=[],h=[];let u=0,f=0;g("z","y","x",-1,-1,i,n,e,a,s,0),g("z","y","x",1,-1,i,n,-e,a,s,1),g("x","z","y",1,1,e,i,n,r,a,2),g("x","z","y",1,-1,e,i,-n,r,a,3),g("x","y","z",1,-1,e,n,i,r,s,4),g("x","y","z",-1,-1,e,n,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new at(l,3)),this.setAttribute("normal",new at(d,3)),this.setAttribute("uv",new at(h,2));function g(S,m,p,_,y,E,M,w,x,T,U){const C=E/x,F=M/T,G=E/2,B=M/2,N=w/2,V=x+1,q=T+1;let P=0,L=0;const I=new O;for(let z=0;z<q;z++){const Z=z*F-B;for(let ie=0;ie<V;ie++){const Ee=ie*C-G;I[S]=Ee*_,I[m]=Z*y,I[p]=N,l.push(I.x,I.y,I.z),I[S]=0,I[m]=0,I[p]=w>0?1:-1,d.push(I.x,I.y,I.z),h.push(ie/x),h.push(1-z/T),P+=1}}for(let z=0;z<T;z++)for(let Z=0;Z<x;Z++){const ie=u+Z+V*z,Ee=u+Z+V*(z+1),K=u+(Z+1)+V*(z+1),le=u+(Z+1)+V*z;c.push(ie,Ee,le),c.push(Ee,K,le),L+=6}o.addGroup(f,L,U),f+=L,u+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ot(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class $p extends xt{constructor(e=1,n=32,i=0,r=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:n,thetaStart:i,thetaLength:r},n=Math.max(3,n);const s=[],a=[],o=[],c=[],l=new O,d=new Ne;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let h=0,u=3;h<=n;h++,u+=3){const f=i+h/n*r;l.x=e*Math.cos(f),l.y=e*Math.sin(f),a.push(l.x,l.y,l.z),o.push(0,0,1),d.x=(a[u]/e+1)/2,d.y=(a[u+1]/e+1)/2,c.push(d.x,d.y)}for(let h=1;h<=n;h++)s.push(h,h+1,0);this.setIndex(s),this.setAttribute("position",new at(a,3)),this.setAttribute("normal",new at(o,3)),this.setAttribute("uv",new at(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new $p(e.radius,e.segments,e.thetaStart,e.thetaLength)}}class Cr extends xt{constructor(e=1,n=1,i=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:n,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const d=[],h=[],u=[],f=[];let g=0;const S=[],m=i/2;let p=0;_(),a===!1&&(e>0&&y(!0),n>0&&y(!1)),this.setIndex(d),this.setAttribute("position",new at(h,3)),this.setAttribute("normal",new at(u,3)),this.setAttribute("uv",new at(f,2));function _(){const E=new O,M=new O;let w=0;const x=(n-e)/i;for(let T=0;T<=s;T++){const U=[],C=T/s,F=C*(n-e)+e;for(let G=0;G<=r;G++){const B=G/r,N=B*c+o,V=Math.sin(N),q=Math.cos(N);M.x=F*V,M.y=-C*i+m,M.z=F*q,h.push(M.x,M.y,M.z),E.set(V,x,q).normalize(),u.push(E.x,E.y,E.z),f.push(B,1-C),U.push(g++)}S.push(U)}for(let T=0;T<r;T++)for(let U=0;U<s;U++){const C=S[U][T],F=S[U+1][T],G=S[U+1][T+1],B=S[U][T+1];(e>0||U!==0)&&(d.push(C,F,B),w+=3),(n>0||U!==s-1)&&(d.push(F,G,B),w+=3)}l.addGroup(p,w,0),p+=w}function y(E){const M=g,w=new Ne,x=new O;let T=0;const U=E===!0?e:n,C=E===!0?1:-1;for(let G=1;G<=r;G++)h.push(0,m*C,0),u.push(0,C,0),f.push(.5,.5),g++;const F=g;for(let G=0;G<=r;G++){const N=G/r*c+o,V=Math.cos(N),q=Math.sin(N);x.x=U*q,x.y=m*C,x.z=U*V,h.push(x.x,x.y,x.z),u.push(0,C,0),w.x=V*.5+.5,w.y=q*.5*C+.5,f.push(w.x,w.y),g++}for(let G=0;G<r;G++){const B=M+G,N=F+G;E===!0?d.push(N,N+1,B):d.push(N+1,N,B),T+=3}l.addGroup(p,T,E===!0?1:2),p+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Cr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class wu extends Cr{constructor(e=1,n=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,n,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:n,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new wu(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Gl=new O,Vl=new O,kd=new O,Wl=new Hn;class rS extends xt{constructor(e=null,n=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:n},e!==null){const r=Math.pow(10,4),s=Math.cos(mo*n),a=e.getIndex(),o=e.getAttribute("position"),c=a?a.count:o.count,l=[0,0,0],d=["a","b","c"],h=new Array(3),u=new Map,f=[];for(let g=0;g<c;g+=3){a?(l[0]=a.getX(g),l[1]=a.getX(g+1),l[2]=a.getX(g+2)):(l[0]=g,l[1]=g+1,l[2]=g+2);const{a:S,b:m,c:p}=Wl;if(S.fromBufferAttribute(o,l[0]),m.fromBufferAttribute(o,l[1]),p.fromBufferAttribute(o,l[2]),Wl.getNormal(kd),h[0]=`${Math.round(S.x*r)},${Math.round(S.y*r)},${Math.round(S.z*r)}`,h[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,h[2]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let _=0;_<3;_++){const y=(_+1)%3,E=h[_],M=h[y],w=Wl[d[_]],x=Wl[d[y]],T=`${E}_${M}`,U=`${M}_${E}`,C=u.get(U);C?(kd.dot(C.normal)<=s&&(f.push(w.x,w.y,w.z),f.push(x.x,x.y,x.z)),u.set(U,null)):u.has(T)||u.set(T,{index0:l[_],index1:l[y],normal:kd.clone()})}}for(const g of u.values())if(g){const{index0:S,index1:m}=g;Gl.fromBufferAttribute(o,S),Vl.fromBufferAttribute(o,m),f.push(Gl.x,Gl.y,Gl.z),f.push(Vl.x,Vl.y,Vl.z)}this.setAttribute("position",new at(f,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Tu extends xt{constructor(e=1,n=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:n,widthSegments:i,heightSegments:r};const s=e/2,a=n/2,o=Math.floor(i),c=Math.floor(r),l=o+1,d=c+1,h=e/o,u=n/c,f=[],g=[],S=[],m=[];for(let p=0;p<d;p++){const _=p*u-a;for(let y=0;y<l;y++){const E=y*h-s;g.push(E,-_,0),S.push(0,0,1),m.push(y/o),m.push(1-p/c)}}for(let p=0;p<c;p++)for(let _=0;_<o;_++){const y=_+l*p,E=_+l*(p+1),M=_+1+l*(p+1),w=_+1+l*p;f.push(y,E,w),f.push(E,M,w)}this.setIndex(f),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(S,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Tu(e.width,e.height,e.widthSegments,e.heightSegments)}}class nu extends xt{constructor(e=1,n=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:n,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},n=Math.max(3,Math.floor(n)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const d=[],h=new O,u=new O,f=[],g=[],S=[],m=[];for(let p=0;p<=i;p++){const _=[],y=p/i,E=a+y*o,M=e*Math.cos(E),w=Math.sqrt(e*e-M*M);let x=0;p===0&&a===0?x=.5/n:p===i&&c===Math.PI&&(x=-.5/n);for(let T=0;T<=n;T++){const U=T/n,C=r+U*s;h.x=-w*Math.cos(C),h.y=M,h.z=w*Math.sin(C),g.push(h.x,h.y,h.z),u.copy(h).normalize(),S.push(u.x,u.y,u.z),m.push(U+x,1-y),_.push(l++)}d.push(_)}for(let p=0;p<i;p++)for(let _=0;_<n;_++){const y=d[p][_+1],E=d[p][_],M=d[p+1][_],w=d[p+1][_+1];(p!==0||a>0)&&f.push(y,E,w),(p!==i-1||c<Math.PI)&&f.push(E,M,w)}this.setIndex(f),this.setAttribute("position",new at(g,3)),this.setAttribute("normal",new at(S,3)),this.setAttribute("uv",new at(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new nu(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}function Aa(t){const e={};for(const n in t){e[n]={};for(const i in t[n]){const r=t[n][i];if(o0(r))r.isRenderTargetTexture?(Fe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[n][i]=null):e[n][i]=r.clone();else if(Array.isArray(r))if(o0(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[n][i]=s}else e[n][i]=r.slice();else e[n][i]=r}}return e}function vn(t){const e={};for(let n=0;n<t.length;n++){const i=Aa(t[n]);for(const r in i)e[r]=i[r]}return e}function o0(t){return t&&(t.isColor||t.isMatrix3||t.isMatrix4||t.isVector2||t.isVector3||t.isVector4||t.isTexture||t.isQuaternion)}function K1(t){const e=[];for(let n=0;n<t.length;n++)e.push(t[n].clone());return e}function sS(t){const e=t.getRenderTarget();return e===null?t.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ke.workingColorSpace}const Z1={clone:Aa,merge:vn};var J1=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Q1=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class hr extends yi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=J1,this.fragmentShader=Q1,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Aa(e.uniforms),this.uniformsGroups=K1(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const n=super.toJSON(e);n.glslVersion=this.glslVersion,n.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?n.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?n.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?n.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?n.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?n.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?n.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?n.uniforms[r]={type:"m4",value:a.toArray()}:n.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(n.extensions=i),n}fromJSON(e,n){if(super.fromJSON(e,n),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=n[r.value]||null;break;case"c":this.uniforms[i].value=new Oe().setHex(r.value);break;case"v2":this.uniforms[i].value=new Ne().fromArray(r.value);break;case"v3":this.uniforms[i].value=new O().fromArray(r.value);break;case"v4":this.uniforms[i].value=new Et().fromArray(r.value);break;case"m3":this.uniforms[i].value=new Be().fromArray(r.value);break;case"m4":this.uniforms[i].value=new dt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ew extends hr{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class aS extends yi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Oe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class tw extends yi{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new Oe(16777215),this.specular=new Oe(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Oe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new dr,this.combine=Ip,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class nw extends yi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=h1,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class iw extends yi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Au extends xi{constructor(e){super(),this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(e)}copy(e){return super.copy(e),this.scale=e.scale,this.dashSize=e.dashSize,this.gapSize=e.gapSize,this}}const l0={enabled:!1,files:{},add:function(t,e){this.enabled!==!1&&(c0(t)||(this.files[t]=e))},get:function(t){if(this.enabled!==!1&&!c0(t))return this.files[t]},remove:function(t){delete this.files[t]},clear:function(){this.files={}}};function c0(t){try{const e=t.slice(t.indexOf(":")+1);return new URL(e).protocol==="blob:"}catch{return!1}}class rw{constructor(e,n,i){const r=this;let s=!1,a=0,o=0,c;const l=[];this.onStart=void 0,this.onLoad=e,this.onProgress=n,this.onError=i,this._abortController=null,this.itemStart=function(d){o++,s===!1&&r.onStart!==void 0&&r.onStart(d,a,o),s=!0},this.itemEnd=function(d){a++,r.onProgress!==void 0&&r.onProgress(d,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(d){r.onError!==void 0&&r.onError(d)},this.resolveURL=function(d){return d=d.normalize("NFC"),c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,h){return l.push(d,h),this},this.removeHandler=function(d){const h=l.indexOf(d);return h!==-1&&l.splice(h,2),this},this.getHandler=function(d){for(let h=0,u=l.length;h<u;h+=2){const f=l[h],g=l[h+1];if(f.global&&(f.lastIndex=0),f.test(d))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const sw=new rw;class Yp{constructor(e){this.manager=e!==void 0?e:sw,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(e,n){const i=this;return new Promise(function(r,s){i.load(e,r,n,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}}Yp.DEFAULT_MATERIAL_NAME="__DEFAULT";const Wi={};class aw extends Error{constructor(e,n){super(e),this.response=n}}class ow extends Yp{constructor(e){super(e),this.mimeType="",this.responseType="",this._abortController=new AbortController}load(e,n,i,r){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=l0.get(`file:${e}`);if(s!==void 0){this.manager.itemStart(e),setTimeout(()=>{n&&n(s),this.manager.itemEnd(e)},0);return}if(Wi[e]!==void 0){Wi[e].push({onLoad:n,onProgress:i,onError:r});return}Wi[e]=[],Wi[e].push({onLoad:n,onProgress:i,onError:r});const a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin",priority:this.priority,cache:this.cache,signal:typeof AbortSignal.any=="function"?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,c=this.responseType;fetch(a).then(l=>{if(l.status===200||l.status===0){if(l.status===0&&Fe("FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||l.body===void 0||l.body.getReader===void 0)return l;const d=Wi[e],h=l.body.getReader(),u=l.headers.get("X-File-Size")||l.headers.get("Content-Length"),f=u?parseInt(u):0,g=f!==0;let S=0;const m=new ReadableStream({start(p){_();function _(){h.read().then(({done:y,value:E})=>{if(y)p.close();else{S+=E.byteLength;const M=new ProgressEvent("progress",{lengthComputable:g,loaded:S,total:f});for(let w=0,x=d.length;w<x;w++){const T=d[w];T.onProgress&&T.onProgress(M)}p.enqueue(E),_()}},y=>{p.error(y)})}}});return new Response(m)}else throw new aw(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`,l)}).then(l=>{switch(c){case"arraybuffer":return l.arrayBuffer();case"blob":return l.blob();case"document":return l.text().then(d=>new DOMParser().parseFromString(d,o));case"json":return l.json();default:if(o==="")return l.text();{const h=/charset="?([^;"\s]*)"?/i.exec(o),u=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(u);return l.arrayBuffer().then(g=>f.decode(g))}}}).then(l=>{l0.add(`file:${e}`,l);const d=Wi[e];delete Wi[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onLoad&&f.onLoad(l)}}).catch(l=>{const d=Wi[e];if(d===void 0)throw this.manager.itemError(e),l;delete Wi[e];for(let h=0,u=d.length;h<u;h++){const f=d[h];f.onError&&f.onError(l)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}}class qp extends Ct{static registerNode(e){this.prototype._lightNode=e}constructor(e,n=1){super(),this.isLight=!0,this.type="Light",this.color=new Oe(e),this.intensity=n}copy(e,n){return super.copy(e,n),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const n=super.toJSON(e);return n.object.color=this.color.getHex(),n.object.intensity=this.intensity,n}}class lw extends qp{constructor(e,n,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Oe(n)}copy(e,n){return super.copy(e,n),this.groundColor.copy(e.groundColor),this}toJSON(e){const n=super.toJSON(e);return n.object.groundColor=this.groundColor.getHex(),n}}const Bd=new dt,u0=new O,d0=new O;class cw{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=zn,this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ho,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new Et(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const n=this.camera;u0.setFromMatrixPosition(e.matrixWorld),n.position.copy(u0),d0.setFromMatrixPosition(e.target.matrixWorld),n.lookAt(d0),n.updateMatrixWorld(),this._updateMatrix(n,this.matrix,this._frustum)}_updateMatrix(e,n,i,r){Bd.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Bd,e.coordinateSystem,e.reversedDepth);const s=this._frameExtents,a=r?r.z/s.x:1,o=r?r.w/s.y:1,c=r?r.x/s.x:0,l=r?r.y/s.y:0;e.coordinateSystem===Bo||e.reversedDepth?n.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):n.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),n.multiply(Bd)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const jl=new O,Xl=new ur,Ti=new O;class oS extends Ct{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=gi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,n){return super.copy(e,n),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(jl,Xl,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jl,Xl,Ti.set(1,1,1)).invert()}updateWorldMatrix(e,n,i=!1){super.updateWorldMatrix(e,n,i),this.matrixWorld.decompose(jl,Xl,Ti),Ti.x===1&&Ti.y===1&&Ti.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(jl,Xl,Ti.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Mr=new O,h0=new Ne,f0=new Ne;class Bn extends oS{constructor(e=50,n=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const n=.5*this.getFilmHeight()/e;this.fov=Df*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(mo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Df*2*Math.atan(Math.tan(mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,n,i){Mr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z),Mr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Mr.x,Mr.y).multiplyScalar(-e/Mr.z)}getViewSize(e,n){return this.getViewBounds(e,h0,f0),n.subVectors(f0,h0)}setViewOffset(e,n,i,r,s,a){this.aspect=e/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let n=e*Math.tan(mo*.5*this.fov)/this.zoom,i=2*n,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,n-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,n,n-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}class lS extends oS{constructor(e=-1,n=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=n,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,n){return super.copy(e,n),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,n,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=n,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+n,c=r-n;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const n=super.toJSON(e);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class uw extends cw{constructor(){super(new lS(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class p0 extends qp{constructor(e,n){super(e,n),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ct.DEFAULT_UP),this.updateMatrix(),this.target=new Ct,this.shadow=new uw}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const n=super.toJSON(e);return n.object.shadow=this.shadow.toJSON(),n.object.target=this.target.uuid,n}}class dw extends qp{constructor(e,n){super(e,n),this.isAmbientLight=!0,this.type="AmbientLight"}}const Vs=-90,Ws=1;class Uf extends Ct{constructor(e,n,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Bn(Vs,Ws,e,n);r.layers=this.layers,this.add(r);const s=new Bn(Vs,Ws,e,n);s.layers=this.layers,this.add(s);const a=new Bn(Vs,Ws,e,n);a.layers=this.layers,this.add(a);const o=new Bn(Vs,Ws,e,n);o.layers=this.layers,this.add(o);const c=new Bn(Vs,Ws,e,n);c.layers=this.layers,this.add(c);const l=new Bn(Vs,Ws,e,n);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,n=this.children.concat(),[i,r,s,a,o,c]=n;for(const l of n)this.remove(l);if(e===gi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Bo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of n)this.add(l),l.updateMatrixWorld()}update(e,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const S=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,c),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,l),i.texture.mipmapsAutoUpdate=S,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(n,d),e.setRenderTarget(h,u,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class hw extends Bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}const m0=new dt;class cS{constructor(e,n,i=0,r=1/0){this.ray=new qo(e,n),this.near=i,this.far=r,this.camera=null,this.layers=new Vp,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,n){this.ray.set(e,n)}setFromCamera(e,n){n.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(n.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(n).sub(this.ray.origin).normalize(),this.camera=n):n.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,n.projectionMatrix.elements[14]).unproject(n),this.ray.direction.set(0,0,-1).transformDirection(n.matrixWorld),this.camera=n):Je("Raycaster: Unsupported camera type: "+n.type)}setFromXRController(e){return m0.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(m0),this}intersectObject(e,n=!0,i=[]){return Ff(e,this,i,n),i.sort(g0),i}intersectObjects(e,n=!0,i=[]){for(let r=0,s=e.length;r<s;r++)Ff(e[r],this,i,n);return i.sort(g0),i}}function g0(t,e){return t.distance-e.distance}function Ff(t,e,n,i){let r=!0;if(t.layers.test(e.layers)&&t.raycast(e,n)===!1&&(r=!1),r===!0&&i===!0){const s=t.children;for(let a=0,o=s.length;a<o;a++)Ff(s[a],e,n,!0)}}class _0{constructor(e=1,n=0,i=0){this.radius=e,this.phi=n,this.theta=i}set(e,n,i){return this.radius=e,this.phi=n,this.theta=i,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=je(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,n,i){return this.radius=Math.sqrt(e*e+n*n+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,i),this.phi=Math.acos(je(n/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const v0=new O;let $l,zd;class Hd extends Ct{constructor(e=new O(0,0,1),n=new O(0,0,0),i=1,r=16776960,s=i*.2,a=s*.2){super(),this.type="ArrowHelper",$l===void 0&&($l=new xt,$l.setAttribute("position",new at([0,0,0,0,1,0],3)),zd=new wu(.5,1,5,1),zd.translate(0,-.5,0)),this.position.copy(n),this.line=new ws($l,new xi({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new zt(zd,new jp({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(i,s,a)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{v0.set(e.z,0,-e.x).normalize();const n=Math.acos(e.y);this.quaternion.setFromAxisAngle(v0,n)}}setLength(e,n=e*.2,i=n*.2){this.line.scale.set(1,Math.max(1e-4,e-n),1),this.line.updateMatrix(),this.cone.scale.set(i,n,i),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){super.dispose(),this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class fw extends Zr{constructor(e,n=null){super(),this.object=e,this.domElement=n,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}}function x0(t,e,n,i){const r=pw(i);switch(n){case zx:return t*e;case Gx:return t*e/r.components*r.byteLength;case Bp:return t*e/r.components*r.byteLength;case Es:return t*e*2/r.components*r.byteLength;case zp:return t*e*2/r.components*r.byteLength;case Hx:return t*e*3/r.components*r.byteLength;case Ni:return t*e*4/r.components*r.byteLength;case Hp:return t*e*4/r.components*r.byteLength;case pc:case mc:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case gc:case _c:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case rf:case af:return Math.max(t,16)*Math.max(e,8)/4;case nf:case sf:return Math.max(t,8)*Math.max(e,8)/2;case of:case lf:case uf:case df:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*8;case cf:case Wc:case hf:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case ff:return Math.floor((t+3)/4)*Math.floor((e+3)/4)*16;case pf:return Math.floor((t+4)/5)*Math.floor((e+3)/4)*16;case mf:return Math.floor((t+4)/5)*Math.floor((e+4)/5)*16;case gf:return Math.floor((t+5)/6)*Math.floor((e+4)/5)*16;case _f:return Math.floor((t+5)/6)*Math.floor((e+5)/6)*16;case vf:return Math.floor((t+7)/8)*Math.floor((e+4)/5)*16;case xf:return Math.floor((t+7)/8)*Math.floor((e+5)/6)*16;case Sf:return Math.floor((t+7)/8)*Math.floor((e+7)/8)*16;case yf:return Math.floor((t+9)/10)*Math.floor((e+4)/5)*16;case Mf:return Math.floor((t+9)/10)*Math.floor((e+5)/6)*16;case Ef:return Math.floor((t+9)/10)*Math.floor((e+7)/8)*16;case wf:return Math.floor((t+9)/10)*Math.floor((e+9)/10)*16;case Tf:return Math.floor((t+11)/12)*Math.floor((e+9)/10)*16;case Af:return Math.floor((t+11)/12)*Math.floor((e+11)/12)*16;case bf:case Rf:case Cf:return Math.ceil(t/4)*Math.ceil(e/4)*16;case Pf:case Nf:return Math.ceil(t/4)*Math.ceil(e/4)*8;case jc:case Lf:return Math.ceil(t/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function pw(t){switch(t){case zn:case Fx:return{byteLength:1,components:1};case ko:case Ox:case Fi:return{byteLength:2,components:1};case Op:case kp:return{byteLength:2,components:4};case Ui:case Fp:case Pi:return{byteLength:4,components:1};case kx:case Bx:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${t}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Dp}}));typeof window<"u"&&(window.__THREE__?Fe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Dp);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function uS(){let t=null,e=!1,n=null,i=null;function r(s,a){i=t.requestAnimationFrame(r),n(s,a)}return{start:function(){e!==!0&&n!==null&&t!==null&&(i=t.requestAnimationFrame(r),e=!0)},stop:function(){t!==null&&t.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){n=s},setContext:function(s){t=s}}}function mw(t){const e=new WeakMap;function n(o,c){const l=o.array,d=o.usage,h=l.byteLength,u=t.createBuffer();t.bindBuffer(c,u),t.bufferData(c,l,d),o.onUploadCallback();let f;if(l instanceof Float32Array)f=t.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=t.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=t.HALF_FLOAT:f=t.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=t.SHORT;else if(l instanceof Uint32Array)f=t.UNSIGNED_INT;else if(l instanceof Int32Array)f=t.INT;else if(l instanceof Int8Array)f=t.BYTE;else if(l instanceof Uint8Array)f=t.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=t.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){const d=c.array,h=c.updateRanges;if(t.bindBuffer(l,o),h.length===0)t.bufferSubData(l,0,d);else{h.sort((f,g)=>f.start-g.start);let u=0;for(let f=1;f<h.length;f++){const g=h[u],S=h[f];S.start<=g.start+g.count+1?g.count=Math.max(g.count,S.start+S.count-g.start):(++u,h[u]=S)}h.length=u+1;for(let f=0,g=h.length;f<g;f++){const S=h[f];t.bufferSubData(l,S.start*d.BYTES_PER_ELEMENT,d,S.start,S.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(t.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,n(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var gw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_w=`#ifdef USE_ALPHAHASH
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
#endif`,vw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,xw=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Sw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,yw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Mw=`#ifdef USE_AOMAP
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
#endif`,Ew=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ww=`#ifdef USE_BATCHING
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
#endif`,Tw=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Aw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bw=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Rw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Cw=`#ifdef USE_IRIDESCENCE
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
#endif`,Pw=`#ifdef USE_BUMPMAP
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
#endif`,Nw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Iw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Uw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Fw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ow=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,kw=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Bw=`#define PI 3.141592653589793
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
} // validated`,zw=`vec3 transformedNormal = objectNormal;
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
#endif`,Hw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ww=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,jw="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xw=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,$w=`#ifdef USE_ENVMAP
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
#endif`,Yw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,qw=`#ifdef USE_ENVMAP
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
#endif`,Kw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Zw=`#ifdef USE_ENVMAP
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
#endif`,Jw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Qw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,eT=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,nT=`#ifdef USE_GRADIENTMAP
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
}`,iT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,rT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,sT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,aT=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,oT=`#ifdef USE_ENVMAP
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
#endif`,lT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hT=`PhysicalMaterial material;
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
#endif`,fT=`uniform sampler2D dfgLUT;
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
}`,pT=`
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
#endif`,mT=`#if defined( RE_IndirectDiffuse )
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
#endif`,gT=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_T=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,vT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,xT=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,ST=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yT=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,MT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ET=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wT=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,TT=`#if defined( USE_POINTS_UV )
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
#endif`,AT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,bT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,RT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,CT=`#if defined( USE_MORPHCOLORS )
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
#endif`,PT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,NT=`#ifdef USE_MORPHTARGETS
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
#endif`,LT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,DT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,IT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,UT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,FT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,kT=`#ifdef USE_NORMALMAP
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
#endif`,BT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,HT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,GT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,VT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,WT=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,jT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,XT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$T=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,YT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,KT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ZT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,JT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,QT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,eA=`float getShadowMask() {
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
}`,tA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,nA=`#ifdef USE_SKINNING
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
#endif`,iA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rA=`#ifdef USE_SKINNING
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
#endif`,sA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,aA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,lA=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,cA=`#ifdef USE_TRANSMISSION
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
#endif`,uA=`#ifdef USE_TRANSMISSION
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
#endif`,dA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const mA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,gA=`uniform sampler2D t2D;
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
}`,_A=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,vA=`uniform float backgroundBlurriness;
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
}`,xA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,SA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yA=`#include <common>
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
}`,MA=`#if DEPTH_PACKING == 3200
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
}`,EA=`#define DISTANCE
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
}`,wA=`#define DISTANCE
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
}`,TA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,AA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bA=`uniform float scale;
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
}`,RA=`uniform vec3 diffuse;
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
}`,CA=`#include <common>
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
}`,PA=`uniform vec3 diffuse;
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
}`,NA=`#define LAMBERT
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
}`,LA=`#define LAMBERT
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
}`,DA=`#define MATCAP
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
}`,IA=`#define MATCAP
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
}`,UA=`#define NORMAL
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
}`,FA=`#define NORMAL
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
}`,OA=`#define PHONG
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
}`,kA=`#define PHONG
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
}`,BA=`#define STANDARD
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
}`,zA=`#define STANDARD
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
}`,HA=`#define TOON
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
}`,GA=`#define TOON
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
}`,VA=`uniform float size;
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
}`,WA=`uniform vec3 diffuse;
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
}`,jA=`#include <common>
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
}`,XA=`uniform vec3 color;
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
}`,$A=`uniform float rotation;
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
}`,YA=`uniform vec3 diffuse;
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
}`,We={alphahash_fragment:gw,alphahash_pars_fragment:_w,alphamap_fragment:vw,alphamap_pars_fragment:xw,alphatest_fragment:Sw,alphatest_pars_fragment:yw,aomap_fragment:Mw,aomap_pars_fragment:Ew,batching_pars_vertex:ww,batching_vertex:Tw,begin_vertex:Aw,beginnormal_vertex:bw,bsdfs:Rw,iridescence_fragment:Cw,bumpmap_pars_fragment:Pw,clipping_planes_fragment:Nw,clipping_planes_pars_fragment:Lw,clipping_planes_pars_vertex:Dw,clipping_planes_vertex:Iw,color_fragment:Uw,color_pars_fragment:Fw,color_pars_vertex:Ow,color_vertex:kw,common:Bw,defaultnormal_vertex:zw,displacementmap_pars_vertex:Hw,displacementmap_vertex:Gw,emissivemap_fragment:Vw,emissivemap_pars_fragment:Ww,colorspace_fragment:jw,colorspace_pars_fragment:Xw,envmap_fragment:$w,envmap_common_pars_fragment:Yw,envmap_pars_fragment:qw,envmap_pars_vertex:Kw,envmap_physical_pars_fragment:oT,envmap_vertex:Zw,fog_vertex:Jw,fog_pars_vertex:Qw,fog_fragment:eT,fog_pars_fragment:tT,gradientmap_pars_fragment:nT,lightmap_pars_fragment:iT,lights_lambert_fragment:rT,lights_lambert_pars_fragment:sT,lights_pars_begin:aT,lights_toon_fragment:lT,lights_toon_pars_fragment:cT,lights_phong_fragment:uT,lights_phong_pars_fragment:dT,lights_physical_fragment:hT,lights_physical_pars_fragment:fT,lights_fragment_begin:pT,lights_fragment_maps:mT,lights_fragment_end:gT,lightprobes_pars_fragment:_T,logdepthbuf_fragment:vT,logdepthbuf_pars_fragment:xT,logdepthbuf_pars_vertex:ST,logdepthbuf_vertex:yT,map_fragment:MT,map_pars_fragment:ET,map_particle_fragment:wT,map_particle_pars_fragment:TT,metalnessmap_fragment:AT,metalnessmap_pars_fragment:bT,morphinstance_vertex:RT,morphcolor_vertex:CT,morphnormal_vertex:PT,morphtarget_pars_vertex:NT,morphtarget_vertex:LT,normal_fragment_begin:DT,normal_fragment_maps:IT,normal_pars_fragment:UT,normal_pars_vertex:FT,normal_vertex:OT,normalmap_pars_fragment:kT,clearcoat_normal_fragment_begin:BT,clearcoat_normal_fragment_maps:zT,clearcoat_pars_fragment:HT,iridescence_pars_fragment:GT,opaque_fragment:VT,packing:WT,premultiplied_alpha_fragment:jT,project_vertex:XT,dithering_fragment:$T,dithering_pars_fragment:YT,roughnessmap_fragment:qT,roughnessmap_pars_fragment:KT,shadowmap_pars_fragment:ZT,shadowmap_pars_vertex:JT,shadowmap_vertex:QT,shadowmask_pars_fragment:eA,skinbase_vertex:tA,skinning_pars_vertex:nA,skinning_vertex:iA,skinnormal_vertex:rA,specularmap_fragment:sA,specularmap_pars_fragment:aA,tonemapping_fragment:oA,tonemapping_pars_fragment:lA,transmission_fragment:cA,transmission_pars_fragment:uA,uv_pars_fragment:dA,uv_pars_vertex:hA,uv_vertex:fA,worldpos_vertex:pA,background_vert:mA,background_frag:gA,backgroundCube_vert:_A,backgroundCube_frag:vA,cube_vert:xA,cube_frag:SA,depth_vert:yA,depth_frag:MA,distance_vert:EA,distance_frag:wA,equirect_vert:TA,equirect_frag:AA,linedashed_vert:bA,linedashed_frag:RA,meshbasic_vert:CA,meshbasic_frag:PA,meshlambert_vert:NA,meshlambert_frag:LA,meshmatcap_vert:DA,meshmatcap_frag:IA,meshnormal_vert:UA,meshnormal_frag:FA,meshphong_vert:OA,meshphong_frag:kA,meshphysical_vert:BA,meshphysical_frag:zA,meshtoon_vert:HA,meshtoon_frag:GA,points_vert:VA,points_frag:WA,shadow_vert:jA,shadow_frag:XA,sprite_vert:$A,sprite_frag:YA},xe={common:{diffuse:{value:new Oe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Be}},envmap:{envMap:{value:null},envMapRotation:{value:new Be},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Be},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Oe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Oe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0},uvTransform:{value:new Be}},sprite:{diffuse:{value:new Oe(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Be},alphaMap:{value:null},alphaMapTransform:{value:new Be},alphaTest:{value:0}}},Ri={basic:{uniforms:vn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.fog]),vertexShader:We.meshbasic_vert,fragmentShader:We.meshbasic_frag},lambert:{uniforms:vn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Oe(0)},envMapIntensity:{value:1}}]),vertexShader:We.meshlambert_vert,fragmentShader:We.meshlambert_frag},phong:{uniforms:vn([xe.common,xe.specularmap,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,xe.lights,{emissive:{value:new Oe(0)},specular:{value:new Oe(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:We.meshphong_vert,fragmentShader:We.meshphong_frag},standard:{uniforms:vn([xe.common,xe.envmap,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.roughnessmap,xe.metalnessmap,xe.fog,xe.lights,{emissive:{value:new Oe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag},toon:{uniforms:vn([xe.common,xe.aomap,xe.lightmap,xe.emissivemap,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.gradientmap,xe.fog,xe.lights,{emissive:{value:new Oe(0)}}]),vertexShader:We.meshtoon_vert,fragmentShader:We.meshtoon_frag},matcap:{uniforms:vn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,xe.fog,{matcap:{value:null}}]),vertexShader:We.meshmatcap_vert,fragmentShader:We.meshmatcap_frag},points:{uniforms:vn([xe.points,xe.fog]),vertexShader:We.points_vert,fragmentShader:We.points_frag},dashed:{uniforms:vn([xe.common,xe.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:We.linedashed_vert,fragmentShader:We.linedashed_frag},depth:{uniforms:vn([xe.common,xe.displacementmap]),vertexShader:We.depth_vert,fragmentShader:We.depth_frag},normal:{uniforms:vn([xe.common,xe.bumpmap,xe.normalmap,xe.displacementmap,{opacity:{value:1}}]),vertexShader:We.meshnormal_vert,fragmentShader:We.meshnormal_frag},sprite:{uniforms:vn([xe.sprite,xe.fog]),vertexShader:We.sprite_vert,fragmentShader:We.sprite_frag},background:{uniforms:{uvTransform:{value:new Be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:We.background_vert,fragmentShader:We.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Be}},vertexShader:We.backgroundCube_vert,fragmentShader:We.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:We.cube_vert,fragmentShader:We.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:We.equirect_vert,fragmentShader:We.equirect_frag},distance:{uniforms:vn([xe.common,xe.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:We.distance_vert,fragmentShader:We.distance_frag},shadow:{uniforms:vn([xe.lights,xe.fog,{color:{value:new Oe(0)},opacity:{value:1}}]),vertexShader:We.shadow_vert,fragmentShader:We.shadow_frag}};Ri.physical={uniforms:vn([Ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Be},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Be},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Be},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Be},sheen:{value:0},sheenColor:{value:new Oe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Be},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Be},attenuationDistance:{value:0},attenuationColor:{value:new Oe(0)},specularColor:{value:new Oe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Be},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Be}}]),vertexShader:We.meshphysical_vert,fragmentShader:We.meshphysical_frag};const Yl={r:0,b:0,g:0},qA=new dt,dS=new Be;dS.set(-1,0,0,0,1,0,0,0,1);function KA(t,e,n,i,r,s){const a=new Oe(0);let o=r===!0?0:1,c,l,d=null,h=0,u=null;function f(_){let y=_.isScene===!0?_.background:null;if(y&&y.isTexture){const E=_.backgroundBlurriness>0;y=e.get(y,E)}return y}function g(_){let y=!1;const E=f(_);E===null?m(a,o):E&&E.isColor&&(m(E,1),y=!0);const M=t.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,s):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,s),(t.autoClear||y)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil))}function S(_,y){const E=f(y);E&&E.isCubeTexture?(l===void 0&&(l=new zt(new Ot(1,1,1),new hr({name:"BackgroundCubeMaterial",uniforms:Aa(Ri.backgroundCube.uniforms),vertexShader:Ri.backgroundCube.vertexShader,fragmentShader:Ri.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(M,w,x){this.matrixWorld.copyPosition(x.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=E,l.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(qA.makeRotationFromEuler(y.backgroundRotation)).transpose(),E.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(dS),l.material.toneMapped=Ke.getTransfer(E.colorSpace)!==rt,(d!==E||h!==E.version||u!==t.toneMapping)&&(l.material.needsUpdate=!0,d=E,h=E.version,u=t.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new zt(new Tu(2,2),new hr({name:"BackgroundMaterial",uniforms:Aa(Ri.background.uniforms),vertexShader:Ri.background.vertexShader,fragmentShader:Ri.background.fragmentShader,side:Ms,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,c.material.toneMapped=Ke.getTransfer(E.colorSpace)!==rt,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||h!==E.version||u!==t.toneMapping)&&(c.material.needsUpdate=!0,d=E,h=E.version,u=t.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function m(_,y){_.getRGB(Yl,sS(t)),n.buffers.color.setClear(Yl.r,Yl.g,Yl.b,y,s)}function p(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,y=1){a.set(_),o=y,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(_){o=_,m(a,o)},render:g,addToRenderList:S,dispose:p}}function ZA(t,e){const n=t.getParameter(t.MAX_VERTEX_ATTRIBS),i={},r=u(null);let s=r,a=!1;function o(F,G,B,N,V){let q=!1;const P=h(F,N,B,G);s!==P&&(s=P,l(s.object)),q=f(F,N,B,V),q&&g(F,N,B,V),V!==null&&e.update(V,t.ELEMENT_ARRAY_BUFFER),(q||a)&&(a=!1,E(F,G,B,N),V!==null&&t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return t.createVertexArray()}function l(F){return t.bindVertexArray(F)}function d(F){return t.deleteVertexArray(F)}function h(F,G,B,N){const V=N.wireframe===!0;let q=i[G.id];q===void 0&&(q={},i[G.id]=q);const P=F.isInstancedMesh===!0?F.id:0;let L=q[P];L===void 0&&(L={},q[P]=L);let I=L[B.id];I===void 0&&(I={},L[B.id]=I);let z=I[V];return z===void 0&&(z=u(c()),I[V]=z),z}function u(F){const G=[],B=[],N=[];for(let V=0;V<n;V++)G[V]=0,B[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:G,enabledAttributes:B,attributeDivisors:N,object:F,attributes:{},index:null}}function f(F,G,B,N){const V=s.attributes,q=G.attributes;let P=0;const L=B.getAttributes();for(const I in L)if(L[I].location>=0){const Z=V[I];let ie=q[I];if(ie===void 0&&(I==="instanceMatrix"&&F.instanceMatrix&&(ie=F.instanceMatrix),I==="instanceColor"&&F.instanceColor&&(ie=F.instanceColor)),Z===void 0||Z.attribute!==ie||ie&&Z.data!==ie.data)return!0;P++}return s.attributesNum!==P||s.index!==N}function g(F,G,B,N){const V={},q=G.attributes;let P=0;const L=B.getAttributes();for(const I in L)if(L[I].location>=0){let Z=q[I];Z===void 0&&(I==="instanceMatrix"&&F.instanceMatrix&&(Z=F.instanceMatrix),I==="instanceColor"&&F.instanceColor&&(Z=F.instanceColor));const ie={};ie.attribute=Z,Z&&Z.data&&(ie.data=Z.data),V[I]=ie,P++}s.attributes=V,s.attributesNum=P,s.index=N}function S(){const F=s.newAttributes;for(let G=0,B=F.length;G<B;G++)F[G]=0}function m(F){p(F,0)}function p(F,G){const B=s.newAttributes,N=s.enabledAttributes,V=s.attributeDivisors;B[F]=1,N[F]===0&&(t.enableVertexAttribArray(F),N[F]=1),V[F]!==G&&(t.vertexAttribDivisor(F,G),V[F]=G)}function _(){const F=s.newAttributes,G=s.enabledAttributes;for(let B=0,N=G.length;B<N;B++)G[B]!==F[B]&&(t.disableVertexAttribArray(B),G[B]=0)}function y(F,G,B,N,V,q,P){P===!0?t.vertexAttribIPointer(F,G,B,V,q):t.vertexAttribPointer(F,G,B,N,V,q)}function E(F,G,B,N){S();const V=N.attributes,q=B.getAttributes(),P=G.defaultAttributeValues;for(const L in q){const I=q[L];if(I.location>=0){let z=V[L];if(z===void 0&&(L==="instanceMatrix"&&F.instanceMatrix&&(z=F.instanceMatrix),L==="instanceColor"&&F.instanceColor&&(z=F.instanceColor)),z!==void 0){const Z=z.normalized,ie=z.itemSize,Ee=e.get(z);if(Ee===void 0)continue;const K=Ee.buffer,le=Ee.type,ge=Ee.bytesPerElement,Ce=le===t.INT||le===t.UNSIGNED_INT||z.gpuType===Fp;if(z.isInterleavedBufferAttribute){const Se=z.data,He=Se.isInterleavedBuffer===!0?Se.stride:Se.itemSize,Pt=z.offset;if(Se.isInstancedInterleavedBuffer||Se.isInstancedBufferAttribute){for(let Ue=0;Ue<I.locationSize;Ue++)p(I.location+Ue,Se.meshPerAttribute);F.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let Ue=0;Ue<I.locationSize;Ue++)m(I.location+Ue);t.bindBuffer(t.ARRAY_BUFFER,K);for(let Ue=0;Ue<I.locationSize;Ue++)y(I.location+Ue,ie/I.locationSize,le,Z,He*ge,(Pt+ie/I.locationSize*Ue)*ge,Ce)}else{if(z.isInstancedBufferAttribute){for(let Se=0;Se<I.locationSize;Se++)p(I.location+Se,z.meshPerAttribute);F.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=z.meshPerAttribute*z.count)}else for(let Se=0;Se<I.locationSize;Se++)m(I.location+Se);t.bindBuffer(t.ARRAY_BUFFER,K);for(let Se=0;Se<I.locationSize;Se++)y(I.location+Se,ie/I.locationSize,le,Z,ie*ge,ie/I.locationSize*Se*ge,Ce)}}else if(P!==void 0){const Z=P[L];if(Z!==void 0)switch(Z.length){case 2:t.vertexAttrib2fv(I.location,Z);break;case 3:t.vertexAttrib3fv(I.location,Z);break;case 4:t.vertexAttrib4fv(I.location,Z);break;default:t.vertexAttrib1fv(I.location,Z)}}}}_()}function M(){U();for(const F in i){const G=i[F];for(const B in G){const N=G[B];for(const V in N){const q=N[V];for(const P in q)d(q[P].object),delete q[P];delete N[V]}}delete i[F]}}function w(F){if(i[F.id]===void 0)return;const G=i[F.id];for(const B in G){const N=G[B];for(const V in N){const q=N[V];for(const P in q)d(q[P].object),delete q[P];delete N[V]}}delete i[F.id]}function x(F){for(const G in i){const B=i[G];for(const N in B){const V=B[N];if(V[F.id]===void 0)continue;const q=V[F.id];for(const P in q)d(q[P].object),delete q[P];delete V[F.id]}}}function T(F){for(const G in i){const B=i[G],N=F.isInstancedMesh===!0?F.id:0,V=B[N];if(V!==void 0){for(const q in V){const P=V[q];for(const L in P)d(P[L].object),delete P[L];delete V[q]}delete B[N],Object.keys(B).length===0&&delete i[G]}}}function U(){C(),a=!0,s!==r&&(s=r,l(s.object))}function C(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:U,resetDefaultState:C,dispose:M,releaseStatesOfGeometry:w,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:S,enableAttribute:m,disableUnusedAttributes:_}}function JA(t,e,n){let i;function r(c){i=c}function s(c,l){t.drawArrays(i,c,l),n.update(l,i,1)}function a(c,l,d){d!==0&&(t.drawArraysInstanced(i,c,l,d),n.update(l,i,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let u=0;for(let f=0;f<d;f++)u+=l[f];n.update(u,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function QA(t,e,n,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const x=e.get("EXT_texture_filter_anisotropic");r=t.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(x){return!(x!==Ni&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){const T=x===Fi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(x!==zn&&x!==Pi&&!T&&i.convert(x)!==t.getParameter(t.IMPLEMENTATION_COLOR_READ_TYPE))}function c(x){if(x==="highp"){if(t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.HIGH_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&t.getShaderPrecisionFormat(t.VERTEX_SHADER,t.MEDIUM_FLOAT).precision>0&&t.getShaderPrecisionFormat(t.FRAGMENT_SHADER,t.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=n.precision!==void 0?n.precision:"highp";const d=c(l);d!==l&&(Fe("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=n.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=n.logarithmicDepthBuffer===!0&&h===!1;n.reversedDepthBuffer===!0&&h===!1&&Fe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),n.logarithmicDepthBuffer===!0&&h===!0&&Fe("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=t.getParameter(t.MAX_TEXTURE_IMAGE_UNITS),g=t.getParameter(t.MAX_VERTEX_TEXTURE_IMAGE_UNITS),S=t.getParameter(t.MAX_TEXTURE_SIZE),m=t.getParameter(t.MAX_CUBE_MAP_TEXTURE_SIZE),p=t.getParameter(t.MAX_VERTEX_ATTRIBS),_=t.getParameter(t.MAX_VERTEX_UNIFORM_VECTORS),y=t.getParameter(t.MAX_VARYING_VECTORS),E=t.getParameter(t.MAX_FRAGMENT_UNIFORM_VECTORS),M=t.getParameter(t.MAX_SAMPLES),w=t.getParameter(t.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:S,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:_,maxVaryings:y,maxFragmentUniforms:E,maxSamples:M,samples:w}}function eb(t){const e=this;let n=null,i=0,r=!1,s=!1;const a=new Yi,o=new Be,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const f=h.length!==0||u||i!==0||r;return r=u,i=h.length,f},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,u){n=d(h,u,0)},this.setState=function(h,u,f){const g=h.clippingPlanes,S=h.clipIntersection,m=h.clipShadows,p=t.get(h);if(!r||g===null||g.length===0||s&&!m)s?d(null):l();else{const _=s?0:i,y=_*4;let E=p.clippingState||null;c.value=E,E=d(g,u,y,f);for(let M=0;M!==y;++M)E[M]=n[M];p.clippingState=E,this.numIntersection=S?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,u,f,g){const S=h!==null?h.length:0;let m=null;if(S!==0){if(m=c.value,g!==!0||m===null){const p=f+S*4,_=u.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,E=f;y!==S;++y,E+=4)a.copy(h[y]).applyMatrix4(_,o),a.normal.toArray(m,E),m[E+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=S,e.numIntersection=0,m}}class Kp extends Ii{constructor(e=1,n={}){super(e,e,n),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new tS(r),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Ot(5,5,5),s=new hr({name:"CubemapFromEquirect",uniforms:Aa(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:pa});s.uniforms.tEquirect.value=n;const a=new zt(r,s),o=n.minFilter;return n.minFilter===Lr&&(n.minFilter=Ln),new Uf(1,10,this).update(e,a),n.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,n=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(n,i,r);e.setRenderTarget(s)}}const S0=256,tb=3,nb=20,hS=256,fS=16,ib=3,rb=new O,sb=new Oe;class iu{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Uf(1,10,null),this._boxMesh=new zt(new Ot(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,n=0,i=.1,r=100,s={}){const{size:a=256,position:o=rb}=s,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),d=this._getSourceTarget(!0);n>0&&(d.texture.mipmapsAutoUpdate=!1);const h=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,g=c.autoClearStencil,S=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,S===null&&(e.background=c.getClearColor(sb));const m=new Uf(i,r,d);return m.position.copy(o),m.update(c,e),c.autoClear=h,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=g,e.background=S,n>0&&(d.texture.mipmapsAutoUpdate=!0,this._blur(l,n)),this._applyPMREM(l),l}fromEquirectangular(e,n=null){return this._fromTexture(e,n)}fromCubemap(e,n=null){return this._fromTexture(e,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=E0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=M0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,n){return n>0?1-Math.sqrt(1-e/n):0}_setSize(e){this._cubeSize=Math.max(S0,T1(e))}_fromTexture(e,n){e.mapping===Ea||e.mapping===Oo?this._setSize(e.image.length===0?S0:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=n||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,n=y0(e,!1,!1),i=Math.log2(e)-tb;for(let r=0;r<=i;r++)n.texture.mipmaps.push({width:e>>r,height:e>>r});return n.texture.name="PMREM",n.texture.isPMREMTexture=!0,n}_getSourceTarget(e=!1){const n=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==n||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=y0(n,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,n,i){const r=this._boxMesh,s=this._cubeCamera;r.material=i,s.renderTarget=e,s.activeMipmapLevel=n;const a=e.width>>n;e.viewport.set(0,0,a,a),s.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let n;e.mapping===Ea||e.mapping===Oo?(this._cubemapMaterial===null&&(this._cubemapMaterial=E0()),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=M0()),n=this._equirectMaterial),n.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,n)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=ab(),this._integrationMaterial=ob());const n=this._cubeSize,i=e.texture.mipmaps.length-1,r=this._ggxMaterial.uniforms;r.envMap.value=this._sourceTarget.texture;const s=this._integrationMaterial.uniforms;s.envMap.value=this._sourceTarget.texture,s.sourceLod.value=Math.log2(n/fS);for(let a=0;a<=i;a++){const o=iu.lodToRoughness(a,i);if(a>i-ib)s.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(n)+.5*Math.log2(6/(hS*Math.pow(o,4)))+.5:0;r.roughness.value=o,r.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,n){this._blurMaterial===null&&(this._blurMaterial=lb());const i=this._blurMaterial,r=i.uniforms,s=this._sourceTarget;r.sigma.value=Math.min(n,Math.PI)/Math.SQRT2,r.envMap.value=s.texture,this._renderCube(e,0,i),r.envMap.value=e.texture,this._renderCube(s,0,i)}}function y0(t,e,n){return new Kp(t,{minFilter:Lr,generateMipmaps:e,type:Fi,colorSpace:$c,depthBuffer:n})}function Zo(t,e,n){return new hr({name:t,uniforms:e,vertexShader:We.cube_vert,fragmentShader:n,side:wn,blending:pa,depthTest:!1,depthWrite:!1})}function ab(){return Zo("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${hS}u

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
	`)}function ob(){return Zo("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:fS}},`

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
	`)}function lb(){return Zo("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${nb}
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
	`)}function M0(){return Zo("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function E0(){return Zo("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function cb(t){let e=new WeakMap,n=new WeakMap,i=null;function r(u,f=!1){return u==null?null:f?a(u):s(u)}function s(u){if(u&&u.isTexture){const f=u.mapping;if(f===dd||f===hd)if(e.has(u)){const g=e.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const S=new Kp(g.height);return S.fromEquirectangularTexture(t,u),e.set(u,S),u.addEventListener("dispose",l),o(S.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,g=f===dd||f===hd,S=f===Ea||f===Oo;if(g||S){let m=n.get(u);const p=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==p)return i===null&&(i=new iu(t)),m=g?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,n.set(u,m),m.texture;if(m!==void 0)return m.texture;{const _=u.image;return g&&_&&_.height>0||S&&_&&c(_)?(i===null&&(i=new iu(t)),m=g?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,n.set(u,m),u.addEventListener("dispose",d),m.texture):null}}}return u}function o(u,f){return f===dd?u.mapping=Ea:f===hd&&(u.mapping=Oo),u}function c(u){let f=0;const g=6;for(let S=0;S<g;S++)u[S]!==void 0&&f++;return f===g}function l(u){const f=u.target;f.removeEventListener("dispose",l);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(u){const f=u.target;f.removeEventListener("dispose",d);const g=n.get(f);g!==void 0&&(n.delete(f),g.dispose())}function h(){e=new WeakMap,n=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:h}}function ub(t){const e={};function n(i){if(e[i]!==void 0)return e[i];const r=t.getExtension(i);return e[i]=r,r}return{has:function(i){return n(i)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(i){const r=n(i);return r===null&&vc("WebGLRenderer: "+i+" extension not supported."),r}}}function db(t,e,n,i){const r={},s=new WeakMap,a=new FinalizationRegistry(g=>delete r[g]);function o(g){c(g.target)}function c(g){g.index!==null&&e.remove(g.index);for(const m in g.attributes)e.remove(g.attributes[m]);g.removeEventListener("dispose",o),delete r[g.id],a.unregister(g);const S=s.get(g);S&&(e.remove(S),s.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,n.memory.geometries--}function l(g,S){return r[S.id]!==void 0||(S.addEventListener("dispose",o),r[S.id]=new WeakRef(S),a.register(S,S.id,S),n.memory.geometries++),S}function d(g){const S=g.attributes;for(const m in S)e.update(S[m],t.ARRAY_BUFFER)}function h(g){const S=g.index,m=g.attributes.position;let p=0;if(m===void 0)return;const _=S!==null?S.array.length:m.array.length/3-1,y=m.count>=65535?Qx:Jx,E=new y(Math.ceil(_/3)*6,1),M=E.array;if(S!==null){const x=S.array;p=S.version;for(let T=0,U=0;T<_;T+=3){const C=x[T+0],F=x[T+1],G=x[T+2];M[U++]=C,M[U++]=F,M[U++]=F,M[U++]=G,M[U++]=G,M[U++]=C}}else{p=m.version;for(let x=0,T=0;x<_;x+=3){const U=x+0,C=x+1,F=x+2;M[T++]=U,M[T++]=C,M[T++]=C,M[T++]=F,M[T++]=F,M[T++]=U}}E.version=p;const w=s.get(g);w&&e.remove(w),s.set(g,E)}function u(g){const S=s.get(g);if(S){const m=g.index;m!==null&&S.version<m.version&&h(g)}else h(g);return s.get(g)}function f(){for(const g in r){const S=r[g].deref();S!==void 0&&c(S)}}return{get:l,update:d,getWireframeAttribute:u,dispose:f}}function hb(t,e,n){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function c(h,u){t.drawElements(i,u,s,h*a),n.update(u,i,1)}function l(h,u,f){f!==0&&(t.drawElementsInstanced(i,u,s,h*a,f),n.update(u,i,f))}function d(h,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,s,h,0,f);let S=0;for(let m=0;m<f;m++)S+=u[m];n.update(S,i,1)}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function fb(t){const e={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(n.calls++,a){case t.TRIANGLES:n.triangles+=o*(s/3);break;case t.LINES:n.lines+=o*(s/2);break;case t.LINE_STRIP:n.lines+=o*(s-1);break;case t.LINE_LOOP:n.lines+=o*s;break;case t.POINTS:n.points+=o*s;break;default:Je("WebGLInfo: Unknown draw mode:",a);break}}function r(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:e,render:n,programs:null,autoReset:!0,reset:r,update:i}}function pb(t,e,n){const i=new WeakMap,r=new Et;function s(a,o,c){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=i.get(o);if(u===void 0||u.count!==h){let C=function(){T.dispose(),i.delete(o),o.removeEventListener("dispose",C)};var f=C;u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,S=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],_=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let E=0;g===!0&&(E=1),S===!0&&(E=2),m===!0&&(E=3);let M=o.attributes.position.count*E,w=1;M>e.maxTextureSize&&(w=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);const x=new Float32Array(M*w*4*h),T=new Kx(x,M,w,h);T.type=Pi,T.needsUpdate=!0;const U=E*4;for(let F=0;F<h;F++){const G=p[F],B=_[F],N=y[F],V=M*w*4*F;for(let q=0;q<G.count;q++){const P=q*U;g===!0&&(r.fromBufferAttribute(G,q),x[V+P+0]=r.x,x[V+P+1]=r.y,x[V+P+2]=r.z,x[V+P+3]=0),S===!0&&(r.fromBufferAttribute(B,q),x[V+P+4]=r.x,x[V+P+5]=r.y,x[V+P+6]=r.z,x[V+P+7]=0),m===!0&&(r.fromBufferAttribute(N,q),x[V+P+8]=r.x,x[V+P+9]=r.y,x[V+P+10]=r.z,x[V+P+11]=N.itemSize===4?r.w:1)}}u={count:h,texture:T,size:new Ne(M,w)},i.set(o,u),o.addEventListener("dispose",C)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(t,"morphTexture",a.morphTexture,n);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const S=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(t,"morphTargetBaseInfluence",S),c.getUniforms().setValue(t,"morphTargetInfluences",l)}c.getUniforms().setValue(t,"morphTargetsTexture",u.texture,n),c.getUniforms().setValue(t,"morphTargetsTextureSize",u.size)}return{update:s}}function mb(t,e,n,i,r){let s=new WeakMap;function a(l){const d=r.render.frame,h=l.geometry,u=e.get(l,h);if(s.get(u)!==d&&(e.update(u),s.set(u,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),s.get(l)!==d&&(n.update(l.instanceMatrix,t.ARRAY_BUFFER),l.instanceColor!==null&&n.update(l.instanceColor,t.ARRAY_BUFFER),s.set(l,d))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==d&&(f.update(),s.set(f,d))}return u}function o(){s=new WeakMap}function c(l){const d=l.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),n.remove(d.instanceMatrix),d.instanceColor!==null&&n.remove(d.instanceColor)}return{update:a,dispose:o}}const gb={[Cx]:"LINEAR_TONE_MAPPING",[Px]:"REINHARD_TONE_MAPPING",[Nx]:"CINEON_TONE_MAPPING",[Up]:"ACES_FILMIC_TONE_MAPPING",[Dx]:"AGX_TONE_MAPPING",[Ix]:"NEUTRAL_TONE_MAPPING",[Lx]:"CUSTOM_TONE_MAPPING"};function _b(t,e,n,i,r,s){const a=new Ii(e,n,{type:t,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const d=new xt;d.setAttribute("position",new at([-1,3,0,-1,-1,0,3,-1,0],3)),d.setAttribute("uv",new at([0,2,0,0,2,0],2));const h=new ew({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new zt(d,h),f=new lS(-1,1,1,-1,0,1);let g=null,S=null,m=!1,p,_=null,y=[],E=!1;this.setSize=function(M,w){a.setSize(M,w),o!==null&&o.setSize(M,w),c!==null&&c.setSize(M,w);for(let x=0;x<y.length;x++){const T=y[x];T.setSize&&T.setSize(M,w)}},this.setEffects=function(M){y=M,E=y.length>0&&y[0].isRenderPass===!0;const w=a.width,x=a.height;y.length>0&&o===null&&(o=new Ii(w,x,{type:Fi,depthBuffer:!1,stencilBuffer:!1}),c=new Ii(w,x,{type:Fi,depthBuffer:!1,stencilBuffer:!1}));const T=r===!0&&y.some(U=>U.needsDepthTexture===!0);T!==(a.depthTexture!==null)&&(T===!0&&l===null&&(l=new Ta(w,x),s===!0&&(l.format=Dr,l.type=wa)),a.dispose(),a.depthTexture=T?l:null,a.resolveDepthBuffer=T,a.storeMultisampledDepthBuffer=T);for(let U=0;U<y.length;U++){const C=y[U];C.setSize&&C.setSize(w,x),T&&C.needsDepthTexture===!0&&C.setDepthTexture&&C.setDepthTexture(l)}},this.begin=function(M,w){if(m||M.toneMapping===ir&&y.length===0)return!1;if(_=w,w!==null){const x=w.width,T=w.height;(a.width!==x||a.height!==T)&&this.setSize(x,T)}return E===!1&&M.setRenderTarget(a),p=M.toneMapping,M.toneMapping=ir,!0},this.hasRenderPass=function(){return E},this.end=function(M,w){M.toneMapping=p,m=!0;let x=a,T=o;for(let U=0;U<y.length;U++){const C=y[U];C.enabled!==!1&&(C.render(M,T,x,w),C.needsSwap!==!1&&(x=T,T=T===o?c:o))}if(g!==M.outputColorSpace||S!==M.toneMapping){g=M.outputColorSpace,S=M.toneMapping,h.defines={},Ke.getTransfer(g)===rt&&(h.defines.SRGB_TRANSFER="");const U=gb[S];U&&(h.defines[U]=""),h.needsUpdate=!0}h.uniforms.tDiffuse.value=x.texture,M.setRenderTarget(_),M.render(u,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),d.dispose(),h.dispose()}}const pS=new rn,mS=new Ta(1,1),gS=new nS(1),_S=new Kx,vS=new L1,xS=new tS,w0=[],T0=[],A0=new Float32Array(16),b0=new Float32Array(9),R0=new Float32Array(4);function Na(t,e,n){const i=t[0];if(i<=0||i>0)return t;const r=e*n;let s=w0[r];if(s===void 0&&(s=new Float32Array(r),w0[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=n,t[a].toArray(s,o)}return s}function Ht(t,e){if(t.length!==e.length)return!1;for(let n=0,i=t.length;n<i;n++)if(t[n]!==e[n])return!1;return!0}function Gt(t,e){for(let n=0,i=e.length;n<i;n++)t[n]=e[n]}function bu(t,e){let n=T0[e];n===void 0&&(n=new Int32Array(e),T0[e]=n);for(let i=0;i!==e;++i)n[i]=t.allocateTextureUnit();return n}function vb(t,e){const n=this.cache;n[0]!==e&&(t.uniform1f(this.addr,e),n[0]=e)}function xb(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2f(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ht(n,e))return;t.uniform2fv(this.addr,e),Gt(n,e)}}function Sb(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3f(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else if(e.r!==void 0)(n[0]!==e.r||n[1]!==e.g||n[2]!==e.b)&&(t.uniform3f(this.addr,e.r,e.g,e.b),n[0]=e.r,n[1]=e.g,n[2]=e.b);else{if(Ht(n,e))return;t.uniform3fv(this.addr,e),Gt(n,e)}}function yb(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4f(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ht(n,e))return;t.uniform4fv(this.addr,e),Gt(n,e)}}function Mb(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ht(n,e))return;t.uniformMatrix2fv(this.addr,!1,e),Gt(n,e)}else{if(Ht(n,i))return;R0.set(i),t.uniformMatrix2fv(this.addr,!1,R0),Gt(n,i)}}function Eb(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ht(n,e))return;t.uniformMatrix3fv(this.addr,!1,e),Gt(n,e)}else{if(Ht(n,i))return;b0.set(i),t.uniformMatrix3fv(this.addr,!1,b0),Gt(n,i)}}function wb(t,e){const n=this.cache,i=e.elements;if(i===void 0){if(Ht(n,e))return;t.uniformMatrix4fv(this.addr,!1,e),Gt(n,e)}else{if(Ht(n,i))return;A0.set(i),t.uniformMatrix4fv(this.addr,!1,A0),Gt(n,i)}}function Tb(t,e){const n=this.cache;n[0]!==e&&(t.uniform1i(this.addr,e),n[0]=e)}function Ab(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2i(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ht(n,e))return;t.uniform2iv(this.addr,e),Gt(n,e)}}function bb(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3i(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ht(n,e))return;t.uniform3iv(this.addr,e),Gt(n,e)}}function Rb(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4i(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ht(n,e))return;t.uniform4iv(this.addr,e),Gt(n,e)}}function Cb(t,e){const n=this.cache;n[0]!==e&&(t.uniform1ui(this.addr,e),n[0]=e)}function Pb(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y)&&(t.uniform2ui(this.addr,e.x,e.y),n[0]=e.x,n[1]=e.y);else{if(Ht(n,e))return;t.uniform2uiv(this.addr,e),Gt(n,e)}}function Nb(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z)&&(t.uniform3ui(this.addr,e.x,e.y,e.z),n[0]=e.x,n[1]=e.y,n[2]=e.z);else{if(Ht(n,e))return;t.uniform3uiv(this.addr,e),Gt(n,e)}}function Lb(t,e){const n=this.cache;if(e.x!==void 0)(n[0]!==e.x||n[1]!==e.y||n[2]!==e.z||n[3]!==e.w)&&(t.uniform4ui(this.addr,e.x,e.y,e.z,e.w),n[0]=e.x,n[1]=e.y,n[2]=e.z,n[3]=e.w);else{if(Ht(n,e))return;t.uniform4uiv(this.addr,e),Gt(n,e)}}function Ru(t){return t.version===0&&(t.compareFunction=jx,t.needsUpdate=!0),t}function Db(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_2D_SHADOW?s=Ru(mS):s=pS,n.setTexture2D(e||s,r)}function Ib(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture3D(e||vS,r)}function Ub(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r);let s;this.type===t.SAMPLER_CUBE_SHADOW?s=Ru(gS):s=xS,n.setTextureCube(e||s,r)}function Fb(t,e,n){const i=this.cache,r=n.allocateTextureUnit();i[0]!==r&&(t.uniform1i(this.addr,r),i[0]=r),n.setTexture2DArray(e||_S,r)}function Ob(t){switch(t){case 5126:return vb;case 35664:return xb;case 35665:return Sb;case 35666:return yb;case 35674:return Mb;case 35675:return Eb;case 35676:return wb;case 5124:case 35670:return Tb;case 35667:case 35671:return Ab;case 35668:case 35672:return bb;case 35669:case 35673:return Rb;case 5125:return Cb;case 36294:return Pb;case 36295:return Nb;case 36296:return Lb;case 35678:case 36198:case 36298:case 36306:case 35682:return Db;case 35679:case 36299:case 36307:return Ib;case 35680:case 36300:case 36308:case 36293:return Ub;case 36289:case 36303:case 36311:case 36292:return Fb}}function kb(t,e){t.uniform1fv(this.addr,e)}function Bb(t,e){const n=Na(e,this.size,2);t.uniform2fv(this.addr,n)}function zb(t,e){const n=Na(e,this.size,3);t.uniform3fv(this.addr,n)}function Hb(t,e){const n=Na(e,this.size,4);t.uniform4fv(this.addr,n)}function Gb(t,e){const n=Na(e,this.size,4);t.uniformMatrix2fv(this.addr,!1,n)}function Vb(t,e){const n=Na(e,this.size,9);t.uniformMatrix3fv(this.addr,!1,n)}function Wb(t,e){const n=Na(e,this.size,16);t.uniformMatrix4fv(this.addr,!1,n)}function jb(t,e){t.uniform1iv(this.addr,e)}function Xb(t,e){t.uniform2iv(this.addr,e)}function $b(t,e){t.uniform3iv(this.addr,e)}function Yb(t,e){t.uniform4iv(this.addr,e)}function qb(t,e){t.uniform1uiv(this.addr,e)}function Kb(t,e){t.uniform2uiv(this.addr,e)}function Zb(t,e){t.uniform3uiv(this.addr,e)}function Jb(t,e){t.uniform4uiv(this.addr,e)}function Qb(t,e,n){const i=this.cache,r=e.length,s=bu(n,r);Ht(i,s)||(t.uniform1iv(this.addr,s),Gt(i,s));let a;this.type===t.SAMPLER_2D_SHADOW?a=Ru(mS):a=pS;for(let o=0;o!==r;++o)n.setTexture2D(e[o]||a,s[o])}function eR(t,e,n){const i=this.cache,r=e.length,s=bu(n,r);Ht(i,s)||(t.uniform1iv(this.addr,s),Gt(i,s));for(let a=0;a!==r;++a)n.setTexture3D(e[a]||vS,s[a])}function tR(t,e,n){const i=this.cache,r=e.length,s=bu(n,r);Ht(i,s)||(t.uniform1iv(this.addr,s),Gt(i,s));let a;this.type===t.SAMPLER_CUBE_SHADOW?a=Ru(gS):a=xS;for(let o=0;o!==r;++o)n.setTextureCube(e[o]||a,s[o])}function nR(t,e,n){const i=this.cache,r=e.length,s=bu(n,r);Ht(i,s)||(t.uniform1iv(this.addr,s),Gt(i,s));for(let a=0;a!==r;++a)n.setTexture2DArray(e[a]||_S,s[a])}function iR(t){switch(t){case 5126:return kb;case 35664:return Bb;case 35665:return zb;case 35666:return Hb;case 35674:return Gb;case 35675:return Vb;case 35676:return Wb;case 5124:case 35670:return jb;case 35667:case 35671:return Xb;case 35668:case 35672:return $b;case 35669:case 35673:return Yb;case 5125:return qb;case 36294:return Kb;case 36295:return Zb;case 36296:return Jb;case 35678:case 36198:case 36298:case 36306:case 35682:return Qb;case 35679:case 36299:case 36307:return eR;case 35680:case 36300:case 36308:case 36293:return tR;case 36289:case 36303:case 36311:case 36292:return nR}}class rR{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.setValue=Ob(n.type)}}class sR{constructor(e,n,i){this.id=e,this.addr=i,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=iR(n.type)}}class aR{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,n,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,n[o.id],i)}}}const Gd=/(\w+)(\])?(\[|\.)?/g;function C0(t,e){t.seq.push(e),t.map[e.id]=e}function oR(t,e,n){const i=t.name,r=i.length;for(Gd.lastIndex=0;;){const s=Gd.exec(i),a=Gd.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){C0(n,l===void 0?new rR(o,t,e):new sR(o,t,e));break}else{let h=n.map[o];h===void 0&&(h=new aR(o),C0(n,h)),n=h}}}class xc{constructor(e,n){this.seq=[],this.map={};const i=e.getProgramParameter(n,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(n,a),c=e.getUniformLocation(n,o.name);oR(o,c,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,n,i,r){const s=this.map[n];s!==void 0&&s.setValue(e,i,r)}setOptional(e,n,i){const r=n[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,n,i,r){for(let s=0,a=n.length;s!==a;++s){const o=n[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,n){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in n&&i.push(a)}return i}}function P0(t,e,n){const i=t.createShader(e);return t.shaderSource(i,n),t.compileShader(i),i}const lR=37297;let cR=0;function uR(t,e){const n=t.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,n.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${n[a]}`)}return i.join(`
`)}const N0=new Be;function dR(t){Ke._getMatrix(N0,Ke.workingColorSpace,t);const e=`mat3( ${N0.elements.map(n=>n.toFixed(4))} )`;switch(Ke.getTransfer(t)){case Yc:return[e,"LinearTransferOETF"];case rt:return[e,"sRGBTransferOETF"];default:return Fe("WebGLProgram: Unsupported color space: ",t),[e,"LinearTransferOETF"]}}function L0(t,e,n){const i=t.getShaderParameter(e,t.COMPILE_STATUS),s=(t.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return n.toUpperCase()+`

`+s+`

`+uR(t.getShaderSource(e),o)}else return s}function hR(t,e){const n=dR(e);return[`vec4 ${t}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const fR={[Cx]:"Linear",[Px]:"Reinhard",[Nx]:"Cineon",[Up]:"ACESFilmic",[Dx]:"AgX",[Ix]:"Neutral",[Lx]:"Custom"};function pR(t,e){const n=fR[e];return n===void 0?(Fe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+t+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+t+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const ql=new O;function mR(){Ke.getLuminanceCoefficients(ql);const t=ql.x.toFixed(4),e=ql.y.toFixed(4),n=ql.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${t}, ${e}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function gR(t){return[t.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",t.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(io).join(`
`)}function _R(t){const e=[];for(const n in t){const i=t[n];i!==!1&&e.push("#define "+n+" "+i)}return e.join(`
`)}function vR(t,e){const n={},i=t.getProgramParameter(e,t.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=t.getActiveAttrib(e,r),a=s.name;let o=1;s.type===t.FLOAT_MAT2&&(o=2),s.type===t.FLOAT_MAT3&&(o=3),s.type===t.FLOAT_MAT4&&(o=4),n[a]={type:s.type,location:t.getAttribLocation(e,a),locationSize:o}}return n}function io(t){return t!==""}function D0(t,e){const n=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return t.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function I0(t,e){return t.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const xR=/^[ \t]*#include +<([\w\d./]+)>/gm;function Of(t){return t.replace(xR,SR)}function SR(t,e){const n=We[e];if(n===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Of(n)}const yR=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function U0(t){return t.replace(yR,MR)}function MR(t,e,n,i){let r="";for(let s=parseInt(e);s<parseInt(n);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function F0(t){let e=`precision ${t.precision} float;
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
#define LOW_PRECISION`),e}const ER={[fc]:"SHADOWMAP_TYPE_PCF",[no]:"SHADOWMAP_TYPE_VSM"};function wR(t){return ER[t.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const TR={[Oo]:"ENVMAP_MODE_REFRACTION"};function AR(t){return t.envMap===!1?"ENVMAP_MODE_REFLECTION":TR[t.envMapMode]||"ENVMAP_MODE_REFLECTION"}const bR={[Ip]:"ENVMAP_BLENDING_MULTIPLY",[c1]:"ENVMAP_BLENDING_MIX",[u1]:"ENVMAP_BLENDING_ADD"};function RR(t){return t.envMap===!1?"ENVMAP_BLENDING_NONE":bR[t.combine]||"ENVMAP_BLENDING_NONE"}function CR(t,e,n,i){const r=t.getContext(),s=n.defines;let a=n.vertexShader,o=n.fragmentShader;const c=wR(n),l=n.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",d=AR(n),h=RR(n),u=gR(n),f=_R(s),g=r.createProgram();let S,m,p=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(io).join(`
`),S.length>0&&(S+=`
`),m=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f].filter(io).join(`
`),m.length>0&&(m+=`
`)):(S=[F0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+n.diffuseRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexNormals?"#define HAS_NORMAL":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(io).join(`
`),m=[F0(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,f,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+l:"",n.envMap?"#define "+d:"",n.envMap?"#define "+h:"",n.envMapPMREM?"#define ENVMAP_MAX_LOD "+n.envMapMaxLod+".0":"",n.envMapPMREM?"#define ENVMAP_SIZE "+n.envMapSize+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",n.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.retroreflection?"#define USE_RETROREFLECTION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor?"#define USE_COLOR":"",n.vertexAlphas||n.batchingColor?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+c:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ir?"#define TONE_MAPPING":"",n.toneMapping!==ir?We.tonemapping_pars_fragment:"",n.toneMapping!==ir?pR("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",We.colorspace_pars_fragment,hR("linearToOutputTexel",n.outputColorSpace),mR(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(io).join(`
`)),a=Of(a),a=D0(a,n),a=I0(a,n),o=Of(o),o=D0(o,n),o=I0(o,n),a=U0(a),o=U0(o),n.isRawShaderMaterial!==!0&&(p=`#version 300 es
`,S=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,m=["#define varying in",n.glslVersion===Ug?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===Ug?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const _=p+S+a,y=p+m+o,E=P0(r,r.VERTEX_SHADER,_),M=P0(r,r.FRAGMENT_SHADER,y);r.attachShader(g,E),r.attachShader(g,M),n.index0AttributeName!==void 0?r.bindAttribLocation(g,0,n.index0AttributeName):n.hasPositionAttribute===!0&&r.bindAttribLocation(g,0,"position"),r.linkProgram(g);function w(C){if(t.debug.checkShaderErrors){const F=r.getProgramInfoLog(g)||"",G=r.getShaderInfoLog(E)||"",B=r.getShaderInfoLog(M)||"",N=F.trim(),V=G.trim(),q=B.trim();let P=!0,L=!0;if(r.getProgramParameter(g,r.LINK_STATUS)===!1)if(P=!1,typeof t.debug.onShaderError=="function")t.debug.onShaderError(r,g,E,M);else{const I=L0(r,E,"vertex"),z=L0(r,M,"fragment");Je("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(g,r.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+I+`
`+z)}else N!==""?Fe("WebGLProgram: Program Info Log:",N):(V===""||q==="")&&(L=!1);L&&(C.diagnostics={runnable:P,programLog:N,vertexShader:{log:V,prefix:S},fragmentShader:{log:q,prefix:m}})}r.deleteShader(E),r.deleteShader(M),x=new xc(r,g),T=vR(r,g)}let x;this.getUniforms=function(){return x===void 0&&w(this),x};let T;this.getAttributes=function(){return T===void 0&&w(this),T};let U=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=r.getProgramParameter(g,lR)),U},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(g),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=cR++,this.cacheKey=e,this.usedTimes=1,this.program=g,this.vertexShader=E,this.fragmentShader=M,this}let PR=0;class NR{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,n,i){const r=this._getShaderCacheForMaterial(e);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const n=this.materialCache.get(e);for(const i of n)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const n=this.materialCache;let i=n.get(e);return i===void 0&&(i=new Set,n.set(e,i)),i}_getShaderStage(e){const n=this.shaderCache;let i=n.get(e);return i===void 0&&(i=new LR(e),n.set(e,i)),i}}class LR{constructor(e){this.id=PR++,this.code=e,this.usedTimes=0}}function DR(t){return t===Es||t===Wc||t===jc}function IR(t,e,n,i,r,s){const a=new Vp,o=new NR,c=new Set,l=[],d=new Map,h=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return c.add(x),x===0?"uv":`uv${x}`}function g(x,T,U,C,F,G){const B=C.fog,N=F.geometry,V=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?C.environment:null,q=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,P=e.get(x.envMap||V,q),L=u[x.type];let I=i.precision;x.precision!==null&&(I=i.getMaxPrecision(x.precision),I!==x.precision&&Fe("WebGLProgram.getParameters:",x.precision,"not supported, using",I,"instead."));const z=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Z=z!==void 0?z.length:0;let ie=0;N.morphAttributes.position!==void 0&&(ie=1),N.morphAttributes.normal!==void 0&&(ie=2),N.morphAttributes.color!==void 0&&(ie=3);let Ee,K,le,ge;if(L){const ve=Ri[L];Ee=ve.vertexShader,K=ve.fragmentShader}else{Ee=x.vertexShader,K=x.fragmentShader;const ve=o.getVertexShaderStage(x),it=o.getFragmentShaderStage(x);o.update(x,ve,it),le=ve.id,ge=it.id}const Ce=t.getRenderTarget(),Se=t.state.buffers.depth.getReversed(),He=F.isInstancedMesh===!0,Pt=F.isBatchedMesh===!0,Ue=!!x.map,nt=!!x.matcap,ot=!!P,$e=ot&&P.isPMREMTexture===!0,Jt=!!x.aoMap,It=!!x.lightMap,bn=!!x.bumpMap&&x.wireframe===!1,St=!!x.normalMap,Mi=!!x.displacementMap,Vt=!!x.emissiveMap,qn=!!x.metalnessMap,Kn=!!x.roughnessMap,Zn=x.anisotropy>0,H=x.clearcoat>0,Jn=x.diffuseRoughness>0,gt=x.dispersion>0,_t=x.retroreflectivity>0,_e=x.iridescence>0,Ut=x.sheen>0,De=x.transmission>0,ke=Zn&&!!x.anisotropyMap,R=H&&!!x.clearcoatMap,A=H&&!!x.clearcoatNormalMap,X=H&&!!x.clearcoatRoughnessMap,re=Jn&&!!x.diffuseRoughnessMap,ne=_e&&!!x.iridescenceMap,ce=_e&&!!x.iridescenceThicknessMap,pe=Ut&&!!x.sheenColorMap,Q=Ut&&!!x.sheenRoughnessMap,ee=!!x.specularMap,de=!!x.specularColorMap,D=!!x.specularIntensityMap,te=De&&!!x.transmissionMap,J=De&&!!x.thicknessMap,he=!!x.gradientMap,oe=!!x.alphaMap,ue=x.alphaTest>0,Pe=!!x.alphaHash,Ve=!!x.extensions;let ae=ir;x.toneMapped&&(Ce===null||Ce.isXRRenderTarget===!0)&&(ae=t.toneMapping);const Le=$e?P.isCompressedCubeTexture?P.image[0].mipmaps:P.mipmaps:null,Ge={shaderID:L,shaderType:x.type,shaderName:x.name,vertexShader:Ee,fragmentShader:K,defines:x.defines,customVertexShaderID:le,customFragmentShaderID:ge,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:I,batching:Pt,batchingColor:Pt&&F._colorsTexture!==null,instancing:He,instancingColor:He&&F.instanceColor!==null,instancingMorph:He&&F.morphTexture!==null,outputColorSpace:Ce===null?t.outputColorSpace:Ce.isXRRenderTarget===!0?Ce.texture.colorSpace:Ke.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Ue,matcap:nt,envMap:ot,envMapMode:ot&&P.mapping,envMapPMREM:$e,envMapMaxLod:$e?Le.length-1:null,envMapSize:$e?Le[0].width:null,aoMap:Jt,lightMap:It,bumpMap:bn,normalMap:St,displacementMap:Mi,emissiveMap:Vt,normalMapObjectSpace:St&&x.normalMapType===f1,normalMapTangentSpace:St&&x.normalMapType===Xc,packedNormalMap:St&&x.normalMapType===Xc&&DR(x.normalMap.format),metalnessMap:qn,roughnessMap:Kn,anisotropy:Zn,anisotropyMap:ke,clearcoat:H,clearcoatMap:R,clearcoatNormalMap:A,clearcoatRoughnessMap:X,diffuseRoughness:Jn,diffuseRoughnessMap:re,dispersion:gt,retroreflection:_t,iridescence:_e,iridescenceMap:ne,iridescenceThicknessMap:ce,sheen:Ut,sheenColorMap:pe,sheenRoughnessMap:Q,specularMap:ee,specularColorMap:de,specularIntensityMap:D,transmission:De,transmissionMap:te,thicknessMap:J,gradientMap:he,opaque:x.transparent===!1&&x.blending===po&&x.alphaToCoverage===!1,alphaMap:oe,alphaTest:ue,alphaHash:Pe,combine:x.combine,mapUv:Ue&&f(x.map.channel),aoMapUv:Jt&&f(x.aoMap.channel),lightMapUv:It&&f(x.lightMap.channel),bumpMapUv:bn&&f(x.bumpMap.channel),normalMapUv:St&&f(x.normalMap.channel),displacementMapUv:Mi&&f(x.displacementMap.channel),emissiveMapUv:Vt&&f(x.emissiveMap.channel),metalnessMapUv:qn&&f(x.metalnessMap.channel),roughnessMapUv:Kn&&f(x.roughnessMap.channel),anisotropyMapUv:ke&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:X&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:re&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:ne&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:Q&&f(x.sheenRoughnessMap.channel),specularMapUv:ee&&f(x.specularMap.channel),specularColorMapUv:de&&f(x.specularColorMap.channel),specularIntensityMapUv:D&&f(x.specularIntensityMap.channel),transmissionMapUv:te&&f(x.transmissionMap.channel),thicknessMapUv:J&&f(x.thicknessMap.channel),alphaMapUv:oe&&f(x.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(St||Zn),vertexNormals:!!N.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!N.attributes.uv&&(Ue||oe),fog:!!B,useFog:x.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||N.attributes.normal===void 0&&St===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:Se,skinning:F.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:ie,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numLightProbeGrids:G.filter(ve=>ve.texture!==null).length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:t.shadowMap.enabled&&U.length>0,shadowMapType:t.shadowMap.type,toneMapping:ae,decodeVideoTexture:Ue&&x.map.isVideoTexture===!0&&Ke.getTransfer(x.map.colorSpace)===rt,decodeVideoTextureEmissive:Vt&&x.emissiveMap.isVideoTexture===!0&&Ke.getTransfer(x.emissiveMap.colorSpace)===rt,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===qi,flipSided:x.side===wn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Ve&&x.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ve&&x.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ge.vertexUv1s=c.has(1),Ge.vertexUv2s=c.has(2),Ge.vertexUv3s=c.has(3),c.clear(),Ge}function S(x){const T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(const U in x.defines)T.push(U),T.push(x.defines[U]);return x.isRawShaderMaterial===!1&&(m(T,x),p(T,x),T.push(t.outputColorSpace)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbes),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function p(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){const T=u[x.type];let U;if(T){const C=Ri[T];U=Z1.clone(C.uniforms)}else U=x.uniforms;return U}function y(x,T){let U=d.get(T);return U!==void 0?++U.usedTimes:(U=new CR(t,T,x,r),l.push(U),d.set(T,U)),U}function E(x){if(--x.usedTimes===0){const T=l.indexOf(x);l[T]=l[l.length-1],l.pop(),d.delete(x.cacheKey),x.destroy()}}function M(x){o.remove(x)}function w(){o.dispose()}return{getParameters:g,getProgramCacheKey:S,getUniforms:_,acquireProgram:y,releaseProgram:E,releaseShaderCache:M,programs:l,dispose:w}}function UR(){let t=new WeakMap;function e(a){return t.has(a)}function n(a){let o=t.get(a);return o===void 0&&(o={},t.set(a,o)),o}function i(a){t.delete(a)}function r(a,o,c){t.get(a)[o]=c}function s(){t=new WeakMap}return{has:e,get:n,remove:i,update:r,dispose:s}}function FR(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.material.id!==e.material.id?t.material.id-e.material.id:t.materialVariant!==e.materialVariant?t.materialVariant-e.materialVariant:t.z!==e.z?t.z-e.z:t.id-e.id}function O0(t,e){return t.groupOrder!==e.groupOrder?t.groupOrder-e.groupOrder:t.renderOrder!==e.renderOrder?t.renderOrder-e.renderOrder:t.z!==e.z?e.z-t.z:t.id-e.id}function k0(){const t=[];let e=0;const n=[],i=[],r=[];function s(){e=0,n.length=0,i.length=0,r.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,g,S,m,p){let _=t[e];return _===void 0?(_={id:u.id,object:u,geometry:f,material:g,materialVariant:a(u),groupOrder:S,renderOrder:u.renderOrder,z:m,group:p},t[e]=_):(_.id=u.id,_.object=u,_.geometry=f,_.material=g,_.materialVariant=a(u),_.groupOrder=S,_.renderOrder=u.renderOrder,_.z=m,_.group=p),e++,_}function c(u,f,g,S,m,p,_){_.reversedDepth===!0&&(m=-m);const y=o(u,f,g,S,m,p);g.transmission>0?i.push(y):g.transparent===!0?r.push(y):n.push(y)}function l(u,f,g,S,m,p){const _=o(u,f,g,S,m,p);g.transmission>0?i.unshift(_):g.transparent===!0?r.unshift(_):n.unshift(_)}function d(u,f){n.length>1&&n.sort(u||FR),i.length>1&&i.sort(f||O0),r.length>1&&r.sort(f||O0)}function h(){for(let u=e,f=t.length;u<f;u++){const g=t[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:n,transmissive:i,transparent:r,init:s,push:c,unshift:l,finish:h,sort:d}}function OR(){let t=new WeakMap;function e(i,r){const s=t.get(i);let a;return s===void 0?(a=new k0,t.set(i,[a])):r>=s.length?(a=new k0,s.push(a)):a=s[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}function kR(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={direction:new O,color:new Oe};break;case"SpotLight":n={position:new O,direction:new O,color:new Oe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new O,color:new Oe,distance:0,decay:0};break;case"HemisphereLight":n={direction:new O,skyColor:new Oe,groundColor:new Oe};break;case"RectAreaLight":n={color:new Oe,position:new O,halfWidth:new O,halfHeight:new O};break}return t[e.id]=n,n}}}function BR(){const t={};return{get:function(e){if(t[e.id]!==void 0)return t[e.id];let n;switch(e.type){case"SunLight":case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return t[e.id]=n,n}}}let zR=0;function HR(t,e){return(e.castShadow?2:0)-(t.castShadow?2:0)+(e.map?1:0)-(t.map?1:0)}function GR(t){const e=new kR,n=BR(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new O);const r=new O,s=new dt,a=new dt;function o(l){let d=0,h=0,u=0;for(let G=0;G<9;G++)i.probe[G].set(0,0,0);let f=0,g=0,S=0,m=0,p=0,_=0,y=0,E=0,M=0,w=0,x=0,T=0,U=0,C=0;l.sort(HR);for(let G=0,B=l.length;G<B;G++){const N=l[G],V=N.color,q=N.intensity,P=N.distance;let L=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===Es?L=N.shadow.map.texture:L=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)d+=V.r*q,h+=V.g*q,u+=V.b*q;else if(N.isLightProbe){for(let I=0;I<9;I++)i.probe[I].addScaledVector(N.sh.coefficients[I],q);C++}else if(N.isSunLight){const I=e.get(N);if(I.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const z=N.shadow,Z=n.get(N);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize.copy(z.mapSize).multiply(z.getFrameExtents()),i.sunShadow[g]=Z,i.sunShadowMap[g]=L;const ie=z.getViewportCount();for(let Ee=0;Ee<ie;Ee++)i.sunShadowMatrix[S+Ee]=z.getMatrix(Ee),i.sunShadowCascade[S+Ee]=z._cascadeData[Ee];S+=ie,g++}i.sun[f]=I,f++}else if(N.isDirectionalLight){const I=e.get(N);if(I.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const z=N.shadow,Z=n.get(N);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,i.directionalShadow[m]=Z,i.directionalShadowMap[m]=L,i.directionalShadowMatrix[m]=N.shadow.matrix,M++}i.directional[m]=I,m++}else if(N.isSpotLight){const I=e.get(N);I.position.setFromMatrixPosition(N.matrixWorld),I.color.copy(V).multiplyScalar(q),I.distance=P,I.coneCos=Math.cos(N.angle),I.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),I.decay=N.decay,i.spot[_]=I;const z=N.shadow;if(N.map&&(i.spotLightMap[T]=N.map,T++,z.updateMatrices(N),N.castShadow&&U++),i.spotLightMatrix[_]=z.matrix,N.castShadow){const Z=n.get(N);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,i.spotShadow[_]=Z,i.spotShadowMap[_]=L,x++}_++}else if(N.isRectAreaLight){const I=e.get(N);I.color.copy(V).multiplyScalar(q),I.halfWidth.set(N.width*.5,0,0),I.halfHeight.set(0,N.height*.5,0),i.rectArea[y]=I,y++}else if(N.isPointLight){const I=e.get(N);if(I.color.copy(N.color).multiplyScalar(N.intensity),I.distance=N.distance,I.decay=N.decay,N.castShadow){const z=N.shadow,Z=n.get(N);Z.shadowIntensity=z.intensity,Z.shadowBias=z.bias,Z.shadowNormalBias=z.normalBias,Z.shadowRadius=z.radius,Z.shadowMapSize=z.mapSize,Z.shadowCameraNear=z.camera.near,Z.shadowCameraFar=z.camera.far,i.pointShadow[p]=Z,i.pointShadowMap[p]=L,i.pointShadowMatrix[p]=N.shadow.matrix,w++}i.point[p]=I,p++}else if(N.isHemisphereLight){const I=e.get(N);I.skyColor.copy(N.color).multiplyScalar(q),I.groundColor.copy(N.groundColor).multiplyScalar(q),i.hemi[E]=I,E++}}y>0&&(t.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=xe.LTC_FLOAT_1,i.rectAreaLTC2=xe.LTC_FLOAT_2):(i.rectAreaLTC1=xe.LTC_HALF_1,i.rectAreaLTC2=xe.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;const F=i.hash;(F.sunLength!==f||F.directionalLength!==m||F.pointLength!==p||F.spotLength!==_||F.rectAreaLength!==y||F.hemiLength!==E||F.numSunShadows!==g||F.numDirectionalShadows!==M||F.numPointShadows!==w||F.numSpotShadows!==x||F.numSpotMaps!==T||F.numLightProbes!==C)&&(i.sun.length=f,i.directional.length=m,i.spot.length=_,i.rectArea.length=y,i.point.length=p,i.hemi.length=E,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=S,i.sunShadowCascade.length=S,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.directionalShadowMatrix.length=M,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+T-U,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=U,i.numLightProbes=C,F.sunLength=f,F.directionalLength=m,F.pointLength=p,F.spotLength=_,F.rectAreaLength=y,F.hemiLength=E,F.numSunShadows=g,F.numDirectionalShadows=M,F.numPointShadows=w,F.numSpotShadows=x,F.numSpotMaps=T,F.numLightProbes=C,i.version=zR++)}function c(l,d){let h=0,u=0,f=0,g=0,S=0,m=0;const p=d.matrixWorldInverse;for(let _=0,y=l.length;_<y;_++){const E=l[_];if(E.isSunLight){const M=i.sun[h];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(p),h++}else if(E.isDirectionalLight){const M=i.directional[u];M.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),u++}else if(E.isSpotLight){const M=i.spot[g];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),M.direction.setFromMatrixPosition(E.matrixWorld),r.setFromMatrixPosition(E.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(p),g++}else if(E.isRectAreaLight){const M=i.rectArea[S];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),a.identity(),s.copy(E.matrixWorld),s.premultiply(p),a.extractRotation(s),M.halfWidth.set(E.width*.5,0,0),M.halfHeight.set(0,E.height*.5,0),M.halfWidth.applyMatrix4(a),M.halfHeight.applyMatrix4(a),S++}else if(E.isPointLight){const M=i.point[f];M.position.setFromMatrixPosition(E.matrixWorld),M.position.applyMatrix4(p),f++}else if(E.isHemisphereLight){const M=i.hemi[m];M.direction.setFromMatrixPosition(E.matrixWorld),M.direction.transformDirection(p),m++}}}return{setup:o,setupView:c,state:i}}function B0(t){const e=new GR(t),n=[],i=[],r=[];function s(h){d.camera=h,n.length=0,i.length=0,r.length=0}function a(h){h.isLightProbeGrid?r.push(h):n.push(h)}function o(h){i.push(h)}function c(){e.setup(n),r.sort((h,u)=>h.priority-u.priority||h.id-u.id)}function l(h){e.setupView(n,h)}const d={lightsArray:n,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:d,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function VR(t){let e=new WeakMap;function n(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new B0(t),e.set(r,[o])):s>=a.length?(o=new B0(t),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:n,dispose:i}}const WR=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,jR=`uniform sampler2D shadow_pass;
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
}`,XR=[new O(1,0,0),new O(-1,0,0),new O(0,1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1)],$R=[new O(0,-1,0),new O(0,-1,0),new O(0,0,1),new O(0,0,-1),new O(0,-1,0),new O(0,-1,0)],z0=new dt,qa=new O,Vd=new O;function YR(t,e,n){let i=new Ho;const r=new Ne,s=new Ne,a=new Et,o=new nw,c=new iw,l={},d=n.maxTextureSize,h={[Ms]:wn,[wn]:Ms,[qi]:qi},u=new hr({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:WR,fragmentShader:jR}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const g=new xt;g.setAttribute("position",new jn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const S=new zt(g,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=fc;let p=this.type;this.render=function(w,x,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;this.type===WE&&(Fe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=fc);const U=t.getRenderTarget(),C=t.getActiveCubeFace(),F=t.getActiveMipmapLevel(),G=t.state;G.setBlending(pa),G.buffers.depth.getReversed()===!0?G.buffers.color.setClear(0,0,0,0):G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const B=p!==this.type;B&&x.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(V=>V.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,V=w.length;N<V;N++){const q=w[N],P=q.shadow;if(P===void 0){Fe("WebGLShadowMap:",q,"has no shadow.");continue}if(P.autoUpdate===!1&&P.needsUpdate===!1)continue;r.copy(P.mapSize);const L=P.getFrameExtents();r.multiply(L),s.copy(P.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/L.x),r.x=s.x*L.x,P.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/L.y),r.y=s.y*L.y,P.mapSize.y=s.y));const I=t.state.buffers.depth.getReversed();if(P.camera._reversedDepth=I,P.map===null||B===!0){if(P.map!==null&&(P.map.depthTexture!==null&&(P.map.depthTexture.dispose(),P.map.depthTexture=null),P.map.dispose()),this.type===no){if(q.isPointLight){Fe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}P.map=new Ii(r.x,r.y,{format:Es,type:Fi,minFilter:Ln,magFilter:Ln,generateMipmaps:!1}),P.map.texture.name=q.name+".shadowMap",P.map.depthTexture=new Ta(r.x,r.y,Pi),P.map.depthTexture.name=q.name+".shadowMapDepth",P.map.depthTexture.format=$r,P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=tn,P.map.depthTexture.magFilter=tn}else q.isPointLight?(P.map=new Kp(r.x),P.map.depthTexture=new nS(r.x,Ui)):(P.map=new Ii(r.x,r.y),P.map.depthTexture=new Ta(r.x,r.y,Ui)),P.map.depthTexture.name=q.name+".shadowMap",P.map.depthTexture.format=$r,this.type===fc?(P.map.depthTexture.compareFunction=I?Wx:Vx,P.map.depthTexture.minFilter=Ln,P.map.depthTexture.magFilter=Ln):(P.map.depthTexture.compareFunction=null,P.map.depthTexture.minFilter=tn,P.map.depthTexture.magFilter=tn);P.camera.updateProjectionMatrix()}P.map.isWebGLCubeRenderTarget!==!0&&(P.map.width!==r.x||P.map.height!==r.y)&&P.map.setSize(r.x,r.y);const z=P.map.isWebGLCubeRenderTarget?6:P.getViewportCount();q.isPointLight!==!0&&P.updateMatrices(q,T);const Z=P.camera.layers.mask&4294967294?P.camera.layers:T.layers;for(let ie=0;ie<z;ie++){const Ee=P.getCamera(ie);if(q.isPointLight){const K=P.camera,le=P.matrix,ge=q.distance||K.far;ge!==K.far&&(K.far=ge,K.updateProjectionMatrix()),qa.setFromMatrixPosition(q.matrixWorld),K.position.copy(qa),Vd.copy(K.position),Vd.add(XR[ie]),K.up.copy($R[ie]),K.lookAt(Vd),K.updateMatrixWorld(),le.makeTranslation(-qa.x,-qa.y,-qa.z),z0.multiplyMatrices(K.projectionMatrix,K.matrixWorldInverse),P._frustum.setFromProjectionMatrix(z0,K.coordinateSystem,K.reversedDepth)}if(P.map.isWebGLCubeRenderTarget)t.setRenderTarget(P.map,ie),t.clear();else{ie===0&&(t.setRenderTarget(P.map),t.clear());const K=P.getViewport(ie);a.set(s.x*K.x,s.y*K.y,s.x*K.z,s.y*K.w),G.viewport(a)}i=P.getFrustum(ie),E(x,T,Ee,q,Z,this.type)}P.isPointLightShadow!==!0&&this.type===no&&_(P,T),P.needsUpdate=!1}p=this.type,m.needsUpdate=!1,t.setRenderTarget(U,C,F)};function _(w,x){const T=e.update(S);u.defines.VSM_SAMPLES!==w.blurSamples&&(u.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null?w.mapPass=new Ii(r.x,r.y,{format:Es,type:Fi}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),u.uniforms.shadow_pass.value=w.map.depthTexture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,t.setRenderTarget(w.mapPass),t.clear(),t.renderBufferDirect(x,null,T,u,S,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value.set(w.map.width,w.map.height),f.uniforms.radius.value=w.radius,t.setRenderTarget(w.map),t.clear(),t.renderBufferDirect(x,null,T,f,S,null)}function y(w,x,T,U){let C=null;const F=T.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(F!==void 0)C=F;else if(C=T.isPointLight===!0?c:o,t.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){const G=C.uuid,B=x.uuid;let N=l[G];N===void 0&&(N={},l[G]=N);let V=N[B];V===void 0&&(V=C.clone(),N[B]=V,x.addEventListener("dispose",M)),C=V}if(C.visible=x.visible,C.wireframe=x.wireframe,U===no?C.side=x.shadowSide!==null?x.shadowSide:x.side:C.side=x.shadowSide!==null?x.shadowSide:h[x.side],C.alphaMap=x.alphaMap,C.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,C.map=x.map,C.clipShadows=x.clipShadows,C.clippingPlanes=x.clippingPlanes,C.clipIntersection=x.clipIntersection,C.displacementMap=x.displacementMap,C.displacementScale=x.displacementScale,C.displacementBias=x.displacementBias,C.wireframeLinewidth=x.wireframeLinewidth,C.linewidth=x.linewidth,T.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const G=t.properties.get(C);G.light=T}return C}function E(w,x,T,U,C,F){if(w.visible===!1)return;if(w.layers.test(C)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&F===no)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,w.matrixWorld);const N=e.update(w),V=w.material;if(Array.isArray(V)){const q=N.groups;for(let P=0,L=q.length;P<L;P++){const I=q[P],z=V[I.materialIndex];if(z&&z.visible){const Z=y(w,z,U,F);w.onBeforeShadow(t,w,x,T,N,Z,I),t.renderBufferDirect(T,null,N,Z,w,I),w.onAfterShadow(t,w,x,T,N,Z,I)}}}else if(V.visible){const q=y(w,V,U,F);w.onBeforeShadow(t,w,x,T,N,q,null),t.renderBufferDirect(T,null,N,q,w,null),w.onAfterShadow(t,w,x,T,N,q,null)}}const B=w.children;for(let N=0,V=B.length;N<V;N++)E(B[N],x,T,U,C,F)}function M(w){w.target.removeEventListener("dispose",M);for(const T in l){const U=l[T],C=w.target.uuid;C in U&&(U[C].dispose(),delete U[C])}}}function qR(t,e){function n(){let D=!1;const te=new Et;let J=null;const he=new Et(0,0,0,0);return{setMask:function(oe){J!==oe&&!D&&(t.colorMask(oe,oe,oe,oe),J=oe)},setLocked:function(oe){D=oe},setClear:function(oe,ue,Pe,Ve,ae){ae===!0&&(oe*=Ve,ue*=Ve,Pe*=Ve),te.set(oe,ue,Pe,Ve),he.equals(te)===!1&&(t.clearColor(oe,ue,Pe,Ve),he.copy(te))},reset:function(){D=!1,J=null,he.set(-1,0,0,0)}}}function i(){let D=!1,te=!1,J=null,he=null,oe=null;return{setReversed:function(ue){if(te!==ue){const Pe=e.get("EXT_clip_control");ue?Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.ZERO_TO_ONE_EXT):Pe.clipControlEXT(Pe.LOWER_LEFT_EXT,Pe.NEGATIVE_ONE_TO_ONE_EXT),te=ue;const Ve=oe;oe=null,this.setClear(Ve)}},getReversed:function(){return te},setTest:function(ue){ue?Se(t.DEPTH_TEST):He(t.DEPTH_TEST)},setMask:function(ue){J!==ue&&!D&&(t.depthMask(ue),J=ue)},setFunc:function(ue){if(te&&(ue=E1[ue]),he!==ue){switch(ue){case $h:t.depthFunc(t.NEVER);break;case Yh:t.depthFunc(t.ALWAYS);break;case qh:t.depthFunc(t.LESS);break;case Fo:t.depthFunc(t.LEQUAL);break;case Kh:t.depthFunc(t.EQUAL);break;case Zh:t.depthFunc(t.GEQUAL);break;case Jh:t.depthFunc(t.GREATER);break;case Qh:t.depthFunc(t.NOTEQUAL);break;default:t.depthFunc(t.LEQUAL)}he=ue}},setLocked:function(ue){D=ue},setClear:function(ue){oe!==ue&&(oe=ue,te&&(ue=1-ue),t.clearDepth(ue))},reset:function(){D=!1,J=null,he=null,oe=null,te=!1}}}function r(){let D=!1,te=null,J=null,he=null,oe=null,ue=null,Pe=null,Ve=null,ae=null;return{setTest:function(Le){D||(Le?Se(t.STENCIL_TEST):He(t.STENCIL_TEST))},setMask:function(Le){te!==Le&&!D&&(t.stencilMask(Le),te=Le)},setFunc:function(Le,Ge,ve){(J!==Le||he!==Ge||oe!==ve)&&(t.stencilFunc(Le,Ge,ve),J=Le,he=Ge,oe=ve)},setOp:function(Le,Ge,ve){(ue!==Le||Pe!==Ge||Ve!==ve)&&(t.stencilOp(Le,Ge,ve),ue=Le,Pe=Ge,Ve=ve)},setLocked:function(Le){D=Le},setClear:function(Le){ae!==Le&&(t.clearStencil(Le),ae=Le)},reset:function(){D=!1,te=null,J=null,he=null,oe=null,ue=null,Pe=null,Ve=null,ae=null}}}const s=new n,a=new i,o=new r;let c={};const l=new WeakMap;let d={},h={},u={},f=new WeakMap,g=[],S=null,m=!1,p=null,_=null,y=null,E=null,M=null,w=null,x=null,T=new Oe(0,0,0),U=0,C=!1,F=null,G=null,B=null,N=null,V=null;const q=t.getParameter(t.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let P=!1,L=0;const I=t.getParameter(t.VERSION);I.indexOf("WebGL")!==-1?(L=parseFloat(/^WebGL (\d)/.exec(I)[1]),P=L>=1):I.indexOf("OpenGL ES")!==-1&&(L=parseFloat(/^OpenGL ES (\d)/.exec(I)[1]),P=L>=2);let z=null,Z={};const ie=t.getParameter(t.SCISSOR_BOX),Ee=t.getParameter(t.VIEWPORT),K=new Et().fromArray(ie),le=new Et().fromArray(Ee);function ge(D,te,J,he){const oe=new Uint8Array(4),ue=t.createTexture();t.bindTexture(D,ue),t.texParameteri(D,t.TEXTURE_MIN_FILTER,t.NEAREST),t.texParameteri(D,t.TEXTURE_MAG_FILTER,t.NEAREST);for(let Pe=0;Pe<J;Pe++)D===t.TEXTURE_3D||D===t.TEXTURE_2D_ARRAY?t.texImage3D(te,0,t.RGBA,1,1,he,0,t.RGBA,t.UNSIGNED_BYTE,oe):t.texImage2D(te+Pe,0,t.RGBA,1,1,0,t.RGBA,t.UNSIGNED_BYTE,oe);return ue}const Ce={};Ce[t.TEXTURE_2D]=ge(t.TEXTURE_2D,t.TEXTURE_2D,1),Ce[t.TEXTURE_CUBE_MAP]=ge(t.TEXTURE_CUBE_MAP,t.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ce[t.TEXTURE_2D_ARRAY]=ge(t.TEXTURE_2D_ARRAY,t.TEXTURE_2D_ARRAY,1,1),Ce[t.TEXTURE_3D]=ge(t.TEXTURE_3D,t.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),Se(t.DEPTH_TEST),a.setFunc(Fo),bn(!1),St(Lg),Se(t.CULL_FACE),Jt(pa);function Se(D){d[D]!==!0&&(t.enable(D),d[D]=!0)}function He(D){d[D]!==!1&&(t.disable(D),d[D]=!1)}function Pt(D,te){return u[D]!==te?(t.bindFramebuffer(D,te),u[D]=te,D===t.DRAW_FRAMEBUFFER&&(u[t.FRAMEBUFFER]=te),D===t.FRAMEBUFFER&&(u[t.DRAW_FRAMEBUFFER]=te),!0):!1}function Ue(D,te){let J=g,he=!1;if(D){J=f.get(te),J===void 0&&(J=[],f.set(te,J));const oe=D.textures;if(J.length!==oe.length||J[0]!==t.COLOR_ATTACHMENT0){for(let ue=0,Pe=oe.length;ue<Pe;ue++)J[ue]=t.COLOR_ATTACHMENT0+ue;J.length=oe.length,he=!0}}else J[0]!==t.BACK&&(J[0]=t.BACK,he=!0);he&&t.drawBuffers(J)}function nt(D){return S!==D?(t.useProgram(D),S=D,!0):!1}const ot={[Xs]:t.FUNC_ADD,[XE]:t.FUNC_SUBTRACT,[$E]:t.FUNC_REVERSE_SUBTRACT};ot[YE]=t.MIN,ot[qE]=t.MAX;const $e={[KE]:t.ZERO,[ZE]:t.ONE,[JE]:t.SRC_COLOR,[bx]:t.SRC_ALPHA,[r1]:t.SRC_ALPHA_SATURATE,[n1]:t.DST_COLOR,[e1]:t.DST_ALPHA,[QE]:t.ONE_MINUS_SRC_COLOR,[Rx]:t.ONE_MINUS_SRC_ALPHA,[i1]:t.ONE_MINUS_DST_COLOR,[t1]:t.ONE_MINUS_DST_ALPHA,[s1]:t.CONSTANT_COLOR,[a1]:t.ONE_MINUS_CONSTANT_COLOR,[o1]:t.CONSTANT_ALPHA,[l1]:t.ONE_MINUS_CONSTANT_ALPHA};function Jt(D,te,J,he,oe,ue,Pe,Ve,ae,Le){if(D===pa){m===!0&&(He(t.BLEND),m=!1);return}if(m===!1&&(Se(t.BLEND),m=!0),D!==jE){if(D!==p||Le!==C){if((_!==Xs||M!==Xs)&&(t.blendEquation(t.FUNC_ADD),_=Xs,M=Xs),Le)switch(D){case po:t.blendFuncSeparate(t.ONE,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Xh:t.blendFunc(t.ONE,t.ONE);break;case Dg:t.blendFuncSeparate(t.ZERO,t.ONE_MINUS_SRC_COLOR,t.ZERO,t.ONE);break;case Ig:t.blendFuncSeparate(t.DST_COLOR,t.ONE_MINUS_SRC_ALPHA,t.ZERO,t.ONE);break;default:Je("WebGLState: Invalid blending: ",D);break}else switch(D){case po:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE_MINUS_SRC_ALPHA,t.ONE,t.ONE_MINUS_SRC_ALPHA);break;case Xh:t.blendFuncSeparate(t.SRC_ALPHA,t.ONE,t.ONE,t.ONE);break;case Dg:Je("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Ig:Je("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Je("WebGLState: Invalid blending: ",D);break}y=null,E=null,w=null,x=null,T.set(0,0,0),U=0,p=D,C=Le}return}oe=oe||te,ue=ue||J,Pe=Pe||he,(te!==_||oe!==M)&&(t.blendEquationSeparate(ot[te],ot[oe]),_=te,M=oe),(J!==y||he!==E||ue!==w||Pe!==x)&&(t.blendFuncSeparate($e[J],$e[he],$e[ue],$e[Pe]),y=J,E=he,w=ue,x=Pe),(Ve.equals(T)===!1||ae!==U)&&(t.blendColor(Ve.r,Ve.g,Ve.b,ae),T.copy(Ve),U=ae),p=D,C=!1}function It(D,te){D.side===qi?He(t.CULL_FACE):Se(t.CULL_FACE);let J=D.side===wn;te&&(J=!J),bn(J),D.blending===po&&D.transparent===!1?Jt(pa):Jt(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),s.setMask(D.colorWrite);const he=D.stencilWrite;o.setTest(he),he&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),Vt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?Se(t.SAMPLE_ALPHA_TO_COVERAGE):He(t.SAMPLE_ALPHA_TO_COVERAGE)}function bn(D){F!==D&&(D?t.frontFace(t.CW):t.frontFace(t.CCW),F=D)}function St(D){D!==GE?(Se(t.CULL_FACE),D!==G&&(D===Lg?t.cullFace(t.BACK):D===VE?t.cullFace(t.FRONT):t.cullFace(t.FRONT_AND_BACK))):He(t.CULL_FACE),G=D}function Mi(D){D!==B&&(P&&t.lineWidth(D),B=D)}function Vt(D,te,J){D?(Se(t.POLYGON_OFFSET_FILL),(N!==te||V!==J)&&(N=te,V=J,a.getReversed()&&(te=-te,J=-J),t.polygonOffset(te,J))):He(t.POLYGON_OFFSET_FILL)}function qn(D){D?Se(t.SCISSOR_TEST):He(t.SCISSOR_TEST)}function Kn(D){D===void 0&&(D=t.TEXTURE0+q-1),z!==D&&(t.activeTexture(D),z=D)}function Zn(D,te,J){J===void 0&&(z===null?J=t.TEXTURE0+q-1:J=z);let he=Z[J];he===void 0&&(he={type:void 0,texture:void 0},Z[J]=he),(he.type!==D||he.texture!==te)&&(z!==J&&(t.activeTexture(J),z=J),t.bindTexture(D,te||Ce[D]),he.type=D,he.texture=te)}function H(){const D=Z[z];D!==void 0&&D.type!==void 0&&(t.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Jn(){try{t.compressedTexImage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function gt(){try{t.compressedTexImage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function _t(){try{t.texSubImage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function _e(){try{t.texSubImage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function Ut(){try{t.compressedTexSubImage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function De(){try{t.compressedTexSubImage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function ke(){try{t.texStorage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function R(){try{t.texStorage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function A(){try{t.texImage2D(...arguments)}catch(D){Je("WebGLState:",D)}}function X(){try{t.texImage3D(...arguments)}catch(D){Je("WebGLState:",D)}}function re(D){return h[D]!==void 0?h[D]:t.getParameter(D)}function ne(D,te){h[D]!==te&&(t.pixelStorei(D,te),h[D]=te)}function ce(D){K.equals(D)===!1&&(t.scissor(D.x,D.y,D.z,D.w),K.copy(D))}function pe(D){le.equals(D)===!1&&(t.viewport(D.x,D.y,D.z,D.w),le.copy(D))}function Q(D,te){let J=l.get(te);J===void 0&&(J=new WeakMap,l.set(te,J));let he=J.get(D);he===void 0&&(he=t.getUniformBlockIndex(te,D.name),t.uniformBlockBinding(te,he,he),J.set(D,he))}function ee(D,te,J){const oe=l.get(te).get(D);c[oe]!==J&&(t.bindBufferBase(t.UNIFORM_BUFFER,oe,J),c[oe]=J)}function de(){t.disable(t.BLEND),t.disable(t.CULL_FACE),t.disable(t.DEPTH_TEST),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SCISSOR_TEST),t.disable(t.STENCIL_TEST),t.disable(t.SAMPLE_ALPHA_TO_COVERAGE),t.blendEquation(t.FUNC_ADD),t.blendFunc(t.ONE,t.ZERO),t.blendFuncSeparate(t.ONE,t.ZERO,t.ONE,t.ZERO),t.blendColor(0,0,0,0),t.colorMask(!0,!0,!0,!0),t.clearColor(0,0,0,0),t.depthMask(!0),t.depthFunc(t.LESS),a.setReversed(!1),t.clearDepth(1),t.stencilMask(4294967295),t.stencilFunc(t.ALWAYS,0,4294967295),t.stencilOp(t.KEEP,t.KEEP,t.KEEP),t.clearStencil(0),t.cullFace(t.BACK),t.frontFace(t.CCW),t.polygonOffset(0,0),t.activeTexture(t.TEXTURE0),t.bindFramebuffer(t.FRAMEBUFFER,null),t.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),t.bindFramebuffer(t.READ_FRAMEBUFFER,null),t.useProgram(null),t.lineWidth(1),t.scissor(0,0,t.canvas.width,t.canvas.height),t.viewport(0,0,t.canvas.width,t.canvas.height),t.pixelStorei(t.PACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_ALIGNMENT,4),t.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,!1),t.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),t.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,t.BROWSER_DEFAULT_WEBGL),t.pixelStorei(t.PACK_ROW_LENGTH,0),t.pixelStorei(t.PACK_SKIP_PIXELS,0),t.pixelStorei(t.PACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_ROW_LENGTH,0),t.pixelStorei(t.UNPACK_IMAGE_HEIGHT,0),t.pixelStorei(t.UNPACK_SKIP_PIXELS,0),t.pixelStorei(t.UNPACK_SKIP_ROWS,0),t.pixelStorei(t.UNPACK_SKIP_IMAGES,0),d={},h={},z=null,Z={},u={},c={},f=new WeakMap,g=[],S=null,m=!1,p=null,_=null,y=null,E=null,M=null,w=null,x=null,T=new Oe(0,0,0),U=0,C=!1,F=null,G=null,B=null,N=null,V=null,K.set(0,0,t.canvas.width,t.canvas.height),le.set(0,0,t.canvas.width,t.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:Se,disable:He,bindFramebuffer:Pt,drawBuffers:Ue,useProgram:nt,setBlending:Jt,setMaterial:It,setFlipSided:bn,setCullFace:St,setLineWidth:Mi,setPolygonOffset:Vt,setScissorTest:qn,activeTexture:Kn,bindTexture:Zn,unbindTexture:H,compressedTexImage2D:Jn,compressedTexImage3D:gt,texImage2D:A,texImage3D:X,pixelStorei:ne,getParameter:re,updateUBOMapping:Q,uniformBlockBinding:ee,texStorage2D:ke,texStorage3D:R,texSubImage2D:_t,texSubImage3D:_e,compressedTexSubImage2D:Ut,compressedTexSubImage3D:De,scissor:ce,viewport:pe,reset:de}}function KR(t,e,n,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ne,d=new WeakMap,h=new Set;let u;const f=new WeakMap,g=new Set,S=new FinalizationRegistry(R=>g.delete(R));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(R,A){return m?new OffscreenCanvas(R,A):qc("canvas")}function _(R,A,X){let re=1;const ne=ke(R);if((ne.width>X||ne.height>X)&&(re=X/Math.max(ne.width,ne.height)),re<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){const ce=Math.floor(re*ne.width),pe=Math.floor(re*ne.height);u===void 0&&(u=p(ce,pe));const Q=A?p(ce,pe):u;return Q.width=ce,Q.height=pe,Q.getContext("2d").drawImage(R,0,0,ce,pe),Fe("WebGLRenderer: Texture has been resized from ("+ne.width+"x"+ne.height+") to ("+ce+"x"+pe+")."),Q}else return"data"in R&&Fe("WebGLRenderer: Image in DataTexture is too big ("+ne.width+"x"+ne.height+")."),R;return R}function y(R){return R.generateMipmaps}function E(R){t.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?t.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?t.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?t.TEXTURE_2D_ARRAY:t.TEXTURE_2D}function w(R,A,X,re,ne,ce=!1){if(R!==null){if(t[R]!==void 0)return t[R];Fe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let pe;re&&(pe=e.get("EXT_texture_norm16"),pe||Fe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let Q=A;if(A===t.RED&&(X===t.FLOAT&&(Q=t.R32F),X===t.HALF_FLOAT&&(Q=t.R16F),X===t.UNSIGNED_BYTE&&(Q=t.R8),X===t.UNSIGNED_SHORT&&pe&&(Q=pe.R16_EXT),X===t.SHORT&&pe&&(Q=pe.R16_SNORM_EXT)),A===t.RED_INTEGER&&(X===t.UNSIGNED_BYTE&&(Q=t.R8UI),X===t.UNSIGNED_SHORT&&(Q=t.R16UI),X===t.UNSIGNED_INT&&(Q=t.R32UI),X===t.BYTE&&(Q=t.R8I),X===t.SHORT&&(Q=t.R16I),X===t.INT&&(Q=t.R32I)),A===t.RG&&(X===t.FLOAT&&(Q=t.RG32F),X===t.HALF_FLOAT&&(Q=t.RG16F),X===t.UNSIGNED_BYTE&&(Q=t.RG8),X===t.UNSIGNED_SHORT&&pe&&(Q=pe.RG16_EXT),X===t.SHORT&&pe&&(Q=pe.RG16_SNORM_EXT)),A===t.RG_INTEGER&&(X===t.UNSIGNED_BYTE&&(Q=t.RG8UI),X===t.UNSIGNED_SHORT&&(Q=t.RG16UI),X===t.UNSIGNED_INT&&(Q=t.RG32UI),X===t.BYTE&&(Q=t.RG8I),X===t.SHORT&&(Q=t.RG16I),X===t.INT&&(Q=t.RG32I)),A===t.RGB_INTEGER&&(X===t.UNSIGNED_BYTE&&(Q=t.RGB8UI),X===t.UNSIGNED_SHORT&&(Q=t.RGB16UI),X===t.UNSIGNED_INT&&(Q=t.RGB32UI),X===t.BYTE&&(Q=t.RGB8I),X===t.SHORT&&(Q=t.RGB16I),X===t.INT&&(Q=t.RGB32I)),A===t.RGBA_INTEGER&&(X===t.UNSIGNED_BYTE&&(Q=t.RGBA8UI),X===t.UNSIGNED_SHORT&&(Q=t.RGBA16UI),X===t.UNSIGNED_INT&&(Q=t.RGBA32UI),X===t.BYTE&&(Q=t.RGBA8I),X===t.SHORT&&(Q=t.RGBA16I),X===t.INT&&(Q=t.RGBA32I)),A===t.RGB&&(X===t.UNSIGNED_SHORT&&pe&&(Q=pe.RGB16_EXT),X===t.SHORT&&pe&&(Q=pe.RGB16_SNORM_EXT),X===t.UNSIGNED_INT_5_9_9_9_REV&&(Q=t.RGB9_E5),X===t.UNSIGNED_INT_10F_11F_11F_REV&&(Q=t.R11F_G11F_B10F)),A===t.RGBA){const ee=ce?Yc:Ke.getTransfer(ne);X===t.FLOAT&&(Q=t.RGBA32F),X===t.HALF_FLOAT&&(Q=t.RGBA16F),X===t.UNSIGNED_BYTE&&(Q=ee===rt?t.SRGB8_ALPHA8:t.RGBA8),X===t.UNSIGNED_SHORT&&pe&&(Q=pe.RGBA16_EXT),X===t.SHORT&&pe&&(Q=pe.RGBA16_SNORM_EXT),X===t.UNSIGNED_SHORT_4_4_4_4&&(Q=t.RGBA4),X===t.UNSIGNED_SHORT_5_5_5_1&&(Q=t.RGB5_A1)}return(Q===t.R16F||Q===t.R32F||Q===t.RG16F||Q===t.RG32F||Q===t.RGBA16F||Q===t.RGBA32F)&&e.get("EXT_color_buffer_float"),Q}function x(R,A){let X;return R?A===null||A===Ui||A===wa?X=t.DEPTH24_STENCIL8:A===Pi?X=t.DEPTH32F_STENCIL8:A===ko&&(X=t.DEPTH24_STENCIL8,Fe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Ui||A===wa?X=t.DEPTH_COMPONENT24:A===Pi?X=t.DEPTH_COMPONENT32F:A===ko&&(X=t.DEPTH_COMPONENT16),X}function T(R,A){return y(R)===!0||R.isFramebufferTexture&&R.minFilter!==tn&&R.minFilter!==Ln?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function U(R){const A=new WeakRef(R);i.get(R).__ref=A,g.add(A),S.register(R,A,A)}function C(R){const A=i.get(R).__ref;A!==void 0&&(g.delete(A),S.unregister(A))}function F(R){B(R.target)}function G(R){N(R.target)}function B(R){R.removeEventListener("dispose",F),C(R),q(R),R.isVideoTexture&&d.delete(R),R.isHTMLTexture&&h.delete(R)}function N(R){R.removeEventListener("dispose",G),C(R),L(R)}function V(){for(const R of g){const A=R.deref();A!==void 0&&(A.isRenderTarget===!0?N(A):B(A))}g.clear(),h.clear()}function q(R){const A=i.get(R);if(A.__webglInit===void 0)return;const X=R.source,re=f.get(X);if(re){const ne=re[A.__cacheKey];ne.usedTimes--,ne.usedTimes===0&&P(R),Object.keys(re).length===0&&f.delete(X)}i.remove(R)}function P(R){const A=i.get(R);t.deleteTexture(A.__webglTexture);const X=R.source,re=f.get(X);delete re[A.__cacheKey],a.memory.textures--}function L(R){const A=i.get(R);A.__depthDisposeCallback&&A.__depthDisposeCallback();const X=R.depthTexture;if(X&&X.renderTarget===R&&B(X),R.isWebGLCubeRenderTarget)for(let ne=0;ne<6;ne++){if(Array.isArray(A.__webglFramebuffer[ne]))for(let ce=0;ce<A.__webglFramebuffer[ne].length;ce++)t.deleteFramebuffer(A.__webglFramebuffer[ne][ce]);else t.deleteFramebuffer(A.__webglFramebuffer[ne]);A.__webglDepthbuffer&&t.deleteRenderbuffer(A.__webglDepthbuffer[ne])}else{if(Array.isArray(A.__webglFramebuffer))for(let ne=0;ne<A.__webglFramebuffer.length;ne++)t.deleteFramebuffer(A.__webglFramebuffer[ne]);else t.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&t.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&t.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let ne=0;ne<A.__webglColorRenderbuffer.length;ne++)A.__webglColorRenderbuffer[ne]&&t.deleteRenderbuffer(A.__webglColorRenderbuffer[ne]);A.__webglDepthRenderbuffer&&t.deleteRenderbuffer(A.__webglDepthRenderbuffer)}const re=R.textures;for(let ne=0,ce=re.length;ne<ce;ne++){const pe=i.get(re[ne]);pe.__webglTexture&&(t.deleteTexture(pe.__webglTexture),a.memory.textures--),i.remove(re[ne])}i.remove(R)}let I=0;function z(){I=0}function Z(){return I}function ie(R){I=R}function Ee(){const R=I;return R>=r.maxTextures&&Fe("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+r.maxTextures),I+=1,R}function K(R){const A=[];return A.push(R.wrapS),A.push(R.wrapT),A.push(R.wrapR||0),A.push(R.magFilter),A.push(R.minFilter),A.push(R.anisotropy),A.push(R.internalFormat),A.push(R.format),A.push(R.type),A.push(R.generateMipmaps),A.push(R.mipmapsAutoUpdate),A.push(R.premultiplyAlpha),A.push(R.flipY),A.push(R.unpackAlignment),A.push(R.colorSpace),A.join()}function le(R,A){const X=i.get(R);if(R.isVideoTexture&&Ut(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&X.__version!==R.version){const re=R.image;if(re===null)Fe("WebGLRenderer: Texture marked for update but no image data found.");else if(re.complete===!1)Fe("WebGLRenderer: Texture marked for update but image is incomplete");else{It(X,R,A);return}}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D,X.__webglTexture,t.TEXTURE0+A)}function ge(R,A){const X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){It(X,R,A);return}else R.isExternalTexture&&(X.__webglTexture=R.sourceTexture?R.sourceTexture:null);n.bindTexture(t.TEXTURE_2D_ARRAY,X.__webglTexture,t.TEXTURE0+A)}function Ce(R,A){const X=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&X.__version!==R.version){It(X,R,A);return}n.bindTexture(t.TEXTURE_3D,X.__webglTexture,t.TEXTURE0+A)}function Se(R,A){const X=i.get(R);if(R.version>0&&X.__version!==R.version){bn(X,R,A);return}n.bindTexture(t.TEXTURE_CUBE_MAP,X.__webglTexture,t.TEXTURE0+A)}const He={[ef]:t.REPEAT,[er]:t.CLAMP_TO_EDGE,[tf]:t.MIRRORED_REPEAT},Pt={[tn]:t.NEAREST,[d1]:t.NEAREST_MIPMAP_NEAREST,[_l]:t.NEAREST_MIPMAP_LINEAR,[Ln]:t.LINEAR,[fd]:t.LINEAR_MIPMAP_NEAREST,[Lr]:t.LINEAR_MIPMAP_LINEAR},Ue={[m1]:t.NEVER,[jx]:t.ALWAYS,[g1]:t.LESS,[Vx]:t.LEQUAL,[_1]:t.EQUAL,[Wx]:t.GEQUAL,[v1]:t.GREATER,[x1]:t.NOTEQUAL};function nt(R,A){if(A.type===Pi&&e.has("OES_texture_float_linear")===!1&&(A.magFilter===Ln||A.magFilter===fd||A.magFilter===_l||A.magFilter===Lr||A.minFilter===Ln||A.minFilter===fd||A.minFilter===_l||A.minFilter===Lr)&&Fe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),t.texParameteri(R,t.TEXTURE_WRAP_S,He[A.wrapS]),t.texParameteri(R,t.TEXTURE_WRAP_T,He[A.wrapT]),(R===t.TEXTURE_3D||R===t.TEXTURE_2D_ARRAY)&&t.texParameteri(R,t.TEXTURE_WRAP_R,He[A.wrapR]),t.texParameteri(R,t.TEXTURE_MAG_FILTER,Pt[A.magFilter]),t.texParameteri(R,t.TEXTURE_MIN_FILTER,Pt[A.minFilter]),A.compareFunction&&(t.texParameteri(R,t.TEXTURE_COMPARE_MODE,t.COMPARE_REF_TO_TEXTURE),t.texParameteri(R,t.TEXTURE_COMPARE_FUNC,Ue[A.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===tn||A.minFilter!==_l&&A.minFilter!==Lr||A.type===Pi&&e.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){const X=e.get("EXT_texture_filter_anisotropic");t.texParameterf(R,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,r.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function ot(R,A){let X=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",F),U(A));const re=A.source;let ne=f.get(re);ne===void 0&&(ne={},f.set(re,ne));const ce=K(A);if(ce!==R.__cacheKey){ne[ce]===void 0&&(ne[ce]={texture:t.createTexture(),usedTimes:0},a.memory.textures++,X=!0),ne[ce].usedTimes++;const pe=ne[R.__cacheKey];pe!==void 0&&(ne[R.__cacheKey].usedTimes--,pe.usedTimes===0&&P(A)),R.__cacheKey=ce,R.__webglTexture=ne[ce].texture}return X}function $e(R,A,X){return Math.floor(Math.floor(R/X)/A)}function Jt(R,A,X,re){const ce=R.updateRanges;if(ce.length===0)n.texSubImage2D(t.TEXTURE_2D,0,0,0,A.width,A.height,X,re,A.data);else{ce.sort((D,te)=>D.start-te.start);let pe=0;for(let D=1;D<ce.length;D++){const te=ce[pe],J=ce[D],he=te.start+te.count,oe=$e(J.start,A.width,4),ue=$e(te.start,A.width,4);J.start<=he+1&&oe===ue&&$e(J.start+J.count-1,A.width,4)===oe?te.count=Math.max(te.count,J.start+J.count-te.start):(++pe,ce[pe]=J)}ce.length=pe+1;const Q=n.getParameter(t.UNPACK_ROW_LENGTH),ee=n.getParameter(t.UNPACK_SKIP_PIXELS),de=n.getParameter(t.UNPACK_SKIP_ROWS);n.pixelStorei(t.UNPACK_ROW_LENGTH,A.width);for(let D=0,te=ce.length;D<te;D++){const J=ce[D],he=Math.floor(J.start/4),oe=Math.ceil(J.count/4),ue=he%A.width,Pe=Math.floor(he/A.width),Ve=oe,ae=1;n.pixelStorei(t.UNPACK_SKIP_PIXELS,ue),n.pixelStorei(t.UNPACK_SKIP_ROWS,Pe),n.texSubImage2D(t.TEXTURE_2D,0,ue,Pe,Ve,ae,X,re,A.data)}R.clearUpdateRanges(),n.pixelStorei(t.UNPACK_ROW_LENGTH,Q),n.pixelStorei(t.UNPACK_SKIP_PIXELS,ee),n.pixelStorei(t.UNPACK_SKIP_ROWS,de)}}function It(R,A,X){let re=t.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(re=t.TEXTURE_2D_ARRAY),A.isData3DTexture&&(re=t.TEXTURE_3D);const ne=ot(R,A),ce=A.source;n.bindTexture(re,R.__webglTexture,t.TEXTURE0+X);const pe=i.get(ce);if(ce.version!==pe.__version||ne===!0){if(n.activeTexture(t.TEXTURE0+X),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){const ae=Ke.getPrimaries(Ke.workingColorSpace),Le=A.colorSpace===Rr?null:Ke.getPrimaries(A.colorSpace),Ge=A.colorSpace===Rr||ae===Le?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ge)}n.pixelStorei(t.UNPACK_ALIGNMENT,A.unpackAlignment);let ee=_(A.image,!1,r.maxTextureSize);ee=De(A,ee);const de=s.convert(A.format,A.colorSpace),D=s.convert(A.type);let te=w(A.internalFormat,de,D,A.normalized,A.colorSpace,A.isVideoTexture);nt(re,A);let J;const he=A.mipmaps,oe=A.isVideoTexture!==!0,ue=pe.__version===void 0||ne===!0,Pe=ce.dataReady,Ve=T(A,ee);if(A.isDepthTexture)te=x(A.format===Dr,A.type),ue&&(oe?n.texStorage2D(t.TEXTURE_2D,1,te,ee.width,ee.height):n.texImage2D(t.TEXTURE_2D,0,te,ee.width,ee.height,0,de,D,null));else if(A.isDataTexture)if(he.length>0){oe&&ue&&n.texStorage2D(t.TEXTURE_2D,Ve,te,he[0].width,he[0].height);for(let ae=0,Le=he.length;ae<Le;ae++)J=he[ae],oe?Pe&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,J.width,J.height,de,D,J.data):n.texImage2D(t.TEXTURE_2D,ae,te,J.width,J.height,0,de,D,J.data);A.generateMipmaps=!1}else oe?(ue&&n.texStorage2D(t.TEXTURE_2D,Ve,te,ee.width,ee.height),Pe&&Jt(A,ee,de,D)):n.texImage2D(t.TEXTURE_2D,0,te,ee.width,ee.height,0,de,D,ee.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){oe&&ue&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ve,te,he[0].width,he[0].height,ee.depth);for(let ae=0,Le=he.length;ae<Le;ae++)if(J=he[ae],A.format!==Ni)if(de!==null)if(oe){if(Pe)if(A.layerUpdates.size>0){const Ge=x0(J.width,J.height,A.format,A.type);for(const ve of A.layerUpdates){const it=J.data.subarray(ve*Ge/J.data.BYTES_PER_ELEMENT,(ve+1)*Ge/J.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,ve,J.width,J.height,1,de,it)}}else n.compressedTexSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,J.width,J.height,ee.depth,de,J.data)}else n.compressedTexImage3D(t.TEXTURE_2D_ARRAY,ae,te,J.width,J.height,ee.depth,0,J.data,0,0);else Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else oe?Pe&&n.texSubImage3D(t.TEXTURE_2D_ARRAY,ae,0,0,0,J.width,J.height,ee.depth,de,D,J.data):n.texImage3D(t.TEXTURE_2D_ARRAY,ae,te,J.width,J.height,ee.depth,0,de,D,J.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{oe&&ue&&n.texStorage2D(t.TEXTURE_2D,Ve,te,he[0].width,he[0].height);for(let ae=0,Le=he.length;ae<Le;ae++)J=he[ae],A.format!==Ni?de!==null?oe?Pe&&n.compressedTexSubImage2D(t.TEXTURE_2D,ae,0,0,J.width,J.height,de,J.data):n.compressedTexImage2D(t.TEXTURE_2D,ae,te,J.width,J.height,0,J.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):oe?Pe&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,J.width,J.height,de,D,J.data):n.texImage2D(t.TEXTURE_2D,ae,te,J.width,J.height,0,de,D,J.data)}else if(A.isDataArrayTexture)if(oe){if(ue&&n.texStorage3D(t.TEXTURE_2D_ARRAY,Ve,te,ee.width,ee.height,ee.depth),Pe)if(A.layerUpdates.size>0){const ae=x0(ee.width,ee.height,A.format,A.type);for(const Le of A.layerUpdates){const Ge=ee.data.subarray(Le*ae/ee.data.BYTES_PER_ELEMENT,(Le+1)*ae/ee.data.BYTES_PER_ELEMENT);n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,Le,ee.width,ee.height,1,de,D,Ge)}A.clearLayerUpdates()}else n.texSubImage3D(t.TEXTURE_2D_ARRAY,0,0,0,0,ee.width,ee.height,ee.depth,de,D,ee.data)}else n.texImage3D(t.TEXTURE_2D_ARRAY,0,te,ee.width,ee.height,ee.depth,0,de,D,ee.data);else if(A.isData3DTexture)oe?(ue&&n.texStorage3D(t.TEXTURE_3D,Ve,te,ee.width,ee.height,ee.depth),Pe&&n.texSubImage3D(t.TEXTURE_3D,0,0,0,0,ee.width,ee.height,ee.depth,de,D,ee.data)):n.texImage3D(t.TEXTURE_3D,0,te,ee.width,ee.height,ee.depth,0,de,D,ee.data);else if(A.isFramebufferTexture){if(ue)if(oe)n.texStorage2D(t.TEXTURE_2D,Ve,te,ee.width,ee.height);else{let ae=ee.width,Le=ee.height;for(let Ge=0;Ge<Ve;Ge++)n.texImage2D(t.TEXTURE_2D,Ge,te,ae,Le,0,de,D,null),ae>>=1,Le>>=1}}else if(A.isHTMLTexture){if("texElementImage2D"in t){const ae=t.canvas;if(ae.hasAttribute("layoutsubtree")||ae.setAttribute("layoutsubtree","true"),ee.parentNode!==ae){ae.appendChild(ee),h.add(A),ae.onpaint=Le=>{const Ge=Le.changedElements;for(const ve of h)Ge.includes(ve.image)&&(ve.needsUpdate=!0)},ae.requestPaint();return}if(t.texElementImage2D.length===3)t.texElementImage2D(t.TEXTURE_2D,t.RGBA8,ee);else{const Ge=t.RGBA,ve=t.RGBA,it=t.UNSIGNED_BYTE;t.texElementImage2D(t.TEXTURE_2D,0,Ge,ve,it,ee)}t.texParameteri(t.TEXTURE_2D,t.TEXTURE_MIN_FILTER,t.LINEAR),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_S,t.CLAMP_TO_EDGE),t.texParameteri(t.TEXTURE_2D,t.TEXTURE_WRAP_T,t.CLAMP_TO_EDGE)}}else if(he.length>0){if(oe&&ue){const ae=ke(he[0]);n.texStorage2D(t.TEXTURE_2D,Ve,te,ae.width,ae.height)}for(let ae=0,Le=he.length;ae<Le;ae++)J=he[ae],oe?Pe&&n.texSubImage2D(t.TEXTURE_2D,ae,0,0,de,D,J):n.texImage2D(t.TEXTURE_2D,ae,te,de,D,J);A.generateMipmaps=!1}else if(oe){if(ue){const ae=ke(ee);n.texStorage2D(t.TEXTURE_2D,Ve,te,ae.width,ae.height)}Pe&&n.texSubImage2D(t.TEXTURE_2D,0,0,0,de,D,ee)}else n.texImage2D(t.TEXTURE_2D,0,te,de,D,ee);y(A)&&A.mipmapsAutoUpdate===!0&&E(re),pe.__version=ce.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function bn(R,A,X){if(A.image.length!==6)return;const re=ot(R,A),ne=A.source;n.bindTexture(t.TEXTURE_CUBE_MAP,R.__webglTexture,t.TEXTURE0+X);const ce=i.get(ne);if(ne.version!==ce.__version||re===!0){n.activeTexture(t.TEXTURE0+X);const pe=Ke.getPrimaries(Ke.workingColorSpace),Q=A.colorSpace===Rr?null:Ke.getPrimaries(A.colorSpace),ee=A.colorSpace===Rr||pe===Q?t.NONE:t.BROWSER_DEFAULT_WEBGL;n.pixelStorei(t.UNPACK_FLIP_Y_WEBGL,A.flipY),n.pixelStorei(t.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),n.pixelStorei(t.UNPACK_ALIGNMENT,A.unpackAlignment),n.pixelStorei(t.UNPACK_COLORSPACE_CONVERSION_WEBGL,ee);const de=A.isCompressedTexture||A.image[0].isCompressedTexture,D=A.image[0]&&A.image[0].isDataTexture,te=[];for(let ve=0;ve<6;ve++)!de&&!D?te[ve]=_(A.image[ve],!0,r.maxCubemapSize):te[ve]=D?A.image[ve].image:A.image[ve],te[ve]=De(A,te[ve]);const J=te[0],he=s.convert(A.format,A.colorSpace),oe=s.convert(A.type);let ue=w(A.internalFormat,he,oe,A.normalized,A.colorSpace);const Pe=A.isVideoTexture!==!0,Ve=ce.__version===void 0||re===!0,ae=ne.dataReady;let Le=T(A,J);nt(t.TEXTURE_CUBE_MAP,A);let Ge;if(A.isDepthTexture){if(ue=x(A.format===Dr,A.type),Ve)if(Pe)n.texStorage2D(t.TEXTURE_CUBE_MAP,1,ue,J.width,J.height);else for(let ve=0;ve<6;ve++)n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ue,J.width,J.height,0,he,oe,null)}else if(de){Pe&&Ve&&n.texStorage2D(t.TEXTURE_CUBE_MAP,Le,ue,J.width,J.height);for(let ve=0;ve<6;ve++){Ge=te[ve].mipmaps;for(let it=0;it<Ge.length;it++){const Wt=Ge[it];A.format!==Ni?he!==null?Pe?ae&&n.compressedTexSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,it,0,0,Wt.width,Wt.height,he,Wt.data):n.compressedTexImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,it,ue,Wt.width,Wt.height,0,Wt.data):Fe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Pe?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,it,0,0,Wt.width,Wt.height,he,oe,Wt.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,it,ue,Wt.width,Wt.height,0,he,oe,Wt.data)}}}else{if(Ge=A.mipmaps,Pe&&Ve){Ge.length>0&&Le++;const ve=ke(te[0]);n.texStorage2D(t.TEXTURE_CUBE_MAP,Le,ue,ve.width,ve.height)}for(let ve=0;ve<6;ve++)if(D){Pe?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,te[ve].width,te[ve].height,he,oe,te[ve].data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ue,te[ve].width,te[ve].height,0,he,oe,te[ve].data);for(let it=0;it<Ge.length;it++){const pr=Ge[it].image[ve].image;Pe?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,it+1,0,0,pr.width,pr.height,he,oe,pr.data):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,it+1,ue,pr.width,pr.height,0,he,oe,pr.data)}}else{Pe?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,0,0,he,oe,te[ve]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,0,ue,he,oe,te[ve]);for(let it=0;it<Ge.length;it++){const Wt=Ge[it];Pe?ae&&n.texSubImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,it+1,0,0,he,oe,Wt.image[ve]):n.texImage2D(t.TEXTURE_CUBE_MAP_POSITIVE_X+ve,it+1,ue,he,oe,Wt.image[ve])}}}y(A)&&A.mipmapsAutoUpdate===!0&&E(t.TEXTURE_CUBE_MAP),ce.__version=ne.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function St(R,A,X,re,ne,ce){const pe=s.convert(X.format,X.colorSpace),Q=s.convert(X.type),ee=w(X.internalFormat,pe,Q,X.normalized,X.colorSpace),de=i.get(A),D=i.get(X);if(D.__renderTarget=A,!de.__hasExternalTextures){const te=Math.max(1,A.width>>ce),J=Math.max(1,A.height>>ce);ne===t.TEXTURE_3D||ne===t.TEXTURE_2D_ARRAY?n.texImage3D(ne,ce,ee,te,J,A.depth,0,pe,Q,null):n.texImage2D(ne,ce,ee,te,J,0,pe,Q,null)}n.bindFramebuffer(t.FRAMEBUFFER,R),_e(A)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,re,ne,D.__webglTexture,0,_t(A)):(ne===t.TEXTURE_2D||ne>=t.TEXTURE_CUBE_MAP_POSITIVE_X&&ne<=t.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&t.framebufferTexture2D(t.FRAMEBUFFER,re,ne,D.__webglTexture,ce),n.bindFramebuffer(t.FRAMEBUFFER,null)}function Mi(R,A,X){if(t.bindRenderbuffer(t.RENDERBUFFER,R),A.depthBuffer){const re=A.depthTexture,ne=re&&re.isDepthTexture?re.type:null,ce=x(A.stencilBuffer,ne),pe=A.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;_e(A)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(A),ce,A.width,A.height):X?t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(A),ce,A.width,A.height):t.renderbufferStorage(t.RENDERBUFFER,ce,A.width,A.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,pe,t.RENDERBUFFER,R)}else{const re=A.textures;for(let ne=0;ne<re.length;ne++){const ce=re[ne],pe=s.convert(ce.format,ce.colorSpace),Q=s.convert(ce.type),ee=w(ce.internalFormat,pe,Q,ce.normalized,ce.colorSpace);_e(A)?o.renderbufferStorageMultisampleEXT(t.RENDERBUFFER,_t(A),ee,A.width,A.height):X?t.renderbufferStorageMultisample(t.RENDERBUFFER,_t(A),ee,A.width,A.height):t.renderbufferStorage(t.RENDERBUFFER,ee,A.width,A.height)}}t.bindRenderbuffer(t.RENDERBUFFER,null)}function Vt(R,A,X){const re=A.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(t.FRAMEBUFFER,R),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const ne=i.get(A.depthTexture);ne.__renderTarget=A;const ce=re?A.depthTexture.image[0]:A.depthTexture.image;(!ne.__webglTexture||ce.width!==A.width||ce.height!==A.height)&&(ce.width=A.width,ce.height=A.height,A.depthTexture.needsUpdate=!0),re?Se(A.depthTexture,0):le(A.depthTexture,0);const pe=ne.__webglTexture,Q=_t(A),ee=re?t.TEXTURE_CUBE_MAP_POSITIVE_X+X:t.TEXTURE_2D,de=A.depthTexture.format===Dr?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;if(A.depthTexture.format===$r)_e(A)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,de,ee,pe,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,de,ee,pe,0);else if(A.depthTexture.format===Dr)_e(A)?o.framebufferTexture2DMultisampleEXT(t.FRAMEBUFFER,de,ee,pe,0,Q):t.framebufferTexture2D(t.FRAMEBUFFER,de,ee,pe,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qn(R){const A=i.get(R),X=R.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==R.depthTexture){const re=R.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),re){const ne=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,re.removeEventListener("dispose",ne)};re.addEventListener("dispose",ne),A.__depthDisposeCallback=ne}A.__boundDepthTexture=re}if(R.depthTexture&&!A.__autoAllocateDepthBuffer)if(X)for(let re=0;re<6;re++)Vt(A.__webglFramebuffer[re],R,re);else R.texture.mipmaps.length>0?Vt(A.__webglFramebuffer[0],R,0):Vt(A.__webglFramebuffer,R,0);else if(X){A.__webglDepthbuffer=[];for(let re=0;re<6;re++)if(n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer[re]),A.__webglDepthbuffer[re]===void 0)A.__webglDepthbuffer[re]=t.createRenderbuffer(),Mi(A.__webglDepthbuffer[re],R,!1);else{const ne=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ce=A.__webglDepthbuffer[re];t.bindRenderbuffer(t.RENDERBUFFER,ce),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,ce)}}else if(R.texture.mipmaps.length>0?n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer[0]):n.bindFramebuffer(t.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=t.createRenderbuffer(),Mi(A.__webglDepthbuffer,R,!1);else{const ne=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,ce=A.__webglDepthbuffer;t.bindRenderbuffer(t.RENDERBUFFER,ce),t.framebufferRenderbuffer(t.FRAMEBUFFER,ne,t.RENDERBUFFER,ce)}n.bindFramebuffer(t.FRAMEBUFFER,null)}function Kn(R,A,X){const re=i.get(R);A!==void 0&&St(re.__webglFramebuffer,R,R.texture,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,0),X!==void 0&&qn(R)}function Zn(R){const A=R.texture,X=i.get(R),re=i.get(A);R.addEventListener("dispose",G),U(R);const ne=R.textures,ce=R.isWebGLCubeRenderTarget===!0,pe=ne.length>1;if(pe||(re.__webglTexture===void 0&&(re.__webglTexture=t.createTexture()),re.__version=A.version,a.memory.textures++),ce){X.__webglFramebuffer=[];for(let Q=0;Q<6;Q++)if(A.mipmaps.length>0){X.__webglFramebuffer[Q]=[];for(let ee=0;ee<A.mipmaps.length;ee++)X.__webglFramebuffer[Q][ee]=t.createFramebuffer()}else X.__webglFramebuffer[Q]=t.createFramebuffer()}else{if(A.mipmaps.length>0){X.__webglFramebuffer=[];for(let Q=0;Q<A.mipmaps.length;Q++)X.__webglFramebuffer[Q]=t.createFramebuffer()}else X.__webglFramebuffer=t.createFramebuffer();if(pe)for(let Q=0,ee=ne.length;Q<ee;Q++){const de=i.get(ne[Q]);de.__webglTexture===void 0&&(de.__webglTexture=t.createTexture(),a.memory.textures++)}if(R.samples>0&&_e(R)===!1){X.__webglMultisampledFramebuffer=t.createFramebuffer(),X.__webglColorRenderbuffer=[],n.bindFramebuffer(t.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let Q=0;Q<ne.length;Q++){const ee=ne[Q];X.__webglColorRenderbuffer[Q]=t.createRenderbuffer(),t.bindRenderbuffer(t.RENDERBUFFER,X.__webglColorRenderbuffer[Q]);const de=s.convert(ee.format,ee.colorSpace),D=s.convert(ee.type),te=w(ee.internalFormat,de,D,ee.normalized,ee.colorSpace,R.isXRRenderTarget===!0),J=_t(R);t.renderbufferStorageMultisample(t.RENDERBUFFER,J,te,R.width,R.height),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+Q,t.RENDERBUFFER,X.__webglColorRenderbuffer[Q])}t.bindRenderbuffer(t.RENDERBUFFER,null),R.depthBuffer&&(X.__webglDepthRenderbuffer=t.createRenderbuffer(),Mi(X.__webglDepthRenderbuffer,R,!0)),n.bindFramebuffer(t.FRAMEBUFFER,null)}}if(ce){n.bindTexture(t.TEXTURE_CUBE_MAP,re.__webglTexture),nt(t.TEXTURE_CUBE_MAP,A);for(let Q=0;Q<6;Q++)if(A.mipmaps.length>0)for(let ee=0;ee<A.mipmaps.length;ee++)St(X.__webglFramebuffer[Q][ee],R,A,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,ee);else St(X.__webglFramebuffer[Q],R,A,t.COLOR_ATTACHMENT0,t.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0);y(A)?E(t.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&t.texParameteri(t.TEXTURE_CUBE_MAP,t.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),n.unbindTexture()}else if(pe){for(let Q=0,ee=ne.length;Q<ee;Q++){const de=ne[Q],D=i.get(de);let te=t.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(te=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(te,D.__webglTexture),nt(te,de),St(X.__webglFramebuffer,R,de,t.COLOR_ATTACHMENT0+Q,te,0),y(de)&&E(te)}n.unbindTexture()}else{let Q=t.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(Q=R.isWebGL3DRenderTarget?t.TEXTURE_3D:t.TEXTURE_2D_ARRAY),n.bindTexture(Q,re.__webglTexture),nt(Q,A),A.mipmaps.length>0)for(let ee=0;ee<A.mipmaps.length;ee++)St(X.__webglFramebuffer[ee],R,A,t.COLOR_ATTACHMENT0,Q,ee);else St(X.__webglFramebuffer,R,A,t.COLOR_ATTACHMENT0,Q,0);y(A)?E(Q):A.mipmaps.length>0&&t.texParameteri(Q,t.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),n.unbindTexture()}R.depthBuffer&&qn(R)}function H(R){const A=R.textures;for(let X=0,re=A.length;X<re;X++){const ne=A[X];if(y(ne)&&ne.mipmapsAutoUpdate===!0){const ce=M(R),pe=i.get(ne).__webglTexture;n.bindTexture(ce,pe),E(ce),n.unbindTexture()}}}const Jn=[];function gt(R){if(R.samples>0){if(_e(R)===!1){const A=R.textures,X=R.width,re=R.height;let ne=t.COLOR_BUFFER_BIT;const ce=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT,pe=i.get(R),Q=A.length>1;if(Q)for(let de=0;de<A.length;de++)n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+de,t.RENDERBUFFER,null),n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+de,t.TEXTURE_2D,null,0);n.bindFramebuffer(t.READ_FRAMEBUFFER,pe.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pe.__webglFramebuffer[0]):n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pe.__webglFramebuffer);for(let de=0;de<A.length;de++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(ne|=t.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(ne|=t.STENCIL_BUFFER_BIT)),Q){t.framebufferRenderbuffer(t.READ_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);const D=i.get(A[de]).__webglTexture;t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0,t.TEXTURE_2D,D,0)}t.blitFramebuffer(0,0,X,re,0,0,X,re,ne,t.NEAREST),c===!0&&(Jn.length=0,Jn.push(t.COLOR_ATTACHMENT0+de),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&Jn.push(ce),t.invalidateFramebuffer(t.READ_FRAMEBUFFER,Jn))}if(n.bindFramebuffer(t.READ_FRAMEBUFFER,null),n.bindFramebuffer(t.DRAW_FRAMEBUFFER,null),Q)for(let de=0;de<A.length;de++){n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglMultisampledFramebuffer),t.framebufferRenderbuffer(t.FRAMEBUFFER,t.COLOR_ATTACHMENT0+de,t.RENDERBUFFER,pe.__webglColorRenderbuffer[de]);const D=i.get(A[de]).__webglTexture;n.bindFramebuffer(t.FRAMEBUFFER,pe.__webglFramebuffer),t.framebufferTexture2D(t.DRAW_FRAMEBUFFER,t.COLOR_ATTACHMENT0+de,t.TEXTURE_2D,D,0)}n.bindFramebuffer(t.DRAW_FRAMEBUFFER,pe.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&c){const A=R.stencilBuffer?t.DEPTH_STENCIL_ATTACHMENT:t.DEPTH_ATTACHMENT;t.invalidateFramebuffer(t.DRAW_FRAMEBUFFER,[A])}}}function _t(R){return Math.min(r.maxSamples,R.samples)}function _e(R){const A=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function Ut(R){const A=a.render.frame;d.get(R)!==A&&(d.set(R,A),R.update())}function De(R,A){const X=R.colorSpace,re=R.format,ne=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||X!==$c&&X!==Rr&&(Ke.getTransfer(X)===rt?(re!==Ni||ne!==zn)&&Fe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Je("WebGLTextures: Unsupported texture color space:",X)),A}function ke(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(l.width=R.naturalWidth||R.width,l.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(l.width=R.displayWidth,l.height=R.displayHeight):(l.width=R.width,l.height=R.height),l}this.allocateTextureUnit=Ee,this.resetTextureUnits=z,this.getTextureUnits=Z,this.setTextureUnits=ie,this.setTexture2D=le,this.setTexture2DArray=ge,this.setTexture3D=Ce,this.setTextureCube=Se,this.rebindTextures=Kn,this.setupRenderTarget=Zn,this.updateRenderTargetMipmap=H,this.updateMultisampleRenderTarget=gt,this.setupDepthRenderbuffer=qn,this.setupFrameBufferTexture=St,this.useMultisampledRTT=_e,this.dispose=V}function ZR(t,e){function n(i,r=Rr){let s;const a=Ke.getTransfer(r);if(i===zn)return t.UNSIGNED_BYTE;if(i===Op)return t.UNSIGNED_SHORT_4_4_4_4;if(i===kp)return t.UNSIGNED_SHORT_5_5_5_1;if(i===kx)return t.UNSIGNED_INT_5_9_9_9_REV;if(i===Bx)return t.UNSIGNED_INT_10F_11F_11F_REV;if(i===Fx)return t.BYTE;if(i===Ox)return t.SHORT;if(i===ko)return t.UNSIGNED_SHORT;if(i===Fp)return t.INT;if(i===Ui)return t.UNSIGNED_INT;if(i===Pi)return t.FLOAT;if(i===Fi)return t.HALF_FLOAT;if(i===zx)return t.ALPHA;if(i===Hx)return t.RGB;if(i===Ni)return t.RGBA;if(i===$r)return t.DEPTH_COMPONENT;if(i===Dr)return t.DEPTH_STENCIL;if(i===Gx)return t.RED;if(i===Bp)return t.RED_INTEGER;if(i===Es)return t.RG;if(i===zp)return t.RG_INTEGER;if(i===Hp)return t.RGBA_INTEGER;if(i===pc||i===mc||i===gc||i===_c)if(a===rt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===pc)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===mc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===gc)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===_c)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===pc)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===mc)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===gc)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===_c)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===nf||i===rf||i===sf||i===af)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===nf)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===rf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===sf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===af)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===of||i===lf||i===cf||i===uf||i===df||i===Wc||i===hf)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===of||i===lf)return a===rt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===cf)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===uf)return s.COMPRESSED_R11_EAC;if(i===df)return s.COMPRESSED_SIGNED_R11_EAC;if(i===Wc)return s.COMPRESSED_RG11_EAC;if(i===hf)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ff||i===pf||i===mf||i===gf||i===_f||i===vf||i===xf||i===Sf||i===yf||i===Mf||i===Ef||i===wf||i===Tf||i===Af)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===ff)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===pf)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===mf)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===gf)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===_f)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===vf)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===xf)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Sf)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===yf)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Mf)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ef)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===wf)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Tf)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Af)return a===rt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===bf||i===Rf||i===Cf)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===bf)return a===rt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Rf)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Cf)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Pf||i===Nf||i===jc||i===Lf)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Pf)return s.COMPRESSED_RED_RGTC1_EXT;if(i===Nf)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===jc)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Lf)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===wa?t.UNSIGNED_INT_24_8:t[i]!==void 0?t[i]:null}return{convert:n}}const JR=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,QR=`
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

}`;class eC{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,n){if(this.texture===null){const i=new iS(e.texture);(e.depthNear!==n.depthNear||e.depthFar!==n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const n=e.cameras[0].viewport,i=new hr({vertexShader:JR,fragmentShader:QR,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new zt(new Tu(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class tC extends Zr{constructor(e,n){super();const i=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,d=null,h=null,u=null,f=null,g=null;const S=typeof XRWebGLBinding<"u",m=new eC,p={},_=n.getContextAttributes();let y=null,E=null;const M=[],w=[],x=new Ne;let T=null,U=null;const C=new Bn;C.viewport=new Et;const F=new Bn;F.viewport=new Et;const G=[C,F],B=new hw;let N=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let le=M[K];return le===void 0&&(le=new yd,M[K]=le),le.getTargetRaySpace()},this.getControllerGrip=function(K){let le=M[K];return le===void 0&&(le=new yd,M[K]=le),le.getGripSpace()},this.getHand=function(K){let le=M[K];return le===void 0&&(le=new yd,M[K]=le),le.getHandSpace()};function q(K){const le=w.indexOf(K.inputSource);if(le===-1)return;const ge=M[le];ge!==void 0&&(ge.update(K.inputSource,K.frame,l||a),ge.dispatchEvent({type:K.type,data:K.inputSource}))}function P(){r.removeEventListener("select",q),r.removeEventListener("selectstart",q),r.removeEventListener("selectend",q),r.removeEventListener("squeeze",q),r.removeEventListener("squeezestart",q),r.removeEventListener("squeezeend",q),r.removeEventListener("end",P),r.removeEventListener("inputsourceschange",L);for(let K=0;K<M.length;K++){const le=w[K];le!==null&&(w[K]=null,M[K].disconnect(le))}N=null,V=null,m.reset();for(const K in p)delete p[K];if(e.setRenderTarget(y),f=null,u=null,h=null,r=null,E=null,Ee.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(x.width,x.height,!1),U!==null){const K=U.camera;K.fov=U.fov,K.zoom=U.zoom,K.updateProjectionMatrix(),U=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,i.isPresenting===!0&&Fe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&Fe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(K){l=K},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return h===null&&S&&(h=new XRWebGLBinding(r,n)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(y=e.getRenderTarget(),r.addEventListener("select",q),r.addEventListener("selectstart",q),r.addEventListener("selectend",q),r.addEventListener("squeeze",q),r.addEventListener("squeezestart",q),r.addEventListener("squeezeend",q),r.addEventListener("end",P),r.addEventListener("inputsourceschange",L),_.xrCompatible!==!0&&await n.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(x),S&&"createProjectionLayer"in XRWebGLBinding.prototype){let ge=null,Ce=null,Se=null;_.depth&&(Se=_.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,ge=_.stencil?Dr:$r,Ce=_.stencil?wa:Ui);const He={colorFormat:n.RGBA8,depthFormat:Se,scaleFactor:s};h=this.getBinding(),u=h.createProjectionLayer(He),r.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),E=new Ii(u.textureWidth,u.textureHeight,{format:Ni,type:zn,depthTexture:new Ta(u.textureWidth,u.textureHeight,Ce,void 0,void 0,void 0,void 0,void 0,void 0,ge),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const ge={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,n,ge),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),E=new Ii(f.framebufferWidth,f.framebufferHeight,{format:Ni,type:zn,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}E.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),Ee.setContext(r),Ee.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function L(K){for(let le=0;le<K.removed.length;le++){const ge=K.removed[le],Ce=w.indexOf(ge);Ce>=0&&(w[Ce]=null,M[Ce].disconnect(ge))}for(let le=0;le<K.added.length;le++){const ge=K.added[le];let Ce=w.indexOf(ge);if(Ce===-1){for(let He=0;He<M.length;He++)if(He>=w.length){w.push(ge),Ce=He;break}else if(w[He]===null){w[He]=ge,Ce=He;break}if(Ce===-1)break}const Se=M[Ce];Se&&Se.connect(ge)}}function I(K,le){le===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(le.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let le=K.near,ge=K.far;m.texture!==null&&(m.depthNear>0&&(le=m.depthNear),m.depthFar>0&&(ge=m.depthFar)),B.near=F.near=C.near=le,B.far=F.far=C.far=ge,(N!==B.near||V!==B.far)&&(r.updateRenderState({depthNear:B.near,depthFar:B.far}),N=B.near,V=B.far),B.layers.mask=K.layers.mask|6,C.layers.mask=B.layers.mask&-5,F.layers.mask=B.layers.mask&-3;const Ce=K.parent,Se=B.cameras;I(B,Ce);for(let He=0;He<Se.length;He++)I(Se[He],Ce);B.projectionMatrix.copy(C.projectionMatrix),B.projectionMatrixInverse.copy(C.projectionMatrixInverse),U===null&&K.isPerspectiveCamera&&(U={camera:K,fov:K.fov,zoom:K.zoom}),z(K,B,Ce)};function z(K,le,ge){ge===null?K.matrix.copy(le.matrixWorld):(K.matrix.copy(ge.matrixWorld),K.matrix.invert(),K.matrix.multiply(le.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(le.projectionMatrix),K.projectionMatrixInverse.copy(le.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Df*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return B},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(K){c=K,u!==null&&(u.fixedFoveation=K),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(B)},this.getCameraTexture=function(K){return p[K]};let Z=null;function ie(K,le){if(d=le.getViewerPose(l||a),g=le,d!==null){const ge=d.views;f!==null&&(e.setRenderTargetFramebuffer(E,f.framebuffer),e.setRenderTarget(E));let Ce=!1;ge.length!==B.cameras.length&&(B.cameras.length=0,Ce=!0);for(let Ue=0;Ue<ge.length;Ue++){const nt=ge[Ue];let ot=null;if(f!==null)ot=f.getViewport(nt);else{const Jt=h.getViewSubImage(u,nt);ot=Jt.viewport,Ue===0&&(e.setRenderTargetTextures(E,Jt.colorTexture,Jt.depthStencilTexture),e.setRenderTarget(E))}let $e=G[Ue];$e===void 0&&($e=new Bn,$e.layers.enable(Ue),$e.viewport=new Et,G[Ue]=$e),$e.matrix.fromArray(nt.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(nt.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(ot.x,ot.y,ot.width,ot.height),Ue===0&&(B.matrix.copy($e.matrix),B.matrix.decompose(B.position,B.quaternion,B.scale)),Ce===!0&&B.cameras.push($e)}const Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&S){h=i.getBinding();const Ue=h.getDepthInformation(ge[0]);Ue&&Ue.isValid&&Ue.texture&&m.init(Ue,r.renderState)}if(Se&&Se.includes("camera-access")&&S){e.state.unbindTexture(),h=i.getBinding();for(let Ue=0;Ue<ge.length;Ue++){const nt=ge[Ue].camera;if(nt){let ot=p[nt];ot||(ot=new iS,p[nt]=ot);const $e=h.getCameraImage(nt);ot.sourceTexture=$e}}}}for(let ge=0;ge<M.length;ge++){const Ce=w[ge],Se=M[ge];Ce!==null&&Se!==void 0&&Se.update(Ce,le,l||a)}Z&&Z(K,le),le.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:le}),g=null}const Ee=new uS;Ee.setAnimationLoop(ie),this.setAnimationLoop=function(K){Z=K},this.dispose=function(){}}}const nC=new dt,SS=new Be;SS.set(-1,0,0,0,1,0,0,0,1);function iC(t,e){function n(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,sS(t)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function r(m,p,_,y,E){p.isNodeMaterial?p.uniformsNeedUpdate=!1:p.isMeshBasicMaterial?s(m,p):p.isMeshLambertMaterial?(s(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshToonMaterial?(s(m,p),h(m,p)):p.isMeshPhongMaterial?(s(m,p),d(m,p),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)):p.isMeshStandardMaterial?(s(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,E)):p.isMeshMatcapMaterial?(s(m,p),g(m,p)):p.isMeshDepthMaterial?s(m,p):p.isMeshDistanceMaterial?(s(m,p),S(m,p)):p.isMeshNormalMaterial?s(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?c(m,p,_,y):p.isSpriteMaterial?l(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,n(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===wn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,n(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===wn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,n(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,n(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,n(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const _=e.get(p),y=_.envMap,E=_.envMapRotation;y&&(m.envMap.value=y,m.envMapRotation.value.setFromMatrix4(nC.makeRotationFromEuler(E)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(SS),m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,n(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,n(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function c(m,p,_,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*_,m.scale.value=y*.5,p.map&&(m.map.value=p.map,n(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function l(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,n(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,n(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function d(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,n(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,n(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,_){m.ior.value=p.ior,p.diffuseRoughness>0&&(m.diffuseRoughness.value=p.diffuseRoughness,p.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=p.diffuseRoughnessMap,n(p.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,n(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,n(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,n(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,n(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,n(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===wn&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.retroreflectivity>0&&(m.retroreflectivity.value=p.retroreflectivity),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=p.iridescenceThicknessMaximum,p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,n(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,n(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,n(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,n(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,n(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,n(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,n(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function S(m,p){const _=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function rC(t,e,n,i){let r={},s={};function a(_,y){const E=y.program;i.uniformBlockBinding(_,E,r[_.id])}function o(_,y){let E=r[_.id];E===void 0&&(g(_),E=c(_),r[_.id]=E,_.addEventListener("dispose",m));const M=y.program;i.updateUBOMapping(_,M);const w=e.render.frame;s[_.id]!==w&&(l(_),s[_.id]=w)}function c(_){const y=t.createBuffer(),E=_.__size,M=_.usage;return t.bindBuffer(t.UNIFORM_BUFFER,y),t.bufferData(t.UNIFORM_BUFFER,E,M),t.bindBuffer(t.UNIFORM_BUFFER,null),y}function l(_){const y=r[_.id],E=_.uniforms,M=_.__cache;t.bindBuffer(t.UNIFORM_BUFFER,y);for(let w=0,x=E.length;w<x;w++){const T=E[w];if(Array.isArray(T))for(let U=0,C=T.length;U<C;U++)d(T[U],w,U,M);else d(T,w,0,M)}t.bindBuffer(t.UNIFORM_BUFFER,null)}function d(_,y,E,M){if(u(_,y,E,M)===!0){const w=_.__offset,x=_.value;if(Array.isArray(x)){let T=0;for(let U=0;U<x.length;U++){const C=x[U],F=S(C,!0);h(C,_.__data,T),T+=F.storage/Float32Array.BYTES_PER_ELEMENT}}else h(x,_.__data,0);t.bufferSubData(t.UNIFORM_BUFFER,w,_.__data)}}function h(_,y,E){typeof _=="number"||typeof _=="boolean"?y[E]=_:_.isMatrix3?(y[E]=_.elements[0],y[E+1]=_.elements[1],y[E+2]=_.elements[2],y[E+3]=0,y[E+4]=_.elements[3],y[E+5]=_.elements[4],y[E+6]=_.elements[5],y[E+7]=0,y[E+8]=_.elements[6],y[E+9]=_.elements[7],y[E+10]=_.elements[8],y[E+11]=0):ArrayBuffer.isView(_)?y.set(_.subarray(0,y.length-E),E):_.toArray(y,E)}function u(_,y,E,M){const w=_.value,x=y+"_"+E;if(Array.isArray(w)){M[x]===void 0&&(M[x]=[]);const T=M[x];let U=!1;for(let C=0;C<w.length;C++)f(w[C],T,C)===!0&&(U=!0);return U}return f(w,M,x)}function f(_,y,E){if(y[E]===void 0)return typeof _=="number"||typeof _=="boolean"?y[E]=_:ArrayBuffer.isView(_)?y[E]=_.slice():y[E]=_.clone(),!0;{const M=y[E];if(typeof _=="number"||typeof _=="boolean"){if(M!==_)return y[E]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(M.equals(_)===!1)return M.copy(_),!0}}return!1}function g(_){const y=_.uniforms;let E=0;const M=16;for(let x=0,T=y.length;x<T;x++){const U=Array.isArray(y[x])?y[x]:[y[x]];for(let C=0,F=U.length;C<F;C++){const G=U[C],B=Array.isArray(G.value)?G.value:[G.value],N=Array.isArray(y[x])||Array.isArray(G.value);let V=E;for(let P=0,L=B.length;P<L;P++){const I=B[P],z=S(I,N),Z=E%M,ie=Z%z.boundary,Ee=Z+ie;E+=ie,Ee!==0&&M-Ee<z.storage&&(E+=M-Ee),P===0&&(V=E),E+=z.storage}const q=G.type==="int"?Int32Array:G.type==="uint"?Uint32Array:Float32Array;G.__data=new q((E-V)/Float32Array.BYTES_PER_ELEMENT),G.__offset=V}}const w=E%M;return w>0&&(E+=M-w),_.__size=E,_.__cache={},this}function S(_,y){const E={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(E.boundary=4,E.storage=4):_.isVector2?(E.boundary=8,E.storage=8):_.isVector3||_.isColor?(E.boundary=16,E.storage=12):_.isVector4?(E.boundary=16,E.storage=16):_.isMatrix3?(E.boundary=16,E.storage=48):_.isMatrix4?(E.boundary=16,E.storage=64):_.isTexture?Fe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(E.boundary=16,E.storage=_.byteLength):Fe("WebGLRenderer: Unsupported uniform value type.",_),y===!0&&(E.boundary=16,E.storage=Math.ceil(E.storage/16)*16),E}function m(_){const y=_.target;y.removeEventListener("dispose",m),t.deleteBuffer(r[y.id]),delete r[y.id],delete s[y.id]}function p(){for(const _ in r)t.deleteBuffer(r[_]);r={},s={}}return{bind:a,update:o,dispose:p}}const sC=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ai=null;function aC(){return Ai===null&&(Ai=new Y1(sC,16,16,Es,Fi),Ai.name="DFG_LUT",Ai.minFilter=Ln,Ai.magFilter=Ln,Ai.wrapS=er,Ai.wrapT=er,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}class oC{constructor(e={}){const{canvas:n=y1(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:f=zn}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;const S=f,m=new Set([Hp,zp,Bp]),p=new Set([zn,Ui,ko,wa,Op,kp]),_=new Uint32Array(4),y=new Int32Array(4),E={textures:[],min:[],max:[],resolution:[]};let M=null,w=null;const x=[],T=[];let U=null;this.domElement=n,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ir,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let F=!1,G=null,B=null,N=null,V=null;this._outputColorSpace=Yt;let q=0,P=0,L=null,I=-1,z=null;const Z=new Et,ie=new Et;let Ee=null;const K=new Oe(0);let le=0,ge=n.width,Ce=n.height,Se=1,He=null,Pt=null;const Ue=new Et(0,0,ge,Ce),nt=new Et(0,0,ge,Ce);let ot=!1;const $e=new Ho,Jt=new Xp;let It=!1,bn=!1;const St=new dt,Mi=new O,Vt=new Et,qn={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let Kn=!1;function Zn(){return L===null?Se:1}let H=i;function Jn(b,k){return n.getContext(b,k)}let gt,_t,_e,Ut,De,ke,R,A,X,re,ne,ce,pe,Q,ee,de,D,te,J,he,oe,ue,Pe;try{const b={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${Dp}`),n.addEventListener("webglcontextlost",Le,!1),n.addEventListener("webglcontextrestored",Ge,!1),n.addEventListener("webglcontextcreationerror",ve,!1),H===null){const k="webgl2";if(H=Jn(k,b),H===null)throw Jn(k)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Ve()}catch(b){throw n.removeEventListener("webglcontextlost",Le,!1),n.removeEventListener("webglcontextrestored",Ge,!1),n.removeEventListener("webglcontextcreationerror",ve,!1),Je("WebGLRenderer: "+b.message),b}function Ve(){gt=new ub(H),gt.init(),oe=new ZR(H,gt),_t=new QA(H,gt,e,oe),_e=new qR(H,gt),_t.reversedDepthBuffer&&u&&_e.buffers.depth.setReversed(!0),B=H.createFramebuffer(),N=H.createFramebuffer(),V=H.createFramebuffer(),Ut=new fb(H),De=new UR,ke=new KR(H,gt,_e,De,_t,oe,Ut),R=new cb(C),A=new mw(H),ue=new ZA(H,A),X=new db(H,A,Ut,ue),re=new mb(H,X,A,ue,Ut),te=new pb(H,_t,ke),ee=new eb(De),ne=new IR(C,R,gt,_t,ue,ee),ce=new iC(C,De),pe=new OR,Q=new VR(gt),D=new KA(C,R,_e,re,g,c),de=new YR(C,re,_t),Pe=new rC(H,Ut,_t,_e),J=new JA(H,gt,Ut),he=new hb(H,gt,Ut),Ut.programs=ne.programs,C.capabilities=_t,C.extensions=gt,C.properties=De,C.renderLists=pe,C.shadowMap=de,C.state=_e,C.info=Ut}S!==zn&&(U=new _b(S,n.width,n.height,o,r,s));const ae=new tC(C,H);this.xr=ae,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){const b=gt.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=gt.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(b){b!==void 0&&(Se=b,this.setSize(ge,Ce,!1))},this.getSize=function(b){return b.set(ge,Ce)},this.setSize=function(b,k,Y=!0){if(ae.isPresenting){Fe("WebGLRenderer: Can't change size while VR device is presenting.");return}ge=b,Ce=k,n.width=Math.floor(b*Se),n.height=Math.floor(k*Se),Y===!0&&(n.style.width=b+"px",n.style.height=k+"px"),U!==null&&U.setSize(n.width,n.height),this.setViewport(0,0,b,k)},this.getDrawingBufferSize=function(b){return b.set(ge*Se,Ce*Se).floor()},this.setDrawingBufferSize=function(b,k,Y){ge=b,Ce=k,Se=Y,n.width=Math.floor(b*Y),n.height=Math.floor(k*Y),this.setViewport(0,0,b,k)},this.setEffects=function(b){if(S===zn){Je("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let k=0;k<b.length;k++)if(b[k].isOutputPass===!0){Fe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}U.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Z)},this.getViewport=function(b){return b.copy(Ue)},this.setViewport=function(b,k,Y,j){b.isVector4?Ue.set(b.x,b.y,b.z,b.w):Ue.set(b,k,Y,j),_e.viewport(Z.copy(Ue).multiplyScalar(Zn()).round())},this.getScissor=function(b){return b.copy(nt)},this.setScissor=function(b,k,Y,j){b.isVector4?nt.set(b.x,b.y,b.z,b.w):nt.set(b,k,Y,j),_e.scissor(ie.copy(nt).multiplyScalar(Zn()).round())},this.getScissorTest=function(){return ot},this.setScissorTest=function(b){_e.setScissorTest(ot=b)},this.setOpaqueSort=function(b){He=b},this.setTransparentSort=function(b){Pt=b},this.getClearColor=function(b){return b.copy(D.getClearColor())},this.setClearColor=function(){D.setClearColor(...arguments)},this.getClearAlpha=function(){return D.getClearAlpha()},this.setClearAlpha=function(){D.setClearAlpha(...arguments)},this.clear=function(b=!0,k=!0,Y=!0){let j=0;if(b){let $=!1;if(L!==null){const me=L.texture.format;$=m.has(me)}if($){const me=L.texture.type,Te=p.has(me),fe=D.getClearColor(),ye=D.getClearAlpha(),Re=fe.r,ze=fe.g,Ye=fe.b;Te?(_[0]=Re,_[1]=ze,_[2]=Ye,_[3]=ye,H.clearBufferuiv(H.COLOR,0,_)):(y[0]=Re,y[1]=ze,y[2]=Ye,y[3]=ye,H.clearBufferiv(H.COLOR,0,y))}else j|=H.COLOR_BUFFER_BIT}k&&(j|=H.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(j|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&H.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),G=b},this.dispose=function(){n.removeEventListener("webglcontextlost",Le,!1),n.removeEventListener("webglcontextrestored",Ge,!1),n.removeEventListener("webglcontextcreationerror",ve,!1),D.dispose(),pe.dispose(),Q.dispose(),ke.dispose(),De.dispose(),R.dispose(),re.dispose(),X.dispose(),ue.dispose(),Pe.dispose(),ne.dispose(),ae.dispose(),ae.removeEventListener("sessionstart",im),ae.removeEventListener("sessionend",rm),Jr.stop()};function Le(b){b.preventDefault(),Kc("WebGLRenderer: Context Lost."),F=!0}function Ge(){Kc("WebGLRenderer: Context Restored."),F=!1;const b=Ut.autoReset,k=de.enabled,Y=de.autoUpdate,j=de.needsUpdate,$=de.type;Ve(),Ut.autoReset=b,de.enabled=k,de.autoUpdate=Y,de.needsUpdate=j,de.type=$}function ve(b){Je("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function it(b){const k=b.target;k.removeEventListener("dispose",it),Wt(k)}function Wt(b){pr(b),De.remove(b)}function pr(b){const k=De.get(b).programs;k!==void 0&&(k.forEach(function(Y){ne.releaseProgram(Y)}),b.isShaderMaterial&&ne.releaseShaderCache(b))}this.renderBufferDirect=function(b,k,Y,j,$,me){k===null&&(k=qn);const Te=$.isMesh&&$.matrixWorld.determinantAffine()<0,fe=PS(b,k,Y,j,$);_e.setMaterial(j,Te);let ye=Y.index,Re=1;if(j.wireframe===!0){if(ye=X.getWireframeAttribute(Y),ye===void 0)return;Re=2}const ze=Y.drawRange,Ye=Y.attributes.position;let Ae=ze.start*Re,qe=(ze.start+ze.count)*Re;me!==null&&(Ae=Math.max(Ae,me.start*Re),qe=Math.min(qe,(me.start+me.count)*Re)),ye!==null?(Ae=Math.max(Ae,0),qe=Math.min(qe,ye.count)):Ye!=null&&(Ae=Math.max(Ae,0),qe=Math.min(qe,Ye.count));const Nt=qe-Ae;if(Nt<0||Nt===1/0)return;ue.setup($,j,fe,Y,ye);let ht,lt=J;if(ye!==null&&(ht=A.get(ye),lt=he,lt.setIndex(ht)),$.isMesh)j.wireframe===!0?(_e.setLineWidth(j.wireframeLinewidth*Zn()),lt.setMode(H.LINES)):lt.setMode(H.TRIANGLES);else if($.isLine){let an=j.linewidth;an===void 0&&(an=1),_e.setLineWidth(an*Zn()),$.isLineSegments?lt.setMode(H.LINES):$.isLineLoop?lt.setMode(H.LINE_LOOP):lt.setMode(H.LINE_STRIP)}else $.isPoints?lt.setMode(H.POINTS):$.isSprite&&lt.setMode(H.TRIANGLES);if($.isBatchedMesh)if(gt.get("WEBGL_multi_draw"))lt.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else{const an=$._multiDrawStarts,be=$._multiDrawCounts,mn=$._multiDrawCount,et=ye?A.get(ye).bytesPerElement:1,Qr=De.get(j).currentProgram.getUniforms();for(let on=0;on<mn;on++)Qr.setValue(H,"_gl_DrawID",on),lt.render(an[on]/et,be[on])}else if($.isInstancedMesh)lt.renderInstances(Ae,Nt,$.count);else if(Y.isInstancedBufferGeometry){const an=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,be=Math.min(Y.instanceCount,an);lt.renderInstances(Ae,Nt,be)}else lt.render(Ae,Nt)};function nm(b,k,Y,j){G!==null&&b.isNodeMaterial&&G.setObject(j,b),It===!0&&ee.setState(b,Y,!1),b.transparent===!0&&b.side===qi&&b.forceSinglePass===!1?(b.side=wn,b.needsUpdate=!0,La(b,k,j),b.side=Ms,b.needsUpdate=!0,La(b,k,j),b.side=qi):La(b,k,j)}this.compile=function(b,k,Y=null){Y===null&&(Y=b),G!==null&&G.renderStart(b,k,Y),w=Q.get(Y),w.init(k),T.push(w),Y.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),b!==Y&&b.traverseVisible(function($){$.isLight&&$.layers.test(k.layers)&&(w.pushLight($),$.castShadow&&w.pushShadow($))}),w.setupLights(),G!==null&&G.updateLights(w.state.lightsArray),bn=this.localClippingEnabled,It=ee.init(this.clippingPlanes,bn),It===!0&&ee.setGlobalState(this.clippingPlanes,k),G!==null&&de.render(w.state.shadowsArray,Y,k);const j=new Set;return b.traverse(function($){if(!($.isMesh||$.isPoints||$.isLine||$.isSprite))return;const me=$.material;if(me)if(Array.isArray(me))for(let Te=0;Te<me.length;Te++){const fe=me[Te];nm(fe,Y,k,$),j.add(fe)}else nm(me,Y,k,$),j.add(me)}),w=T.pop(),G!==null&&G.renderEnd(),j},this.compileAsync=function(b,k,Y=null){const j=this.compile(b,k,Y);return new Promise($=>{function me(){if(j.forEach(function(Te){const ye=De.get(Te).currentProgram;(ye===void 0||ye.isReady())&&j.delete(Te)}),j.size===0){$(b);return}setTimeout(me,10)}gt.get("KHR_parallel_shader_compile")!==null?me():setTimeout(me,10)})};let Cu=null;function RS(b){Cu&&Cu(b)}function im(){Jr.stop()}function rm(){Jr.start()}const Jr=new uS;Jr.setAnimationLoop(RS),typeof self<"u"&&Jr.setContext(self),this.setAnimationLoop=function(b){Cu=b,ae.setAnimationLoop(b),b===null?Jr.stop():Jr.start()},ae.addEventListener("sessionstart",im),ae.addEventListener("sessionend",rm),this.render=function(b,k){if(k!==void 0&&k.isCamera!==!0){Je("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(F===!0)return;G!==null&&G.renderStart(b,k);const Y=ae.enabled===!0&&ae.isPresenting===!0,j=U!==null&&(L===null||Y)&&U.begin(C,L);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),ae.enabled===!0&&ae.isPresenting===!0&&(U===null||U.isCompositing()===!1)&&(ae.cameraAutoUpdate===!0&&ae.updateCamera(k),k=ae.getCamera()),b.isScene===!0&&b.onBeforeRender(C,b,k,L),w=Q.get(b,T.length),w.init(k),w.state.textureUnits=ke.getTextureUnits(),T.push(w),St.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),k.isArrayCamera?Jt.setFromArrayCamera(k):$e.setFromProjectionMatrix(St,gi,k.reversedDepth),bn=this.localClippingEnabled,It=ee.init(this.clippingPlanes,bn),M=pe.get(b,x.length),M.init(),x.push(M),this.info.render.frame++,ae.enabled===!0&&ae.isPresenting===!0){const Te=C.xr.getDepthSensingMesh();Te!==null&&Pu(Te,k,-1/0,C.sortObjects)}Pu(b,k,0,C.sortObjects),M.finish(),G!==null&&G.updateLights(w.state.lightsArray),C.sortObjects===!0&&M.sort(He,Pt),Kn=ae.enabled===!1||ae.isPresenting===!1||ae.hasDepthSensing()===!1,Kn&&D.addToRenderList(M,b),this.info.autoReset===!0&&this.info.reset(),It===!0&&ee.beginShadows();const $=w.state.shadowsArray;if(de.render($,b,k),It===!0&&ee.endShadows(),(j&&U.hasRenderPass())===!1){const Te=M.opaque,fe=M.transmissive;if(w.setupLights(),k.isArrayCamera){const ye=k.cameras;if(fe.length>0)for(let Re=0,ze=ye.length;Re<ze;Re++){const Ye=ye[Re];am(Te,fe,b,Ye)}Kn&&D.render(b);for(let Re=0,ze=ye.length;Re<ze;Re++){const Ye=ye[Re];sm(M,b,Ye,Ye.viewport)}}else fe.length>0&&am(Te,fe,b,k),Kn&&D.render(b),sm(M,b,k)}L!==null&&P===0&&(ke.updateMultisampleRenderTarget(L),ke.updateRenderTargetMipmap(L)),j&&U.end(C),b.isScene===!0&&b.onAfterRender(C,b,k),ue.resetDefaultState(),I=-1,z=null,T.pop(),T.length>0?(w=T[T.length-1],ke.setTextureUnits(w.state.textureUnits),It===!0&&ee.setGlobalState(C.clippingPlanes,w.state.camera)):w=null,x.pop(),x.length>0?M=x[x.length-1]:M=null,G!==null&&G.renderEnd()};function Pu(b,k,Y,j){if(b.visible===!1)return;if(b.layers.test(k.layers)){if(b.isGroup)Y=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(k);else if(b.isLight)w.pushLight(b),b.castShadow&&w.pushShadow(b);else if(b.isSprite){const Te=k.isArrayCamera?Jt:$e;if(!b.frustumCulled||b.intersectsFrustum(Te)){j&&Vt.setFromMatrixPosition(b.matrixWorld).applyMatrix4(St);const fe=re.update(b),ye=b.material;ye.visible&&M.push(b,fe,ye,Y,Vt.z,null,k)}}else if(b.isMesh||b.isLine||b.isPoints){const Te=k.isArrayCamera?Jt:$e;if(!b.frustumCulled||b.intersectsFrustum(Te)){const fe=re.update(b),ye=b.material;if(j&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),Vt.copy(b.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),Vt.copy(fe.boundingSphere.center)),Vt.applyMatrix4(b.matrixWorld).applyMatrix4(St)),Array.isArray(ye)){const Re=fe.groups;for(let ze=0,Ye=Re.length;ze<Ye;ze++){const Ae=Re[ze],qe=ye[Ae.materialIndex];qe&&qe.visible&&M.push(b,fe,qe,Y,Vt.z,Ae,k)}}else ye.visible&&M.push(b,fe,ye,Y,Vt.z,null,k)}}}const me=b.children;for(let Te=0,fe=me.length;Te<fe;Te++)Pu(me[Te],k,Y,j)}function sm(b,k,Y,j){const{opaque:$,transmissive:me,transparent:Te}=b;w.setupLightsView(Y),It===!0&&ee.setGlobalState(C.clippingPlanes,Y),j&&_e.viewport(Z.copy(j)),$.length>0&&Jo($,k,Y),me.length>0&&Jo(me,k,Y),Te.length>0&&Jo(Te,k,Y),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function am(b,k,Y,j){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[j.id]===void 0){const Ae=gt.has("EXT_color_buffer_half_float")||gt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[j.id]=new Ii(1,1,{generateMipmaps:!0,type:Ae?Fi:zn,minFilter:Lr,samples:Math.max(4,_t.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ke.workingColorSpace})}const me=w.state.transmissionRenderTarget[j.id],Te=j.viewport||Z;me.setSize(Te.z*C.transmissionResolutionScale,Te.w*C.transmissionResolutionScale);const fe=C.getRenderTarget(),ye=C.getActiveCubeFace(),Re=C.getActiveMipmapLevel();C.setRenderTarget(me),C.getClearColor(K),le=C.getClearAlpha(),le<1&&C.setClearColor(16777215,.5),C.clear(),Kn&&D.render(Y);const ze=C.toneMapping;C.toneMapping=ir;const Ye=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),w.setupLightsView(j),It===!0&&ee.setGlobalState(C.clippingPlanes,j),Jo(b,Y,j),ke.updateMultisampleRenderTarget(me),ke.updateRenderTargetMipmap(me),gt.has("WEBGL_multisampled_render_to_texture")===!1){let Ae=!1;for(let qe=0,Nt=k.length;qe<Nt;qe++){const ht=k[qe],{object:lt,geometry:an,material:be,group:mn}=ht;if(be.side===qi&&lt.layers.test(j.layers)){const et=be.side;be.side=wn,be.needsUpdate=!0,om(lt,Y,j,an,be,mn),be.side=et,be.needsUpdate=!0,Ae=!0}}Ae===!0&&(ke.updateMultisampleRenderTarget(me),ke.updateRenderTargetMipmap(me))}C.setRenderTarget(fe,ye,Re),C.setClearColor(K,le),Ye!==void 0&&(j.viewport=Ye),C.toneMapping=ze}function Jo(b,k,Y){const j=k.isScene===!0?k.overrideMaterial:null;for(let $=0,me=b.length;$<me;$++){const Te=b[$],{object:fe,geometry:ye,group:Re}=Te;let ze=Te.material;ze.allowOverride===!0&&j!==null&&(ze=j),fe.layers.test(Y.layers)&&om(fe,k,Y,ye,ze,Re)}}function om(b,k,Y,j,$,me){G!==null&&$.isNodeMaterial&&G.setObject(b,$),b.onBeforeRender(C,k,Y,j,$,me),b.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),$.onBeforeRender(C,k,Y,j,b,me),$.transparent===!0&&$.side===qi&&$.forceSinglePass===!1?($.side=wn,$.needsUpdate=!0,C.renderBufferDirect(Y,k,j,$,b,me),$.side=Ms,$.needsUpdate=!0,C.renderBufferDirect(Y,k,j,$,b,me),$.side=qi):C.renderBufferDirect(Y,k,j,$,b,me),b.onAfterRender(C,k,Y,j,$,me)}function lm(b){let k=0;for(const Y of b)Y.texture!==null&&k++;return k}function La(b,k,Y){k.isScene!==!0&&(k=qn);const j=De.get(b),$=w.state.lights,me=w.state.shadowsArray,Te=$.state.version,fe=ne.getParameters(b,$.state,me,k,Y,w.state.lightProbeGridArray),ye=ne.getProgramCacheKey(fe);let Re=j.programs;j.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?k.environment:null,j.fog=k.fog;const ze=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;j.envMap=R.get(b.envMap||j.environment,ze),j.envMapRotation=j.environment!==null&&b.envMap===null?k.environmentRotation:b.envMapRotation,Re===void 0&&(b.addEventListener("dispose",it),Re=new Map,j.programs=Re,j.programVariants=new Map);let Ye=Re.get(ye);if(Ye!==void 0){if(j.currentProgram===Ye&&j.lightsStateVersion===Te)return um(b,fe),Ye}else fe.uniforms=ne.getUniforms(b),G!==null&&b.isNodeMaterial&&G.build(b,Y,fe),b.onBeforeCompile(fe,C),Ye=ne.acquireProgram(fe,ye),Re.set(ye,Ye),j.uniforms=fe.uniforms;const Ae=j.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ae.clippingPlanes=ee.uniform),um(b,fe),j.needsLights=LS(b),j.lightsStateVersion=Te,j.needsLights&&(Ae.ambientLightColor.value=$.state.ambient,Ae.lightProbe.value=$.state.probe,Ae.sunLights.value=$.state.sun,Ae.sunLightShadows.value=$.state.sunShadow,Ae.directionalLights.value=$.state.directional,Ae.directionalLightShadows.value=$.state.directionalShadow,Ae.spotLights.value=$.state.spot,Ae.spotLightShadows.value=$.state.spotShadow,Ae.rectAreaLights.value=$.state.rectArea,Ae.ltc_1.value=$.state.rectAreaLTC1,Ae.ltc_2.value=$.state.rectAreaLTC2,Ae.pointLights.value=$.state.point,Ae.pointLightShadows.value=$.state.pointShadow,Ae.hemisphereLights.value=$.state.hemi,Ae.sunShadowMatrix.value=$.state.sunShadowMatrix,Ae.sunShadowCascade.value=$.state.sunShadowCascade,Ae.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Ae.spotLightMatrix.value=$.state.spotLightMatrix,Ae.spotLightMap.value=$.state.spotLightMap,Ae.pointShadowMatrix.value=$.state.pointShadowMatrix),j.numLightProbeGrids=lm(w.state.lightProbeGridArray),j.currentProgram=Ye,j.uniformsList=null,Ye}function CS(b,k,Y,j,$){const me=De.get(b),Te=me.currentProgram.id+","+j+","+$;let fe=me.programVariants.get(Te);return fe===void 0?(fe=La(b,k,Y),me.programVariants.set(Te,fe)):(me.currentProgram=fe,me.uniformsList=null,me.outputColorSpace=j,me.toneMapping=$),fe}function cm(b){if(b.uniformsList===null){const k=b.currentProgram.getUniforms();b.uniformsList=xc.seqWithValue(k.seq,b.uniforms)}return b.uniformsList}function um(b,k){const Y=De.get(b);Y.outputColorSpace=k.outputColorSpace,Y.batching=k.batching,Y.batchingColor=k.batchingColor,Y.instancing=k.instancing,Y.instancingColor=k.instancingColor,Y.instancingMorph=k.instancingMorph,Y.skinning=k.skinning,Y.morphTargets=k.morphTargets,Y.morphNormals=k.morphNormals,Y.morphColors=k.morphColors,Y.morphTargetsCount=k.morphTargetsCount,Y.numClippingPlanes=k.numClippingPlanes,Y.numIntersection=k.numClipIntersection,Y.vertexAlphas=k.vertexAlphas,Y.vertexTangents=k.vertexTangents,Y.toneMapping=k.toneMapping}function PS(b,k,Y,j,$){k.isScene!==!0&&(k=qn),ke.resetTextureUnits();const me=k.fog,Te=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?k.environment:null,fe=L===null?C.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ke.workingColorSpace,ye=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Re=R.get(j.envMap||Te,ye),ze=j.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Ye=!!Y.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ae=!!Y.morphAttributes.position,qe=!!Y.morphAttributes.normal,Nt=!!Y.morphAttributes.color;let ht=ir;j.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ht=C.toneMapping);const lt=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,an=lt!==void 0?lt.length:0,be=De.get(j),mn=w.state.lights;if(It===!0&&(bn===!0||b!==z)){const yt=b===z&&j.id===I;ee.setState(j,b,yt)}let et=!1,Qr=!1;j.version===be.__version?be.needsLights&&be.lightsStateVersion!==mn.state.version||$.isBatchedMesh&&be.batching===!1||!$.isBatchedMesh&&be.batching===!0||$.isBatchedMesh&&be.batchingColor===!0&&$._colorsTexture===null||$.isBatchedMesh&&be.batchingColor===!1&&$._colorsTexture!==null||$.isInstancedMesh&&be.instancing===!1||!$.isInstancedMesh&&be.instancing===!0||$.isSkinnedMesh&&be.skinning===!1||!$.isSkinnedMesh&&be.skinning===!0||$.isInstancedMesh&&be.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&be.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&be.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&be.instancingMorph===!1&&$.morphTexture!==null||be.envMap!==Re||j.fog===!0&&be.fog!==me||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==ee.numPlanes||be.numIntersection!==ee.numIntersection)||be.vertexAlphas!==ze||be.vertexTangents!==Ye||be.morphTargets!==Ae||be.morphNormals!==qe||be.morphColors!==Nt||be.morphTargetsCount!==an||be.numLightProbeGrids!==lm(w.state.lightProbeGridArray)?et=!0:(be.outputColorSpace!==fe||be.toneMapping!==ht)&&(Qr=!0):(et=!0,be.__version=j.version);let on=be.currentProgram;(et===!0||Qr===!0)&&(on=Qr===!0?CS(j,k,$,fe,ht):La(j,k,$),G&&j.isNodeMaterial&&G.onUpdateProgram(j,on,be));let Qo=!1,mr=!1,es=!1;const Ze=on.getUniforms(),Qt=be.uniforms;if(_e.useProgram(on.program)&&(Qo=!0,mr=!0,es=!0),j.id!==I&&(I=j.id,mr=!0),Qo||z!==b){_e.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ze.setValue(H,"projectionMatrix",b.projectionMatrix),Ze.setValue(H,"viewMatrix",b.matrixWorldInverse);const jt=Ze.map.cameraPosition;jt!==void 0&&jt.setValue(H,Mi.setFromMatrixPosition(b.matrixWorld)),_t.logarithmicDepthBuffer&&Ze.setValue(H,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ze.setValue(H,"isOrthographic",b.isOrthographicCamera===!0),z!==b&&(z=b,mr=!0,es=!0)}if(be.needsLights&&(mn.state.sunShadowMap.length>0&&Ze.setValue(H,"sunShadowMap",mn.state.sunShadowMap,ke),mn.state.directionalShadowMap.length>0&&Ze.setValue(H,"directionalShadowMap",mn.state.directionalShadowMap,ke),mn.state.spotShadowMap.length>0&&Ze.setValue(H,"spotShadowMap",mn.state.spotShadowMap,ke),mn.state.pointShadowMap.length>0&&Ze.setValue(H,"pointShadowMap",mn.state.pointShadowMap,ke)),$.isSkinnedMesh){Ze.setOptional(H,$,"bindMatrix"),Ze.setOptional(H,$,"bindMatrixInverse");const yt=$.skeleton;yt&&(yt.boneTexture===null&&yt.computeBoneTexture(),Ze.setValue(H,"boneTexture",yt.boneTexture,ke))}$.isBatchedMesh&&(Ze.setOptional(H,$,"batchingTexture"),Ze.setValue(H,"batchingTexture",$._matricesTexture,ke),Ze.setOptional(H,$,"batchingIdTexture"),Ze.setValue(H,"batchingIdTexture",$._indirectTexture,ke),Ze.setOptional(H,$,"batchingColorTexture"),$._colorsTexture!==null&&Ze.setValue(H,"batchingColorTexture",$._colorsTexture,ke));const oi=Y.morphAttributes;if((oi.position!==void 0||oi.normal!==void 0||oi.color!==void 0)&&te.update($,Y,on),(mr||be.receiveShadow!==$.receiveShadow)&&(be.receiveShadow=$.receiveShadow,Ze.setValue(H,"receiveShadow",$.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&k.environment!==null&&(Qt.envMapIntensity.value=k.environmentIntensity),Qt.dfgLUT!==void 0&&(Qt.dfgLUT.value=aC()),mr){if(Ze.setValue(H,"toneMappingExposure",C.toneMappingExposure),be.needsLights&&NS(Qt,es),me&&j.fog===!0&&ce.refreshFogUniforms(Qt,me),ce.refreshMaterialUniforms(Qt,j,Se,Ce,w.state.transmissionRenderTarget[b.id]),be.needsLights&&be.numLightProbeGrids>0){const yt=E;let jt=0;for(const Oi of w.state.lightProbeGridArray)Oi.texture!==null&&(yt.textures[jt]=Oi.texture,yt.min[jt]=Oi.boundingBox.min,yt.max[jt]=Oi.boundingBox.max,yt.resolution[jt]=Oi.resolution,jt++);for(const Oi in yt)yt[Oi].length=jt;Qt.probesSH.value=yt.textures,Qt.probesMin.value=yt.min,Qt.probesMax.value=yt.max,Qt.probesResolution.value=yt.resolution}xc.upload(H,cm(be),Qt,ke)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(xc.upload(H,cm(be),Qt,ke),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ze.setValue(H,"center",$.center),Ze.setValue(H,"modelViewMatrix",$.modelViewMatrix),Ze.setValue(H,"normalMatrix",$.normalMatrix),Ze.setValue(H,"modelMatrix",$.matrixWorld),j.uniformsGroups!==void 0){const yt=j.uniformsGroups;for(let jt=0,Oi=yt.length;jt<Oi;jt++){const hm=yt[jt];Pe.update(hm,on),Pe.bind(hm,on)}}return on}function NS(b,k){b.ambientLightColor.needsUpdate=k,b.lightProbe.needsUpdate=k,b.sunLights.needsUpdate=k,b.sunLightShadows.needsUpdate=k,b.directionalLights.needsUpdate=k,b.directionalLightShadows.needsUpdate=k,b.pointLights.needsUpdate=k,b.pointLightShadows.needsUpdate=k,b.spotLights.needsUpdate=k,b.spotLightShadows.needsUpdate=k,b.rectAreaLights.needsUpdate=k,b.hemisphereLights.needsUpdate=k}function LS(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return q},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(b,k,Y){const j=De.get(b);j.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),De.get(b.texture).__webglTexture=k,De.get(b.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Y,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,k){const Y=De.get(b);Y.__webglFramebuffer=k,Y.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(b,k=0,Y=0){L=b,q=k,P=Y;let j=null,$=!1,me=!1;if(b){const fe=De.get(b);if(fe.__useDefaultFramebuffer!==void 0){_e.bindFramebuffer(H.FRAMEBUFFER,fe.__webglFramebuffer),Z.copy(b.viewport),ie.copy(b.scissor),Ee=b.scissorTest,_e.viewport(Z),_e.scissor(ie),_e.setScissorTest(Ee),I=-1;return}else if(fe.__webglFramebuffer===void 0)ke.setupRenderTarget(b);else if(fe.__hasExternalTextures)ke.rebindTextures(b,De.get(b.texture).__webglTexture,De.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const ze=b.depthTexture;if(fe.__boundDepthTexture!==ze){if(ze!==null&&De.has(ze)&&(b.width!==ze.image.width||b.height!==ze.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");ke.setupDepthRenderbuffer(b)}}const ye=b.texture;(ye.isData3DTexture||ye.isDataArrayTexture||ye.isCompressedArrayTexture)&&(me=!0);const Re=De.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Re[k])?j=Re[k][Y]:j=Re[k],$=!0):b.samples>0&&ke.useMultisampledRTT(b)===!1?j=De.get(b).__webglMultisampledFramebuffer:Array.isArray(Re)?j=Re[Y]:j=Re,Z.copy(b.viewport),ie.copy(b.scissor),Ee=b.scissorTest}else Z.copy(Ue).multiplyScalar(Se).floor(),ie.copy(nt).multiplyScalar(Se).floor(),Ee=ot;if(Y!==0&&(j=B),_e.bindFramebuffer(H.FRAMEBUFFER,j)&&_e.drawBuffers(b,j),_e.viewport(Z),_e.scissor(ie),_e.setScissorTest(Ee),$){const fe=De.get(b.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+k,fe.__webglTexture,Y)}else if(me){const fe=k;for(let ye=0;ye<b.textures.length;ye++){const Re=De.get(b.textures[ye]);H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0+ye,Re.__webglTexture,Y,fe)}}else if(b!==null&&Y!==0){const fe=De.get(b.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,fe.__webglTexture,Y)}I=-1};function dm(b){const k=De.get(b);return(k.__readFormat!==b.format||k.__readType!==b.type)&&(k.__readFormat=b.format,k.__readType=b.type,k.__formatReadable=_t.textureFormatReadable(b.format),k.__typeReadable=_t.textureTypeReadable(b.type)),k}this.readRenderTargetPixels=function(b,k,Y,j,$,me,Te,fe=0){if(!(b&&b.isWebGLRenderTarget)){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=De.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0&&(ye=ye[Te],Array.isArray(ye)&&(ye=ye[0])),ye){_e.bindFramebuffer(H.FRAMEBUFFER,ye);try{const Re=b.textures[fe],ze=Re.format,Ye=Re.type;b.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+fe);const Ae=dm(Re);if(Ae.__formatReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ae.__typeReadable===!1){Je("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=b.width-j&&Y>=0&&Y<=b.height-$&&H.readPixels(k,Y,j,$,oe.convert(ze),oe.convert(Ye),me)}finally{const Re=L!==null?De.get(L).__webglFramebuffer:null;_e.bindFramebuffer(H.FRAMEBUFFER,Re)}}},this.readRenderTargetPixelsAsync=async function(b,k,Y,j,$,me,Te,fe=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=De.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&Te!==void 0&&(ye=ye[Te],Array.isArray(ye)&&(ye=ye[0])),ye)if(k>=0&&k<=b.width-j&&Y>=0&&Y<=b.height-$){_e.bindFramebuffer(H.FRAMEBUFFER,ye);const Re=b.textures[fe],ze=Re.format,Ye=Re.type;b.textures.length>1&&H.readBuffer(H.COLOR_ATTACHMENT0+fe);const Ae=dm(Re);if(Ae.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ae.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const qe=H.createBuffer();H.bindBuffer(H.PIXEL_PACK_BUFFER,qe),H.bufferData(H.PIXEL_PACK_BUFFER,me.byteLength,H.STREAM_READ),H.readPixels(k,Y,j,$,oe.convert(ze),oe.convert(Ye),0),H.bindBuffer(H.PIXEL_PACK_BUFFER,null);const Nt=L!==null?De.get(L).__webglFramebuffer:null;_e.bindFramebuffer(H.FRAMEBUFFER,Nt);const ht=H.fenceSync(H.SYNC_GPU_COMMANDS_COMPLETE,0);return H.flush(),await M1(H,ht,4),H.bindBuffer(H.PIXEL_PACK_BUFFER,qe),H.getBufferSubData(H.PIXEL_PACK_BUFFER,0,me),H.bindBuffer(H.PIXEL_PACK_BUFFER,null),H.deleteBuffer(qe),H.deleteSync(ht),me}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,k=null,Y=0){const j=Math.pow(2,-Y),$=Math.floor(b.image.width*j),me=Math.floor(b.image.height*j),Te=k!==null?k.x:0,fe=k!==null?k.y:0;ke.setTexture2D(b,0),H.copyTexSubImage2D(H.TEXTURE_2D,Y,0,0,Te,fe,$,me),_e.unbindTexture()},this.copyTextureToTexture=function(b,k,Y=null,j=null,$=0,me=0){let Te,fe,ye,Re,ze,Ye,Ae,qe,Nt;const ht=b.isCompressedTexture?b.mipmaps[me]:b.image;if(Y!==null)Te=Y.max.x-Y.min.x,fe=Y.max.y-Y.min.y,ye=Y.isBox3?Y.max.z-Y.min.z:1,Re=Y.min.x,ze=Y.min.y,Ye=Y.isBox3?Y.min.z:0;else{const Ze=Math.pow(2,-$);Te=Math.floor(ht.width*Ze),fe=Math.floor(ht.height*Ze),b.isDataArrayTexture?ye=ht.depth:b.isData3DTexture?ye=Math.floor(ht.depth*Ze):ye=1,Re=0,ze=0,Ye=0}j!==null?(Ae=j.x,qe=j.y,Nt=j.z):(Ae=0,qe=0,Nt=0);const lt=oe.convert(k.format),an=oe.convert(k.type);let be;k.isData3DTexture?(ke.setTexture3D(k,0),be=H.TEXTURE_3D):k.isDataArrayTexture||k.isCompressedArrayTexture?(ke.setTexture2DArray(k,0),be=H.TEXTURE_2D_ARRAY):(ke.setTexture2D(k,0),be=H.TEXTURE_2D),_e.activeTexture(H.TEXTURE0),_e.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,k.flipY),_e.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,k.premultiplyAlpha),_e.pixelStorei(H.UNPACK_ALIGNMENT,k.unpackAlignment);const mn=_e.getParameter(H.UNPACK_ROW_LENGTH),et=_e.getParameter(H.UNPACK_IMAGE_HEIGHT),Qr=_e.getParameter(H.UNPACK_SKIP_PIXELS),on=_e.getParameter(H.UNPACK_SKIP_ROWS),Qo=_e.getParameter(H.UNPACK_SKIP_IMAGES);_e.pixelStorei(H.UNPACK_ROW_LENGTH,ht.width),_e.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ht.height),_e.pixelStorei(H.UNPACK_SKIP_PIXELS,Re),_e.pixelStorei(H.UNPACK_SKIP_ROWS,ze),_e.pixelStorei(H.UNPACK_SKIP_IMAGES,Ye);const mr=b.isDataArrayTexture||b.isData3DTexture,es=k.isDataArrayTexture||k.isData3DTexture;if(b.isDepthTexture){const Ze=De.get(b),Qt=De.get(k),oi=De.get(Ze.__renderTarget),yt=De.get(Qt.__renderTarget);_e.bindFramebuffer(H.READ_FRAMEBUFFER,oi.__webglFramebuffer),_e.bindFramebuffer(H.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let jt=0;jt<ye;jt++)mr&&(H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,De.get(b).__webglTexture,$,Ye+jt),H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,De.get(k).__webglTexture,me,Nt+jt)),H.blitFramebuffer(Re,ze,Re+Te,ze+fe,Ae,qe,Ae+Te,qe+fe,H.DEPTH_BUFFER_BIT,H.NEAREST);_e.bindFramebuffer(H.READ_FRAMEBUFFER,null),_e.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else if($!==0||b.isRenderTargetTexture||De.has(b)){const Ze=De.get(b),Qt=De.get(k);_e.bindFramebuffer(H.READ_FRAMEBUFFER,N),_e.bindFramebuffer(H.DRAW_FRAMEBUFFER,V);for(let oi=0;oi<ye;oi++)mr?H.framebufferTextureLayer(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ze.__webglTexture,$,Ye+oi):H.framebufferTexture2D(H.READ_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Ze.__webglTexture,$),es?H.framebufferTextureLayer(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,Qt.__webglTexture,me,Nt+oi):H.framebufferTexture2D(H.DRAW_FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_2D,Qt.__webglTexture,me),$!==0?H.blitFramebuffer(Re,ze,Re+Te,ze+fe,Ae,qe,Ae+Te,qe+fe,H.COLOR_BUFFER_BIT,H.NEAREST):es?H.copyTexSubImage3D(be,me,Ae,qe,Nt+oi,Re,ze,Te,fe):H.copyTexSubImage2D(be,me,Ae,qe,Re,ze,Te,fe);_e.bindFramebuffer(H.READ_FRAMEBUFFER,null),_e.bindFramebuffer(H.DRAW_FRAMEBUFFER,null)}else es?b.isDataTexture||b.isData3DTexture?H.texSubImage3D(be,me,Ae,qe,Nt,Te,fe,ye,lt,an,ht.data):k.isCompressedArrayTexture?H.compressedTexSubImage3D(be,me,Ae,qe,Nt,Te,fe,ye,lt,ht.data):H.texSubImage3D(be,me,Ae,qe,Nt,Te,fe,ye,lt,an,ht):b.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,me,Ae,qe,Te,fe,lt,an,ht.data):b.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,me,Ae,qe,ht.width,ht.height,lt,ht.data):H.texSubImage2D(H.TEXTURE_2D,me,Ae,qe,Te,fe,lt,an,ht);_e.pixelStorei(H.UNPACK_ROW_LENGTH,mn),_e.pixelStorei(H.UNPACK_IMAGE_HEIGHT,et),_e.pixelStorei(H.UNPACK_SKIP_PIXELS,Qr),_e.pixelStorei(H.UNPACK_SKIP_ROWS,on),_e.pixelStorei(H.UNPACK_SKIP_IMAGES,Qo),me===0&&k.generateMipmaps===!0&&k.mipmapsAutoUpdate===!0&&H.generateMipmap(be),_e.unbindTexture()},this.initRenderTarget=function(b){De.get(b).__webglFramebuffer===void 0&&ke.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?ke.setTextureCube(b,0):b.isData3DTexture?ke.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?ke.setTexture2DArray(b,0):ke.setTexture2D(b,0),_e.unbindTexture()},this.resetState=function(){q=0,P=0,L=null,_e.reset(),ue.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return gi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const n=this.getContext();n.drawingBufferColorSpace=Ke._getDrawingBufferColorSpace(e),n.unpackColorSpace=Ke._getUnpackColorSpace()}}const H0={type:"change"},Zp={type:"start"},yS={type:"end"},Kl=new qo,G0=new Yi,lC=Math.cos(70*A1.DEG2RAD),Ft=new O,Rn=2*Math.PI,tt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Wd=1e-6;class MS extends fw{constructor(e,n=null){super(e,n),this.state=tt.NONE,this.target=new O,this.cursor=new O,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:fa.ROTATE,MIDDLE:fa.DOLLY,RIGHT:fa.PAN},this.touches={ONE:sa.ROTATE,TWO:sa.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="auto",this._domElementKeyEvents=null,this._lastPosition=new O,this._lastQuaternion=new ur,this._lastTargetPosition=new O,this._quat=new ur().setFromUnitVectors(e.up,new O(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new _0,this._sphericalDelta=new _0,this._scale=1,this._panOffset=new O,this._rotateStart=new Ne,this._rotateEnd=new Ne,this._rotateDelta=new Ne,this._panStart=new Ne,this._panEnd=new Ne,this._panDelta=new Ne,this._dollyStart=new Ne,this._dollyEnd=new Ne,this._dollyDelta=new Ne,this._dollyDirection=new O,this._mouse=new Ne,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=uC.bind(this),this._onPointerDown=cC.bind(this),this._onPointerUp=dC.bind(this),this._onContextMenu=vC.bind(this),this._onMouseWheel=pC.bind(this),this._onKeyDown=mC.bind(this),this._onTouchStart=gC.bind(this),this._onTouchMove=_C.bind(this),this._onMouseDown=hC.bind(this),this._onMouseMove=fC.bind(this),this._interceptControlDown=xC.bind(this),this._interceptControlUp=SC.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor="auto"}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=tt.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this.domElement.style.cursor="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(H0),this.update(),this.state=tt.NONE}pan(e,n){this._pan(e,n),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){const n=this.object.position;Ft.copy(n).sub(this.target),Ft.applyQuaternion(this._quat),this._spherical.setFromVector3(Ft),this.autoRotate&&this.state===tt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(i)&&isFinite(r)&&(i<-Math.PI?i+=Rn:i>Math.PI&&(i-=Rn),r<-Math.PI?r+=Rn:r>Math.PI&&(r-=Rn),i<=r?this._spherical.theta=Math.max(i,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+r)/2?Math.max(i,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let s=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),s=a!=this._spherical.radius}if(Ft.setFromSpherical(this._spherical),Ft.applyQuaternion(this._quatInverse),n.copy(this.target).add(Ft),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){const o=Ft.length();a=this._clampDistance(o*this._scale);const c=o-a;this.object.position.addScaledVector(this._dollyDirection,c),this.object.updateMatrixWorld(),s=!!c}else if(this.object.isOrthographicCamera){const o=new O(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const c=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),s=c!==this.object.zoom;const l=new O(this._mouse.x,this._mouse.y,0);l.unproject(this.object),this.object.position.sub(l).add(o),this.object.updateMatrixWorld(),a=Ft.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Kl.origin.copy(this.object.position),Kl.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Kl.direction))<lC?this.object.lookAt(this.target):(G0.setFromNormalAndCoplanarPoint(this.object.up,this.target),Kl.intersectPlane(G0,this.target))))}else if(this.object.isOrthographicCamera){const a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),s=!0)}return this._scale=1,this._performCursorZoom=!1,s||this._lastPosition.distanceToSquared(this.object.position)>Wd||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Wd||this._lastTargetPosition.distanceToSquared(this.target)>Wd?(this.dispatchEvent(H0),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?Rn/60*this.autoRotateSpeed*e:Rn/60/60*this.autoRotateSpeed}_getZoomScale(e){const n=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*n)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,n){Ft.setFromMatrixColumn(n,0),Ft.multiplyScalar(-e),this._panOffset.add(Ft)}_panUp(e,n){this.screenSpacePanning===!0?Ft.setFromMatrixColumn(n,1):(Ft.setFromMatrixColumn(n,0),Ft.crossVectors(this.object.up,Ft)),Ft.multiplyScalar(e),this._panOffset.add(Ft)}_pan(e,n){const i=this.domElement;if(this.object.isPerspectiveCamera){const r=this.object.position;Ft.copy(r).sub(this.target);let s=Ft.length();s*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*s/i.clientHeight,this.object.matrix),this._panUp(2*n*s/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(n*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,n){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),r=e-i.left,s=n-i.top,a=i.width,o=i.height;this._mouse.x=r/a*2-1,this._mouse.y=-(s/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let n=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),n=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),n=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),n=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-Rn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),n=!0;break}n&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._rotateStart.set(i,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panStart.set(i,r)}}_handleTouchStartDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyStart.set(0,s)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const i=this._getSecondPointerPosition(e),r=.5*(e.pageX+i.x),s=.5*(e.pageY+i.y);this._rotateEnd.set(r,s)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const n=this.domElement;this._rotateLeft(Rn*this._rotateDelta.x/n.clientHeight),this._rotateUp(Rn*this._rotateDelta.y/n.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const n=this._getSecondPointerPosition(e),i=.5*(e.pageX+n.x),r=.5*(e.pageY+n.y);this._panEnd.set(i,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const n=this._getSecondPointerPosition(e),i=e.pageX-n.x,r=e.pageY-n.y,s=Math.sqrt(i*i+r*r);this._dollyEnd.set(0,s),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const a=(e.pageX+n.x)*.5,o=(e.pageY+n.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId){this._pointers.splice(n,1);return}}_isTrackingPointer(e){for(let n=0;n<this._pointers.length;n++)if(this._pointers[n]==e.pointerId)return!0;return!1}_trackPointer(e){let n=this._pointerPositions[e.pointerId];n===void 0&&(n=new Ne,this._pointerPositions[e.pointerId]=n),n.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const n=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[n]}_customWheelEvent(e){const n=e.deltaMode,i={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(n){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function cC(t){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(t.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(t)&&(this._addPointer(t),t.pointerType==="touch"?this._onTouchStart(t):this._onMouseDown(t),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function uC(t){this.enabled!==!1&&(t.pointerType==="touch"?this._onTouchMove(t):this._onMouseMove(t))}function dC(t){switch(this._removePointer(t),this._pointers.length){case 0:this.domElement.releasePointerCapture(t.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(yS),this.state=tt.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:const e=this._pointers[0],n=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:n.x,pageY:n.y});break}}function hC(t){let e;switch(t.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case fa.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(t),this.state=tt.DOLLY;break;case fa.ROTATE:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=tt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=tt.ROTATE}break;case fa.PAN:if(t.ctrlKey||t.metaKey||t.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(t),this.state=tt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(t),this.state=tt.PAN}break;default:this.state=tt.NONE}this.state!==tt.NONE&&this.dispatchEvent(Zp)}function fC(t){switch(this.state){case tt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(t);break;case tt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(t);break;case tt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(t);break}}function pC(t){this.enabled===!1||this.enableZoom===!1||this.state!==tt.NONE||(t.preventDefault(),this.dispatchEvent(Zp),this._handleMouseWheel(this._customWheelEvent(t)),this.dispatchEvent(yS))}function mC(t){this.enabled!==!1&&this._handleKeyDown(t)}function gC(t){switch(this._trackPointer(t),this._pointers.length){case 1:switch(this.touches.ONE){case sa.ROTATE:if(this.enableRotate===!1){this.state=tt.NONE;break}this._handleTouchStartRotate(t),this.state=tt.TOUCH_ROTATE;break;case sa.PAN:if(this.enablePan===!1){this.state=tt.NONE;break}this._handleTouchStartPan(t),this.state=tt.TOUCH_PAN;break;default:this.state=tt.NONE}break;case 2:switch(this.touches.TWO){case sa.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(t),this.state=tt.TOUCH_DOLLY_PAN;break;case sa.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(t),this.state=tt.TOUCH_DOLLY_ROTATE;break;default:this.state=tt.NONE}break;default:this.state=tt.NONE}this.state!==tt.NONE&&this.dispatchEvent(Zp)}function _C(t){switch(this._trackPointer(t),this.state){case tt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(t),this.update();break;case tt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(t),this.update();break;case tt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(t),this.update();break;case tt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(t),this.update();break;default:this.state=tt.NONE}}function vC(t){this.enabled!==!1&&t.preventDefault()}function xC(t){t.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function SC(t){t.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const yC="modulepreload",MC=function(t){return"/"+t},V0={},EC=function(e,n,i){let r=Promise.resolve();if(n&&n.length>0){document.getElementsByTagName("link");const a=document.querySelector("meta[property=csp-nonce]"),o=(a==null?void 0:a.nonce)||(a==null?void 0:a.getAttribute("nonce"));r=Promise.allSettled(n.map(c=>{if(c=MC(c),c in V0)return;V0[c]=!0;const l=c.endsWith(".css"),d=l?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${d}`))return;const h=document.createElement("link");if(h.rel=l?"stylesheet":yC,l||(h.as="script"),h.crossOrigin="",h.href=c,o&&h.setAttribute("nonce",o),document.head.appendChild(h),l)return new Promise((u,f)=>{h.addEventListener("load",u),h.addEventListener("error",()=>f(new Error(`Unable to preload CSS for ${c}`)))})}))}function s(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return r.then(a=>{for(const o of a||[])o.status==="rejected"&&s(o.reason);return e().catch(s)})};function wC(t){return t}function TC(t){if(t==null)return wC;var e,n,i=t.scale[0],r=t.scale[1],s=t.translate[0],a=t.translate[1];return function(o,c){c||(e=n=0);var l=2,d=o.length,h=new Array(d);for(h[0]=(e+=o[0])*i+s,h[1]=(n+=o[1])*r+a;l<d;)h[l]=o[l],++l;return h}}function AC(t,e){for(var n,i=t.length,r=i-e;r<--i;)n=t[r],t[r++]=t[i],t[i]=n}function bC(t,e){return typeof e=="string"&&(e=t.objects[e]),e.type==="GeometryCollection"?{type:"FeatureCollection",features:e.geometries.map(function(n){return W0(t,n)})}:W0(t,e)}function W0(t,e){var n=e.id,i=e.bbox,r=e.properties==null?{}:e.properties,s=ES(t,e);return n==null&&i==null?{type:"Feature",properties:r,geometry:s}:i==null?{type:"Feature",id:n,properties:r,geometry:s}:{type:"Feature",id:n,bbox:i,properties:r,geometry:s}}function ES(t,e){var n=TC(t.transform),i=t.arcs;function r(d,h){h.length&&h.pop();for(var u=i[d<0?~d:d],f=0,g=u.length;f<g;++f)h.push(n(u[f],f));d<0&&AC(h,g)}function s(d){return n(d)}function a(d){for(var h=[],u=0,f=d.length;u<f;++u)r(d[u],h);return h.length<2&&h.push(h[0]),h}function o(d){for(var h=a(d);h.length<4;)h.push(h[0]);return h}function c(d){return d.map(o)}function l(d){var h=d.type,u;switch(h){case"GeometryCollection":return{type:h,geometries:d.geometries.map(l)};case"Point":u=s(d.coordinates);break;case"MultiPoint":u=d.coordinates.map(s);break;case"LineString":u=a(d.arcs);break;case"MultiLineString":u=d.arcs.map(a);break;case"Polygon":u=c(d.arcs);break;case"MultiPolygon":u=d.arcs.map(c);break;default:return null}return{type:h,coordinates:u}}return l(e)}function RC(t,e){var n={},i={},r={},s=[],a=-1;e.forEach(function(l,d){var h=t.arcs[l<0?~l:l],u;h.length<3&&!h[1][0]&&!h[1][1]&&(u=e[++a],e[a]=l,e[d]=u)}),e.forEach(function(l){var d=o(l),h=d[0],u=d[1],f,g;if(f=r[h])if(delete r[f.end],f.push(l),f.end=u,g=i[u]){delete i[g.start];var S=g===f?f:f.concat(g);i[S.start=f.start]=r[S.end=g.end]=S}else i[f.start]=r[f.end]=f;else if(f=i[u])if(delete i[f.start],f.unshift(l),f.start=h,g=r[h]){delete r[g.end];var m=g===f?f:g.concat(f);i[m.start=g.start]=r[m.end=f.end]=m}else i[f.start]=r[f.end]=f;else f=[l],i[f.start=h]=r[f.end=u]=f});function o(l){var d=t.arcs[l<0?~l:l],h=d[0],u;return t.transform?(u=[0,0],d.forEach(function(f){u[0]+=f[0],u[1]+=f[1]})):u=d[d.length-1],l<0?[u,h]:[h,u]}function c(l,d){for(var h in l){var u=l[h];delete d[u.start],delete u.start,delete u.end,u.forEach(function(f){n[f<0?~f:f]=1}),s.push(u)}}return c(r,i),c(i,r),e.forEach(function(l){n[l<0?~l:l]||s.push([l])}),s}function j0(t){return ES(t,CC.apply(this,arguments))}function CC(t,e,n){var i,r,s;if(arguments.length>1)i=PC(t,e,n);else for(r=0,i=new Array(s=t.arcs.length);r<s;++r)i[r]=r;return{type:"MultiLineString",arcs:RC(t,i)}}function PC(t,e,n){var i=[],r=[],s;function a(h){var u=h<0?~h:h;(r[u]||(r[u]=[])).push({i:h,g:s})}function o(h){h.forEach(a)}function c(h){h.forEach(o)}function l(h){h.forEach(c)}function d(h){switch(s=h,h.type){case"GeometryCollection":h.geometries.forEach(d);break;case"LineString":o(h.arcs);break;case"MultiLineString":case"Polygon":c(h.arcs);break;case"MultiPolygon":l(h.arcs);break}}return d(e),r.forEach(n==null?function(h){i.push(h[0].i)}:function(h){n(h[0].g,h[h.length-1].g)&&i.push(h[0].i)}),i}const xn=6378.137;async function NC(){const n=document.createElement("canvas");n.width=4096,n.height=2048;const i=n.getContext("2d"),r=i.createLinearGradient(0,0,0,2048);r.addColorStop(0,"#10283a"),r.addColorStop(.5,"#15364d"),r.addColorStop(1,"#10283a"),i.fillStyle=r,i.fillRect(0,0,4096,2048);const s=o=>(o+180)/360*4096,a=o=>(90-o)/180*2048;i.lineWidth=1;for(let o=-180;o<=180;o+=15)i.strokeStyle=o===0?"rgba(120,170,190,0.35)":"rgba(90,140,160,0.13)",i.beginPath(),i.moveTo(s(o),0),i.lineTo(s(o),2048),i.stroke();for(let o=-75;o<=75;o+=15)i.strokeStyle=o===0?"rgba(120,170,190,0.35)":"rgba(90,140,160,0.13)",i.beginPath(),i.moveTo(0,a(o)),i.lineTo(4096,a(o)),i.stroke();try{const o=(await EC(async()=>{const{default:g}=await import("./countries-50m-DSKO3Yzx.js");return{default:g}},[])).default,c=o.objects.countries,l=bC(o,o.objects.land),d=g=>{let S=null;g.forEach(([m,p],_)=>{_===0||S!==null&&Math.abs(m-S)>180?i.moveTo(s(m),a(p)):i.lineTo(s(m),a(p)),S=m})};i.fillStyle="#3a6458",i.beginPath();const h="features"in l?l.features:[l];for(const g of h){const S=g.geometry;if(!S)continue;const m=S.type==="Polygon"?[S.coordinates]:S.type==="MultiPolygon"?S.coordinates:[];for(const p of m)for(const _ of p)d(_),i.closePath()}i.fill("evenodd");const u=j0(o,c,(g,S)=>g!==S);i.strokeStyle="rgba(140,190,180,0.28)",i.lineWidth=1.2,i.beginPath();for(const g of u.coordinates)d(g);i.stroke();const f=j0(o,c,(g,S)=>g===S);i.strokeStyle="rgba(150,215,205,0.55)",i.lineWidth=1.6,i.beginPath();for(const g of f.coordinates)d(g);i.stroke()}catch(o){console.warn("world-atlas not available, plain globe",o)}return n}const LC=`
varying vec2 vUv;
varying vec3 vNormalW;
void main() {
  vUv = uv;
  vNormalW = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
}`,DC=`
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
}`,IC=`
uniform vec3 sunDir;
varying vec3 vNormalW;
varying vec3 vView;
void main() {
  float rim = pow(1.0 - abs(dot(normalize(vNormalW), normalize(vView))), 3.0);
  float lit = smoothstep(-0.35, 0.35, dot(normalize(vNormalW), normalize(sunDir)));
  gl_FragColor = vec4(vec3(0.30, 0.65, 0.90) * rim * (0.12 + 0.88 * lit), rim * (0.15 + 0.6 * lit));
}`,UC=`
varying vec3 vNormalW;
varying vec3 vView;
void main() {
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vNormalW = normalize((modelMatrix * vec4(normal, 0.0)).xyz);
  vView = cameraPosition - wp.xyz;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;let jd=null;function FC(){if(jd)return jd;const t=new rn;return t.colorSpace=Yt,t.anisotropy=8,NC().then(e=>{t.image=e,t.needsUpdate=!0}),jd=t,t}function OC(t,e=3e3,n=1.6){let i=7;const r=()=>(i=i*16807%2147483647)/2147483647,s=new Float32Array(e*3),a=new Float32Array(e*3);for(let c=0;c<e;c++){const l=r()*2-1,d=r()*Math.PI*2,h=Math.sqrt(1-l*l);s.set([t*h*Math.cos(d),t*h*Math.sin(d),t*l],c*3);const u=.25+.75*r()**3;a.set([u*.9,u*.95,u],c*3)}const o=new xt;return o.setAttribute("position",new jn(s,3)),o.setAttribute("color",new jn(a,3)),new go(o,new ps({size:n,sizeAttenuation:!1,vertexColors:!0}))}function wS(){const t=new Mn,e=new Mn;t.add(e);const n={value:new O(1,0,0)},i=FC(),r=new nu(xn,160,80);r.rotateX(Math.PI/2);const s=new hr({uniforms:{map:{value:i},sunDir:n},vertexShader:LC,fragmentShader:DC});e.add(new zt(r,s));const a=new zt(new nu(xn*1.025,96,48),new hr({uniforms:{sunDir:n},vertexShader:UC,fragmentShader:IC,transparent:!0,blending:Xh,side:wn,depthWrite:!1}));return t.add(a),{root:t,ecef:e,setSun:o=>n.value.copy(o).normalize()}}function X0(t,e,n=xn){return new O(n*Math.cos(t)*Math.cos(e),n*Math.cos(t)*Math.sin(e),n*Math.sin(t))}function Ir(t,e="#c9d4da",n=13){const i=document.createElement("canvas"),r=i.getContext("2d"),s=`${n*2}px "JetBrains Mono", Consolas, ui-monospace, monospace`;r.font=s;const a=Math.ceil(r.measureText(t).width)+12;i.width=a,i.height=n*2+10,r.font=s,r.fillStyle=e,r.textBaseline="middle",r.fillText(t,6,i.height/2);const o=new Ko(i);o.colorSpace=Yt;const c=new Jc(new zo({map:o,depthTest:!1,transparent:!0,sizeAttenuation:!1})),l=.032*(n/13);return c.scale.set(l*i.width/i.height,l,1),c.center.set(-.08,.5),c.renderOrder=10,c}function ss(t,e=1,n=!1){const i=new xt;i.setAttribute("position",new jn(new Float32Array(3*2048),3)),i.setDrawRange(0,0);const r=n?new Au({color:t,dashSize:120,gapSize:90,transparent:!0,opacity:e}):new xi({color:t,transparent:e<1,opacity:e});return new ws(i,r)}function as(t,e){const n=t.geometry.getAttribute("position"),i=Math.min(e.length,n.count);for(let r=0;r<i;r++)n.setXYZ(r,e[r].x,e[r].y,e[r].z);n.needsUpdate=!0,t.geometry.setDrawRange(0,i),t.geometry.computeBoundingSphere(),t.material instanceof Au&&t.computeLineDistances()}function kC(){let t=7;const e=()=>(t=t*16807%2147483647)/2147483647,n=3e3,i=new Float32Array(n*3),r=new Float32Array(n*3);for(let a=0;a<n;a++){const o=e()*2-1,c=e()*Math.PI*2,l=9e5,d=Math.sqrt(1-o*o);i.set([l*d*Math.cos(c),l*d*Math.sin(c),l*o],a*3);const h=.25+.75*e()**3;r.set([h*.9,h*.95,h],a*3)}const s=new xt;return s.setAttribute("position",new jn(i,3)),s.setAttribute("color",new jn(r,3)),new go(s,new ps({size:1.6,sizeAttenuation:!1,vertexColors:!0}))}class BC{constructor(e){this.scene=new Wp,this.camera=new Bn(40,1,1,3e6),this.follow=!1,this.gsCircle=ss(16757575,.75),this.trackPast=ss(5951974,.35),this.trackFuture=ss(5951974,.9),this.orbitPath=ss(943e4,.55),this.sunLine=ss(16765562,.7),this.nadirLine=ss(5951974,.5,!0),this.linkLine=ss(8116367,.9),this.slowSeen=null,this.satPos=new O,this.ray=new cS,this.framed=!1,this.fieldGroup=new Mn,this.fieldMission=-1,this.camera.up.set(0,0,1),this.camera.position.set(24e3,-26e3,12e3),this.controls=new MS(this.camera,e),this.controls.enableDamping=!0,this.controls.minDistance=7e3,this.controls.maxDistance=4e5,this.scene.background=new Oe(329482),this.scene.add(kC()),this.earth=wS(),this.scene.add(this.earth.root),this.sat=new Jc(new zo({map:zC("#ffb347"),sizeAttenuation:!1,depthTest:!1})),this.sat.scale.set(.028,.028,1),this.sat.renderOrder=11,this.sat.userData.entity="sc",this.scene.add(this.sat),this.satLabel=Ir("SC-1","#ffb347"),this.scene.add(this.satLabel),this.gs=new zt(new wu(70,220,4),new jp({color:16757575})),this.gs.userData.entity="gs",this.earth.ecef.add(this.gs),this.gsLabel=Ir("GLIWICE","#ffb347",11),this.earth.ecef.add(this.gsLabel,this.gsCircle,this.trackPast,this.trackFuture),this.orbitPath.userData.entity="orbit",this.scene.add(this.orbitPath,this.sunLine,this.nadirLine,this.linkLine),this.sunSprite=new Jc(new zo({map:HC(),color:16769696,sizeAttenuation:!1,depthWrite:!1,transparent:!0})),this.sunSprite.scale.set(.09,.09,1),this.scene.add(this.sunSprite);const n=Ir("SUN","#ffd27a",11);this.sunSprite.add(n),this.fieldGroup.visible=!1,this.earth.ecef.add(this.fieldGroup)}buildField(e){this.fieldGroup.clear();const n=new O(e[0],e[1],e[2]).normalize(),r=(Math.abs(n.z)<.9?new O(0,0,1):new O(1,0,0)).clone().cross(n).normalize(),s=n.clone().cross(r),a=new xi({color:10354538,transparent:!0,opacity:.35,depthWrite:!1}),o=new Au({color:10354538,dashSize:300,gapSize:200,transparent:!0,opacity:.6});for(const d of[1.3,1.8,2.6,3.8,5.5]){const h=Math.acos(Math.sqrt(1/d));for(let u=0;u<10;u++){const f=u/10*Math.PI*2,g=r.clone().multiplyScalar(Math.cos(f)).add(s.clone().multiplyScalar(Math.sin(f))),S=[];for(let m=0;m<=80;m++){const p=-h+2*h*m/80,_=xn*d*Math.cos(p)**2;S.push(g.clone().multiplyScalar(_*Math.cos(p)).add(n.clone().multiplyScalar(_*Math.sin(p))))}this.fieldGroup.add(new ws(new xt().setFromPoints(S),a))}}const c=new ws(new xt().setFromPoints([n.clone().multiplyScalar(-xn*1.6),n.clone().multiplyScalar(xn*1.6)]),o);c.computeLineDistances(),this.fieldGroup.add(c);const l=Ir("GEOMAG N","#9dff6a",10);l.position.copy(n.clone().multiplyScalar(-xn*1.65)),this.fieldGroup.add(l)}setActive(e){this.controls.enabled=e}resize(e,n){this.camera.aspect=e/n,this.camera.updateProjectionMatrix()}setFollow(e){if(this.follow=e,this.controls.minDistance=e?30:7e3,e){const n=this.camera.position.clone().sub(this.controls.target).setLength(3500);this.controls.target.copy(this.satPos),this.camera.position.copy(this.satPos).add(n)}else{const n=this.camera.position.clone().sub(this.controls.target);this.controls.target.set(0,0,0),this.camera.position.copy(n.setLength(Math.max(n.length(),4e4)))}}update(){const e=W.state;if(e){const s=Ie("env.gmst");this.earth.ecef.rotation.z=isFinite(s)?s:0;const a=Kt("env.sun_eci");if(a){const l=new O(a[0],a[1],a[2]);if(this.earth.setSun(l),as(this.sunLine,[new O,l.clone().multiplyScalar(xn*2.2)]),this.sunSprite.position.copy(l.clone().multiplyScalar(6e5)),!this.framed){this.framed=!0;const d=new O(0,0,1).cross(l).normalize();this.camera.position.copy(l.clone().multiplyScalar(3e4).add(d.multiplyScalar(-22e3)).add(new O(0,0,14e3)))}}const o=Kt("orbit.r_eci"),c=Kt("orbit.v_eci");if(o&&c){const l=e.t-Ie("orbit.t_state"),d=this.satPos.clone();if(this.satPos.set(o[0]+c[0]*l,o[1]+c[1]*l,o[2]+c[2]*l).multiplyScalar(.001),this.sat.position.copy(this.satPos),this.satLabel.position.copy(this.satPos),as(this.nadirLine,[this.satPos,this.satPos.clone().setLength(xn)]),this.follow){const u=this.satPos.clone().sub(d);u.length()<2e3?this.camera.position.add(u):this.camera.position.add(this.satPos.clone().sub(this.controls.target)),this.controls.target.copy(this.satPos)}const h=this.gs.getWorldPosition(new O);Ie("gs.in_view")>.5?as(this.linkLine,[h,this.satPos]):this.linkLine.geometry.setDrawRange(0,0)}}W.slow&&W.slow!==this.slowSeen&&this.updateSlow(),this.fieldGroup.visible=W.fieldLines,W.fieldLines&&e&&e.mission_id!==this.fieldMission&&(this.fieldMission=e.mission_id,fetch("/api/field").then(s=>s.json()).then(s=>this.buildField(s.dipole_ecef)).catch(()=>this.fieldMission=-1)),this.controls.update();const n=this.occluded(this.satPos);this.sat.material.opacity=n?.25:1,this.satLabel.material.opacity=n?.25:1,this.gsLabel.visible=!this.occluded(this.gsLabel.getWorldPosition(new O));const i=this.camera.position.distanceTo(this.controls.target),r=Math.max(.5,Math.min(i*.02,this.camera.position.length()-xn*1.05));Math.abs(r-this.camera.near)>.05*this.camera.near&&(this.camera.near=Math.max(.5,r),this.camera.far=25e5,this.camera.updateProjectionMatrix())}updateSlow(){var l;const e=W.slow;this.slowSeen=e,as(this.orbitPath,e.orbit_path.r.map(d=>new O(d[0],d[1],d[2]).multiplyScalar(.001)));const n=((l=W.state)==null?void 0:l.t)??e.t,i=[],r=[];e.ground_track.t.forEach((d,h)=>{const[u,f]=e.ground_track.latlon[h],g=X0(u,f,xn*1.002);d<=n&&i.push(g),d>=n-30&&r.push(g)}),as(this.trackPast,i),as(this.trackFuture,r);const{lat:s,lon:a}=e.gs,o=X0(s,a,1);this.gs.position.copy(o.clone().multiplyScalar(xn+60)),this.gs.quaternion.setFromUnitVectors(new O(0,1,0),o),this.gsLabel.position.copy(o.clone().multiplyScalar(xn+150));const c=Ie("gs.footprint");if(isFinite(c)){const d=new O(0,0,1).cross(o).normalize(),h=o.clone().cross(d),u=[];for(let f=0;f<=128;f++){const g=f/128*Math.PI*2;u.push(o.clone().multiplyScalar(Math.cos(c)).add(d.clone().multiplyScalar(Math.sin(c)*Math.cos(g))).add(h.clone().multiplyScalar(Math.sin(c)*Math.sin(g))).multiplyScalar(xn*1.003))}as(this.gsCircle,u)}}occluded(e){const n=this.camera.position,i=e.clone().sub(n),r=i.length();i.divideScalar(r);const s=n.dot(i),a=n.lengthSq()-(xn*.998)**2,o=s*s-a;if(o<0)return!1;const c=-s-Math.sqrt(o);return c>0&&c<r}pick(e){this.ray.setFromCamera(e,this.camera);const n=r=>r.clone().project(this.camera),i=r=>Math.hypot(n(r).x-e.x,n(r).y-e.y);return i(this.satPos)<.03?"sc":i(this.gs.getWorldPosition(new O))<.03?"gs":(this.ray.params.Line={threshold:this.camera.position.distanceTo(this.controls.target)*.01},this.ray.intersectObject(this.orbitPath).length?"orbit":this.ray.intersectObject(this.earth.root,!0).length?"env":null)}}function zC(t){const e=document.createElement("canvas");e.width=e.height=64;const n=e.getContext("2d");return n.strokeStyle=t,n.lineWidth=5,n.beginPath(),n.moveTo(32,6),n.lineTo(58,32),n.lineTo(32,58),n.lineTo(6,32),n.closePath(),n.stroke(),n.fillStyle=t,n.beginPath(),n.arc(32,32,7,0,Math.PI*2),n.fill(),new Ko(e)}function HC(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,"rgba(255,250,230,1)"),n.addColorStop(.15,"rgba(255,225,150,0.9)"),n.addColorStop(.4,"rgba(255,180,80,0.25)"),n.addColorStop(1,"rgba(255,160,60,0)"),e.fillStyle=n,e.fillRect(0,0,128,128),new Ko(t)}const GC=[[48,18,59],[65,69,171],[70,117,237],[57,162,252],[27,207,212],[36,236,166],[97,252,108],[164,252,59],[209,232,52],[243,198,58],[254,155,45],[243,99,21],[217,56,6],[177,25,1],[122,4,3]],VC=[[68,1,84],[72,40,120],[62,74,137],[49,104,142],[38,130,142],[31,158,137],[53,183,121],[109,205,89],[180,222,44],[253,231,37]];function WC(t,e){if(!isFinite(e))return[90,90,90];e=Math.min(1,Math.max(0,e))*(t.length-1);const n=Math.min(t.length-2,Math.floor(e)),i=e-n,r=t[n],s=t[n+1];return[r[0]+(s[0]-r[0])*i,r[1]+(s[1]-r[1])*i,r[2]+(s[2]-r[2])*i]}function TS(t,e){return WC(t==="turbo"?GC:VC,e)}function jC(t,e){const[n,i,r]=TS(t,e);return`rgb(${n|0},${i|0},${r|0})`}function XC(t){return`linear-gradient(90deg, ${Array.from({length:11},(n,i)=>`${jC(t,i/10)} ${i*10}%`).join(",")})`}const $C=/^[og]\s*(.+)?/,YC=/^mtllib /,qC=/^usemtl /,KC=/^usemap /,Zl=/\s+/,$0=new O,Xd=new O,Y0=new O,q0=new O,ei=new O,Jl=new Oe;function ZC(){const t={objects:[],object:{},vertices:[],normals:[],colors:[],uvs:[],materials:{},materialLibraries:[],startObject:function(e,n){if(this.object&&this.object.fromDeclaration===!1){this.object.name=e,this.object.fromDeclaration=n!==!1;return}const i=this.object&&typeof this.object.currentMaterial=="function"?this.object.currentMaterial():void 0;if(this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0),this.object={name:e||"",fromDeclaration:n!==!1,geometry:{vertices:[],normals:[],colors:[],uvs:[],hasUVIndices:!1},materials:[],smooth:!0,startMaterial:function(r,s){const a=this._finalize(!1);a&&(a.inherited||a.groupCount<=0)&&this.materials.splice(a.index,1);const o={index:this.materials.length,name:r||"",mtllib:Array.isArray(s)&&s.length>0?s[s.length-1]:"",smooth:a!==void 0?a.smooth:this.smooth,groupStart:a!==void 0?a.groupEnd:0,groupEnd:-1,groupCount:-1,inherited:!1,clone:function(c){const l={index:typeof c=="number"?c:this.index,name:this.name,mtllib:this.mtllib,smooth:this.smooth,groupStart:0,groupEnd:-1,groupCount:-1,inherited:!1};return l.clone=this.clone.bind(l),l}};return this.materials.push(o),o},currentMaterial:function(){if(this.materials.length>0)return this.materials[this.materials.length-1]},_finalize:function(r){const s=this.currentMaterial();if(s&&s.groupEnd===-1&&(s.groupEnd=this.geometry.vertices.length/3,s.groupCount=s.groupEnd-s.groupStart,s.inherited=!1),r&&this.materials.length>1)for(let a=this.materials.length-1;a>=0;a--)this.materials[a].groupCount<=0&&this.materials.splice(a,1);return r&&this.materials.length===0&&this.materials.push({name:"",smooth:this.smooth}),s}},i&&i.name&&typeof i.clone=="function"){const r=i.clone(0);r.inherited=!0,this.object.materials.push(r)}this.objects.push(this.object)},finalize:function(){this.object&&typeof this.object._finalize=="function"&&this.object._finalize(!0)},parseVertexIndex:function(e,n){const i=parseInt(e,10);return(i>=0?i-1:i+n/3)*3},parseNormalIndex:function(e,n){const i=parseInt(e,10);return(i>=0?i-1:i+n/3)*3},parseUVIndex:function(e,n){const i=parseInt(e,10);return(i>=0?i-1:i+n/2)*2},addVertex:function(e,n,i){const r=this.vertices,s=this.object.geometry.vertices;s.push(r[e+0],r[e+1],r[e+2]),s.push(r[n+0],r[n+1],r[n+2]),s.push(r[i+0],r[i+1],r[i+2])},addVertexPoint:function(e){const n=this.vertices;this.object.geometry.vertices.push(n[e+0],n[e+1],n[e+2])},addVertexLine:function(e){const n=this.vertices;this.object.geometry.vertices.push(n[e+0],n[e+1],n[e+2])},addNormal:function(e,n,i){const r=this.normals,s=this.object.geometry.normals;s.push(r[e+0],r[e+1],r[e+2]),s.push(r[n+0],r[n+1],r[n+2]),s.push(r[i+0],r[i+1],r[i+2])},addFaceNormal:function(e,n,i){const r=this.vertices,s=this.object.geometry.normals;$0.fromArray(r,e),Xd.fromArray(r,n),Y0.fromArray(r,i),ei.subVectors(Y0,Xd),q0.subVectors($0,Xd),ei.cross(q0),ei.normalize(),s.push(ei.x,ei.y,ei.z),s.push(ei.x,ei.y,ei.z),s.push(ei.x,ei.y,ei.z)},addColor:function(e,n,i){const r=this.colors,s=this.object.geometry.colors;r[e]!==void 0&&s.push(r[e+0],r[e+1],r[e+2]),r[n]!==void 0&&s.push(r[n+0],r[n+1],r[n+2]),r[i]!==void 0&&s.push(r[i+0],r[i+1],r[i+2])},addUV:function(e,n,i){const r=this.uvs,s=this.object.geometry.uvs;s.push(r[e+0],r[e+1]),s.push(r[n+0],r[n+1]),s.push(r[i+0],r[i+1])},addDefaultUV:function(){const e=this.object.geometry.uvs;e.push(0,0),e.push(0,0),e.push(0,0)},addUVLine:function(e){const n=this.uvs;this.object.geometry.uvs.push(n[e+0],n[e+1])},addFace:function(e,n,i,r,s,a,o,c,l){const d=this.vertices.length;let h=this.parseVertexIndex(e,d),u=this.parseVertexIndex(n,d),f=this.parseVertexIndex(i,d);if(this.addVertex(h,u,f),this.addColor(h,u,f),o!==void 0&&o!==""){const g=this.normals.length;h=this.parseNormalIndex(o,g),u=this.parseNormalIndex(c,g),f=this.parseNormalIndex(l,g),this.addNormal(h,u,f)}else this.addFaceNormal(h,u,f);if(r!==void 0&&r!==""){const g=this.uvs.length;h=this.parseUVIndex(r,g),u=this.parseUVIndex(s,g),f=this.parseUVIndex(a,g),this.addUV(h,u,f),this.object.geometry.hasUVIndices=!0}else this.addDefaultUV()},addPointGeometry:function(e){this.object.geometry.type="Points";const n=this.vertices.length;for(let i=0,r=e.length;i<r;i++){const s=this.parseVertexIndex(e[i],n);this.addVertexPoint(s),this.addColor(s)}},addLineGeometry:function(e,n){this.object.geometry.type="Line";const i=this.vertices.length,r=this.uvs.length;for(let s=0,a=e.length-1;s<a;s++)this.addVertexLine(this.parseVertexIndex(e[s],i)),this.addVertexLine(this.parseVertexIndex(e[s+1],i));for(let s=0,a=n.length-1;s<a;s++)this.addUVLine(this.parseUVIndex(n[s],r)),this.addUVLine(this.parseUVIndex(n[s+1],r))}};return t.startObject("",!1),t}class JC extends Yp{constructor(e){super(e),this.materials=null}load(e,n,i,r){const s=this,a=new ow(this.manager);a.setPriority(this.priority),a.setCache(this.cache),a.setPath(this.path),a.setRequestHeader(this.requestHeader),a.setWithCredentials(this.withCredentials),a.load(e,function(o){try{n(s.parse(o))}catch(c){r?r(c):console.error(c),s.manager.itemError(e)}},i,r)}setMaterials(e){return this.materials=e,this}parse(e){const n=new ZC;e.indexOf(`\r
`)!==-1&&(e=e.replace(/\r\n/g,`
`)),e.indexOf(`\\
`)!==-1&&(e=e.replace(/\\\n/g,""));const i=e.split(`
`);let r=[];for(let o=0,c=i.length;o<c;o++){const l=i[o].trimStart();if(l.length===0)continue;const d=l.charAt(0);if(d!=="#")if(d==="v"){const h=l.split(Zl);switch(h[0]){case"v":n.vertices.push(parseFloat(h[1]),parseFloat(h[2]),parseFloat(h[3])),h.length>=7?(Jl.setRGB(parseFloat(h[4]),parseFloat(h[5]),parseFloat(h[6]),Yt),n.colors.push(Jl.r,Jl.g,Jl.b)):n.colors.push(void 0,void 0,void 0);break;case"vn":n.normals.push(parseFloat(h[1]),parseFloat(h[2]),parseFloat(h[3]));break;case"vt":n.uvs.push(parseFloat(h[1]),parseFloat(h[2]));break}}else if(d==="f"){const u=l.slice(1).trim().split(Zl),f=[];for(let S=0,m=u.length;S<m;S++){const p=u[S];if(p.length>0){const _=p.split("/");f.push(_)}}const g=f[0];for(let S=1,m=f.length-1;S<m;S++){const p=f[S],_=f[S+1];n.addFace(g[0],p[0],_[0],g[1],p[1],_[1],g[2],p[2],_[2])}}else if(d==="l"){const h=l.substring(1).trim().split(Zl);let u=[];const f=[];if(l.indexOf("/")===-1)u=h;else for(let g=0,S=h.length;g<S;g++){const m=h[g].split("/");m[0]!==""&&u.push(m[0]),m[1]!==""&&f.push(m[1])}n.addLineGeometry(u,f)}else if(d==="p"){const u=l.slice(1).trim().split(Zl);n.addPointGeometry(u)}else if((r=$C.exec(l))!==null){const h=(" "+r[0].slice(1).trim()).slice(1);n.startObject(h)}else if(qC.test(l))n.object.startMaterial(l.substring(7).trim(),n.materialLibraries);else if(YC.test(l))n.materialLibraries.push(l.substring(7).trim());else if(KC.test(l))console.warn('THREE.OBJLoader: Rendering identifier "usemap" not supported. Textures must be defined in MTL files.');else if(d==="s"){if(r=l.split(" "),r.length>1){const u=r[1].trim().toLowerCase();n.object.smooth=u!=="0"&&u!=="off"}else n.object.smooth=!0;const h=n.object.currentMaterial();h&&(h.smooth=n.object.smooth)}else{if(l==="\0")continue;console.warn('THREE.OBJLoader: Unexpected line: "'+l+'"')}}n.finalize();const s=new Mn;if(s.materialLibraries=[].concat(n.materialLibraries),!(n.objects.length===1&&n.objects[0].geometry.vertices.length===0)===!0)for(let o=0,c=n.objects.length;o<c;o++){const l=n.objects[o],d=l.geometry,h=l.materials,u=d.type==="Line",f=d.type==="Points";let g=!1;if(d.vertices.length===0)continue;const S=new xt;S.setAttribute("position",new at(d.vertices,3)),d.normals.length>0&&S.setAttribute("normal",new at(d.normals,3)),d.colors.length>0&&(g=!0,S.setAttribute("color",new at(d.colors,3))),d.hasUVIndices===!0&&S.setAttribute("uv",new at(d.uvs,2));const m=[];for(let _=0,y=h.length;_<y;_++){const E=h[_],M=E.name+"_"+E.smooth+"_"+g;let w=n.materials[M];if(this.materials!==null){if(w=this.materials.create(E.name),u&&w&&!(w instanceof xi)){const x=new xi;yi.prototype.copy.call(x,w),x.color.copy(w.color),w=x}else if(f&&w&&!(w instanceof ps)){const x=new ps({size:10,sizeAttenuation:!1});yi.prototype.copy.call(x,w),x.color.copy(w.color),x.map=w.map,w=x}}w===void 0&&(u?w=new xi:f?w=new ps({size:1,sizeAttenuation:!1}):w=new tw,w.name=E.name,w.flatShading=!E.smooth,w.vertexColors=g,n.materials[M]=w),m.push(w)}let p;if(m.length>1){for(let _=0,y=h.length;_<y;_++){const E=h[_];S.addGroup(E.groupStart,E.groupCount,_)}u?p=new tu(S,m):f?p=new go(S,m):p=new zt(S,m)}else u?p=new tu(S,m[0]):f?p=new go(S,m[0]):p=new zt(S,m[0]);p.name=l.name,s.add(p)}else if(n.vertices.length>0){const o=new ps({size:1,sizeAttenuation:!1}),c=new xt;c.setAttribute("position",new at(n.vertices,3)),n.colors.length>0&&n.colors[0]!==void 0&&(c.setAttribute("color",new at(n.colors,3)),o.vertexColors=!0);const l=new go(c,o);s.add(l)}return s}}const Er=(t,e,n)=>{var r;const i=(r=t.get(e))==null?void 0:r.value;return typeof i=="number"?i*1e3:n},K0=(t,e,n)=>{var r;const i=(r=t.get(e))==null?void 0:r.value;return typeof i=="number"?i:n},$d=-19;function QC(t,e=.06,n=.06,i=.94,r=.94){if(t<=0)return[];const s=Math.ceil(Math.sqrt(t)),a=Math.ceil(t/s),o=.02,c=(i-e-o*(s-1))/s,l=(r-n-o*(a-1))/a,d=[];for(let h=0;h<t;h++){const u=h%s,f=Math.floor(h/s);d.push([e+u*(c+o),n+f*(l+o),e+u*(c+o)+c,n+f*(l+o)+l])}return d}function Z0(t,e,n,i,r,s=1){const a=[],o=Math.ceil(t/s),c=.015,l=(i-e-c*(s-1))/s,d=(r-n-c*(o-1))/o;for(let h=0;h<t;h++){const u=h%s,f=Math.floor(h/s);a.push([e+u*(l+c),n+f*(d+c),e+u*(l+c)+l,n+f*(d+c)+d])}return a}function Ka(t,e){const i={zm:[[.05,.05,.495,.3],[.505,.05,.95,.3],[.05,.7,.495,.95],[.505,.7,.95,.95],[.05,.315,.3,.495],[.05,.505,.3,.685],[.7,.315,.95,.495],[.7,.505,.95,.685]],yp:[[.05,.06,.495,.94],[.505,.06,.95,.94]],ym:[...Z0(6,.06,.04,.94,.58,2),...Z0(3,.3,.6,.7,.96)],xp:[[.05,.06,.495,.94],[.505,.06,.95,.94]],xm:[[.05,.06,.495,.94],[.505,.06,.95,.94]],wing:[[.04,.04,.495,.96],[.505,.04,.96,.96]]}[t];return i&&(t==="wing"||i.length===e)?i:QC(e)}const eP="#1c2846";function js(t,e={}){const i=document.createElement("canvas");i.width=i.height=512;const r=i.getContext("2d");r.fillStyle=e.front?"#2c4f86":eP,r.fillRect(0,0,512,512),r.strokeStyle=e.front?"#5f86bd":"#34446a",r.lineWidth=6,r.strokeRect(3,3,506,506);for(const[a,o,c,l]of t){const d=a*512,h=o*512,u=(c-a)*512,f=(l-o)*512,g=r.createLinearGradient(d,h,d+u,h+f);g.addColorStop(0,"#2d3f78"),g.addColorStop(1,"#151f45"),r.fillStyle=g,r.fillRect(d,h,u,f),r.strokeStyle="rgba(170,190,230,0.35)",r.lineWidth=1.5,r.strokeRect(d+1,h+1,u-2,f-2);for(let S=1;S<3;S++)r.beginPath(),r.moveTo(d+u*S/3,h+3),r.lineTo(d+u*S/3,h+f-3),r.stroke()}e.hole&&(r.fillStyle="#0d1117",r.beginPath(),r.arc(512/2,512/2,40,0,Math.PI*2),r.fill(),r.strokeStyle="#8a7a62",r.lineWidth=4,r.stroke()),e.front&&(r.fillStyle="#dbe6f5",r.font="bold 50px Bahnschrift, 'Arial Narrow', sans-serif",r.textAlign="center",r.fillText("SPACECOFFEE-1",512/2,95),r.fillRect(512/2-150,118,300,3),r.fillRect(512/2-80,130,160,3),r.font="34px Bahnschrift, 'Arial Narrow', sans-serif",r.textAlign="left",r.fillText("Politechnika",512/2-70,205),r.fillText("Śląska",512/2-70,245),r.beginPath(),r.arc(512/2-120,215,34,0,Math.PI*2),r.lineWidth=6,r.strokeStyle="#dbe6f5",r.stroke(),r.fillRect(512/2-86,175,3,80));const s=new Ko(i);return s.colorSpace=Yt,s.anisotropy=4,s}function _n(t,e=16777215,n=.08,i=.6){const r=new aS({color:e,metalness:n,roughness:i});return t&&(r.map=t),r}function hi(t,e,n,i,r={}){const s=new zt(t,e);s.userData.entity=n,Object.assign(s.userData,r);const a=new tu(new rS(t,30),new xi({color:3820116,transparent:!0,opacity:.9}));return a.userData.isEdge=!0,s.add(a),i.push(s),s}function tP(t){var N,V,q;const e=new Mn,n=[],i=[],r=((V=(N=t.get("sc.body_size"))==null?void 0:N.value)==null?void 0:V.map(P=>P*1e3))??[55,55,55],[s,a,o]=r,c=1,l=P=>K0(t,`${P}.cells`,0),d={shell:!0},h=new zt(new Ot(s-1,a-1,o-1),_n(void 0,3818064,.3,.5));h.userData.core=!0,e.add(h),i.push(h);const u=hi(new Ot(s,a,c),_n(js([],{front:!0})),"face.zp",n,{...d,surface:"zp"});u.position.z=o/2+c/2,e.add(u);const f=hi(new Ot(s,a,c),_n(js(Ka("zm",l("face.zm")),{hole:!0})),"face.zm",n,{...d,surface:"zm"});f.position.z=-o/2-c/2,e.add(f);const g=hi(new Ot(s,c,o),_n(js(Ka("yp",l("face.yp")))),"face.yp",n,{...d,surface:"yp"});g.position.y=a/2+c/2,e.add(g);const S=Er(t,"face.ym.plate_x",58),m=Er(t,"face.ym.plate_z",64),p=Er(t,"face.ym.plate_t",1.6),_=hi(new Ot(S,p,m),_n(js(Ka("ym",l("face.ym")))),"face.ym",n,{...d,surface:"ym"});_.position.y=-a/2-p/2,e.add(_);for(const P of[1,-1]){const L=new zt(new Ot(8,4,12),_n(void 0,1119256,.4,.5));L.position.set(P*(S/2-5),-a/2-p-2,m/2-8),L.userData.shell=!0,e.add(L),i.push(L)}for(const P of[1,-1]){const L=P>0?"face.xp":"face.xm",I=P>0?"xp":"xm",z=hi(new Ot(c,a,o),_n(js(Ka(I,l(L)))),L,n,{...d,surface:I});z.position.x=P*(s/2+c/2),e.add(z)}const y=((q=t.get("sc.deployed"))==null?void 0:q.value)!==!1;for(const P of[1,-1]){const L=P>0?"wing.xp":"wing.xm",I=P>0?"wing_xp":"wing_xm",z=Er(t,`${L}.hinge_len`,50),Z=Er(t,`${L}.span`,45),ie=y?K0(t,`${L}.deploy_angle`,135*Math.PI/180):0,Ee=new Mn;Ee.position.set(P*(s/2+c),a/2,0);const K=js(Ka("wing",2));for(const ge of["outer","inner"]){const Ce=hi(new Ot(c/2,Z,z),_n(K),L,n,{...d,surface:`${I}_${ge}`});Ce.position.set(P*(ge==="outer"?3*c/4:c/4),-Z/2,0),Ee.add(Ce)}Ee.rotation.z=P*ie;const le=new zt(new Cr(1.2,1.2,z,12),_n(void 0,9081753,.8,.3));le.rotation.x=Math.PI/2,le.userData.shell=!0,Ee.add(le),i.push(le),e.add(Ee)}const E=Er(t,"antenna.element_len",162),M=Er(t,"antenna.tape_width",10),w=Er(t,"antenna.mount_y",-6),x=_n(void 0,12104876,.85,.3),T=y?E:12;for(const P of[1,-1]){const L=hi(new Ot(T,M,.3),x.clone(),"antenna",n,{surface:"antenna"});L.position.set(P*(T/2+1),w,o/2+c+1),e.add(L)}const U=hi(new Ot(22,M+2,1.2),_n(void 0,2969471,.3,.5),"antenna",n,{surface:"antenna"});U.position.set(0,w,o/2+c+.6),e.add(U);const C=hi(new Cr(7,8,5,32),_n(void 0,1053720,.2,.15),"camera",n,{surface:"camera"});C.rotation.x=Math.PI/2,C.position.set(0,$d,o/2+c+2.5),e.add(C);const F=new zt(new $p(5,32),new aS({color:13223096,metalness:.9,roughness:.15}));F.position.set(0,$d,o/2+c+5.05),e.add(F),i.push(F);const G=hi(new Cr(5,6.5,5,24),_n(void 0,8022616,.8,.35),"vat",n,{surface:"vat"});G.rotation.x=Math.PI/2,G.position.z=-o/2-c-2.5,e.add(G);const B=(P,L,I,z,Z,ie)=>{const Ee=hi(P,_n(void 0,L,.2,.55),I,n,{internal:!0,surface:z});return Ee.position.set(...Z),ie&&Ee.rotation.set(...ie),Ee.visible=!1,e.add(Ee),Ee};return B(new Ot(48,48,1.6),3107642,"radio","radio",[0,0,o/2-4]),B(new Ot(16,16,14),3159098,"camera","camera",[0,$d+2,o/2-13]),B(new Ot(48,48,1.6),2776942,"obc","obc",[0,0,2]),B(new Cr(9,9,35,24),9071146,"battery","battery",[0,12,-10],[0,0,Math.PI/2]),B(new Cr(7,7,16,20),6969928,"vat","vat",[0,-10,-o/2+10],[Math.PI/2,0,0]),B(new Ot(48,30,1.6),4868720,"eps","frame",[0,-14,-o/2+22]),{group:e,pickables:n,extras:i}}async function nP(t,e){if(!t.length)return null;const n=new JC,i=new Mn,r=[],s=e.bodies??{},a=Object.keys(s),o=h=>s[h]??s[a.find(u=>h.toLowerCase().startsWith(u.toLowerCase()))??""],c={"face.zp":"zp","face.zm":"zm","face.yp":"yp","face.ym":"ym","face.xp":"xp","face.xm":"xm","wing.xp":"wing_xp_outer","wing.xm":"wing_xm_outer",battery:"battery",obc:"obc",radio:"radio",camera:"camera",vat:"vat"};for(const h of t){const u=await n.loadAsync(h);u.traverse(f=>{var S;if(!(f instanceof zt))return;f.material=_n(void 0,10134699,.4,.5);const g=o(f.name)??o(((S=f.parent)==null?void 0:S.name)??"");if(g){f.userData.entity=g,f.userData.surface=c[g];const m=new tu(new rS(f.geometry,30),new xi({color:3820116}));m.userData.isEdge=!0,f.add(m),r.push(f)}}),i.add(u)}const l=e.units_to_mm??1;i.scale.setScalar(l);const d=e.origin_mm??[0,0,0];return i.position.set(d[0],d[1],d[2]),{group:i,pickables:r,extras:[]}}function iP(){const t=document.createElement("canvas");t.width=t.height=128;const e=t.getContext("2d"),n=e.createRadialGradient(64,64,0,64,64,64);return n.addColorStop(0,"rgba(255,252,240,1)"),n.addColorStop(.12,"rgba(255,236,180,0.95)"),n.addColorStop(.35,"rgba(255,190,90,0.3)"),n.addColorStop(1,"rgba(255,160,60,0)"),e.fillStyle=n,e.fillRect(0,0,128,128),new Ko(t)}function rP(){const t=Kt("att.q_bi");return!t||!t.every(isFinite)||Math.abs(t[0]*t[0]+t[1]*t[1]+t[2]*t[2]+t[3]*t[3]-1)>.1?null:new ur(t[1],t[2],t[3],t[0]).invert()}class AS{constructor(e,n,i,r=.08){this.earthDist=e,this.sunDist=i,this.group=new Mn,this.holder=new Mn,this.starHolder=new Mn,this.earth=wS(),this.holder.add(this.earth.root),this.stars=OC(n,3500,1.5),this.starHolder.add(this.stars),this.sun=new Jc(new zo({map:iP(),color:16773320,sizeAttenuation:!1,depthWrite:!1,transparent:!0})),this.sun.scale.set(r,r,1),this.group.add(this.starHolder,this.holder,this.sun)}update(){const e=rP(),n=Kt("orbit.r_eci"),i=Kt("env.sun_eci"),r=Kt("att.sun_b");if(!e||!n||!i||!r||!W.state)return!1;const s=Math.hypot(n[0],n[1],n[2])/1e3;if(!(s>6e3))return!1;const a=this.earthDist>0?this.earthDist/s:1,o=Ie("env.gmst");this.earth.ecef.rotation.z=isFinite(o)?o:0,this.holder.quaternion.copy(e),this.holder.scale.setScalar(a);const c=new O(-n[0]/1e3,-n[1]/1e3,-n[2]/1e3).applyQuaternion(e).multiplyScalar(a);this.holder.position.copy(c);const l=new O(r[0],r[1],r[2]).normalize();return this.earth.setSun(l),this.starHolder.quaternion.copy(e),this.sun.position.copy(l.clone().multiplyScalar(this.sunDist)),!0}}const sP=/^(sc|face\.|wing\.|antenna)/,aP=new Oe(16757575),oP={temp:{label:"Temperature",unit:"°C",map:"turbo",value:t=>{const n=`thermal.t.${t.replace(/_(outer|inner)$/,"")}`;return W.channels.has(n)?Ie(n)-273.15:null}},power:{label:"Solar power",unit:"mW",map:"viridis",value:t=>W.channels.has(`eps.panel_${t}.p_out`)?Ie(`eps.panel_${t}.p_out`)*1e3:null},illum:{label:"Illumination (cos × lit)",unit:"",map:"viridis",range:[0,1],value:t=>W.channels.has(`illum.${t}`)?Ie(`illum.${t}`):null},heat:{label:"Absorbed heat",unit:"mW",map:"turbo",value:t=>W.channels.has(`eps.panel_${t}.q_abs`)?Ie(`eps.panel_${t}.q_abs`)*1e3:null}},bS={min:0,max:1,label:"",unit:"",map:"turbo"};class lP{constructor(e){this.scene=new Wp,this.camera=new Bn(38,1,1,2e6),this.model=null,this.objModel=!1,this.geomRev=-1,this.sunLight=new p0(16773596,2.6),this.earthLight=new p0(7317720,.45),this.arrows={},this.mtq=[],this.field=new Mn,this.ray=new cS,this.lastSel="",this.lastHov="",this.lastLook={overlay:"",xray:!1},this.tOverlay=0,this.camera.position.set(190,130,230),this.controls=new MS(this.camera,e),this.controls.enableDamping=!0,this.controls.minDistance=50,this.controls.maxDistance=3e3,this.scene.background=new Oe(131845),this.scene.add(new dw(8952234,1.15)),this.scene.add(new lw(10466504,1712680,.6)),this.scene.add(this.sunLight,this.earthLight),this.sky=new AS(1e5,6e5,8e5,.12),this.scene.add(this.sky.group);const n=[["+X",16736086,new O(1,0,0)],["+Y",8116367,new O(0,1,0)],["+Z",5938175,new O(0,0,1)]];for(const[s,a,o]of n){const c=new xt().setFromPoints([new O,o.clone().multiplyScalar(85)]),l=new ws(c,new xi({color:a,depthTest:!1,transparent:!0,opacity:.85}));l.renderOrder=5,this.scene.add(l);const d=Ir(s,"#"+new Oe(a).getHexString(),11);d.position.copy(o.clone().multiplyScalar(90)),this.scene.add(d)}for(const[s,a,o]of[["sun",16761165,"SUN"],["nadir",5951974,"NADIR"],["vel",14257407,"VEL"]]){const c=new Hd(new O(1,0,0),new O,140,a,12,6);c.line.material.depthTest=!1,c.renderOrder=6,this.scene.add(c);const l=Ir(o,"#"+new Oe(a).getHexString(),11);this.scene.add(l),this.arrows[s]={arrow:c,label:l}}for(const[s,a]of[[0,"mX"],[1,"mY"],[2,"mZ"]]){const o=new O().setComponent(s,1),c=new Hd(o,new O,40,16742973,8,5);c.traverse(d=>{const h=d.material;h&&(h.depthTest=!1,h.transparent=!0)}),c.renderOrder=7,c.visible=!1,this.scene.add(c);const l=Ir(a,"#ff9a5d",10);l.visible=!1,this.scene.add(l),this.mtq.push({arrow:c,label:l})}this.fieldArrow=new Hd(new O(1,0,0),new O,260,10354538,14,7),this.fieldArrow.traverse(s=>{const a=s.material;a&&(a.depthTest=!1,a.transparent=!0)}),this.fieldArrow.renderOrder=6,this.field.add(this.fieldArrow);const i=new Au({color:10354538,dashSize:10,gapSize:8,transparent:!0,opacity:.45});for(const[s,a]of[[-1,-1],[-1,1],[1,-1],[1,1],[0,1.6],[0,-1.6],[1.6,0],[-1.6,0]]){const o=new ws(new xt().setFromPoints([new O(-400,s*70,a*70),new O(400,s*70,a*70)]),i);o.computeLineDistances(),this.field.add(o)}const r=Ir("B","#9dff6a",12);r.position.set(270,0,0),this.field.add(r),this.field.visible=!1,this.scene.add(this.field),fetch("/api/model").then(s=>s.json()).then(async s=>{const a=await nP(s.files,s.map);a&&(this.model&&this.scene.remove(this.model.group),this.model=a,this.objModel=!0,this.scene.add(a.group),this.lastSel="",this.lastLook.overlay="?")}).catch(()=>{})}setActive(e){this.controls.enabled=e}resize(e,n){this.camera.aspect=e/n,this.camera.updateProjectionMatrix()}rebuildIfNeeded(){if(this.objModel||!W.params.size)return;let e=0;for(const n of W.params.values())sP.test(n.entity)&&(e=Math.max(e,n.rev));if(!(e===this.geomRev&&this.model)){this.geomRev=e,this.model&&this.scene.remove(this.model.group),this.model=tP(W.params);for(const n of this.model.pickables){const i=n.material;n.userData.baseMap=i.map,n.userData.baseColor=i.color.clone()}this.scene.add(this.model.group),this.lastSel="",this.lastLook.overlay="?"}}applyLook(e){if(!this.model)return;const n=W.overlay,i=W.xray||n!=="none";if(n!==this.lastLook.overlay||i!==this.lastLook.xray){this.lastLook={overlay:n,xray:i};for(const l of this.model.pickables){const d=l.material;l.userData.internal&&(l.visible=i);const h=!!l.userData.shell;d.transparent=i&&h,d.opacity=i&&h?n!=="none"?.55:.18:1,d.depthWrite=!(i&&h),n==="none"&&(d.map=l.userData.baseMap??null,d.color.copy(l.userData.baseColor)),d.needsUpdate=!0}for(const l of this.model.extras){l.visible=!(i&&l.userData.core);const d=l.material;d&&l.userData.shell&&(d.transparent=i,d.opacity=i?.18:1,d.depthWrite=!i)}this.tOverlay=0}if(n==="none"||e-this.tOverlay<250)return;this.tOverlay=e;const s=oP[n],a=this.model.pickables.map(l=>[l,l.userData.surface?s.value(l.userData.surface):null]);let o=1/0,c=-1/0;for(const[,l]of a)l!==null&&isFinite(l)&&(o=Math.min(o,l),c=Math.max(c,l));if(s.range)[o,c]=s.range;else if(!isFinite(o))[o,c]=[0,1];else{const l=Math.max(c-o,n==="temp"?10:50),d=l>200?50:l>50?10:5;o=Math.floor(o/d)*d,c=Math.max(o+d,Math.ceil((o+l)/d)*d,Math.ceil(c/d)*d),(n==="power"||n==="heat")&&(o=Math.min(0,o))}Object.assign(bS,{min:o,max:c,label:s.label,unit:s.unit,map:s.map});for(const[l,d]of a){const h=l.material;if(h.map=null,d===null||!isFinite(d))h.color.setRGB(.25,.27,.3);else{const[u,f,g]=TS(s.map,(d-o)/(c-o||1));h.color.setRGB(u/255,f/255,g/255,Yt)}h.needsUpdate=!0}}update(){var a;this.rebuildIfNeeded(),this.sky.update();const e=o=>{const c=Kt(o);return c?new O(c[0],c[1],c[2]):null},n=Ie("env.sun_fraction");for(const[o,c]of[["sun","att.sun_b"],["nadir","att.nadir_b"],["vel","att.vel_b"]]){const l=e(c);if(!l||l.lengthSq()<.5)continue;const d=this.arrows[o];d.arrow.setDirection(l.clone().normalize()),d.label.position.copy(l.clone().normalize().multiplyScalar(150)),o==="sun"&&(this.sunLight.position.copy(l.clone().multiplyScalar(500)),this.sunLight.intensity=2.6*(isFinite(n)?n:1)),o==="nadir"&&this.earthLight.position.copy(l.clone().multiplyScalar(500))}const i=Kt("adcs.mtq_dipole"),r=((a=W.params.get("adcs.mtq_dipole"))==null?void 0:a.value)||.05;for(let o=0;o<3;o++){const c=i?i[o]:0,l=this.mtq[o],d=isFinite(c)&&Math.abs(c)>r*.001;if(l.arrow.visible=l.label.visible=d,!d)continue;const h=new O().setComponent(o,Math.sign(c)),u=15+75*Math.min(1,Math.abs(c)/r);l.arrow.setDirection(h),l.arrow.setLength(u,8,5),l.label.position.copy(h.clone().multiplyScalar(u+6))}this.field.visible=W.fieldLines;const s=e("att.b_b");if(W.fieldLines&&s&&s.lengthSq()>0&&this.field.quaternion.setFromUnitVectors(new O(1,0,0),s.normalize()),this.applyLook(performance.now()),this.model&&(W.selected!==this.lastSel||W.hovered!==this.lastHov)){this.lastSel=W.selected,this.lastHov=W.hovered;for(const o of this.model.pickables){const c=o.userData.entity,l=o.material,d=c===W.selected,h=c===W.hovered;l.emissive=d?aP:h?new Oe(5951974):new Oe(0),l.emissiveIntensity=d?.35:h?.18:0;for(const u of o.children)u.userData.isEdge&&u.material.color.set(d?16757575:h?5951974:3820116)}}this.controls.update()}pick(e){if(!this.model)return null;this.ray.setFromCamera(e,this.camera);const n=this.model.pickables.filter(a=>{var o;return a.visible&&((o=a.parent)==null?void 0:o.visible)!==!1}),i=this.ray.intersectObjects(n,!1),s=(W.xray||W.overlay!=="none")&&i.find(a=>a.object.userData.internal)||i[0];return(s==null?void 0:s.object.userData.entity)??null}}class cP{constructor(){this.scene=new Wp,this.camera=new Bn(30,1,.5,3e6),this.aspect=1,this.scene.background=new Oe(0),this.sky=new AS(0,15e5,25e5,.05),this.scene.add(this.sky.group),this.camera.quaternion.setFromAxisAngle(new O(0,1,0),Math.PI)}setActive(){}resize(e,n){this.aspect=e/n,this.applyFov()}applyFov(){var r;const e=((r=W.params.get("camera.fov_h"))==null?void 0:r.value)??50*Math.PI/180,i=2*Math.atan(Math.tan(e/2)/this.aspect)*180/Math.PI;(Math.abs(i-this.camera.fov)>1e-6||this.camera.aspect!==this.aspect)&&(this.camera.fov=i,this.camera.aspect=this.aspect,this.camera.updateProjectionMatrix())}update(){this.applyFov(),this.sky.update()}}class uP{constructor(e){this.host=e,this.views={},this.active="orbit",this.raf=0,this.last=performance.now(),this.down=null,this.onPick=()=>{},this.onHover=()=>{},this.renderer=new oC({antialias:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,2)),this.renderer.outputColorSpace=Yt,this.renderer.toneMapping=Up,this.renderer.toneMappingExposure=1.05,e.appendChild(this.renderer.domElement);const n=this.renderer.domElement;this.views.orbit=new BC(n),this.views.satellite=new lP(n),this.views.camera=new cP,this.setView("orbit"),this.ro=new ResizeObserver(()=>this.resize()),this.ro.observe(e),this.resize(),n.addEventListener("pointerdown",r=>this.down={x:r.clientX,y:r.clientY}),n.addEventListener("pointerup",r=>{if(this.down&&Math.hypot(r.clientX-this.down.x,r.clientY-this.down.y)<4){const s=this.pickAt(r);s&&this.onPick(s)}this.down=null}),n.addEventListener("pointermove",r=>{r.buttons||this.onHover(this.pickAt(r))});const i=()=>{this.raf=requestAnimationFrame(i);const r=performance.now(),s=(r-this.last)/1e3;this.last=r;const a=this.views[this.active];if(!a){this.renderer.setClearColor(461067),this.renderer.clear();return}a.update(s),this.renderer.render(a.scene,a.camera)};i()}setView(e){this.active=e;for(const[n,i]of Object.entries(this.views))i==null||i.setActive(n===e);this.resize()}view(e){return this.views[e]}pickAt(e){const n=this.views[this.active];if(!(n!=null&&n.pick))return null;const i=this.renderer.domElement.getBoundingClientRect(),r=new Ne((e.clientX-i.left)/i.width*2-1,-((e.clientY-i.top)/i.height)*2+1);return n.pick(r)}resize(){const e=this.host.clientWidth,n=this.host.clientHeight;if(!(!e||!n)){this.renderer.setSize(e,n);for(const i of Object.values(this.views))i==null||i.resize(e,n)}}dispose(){cancelAnimationFrame(this.raf),this.ro.disconnect(),this.renderer.dispose(),this.renderer.domElement.remove()}}function dP(){const t=Me.useRef(null),[e,n]=Me.useState(null),i=Me.useRef(null);return i.current=e,Me.useEffect(()=>{let r=!0;const s=()=>Nn("GET","/api/sky").then(o=>r&&n(o)).catch(()=>{});s();const a=setInterval(s,3e3);return()=>{r=!1,clearInterval(a)}},[]),Me.useEffect(()=>{let r=0,s=0;const a=o=>{var C,F,G;if(r=requestAnimationFrame(a),o-s<100)return;s=o;const c=t.current;if(!c)return;const l=window.devicePixelRatio||1,d=c.clientWidth,h=c.clientHeight;(c.width!==d*l||c.height!==h*l)&&(c.width=d*l,c.height=h*l);const u=c.getContext("2d");u.setTransform(l,0,0,l,0,0),u.fillStyle="#05080b",u.fillRect(0,0,d,h);const f=Math.min(d,h)/2-36,g=d/2,S=h/2+6,m=(B,N)=>{const V=f*(1-Math.max(-.05555555555555555,N/(Math.PI/2)));return[g+V*Math.sin(B),S-V*Math.cos(B)]},p=u.createRadialGradient(g,S,0,g,S,f);p.addColorStop(0,"#0b1620"),p.addColorStop(1,"#08111a"),u.fillStyle=p,u.beginPath(),u.arc(g,S,f,0,2*Math.PI),u.fill(),u.font="10px ui-monospace, Consolas, monospace";for(const B of[0,15,30,45,60,75])u.strokeStyle=B===0?"#3a5866":"#1a2a33",u.lineWidth=B===0?1.5:1,u.beginPath(),u.arc(g,S,f*(1-B/90),0,2*Math.PI),u.stroke(),B&&(u.fillStyle="#3b4a53",u.fillText(`${B}°`,g+3,S-f*(1-B/90)+11));const _=((C=W.slow)==null?void 0:C.gs.min_elev)??0;u.strokeStyle="rgba(255,179,71,0.35)",u.setLineDash([4,4]),u.beginPath(),u.arc(g,S,f*(1-_/(Math.PI/2)),0,2*Math.PI),u.stroke(),u.setLineDash([]);for(let B=0;B<360;B+=30){const[N,V]=m(B*Math.PI/180,0);u.strokeStyle="#16242c",u.beginPath(),u.moveTo(g,S),u.lineTo(N,V),u.stroke();const[q,P]=[g+(f+16)*Math.sin(B*Math.PI/180),S-(f+16)*Math.cos(B*Math.PI/180)];u.fillStyle=B%90===0?"#ffb347":"#4c5d66",u.font=B%90===0?"bold 13px Bahnschrift, sans-serif":"10px ui-monospace, monospace",u.textAlign="center",u.textBaseline="middle",u.fillText(B%90===0?["N","E","S","W"][B/90]:`${B}`,q,P)}u.textAlign="left",u.textBaseline="alphabetic";const y=i.current,E=((F=W.state)==null?void 0:F.t)??0;if(y!=null&&y.pass){const B=y.pass.track;u.lineWidth=2;for(let V=1;V<B.length;V++){if(B[V][2]<-.09&&B[V-1][2]<-.09)continue;u.strokeStyle=B[V][0]<E?"rgba(90,209,230,0.35)":"#5ad1e6";const[q,P]=m(B[V-1][1],B[V-1][2]),[L,I]=m(B[V][1],B[V][2]);u.beginPath(),u.moveTo(q,P),u.lineTo(L,I),u.stroke()}u.lineWidth=1;const N=(V,q,P)=>{const[L,I]=m(V,q);u.fillStyle="#5ad1e6",u.beginPath(),u.arc(L,I,3,0,2*Math.PI),u.fill(),u.fillStyle="#8fb8c4",u.font="10px ui-monospace, monospace",u.fillText(P,L+6,I-4)};N(y.pass.aos_az,_,`AOS ${Vn(y.pass.aos,!1)}`),N(y.pass.los_az,_,`LOS ${Vn(y.pass.los,!1)}`),N(y.pass.tca_az,y.pass.max_el,`TCA ${(y.pass.max_el*ct).toFixed(0)}°`)}if(y!=null&&y.sun){const[B,N]=m(y.sun.az,y.sun.el);y.sun.el>-5/ct?(u.fillStyle="#ffd27a",u.beginPath(),u.arc(B,N,7,0,2*Math.PI),u.fill(),u.fillText("SUN",B+10,N+4)):(u.fillStyle="#5a5040",u.font="10px ui-monospace, monospace",u.fillText(`SUN below horizon (${(y.sun.el*ct).toFixed(0)}°)`,10,h-10))}const M=Ie("comms.rot_az"),w=Ie("comms.rot_el"),x=((G=W.params.get("gs.rf.beamwidth"))==null?void 0:G.value)??.6;if(isFinite(M)&&isFinite(w)){u.fillStyle="rgba(255,179,71,0.12)",u.strokeStyle="rgba(255,179,71,0.6)",u.beginPath();const B=[Math.cos(w)*Math.sin(M),Math.cos(w)*Math.cos(M),Math.sin(w)],N=Math.abs(B[2])>.95?[0,1,0]:[0,0,1],V=hP(J0(N,B)),q=J0(B,V);for(let I=0;I<=48;I++){const z=I/48*2*Math.PI,Z=Math.cos(x/2),ie=Math.sin(x/2),Ee=[0,1,2].map(ge=>Z*B[ge]+ie*(Math.cos(z)*V[ge]+Math.sin(z)*q[ge])),[K,le]=m(Math.atan2(Ee[0],Ee[1]),Math.asin(Math.max(-1,Math.min(1,Ee[2]))));I===0?u.moveTo(K,le):u.lineTo(K,le)}u.fill(),u.stroke();const[P,L]=m(M,w);u.strokeStyle="#ffb347",u.lineWidth=2,u.beginPath(),u.moveTo(P-7,L),u.lineTo(P+7,L),u.moveTo(P,L-7),u.lineTo(P,L+7),u.stroke(),u.lineWidth=1,u.fillStyle="#ffb347",u.font="10px ui-monospace, monospace",u.fillText("YAGI",P+9,L+12)}const T=Ie("gs.az"),U=Ie("gs.el");if(isFinite(T)&&U>-5/ct){const[B,N]=m(T,U),V=Ie("gs.in_view")>.5;u.fillStyle=V?"#7bd88f":"#66767f",u.beginPath(),u.moveTo(B,N-7),u.lineTo(B+7,N),u.lineTo(B,N+7),u.lineTo(B-7,N),u.closePath(),u.fill(),u.fillText("SC-1",B+9,N-6)}};return r=requestAnimationFrame(a),()=>cancelAnimationFrame(r)},[]),v.jsxs("div",{className:"groundview",children:[v.jsx("canvas",{ref:t}),v.jsx(fP,{sky:e})]})}function J0(t,e){return[t[1]*e[2]-t[2]*e[1],t[2]*e[0]-t[0]*e[2],t[0]*e[1]-t[1]*e[0]]}function hP(t){const e=Math.hypot(t[0],t[1],t[2])||1;return t.map(n=>n/e)}function fP({sky:t}){var s,a,o;pn();const e=Ie("gs.in_view")>.5,n=((s=W.state)==null?void 0:s.t)??0,i=t==null?void 0:t.pass,r=Ie("comms.margin");return v.jsxs("div",{className:"hud",children:[v.jsx(ji,{k:"STATUS",v:e?"IN VIEW":i?`AOS in ${Xr(i.aos-n)}`:"—"}),v.jsx(ji,{k:"AZ / EL",v:`${(Ie("gs.az")*ct).toFixed(0)}° / ${(Ie("gs.el")*ct).toFixed(1)}°`}),v.jsx(ji,{k:"RANGE",v:`${ut(Ie("gs.range")/1e3)} km`}),v.jsx(ji,{k:"DOPPLER",v:`${ut(Ie("gs.doppler")/1e3)} kHz`}),v.jsx(ji,{k:"MARGIN",v:`${ut(r)} dB`,cls:Mu(Pa("comms.margin",r))}),v.jsx(ji,{k:"SF",v:`SF${Ie("comms.sf").toFixed(0)}${Ie("comms.link_up")>.5?" · LINK":""}`}),v.jsx(ji,{k:"ROTATOR",v:`${(Ie("comms.rot_az")*ct).toFixed(0)}° / ${(Ie("comms.rot_el")*ct).toFixed(0)}° ${((o=(a=W.channels.get("comms.rot_state"))==null?void 0:a.enum)==null?void 0:o[Math.round(Ie("comms.rot_state"))])??""}`}),v.jsx(ji,{k:"POINT ERR",v:`${(Ie("comms.point_err")*ct).toFixed(1)}°`}),i&&v.jsx(ji,{k:"PASS",v:`${Vn(i.aos,!1)}–${Vn(i.los,!1)} max ${(i.max_el*ct).toFixed(0)}°`}),v.jsxs("div",{className:"hud-legend",children:[v.jsxs("span",{children:[v.jsx("i",{style:{background:"#5ad1e6"}}),"PASS TRACK"]}),v.jsxs("span",{children:[v.jsx("i",{style:{background:"#ffb347"}}),"YAGI + BEAM"]}),v.jsxs("span",{children:[v.jsx("i",{style:{background:"#ffd27a"}}),"SUN"]})]})]})}function ji({k:t,v:e,cls:n=""}){return v.jsxs("div",{className:"hud-row",children:[v.jsx("span",{children:t}),v.jsx("b",{className:"num "+n,children:e})]})}const pP=[["orbit","ORBIT"],["satellite","SATELLITE"],["ground","GROUND"],["camera","CAMERA"]],mP=[["none","none"],["temp","temperature"],["power","solar power"],["illum","illumination"],["heat","absorbed heat"]];function gP(){const t=Me.useRef(null),e=Me.useRef(null),[n,i]=Me.useState("orbit"),[r,s]=Me.useState(!1);return pn(),Me.useEffect(()=>{const a=new uP(t.current);return a.onPick=Lp,a.onHover=Gh,e.current=a,()=>a.dispose()},[]),Me.useEffect(()=>{var a;return(a=e.current)==null?void 0:a.setView(n)},[n]),Me.useEffect(()=>{var a,o;return(o=(a=e.current)==null?void 0:a.view("orbit"))==null?void 0:o.setFollow(r)},[r]),v.jsxs("div",{className:"viewer",children:[v.jsxs("div",{className:"view-tabs",children:[pP.map(([a,o])=>v.jsx("button",{className:"tab"+(n===a?" on":""),onClick:()=>i(a),children:o},a)),v.jsx("div",{className:"spacer"}),(n==="orbit"||n==="satellite")&&v.jsx("button",{className:"chip"+(W.fieldLines?" on":""),title:"Geomagnetic field lines",onClick:()=>nr({fieldLines:!W.fieldLines}),children:"B FIELD"}),n==="satellite"&&v.jsxs(v.Fragment,{children:[v.jsx("span",{className:"vt-label",children:"OVERLAY"}),v.jsx("select",{className:"vt-select",value:W.overlay,onChange:a=>nr({overlay:a.target.value}),children:mP.map(([a,o])=>v.jsx("option",{value:a,children:o},a))}),v.jsx("button",{className:"chip"+(W.xray||W.overlay!=="none"?" on":""),title:"Translucent shell, internal blocks visible (always on with an overlay)",onClick:()=>nr({xray:!W.xray}),children:"X-RAY"})]}),n==="orbit"&&v.jsx("button",{className:"chip"+(r?" on":""),onClick:()=>s(!r),children:"FOLLOW SAT"})]}),v.jsx("div",{className:"view-host",ref:t}),n==="orbit"&&v.jsx(_P,{}),n==="satellite"&&v.jsx(vP,{}),n==="satellite"&&W.overlay!=="none"&&v.jsx(xP,{}),n==="ground"&&v.jsx("div",{className:"view-overlay",children:v.jsx(dP,{})}),n==="camera"&&v.jsx(SP,{})]})}function _P(){return pn(),v.jsxs("div",{className:"hud",children:[v.jsx(qt,{k:"ALT",v:`${ut(Ie("orbit.alt")/1e3)} km`}),v.jsx(qt,{k:"LAT/LON",v:`${(Ie("orbit.lat")*ct).toFixed(1)}° ${(Ie("orbit.lon")*ct).toFixed(1)}°`}),v.jsx(qt,{k:"INC",v:`${(Ie("orbit.inc")*ct).toFixed(2)}°`}),v.jsx(qt,{k:"BETA",v:`${(Ie("env.beta")*ct).toFixed(0)}°`}),v.jsx(qt,{k:"LST",v:`${ut(Ie("env.lst")/3600)} h`}),v.jsx(qt,{k:"PERIOD",v:`${ut(Ie("orbit.period")/60)} min`}),v.jsxs("div",{className:"hud-legend",children:[v.jsxs("span",{children:[v.jsx("i",{style:{background:"#ffb347"}}),"SC / GS"]}),v.jsxs("span",{children:[v.jsx("i",{style:{background:"#5ad1e6"}}),"GROUND TRACK"]}),v.jsxs("span",{children:[v.jsx("i",{style:{background:"#ffd27a"}}),"SUN"]}),W.fieldLines&&v.jsxs("span",{children:[v.jsx("i",{style:{background:"#9dff6a"}}),"DIPOLE FIELD"]})]})]})}function vP(){var s,a;pn();const t=Kt("att.q_bi")??[1,0,0,0],e=Kt("att.w_b")??[0,0,0],n=Kt("adcs.mtq_dipole")??[0,0,0],i=((a=(s=W.channels.get("adcs.mode"))==null?void 0:s.enum)==null?void 0:a[Math.round(Ie("adcs.mode"))])??"—",r=Kt("att.b_b");return v.jsxs("div",{className:"hud",children:[v.jsx(Q0,{id:"att.model",label:"ATT MODEL"}),v.jsx(Q0,{id:"adcs.mode",label:"ADCS MODE"}),v.jsx(qt,{k:"ACTIVE",v:i}),v.jsx(qt,{k:"q_bi",v:t.map(o=>o.toFixed(3)).join(" ")}),v.jsx(qt,{k:"ω body",v:e.map(o=>(o*ct).toFixed(2)).join(" ")+" °/s"}),v.jsx(qt,{k:"PT ERR",v:`${ut(Ie("adcs.point_err")*ct)}°`}),v.jsx(qt,{k:"MTQ",v:n.map(o=>ut(o*1e3)).join(" ")+" mA·m²"}),W.fieldLines&&r&&v.jsx(qt,{k:"|B|",v:`${ut(Math.hypot(r[0],r[1],r[2])*1e6)} µT`}),v.jsx(qt,{k:"SUN",v:`${(Ie("env.sun_fraction")*100).toFixed(0)} %`}),v.jsxs("div",{className:"hud-legend",children:[v.jsxs("span",{children:[v.jsx("i",{style:{background:"#ffc14d"}}),"SUN"]}),v.jsxs("span",{children:[v.jsx("i",{style:{background:"#5ad1e6"}}),"NADIR"]}),v.jsxs("span",{children:[v.jsx("i",{style:{background:"#d98cff"}}),"VEL"]}),v.jsxs("span",{children:[v.jsx("i",{style:{background:"#ff7a3d"}}),"MTQ m"]}),W.fieldLines&&v.jsxs("span",{children:[v.jsx("i",{style:{background:"#9dff6a"}}),"B"]}),v.jsx("span",{className:"dim",children:"click a part to inspect"})]})]})}function xP(){pn();const t=bS;return v.jsxs("div",{className:"legend",children:[v.jsxs("div",{className:"legend-title",children:[t.label," ",t.unit&&v.jsxs("span",{className:"dim",children:["[",t.unit,"]"]})]}),v.jsx("div",{className:"legend-bar",style:{background:XC(t.map)}}),v.jsx("div",{className:"legend-ticks num",children:[0,.25,.5,.75,1].map(e=>v.jsx("span",{children:ut(t.min+e*(t.max-t.min),3)},e))}),v.jsx("div",{className:"legend-note dim",children:"grey = no value for that part"})]})}function SP(){var o;pn();const t=Kt("att.nadir_b"),e=Kt("att.sun_b"),n=(((o=W.params.get("camera.fov_h"))==null?void 0:o.value)??0)*ct,i=t?Math.acos(Math.max(-1,Math.min(1,t[2])))*ct:NaN,r=e?Math.acos(Math.max(-1,Math.min(1,e[2])))*ct:NaN,s=Kt("orbit.r_eci"),a=s?Math.asin(6378.137/(Math.hypot(s[0],s[1],s[2])/1e3))*ct:NaN;return v.jsxs(v.Fragment,{children:[v.jsxs("div",{className:"hud",children:[v.jsx(qt,{k:"FOV H",v:`${n.toFixed(0)}° (camera.fov_h)`}),v.jsx(qt,{k:"BORESIGHT",v:`${i.toFixed(0)}° from nadir`}),v.jsx(qt,{k:"EARTH DISC",v:`${(a*2).toFixed(0)}° wide`}),v.jsx(qt,{k:"SUN",v:`${r.toFixed(0)}° from boresight${r<n/2&&Ie("env.sun_fraction")>0?" · IN FOV":""}`}),v.jsx(qt,{k:"LIGHT",v:["SUNLIT","PENUMBRA","UMBRA"][Math.round(Ie("env.eclipse"))]??"—"}),v.jsx("div",{className:"hud-legend",children:v.jsx("span",{className:"dim",children:"view along body +Z, +Y up"})})]}),v.jsx("div",{className:"cam-reticle"})]})}function Q0({id:t,label:e}){const n=W.params.get(t);return!n||!n.options?null:v.jsxs("div",{className:"hud-row hud-ctl",children:[v.jsx("span",{children:e}),v.jsx("select",{value:String(n.value),onChange:i=>jr.setParam(t,i.target.value),children:n.options.map(i=>v.jsx("option",{value:i,children:i},i))})]})}function qt({k:t,v:e}){return v.jsxs("div",{className:"hud-row",children:[v.jsx("span",{children:t}),v.jsx("b",{className:"num",children:e})]})}function yP(){pn();const[t,e]=Me.useState(""),[n,i]=Me.useState(!1),[r,s]=Me.useState(!1),[a,o]=Me.useState(!1),c=[...W.params.values()],l=c.filter(fs).length,d=Me.useMemo(()=>{const S=t.toLowerCase().split(/\s+/).filter(Boolean);return c.filter(m=>{var y;if(n&&!fs(m)||r&&!m.assumed||a&&!m.restart_required)return!1;if(!S.length)return!0;const p=((y=W.entities.get(m.entity))==null?void 0:y.name)??"",_=`${m.id} ${Ex(m)} ${m.description} ${m.group} ${p}`.toLowerCase();return S.every(E=>_.includes(E))})},[t,n,r,a,W.params]),h=new Map;for(const S of d)h.has(S.entity)||h.set(S.entity,[]),h.get(S.entity).push(S);const u=[...W.entities.keys()],f=[...h.keys()].sort((S,m)=>u.indexOf(S)-u.indexOf(m)),g=async()=>{if(confirm(`Reset ${l} modified parameters to the default config?`))for(const S of c.filter(fs))await jr.setParam(S.id,S.default)};return v.jsxs("div",{className:"ppage",children:[v.jsxs("div",{className:"ppage-side",children:[v.jsx("div",{className:"panel-title",children:"PARAMETERS"}),v.jsxs("div",{className:"pp-block",children:[v.jsx("input",{className:"pinput pp-search",placeholder:"search id, name, description…",value:t,autoFocus:!0,onChange:S=>e(S.target.value)}),v.jsxs("div",{className:"pp-filters",children:[v.jsxs("button",{className:"chip"+(n?" on":""),onClick:()=>i(!n),children:["MODIFIED (",l,")"]}),v.jsx("button",{className:"chip"+(r?" on":""),onClick:()=>s(!r),children:"ASSUMED"}),v.jsx("button",{className:"chip"+(a?" on":""),onClick:()=>o(!a),children:"RESTART"})]}),v.jsxs("div",{className:"dim pp-count",children:[d.length," of ",c.length," parameters · ",f.length," entities"]}),v.jsx("button",{className:"btn wide",disabled:!l,onClick:g,children:"RESET ALL MODIFIED TO DEFAULT"}),v.jsx("button",{className:"btn wide accent",onClick:()=>jr.restart(),children:"RESTART MISSION WITH CURRENT VALUES"}),v.jsx("button",{className:"btn wide",onClick:()=>nr({page:"live"}),children:"← BACK TO LIVE VIEW"})]}),v.jsx(MP,{nMod:l}),v.jsxs("div",{className:"pp-block dim pp-help",children:["Edit a value and press Enter. ",v.jsx("b",{children:"MOD"})," marks values that differ from ",v.jsx("span",{className:"mono",children:"config/*.yaml"}),"; ↺ resets one. ",v.jsx("b",{children:"RESTART"})," values (orbit, epoch, seed) apply on mission restart. Toggle ID / NAME in the top bar for variable ids or plain names."]})]}),v.jsxs("div",{className:"ppage-main",children:[f.map(S=>{const m=W.entities.get(S),p=h.get(S),_=p.filter(fs).length;return v.jsxs("section",{className:"pp-ent",children:[v.jsxs("div",{className:"pp-ent-head",children:[v.jsx("span",{children:(m==null?void 0:m.name)??S}),v.jsx("span",{className:"mono dim",children:S}),_>0&&v.jsxs("span",{className:"tag mod",children:[_," MOD"]})]}),p.map(y=>v.jsx(Tx,{p:y},y.id))]},S)}),!f.length&&v.jsx("div",{className:"empty",children:"No parameter matches."})]})]})}function MP({nMod:t}){const[e,n]=Me.useState([]),[i,r]=Me.useState(""),[s,a]=Me.useState(""),[o,c]=Me.useState(null),l=()=>Nn("GET","/api/presets").then(n).catch(f=>c(String(f)));Me.useEffect(()=>{l()},[]);const d=async()=>{try{const f=await Nn("POST","/api/presets",{name:i.trim(),note:s});c(`saved '${f.name}' (${f.n_params} modified parameters)`),r(""),a(""),l()}catch(f){c(String(f.message))}},h=async f=>{try{const g=await Nn("POST",`/api/presets/${encodeURIComponent(f)}/load`);c(`loaded '${f}': ${g.applied.length} changed`+(g.skipped.length?`, ${g.skipped.length} skipped`:"")+(g.restart_required.length?` · ${g.restart_required.length} need a mission restart`:""))}catch(g){c(String(g.message))}},u=async f=>{if(confirm(`Delete preset '${f}'?`))try{await Nn("DELETE",`/api/presets/${encodeURIComponent(f)}`),l()}catch(g){c(String(g.message))}};return v.jsxs("div",{className:"pp-block",children:[v.jsx("div",{className:"pgroup-name",style:{padding:"0 0 4px"},children:"DESIGN PRESETS"}),v.jsxs("div",{className:"dim pp-help",children:["A preset stores the ",t," values that differ from the default config. Loading one sets those and resets every other parameter to default."]}),v.jsxs("div",{className:"pp-row",children:[v.jsx("input",{className:"pinput",placeholder:"preset name",value:i,onChange:f=>r(f.target.value),onKeyDown:f=>f.key==="Enter"&&i.trim()&&d()}),v.jsx("button",{className:"btn",disabled:!i.trim(),onClick:d,children:"SAVE"})]}),v.jsx("input",{className:"pinput",placeholder:"note (optional)",value:s,onChange:f=>a(f.target.value),style:{width:"100%",marginTop:4}}),o&&v.jsx("div",{className:"pp-msg",children:o}),v.jsx("table",{className:"grid pp-presets",children:v.jsxs("tbody",{children:[e.map(f=>{var g;return v.jsxs("tr",{title:f.note,children:[v.jsxs("td",{children:[f.name,v.jsxs("div",{className:"dim mono",style:{fontSize:9.5},children:[((g=f.saved_utc)==null?void 0:g.replace("T"," ").replace("Z",""))??""," · ",f.n_params," params"]})]}),v.jsxs("td",{style:{textAlign:"right"},children:[v.jsx("button",{className:"chip",onClick:()=>h(f.name),children:"LOAD"}),v.jsx("button",{className:"chip",onClick:()=>u(f.name),children:"✕"})]})]},f.file)}),!e.length&&v.jsx("tr",{children:v.jsx("td",{className:"dim",children:"No presets yet (files in presets/)."})})]})})]})}const EP=["battery","obc","radio","camera","vat","frame","zp","zm","yp","ym","xp","xm","wing_xp","wing_xm"],e_={zp:"Z+",zm:"Z-",yp:"Y+",ym:"Y-",xp:"X+",xm:"X-",wing_xp:"wing X+",wing_xm:"wing X-"};function wP(){pn();const[t,e]=Me.useState([]),[n,i]=Me.useState({state:"idle"}),[r,s]=Me.useState(null),[a,o]=Me.useState(null),[c,l]=Me.useState({}),[d,h]=Me.useState(null),u=Me.useRef("idle"),f=()=>Nn("GET","/api/research/runs").then(e).catch(()=>{});Me.useEffect(()=>{f()},[]),Me.useEffect(()=>{let m=!0;const p=()=>Nn("GET","/api/research/status").then(y=>{m&&(i(y),u.current==="running"&&y.state!=="running"&&(f(),y.state==="done"&&y.id&&s(y.id)),u.current=y.state)}).catch(()=>{});p();const _=setInterval(p,700);return()=>{m=!1,clearInterval(_)}},[]),Me.useEffect(()=>{for(const m of[r,a])m&&!c[m]&&Nn("GET",`/api/research/runs/${m}`).then(p=>l(_=>({..._,[m]:p}))).catch(p=>h(String(p)))},[r,a]);const g=r?c[r]:void 0,S=a?c[a]:void 0;return v.jsxs("div",{className:"rpage",children:[v.jsxs("div",{className:"rpage-side",children:[v.jsx("div",{className:"panel-title",children:"RESEARCH · LONG RUNS"}),v.jsx(TP,{status:n,onErr:h}),d&&v.jsx("div",{className:"pp-msg",style:{padding:"0 10px"},children:d}),v.jsxs("div",{className:"pp-block",children:[v.jsx("div",{className:"pgroup-name",style:{padding:"0 0 4px"},children:"STORED RUNS (runs/)"}),v.jsx("div",{className:"dim pp-help",children:"A = shown, B = overlaid (dashed) for comparison."}),v.jsx("table",{className:"grid rruns",children:v.jsxs("tbody",{children:[t.map(m=>v.jsxs("tr",{className:m.id===r?"ra":m.id===a?"rb":"",children:[v.jsxs("td",{children:[v.jsx("div",{children:m.name}),v.jsxs("div",{className:"dim mono rsmall",children:[m.created_utc.replace("T"," ").slice(0,16)," · ",ru(m.duration_s)," · ",m.att_model," · ",m.n_overrides," mod"]})]}),v.jsxs("td",{className:"rbtns",children:[v.jsx("button",{className:"chip"+(m.id===r?" on":""),onClick:()=>s(m.id),children:"A"}),v.jsx("button",{className:"chip"+(m.id===a?" on":""),onClick:()=>o(m.id===a?null:m.id),children:"B"}),v.jsx("button",{className:"chip",title:"Delete",onClick:async()=>{confirm(`Delete run '${m.name}'?`)&&(await Nn("DELETE",`/api/research/runs/${m.id}`).catch(()=>{}),r===m.id&&s(null),a===m.id&&o(null),f())},children:"✕"})]})]},m.id)),!t.length&&v.jsx("tr",{children:v.jsx("td",{className:"dim",children:"No runs yet."})})]})})]}),v.jsx("div",{className:"pp-block",children:v.jsx("button",{className:"btn wide",onClick:()=>nr({page:"live"}),children:"← BACK TO LIVE VIEW"})})]}),v.jsx("div",{className:"rpage-main",children:g?v.jsx(AP,{A:g,B:S}):v.jsx("div",{className:"empty",children:"Start a run or pick a stored run (A) on the left."})})]})}function ru(t){return t>=86400?`${+(t/86400).toFixed(1)} d`:`${+(t/3600).toFixed(1)} h`}function TP({status:t,onErr:e}){var S;const[n,i]=Me.useState(""),[r,s]=Me.useState("2"),[a,o]=Me.useState("orbits"),[c,l]=Me.useState(String(((S=W.params.get("att.model"))==null?void 0:S.value)??"ideal")),d=[...W.params.values()].filter(fs).length,h=W.channels.has("orbit.period")&&W.state?W.state.v[W.channels.get("orbit.period").offset]:5700,u=(Number(r)||0)*(a==="orbits"?h:a==="hours"?3600:86400),f=t.state==="running",g=async()=>{e(null);try{await Nn("POST","/api/research/start",{name:n.trim()||`${c} ${r} ${a}`,duration_s:Math.round(u),att_model:c})}catch(m){e(String(m.message))}};return v.jsxs("div",{className:"pp-block",children:[v.jsx("div",{className:"pgroup-name",style:{padding:"0 0 4px"},children:"NEW RUN"}),v.jsx("input",{className:"pinput",style:{width:"100%"},placeholder:"run name",value:n,onChange:m=>i(m.target.value)}),v.jsxs("div",{className:"pp-row",children:[v.jsx("input",{className:"pinput",style:{width:70,flex:"none"},value:r,onChange:m=>s(m.target.value)}),v.jsxs("select",{className:"vt-select",value:a,onChange:m=>o(m.target.value),children:[v.jsx("option",{value:"orbits",children:"orbits"}),v.jsx("option",{value:"hours",children:"hours"}),v.jsx("option",{value:"days",children:"days"})]}),v.jsxs("select",{className:"vt-select",value:c,onChange:m=>l(m.target.value),title:"Attitude model for this run",children:[v.jsx("option",{value:"ideal",children:"ideal attitude"}),v.jsx("option",{value:"dynamic",children:"dynamic attitude"})]})]}),v.jsxs("div",{className:"dim pp-help",style:{marginTop:6},children:["= ",ru(u)," simulated, from MET 0 with the ",v.jsx("b",{children:"current parameter set"})," (",d," modified vs default). Runs in a separate process; the live view keeps running."]}),!f&&v.jsx("button",{className:"btn wide accent",disabled:u<60,onClick:g,children:"▶ START RUN"}),f&&v.jsxs("div",{className:"rprog",children:[v.jsx("div",{className:"rprog-bar",children:v.jsx("span",{style:{width:`${(t.progress??0)*100}%`}})}),v.jsxs("div",{className:"mono rsmall",children:[t.name," · ",((t.progress??0)*100).toFixed(0)," % · ",ut(t.elapsed_s??0,3)," s",t.eta_s!=null&&` · ETA ${Math.round(t.eta_s)} s`]}),v.jsx("button",{className:"btn wide",onClick:()=>Nn("POST","/api/research/cancel").catch(()=>{}),children:"CANCEL"})]}),!f&&t.state!=="idle"&&v.jsxs("div",{className:"mono rsmall "+(t.state==="done"?"pos":"neg"),style:{marginTop:6},children:["last: ",t.name," ",t.state,t.error?`: ${t.error.split(`
`)[0]}`:""]})]})}function Ql(t,e){const n=t.series[e]??[],i=new Float32Array(n.length);for(let r=0;r<n.length;r++)i[r]=n[r]??NaN;return i}function AP({A:t,B:e}){const[n,i]=Me.useState(["battery","obc","radio","camera","frame"]),r=Me.useMemo(()=>Float64Array.from(t.series.met_s),[t]),s=Me.useMemo(()=>e?Float64Array.from(e.series.met_s):null,[e]),a=Math.max(t.duration_s,(e==null?void 0:e.duration_s)??0),o=Me.useMemo(()=>{const M=Ql(t,"sun_frac"),w=[];let x=null;for(let T=0;T<M.length;T++)M[T]<.5&&x===null&&(x=r[T]),M[T]>=.5&&x!==null&&(w.push({x0:x,x1:r[T]}),x=null);return x!==null&&w.push({x0:x,x1:r[r.length-1]}),w},[t,r]),c=t.passes.map(M=>({x0:M.aos_met,x1:M.aos_met+M.duration_s})),l=(M,w,x,T,U,C,F={})=>{const G=Ql(M,x);return{label:C?`B ${T}`:T,color:U,unit:M.units[x]??"",x:w,y:G,n:Math.min(w.length,G.length),dashed:C,...F}},d=(M,w,x,T={})=>{const U=[l(t,r,M,w,x,!1,T)];return e&&s&&U.push(l(e,s,M,w,x,!0,T)),U},h=M=>{const w=t.limits[M],x=[];if(Array.isArray(w)&&x.push([w[0],"min",2],[w[1],"max",2]),M==="t_battery_C"&&Array.isArray(t.limits.t_battery_chg_C)){const T=t.limits.t_battery_chg_C;x.push([T[0],"chg min",1],[T[1],"chg max",1])}return x},u=M=>{const w=Ql(M,"margin_dB"),x=Ql(M,"in_view_frac");for(let T=0;T<w.length;T++)x[T]>0||(w[T]=NaN);return w},f=typeof t.limits.soc_min_pct=="number"?[[t.limits.soc_min_pct,"low",2]]:[],g=typeof t.limits.margin_min_dB=="number"?[[t.limits.margin_min_dB,"min",2]]:[],S={x0:0,x1:a,eclipse:o,pass:c},m=[...d("gen_mW","generation",Sn[2]),...d("cons_mW","consumption",Sn[4]),...d("net_mW","battery net",Sn[0]),...d("soc_pct","SOC",Sn[1],{limits:f})],p=n.flatMap((M,w)=>d(`t_${M}_C`,e_[M]??M,Sn[w%Sn.length],{limits:h(`t_${M}_C`)})),_=[{label:"margin in view",color:Sn[0],unit:"dB",x:r,y:u(t),n:r.length,limits:g}];e&&s&&_.push({label:"B margin in view",color:Sn[0],unit:"dB",x:s,y:u(e),n:s.length,dashed:!0,limits:g});const y=(M,w)=>{const x=Float64Array.from(M.passes.map(U=>U.aos_met+U.duration_s/2)),T=Float32Array.from(M.passes.map(U=>U.capacity_kB));return[{label:`${w?"B ":""}capacity per pass`,color:Sn[2],unit:"kB/pass",x,y:T,n:x.length,dashed:w}]};_.push(...y(t,!1)),e&&_.push(...y(e,!0));const E=[...d("point_err_deg","pointing error",Sn[3]),...d("rate_deg_s","body rate",Sn[5])];return v.jsxs("div",{className:"results",children:[v.jsxs("div",{className:"rhead",children:[v.jsxs("div",{children:[v.jsx("div",{className:"insp-name",children:t.name}),v.jsxs("div",{className:"dim mono rsmall",children:[t.id," · ",ru(t.duration_s)," · ",t.att_model," attitude · sample ",t.sample_s," s · epoch ",t.epoch," · seed ",t.seed," · ",t.wall_s.toFixed(0)," s wall · ",Object.keys(t.overrides).length," parameters modified"]}),e&&v.jsxs("div",{className:"mono rsmall",style:{color:"#8fa6ff"},children:["B (dashed): ",e.name," · ",ru(e.duration_s)," · ",e.att_model]})]}),v.jsx("div",{className:"spacer"}),v.jsx("a",{className:"chip",href:`/api/research/runs/${t.id}/series.csv`,children:"A series.csv ⤓"}),v.jsx("a",{className:"chip",href:`/api/research/runs/${t.id}/summary.csv`,children:"A summary.csv ⤓"}),e&&v.jsx("a",{className:"chip",href:`/api/research/runs/${e.id}/series.csv`,children:"B series.csv ⤓"})]}),v.jsx("h4",{className:"rh",children:"POWER AND STATE OF CHARGE"}),v.jsx(ec,{opts:{...S,traces:m,showLimits:!1},height:250}),v.jsxs("h4",{className:"rh",children:["NODE TEMPERATURES WITH LIMITS",v.jsx("span",{className:"rnodes",children:EP.map(M=>v.jsx("button",{className:"chip"+(n.includes(M)?" on":""),onClick:()=>i(n.includes(M)?n.filter(w=>w!==M):[...n,M]),children:e_[M]??M},M))})]}),v.jsx(ec,{opts:{...S,traces:p,showLimits:!1},height:240}),v.jsx("h4",{className:"rh",children:"LINK MARGIN AND DATA PER PASS"}),v.jsx(ec,{opts:{...S,traces:_,showLimits:!0},height:230}),v.jsx("h4",{className:"rh",children:"POINTING ERROR AND BODY RATE"}),v.jsx(ec,{opts:{...S,traces:E},height:210}),v.jsxs("div",{className:"dim rsmall",style:{margin:"4px 0 10px"},children:["Series are interval means over ",t.sample_s," s. Shading: blue = eclipse, green = pass (A)."]}),v.jsx(RP,{A:t,B:e}),v.jsxs("h4",{className:"rh",children:["PASSES (",t.passes.length,")"]}),v.jsxs("table",{className:"grid",children:[v.jsx("thead",{children:v.jsxs("tr",{children:[v.jsx("th",{children:"#"}),v.jsx("th",{children:"AOS MET"}),v.jsx("th",{children:"DUR"}),v.jsx("th",{children:"MAX EL"}),v.jsx("th",{children:"LINK UP"}),v.jsx("th",{children:"CAPACITY"}),v.jsx("th",{children:"MARGIN MIN / MAX"}),v.jsx("th",{children:"SF7"})]})}),v.jsx("tbody",{children:t.passes.map((M,w)=>v.jsxs("tr",{children:[v.jsx("td",{className:"num dim",children:w+1}),v.jsx("td",{className:"num",children:bP(M.aos_met)}),v.jsxs("td",{className:"num",children:[(M.duration_s/60).toFixed(1)," min"]}),v.jsxs("td",{className:"num",children:[M.max_el_deg.toFixed(0),"°"]}),v.jsxs("td",{className:"num",children:[(M.link_up_s/60).toFixed(1)," min"]}),v.jsxs("td",{className:"num",children:[ut(M.capacity_kB)," kB"]}),v.jsxs("td",{className:"num",children:[M.min_margin_dB==null?"—":ut(M.min_margin_dB)," / ",M.max_margin_dB==null?"—":ut(M.max_margin_dB)," dB"]}),v.jsxs("td",{className:"num",children:[(M.sf7_s/60).toFixed(1)," min"]})]},w))})]})]})}function bP(t){const e=Math.floor(t/86400),n=Math.floor(t%86400/3600),i=Math.floor(t%3600/60);return`+${e}d ${String(n).padStart(2,"0")}:${String(i).padStart(2,"0")}`}function RP({A:t,B:e}){const[n,i]=Me.useState({temperatures:!1}),r=new Map(((e==null?void 0:e.summary)??[]).map(a=>[a.key,a.value])),s=new Map;for(const a of t.summary)s.has(a.group)||s.set(a.group,[]),s.get(a.group).push(a);return v.jsxs(v.Fragment,{children:[v.jsx("h4",{className:"rh",children:"SUMMARY"}),v.jsxs("table",{className:"grid rsum",children:[v.jsx("thead",{children:v.jsxs("tr",{children:[v.jsx("th",{children:"METRIC"}),v.jsx("th",{style:{textAlign:"right"},children:"A"}),e&&v.jsx("th",{style:{textAlign:"right"},children:"B"}),e&&v.jsx("th",{style:{textAlign:"right"},children:"B − A"}),v.jsx("th",{children:"UNIT"})]})}),[...s.entries()].map(([a,o])=>{const c=n[a]===!1;return v.jsxs("tbody",{children:[v.jsx("tr",{className:"rsum-g",onClick:()=>i({...n,[a]:c}),children:v.jsxs("td",{colSpan:e?5:3,children:[c?"▸":"▾"," ",a.toUpperCase()," ",v.jsxs("span",{className:"dim",children:["(",o.length,")"]})]})}),!c&&o.map(l=>{const d=r.get(l.key),h=d!=null&&l.value!=null?d-l.value:null;return v.jsxs("tr",{children:[v.jsx("td",{title:l.key,children:W.naming==="id"?l.key:l.label}),v.jsx("td",{className:"num",style:{textAlign:"right"},children:l.value==null?"—":ut(l.value)}),e&&v.jsx("td",{className:"num",style:{textAlign:"right"},children:d==null?"—":ut(d)}),e&&v.jsx("td",{className:"num "+(h==null||Math.abs(h)<1e-9?"zero":h>0?"pos":"neg"),style:{textAlign:"right"},children:h==null?"—":(h>0?"+":"")+ut(h)}),v.jsx("td",{className:"dim mono",children:l.unit})]},l.key)})]},a)})]})]})}function ec({opts:t,height:e}){const n=Me.useRef(null),i=Me.useRef(null),r=Me.useRef(t);return r.current=t,Me.useEffect(()=>{const s=()=>{const d=n.current;if(!d)return;const h=window.devicePixelRatio||1,u=d.clientWidth,f=d.clientHeight;if(!u||!f)return;(d.width!==u*h||d.height!==f*h)&&(d.width=u*h,d.height=f*h);const g=d.getContext("2d");g.setTransform(h,0,0,h,0,0),Ax(g,u,f,{...r.current,hoverPx:i.current,xTitle:"MET"})};s();const a=n.current,o=d=>{i.current=d.clientX-a.getBoundingClientRect().left,requestAnimationFrame(s)},c=()=>{i.current=null,requestAnimationFrame(s)};a.addEventListener("mousemove",o),a.addEventListener("mouseleave",c);const l=new ResizeObserver(s);return l.observe(a),()=>{a.removeEventListener("mousemove",o),a.removeEventListener("mouseleave",c),l.disconnect()}},[t]),v.jsx("canvas",{ref:n,className:"rplot",style:{height:e}})}function CP(){const t=sd(i=>i.schema!==null),e=sd(i=>i.page),n=sd(i=>i.bottomTall);return v.jsxs("div",{className:"app"+(n?" tall":""),children:[v.jsx(vE,{}),v.jsx("aside",{className:"left panel",children:t&&v.jsx(ME,{})}),v.jsx("main",{className:"centre",children:v.jsx(gP,{})}),v.jsx("aside",{className:"right panel",children:t&&v.jsx(bE,{})}),v.jsx("section",{className:"bottom panel",children:t&&v.jsx(kE,{})}),t&&e==="params"&&v.jsx("div",{className:"page",children:v.jsx(yP,{})}),t&&e==="research"&&v.jsx("div",{className:"page",children:v.jsx(wP,{})})]})}gx();fx(document.getElementById("root")).render(v.jsx(CP,{}));
