function nx(t,e){for(var n=0;n<e.length;n++){const r=e[n];if(typeof r!="string"&&!Array.isArray(r)){for(const s in r)if(s!=="default"&&!(s in t)){const i=Object.getOwnPropertyDescriptor(r,s);i&&Object.defineProperty(t,s,i.get?i:{enumerable:!0,get:()=>r[s]})}}}return Object.freeze(Object.defineProperty(t,Symbol.toStringTag,{value:"Module"}))}(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))r(s);new MutationObserver(s=>{for(const i of s)if(i.type==="childList")for(const o of i.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&r(o)}).observe(document,{childList:!0,subtree:!0});function n(s){const i={};return s.integrity&&(i.integrity=s.integrity),s.referrerPolicy&&(i.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?i.credentials="include":s.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function r(s){if(s.ep)return;s.ep=!0;const i=n(s);fetch(s.href,i)}})();function rx(t){return t&&t.__esModule&&Object.prototype.hasOwnProperty.call(t,"default")?t.default:t}var Km={exports:{}},ta={},qm={exports:{}},$={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Gi=Symbol.for("react.element"),sx=Symbol.for("react.portal"),ix=Symbol.for("react.fragment"),ox=Symbol.for("react.strict_mode"),lx=Symbol.for("react.profiler"),ax=Symbol.for("react.provider"),cx=Symbol.for("react.context"),ux=Symbol.for("react.forward_ref"),dx=Symbol.for("react.suspense"),hx=Symbol.for("react.memo"),fx=Symbol.for("react.lazy"),of=Symbol.iterator;function px(t){return t===null||typeof t!="object"?null:(t=of&&t[of]||t["@@iterator"],typeof t=="function"?t:null)}var Qm={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},Ym=Object.assign,Xm={};function _s(t,e,n){this.props=t,this.context=e,this.refs=Xm,this.updater=n||Qm}_s.prototype.isReactComponent={};_s.prototype.setState=function(t,e){if(typeof t!="object"&&typeof t!="function"&&t!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,t,e,"setState")};_s.prototype.forceUpdate=function(t){this.updater.enqueueForceUpdate(this,t,"forceUpdate")};function Jm(){}Jm.prototype=_s.prototype;function od(t,e,n){this.props=t,this.context=e,this.refs=Xm,this.updater=n||Qm}var ld=od.prototype=new Jm;ld.constructor=od;Ym(ld,_s.prototype);ld.isPureReactComponent=!0;var lf=Array.isArray,Zm=Object.prototype.hasOwnProperty,ad={current:null},eg={key:!0,ref:!0,__self:!0,__source:!0};function tg(t,e,n){var r,s={},i=null,o=null;if(e!=null)for(r in e.ref!==void 0&&(o=e.ref),e.key!==void 0&&(i=""+e.key),e)Zm.call(e,r)&&!eg.hasOwnProperty(r)&&(s[r]=e[r]);var a=arguments.length-2;if(a===1)s.children=n;else if(1<a){for(var l=Array(a),c=0;c<a;c++)l[c]=arguments[c+2];s.children=l}if(t&&t.defaultProps)for(r in a=t.defaultProps,a)s[r]===void 0&&(s[r]=a[r]);return{$$typeof:Gi,type:t,key:i,ref:o,props:s,_owner:ad.current}}function mx(t,e){return{$$typeof:Gi,type:t.type,key:e,ref:t.ref,props:t.props,_owner:t._owner}}function cd(t){return typeof t=="object"&&t!==null&&t.$$typeof===Gi}function gx(t){var e={"=":"=0",":":"=2"};return"$"+t.replace(/[=:]/g,function(n){return e[n]})}var af=/\/+/g;function qa(t,e){return typeof t=="object"&&t!==null&&t.key!=null?gx(""+t.key):e.toString(36)}function Do(t,e,n,r,s){var i=typeof t;(i==="undefined"||i==="boolean")&&(t=null);var o=!1;if(t===null)o=!0;else switch(i){case"string":case"number":o=!0;break;case"object":switch(t.$$typeof){case Gi:case sx:o=!0}}if(o)return o=t,s=s(o),t=r===""?"."+qa(o,0):r,lf(s)?(n="",t!=null&&(n=t.replace(af,"$&/")+"/"),Do(s,e,n,"",function(c){return c})):s!=null&&(cd(s)&&(s=mx(s,n+(!s.key||o&&o.key===s.key?"":(""+s.key).replace(af,"$&/")+"/")+t)),e.push(s)),1;if(o=0,r=r===""?".":r+":",lf(t))for(var a=0;a<t.length;a++){i=t[a];var l=r+qa(i,a);o+=Do(i,e,n,l,s)}else if(l=px(t),typeof l=="function")for(t=l.call(t),a=0;!(i=t.next()).done;)i=i.value,l=r+qa(i,a++),o+=Do(i,e,n,l,s);else if(i==="object")throw e=String(t),Error("Objects are not valid as a React child (found: "+(e==="[object Object]"?"object with keys {"+Object.keys(t).join(", ")+"}":e)+"). If you meant to render a collection of children, use an array instead.");return o}function uo(t,e,n){if(t==null)return t;var r=[],s=0;return Do(t,r,"","",function(i){return e.call(n,i,s++)}),r}function vx(t){if(t._status===-1){var e=t._result;e=e(),e.then(function(n){(t._status===0||t._status===-1)&&(t._status=1,t._result=n)},function(n){(t._status===0||t._status===-1)&&(t._status=2,t._result=n)}),t._status===-1&&(t._status=0,t._result=e)}if(t._status===1)return t._result.default;throw t._result}var De={current:null},Mo={transition:null},yx={ReactCurrentDispatcher:De,ReactCurrentBatchConfig:Mo,ReactCurrentOwner:ad};function ng(){throw Error("act(...) is not supported in production builds of React.")}$.Children={map:uo,forEach:function(t,e,n){uo(t,function(){e.apply(this,arguments)},n)},count:function(t){var e=0;return uo(t,function(){e++}),e},toArray:function(t){return uo(t,function(e){return e})||[]},only:function(t){if(!cd(t))throw Error("React.Children.only expected to receive a single React element child.");return t}};$.Component=_s;$.Fragment=ix;$.Profiler=lx;$.PureComponent=od;$.StrictMode=ox;$.Suspense=dx;$.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=yx;$.act=ng;$.cloneElement=function(t,e,n){if(t==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+t+".");var r=Ym({},t.props),s=t.key,i=t.ref,o=t._owner;if(e!=null){if(e.ref!==void 0&&(i=e.ref,o=ad.current),e.key!==void 0&&(s=""+e.key),t.type&&t.type.defaultProps)var a=t.type.defaultProps;for(l in e)Zm.call(e,l)&&!eg.hasOwnProperty(l)&&(r[l]=e[l]===void 0&&a!==void 0?a[l]:e[l])}var l=arguments.length-2;if(l===1)r.children=n;else if(1<l){a=Array(l);for(var c=0;c<l;c++)a[c]=arguments[c+2];r.children=a}return{$$typeof:Gi,type:t.type,key:s,ref:i,props:r,_owner:o}};$.createContext=function(t){return t={$$typeof:cx,_currentValue:t,_currentValue2:t,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},t.Provider={$$typeof:ax,_context:t},t.Consumer=t};$.createElement=tg;$.createFactory=function(t){var e=tg.bind(null,t);return e.type=t,e};$.createRef=function(){return{current:null}};$.forwardRef=function(t){return{$$typeof:ux,render:t}};$.isValidElement=cd;$.lazy=function(t){return{$$typeof:fx,_payload:{_status:-1,_result:t},_init:vx}};$.memo=function(t,e){return{$$typeof:hx,type:t,compare:e===void 0?null:e}};$.startTransition=function(t){var e=Mo.transition;Mo.transition={};try{t()}finally{Mo.transition=e}};$.unstable_act=ng;$.useCallback=function(t,e){return De.current.useCallback(t,e)};$.useContext=function(t){return De.current.useContext(t)};$.useDebugValue=function(){};$.useDeferredValue=function(t){return De.current.useDeferredValue(t)};$.useEffect=function(t,e){return De.current.useEffect(t,e)};$.useId=function(){return De.current.useId()};$.useImperativeHandle=function(t,e,n){return De.current.useImperativeHandle(t,e,n)};$.useInsertionEffect=function(t,e){return De.current.useInsertionEffect(t,e)};$.useLayoutEffect=function(t,e){return De.current.useLayoutEffect(t,e)};$.useMemo=function(t,e){return De.current.useMemo(t,e)};$.useReducer=function(t,e,n){return De.current.useReducer(t,e,n)};$.useRef=function(t){return De.current.useRef(t)};$.useState=function(t){return De.current.useState(t)};$.useSyncExternalStore=function(t,e,n){return De.current.useSyncExternalStore(t,e,n)};$.useTransition=function(){return De.current.useTransition()};$.version="18.3.1";qm.exports=$;var w=qm.exports;const Tr=rx(w),_x=nx({__proto__:null,default:Tr},[w]);/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var xx=w,wx=Symbol.for("react.element"),Ex=Symbol.for("react.fragment"),Cx=Object.prototype.hasOwnProperty,Nx=xx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,Sx={key:!0,ref:!0,__self:!0,__source:!0};function rg(t,e,n){var r,s={},i=null,o=null;n!==void 0&&(i=""+n),e.key!==void 0&&(i=""+e.key),e.ref!==void 0&&(o=e.ref);for(r in e)Cx.call(e,r)&&!Sx.hasOwnProperty(r)&&(s[r]=e[r]);if(t&&t.defaultProps)for(r in e=t.defaultProps,e)s[r]===void 0&&(s[r]=e[r]);return{$$typeof:wx,type:t,key:i,ref:o,props:s,_owner:Nx.current}}ta.Fragment=Ex;ta.jsx=rg;ta.jsxs=rg;Km.exports=ta;var u=Km.exports,Mc={},sg={exports:{}},et={},ig={exports:{}},og={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */(function(t){function e(R,O){var M=R.length;R.push(O);e:for(;0<M;){var le=M-1>>>1,fe=R[le];if(0<s(fe,O))R[le]=O,R[M]=fe,M=le;else break e}}function n(R){return R.length===0?null:R[0]}function r(R){if(R.length===0)return null;var O=R[0],M=R.pop();if(M!==O){R[0]=M;e:for(var le=0,fe=R.length,ao=fe>>>1;le<ao;){var Yn=2*(le+1)-1,Ka=R[Yn],Xn=Yn+1,co=R[Xn];if(0>s(Ka,M))Xn<fe&&0>s(co,Ka)?(R[le]=co,R[Xn]=M,le=Xn):(R[le]=Ka,R[Yn]=M,le=Yn);else if(Xn<fe&&0>s(co,M))R[le]=co,R[Xn]=M,le=Xn;else break e}}return O}function s(R,O){var M=R.sortIndex-O.sortIndex;return M!==0?M:R.id-O.id}if(typeof performance=="object"&&typeof performance.now=="function"){var i=performance;t.unstable_now=function(){return i.now()}}else{var o=Date,a=o.now();t.unstable_now=function(){return o.now()-a}}var l=[],c=[],h=1,d=null,f=3,m=!1,g=!1,_=!1,x=typeof setTimeout=="function"?setTimeout:null,y=typeof clearTimeout=="function"?clearTimeout:null,v=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function p(R){for(var O=n(c);O!==null;){if(O.callback===null)r(c);else if(O.startTime<=R)r(c),O.sortIndex=O.expirationTime,e(l,O);else break;O=n(c)}}function E(R){if(_=!1,p(R),!g)if(n(l)!==null)g=!0,Ha(C);else{var O=n(c);O!==null&&Ga(E,O.startTime-R)}}function C(R,O){g=!1,_&&(_=!1,y(b),b=-1),m=!0;var M=f;try{for(p(O),d=n(l);d!==null&&(!(d.expirationTime>O)||R&&!qe());){var le=d.callback;if(typeof le=="function"){d.callback=null,f=d.priorityLevel;var fe=le(d.expirationTime<=O);O=t.unstable_now(),typeof fe=="function"?d.callback=fe:d===n(l)&&r(l),p(O)}else r(l);d=n(l)}if(d!==null)var ao=!0;else{var Yn=n(c);Yn!==null&&Ga(E,Yn.startTime-O),ao=!1}return ao}finally{d=null,f=M,m=!1}}var k=!1,N=null,b=-1,D=5,j=-1;function qe(){return!(t.unstable_now()-j<D)}function As(){if(N!==null){var R=t.unstable_now();j=R;var O=!0;try{O=N(!0,R)}finally{O?js():(k=!1,N=null)}}else k=!1}var js;if(typeof v=="function")js=function(){v(As)};else if(typeof MessageChannel<"u"){var sf=new MessageChannel,tx=sf.port2;sf.port1.onmessage=As,js=function(){tx.postMessage(null)}}else js=function(){x(As,0)};function Ha(R){N=R,k||(k=!0,js())}function Ga(R,O){b=x(function(){R(t.unstable_now())},O)}t.unstable_IdlePriority=5,t.unstable_ImmediatePriority=1,t.unstable_LowPriority=4,t.unstable_NormalPriority=3,t.unstable_Profiling=null,t.unstable_UserBlockingPriority=2,t.unstable_cancelCallback=function(R){R.callback=null},t.unstable_continueExecution=function(){g||m||(g=!0,Ha(C))},t.unstable_forceFrameRate=function(R){0>R||125<R?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):D=0<R?Math.floor(1e3/R):5},t.unstable_getCurrentPriorityLevel=function(){return f},t.unstable_getFirstCallbackNode=function(){return n(l)},t.unstable_next=function(R){switch(f){case 1:case 2:case 3:var O=3;break;default:O=f}var M=f;f=O;try{return R()}finally{f=M}},t.unstable_pauseExecution=function(){},t.unstable_requestPaint=function(){},t.unstable_runWithPriority=function(R,O){switch(R){case 1:case 2:case 3:case 4:case 5:break;default:R=3}var M=f;f=R;try{return O()}finally{f=M}},t.unstable_scheduleCallback=function(R,O,M){var le=t.unstable_now();switch(typeof M=="object"&&M!==null?(M=M.delay,M=typeof M=="number"&&0<M?le+M:le):M=le,R){case 1:var fe=-1;break;case 2:fe=250;break;case 5:fe=1073741823;break;case 4:fe=1e4;break;default:fe=5e3}return fe=M+fe,R={id:h++,callback:O,priorityLevel:R,startTime:M,expirationTime:fe,sortIndex:-1},M>le?(R.sortIndex=M,e(c,R),n(l)===null&&R===n(c)&&(_?(y(b),b=-1):_=!0,Ga(E,M-le))):(R.sortIndex=fe,e(l,R),g||m||(g=!0,Ha(C))),R},t.unstable_shouldYield=qe,t.unstable_wrapCallback=function(R){var O=f;return function(){var M=f;f=O;try{return R.apply(this,arguments)}finally{f=M}}}})(og);ig.exports=og;var kx=ig.exports;/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var bx=w,Ze=kx;function S(t){for(var e="https://reactjs.org/docs/error-decoder.html?invariant="+t,n=1;n<arguments.length;n++)e+="&args[]="+encodeURIComponent(arguments[n]);return"Minified React error #"+t+"; visit "+e+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var lg=new Set,pi={};function wr(t,e){rs(t,e),rs(t+"Capture",e)}function rs(t,e){for(pi[t]=e,t=0;t<e.length;t++)lg.add(e[t])}var Kt=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Fc=Object.prototype.hasOwnProperty,Ix=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,cf={},uf={};function Tx(t){return Fc.call(uf,t)?!0:Fc.call(cf,t)?!1:Ix.test(t)?uf[t]=!0:(cf[t]=!0,!1)}function Rx(t,e,n,r){if(n!==null&&n.type===0)return!1;switch(typeof e){case"function":case"symbol":return!0;case"boolean":return r?!1:n!==null?!n.acceptsBooleans:(t=t.toLowerCase().slice(0,5),t!=="data-"&&t!=="aria-");default:return!1}}function Px(t,e,n,r){if(e===null||typeof e>"u"||Rx(t,e,n,r))return!0;if(r)return!1;if(n!==null)switch(n.type){case 3:return!e;case 4:return e===!1;case 5:return isNaN(e);case 6:return isNaN(e)||1>e}return!1}function Me(t,e,n,r,s,i,o){this.acceptsBooleans=e===2||e===3||e===4,this.attributeName=r,this.attributeNamespace=s,this.mustUseProperty=n,this.propertyName=t,this.type=e,this.sanitizeURL=i,this.removeEmptyString=o}var Ne={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(t){Ne[t]=new Me(t,0,!1,t,null,!1,!1)});[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(t){var e=t[0];Ne[e]=new Me(e,1,!1,t[1],null,!1,!1)});["contentEditable","draggable","spellCheck","value"].forEach(function(t){Ne[t]=new Me(t,2,!1,t.toLowerCase(),null,!1,!1)});["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(t){Ne[t]=new Me(t,2,!1,t,null,!1,!1)});"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(t){Ne[t]=new Me(t,3,!1,t.toLowerCase(),null,!1,!1)});["checked","multiple","muted","selected"].forEach(function(t){Ne[t]=new Me(t,3,!0,t,null,!1,!1)});["capture","download"].forEach(function(t){Ne[t]=new Me(t,4,!1,t,null,!1,!1)});["cols","rows","size","span"].forEach(function(t){Ne[t]=new Me(t,6,!1,t,null,!1,!1)});["rowSpan","start"].forEach(function(t){Ne[t]=new Me(t,5,!1,t.toLowerCase(),null,!1,!1)});var ud=/[\-:]([a-z])/g;function dd(t){return t[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(t){var e=t.replace(ud,dd);Ne[e]=new Me(e,1,!1,t,null,!1,!1)});"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(t){var e=t.replace(ud,dd);Ne[e]=new Me(e,1,!1,t,"http://www.w3.org/1999/xlink",!1,!1)});["xml:base","xml:lang","xml:space"].forEach(function(t){var e=t.replace(ud,dd);Ne[e]=new Me(e,1,!1,t,"http://www.w3.org/XML/1998/namespace",!1,!1)});["tabIndex","crossOrigin"].forEach(function(t){Ne[t]=new Me(t,1,!1,t.toLowerCase(),null,!1,!1)});Ne.xlinkHref=new Me("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1);["src","href","action","formAction"].forEach(function(t){Ne[t]=new Me(t,1,!1,t.toLowerCase(),null,!0,!0)});function hd(t,e,n,r){var s=Ne.hasOwnProperty(e)?Ne[e]:null;(s!==null?s.type!==0:r||!(2<e.length)||e[0]!=="o"&&e[0]!=="O"||e[1]!=="n"&&e[1]!=="N")&&(Px(e,n,s,r)&&(n=null),r||s===null?Tx(e)&&(n===null?t.removeAttribute(e):t.setAttribute(e,""+n)):s.mustUseProperty?t[s.propertyName]=n===null?s.type===3?!1:"":n:(e=s.attributeName,r=s.attributeNamespace,n===null?t.removeAttribute(e):(s=s.type,n=s===3||s===4&&n===!0?"":""+n,r?t.setAttributeNS(r,e,n):t.setAttribute(e,n))))}var rn=bx.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,ho=Symbol.for("react.element"),Rr=Symbol.for("react.portal"),Pr=Symbol.for("react.fragment"),fd=Symbol.for("react.strict_mode"),Uc=Symbol.for("react.profiler"),ag=Symbol.for("react.provider"),cg=Symbol.for("react.context"),pd=Symbol.for("react.forward_ref"),zc=Symbol.for("react.suspense"),$c=Symbol.for("react.suspense_list"),md=Symbol.for("react.memo"),un=Symbol.for("react.lazy"),ug=Symbol.for("react.offscreen"),df=Symbol.iterator;function Os(t){return t===null||typeof t!="object"?null:(t=df&&t[df]||t["@@iterator"],typeof t=="function"?t:null)}var re=Object.assign,Qa;function Gs(t){if(Qa===void 0)try{throw Error()}catch(n){var e=n.stack.trim().match(/\n( *(at )?)/);Qa=e&&e[1]||""}return`
`+Qa+t}var Ya=!1;function Xa(t,e){if(!t||Ya)return"";Ya=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(e)if(e=function(){throw Error()},Object.defineProperty(e.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(e,[])}catch(c){var r=c}Reflect.construct(t,[],e)}else{try{e.call()}catch(c){r=c}t.call(e.prototype)}else{try{throw Error()}catch(c){r=c}t()}}catch(c){if(c&&r&&typeof c.stack=="string"){for(var s=c.stack.split(`
`),i=r.stack.split(`
`),o=s.length-1,a=i.length-1;1<=o&&0<=a&&s[o]!==i[a];)a--;for(;1<=o&&0<=a;o--,a--)if(s[o]!==i[a]){if(o!==1||a!==1)do if(o--,a--,0>a||s[o]!==i[a]){var l=`
`+s[o].replace(" at new "," at ");return t.displayName&&l.includes("<anonymous>")&&(l=l.replace("<anonymous>",t.displayName)),l}while(1<=o&&0<=a);break}}}finally{Ya=!1,Error.prepareStackTrace=n}return(t=t?t.displayName||t.name:"")?Gs(t):""}function Ax(t){switch(t.tag){case 5:return Gs(t.type);case 16:return Gs("Lazy");case 13:return Gs("Suspense");case 19:return Gs("SuspenseList");case 0:case 2:case 15:return t=Xa(t.type,!1),t;case 11:return t=Xa(t.type.render,!1),t;case 1:return t=Xa(t.type,!0),t;default:return""}}function Bc(t){if(t==null)return null;if(typeof t=="function")return t.displayName||t.name||null;if(typeof t=="string")return t;switch(t){case Pr:return"Fragment";case Rr:return"Portal";case Uc:return"Profiler";case fd:return"StrictMode";case zc:return"Suspense";case $c:return"SuspenseList"}if(typeof t=="object")switch(t.$$typeof){case cg:return(t.displayName||"Context")+".Consumer";case ag:return(t._context.displayName||"Context")+".Provider";case pd:var e=t.render;return t=t.displayName,t||(t=e.displayName||e.name||"",t=t!==""?"ForwardRef("+t+")":"ForwardRef"),t;case md:return e=t.displayName||null,e!==null?e:Bc(t.type)||"Memo";case un:e=t._payload,t=t._init;try{return Bc(t(e))}catch{}}return null}function jx(t){var e=t.type;switch(t.tag){case 24:return"Cache";case 9:return(e.displayName||"Context")+".Consumer";case 10:return(e._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return t=e.render,t=t.displayName||t.name||"",e.displayName||(t!==""?"ForwardRef("+t+")":"ForwardRef");case 7:return"Fragment";case 5:return e;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return Bc(e);case 8:return e===fd?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof e=="function")return e.displayName||e.name||null;if(typeof e=="string")return e}return null}function Dn(t){switch(typeof t){case"boolean":case"number":case"string":case"undefined":return t;case"object":return t;default:return""}}function dg(t){var e=t.type;return(t=t.nodeName)&&t.toLowerCase()==="input"&&(e==="checkbox"||e==="radio")}function Ox(t){var e=dg(t)?"checked":"value",n=Object.getOwnPropertyDescriptor(t.constructor.prototype,e),r=""+t[e];if(!t.hasOwnProperty(e)&&typeof n<"u"&&typeof n.get=="function"&&typeof n.set=="function"){var s=n.get,i=n.set;return Object.defineProperty(t,e,{configurable:!0,get:function(){return s.call(this)},set:function(o){r=""+o,i.call(this,o)}}),Object.defineProperty(t,e,{enumerable:n.enumerable}),{getValue:function(){return r},setValue:function(o){r=""+o},stopTracking:function(){t._valueTracker=null,delete t[e]}}}}function fo(t){t._valueTracker||(t._valueTracker=Ox(t))}function hg(t){if(!t)return!1;var e=t._valueTracker;if(!e)return!0;var n=e.getValue(),r="";return t&&(r=dg(t)?t.checked?"true":"false":t.value),t=r,t!==n?(e.setValue(t),!0):!1}function el(t){if(t=t||(typeof document<"u"?document:void 0),typeof t>"u")return null;try{return t.activeElement||t.body}catch{return t.body}}function Wc(t,e){var n=e.checked;return re({},e,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:n??t._wrapperState.initialChecked})}function hf(t,e){var n=e.defaultValue==null?"":e.defaultValue,r=e.checked!=null?e.checked:e.defaultChecked;n=Dn(e.value!=null?e.value:n),t._wrapperState={initialChecked:r,initialValue:n,controlled:e.type==="checkbox"||e.type==="radio"?e.checked!=null:e.value!=null}}function fg(t,e){e=e.checked,e!=null&&hd(t,"checked",e,!1)}function Vc(t,e){fg(t,e);var n=Dn(e.value),r=e.type;if(n!=null)r==="number"?(n===0&&t.value===""||t.value!=n)&&(t.value=""+n):t.value!==""+n&&(t.value=""+n);else if(r==="submit"||r==="reset"){t.removeAttribute("value");return}e.hasOwnProperty("value")?Hc(t,e.type,n):e.hasOwnProperty("defaultValue")&&Hc(t,e.type,Dn(e.defaultValue)),e.checked==null&&e.defaultChecked!=null&&(t.defaultChecked=!!e.defaultChecked)}function ff(t,e,n){if(e.hasOwnProperty("value")||e.hasOwnProperty("defaultValue")){var r=e.type;if(!(r!=="submit"&&r!=="reset"||e.value!==void 0&&e.value!==null))return;e=""+t._wrapperState.initialValue,n||e===t.value||(t.value=e),t.defaultValue=e}n=t.name,n!==""&&(t.name=""),t.defaultChecked=!!t._wrapperState.initialChecked,n!==""&&(t.name=n)}function Hc(t,e,n){(e!=="number"||el(t.ownerDocument)!==t)&&(n==null?t.defaultValue=""+t._wrapperState.initialValue:t.defaultValue!==""+n&&(t.defaultValue=""+n))}var Ks=Array.isArray;function Vr(t,e,n,r){if(t=t.options,e){e={};for(var s=0;s<n.length;s++)e["$"+n[s]]=!0;for(n=0;n<t.length;n++)s=e.hasOwnProperty("$"+t[n].value),t[n].selected!==s&&(t[n].selected=s),s&&r&&(t[n].defaultSelected=!0)}else{for(n=""+Dn(n),e=null,s=0;s<t.length;s++){if(t[s].value===n){t[s].selected=!0,r&&(t[s].defaultSelected=!0);return}e!==null||t[s].disabled||(e=t[s])}e!==null&&(e.selected=!0)}}function Gc(t,e){if(e.dangerouslySetInnerHTML!=null)throw Error(S(91));return re({},e,{value:void 0,defaultValue:void 0,children:""+t._wrapperState.initialValue})}function pf(t,e){var n=e.value;if(n==null){if(n=e.children,e=e.defaultValue,n!=null){if(e!=null)throw Error(S(92));if(Ks(n)){if(1<n.length)throw Error(S(93));n=n[0]}e=n}e==null&&(e=""),n=e}t._wrapperState={initialValue:Dn(n)}}function pg(t,e){var n=Dn(e.value),r=Dn(e.defaultValue);n!=null&&(n=""+n,n!==t.value&&(t.value=n),e.defaultValue==null&&t.defaultValue!==n&&(t.defaultValue=n)),r!=null&&(t.defaultValue=""+r)}function mf(t){var e=t.textContent;e===t._wrapperState.initialValue&&e!==""&&e!==null&&(t.value=e)}function mg(t){switch(t){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Kc(t,e){return t==null||t==="http://www.w3.org/1999/xhtml"?mg(e):t==="http://www.w3.org/2000/svg"&&e==="foreignObject"?"http://www.w3.org/1999/xhtml":t}var po,gg=function(t){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(e,n,r,s){MSApp.execUnsafeLocalFunction(function(){return t(e,n,r,s)})}:t}(function(t,e){if(t.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in t)t.innerHTML=e;else{for(po=po||document.createElement("div"),po.innerHTML="<svg>"+e.valueOf().toString()+"</svg>",e=po.firstChild;t.firstChild;)t.removeChild(t.firstChild);for(;e.firstChild;)t.appendChild(e.firstChild)}});function mi(t,e){if(e){var n=t.firstChild;if(n&&n===t.lastChild&&n.nodeType===3){n.nodeValue=e;return}}t.textContent=e}var Zs={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Lx=["Webkit","ms","Moz","O"];Object.keys(Zs).forEach(function(t){Lx.forEach(function(e){e=e+t.charAt(0).toUpperCase()+t.substring(1),Zs[e]=Zs[t]})});function vg(t,e,n){return e==null||typeof e=="boolean"||e===""?"":n||typeof e!="number"||e===0||Zs.hasOwnProperty(t)&&Zs[t]?(""+e).trim():e+"px"}function yg(t,e){t=t.style;for(var n in e)if(e.hasOwnProperty(n)){var r=n.indexOf("--")===0,s=vg(n,e[n],r);n==="float"&&(n="cssFloat"),r?t.setProperty(n,s):t[n]=s}}var Dx=re({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function qc(t,e){if(e){if(Dx[t]&&(e.children!=null||e.dangerouslySetInnerHTML!=null))throw Error(S(137,t));if(e.dangerouslySetInnerHTML!=null){if(e.children!=null)throw Error(S(60));if(typeof e.dangerouslySetInnerHTML!="object"||!("__html"in e.dangerouslySetInnerHTML))throw Error(S(61))}if(e.style!=null&&typeof e.style!="object")throw Error(S(62))}}function Qc(t,e){if(t.indexOf("-")===-1)return typeof e.is=="string";switch(t){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Yc=null;function gd(t){return t=t.target||t.srcElement||window,t.correspondingUseElement&&(t=t.correspondingUseElement),t.nodeType===3?t.parentNode:t}var Xc=null,Hr=null,Gr=null;function gf(t){if(t=Qi(t)){if(typeof Xc!="function")throw Error(S(280));var e=t.stateNode;e&&(e=oa(e),Xc(t.stateNode,t.type,e))}}function _g(t){Hr?Gr?Gr.push(t):Gr=[t]:Hr=t}function xg(){if(Hr){var t=Hr,e=Gr;if(Gr=Hr=null,gf(t),e)for(t=0;t<e.length;t++)gf(e[t])}}function wg(t,e){return t(e)}function Eg(){}var Ja=!1;function Cg(t,e,n){if(Ja)return t(e,n);Ja=!0;try{return wg(t,e,n)}finally{Ja=!1,(Hr!==null||Gr!==null)&&(Eg(),xg())}}function gi(t,e){var n=t.stateNode;if(n===null)return null;var r=oa(n);if(r===null)return null;n=r[e];e:switch(e){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(t=t.type,r=!(t==="button"||t==="input"||t==="select"||t==="textarea")),t=!r;break e;default:t=!1}if(t)return null;if(n&&typeof n!="function")throw Error(S(231,e,typeof n));return n}var Jc=!1;if(Kt)try{var Ls={};Object.defineProperty(Ls,"passive",{get:function(){Jc=!0}}),window.addEventListener("test",Ls,Ls),window.removeEventListener("test",Ls,Ls)}catch{Jc=!1}function Mx(t,e,n,r,s,i,o,a,l){var c=Array.prototype.slice.call(arguments,3);try{e.apply(n,c)}catch(h){this.onError(h)}}var ei=!1,tl=null,nl=!1,Zc=null,Fx={onError:function(t){ei=!0,tl=t}};function Ux(t,e,n,r,s,i,o,a,l){ei=!1,tl=null,Mx.apply(Fx,arguments)}function zx(t,e,n,r,s,i,o,a,l){if(Ux.apply(this,arguments),ei){if(ei){var c=tl;ei=!1,tl=null}else throw Error(S(198));nl||(nl=!0,Zc=c)}}function Er(t){var e=t,n=t;if(t.alternate)for(;e.return;)e=e.return;else{t=e;do e=t,e.flags&4098&&(n=e.return),t=e.return;while(t)}return e.tag===3?n:null}function Ng(t){if(t.tag===13){var e=t.memoizedState;if(e===null&&(t=t.alternate,t!==null&&(e=t.memoizedState)),e!==null)return e.dehydrated}return null}function vf(t){if(Er(t)!==t)throw Error(S(188))}function $x(t){var e=t.alternate;if(!e){if(e=Er(t),e===null)throw Error(S(188));return e!==t?null:t}for(var n=t,r=e;;){var s=n.return;if(s===null)break;var i=s.alternate;if(i===null){if(r=s.return,r!==null){n=r;continue}break}if(s.child===i.child){for(i=s.child;i;){if(i===n)return vf(s),t;if(i===r)return vf(s),e;i=i.sibling}throw Error(S(188))}if(n.return!==r.return)n=s,r=i;else{for(var o=!1,a=s.child;a;){if(a===n){o=!0,n=s,r=i;break}if(a===r){o=!0,r=s,n=i;break}a=a.sibling}if(!o){for(a=i.child;a;){if(a===n){o=!0,n=i,r=s;break}if(a===r){o=!0,r=i,n=s;break}a=a.sibling}if(!o)throw Error(S(189))}}if(n.alternate!==r)throw Error(S(190))}if(n.tag!==3)throw Error(S(188));return n.stateNode.current===n?t:e}function Sg(t){return t=$x(t),t!==null?kg(t):null}function kg(t){if(t.tag===5||t.tag===6)return t;for(t=t.child;t!==null;){var e=kg(t);if(e!==null)return e;t=t.sibling}return null}var bg=Ze.unstable_scheduleCallback,yf=Ze.unstable_cancelCallback,Bx=Ze.unstable_shouldYield,Wx=Ze.unstable_requestPaint,ae=Ze.unstable_now,Vx=Ze.unstable_getCurrentPriorityLevel,vd=Ze.unstable_ImmediatePriority,Ig=Ze.unstable_UserBlockingPriority,rl=Ze.unstable_NormalPriority,Hx=Ze.unstable_LowPriority,Tg=Ze.unstable_IdlePriority,na=null,bt=null;function Gx(t){if(bt&&typeof bt.onCommitFiberRoot=="function")try{bt.onCommitFiberRoot(na,t,void 0,(t.current.flags&128)===128)}catch{}}var gt=Math.clz32?Math.clz32:Qx,Kx=Math.log,qx=Math.LN2;function Qx(t){return t>>>=0,t===0?32:31-(Kx(t)/qx|0)|0}var mo=64,go=4194304;function qs(t){switch(t&-t){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return t&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return t}}function sl(t,e){var n=t.pendingLanes;if(n===0)return 0;var r=0,s=t.suspendedLanes,i=t.pingedLanes,o=n&268435455;if(o!==0){var a=o&~s;a!==0?r=qs(a):(i&=o,i!==0&&(r=qs(i)))}else o=n&~s,o!==0?r=qs(o):i!==0&&(r=qs(i));if(r===0)return 0;if(e!==0&&e!==r&&!(e&s)&&(s=r&-r,i=e&-e,s>=i||s===16&&(i&4194240)!==0))return e;if(r&4&&(r|=n&16),e=t.entangledLanes,e!==0)for(t=t.entanglements,e&=r;0<e;)n=31-gt(e),s=1<<n,r|=t[n],e&=~s;return r}function Yx(t,e){switch(t){case 1:case 2:case 4:return e+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function Xx(t,e){for(var n=t.suspendedLanes,r=t.pingedLanes,s=t.expirationTimes,i=t.pendingLanes;0<i;){var o=31-gt(i),a=1<<o,l=s[o];l===-1?(!(a&n)||a&r)&&(s[o]=Yx(a,e)):l<=e&&(t.expiredLanes|=a),i&=~a}}function eu(t){return t=t.pendingLanes&-1073741825,t!==0?t:t&1073741824?1073741824:0}function Rg(){var t=mo;return mo<<=1,!(mo&4194240)&&(mo=64),t}function Za(t){for(var e=[],n=0;31>n;n++)e.push(t);return e}function Ki(t,e,n){t.pendingLanes|=e,e!==536870912&&(t.suspendedLanes=0,t.pingedLanes=0),t=t.eventTimes,e=31-gt(e),t[e]=n}function Jx(t,e){var n=t.pendingLanes&~e;t.pendingLanes=e,t.suspendedLanes=0,t.pingedLanes=0,t.expiredLanes&=e,t.mutableReadLanes&=e,t.entangledLanes&=e,e=t.entanglements;var r=t.eventTimes;for(t=t.expirationTimes;0<n;){var s=31-gt(n),i=1<<s;e[s]=0,r[s]=-1,t[s]=-1,n&=~i}}function yd(t,e){var n=t.entangledLanes|=e;for(t=t.entanglements;n;){var r=31-gt(n),s=1<<r;s&e|t[r]&e&&(t[r]|=e),n&=~s}}var V=0;function Pg(t){return t&=-t,1<t?4<t?t&268435455?16:536870912:4:1}var Ag,_d,jg,Og,Lg,tu=!1,vo=[],Cn=null,Nn=null,Sn=null,vi=new Map,yi=new Map,hn=[],Zx="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function _f(t,e){switch(t){case"focusin":case"focusout":Cn=null;break;case"dragenter":case"dragleave":Nn=null;break;case"mouseover":case"mouseout":Sn=null;break;case"pointerover":case"pointerout":vi.delete(e.pointerId);break;case"gotpointercapture":case"lostpointercapture":yi.delete(e.pointerId)}}function Ds(t,e,n,r,s,i){return t===null||t.nativeEvent!==i?(t={blockedOn:e,domEventName:n,eventSystemFlags:r,nativeEvent:i,targetContainers:[s]},e!==null&&(e=Qi(e),e!==null&&_d(e)),t):(t.eventSystemFlags|=r,e=t.targetContainers,s!==null&&e.indexOf(s)===-1&&e.push(s),t)}function ew(t,e,n,r,s){switch(e){case"focusin":return Cn=Ds(Cn,t,e,n,r,s),!0;case"dragenter":return Nn=Ds(Nn,t,e,n,r,s),!0;case"mouseover":return Sn=Ds(Sn,t,e,n,r,s),!0;case"pointerover":var i=s.pointerId;return vi.set(i,Ds(vi.get(i)||null,t,e,n,r,s)),!0;case"gotpointercapture":return i=s.pointerId,yi.set(i,Ds(yi.get(i)||null,t,e,n,r,s)),!0}return!1}function Dg(t){var e=nr(t.target);if(e!==null){var n=Er(e);if(n!==null){if(e=n.tag,e===13){if(e=Ng(n),e!==null){t.blockedOn=e,Lg(t.priority,function(){jg(n)});return}}else if(e===3&&n.stateNode.current.memoizedState.isDehydrated){t.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}t.blockedOn=null}function Fo(t){if(t.blockedOn!==null)return!1;for(var e=t.targetContainers;0<e.length;){var n=nu(t.domEventName,t.eventSystemFlags,e[0],t.nativeEvent);if(n===null){n=t.nativeEvent;var r=new n.constructor(n.type,n);Yc=r,n.target.dispatchEvent(r),Yc=null}else return e=Qi(n),e!==null&&_d(e),t.blockedOn=n,!1;e.shift()}return!0}function xf(t,e,n){Fo(t)&&n.delete(e)}function tw(){tu=!1,Cn!==null&&Fo(Cn)&&(Cn=null),Nn!==null&&Fo(Nn)&&(Nn=null),Sn!==null&&Fo(Sn)&&(Sn=null),vi.forEach(xf),yi.forEach(xf)}function Ms(t,e){t.blockedOn===e&&(t.blockedOn=null,tu||(tu=!0,Ze.unstable_scheduleCallback(Ze.unstable_NormalPriority,tw)))}function _i(t){function e(s){return Ms(s,t)}if(0<vo.length){Ms(vo[0],t);for(var n=1;n<vo.length;n++){var r=vo[n];r.blockedOn===t&&(r.blockedOn=null)}}for(Cn!==null&&Ms(Cn,t),Nn!==null&&Ms(Nn,t),Sn!==null&&Ms(Sn,t),vi.forEach(e),yi.forEach(e),n=0;n<hn.length;n++)r=hn[n],r.blockedOn===t&&(r.blockedOn=null);for(;0<hn.length&&(n=hn[0],n.blockedOn===null);)Dg(n),n.blockedOn===null&&hn.shift()}var Kr=rn.ReactCurrentBatchConfig,il=!0;function nw(t,e,n,r){var s=V,i=Kr.transition;Kr.transition=null;try{V=1,xd(t,e,n,r)}finally{V=s,Kr.transition=i}}function rw(t,e,n,r){var s=V,i=Kr.transition;Kr.transition=null;try{V=4,xd(t,e,n,r)}finally{V=s,Kr.transition=i}}function xd(t,e,n,r){if(il){var s=nu(t,e,n,r);if(s===null)cc(t,e,r,ol,n),_f(t,r);else if(ew(s,t,e,n,r))r.stopPropagation();else if(_f(t,r),e&4&&-1<Zx.indexOf(t)){for(;s!==null;){var i=Qi(s);if(i!==null&&Ag(i),i=nu(t,e,n,r),i===null&&cc(t,e,r,ol,n),i===s)break;s=i}s!==null&&r.stopPropagation()}else cc(t,e,r,null,n)}}var ol=null;function nu(t,e,n,r){if(ol=null,t=gd(r),t=nr(t),t!==null)if(e=Er(t),e===null)t=null;else if(n=e.tag,n===13){if(t=Ng(e),t!==null)return t;t=null}else if(n===3){if(e.stateNode.current.memoizedState.isDehydrated)return e.tag===3?e.stateNode.containerInfo:null;t=null}else e!==t&&(t=null);return ol=t,null}function Mg(t){switch(t){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(Vx()){case vd:return 1;case Ig:return 4;case rl:case Hx:return 16;case Tg:return 536870912;default:return 16}default:return 16}}var _n=null,wd=null,Uo=null;function Fg(){if(Uo)return Uo;var t,e=wd,n=e.length,r,s="value"in _n?_n.value:_n.textContent,i=s.length;for(t=0;t<n&&e[t]===s[t];t++);var o=n-t;for(r=1;r<=o&&e[n-r]===s[i-r];r++);return Uo=s.slice(t,1<r?1-r:void 0)}function zo(t){var e=t.keyCode;return"charCode"in t?(t=t.charCode,t===0&&e===13&&(t=13)):t=e,t===10&&(t=13),32<=t||t===13?t:0}function yo(){return!0}function wf(){return!1}function tt(t){function e(n,r,s,i,o){this._reactName=n,this._targetInst=s,this.type=r,this.nativeEvent=i,this.target=o,this.currentTarget=null;for(var a in t)t.hasOwnProperty(a)&&(n=t[a],this[a]=n?n(i):i[a]);return this.isDefaultPrevented=(i.defaultPrevented!=null?i.defaultPrevented:i.returnValue===!1)?yo:wf,this.isPropagationStopped=wf,this}return re(e.prototype,{preventDefault:function(){this.defaultPrevented=!0;var n=this.nativeEvent;n&&(n.preventDefault?n.preventDefault():typeof n.returnValue!="unknown"&&(n.returnValue=!1),this.isDefaultPrevented=yo)},stopPropagation:function(){var n=this.nativeEvent;n&&(n.stopPropagation?n.stopPropagation():typeof n.cancelBubble!="unknown"&&(n.cancelBubble=!0),this.isPropagationStopped=yo)},persist:function(){},isPersistent:yo}),e}var xs={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(t){return t.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Ed=tt(xs),qi=re({},xs,{view:0,detail:0}),sw=tt(qi),ec,tc,Fs,ra=re({},qi,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Cd,button:0,buttons:0,relatedTarget:function(t){return t.relatedTarget===void 0?t.fromElement===t.srcElement?t.toElement:t.fromElement:t.relatedTarget},movementX:function(t){return"movementX"in t?t.movementX:(t!==Fs&&(Fs&&t.type==="mousemove"?(ec=t.screenX-Fs.screenX,tc=t.screenY-Fs.screenY):tc=ec=0,Fs=t),ec)},movementY:function(t){return"movementY"in t?t.movementY:tc}}),Ef=tt(ra),iw=re({},ra,{dataTransfer:0}),ow=tt(iw),lw=re({},qi,{relatedTarget:0}),nc=tt(lw),aw=re({},xs,{animationName:0,elapsedTime:0,pseudoElement:0}),cw=tt(aw),uw=re({},xs,{clipboardData:function(t){return"clipboardData"in t?t.clipboardData:window.clipboardData}}),dw=tt(uw),hw=re({},xs,{data:0}),Cf=tt(hw),fw={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},pw={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},mw={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function gw(t){var e=this.nativeEvent;return e.getModifierState?e.getModifierState(t):(t=mw[t])?!!e[t]:!1}function Cd(){return gw}var vw=re({},qi,{key:function(t){if(t.key){var e=fw[t.key]||t.key;if(e!=="Unidentified")return e}return t.type==="keypress"?(t=zo(t),t===13?"Enter":String.fromCharCode(t)):t.type==="keydown"||t.type==="keyup"?pw[t.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Cd,charCode:function(t){return t.type==="keypress"?zo(t):0},keyCode:function(t){return t.type==="keydown"||t.type==="keyup"?t.keyCode:0},which:function(t){return t.type==="keypress"?zo(t):t.type==="keydown"||t.type==="keyup"?t.keyCode:0}}),yw=tt(vw),_w=re({},ra,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),Nf=tt(_w),xw=re({},qi,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Cd}),ww=tt(xw),Ew=re({},xs,{propertyName:0,elapsedTime:0,pseudoElement:0}),Cw=tt(Ew),Nw=re({},ra,{deltaX:function(t){return"deltaX"in t?t.deltaX:"wheelDeltaX"in t?-t.wheelDeltaX:0},deltaY:function(t){return"deltaY"in t?t.deltaY:"wheelDeltaY"in t?-t.wheelDeltaY:"wheelDelta"in t?-t.wheelDelta:0},deltaZ:0,deltaMode:0}),Sw=tt(Nw),kw=[9,13,27,32],Nd=Kt&&"CompositionEvent"in window,ti=null;Kt&&"documentMode"in document&&(ti=document.documentMode);var bw=Kt&&"TextEvent"in window&&!ti,Ug=Kt&&(!Nd||ti&&8<ti&&11>=ti),Sf=" ",kf=!1;function zg(t,e){switch(t){case"keyup":return kw.indexOf(e.keyCode)!==-1;case"keydown":return e.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function $g(t){return t=t.detail,typeof t=="object"&&"data"in t?t.data:null}var Ar=!1;function Iw(t,e){switch(t){case"compositionend":return $g(e);case"keypress":return e.which!==32?null:(kf=!0,Sf);case"textInput":return t=e.data,t===Sf&&kf?null:t;default:return null}}function Tw(t,e){if(Ar)return t==="compositionend"||!Nd&&zg(t,e)?(t=Fg(),Uo=wd=_n=null,Ar=!1,t):null;switch(t){case"paste":return null;case"keypress":if(!(e.ctrlKey||e.altKey||e.metaKey)||e.ctrlKey&&e.altKey){if(e.char&&1<e.char.length)return e.char;if(e.which)return String.fromCharCode(e.which)}return null;case"compositionend":return Ug&&e.locale!=="ko"?null:e.data;default:return null}}var Rw={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function bf(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e==="input"?!!Rw[t.type]:e==="textarea"}function Bg(t,e,n,r){_g(r),e=ll(e,"onChange"),0<e.length&&(n=new Ed("onChange","change",null,n,r),t.push({event:n,listeners:e}))}var ni=null,xi=null;function Pw(t){Zg(t,0)}function sa(t){var e=Lr(t);if(hg(e))return t}function Aw(t,e){if(t==="change")return e}var Wg=!1;if(Kt){var rc;if(Kt){var sc="oninput"in document;if(!sc){var If=document.createElement("div");If.setAttribute("oninput","return;"),sc=typeof If.oninput=="function"}rc=sc}else rc=!1;Wg=rc&&(!document.documentMode||9<document.documentMode)}function Tf(){ni&&(ni.detachEvent("onpropertychange",Vg),xi=ni=null)}function Vg(t){if(t.propertyName==="value"&&sa(xi)){var e=[];Bg(e,xi,t,gd(t)),Cg(Pw,e)}}function jw(t,e,n){t==="focusin"?(Tf(),ni=e,xi=n,ni.attachEvent("onpropertychange",Vg)):t==="focusout"&&Tf()}function Ow(t){if(t==="selectionchange"||t==="keyup"||t==="keydown")return sa(xi)}function Lw(t,e){if(t==="click")return sa(e)}function Dw(t,e){if(t==="input"||t==="change")return sa(e)}function Mw(t,e){return t===e&&(t!==0||1/t===1/e)||t!==t&&e!==e}var _t=typeof Object.is=="function"?Object.is:Mw;function wi(t,e){if(_t(t,e))return!0;if(typeof t!="object"||t===null||typeof e!="object"||e===null)return!1;var n=Object.keys(t),r=Object.keys(e);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var s=n[r];if(!Fc.call(e,s)||!_t(t[s],e[s]))return!1}return!0}function Rf(t){for(;t&&t.firstChild;)t=t.firstChild;return t}function Pf(t,e){var n=Rf(t);t=0;for(var r;n;){if(n.nodeType===3){if(r=t+n.textContent.length,t<=e&&r>=e)return{node:n,offset:e-t};t=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Rf(n)}}function Hg(t,e){return t&&e?t===e?!0:t&&t.nodeType===3?!1:e&&e.nodeType===3?Hg(t,e.parentNode):"contains"in t?t.contains(e):t.compareDocumentPosition?!!(t.compareDocumentPosition(e)&16):!1:!1}function Gg(){for(var t=window,e=el();e instanceof t.HTMLIFrameElement;){try{var n=typeof e.contentWindow.location.href=="string"}catch{n=!1}if(n)t=e.contentWindow;else break;e=el(t.document)}return e}function Sd(t){var e=t&&t.nodeName&&t.nodeName.toLowerCase();return e&&(e==="input"&&(t.type==="text"||t.type==="search"||t.type==="tel"||t.type==="url"||t.type==="password")||e==="textarea"||t.contentEditable==="true")}function Fw(t){var e=Gg(),n=t.focusedElem,r=t.selectionRange;if(e!==n&&n&&n.ownerDocument&&Hg(n.ownerDocument.documentElement,n)){if(r!==null&&Sd(n)){if(e=r.start,t=r.end,t===void 0&&(t=e),"selectionStart"in n)n.selectionStart=e,n.selectionEnd=Math.min(t,n.value.length);else if(t=(e=n.ownerDocument||document)&&e.defaultView||window,t.getSelection){t=t.getSelection();var s=n.textContent.length,i=Math.min(r.start,s);r=r.end===void 0?i:Math.min(r.end,s),!t.extend&&i>r&&(s=r,r=i,i=s),s=Pf(n,i);var o=Pf(n,r);s&&o&&(t.rangeCount!==1||t.anchorNode!==s.node||t.anchorOffset!==s.offset||t.focusNode!==o.node||t.focusOffset!==o.offset)&&(e=e.createRange(),e.setStart(s.node,s.offset),t.removeAllRanges(),i>r?(t.addRange(e),t.extend(o.node,o.offset)):(e.setEnd(o.node,o.offset),t.addRange(e)))}}for(e=[],t=n;t=t.parentNode;)t.nodeType===1&&e.push({element:t,left:t.scrollLeft,top:t.scrollTop});for(typeof n.focus=="function"&&n.focus(),n=0;n<e.length;n++)t=e[n],t.element.scrollLeft=t.left,t.element.scrollTop=t.top}}var Uw=Kt&&"documentMode"in document&&11>=document.documentMode,jr=null,ru=null,ri=null,su=!1;function Af(t,e,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;su||jr==null||jr!==el(r)||(r=jr,"selectionStart"in r&&Sd(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ri&&wi(ri,r)||(ri=r,r=ll(ru,"onSelect"),0<r.length&&(e=new Ed("onSelect","select",null,e,n),t.push({event:e,listeners:r}),e.target=jr)))}function _o(t,e){var n={};return n[t.toLowerCase()]=e.toLowerCase(),n["Webkit"+t]="webkit"+e,n["Moz"+t]="moz"+e,n}var Or={animationend:_o("Animation","AnimationEnd"),animationiteration:_o("Animation","AnimationIteration"),animationstart:_o("Animation","AnimationStart"),transitionend:_o("Transition","TransitionEnd")},ic={},Kg={};Kt&&(Kg=document.createElement("div").style,"AnimationEvent"in window||(delete Or.animationend.animation,delete Or.animationiteration.animation,delete Or.animationstart.animation),"TransitionEvent"in window||delete Or.transitionend.transition);function ia(t){if(ic[t])return ic[t];if(!Or[t])return t;var e=Or[t],n;for(n in e)if(e.hasOwnProperty(n)&&n in Kg)return ic[t]=e[n];return t}var qg=ia("animationend"),Qg=ia("animationiteration"),Yg=ia("animationstart"),Xg=ia("transitionend"),Jg=new Map,jf="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function $n(t,e){Jg.set(t,e),wr(e,[t])}for(var oc=0;oc<jf.length;oc++){var lc=jf[oc],zw=lc.toLowerCase(),$w=lc[0].toUpperCase()+lc.slice(1);$n(zw,"on"+$w)}$n(qg,"onAnimationEnd");$n(Qg,"onAnimationIteration");$n(Yg,"onAnimationStart");$n("dblclick","onDoubleClick");$n("focusin","onFocus");$n("focusout","onBlur");$n(Xg,"onTransitionEnd");rs("onMouseEnter",["mouseout","mouseover"]);rs("onMouseLeave",["mouseout","mouseover"]);rs("onPointerEnter",["pointerout","pointerover"]);rs("onPointerLeave",["pointerout","pointerover"]);wr("onChange","change click focusin focusout input keydown keyup selectionchange".split(" "));wr("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));wr("onBeforeInput",["compositionend","keypress","textInput","paste"]);wr("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" "));wr("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" "));wr("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var Qs="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),Bw=new Set("cancel close invalid load scroll toggle".split(" ").concat(Qs));function Of(t,e,n){var r=t.type||"unknown-event";t.currentTarget=n,zx(r,e,void 0,t),t.currentTarget=null}function Zg(t,e){e=(e&4)!==0;for(var n=0;n<t.length;n++){var r=t[n],s=r.event;r=r.listeners;e:{var i=void 0;if(e)for(var o=r.length-1;0<=o;o--){var a=r[o],l=a.instance,c=a.currentTarget;if(a=a.listener,l!==i&&s.isPropagationStopped())break e;Of(s,a,c),i=l}else for(o=0;o<r.length;o++){if(a=r[o],l=a.instance,c=a.currentTarget,a=a.listener,l!==i&&s.isPropagationStopped())break e;Of(s,a,c),i=l}}}if(nl)throw t=Zc,nl=!1,Zc=null,t}function Y(t,e){var n=e[cu];n===void 0&&(n=e[cu]=new Set);var r=t+"__bubble";n.has(r)||(e0(e,t,2,!1),n.add(r))}function ac(t,e,n){var r=0;e&&(r|=4),e0(n,t,r,e)}var xo="_reactListening"+Math.random().toString(36).slice(2);function Ei(t){if(!t[xo]){t[xo]=!0,lg.forEach(function(n){n!=="selectionchange"&&(Bw.has(n)||ac(n,!1,t),ac(n,!0,t))});var e=t.nodeType===9?t:t.ownerDocument;e===null||e[xo]||(e[xo]=!0,ac("selectionchange",!1,e))}}function e0(t,e,n,r){switch(Mg(e)){case 1:var s=nw;break;case 4:s=rw;break;default:s=xd}n=s.bind(null,e,n,t),s=void 0,!Jc||e!=="touchstart"&&e!=="touchmove"&&e!=="wheel"||(s=!0),r?s!==void 0?t.addEventListener(e,n,{capture:!0,passive:s}):t.addEventListener(e,n,!0):s!==void 0?t.addEventListener(e,n,{passive:s}):t.addEventListener(e,n,!1)}function cc(t,e,n,r,s){var i=r;if(!(e&1)&&!(e&2)&&r!==null)e:for(;;){if(r===null)return;var o=r.tag;if(o===3||o===4){var a=r.stateNode.containerInfo;if(a===s||a.nodeType===8&&a.parentNode===s)break;if(o===4)for(o=r.return;o!==null;){var l=o.tag;if((l===3||l===4)&&(l=o.stateNode.containerInfo,l===s||l.nodeType===8&&l.parentNode===s))return;o=o.return}for(;a!==null;){if(o=nr(a),o===null)return;if(l=o.tag,l===5||l===6){r=i=o;continue e}a=a.parentNode}}r=r.return}Cg(function(){var c=i,h=gd(n),d=[];e:{var f=Jg.get(t);if(f!==void 0){var m=Ed,g=t;switch(t){case"keypress":if(zo(n)===0)break e;case"keydown":case"keyup":m=yw;break;case"focusin":g="focus",m=nc;break;case"focusout":g="blur",m=nc;break;case"beforeblur":case"afterblur":m=nc;break;case"click":if(n.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":m=Ef;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":m=ow;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":m=ww;break;case qg:case Qg:case Yg:m=cw;break;case Xg:m=Cw;break;case"scroll":m=sw;break;case"wheel":m=Sw;break;case"copy":case"cut":case"paste":m=dw;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":m=Nf}var _=(e&4)!==0,x=!_&&t==="scroll",y=_?f!==null?f+"Capture":null:f;_=[];for(var v=c,p;v!==null;){p=v;var E=p.stateNode;if(p.tag===5&&E!==null&&(p=E,y!==null&&(E=gi(v,y),E!=null&&_.push(Ci(v,E,p)))),x)break;v=v.return}0<_.length&&(f=new m(f,g,null,n,h),d.push({event:f,listeners:_}))}}if(!(e&7)){e:{if(f=t==="mouseover"||t==="pointerover",m=t==="mouseout"||t==="pointerout",f&&n!==Yc&&(g=n.relatedTarget||n.fromElement)&&(nr(g)||g[qt]))break e;if((m||f)&&(f=h.window===h?h:(f=h.ownerDocument)?f.defaultView||f.parentWindow:window,m?(g=n.relatedTarget||n.toElement,m=c,g=g?nr(g):null,g!==null&&(x=Er(g),g!==x||g.tag!==5&&g.tag!==6)&&(g=null)):(m=null,g=c),m!==g)){if(_=Ef,E="onMouseLeave",y="onMouseEnter",v="mouse",(t==="pointerout"||t==="pointerover")&&(_=Nf,E="onPointerLeave",y="onPointerEnter",v="pointer"),x=m==null?f:Lr(m),p=g==null?f:Lr(g),f=new _(E,v+"leave",m,n,h),f.target=x,f.relatedTarget=p,E=null,nr(h)===c&&(_=new _(y,v+"enter",g,n,h),_.target=p,_.relatedTarget=x,E=_),x=E,m&&g)t:{for(_=m,y=g,v=0,p=_;p;p=br(p))v++;for(p=0,E=y;E;E=br(E))p++;for(;0<v-p;)_=br(_),v--;for(;0<p-v;)y=br(y),p--;for(;v--;){if(_===y||y!==null&&_===y.alternate)break t;_=br(_),y=br(y)}_=null}else _=null;m!==null&&Lf(d,f,m,_,!1),g!==null&&x!==null&&Lf(d,x,g,_,!0)}}e:{if(f=c?Lr(c):window,m=f.nodeName&&f.nodeName.toLowerCase(),m==="select"||m==="input"&&f.type==="file")var C=Aw;else if(bf(f))if(Wg)C=Dw;else{C=Ow;var k=jw}else(m=f.nodeName)&&m.toLowerCase()==="input"&&(f.type==="checkbox"||f.type==="radio")&&(C=Lw);if(C&&(C=C(t,c))){Bg(d,C,n,h);break e}k&&k(t,f,c),t==="focusout"&&(k=f._wrapperState)&&k.controlled&&f.type==="number"&&Hc(f,"number",f.value)}switch(k=c?Lr(c):window,t){case"focusin":(bf(k)||k.contentEditable==="true")&&(jr=k,ru=c,ri=null);break;case"focusout":ri=ru=jr=null;break;case"mousedown":su=!0;break;case"contextmenu":case"mouseup":case"dragend":su=!1,Af(d,n,h);break;case"selectionchange":if(Uw)break;case"keydown":case"keyup":Af(d,n,h)}var N;if(Nd)e:{switch(t){case"compositionstart":var b="onCompositionStart";break e;case"compositionend":b="onCompositionEnd";break e;case"compositionupdate":b="onCompositionUpdate";break e}b=void 0}else Ar?zg(t,n)&&(b="onCompositionEnd"):t==="keydown"&&n.keyCode===229&&(b="onCompositionStart");b&&(Ug&&n.locale!=="ko"&&(Ar||b!=="onCompositionStart"?b==="onCompositionEnd"&&Ar&&(N=Fg()):(_n=h,wd="value"in _n?_n.value:_n.textContent,Ar=!0)),k=ll(c,b),0<k.length&&(b=new Cf(b,t,null,n,h),d.push({event:b,listeners:k}),N?b.data=N:(N=$g(n),N!==null&&(b.data=N)))),(N=bw?Iw(t,n):Tw(t,n))&&(c=ll(c,"onBeforeInput"),0<c.length&&(h=new Cf("onBeforeInput","beforeinput",null,n,h),d.push({event:h,listeners:c}),h.data=N))}Zg(d,e)})}function Ci(t,e,n){return{instance:t,listener:e,currentTarget:n}}function ll(t,e){for(var n=e+"Capture",r=[];t!==null;){var s=t,i=s.stateNode;s.tag===5&&i!==null&&(s=i,i=gi(t,n),i!=null&&r.unshift(Ci(t,i,s)),i=gi(t,e),i!=null&&r.push(Ci(t,i,s))),t=t.return}return r}function br(t){if(t===null)return null;do t=t.return;while(t&&t.tag!==5);return t||null}function Lf(t,e,n,r,s){for(var i=e._reactName,o=[];n!==null&&n!==r;){var a=n,l=a.alternate,c=a.stateNode;if(l!==null&&l===r)break;a.tag===5&&c!==null&&(a=c,s?(l=gi(n,i),l!=null&&o.unshift(Ci(n,l,a))):s||(l=gi(n,i),l!=null&&o.push(Ci(n,l,a)))),n=n.return}o.length!==0&&t.push({event:e,listeners:o})}var Ww=/\r\n?/g,Vw=/\u0000|\uFFFD/g;function Df(t){return(typeof t=="string"?t:""+t).replace(Ww,`
`).replace(Vw,"")}function wo(t,e,n){if(e=Df(e),Df(t)!==e&&n)throw Error(S(425))}function al(){}var iu=null,ou=null;function lu(t,e){return t==="textarea"||t==="noscript"||typeof e.children=="string"||typeof e.children=="number"||typeof e.dangerouslySetInnerHTML=="object"&&e.dangerouslySetInnerHTML!==null&&e.dangerouslySetInnerHTML.__html!=null}var au=typeof setTimeout=="function"?setTimeout:void 0,Hw=typeof clearTimeout=="function"?clearTimeout:void 0,Mf=typeof Promise=="function"?Promise:void 0,Gw=typeof queueMicrotask=="function"?queueMicrotask:typeof Mf<"u"?function(t){return Mf.resolve(null).then(t).catch(Kw)}:au;function Kw(t){setTimeout(function(){throw t})}function uc(t,e){var n=e,r=0;do{var s=n.nextSibling;if(t.removeChild(n),s&&s.nodeType===8)if(n=s.data,n==="/$"){if(r===0){t.removeChild(s),_i(e);return}r--}else n!=="$"&&n!=="$?"&&n!=="$!"||r++;n=s}while(n);_i(e)}function kn(t){for(;t!=null;t=t.nextSibling){var e=t.nodeType;if(e===1||e===3)break;if(e===8){if(e=t.data,e==="$"||e==="$!"||e==="$?")break;if(e==="/$")return null}}return t}function Ff(t){t=t.previousSibling;for(var e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="$"||n==="$!"||n==="$?"){if(e===0)return t;e--}else n==="/$"&&e++}t=t.previousSibling}return null}var ws=Math.random().toString(36).slice(2),St="__reactFiber$"+ws,Ni="__reactProps$"+ws,qt="__reactContainer$"+ws,cu="__reactEvents$"+ws,qw="__reactListeners$"+ws,Qw="__reactHandles$"+ws;function nr(t){var e=t[St];if(e)return e;for(var n=t.parentNode;n;){if(e=n[qt]||n[St]){if(n=e.alternate,e.child!==null||n!==null&&n.child!==null)for(t=Ff(t);t!==null;){if(n=t[St])return n;t=Ff(t)}return e}t=n,n=t.parentNode}return null}function Qi(t){return t=t[St]||t[qt],!t||t.tag!==5&&t.tag!==6&&t.tag!==13&&t.tag!==3?null:t}function Lr(t){if(t.tag===5||t.tag===6)return t.stateNode;throw Error(S(33))}function oa(t){return t[Ni]||null}var uu=[],Dr=-1;function Bn(t){return{current:t}}function J(t){0>Dr||(t.current=uu[Dr],uu[Dr]=null,Dr--)}function Q(t,e){Dr++,uu[Dr]=t.current,t.current=e}var Mn={},Te=Bn(Mn),Ve=Bn(!1),ar=Mn;function ss(t,e){var n=t.type.contextTypes;if(!n)return Mn;var r=t.stateNode;if(r&&r.__reactInternalMemoizedUnmaskedChildContext===e)return r.__reactInternalMemoizedMaskedChildContext;var s={},i;for(i in n)s[i]=e[i];return r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=e,t.__reactInternalMemoizedMaskedChildContext=s),s}function He(t){return t=t.childContextTypes,t!=null}function cl(){J(Ve),J(Te)}function Uf(t,e,n){if(Te.current!==Mn)throw Error(S(168));Q(Te,e),Q(Ve,n)}function t0(t,e,n){var r=t.stateNode;if(e=e.childContextTypes,typeof r.getChildContext!="function")return n;r=r.getChildContext();for(var s in r)if(!(s in e))throw Error(S(108,jx(t)||"Unknown",s));return re({},n,r)}function ul(t){return t=(t=t.stateNode)&&t.__reactInternalMemoizedMergedChildContext||Mn,ar=Te.current,Q(Te,t),Q(Ve,Ve.current),!0}function zf(t,e,n){var r=t.stateNode;if(!r)throw Error(S(169));n?(t=t0(t,e,ar),r.__reactInternalMemoizedMergedChildContext=t,J(Ve),J(Te),Q(Te,t)):J(Ve),Q(Ve,n)}var Mt=null,la=!1,dc=!1;function n0(t){Mt===null?Mt=[t]:Mt.push(t)}function Yw(t){la=!0,n0(t)}function Wn(){if(!dc&&Mt!==null){dc=!0;var t=0,e=V;try{var n=Mt;for(V=1;t<n.length;t++){var r=n[t];do r=r(!0);while(r!==null)}Mt=null,la=!1}catch(s){throw Mt!==null&&(Mt=Mt.slice(t+1)),bg(vd,Wn),s}finally{V=e,dc=!1}}return null}var Mr=[],Fr=0,dl=null,hl=0,nt=[],rt=0,cr=null,Ft=1,Ut="";function Jn(t,e){Mr[Fr++]=hl,Mr[Fr++]=dl,dl=t,hl=e}function r0(t,e,n){nt[rt++]=Ft,nt[rt++]=Ut,nt[rt++]=cr,cr=t;var r=Ft;t=Ut;var s=32-gt(r)-1;r&=~(1<<s),n+=1;var i=32-gt(e)+s;if(30<i){var o=s-s%5;i=(r&(1<<o)-1).toString(32),r>>=o,s-=o,Ft=1<<32-gt(e)+s|n<<s|r,Ut=i+t}else Ft=1<<i|n<<s|r,Ut=t}function kd(t){t.return!==null&&(Jn(t,1),r0(t,1,0))}function bd(t){for(;t===dl;)dl=Mr[--Fr],Mr[Fr]=null,hl=Mr[--Fr],Mr[Fr]=null;for(;t===cr;)cr=nt[--rt],nt[rt]=null,Ut=nt[--rt],nt[rt]=null,Ft=nt[--rt],nt[rt]=null}var Je=null,Xe=null,Z=!1,ht=null;function s0(t,e){var n=st(5,null,null,0);n.elementType="DELETED",n.stateNode=e,n.return=t,e=t.deletions,e===null?(t.deletions=[n],t.flags|=16):e.push(n)}function $f(t,e){switch(t.tag){case 5:var n=t.type;return e=e.nodeType!==1||n.toLowerCase()!==e.nodeName.toLowerCase()?null:e,e!==null?(t.stateNode=e,Je=t,Xe=kn(e.firstChild),!0):!1;case 6:return e=t.pendingProps===""||e.nodeType!==3?null:e,e!==null?(t.stateNode=e,Je=t,Xe=null,!0):!1;case 13:return e=e.nodeType!==8?null:e,e!==null?(n=cr!==null?{id:Ft,overflow:Ut}:null,t.memoizedState={dehydrated:e,treeContext:n,retryLane:1073741824},n=st(18,null,null,0),n.stateNode=e,n.return=t,t.child=n,Je=t,Xe=null,!0):!1;default:return!1}}function du(t){return(t.mode&1)!==0&&(t.flags&128)===0}function hu(t){if(Z){var e=Xe;if(e){var n=e;if(!$f(t,e)){if(du(t))throw Error(S(418));e=kn(n.nextSibling);var r=Je;e&&$f(t,e)?s0(r,n):(t.flags=t.flags&-4097|2,Z=!1,Je=t)}}else{if(du(t))throw Error(S(418));t.flags=t.flags&-4097|2,Z=!1,Je=t}}}function Bf(t){for(t=t.return;t!==null&&t.tag!==5&&t.tag!==3&&t.tag!==13;)t=t.return;Je=t}function Eo(t){if(t!==Je)return!1;if(!Z)return Bf(t),Z=!0,!1;var e;if((e=t.tag!==3)&&!(e=t.tag!==5)&&(e=t.type,e=e!=="head"&&e!=="body"&&!lu(t.type,t.memoizedProps)),e&&(e=Xe)){if(du(t))throw i0(),Error(S(418));for(;e;)s0(t,e),e=kn(e.nextSibling)}if(Bf(t),t.tag===13){if(t=t.memoizedState,t=t!==null?t.dehydrated:null,!t)throw Error(S(317));e:{for(t=t.nextSibling,e=0;t;){if(t.nodeType===8){var n=t.data;if(n==="/$"){if(e===0){Xe=kn(t.nextSibling);break e}e--}else n!=="$"&&n!=="$!"&&n!=="$?"||e++}t=t.nextSibling}Xe=null}}else Xe=Je?kn(t.stateNode.nextSibling):null;return!0}function i0(){for(var t=Xe;t;)t=kn(t.nextSibling)}function is(){Xe=Je=null,Z=!1}function Id(t){ht===null?ht=[t]:ht.push(t)}var Xw=rn.ReactCurrentBatchConfig;function Us(t,e,n){if(t=n.ref,t!==null&&typeof t!="function"&&typeof t!="object"){if(n._owner){if(n=n._owner,n){if(n.tag!==1)throw Error(S(309));var r=n.stateNode}if(!r)throw Error(S(147,t));var s=r,i=""+t;return e!==null&&e.ref!==null&&typeof e.ref=="function"&&e.ref._stringRef===i?e.ref:(e=function(o){var a=s.refs;o===null?delete a[i]:a[i]=o},e._stringRef=i,e)}if(typeof t!="string")throw Error(S(284));if(!n._owner)throw Error(S(290,t))}return t}function Co(t,e){throw t=Object.prototype.toString.call(e),Error(S(31,t==="[object Object]"?"object with keys {"+Object.keys(e).join(", ")+"}":t))}function Wf(t){var e=t._init;return e(t._payload)}function o0(t){function e(y,v){if(t){var p=y.deletions;p===null?(y.deletions=[v],y.flags|=16):p.push(v)}}function n(y,v){if(!t)return null;for(;v!==null;)e(y,v),v=v.sibling;return null}function r(y,v){for(y=new Map;v!==null;)v.key!==null?y.set(v.key,v):y.set(v.index,v),v=v.sibling;return y}function s(y,v){return y=Rn(y,v),y.index=0,y.sibling=null,y}function i(y,v,p){return y.index=p,t?(p=y.alternate,p!==null?(p=p.index,p<v?(y.flags|=2,v):p):(y.flags|=2,v)):(y.flags|=1048576,v)}function o(y){return t&&y.alternate===null&&(y.flags|=2),y}function a(y,v,p,E){return v===null||v.tag!==6?(v=yc(p,y.mode,E),v.return=y,v):(v=s(v,p),v.return=y,v)}function l(y,v,p,E){var C=p.type;return C===Pr?h(y,v,p.props.children,E,p.key):v!==null&&(v.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===un&&Wf(C)===v.type)?(E=s(v,p.props),E.ref=Us(y,v,p),E.return=y,E):(E=Ko(p.type,p.key,p.props,null,y.mode,E),E.ref=Us(y,v,p),E.return=y,E)}function c(y,v,p,E){return v===null||v.tag!==4||v.stateNode.containerInfo!==p.containerInfo||v.stateNode.implementation!==p.implementation?(v=_c(p,y.mode,E),v.return=y,v):(v=s(v,p.children||[]),v.return=y,v)}function h(y,v,p,E,C){return v===null||v.tag!==7?(v=lr(p,y.mode,E,C),v.return=y,v):(v=s(v,p),v.return=y,v)}function d(y,v,p){if(typeof v=="string"&&v!==""||typeof v=="number")return v=yc(""+v,y.mode,p),v.return=y,v;if(typeof v=="object"&&v!==null){switch(v.$$typeof){case ho:return p=Ko(v.type,v.key,v.props,null,y.mode,p),p.ref=Us(y,null,v),p.return=y,p;case Rr:return v=_c(v,y.mode,p),v.return=y,v;case un:var E=v._init;return d(y,E(v._payload),p)}if(Ks(v)||Os(v))return v=lr(v,y.mode,p,null),v.return=y,v;Co(y,v)}return null}function f(y,v,p,E){var C=v!==null?v.key:null;if(typeof p=="string"&&p!==""||typeof p=="number")return C!==null?null:a(y,v,""+p,E);if(typeof p=="object"&&p!==null){switch(p.$$typeof){case ho:return p.key===C?l(y,v,p,E):null;case Rr:return p.key===C?c(y,v,p,E):null;case un:return C=p._init,f(y,v,C(p._payload),E)}if(Ks(p)||Os(p))return C!==null?null:h(y,v,p,E,null);Co(y,p)}return null}function m(y,v,p,E,C){if(typeof E=="string"&&E!==""||typeof E=="number")return y=y.get(p)||null,a(v,y,""+E,C);if(typeof E=="object"&&E!==null){switch(E.$$typeof){case ho:return y=y.get(E.key===null?p:E.key)||null,l(v,y,E,C);case Rr:return y=y.get(E.key===null?p:E.key)||null,c(v,y,E,C);case un:var k=E._init;return m(y,v,p,k(E._payload),C)}if(Ks(E)||Os(E))return y=y.get(p)||null,h(v,y,E,C,null);Co(v,E)}return null}function g(y,v,p,E){for(var C=null,k=null,N=v,b=v=0,D=null;N!==null&&b<p.length;b++){N.index>b?(D=N,N=null):D=N.sibling;var j=f(y,N,p[b],E);if(j===null){N===null&&(N=D);break}t&&N&&j.alternate===null&&e(y,N),v=i(j,v,b),k===null?C=j:k.sibling=j,k=j,N=D}if(b===p.length)return n(y,N),Z&&Jn(y,b),C;if(N===null){for(;b<p.length;b++)N=d(y,p[b],E),N!==null&&(v=i(N,v,b),k===null?C=N:k.sibling=N,k=N);return Z&&Jn(y,b),C}for(N=r(y,N);b<p.length;b++)D=m(N,y,b,p[b],E),D!==null&&(t&&D.alternate!==null&&N.delete(D.key===null?b:D.key),v=i(D,v,b),k===null?C=D:k.sibling=D,k=D);return t&&N.forEach(function(qe){return e(y,qe)}),Z&&Jn(y,b),C}function _(y,v,p,E){var C=Os(p);if(typeof C!="function")throw Error(S(150));if(p=C.call(p),p==null)throw Error(S(151));for(var k=C=null,N=v,b=v=0,D=null,j=p.next();N!==null&&!j.done;b++,j=p.next()){N.index>b?(D=N,N=null):D=N.sibling;var qe=f(y,N,j.value,E);if(qe===null){N===null&&(N=D);break}t&&N&&qe.alternate===null&&e(y,N),v=i(qe,v,b),k===null?C=qe:k.sibling=qe,k=qe,N=D}if(j.done)return n(y,N),Z&&Jn(y,b),C;if(N===null){for(;!j.done;b++,j=p.next())j=d(y,j.value,E),j!==null&&(v=i(j,v,b),k===null?C=j:k.sibling=j,k=j);return Z&&Jn(y,b),C}for(N=r(y,N);!j.done;b++,j=p.next())j=m(N,y,b,j.value,E),j!==null&&(t&&j.alternate!==null&&N.delete(j.key===null?b:j.key),v=i(j,v,b),k===null?C=j:k.sibling=j,k=j);return t&&N.forEach(function(As){return e(y,As)}),Z&&Jn(y,b),C}function x(y,v,p,E){if(typeof p=="object"&&p!==null&&p.type===Pr&&p.key===null&&(p=p.props.children),typeof p=="object"&&p!==null){switch(p.$$typeof){case ho:e:{for(var C=p.key,k=v;k!==null;){if(k.key===C){if(C=p.type,C===Pr){if(k.tag===7){n(y,k.sibling),v=s(k,p.props.children),v.return=y,y=v;break e}}else if(k.elementType===C||typeof C=="object"&&C!==null&&C.$$typeof===un&&Wf(C)===k.type){n(y,k.sibling),v=s(k,p.props),v.ref=Us(y,k,p),v.return=y,y=v;break e}n(y,k);break}else e(y,k);k=k.sibling}p.type===Pr?(v=lr(p.props.children,y.mode,E,p.key),v.return=y,y=v):(E=Ko(p.type,p.key,p.props,null,y.mode,E),E.ref=Us(y,v,p),E.return=y,y=E)}return o(y);case Rr:e:{for(k=p.key;v!==null;){if(v.key===k)if(v.tag===4&&v.stateNode.containerInfo===p.containerInfo&&v.stateNode.implementation===p.implementation){n(y,v.sibling),v=s(v,p.children||[]),v.return=y,y=v;break e}else{n(y,v);break}else e(y,v);v=v.sibling}v=_c(p,y.mode,E),v.return=y,y=v}return o(y);case un:return k=p._init,x(y,v,k(p._payload),E)}if(Ks(p))return g(y,v,p,E);if(Os(p))return _(y,v,p,E);Co(y,p)}return typeof p=="string"&&p!==""||typeof p=="number"?(p=""+p,v!==null&&v.tag===6?(n(y,v.sibling),v=s(v,p),v.return=y,y=v):(n(y,v),v=yc(p,y.mode,E),v.return=y,y=v),o(y)):n(y,v)}return x}var os=o0(!0),l0=o0(!1),fl=Bn(null),pl=null,Ur=null,Td=null;function Rd(){Td=Ur=pl=null}function Pd(t){var e=fl.current;J(fl),t._currentValue=e}function fu(t,e,n){for(;t!==null;){var r=t.alternate;if((t.childLanes&e)!==e?(t.childLanes|=e,r!==null&&(r.childLanes|=e)):r!==null&&(r.childLanes&e)!==e&&(r.childLanes|=e),t===n)break;t=t.return}}function qr(t,e){pl=t,Td=Ur=null,t=t.dependencies,t!==null&&t.firstContext!==null&&(t.lanes&e&&(Ue=!0),t.firstContext=null)}function lt(t){var e=t._currentValue;if(Td!==t)if(t={context:t,memoizedValue:e,next:null},Ur===null){if(pl===null)throw Error(S(308));Ur=t,pl.dependencies={lanes:0,firstContext:t}}else Ur=Ur.next=t;return e}var rr=null;function Ad(t){rr===null?rr=[t]:rr.push(t)}function a0(t,e,n,r){var s=e.interleaved;return s===null?(n.next=n,Ad(e)):(n.next=s.next,s.next=n),e.interleaved=n,Qt(t,r)}function Qt(t,e){t.lanes|=e;var n=t.alternate;for(n!==null&&(n.lanes|=e),n=t,t=t.return;t!==null;)t.childLanes|=e,n=t.alternate,n!==null&&(n.childLanes|=e),n=t,t=t.return;return n.tag===3?n.stateNode:null}var dn=!1;function jd(t){t.updateQueue={baseState:t.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function c0(t,e){t=t.updateQueue,e.updateQueue===t&&(e.updateQueue={baseState:t.baseState,firstBaseUpdate:t.firstBaseUpdate,lastBaseUpdate:t.lastBaseUpdate,shared:t.shared,effects:t.effects})}function Ht(t,e){return{eventTime:t,lane:e,tag:0,payload:null,callback:null,next:null}}function bn(t,e,n){var r=t.updateQueue;if(r===null)return null;if(r=r.shared,B&2){var s=r.pending;return s===null?e.next=e:(e.next=s.next,s.next=e),r.pending=e,Qt(t,n)}return s=r.interleaved,s===null?(e.next=e,Ad(r)):(e.next=s.next,s.next=e),r.interleaved=e,Qt(t,n)}function $o(t,e,n){if(e=e.updateQueue,e!==null&&(e=e.shared,(n&4194240)!==0)){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,yd(t,n)}}function Vf(t,e){var n=t.updateQueue,r=t.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var s=null,i=null;if(n=n.firstBaseUpdate,n!==null){do{var o={eventTime:n.eventTime,lane:n.lane,tag:n.tag,payload:n.payload,callback:n.callback,next:null};i===null?s=i=o:i=i.next=o,n=n.next}while(n!==null);i===null?s=i=e:i=i.next=e}else s=i=e;n={baseState:r.baseState,firstBaseUpdate:s,lastBaseUpdate:i,shared:r.shared,effects:r.effects},t.updateQueue=n;return}t=n.lastBaseUpdate,t===null?n.firstBaseUpdate=e:t.next=e,n.lastBaseUpdate=e}function ml(t,e,n,r){var s=t.updateQueue;dn=!1;var i=s.firstBaseUpdate,o=s.lastBaseUpdate,a=s.shared.pending;if(a!==null){s.shared.pending=null;var l=a,c=l.next;l.next=null,o===null?i=c:o.next=c,o=l;var h=t.alternate;h!==null&&(h=h.updateQueue,a=h.lastBaseUpdate,a!==o&&(a===null?h.firstBaseUpdate=c:a.next=c,h.lastBaseUpdate=l))}if(i!==null){var d=s.baseState;o=0,h=c=l=null,a=i;do{var f=a.lane,m=a.eventTime;if((r&f)===f){h!==null&&(h=h.next={eventTime:m,lane:0,tag:a.tag,payload:a.payload,callback:a.callback,next:null});e:{var g=t,_=a;switch(f=e,m=n,_.tag){case 1:if(g=_.payload,typeof g=="function"){d=g.call(m,d,f);break e}d=g;break e;case 3:g.flags=g.flags&-65537|128;case 0:if(g=_.payload,f=typeof g=="function"?g.call(m,d,f):g,f==null)break e;d=re({},d,f);break e;case 2:dn=!0}}a.callback!==null&&a.lane!==0&&(t.flags|=64,f=s.effects,f===null?s.effects=[a]:f.push(a))}else m={eventTime:m,lane:f,tag:a.tag,payload:a.payload,callback:a.callback,next:null},h===null?(c=h=m,l=d):h=h.next=m,o|=f;if(a=a.next,a===null){if(a=s.shared.pending,a===null)break;f=a,a=f.next,f.next=null,s.lastBaseUpdate=f,s.shared.pending=null}}while(!0);if(h===null&&(l=d),s.baseState=l,s.firstBaseUpdate=c,s.lastBaseUpdate=h,e=s.shared.interleaved,e!==null){s=e;do o|=s.lane,s=s.next;while(s!==e)}else i===null&&(s.shared.lanes=0);dr|=o,t.lanes=o,t.memoizedState=d}}function Hf(t,e,n){if(t=e.effects,e.effects=null,t!==null)for(e=0;e<t.length;e++){var r=t[e],s=r.callback;if(s!==null){if(r.callback=null,r=n,typeof s!="function")throw Error(S(191,s));s.call(r)}}}var Yi={},It=Bn(Yi),Si=Bn(Yi),ki=Bn(Yi);function sr(t){if(t===Yi)throw Error(S(174));return t}function Od(t,e){switch(Q(ki,e),Q(Si,t),Q(It,Yi),t=e.nodeType,t){case 9:case 11:e=(e=e.documentElement)?e.namespaceURI:Kc(null,"");break;default:t=t===8?e.parentNode:e,e=t.namespaceURI||null,t=t.tagName,e=Kc(e,t)}J(It),Q(It,e)}function ls(){J(It),J(Si),J(ki)}function u0(t){sr(ki.current);var e=sr(It.current),n=Kc(e,t.type);e!==n&&(Q(Si,t),Q(It,n))}function Ld(t){Si.current===t&&(J(It),J(Si))}var ee=Bn(0);function gl(t){for(var e=t;e!==null;){if(e.tag===13){var n=e.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||n.data==="$?"||n.data==="$!"))return e}else if(e.tag===19&&e.memoizedProps.revealOrder!==void 0){if(e.flags&128)return e}else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return null;e=e.return}e.sibling.return=e.return,e=e.sibling}return null}var hc=[];function Dd(){for(var t=0;t<hc.length;t++)hc[t]._workInProgressVersionPrimary=null;hc.length=0}var Bo=rn.ReactCurrentDispatcher,fc=rn.ReactCurrentBatchConfig,ur=0,te=null,ue=null,me=null,vl=!1,si=!1,bi=0,Jw=0;function ke(){throw Error(S(321))}function Md(t,e){if(e===null)return!1;for(var n=0;n<e.length&&n<t.length;n++)if(!_t(t[n],e[n]))return!1;return!0}function Fd(t,e,n,r,s,i){if(ur=i,te=e,e.memoizedState=null,e.updateQueue=null,e.lanes=0,Bo.current=t===null||t.memoizedState===null?n1:r1,t=n(r,s),si){i=0;do{if(si=!1,bi=0,25<=i)throw Error(S(301));i+=1,me=ue=null,e.updateQueue=null,Bo.current=s1,t=n(r,s)}while(si)}if(Bo.current=yl,e=ue!==null&&ue.next!==null,ur=0,me=ue=te=null,vl=!1,e)throw Error(S(300));return t}function Ud(){var t=bi!==0;return bi=0,t}function Nt(){var t={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return me===null?te.memoizedState=me=t:me=me.next=t,me}function at(){if(ue===null){var t=te.alternate;t=t!==null?t.memoizedState:null}else t=ue.next;var e=me===null?te.memoizedState:me.next;if(e!==null)me=e,ue=t;else{if(t===null)throw Error(S(310));ue=t,t={memoizedState:ue.memoizedState,baseState:ue.baseState,baseQueue:ue.baseQueue,queue:ue.queue,next:null},me===null?te.memoizedState=me=t:me=me.next=t}return me}function Ii(t,e){return typeof e=="function"?e(t):e}function pc(t){var e=at(),n=e.queue;if(n===null)throw Error(S(311));n.lastRenderedReducer=t;var r=ue,s=r.baseQueue,i=n.pending;if(i!==null){if(s!==null){var o=s.next;s.next=i.next,i.next=o}r.baseQueue=s=i,n.pending=null}if(s!==null){i=s.next,r=r.baseState;var a=o=null,l=null,c=i;do{var h=c.lane;if((ur&h)===h)l!==null&&(l=l.next={lane:0,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null}),r=c.hasEagerState?c.eagerState:t(r,c.action);else{var d={lane:h,action:c.action,hasEagerState:c.hasEagerState,eagerState:c.eagerState,next:null};l===null?(a=l=d,o=r):l=l.next=d,te.lanes|=h,dr|=h}c=c.next}while(c!==null&&c!==i);l===null?o=r:l.next=a,_t(r,e.memoizedState)||(Ue=!0),e.memoizedState=r,e.baseState=o,e.baseQueue=l,n.lastRenderedState=r}if(t=n.interleaved,t!==null){s=t;do i=s.lane,te.lanes|=i,dr|=i,s=s.next;while(s!==t)}else s===null&&(n.lanes=0);return[e.memoizedState,n.dispatch]}function mc(t){var e=at(),n=e.queue;if(n===null)throw Error(S(311));n.lastRenderedReducer=t;var r=n.dispatch,s=n.pending,i=e.memoizedState;if(s!==null){n.pending=null;var o=s=s.next;do i=t(i,o.action),o=o.next;while(o!==s);_t(i,e.memoizedState)||(Ue=!0),e.memoizedState=i,e.baseQueue===null&&(e.baseState=i),n.lastRenderedState=i}return[i,r]}function d0(){}function h0(t,e){var n=te,r=at(),s=e(),i=!_t(r.memoizedState,s);if(i&&(r.memoizedState=s,Ue=!0),r=r.queue,zd(m0.bind(null,n,r,t),[t]),r.getSnapshot!==e||i||me!==null&&me.memoizedState.tag&1){if(n.flags|=2048,Ti(9,p0.bind(null,n,r,s,e),void 0,null),_e===null)throw Error(S(349));ur&30||f0(n,e,s)}return s}function f0(t,e,n){t.flags|=16384,t={getSnapshot:e,value:n},e=te.updateQueue,e===null?(e={lastEffect:null,stores:null},te.updateQueue=e,e.stores=[t]):(n=e.stores,n===null?e.stores=[t]:n.push(t))}function p0(t,e,n,r){e.value=n,e.getSnapshot=r,g0(e)&&v0(t)}function m0(t,e,n){return n(function(){g0(e)&&v0(t)})}function g0(t){var e=t.getSnapshot;t=t.value;try{var n=e();return!_t(t,n)}catch{return!0}}function v0(t){var e=Qt(t,1);e!==null&&vt(e,t,1,-1)}function Gf(t){var e=Nt();return typeof t=="function"&&(t=t()),e.memoizedState=e.baseState=t,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:Ii,lastRenderedState:t},e.queue=t,t=t.dispatch=t1.bind(null,te,t),[e.memoizedState,t]}function Ti(t,e,n,r){return t={tag:t,create:e,destroy:n,deps:r,next:null},e=te.updateQueue,e===null?(e={lastEffect:null,stores:null},te.updateQueue=e,e.lastEffect=t.next=t):(n=e.lastEffect,n===null?e.lastEffect=t.next=t:(r=n.next,n.next=t,t.next=r,e.lastEffect=t)),t}function y0(){return at().memoizedState}function Wo(t,e,n,r){var s=Nt();te.flags|=t,s.memoizedState=Ti(1|e,n,void 0,r===void 0?null:r)}function aa(t,e,n,r){var s=at();r=r===void 0?null:r;var i=void 0;if(ue!==null){var o=ue.memoizedState;if(i=o.destroy,r!==null&&Md(r,o.deps)){s.memoizedState=Ti(e,n,i,r);return}}te.flags|=t,s.memoizedState=Ti(1|e,n,i,r)}function Kf(t,e){return Wo(8390656,8,t,e)}function zd(t,e){return aa(2048,8,t,e)}function _0(t,e){return aa(4,2,t,e)}function x0(t,e){return aa(4,4,t,e)}function w0(t,e){if(typeof e=="function")return t=t(),e(t),function(){e(null)};if(e!=null)return t=t(),e.current=t,function(){e.current=null}}function E0(t,e,n){return n=n!=null?n.concat([t]):null,aa(4,4,w0.bind(null,e,t),n)}function $d(){}function C0(t,e){var n=at();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&Md(e,r[1])?r[0]:(n.memoizedState=[t,e],t)}function N0(t,e){var n=at();e=e===void 0?null:e;var r=n.memoizedState;return r!==null&&e!==null&&Md(e,r[1])?r[0]:(t=t(),n.memoizedState=[t,e],t)}function S0(t,e,n){return ur&21?(_t(n,e)||(n=Rg(),te.lanes|=n,dr|=n,t.baseState=!0),e):(t.baseState&&(t.baseState=!1,Ue=!0),t.memoizedState=n)}function Zw(t,e){var n=V;V=n!==0&&4>n?n:4,t(!0);var r=fc.transition;fc.transition={};try{t(!1),e()}finally{V=n,fc.transition=r}}function k0(){return at().memoizedState}function e1(t,e,n){var r=Tn(t);if(n={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null},b0(t))I0(e,n);else if(n=a0(t,e,n,r),n!==null){var s=je();vt(n,t,r,s),T0(n,e,r)}}function t1(t,e,n){var r=Tn(t),s={lane:r,action:n,hasEagerState:!1,eagerState:null,next:null};if(b0(t))I0(e,s);else{var i=t.alternate;if(t.lanes===0&&(i===null||i.lanes===0)&&(i=e.lastRenderedReducer,i!==null))try{var o=e.lastRenderedState,a=i(o,n);if(s.hasEagerState=!0,s.eagerState=a,_t(a,o)){var l=e.interleaved;l===null?(s.next=s,Ad(e)):(s.next=l.next,l.next=s),e.interleaved=s;return}}catch{}finally{}n=a0(t,e,s,r),n!==null&&(s=je(),vt(n,t,r,s),T0(n,e,r))}}function b0(t){var e=t.alternate;return t===te||e!==null&&e===te}function I0(t,e){si=vl=!0;var n=t.pending;n===null?e.next=e:(e.next=n.next,n.next=e),t.pending=e}function T0(t,e,n){if(n&4194240){var r=e.lanes;r&=t.pendingLanes,n|=r,e.lanes=n,yd(t,n)}}var yl={readContext:lt,useCallback:ke,useContext:ke,useEffect:ke,useImperativeHandle:ke,useInsertionEffect:ke,useLayoutEffect:ke,useMemo:ke,useReducer:ke,useRef:ke,useState:ke,useDebugValue:ke,useDeferredValue:ke,useTransition:ke,useMutableSource:ke,useSyncExternalStore:ke,useId:ke,unstable_isNewReconciler:!1},n1={readContext:lt,useCallback:function(t,e){return Nt().memoizedState=[t,e===void 0?null:e],t},useContext:lt,useEffect:Kf,useImperativeHandle:function(t,e,n){return n=n!=null?n.concat([t]):null,Wo(4194308,4,w0.bind(null,e,t),n)},useLayoutEffect:function(t,e){return Wo(4194308,4,t,e)},useInsertionEffect:function(t,e){return Wo(4,2,t,e)},useMemo:function(t,e){var n=Nt();return e=e===void 0?null:e,t=t(),n.memoizedState=[t,e],t},useReducer:function(t,e,n){var r=Nt();return e=n!==void 0?n(e):e,r.memoizedState=r.baseState=e,t={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:t,lastRenderedState:e},r.queue=t,t=t.dispatch=e1.bind(null,te,t),[r.memoizedState,t]},useRef:function(t){var e=Nt();return t={current:t},e.memoizedState=t},useState:Gf,useDebugValue:$d,useDeferredValue:function(t){return Nt().memoizedState=t},useTransition:function(){var t=Gf(!1),e=t[0];return t=Zw.bind(null,t[1]),Nt().memoizedState=t,[e,t]},useMutableSource:function(){},useSyncExternalStore:function(t,e,n){var r=te,s=Nt();if(Z){if(n===void 0)throw Error(S(407));n=n()}else{if(n=e(),_e===null)throw Error(S(349));ur&30||f0(r,e,n)}s.memoizedState=n;var i={value:n,getSnapshot:e};return s.queue=i,Kf(m0.bind(null,r,i,t),[t]),r.flags|=2048,Ti(9,p0.bind(null,r,i,n,e),void 0,null),n},useId:function(){var t=Nt(),e=_e.identifierPrefix;if(Z){var n=Ut,r=Ft;n=(r&~(1<<32-gt(r)-1)).toString(32)+n,e=":"+e+"R"+n,n=bi++,0<n&&(e+="H"+n.toString(32)),e+=":"}else n=Jw++,e=":"+e+"r"+n.toString(32)+":";return t.memoizedState=e},unstable_isNewReconciler:!1},r1={readContext:lt,useCallback:C0,useContext:lt,useEffect:zd,useImperativeHandle:E0,useInsertionEffect:_0,useLayoutEffect:x0,useMemo:N0,useReducer:pc,useRef:y0,useState:function(){return pc(Ii)},useDebugValue:$d,useDeferredValue:function(t){var e=at();return S0(e,ue.memoizedState,t)},useTransition:function(){var t=pc(Ii)[0],e=at().memoizedState;return[t,e]},useMutableSource:d0,useSyncExternalStore:h0,useId:k0,unstable_isNewReconciler:!1},s1={readContext:lt,useCallback:C0,useContext:lt,useEffect:zd,useImperativeHandle:E0,useInsertionEffect:_0,useLayoutEffect:x0,useMemo:N0,useReducer:mc,useRef:y0,useState:function(){return mc(Ii)},useDebugValue:$d,useDeferredValue:function(t){var e=at();return ue===null?e.memoizedState=t:S0(e,ue.memoizedState,t)},useTransition:function(){var t=mc(Ii)[0],e=at().memoizedState;return[t,e]},useMutableSource:d0,useSyncExternalStore:h0,useId:k0,unstable_isNewReconciler:!1};function ut(t,e){if(t&&t.defaultProps){e=re({},e),t=t.defaultProps;for(var n in t)e[n]===void 0&&(e[n]=t[n]);return e}return e}function pu(t,e,n,r){e=t.memoizedState,n=n(r,e),n=n==null?e:re({},e,n),t.memoizedState=n,t.lanes===0&&(t.updateQueue.baseState=n)}var ca={isMounted:function(t){return(t=t._reactInternals)?Er(t)===t:!1},enqueueSetState:function(t,e,n){t=t._reactInternals;var r=je(),s=Tn(t),i=Ht(r,s);i.payload=e,n!=null&&(i.callback=n),e=bn(t,i,s),e!==null&&(vt(e,t,s,r),$o(e,t,s))},enqueueReplaceState:function(t,e,n){t=t._reactInternals;var r=je(),s=Tn(t),i=Ht(r,s);i.tag=1,i.payload=e,n!=null&&(i.callback=n),e=bn(t,i,s),e!==null&&(vt(e,t,s,r),$o(e,t,s))},enqueueForceUpdate:function(t,e){t=t._reactInternals;var n=je(),r=Tn(t),s=Ht(n,r);s.tag=2,e!=null&&(s.callback=e),e=bn(t,s,r),e!==null&&(vt(e,t,r,n),$o(e,t,r))}};function qf(t,e,n,r,s,i,o){return t=t.stateNode,typeof t.shouldComponentUpdate=="function"?t.shouldComponentUpdate(r,i,o):e.prototype&&e.prototype.isPureReactComponent?!wi(n,r)||!wi(s,i):!0}function R0(t,e,n){var r=!1,s=Mn,i=e.contextType;return typeof i=="object"&&i!==null?i=lt(i):(s=He(e)?ar:Te.current,r=e.contextTypes,i=(r=r!=null)?ss(t,s):Mn),e=new e(n,i),t.memoizedState=e.state!==null&&e.state!==void 0?e.state:null,e.updater=ca,t.stateNode=e,e._reactInternals=t,r&&(t=t.stateNode,t.__reactInternalMemoizedUnmaskedChildContext=s,t.__reactInternalMemoizedMaskedChildContext=i),e}function Qf(t,e,n,r){t=e.state,typeof e.componentWillReceiveProps=="function"&&e.componentWillReceiveProps(n,r),typeof e.UNSAFE_componentWillReceiveProps=="function"&&e.UNSAFE_componentWillReceiveProps(n,r),e.state!==t&&ca.enqueueReplaceState(e,e.state,null)}function mu(t,e,n,r){var s=t.stateNode;s.props=n,s.state=t.memoizedState,s.refs={},jd(t);var i=e.contextType;typeof i=="object"&&i!==null?s.context=lt(i):(i=He(e)?ar:Te.current,s.context=ss(t,i)),s.state=t.memoizedState,i=e.getDerivedStateFromProps,typeof i=="function"&&(pu(t,e,i,n),s.state=t.memoizedState),typeof e.getDerivedStateFromProps=="function"||typeof s.getSnapshotBeforeUpdate=="function"||typeof s.UNSAFE_componentWillMount!="function"&&typeof s.componentWillMount!="function"||(e=s.state,typeof s.componentWillMount=="function"&&s.componentWillMount(),typeof s.UNSAFE_componentWillMount=="function"&&s.UNSAFE_componentWillMount(),e!==s.state&&ca.enqueueReplaceState(s,s.state,null),ml(t,n,s,r),s.state=t.memoizedState),typeof s.componentDidMount=="function"&&(t.flags|=4194308)}function as(t,e){try{var n="",r=e;do n+=Ax(r),r=r.return;while(r);var s=n}catch(i){s=`
Error generating stack: `+i.message+`
`+i.stack}return{value:t,source:e,stack:s,digest:null}}function gc(t,e,n){return{value:t,source:null,stack:n??null,digest:e??null}}function gu(t,e){try{console.error(e.value)}catch(n){setTimeout(function(){throw n})}}var i1=typeof WeakMap=="function"?WeakMap:Map;function P0(t,e,n){n=Ht(-1,n),n.tag=3,n.payload={element:null};var r=e.value;return n.callback=function(){xl||(xl=!0,ku=r),gu(t,e)},n}function A0(t,e,n){n=Ht(-1,n),n.tag=3;var r=t.type.getDerivedStateFromError;if(typeof r=="function"){var s=e.value;n.payload=function(){return r(s)},n.callback=function(){gu(t,e)}}var i=t.stateNode;return i!==null&&typeof i.componentDidCatch=="function"&&(n.callback=function(){gu(t,e),typeof r!="function"&&(In===null?In=new Set([this]):In.add(this));var o=e.stack;this.componentDidCatch(e.value,{componentStack:o!==null?o:""})}),n}function Yf(t,e,n){var r=t.pingCache;if(r===null){r=t.pingCache=new i1;var s=new Set;r.set(e,s)}else s=r.get(e),s===void 0&&(s=new Set,r.set(e,s));s.has(n)||(s.add(n),t=_1.bind(null,t,e,n),e.then(t,t))}function Xf(t){do{var e;if((e=t.tag===13)&&(e=t.memoizedState,e=e!==null?e.dehydrated!==null:!0),e)return t;t=t.return}while(t!==null);return null}function Jf(t,e,n,r,s){return t.mode&1?(t.flags|=65536,t.lanes=s,t):(t===e?t.flags|=65536:(t.flags|=128,n.flags|=131072,n.flags&=-52805,n.tag===1&&(n.alternate===null?n.tag=17:(e=Ht(-1,1),e.tag=2,bn(n,e,1))),n.lanes|=1),t)}var o1=rn.ReactCurrentOwner,Ue=!1;function Pe(t,e,n,r){e.child=t===null?l0(e,null,n,r):os(e,t.child,n,r)}function Zf(t,e,n,r,s){n=n.render;var i=e.ref;return qr(e,s),r=Fd(t,e,n,r,i,s),n=Ud(),t!==null&&!Ue?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,Yt(t,e,s)):(Z&&n&&kd(e),e.flags|=1,Pe(t,e,r,s),e.child)}function ep(t,e,n,r,s){if(t===null){var i=n.type;return typeof i=="function"&&!Qd(i)&&i.defaultProps===void 0&&n.compare===null&&n.defaultProps===void 0?(e.tag=15,e.type=i,j0(t,e,i,r,s)):(t=Ko(n.type,null,r,e,e.mode,s),t.ref=e.ref,t.return=e,e.child=t)}if(i=t.child,!(t.lanes&s)){var o=i.memoizedProps;if(n=n.compare,n=n!==null?n:wi,n(o,r)&&t.ref===e.ref)return Yt(t,e,s)}return e.flags|=1,t=Rn(i,r),t.ref=e.ref,t.return=e,e.child=t}function j0(t,e,n,r,s){if(t!==null){var i=t.memoizedProps;if(wi(i,r)&&t.ref===e.ref)if(Ue=!1,e.pendingProps=r=i,(t.lanes&s)!==0)t.flags&131072&&(Ue=!0);else return e.lanes=t.lanes,Yt(t,e,s)}return vu(t,e,n,r,s)}function O0(t,e,n){var r=e.pendingProps,s=r.children,i=t!==null?t.memoizedState:null;if(r.mode==="hidden")if(!(e.mode&1))e.memoizedState={baseLanes:0,cachePool:null,transitions:null},Q($r,Ye),Ye|=n;else{if(!(n&1073741824))return t=i!==null?i.baseLanes|n:n,e.lanes=e.childLanes=1073741824,e.memoizedState={baseLanes:t,cachePool:null,transitions:null},e.updateQueue=null,Q($r,Ye),Ye|=t,null;e.memoizedState={baseLanes:0,cachePool:null,transitions:null},r=i!==null?i.baseLanes:n,Q($r,Ye),Ye|=r}else i!==null?(r=i.baseLanes|n,e.memoizedState=null):r=n,Q($r,Ye),Ye|=r;return Pe(t,e,s,n),e.child}function L0(t,e){var n=e.ref;(t===null&&n!==null||t!==null&&t.ref!==n)&&(e.flags|=512,e.flags|=2097152)}function vu(t,e,n,r,s){var i=He(n)?ar:Te.current;return i=ss(e,i),qr(e,s),n=Fd(t,e,n,r,i,s),r=Ud(),t!==null&&!Ue?(e.updateQueue=t.updateQueue,e.flags&=-2053,t.lanes&=~s,Yt(t,e,s)):(Z&&r&&kd(e),e.flags|=1,Pe(t,e,n,s),e.child)}function tp(t,e,n,r,s){if(He(n)){var i=!0;ul(e)}else i=!1;if(qr(e,s),e.stateNode===null)Vo(t,e),R0(e,n,r),mu(e,n,r,s),r=!0;else if(t===null){var o=e.stateNode,a=e.memoizedProps;o.props=a;var l=o.context,c=n.contextType;typeof c=="object"&&c!==null?c=lt(c):(c=He(n)?ar:Te.current,c=ss(e,c));var h=n.getDerivedStateFromProps,d=typeof h=="function"||typeof o.getSnapshotBeforeUpdate=="function";d||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==r||l!==c)&&Qf(e,o,r,c),dn=!1;var f=e.memoizedState;o.state=f,ml(e,r,o,s),l=e.memoizedState,a!==r||f!==l||Ve.current||dn?(typeof h=="function"&&(pu(e,n,h,r),l=e.memoizedState),(a=dn||qf(e,n,a,r,f,l,c))?(d||typeof o.UNSAFE_componentWillMount!="function"&&typeof o.componentWillMount!="function"||(typeof o.componentWillMount=="function"&&o.componentWillMount(),typeof o.UNSAFE_componentWillMount=="function"&&o.UNSAFE_componentWillMount()),typeof o.componentDidMount=="function"&&(e.flags|=4194308)):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),e.memoizedProps=r,e.memoizedState=l),o.props=r,o.state=l,o.context=c,r=a):(typeof o.componentDidMount=="function"&&(e.flags|=4194308),r=!1)}else{o=e.stateNode,c0(t,e),a=e.memoizedProps,c=e.type===e.elementType?a:ut(e.type,a),o.props=c,d=e.pendingProps,f=o.context,l=n.contextType,typeof l=="object"&&l!==null?l=lt(l):(l=He(n)?ar:Te.current,l=ss(e,l));var m=n.getDerivedStateFromProps;(h=typeof m=="function"||typeof o.getSnapshotBeforeUpdate=="function")||typeof o.UNSAFE_componentWillReceiveProps!="function"&&typeof o.componentWillReceiveProps!="function"||(a!==d||f!==l)&&Qf(e,o,r,l),dn=!1,f=e.memoizedState,o.state=f,ml(e,r,o,s);var g=e.memoizedState;a!==d||f!==g||Ve.current||dn?(typeof m=="function"&&(pu(e,n,m,r),g=e.memoizedState),(c=dn||qf(e,n,c,r,f,g,l)||!1)?(h||typeof o.UNSAFE_componentWillUpdate!="function"&&typeof o.componentWillUpdate!="function"||(typeof o.componentWillUpdate=="function"&&o.componentWillUpdate(r,g,l),typeof o.UNSAFE_componentWillUpdate=="function"&&o.UNSAFE_componentWillUpdate(r,g,l)),typeof o.componentDidUpdate=="function"&&(e.flags|=4),typeof o.getSnapshotBeforeUpdate=="function"&&(e.flags|=1024)):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),e.memoizedProps=r,e.memoizedState=g),o.props=r,o.state=g,o.context=l,r=c):(typeof o.componentDidUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=4),typeof o.getSnapshotBeforeUpdate!="function"||a===t.memoizedProps&&f===t.memoizedState||(e.flags|=1024),r=!1)}return yu(t,e,n,r,i,s)}function yu(t,e,n,r,s,i){L0(t,e);var o=(e.flags&128)!==0;if(!r&&!o)return s&&zf(e,n,!1),Yt(t,e,i);r=e.stateNode,o1.current=e;var a=o&&typeof n.getDerivedStateFromError!="function"?null:r.render();return e.flags|=1,t!==null&&o?(e.child=os(e,t.child,null,i),e.child=os(e,null,a,i)):Pe(t,e,a,i),e.memoizedState=r.state,s&&zf(e,n,!0),e.child}function D0(t){var e=t.stateNode;e.pendingContext?Uf(t,e.pendingContext,e.pendingContext!==e.context):e.context&&Uf(t,e.context,!1),Od(t,e.containerInfo)}function np(t,e,n,r,s){return is(),Id(s),e.flags|=256,Pe(t,e,n,r),e.child}var _u={dehydrated:null,treeContext:null,retryLane:0};function xu(t){return{baseLanes:t,cachePool:null,transitions:null}}function M0(t,e,n){var r=e.pendingProps,s=ee.current,i=!1,o=(e.flags&128)!==0,a;if((a=o)||(a=t!==null&&t.memoizedState===null?!1:(s&2)!==0),a?(i=!0,e.flags&=-129):(t===null||t.memoizedState!==null)&&(s|=1),Q(ee,s&1),t===null)return hu(e),t=e.memoizedState,t!==null&&(t=t.dehydrated,t!==null)?(e.mode&1?t.data==="$!"?e.lanes=8:e.lanes=1073741824:e.lanes=1,null):(o=r.children,t=r.fallback,i?(r=e.mode,i=e.child,o={mode:"hidden",children:o},!(r&1)&&i!==null?(i.childLanes=0,i.pendingProps=o):i=ha(o,r,0,null),t=lr(t,r,n,null),i.return=e,t.return=e,i.sibling=t,e.child=i,e.child.memoizedState=xu(n),e.memoizedState=_u,t):Bd(e,o));if(s=t.memoizedState,s!==null&&(a=s.dehydrated,a!==null))return l1(t,e,o,r,a,s,n);if(i){i=r.fallback,o=e.mode,s=t.child,a=s.sibling;var l={mode:"hidden",children:r.children};return!(o&1)&&e.child!==s?(r=e.child,r.childLanes=0,r.pendingProps=l,e.deletions=null):(r=Rn(s,l),r.subtreeFlags=s.subtreeFlags&14680064),a!==null?i=Rn(a,i):(i=lr(i,o,n,null),i.flags|=2),i.return=e,r.return=e,r.sibling=i,e.child=r,r=i,i=e.child,o=t.child.memoizedState,o=o===null?xu(n):{baseLanes:o.baseLanes|n,cachePool:null,transitions:o.transitions},i.memoizedState=o,i.childLanes=t.childLanes&~n,e.memoizedState=_u,r}return i=t.child,t=i.sibling,r=Rn(i,{mode:"visible",children:r.children}),!(e.mode&1)&&(r.lanes=n),r.return=e,r.sibling=null,t!==null&&(n=e.deletions,n===null?(e.deletions=[t],e.flags|=16):n.push(t)),e.child=r,e.memoizedState=null,r}function Bd(t,e){return e=ha({mode:"visible",children:e},t.mode,0,null),e.return=t,t.child=e}function No(t,e,n,r){return r!==null&&Id(r),os(e,t.child,null,n),t=Bd(e,e.pendingProps.children),t.flags|=2,e.memoizedState=null,t}function l1(t,e,n,r,s,i,o){if(n)return e.flags&256?(e.flags&=-257,r=gc(Error(S(422))),No(t,e,o,r)):e.memoizedState!==null?(e.child=t.child,e.flags|=128,null):(i=r.fallback,s=e.mode,r=ha({mode:"visible",children:r.children},s,0,null),i=lr(i,s,o,null),i.flags|=2,r.return=e,i.return=e,r.sibling=i,e.child=r,e.mode&1&&os(e,t.child,null,o),e.child.memoizedState=xu(o),e.memoizedState=_u,i);if(!(e.mode&1))return No(t,e,o,null);if(s.data==="$!"){if(r=s.nextSibling&&s.nextSibling.dataset,r)var a=r.dgst;return r=a,i=Error(S(419)),r=gc(i,r,void 0),No(t,e,o,r)}if(a=(o&t.childLanes)!==0,Ue||a){if(r=_e,r!==null){switch(o&-o){case 4:s=2;break;case 16:s=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:s=32;break;case 536870912:s=268435456;break;default:s=0}s=s&(r.suspendedLanes|o)?0:s,s!==0&&s!==i.retryLane&&(i.retryLane=s,Qt(t,s),vt(r,t,s,-1))}return qd(),r=gc(Error(S(421))),No(t,e,o,r)}return s.data==="$?"?(e.flags|=128,e.child=t.child,e=x1.bind(null,t),s._reactRetry=e,null):(t=i.treeContext,Xe=kn(s.nextSibling),Je=e,Z=!0,ht=null,t!==null&&(nt[rt++]=Ft,nt[rt++]=Ut,nt[rt++]=cr,Ft=t.id,Ut=t.overflow,cr=e),e=Bd(e,r.children),e.flags|=4096,e)}function rp(t,e,n){t.lanes|=e;var r=t.alternate;r!==null&&(r.lanes|=e),fu(t.return,e,n)}function vc(t,e,n,r,s){var i=t.memoizedState;i===null?t.memoizedState={isBackwards:e,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:s}:(i.isBackwards=e,i.rendering=null,i.renderingStartTime=0,i.last=r,i.tail=n,i.tailMode=s)}function F0(t,e,n){var r=e.pendingProps,s=r.revealOrder,i=r.tail;if(Pe(t,e,r.children,n),r=ee.current,r&2)r=r&1|2,e.flags|=128;else{if(t!==null&&t.flags&128)e:for(t=e.child;t!==null;){if(t.tag===13)t.memoizedState!==null&&rp(t,n,e);else if(t.tag===19)rp(t,n,e);else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break e;for(;t.sibling===null;){if(t.return===null||t.return===e)break e;t=t.return}t.sibling.return=t.return,t=t.sibling}r&=1}if(Q(ee,r),!(e.mode&1))e.memoizedState=null;else switch(s){case"forwards":for(n=e.child,s=null;n!==null;)t=n.alternate,t!==null&&gl(t)===null&&(s=n),n=n.sibling;n=s,n===null?(s=e.child,e.child=null):(s=n.sibling,n.sibling=null),vc(e,!1,s,n,i);break;case"backwards":for(n=null,s=e.child,e.child=null;s!==null;){if(t=s.alternate,t!==null&&gl(t)===null){e.child=s;break}t=s.sibling,s.sibling=n,n=s,s=t}vc(e,!0,n,null,i);break;case"together":vc(e,!1,null,null,void 0);break;default:e.memoizedState=null}return e.child}function Vo(t,e){!(e.mode&1)&&t!==null&&(t.alternate=null,e.alternate=null,e.flags|=2)}function Yt(t,e,n){if(t!==null&&(e.dependencies=t.dependencies),dr|=e.lanes,!(n&e.childLanes))return null;if(t!==null&&e.child!==t.child)throw Error(S(153));if(e.child!==null){for(t=e.child,n=Rn(t,t.pendingProps),e.child=n,n.return=e;t.sibling!==null;)t=t.sibling,n=n.sibling=Rn(t,t.pendingProps),n.return=e;n.sibling=null}return e.child}function a1(t,e,n){switch(e.tag){case 3:D0(e),is();break;case 5:u0(e);break;case 1:He(e.type)&&ul(e);break;case 4:Od(e,e.stateNode.containerInfo);break;case 10:var r=e.type._context,s=e.memoizedProps.value;Q(fl,r._currentValue),r._currentValue=s;break;case 13:if(r=e.memoizedState,r!==null)return r.dehydrated!==null?(Q(ee,ee.current&1),e.flags|=128,null):n&e.child.childLanes?M0(t,e,n):(Q(ee,ee.current&1),t=Yt(t,e,n),t!==null?t.sibling:null);Q(ee,ee.current&1);break;case 19:if(r=(n&e.childLanes)!==0,t.flags&128){if(r)return F0(t,e,n);e.flags|=128}if(s=e.memoizedState,s!==null&&(s.rendering=null,s.tail=null,s.lastEffect=null),Q(ee,ee.current),r)break;return null;case 22:case 23:return e.lanes=0,O0(t,e,n)}return Yt(t,e,n)}var U0,wu,z0,$0;U0=function(t,e){for(var n=e.child;n!==null;){if(n.tag===5||n.tag===6)t.appendChild(n.stateNode);else if(n.tag!==4&&n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return;n=n.return}n.sibling.return=n.return,n=n.sibling}};wu=function(){};z0=function(t,e,n,r){var s=t.memoizedProps;if(s!==r){t=e.stateNode,sr(It.current);var i=null;switch(n){case"input":s=Wc(t,s),r=Wc(t,r),i=[];break;case"select":s=re({},s,{value:void 0}),r=re({},r,{value:void 0}),i=[];break;case"textarea":s=Gc(t,s),r=Gc(t,r),i=[];break;default:typeof s.onClick!="function"&&typeof r.onClick=="function"&&(t.onclick=al)}qc(n,r);var o;n=null;for(c in s)if(!r.hasOwnProperty(c)&&s.hasOwnProperty(c)&&s[c]!=null)if(c==="style"){var a=s[c];for(o in a)a.hasOwnProperty(o)&&(n||(n={}),n[o]="")}else c!=="dangerouslySetInnerHTML"&&c!=="children"&&c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&c!=="autoFocus"&&(pi.hasOwnProperty(c)?i||(i=[]):(i=i||[]).push(c,null));for(c in r){var l=r[c];if(a=s!=null?s[c]:void 0,r.hasOwnProperty(c)&&l!==a&&(l!=null||a!=null))if(c==="style")if(a){for(o in a)!a.hasOwnProperty(o)||l&&l.hasOwnProperty(o)||(n||(n={}),n[o]="");for(o in l)l.hasOwnProperty(o)&&a[o]!==l[o]&&(n||(n={}),n[o]=l[o])}else n||(i||(i=[]),i.push(c,n)),n=l;else c==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,a=a?a.__html:void 0,l!=null&&a!==l&&(i=i||[]).push(c,l)):c==="children"?typeof l!="string"&&typeof l!="number"||(i=i||[]).push(c,""+l):c!=="suppressContentEditableWarning"&&c!=="suppressHydrationWarning"&&(pi.hasOwnProperty(c)?(l!=null&&c==="onScroll"&&Y("scroll",t),i||a===l||(i=[])):(i=i||[]).push(c,l))}n&&(i=i||[]).push("style",n);var c=i;(e.updateQueue=c)&&(e.flags|=4)}};$0=function(t,e,n,r){n!==r&&(e.flags|=4)};function zs(t,e){if(!Z)switch(t.tailMode){case"hidden":e=t.tail;for(var n=null;e!==null;)e.alternate!==null&&(n=e),e=e.sibling;n===null?t.tail=null:n.sibling=null;break;case"collapsed":n=t.tail;for(var r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?e||t.tail===null?t.tail=null:t.tail.sibling=null:r.sibling=null}}function be(t){var e=t.alternate!==null&&t.alternate.child===t.child,n=0,r=0;if(e)for(var s=t.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags&14680064,r|=s.flags&14680064,s.return=t,s=s.sibling;else for(s=t.child;s!==null;)n|=s.lanes|s.childLanes,r|=s.subtreeFlags,r|=s.flags,s.return=t,s=s.sibling;return t.subtreeFlags|=r,t.childLanes=n,e}function c1(t,e,n){var r=e.pendingProps;switch(bd(e),e.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return be(e),null;case 1:return He(e.type)&&cl(),be(e),null;case 3:return r=e.stateNode,ls(),J(Ve),J(Te),Dd(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(t===null||t.child===null)&&(Eo(e)?e.flags|=4:t===null||t.memoizedState.isDehydrated&&!(e.flags&256)||(e.flags|=1024,ht!==null&&(Tu(ht),ht=null))),wu(t,e),be(e),null;case 5:Ld(e);var s=sr(ki.current);if(n=e.type,t!==null&&e.stateNode!=null)z0(t,e,n,r,s),t.ref!==e.ref&&(e.flags|=512,e.flags|=2097152);else{if(!r){if(e.stateNode===null)throw Error(S(166));return be(e),null}if(t=sr(It.current),Eo(e)){r=e.stateNode,n=e.type;var i=e.memoizedProps;switch(r[St]=e,r[Ni]=i,t=(e.mode&1)!==0,n){case"dialog":Y("cancel",r),Y("close",r);break;case"iframe":case"object":case"embed":Y("load",r);break;case"video":case"audio":for(s=0;s<Qs.length;s++)Y(Qs[s],r);break;case"source":Y("error",r);break;case"img":case"image":case"link":Y("error",r),Y("load",r);break;case"details":Y("toggle",r);break;case"input":hf(r,i),Y("invalid",r);break;case"select":r._wrapperState={wasMultiple:!!i.multiple},Y("invalid",r);break;case"textarea":pf(r,i),Y("invalid",r)}qc(n,i),s=null;for(var o in i)if(i.hasOwnProperty(o)){var a=i[o];o==="children"?typeof a=="string"?r.textContent!==a&&(i.suppressHydrationWarning!==!0&&wo(r.textContent,a,t),s=["children",a]):typeof a=="number"&&r.textContent!==""+a&&(i.suppressHydrationWarning!==!0&&wo(r.textContent,a,t),s=["children",""+a]):pi.hasOwnProperty(o)&&a!=null&&o==="onScroll"&&Y("scroll",r)}switch(n){case"input":fo(r),ff(r,i,!0);break;case"textarea":fo(r),mf(r);break;case"select":case"option":break;default:typeof i.onClick=="function"&&(r.onclick=al)}r=s,e.updateQueue=r,r!==null&&(e.flags|=4)}else{o=s.nodeType===9?s:s.ownerDocument,t==="http://www.w3.org/1999/xhtml"&&(t=mg(n)),t==="http://www.w3.org/1999/xhtml"?n==="script"?(t=o.createElement("div"),t.innerHTML="<script><\/script>",t=t.removeChild(t.firstChild)):typeof r.is=="string"?t=o.createElement(n,{is:r.is}):(t=o.createElement(n),n==="select"&&(o=t,r.multiple?o.multiple=!0:r.size&&(o.size=r.size))):t=o.createElementNS(t,n),t[St]=e,t[Ni]=r,U0(t,e,!1,!1),e.stateNode=t;e:{switch(o=Qc(n,r),n){case"dialog":Y("cancel",t),Y("close",t),s=r;break;case"iframe":case"object":case"embed":Y("load",t),s=r;break;case"video":case"audio":for(s=0;s<Qs.length;s++)Y(Qs[s],t);s=r;break;case"source":Y("error",t),s=r;break;case"img":case"image":case"link":Y("error",t),Y("load",t),s=r;break;case"details":Y("toggle",t),s=r;break;case"input":hf(t,r),s=Wc(t,r),Y("invalid",t);break;case"option":s=r;break;case"select":t._wrapperState={wasMultiple:!!r.multiple},s=re({},r,{value:void 0}),Y("invalid",t);break;case"textarea":pf(t,r),s=Gc(t,r),Y("invalid",t);break;default:s=r}qc(n,s),a=s;for(i in a)if(a.hasOwnProperty(i)){var l=a[i];i==="style"?yg(t,l):i==="dangerouslySetInnerHTML"?(l=l?l.__html:void 0,l!=null&&gg(t,l)):i==="children"?typeof l=="string"?(n!=="textarea"||l!=="")&&mi(t,l):typeof l=="number"&&mi(t,""+l):i!=="suppressContentEditableWarning"&&i!=="suppressHydrationWarning"&&i!=="autoFocus"&&(pi.hasOwnProperty(i)?l!=null&&i==="onScroll"&&Y("scroll",t):l!=null&&hd(t,i,l,o))}switch(n){case"input":fo(t),ff(t,r,!1);break;case"textarea":fo(t),mf(t);break;case"option":r.value!=null&&t.setAttribute("value",""+Dn(r.value));break;case"select":t.multiple=!!r.multiple,i=r.value,i!=null?Vr(t,!!r.multiple,i,!1):r.defaultValue!=null&&Vr(t,!!r.multiple,r.defaultValue,!0);break;default:typeof s.onClick=="function"&&(t.onclick=al)}switch(n){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}}r&&(e.flags|=4)}e.ref!==null&&(e.flags|=512,e.flags|=2097152)}return be(e),null;case 6:if(t&&e.stateNode!=null)$0(t,e,t.memoizedProps,r);else{if(typeof r!="string"&&e.stateNode===null)throw Error(S(166));if(n=sr(ki.current),sr(It.current),Eo(e)){if(r=e.stateNode,n=e.memoizedProps,r[St]=e,(i=r.nodeValue!==n)&&(t=Je,t!==null))switch(t.tag){case 3:wo(r.nodeValue,n,(t.mode&1)!==0);break;case 5:t.memoizedProps.suppressHydrationWarning!==!0&&wo(r.nodeValue,n,(t.mode&1)!==0)}i&&(e.flags|=4)}else r=(n.nodeType===9?n:n.ownerDocument).createTextNode(r),r[St]=e,e.stateNode=r}return be(e),null;case 13:if(J(ee),r=e.memoizedState,t===null||t.memoizedState!==null&&t.memoizedState.dehydrated!==null){if(Z&&Xe!==null&&e.mode&1&&!(e.flags&128))i0(),is(),e.flags|=98560,i=!1;else if(i=Eo(e),r!==null&&r.dehydrated!==null){if(t===null){if(!i)throw Error(S(318));if(i=e.memoizedState,i=i!==null?i.dehydrated:null,!i)throw Error(S(317));i[St]=e}else is(),!(e.flags&128)&&(e.memoizedState=null),e.flags|=4;be(e),i=!1}else ht!==null&&(Tu(ht),ht=null),i=!0;if(!i)return e.flags&65536?e:null}return e.flags&128?(e.lanes=n,e):(r=r!==null,r!==(t!==null&&t.memoizedState!==null)&&r&&(e.child.flags|=8192,e.mode&1&&(t===null||ee.current&1?he===0&&(he=3):qd())),e.updateQueue!==null&&(e.flags|=4),be(e),null);case 4:return ls(),wu(t,e),t===null&&Ei(e.stateNode.containerInfo),be(e),null;case 10:return Pd(e.type._context),be(e),null;case 17:return He(e.type)&&cl(),be(e),null;case 19:if(J(ee),i=e.memoizedState,i===null)return be(e),null;if(r=(e.flags&128)!==0,o=i.rendering,o===null)if(r)zs(i,!1);else{if(he!==0||t!==null&&t.flags&128)for(t=e.child;t!==null;){if(o=gl(t),o!==null){for(e.flags|=128,zs(i,!1),r=o.updateQueue,r!==null&&(e.updateQueue=r,e.flags|=4),e.subtreeFlags=0,r=n,n=e.child;n!==null;)i=n,t=r,i.flags&=14680066,o=i.alternate,o===null?(i.childLanes=0,i.lanes=t,i.child=null,i.subtreeFlags=0,i.memoizedProps=null,i.memoizedState=null,i.updateQueue=null,i.dependencies=null,i.stateNode=null):(i.childLanes=o.childLanes,i.lanes=o.lanes,i.child=o.child,i.subtreeFlags=0,i.deletions=null,i.memoizedProps=o.memoizedProps,i.memoizedState=o.memoizedState,i.updateQueue=o.updateQueue,i.type=o.type,t=o.dependencies,i.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),n=n.sibling;return Q(ee,ee.current&1|2),e.child}t=t.sibling}i.tail!==null&&ae()>cs&&(e.flags|=128,r=!0,zs(i,!1),e.lanes=4194304)}else{if(!r)if(t=gl(o),t!==null){if(e.flags|=128,r=!0,n=t.updateQueue,n!==null&&(e.updateQueue=n,e.flags|=4),zs(i,!0),i.tail===null&&i.tailMode==="hidden"&&!o.alternate&&!Z)return be(e),null}else 2*ae()-i.renderingStartTime>cs&&n!==1073741824&&(e.flags|=128,r=!0,zs(i,!1),e.lanes=4194304);i.isBackwards?(o.sibling=e.child,e.child=o):(n=i.last,n!==null?n.sibling=o:e.child=o,i.last=o)}return i.tail!==null?(e=i.tail,i.rendering=e,i.tail=e.sibling,i.renderingStartTime=ae(),e.sibling=null,n=ee.current,Q(ee,r?n&1|2:n&1),e):(be(e),null);case 22:case 23:return Kd(),r=e.memoizedState!==null,t!==null&&t.memoizedState!==null!==r&&(e.flags|=8192),r&&e.mode&1?Ye&1073741824&&(be(e),e.subtreeFlags&6&&(e.flags|=8192)):be(e),null;case 24:return null;case 25:return null}throw Error(S(156,e.tag))}function u1(t,e){switch(bd(e),e.tag){case 1:return He(e.type)&&cl(),t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 3:return ls(),J(Ve),J(Te),Dd(),t=e.flags,t&65536&&!(t&128)?(e.flags=t&-65537|128,e):null;case 5:return Ld(e),null;case 13:if(J(ee),t=e.memoizedState,t!==null&&t.dehydrated!==null){if(e.alternate===null)throw Error(S(340));is()}return t=e.flags,t&65536?(e.flags=t&-65537|128,e):null;case 19:return J(ee),null;case 4:return ls(),null;case 10:return Pd(e.type._context),null;case 22:case 23:return Kd(),null;case 24:return null;default:return null}}var So=!1,Ie=!1,d1=typeof WeakSet=="function"?WeakSet:Set,T=null;function zr(t,e){var n=t.ref;if(n!==null)if(typeof n=="function")try{n(null)}catch(r){se(t,e,r)}else n.current=null}function Eu(t,e,n){try{n()}catch(r){se(t,e,r)}}var sp=!1;function h1(t,e){if(iu=il,t=Gg(),Sd(t)){if("selectionStart"in t)var n={start:t.selectionStart,end:t.selectionEnd};else e:{n=(n=t.ownerDocument)&&n.defaultView||window;var r=n.getSelection&&n.getSelection();if(r&&r.rangeCount!==0){n=r.anchorNode;var s=r.anchorOffset,i=r.focusNode;r=r.focusOffset;try{n.nodeType,i.nodeType}catch{n=null;break e}var o=0,a=-1,l=-1,c=0,h=0,d=t,f=null;t:for(;;){for(var m;d!==n||s!==0&&d.nodeType!==3||(a=o+s),d!==i||r!==0&&d.nodeType!==3||(l=o+r),d.nodeType===3&&(o+=d.nodeValue.length),(m=d.firstChild)!==null;)f=d,d=m;for(;;){if(d===t)break t;if(f===n&&++c===s&&(a=o),f===i&&++h===r&&(l=o),(m=d.nextSibling)!==null)break;d=f,f=d.parentNode}d=m}n=a===-1||l===-1?null:{start:a,end:l}}else n=null}n=n||{start:0,end:0}}else n=null;for(ou={focusedElem:t,selectionRange:n},il=!1,T=e;T!==null;)if(e=T,t=e.child,(e.subtreeFlags&1028)!==0&&t!==null)t.return=e,T=t;else for(;T!==null;){e=T;try{var g=e.alternate;if(e.flags&1024)switch(e.tag){case 0:case 11:case 15:break;case 1:if(g!==null){var _=g.memoizedProps,x=g.memoizedState,y=e.stateNode,v=y.getSnapshotBeforeUpdate(e.elementType===e.type?_:ut(e.type,_),x);y.__reactInternalSnapshotBeforeUpdate=v}break;case 3:var p=e.stateNode.containerInfo;p.nodeType===1?p.textContent="":p.nodeType===9&&p.documentElement&&p.removeChild(p.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(S(163))}}catch(E){se(e,e.return,E)}if(t=e.sibling,t!==null){t.return=e.return,T=t;break}T=e.return}return g=sp,sp=!1,g}function ii(t,e,n){var r=e.updateQueue;if(r=r!==null?r.lastEffect:null,r!==null){var s=r=r.next;do{if((s.tag&t)===t){var i=s.destroy;s.destroy=void 0,i!==void 0&&Eu(e,n,i)}s=s.next}while(s!==r)}}function ua(t,e){if(e=e.updateQueue,e=e!==null?e.lastEffect:null,e!==null){var n=e=e.next;do{if((n.tag&t)===t){var r=n.create;n.destroy=r()}n=n.next}while(n!==e)}}function Cu(t){var e=t.ref;if(e!==null){var n=t.stateNode;switch(t.tag){case 5:t=n;break;default:t=n}typeof e=="function"?e(t):e.current=t}}function B0(t){var e=t.alternate;e!==null&&(t.alternate=null,B0(e)),t.child=null,t.deletions=null,t.sibling=null,t.tag===5&&(e=t.stateNode,e!==null&&(delete e[St],delete e[Ni],delete e[cu],delete e[qw],delete e[Qw])),t.stateNode=null,t.return=null,t.dependencies=null,t.memoizedProps=null,t.memoizedState=null,t.pendingProps=null,t.stateNode=null,t.updateQueue=null}function W0(t){return t.tag===5||t.tag===3||t.tag===4}function ip(t){e:for(;;){for(;t.sibling===null;){if(t.return===null||W0(t.return))return null;t=t.return}for(t.sibling.return=t.return,t=t.sibling;t.tag!==5&&t.tag!==6&&t.tag!==18;){if(t.flags&2||t.child===null||t.tag===4)continue e;t.child.return=t,t=t.child}if(!(t.flags&2))return t.stateNode}}function Nu(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.nodeType===8?n.parentNode.insertBefore(t,e):n.insertBefore(t,e):(n.nodeType===8?(e=n.parentNode,e.insertBefore(t,n)):(e=n,e.appendChild(t)),n=n._reactRootContainer,n!=null||e.onclick!==null||(e.onclick=al));else if(r!==4&&(t=t.child,t!==null))for(Nu(t,e,n),t=t.sibling;t!==null;)Nu(t,e,n),t=t.sibling}function Su(t,e,n){var r=t.tag;if(r===5||r===6)t=t.stateNode,e?n.insertBefore(t,e):n.appendChild(t);else if(r!==4&&(t=t.child,t!==null))for(Su(t,e,n),t=t.sibling;t!==null;)Su(t,e,n),t=t.sibling}var xe=null,dt=!1;function an(t,e,n){for(n=n.child;n!==null;)V0(t,e,n),n=n.sibling}function V0(t,e,n){if(bt&&typeof bt.onCommitFiberUnmount=="function")try{bt.onCommitFiberUnmount(na,n)}catch{}switch(n.tag){case 5:Ie||zr(n,e);case 6:var r=xe,s=dt;xe=null,an(t,e,n),xe=r,dt=s,xe!==null&&(dt?(t=xe,n=n.stateNode,t.nodeType===8?t.parentNode.removeChild(n):t.removeChild(n)):xe.removeChild(n.stateNode));break;case 18:xe!==null&&(dt?(t=xe,n=n.stateNode,t.nodeType===8?uc(t.parentNode,n):t.nodeType===1&&uc(t,n),_i(t)):uc(xe,n.stateNode));break;case 4:r=xe,s=dt,xe=n.stateNode.containerInfo,dt=!0,an(t,e,n),xe=r,dt=s;break;case 0:case 11:case 14:case 15:if(!Ie&&(r=n.updateQueue,r!==null&&(r=r.lastEffect,r!==null))){s=r=r.next;do{var i=s,o=i.destroy;i=i.tag,o!==void 0&&(i&2||i&4)&&Eu(n,e,o),s=s.next}while(s!==r)}an(t,e,n);break;case 1:if(!Ie&&(zr(n,e),r=n.stateNode,typeof r.componentWillUnmount=="function"))try{r.props=n.memoizedProps,r.state=n.memoizedState,r.componentWillUnmount()}catch(a){se(n,e,a)}an(t,e,n);break;case 21:an(t,e,n);break;case 22:n.mode&1?(Ie=(r=Ie)||n.memoizedState!==null,an(t,e,n),Ie=r):an(t,e,n);break;default:an(t,e,n)}}function op(t){var e=t.updateQueue;if(e!==null){t.updateQueue=null;var n=t.stateNode;n===null&&(n=t.stateNode=new d1),e.forEach(function(r){var s=w1.bind(null,t,r);n.has(r)||(n.add(r),r.then(s,s))})}}function ct(t,e){var n=e.deletions;if(n!==null)for(var r=0;r<n.length;r++){var s=n[r];try{var i=t,o=e,a=o;e:for(;a!==null;){switch(a.tag){case 5:xe=a.stateNode,dt=!1;break e;case 3:xe=a.stateNode.containerInfo,dt=!0;break e;case 4:xe=a.stateNode.containerInfo,dt=!0;break e}a=a.return}if(xe===null)throw Error(S(160));V0(i,o,s),xe=null,dt=!1;var l=s.alternate;l!==null&&(l.return=null),s.return=null}catch(c){se(s,e,c)}}if(e.subtreeFlags&12854)for(e=e.child;e!==null;)H0(e,t),e=e.sibling}function H0(t,e){var n=t.alternate,r=t.flags;switch(t.tag){case 0:case 11:case 14:case 15:if(ct(e,t),Et(t),r&4){try{ii(3,t,t.return),ua(3,t)}catch(_){se(t,t.return,_)}try{ii(5,t,t.return)}catch(_){se(t,t.return,_)}}break;case 1:ct(e,t),Et(t),r&512&&n!==null&&zr(n,n.return);break;case 5:if(ct(e,t),Et(t),r&512&&n!==null&&zr(n,n.return),t.flags&32){var s=t.stateNode;try{mi(s,"")}catch(_){se(t,t.return,_)}}if(r&4&&(s=t.stateNode,s!=null)){var i=t.memoizedProps,o=n!==null?n.memoizedProps:i,a=t.type,l=t.updateQueue;if(t.updateQueue=null,l!==null)try{a==="input"&&i.type==="radio"&&i.name!=null&&fg(s,i),Qc(a,o);var c=Qc(a,i);for(o=0;o<l.length;o+=2){var h=l[o],d=l[o+1];h==="style"?yg(s,d):h==="dangerouslySetInnerHTML"?gg(s,d):h==="children"?mi(s,d):hd(s,h,d,c)}switch(a){case"input":Vc(s,i);break;case"textarea":pg(s,i);break;case"select":var f=s._wrapperState.wasMultiple;s._wrapperState.wasMultiple=!!i.multiple;var m=i.value;m!=null?Vr(s,!!i.multiple,m,!1):f!==!!i.multiple&&(i.defaultValue!=null?Vr(s,!!i.multiple,i.defaultValue,!0):Vr(s,!!i.multiple,i.multiple?[]:"",!1))}s[Ni]=i}catch(_){se(t,t.return,_)}}break;case 6:if(ct(e,t),Et(t),r&4){if(t.stateNode===null)throw Error(S(162));s=t.stateNode,i=t.memoizedProps;try{s.nodeValue=i}catch(_){se(t,t.return,_)}}break;case 3:if(ct(e,t),Et(t),r&4&&n!==null&&n.memoizedState.isDehydrated)try{_i(e.containerInfo)}catch(_){se(t,t.return,_)}break;case 4:ct(e,t),Et(t);break;case 13:ct(e,t),Et(t),s=t.child,s.flags&8192&&(i=s.memoizedState!==null,s.stateNode.isHidden=i,!i||s.alternate!==null&&s.alternate.memoizedState!==null||(Hd=ae())),r&4&&op(t);break;case 22:if(h=n!==null&&n.memoizedState!==null,t.mode&1?(Ie=(c=Ie)||h,ct(e,t),Ie=c):ct(e,t),Et(t),r&8192){if(c=t.memoizedState!==null,(t.stateNode.isHidden=c)&&!h&&t.mode&1)for(T=t,h=t.child;h!==null;){for(d=T=h;T!==null;){switch(f=T,m=f.child,f.tag){case 0:case 11:case 14:case 15:ii(4,f,f.return);break;case 1:zr(f,f.return);var g=f.stateNode;if(typeof g.componentWillUnmount=="function"){r=f,n=f.return;try{e=r,g.props=e.memoizedProps,g.state=e.memoizedState,g.componentWillUnmount()}catch(_){se(r,n,_)}}break;case 5:zr(f,f.return);break;case 22:if(f.memoizedState!==null){ap(d);continue}}m!==null?(m.return=f,T=m):ap(d)}h=h.sibling}e:for(h=null,d=t;;){if(d.tag===5){if(h===null){h=d;try{s=d.stateNode,c?(i=s.style,typeof i.setProperty=="function"?i.setProperty("display","none","important"):i.display="none"):(a=d.stateNode,l=d.memoizedProps.style,o=l!=null&&l.hasOwnProperty("display")?l.display:null,a.style.display=vg("display",o))}catch(_){se(t,t.return,_)}}}else if(d.tag===6){if(h===null)try{d.stateNode.nodeValue=c?"":d.memoizedProps}catch(_){se(t,t.return,_)}}else if((d.tag!==22&&d.tag!==23||d.memoizedState===null||d===t)&&d.child!==null){d.child.return=d,d=d.child;continue}if(d===t)break e;for(;d.sibling===null;){if(d.return===null||d.return===t)break e;h===d&&(h=null),d=d.return}h===d&&(h=null),d.sibling.return=d.return,d=d.sibling}}break;case 19:ct(e,t),Et(t),r&4&&op(t);break;case 21:break;default:ct(e,t),Et(t)}}function Et(t){var e=t.flags;if(e&2){try{e:{for(var n=t.return;n!==null;){if(W0(n)){var r=n;break e}n=n.return}throw Error(S(160))}switch(r.tag){case 5:var s=r.stateNode;r.flags&32&&(mi(s,""),r.flags&=-33);var i=ip(t);Su(t,i,s);break;case 3:case 4:var o=r.stateNode.containerInfo,a=ip(t);Nu(t,a,o);break;default:throw Error(S(161))}}catch(l){se(t,t.return,l)}t.flags&=-3}e&4096&&(t.flags&=-4097)}function f1(t,e,n){T=t,G0(t)}function G0(t,e,n){for(var r=(t.mode&1)!==0;T!==null;){var s=T,i=s.child;if(s.tag===22&&r){var o=s.memoizedState!==null||So;if(!o){var a=s.alternate,l=a!==null&&a.memoizedState!==null||Ie;a=So;var c=Ie;if(So=o,(Ie=l)&&!c)for(T=s;T!==null;)o=T,l=o.child,o.tag===22&&o.memoizedState!==null?cp(s):l!==null?(l.return=o,T=l):cp(s);for(;i!==null;)T=i,G0(i),i=i.sibling;T=s,So=a,Ie=c}lp(t)}else s.subtreeFlags&8772&&i!==null?(i.return=s,T=i):lp(t)}}function lp(t){for(;T!==null;){var e=T;if(e.flags&8772){var n=e.alternate;try{if(e.flags&8772)switch(e.tag){case 0:case 11:case 15:Ie||ua(5,e);break;case 1:var r=e.stateNode;if(e.flags&4&&!Ie)if(n===null)r.componentDidMount();else{var s=e.elementType===e.type?n.memoizedProps:ut(e.type,n.memoizedProps);r.componentDidUpdate(s,n.memoizedState,r.__reactInternalSnapshotBeforeUpdate)}var i=e.updateQueue;i!==null&&Hf(e,i,r);break;case 3:var o=e.updateQueue;if(o!==null){if(n=null,e.child!==null)switch(e.child.tag){case 5:n=e.child.stateNode;break;case 1:n=e.child.stateNode}Hf(e,o,n)}break;case 5:var a=e.stateNode;if(n===null&&e.flags&4){n=a;var l=e.memoizedProps;switch(e.type){case"button":case"input":case"select":case"textarea":l.autoFocus&&n.focus();break;case"img":l.src&&(n.src=l.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(e.memoizedState===null){var c=e.alternate;if(c!==null){var h=c.memoizedState;if(h!==null){var d=h.dehydrated;d!==null&&_i(d)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(S(163))}Ie||e.flags&512&&Cu(e)}catch(f){se(e,e.return,f)}}if(e===t){T=null;break}if(n=e.sibling,n!==null){n.return=e.return,T=n;break}T=e.return}}function ap(t){for(;T!==null;){var e=T;if(e===t){T=null;break}var n=e.sibling;if(n!==null){n.return=e.return,T=n;break}T=e.return}}function cp(t){for(;T!==null;){var e=T;try{switch(e.tag){case 0:case 11:case 15:var n=e.return;try{ua(4,e)}catch(l){se(e,n,l)}break;case 1:var r=e.stateNode;if(typeof r.componentDidMount=="function"){var s=e.return;try{r.componentDidMount()}catch(l){se(e,s,l)}}var i=e.return;try{Cu(e)}catch(l){se(e,i,l)}break;case 5:var o=e.return;try{Cu(e)}catch(l){se(e,o,l)}}}catch(l){se(e,e.return,l)}if(e===t){T=null;break}var a=e.sibling;if(a!==null){a.return=e.return,T=a;break}T=e.return}}var p1=Math.ceil,_l=rn.ReactCurrentDispatcher,Wd=rn.ReactCurrentOwner,ot=rn.ReactCurrentBatchConfig,B=0,_e=null,ce=null,Ce=0,Ye=0,$r=Bn(0),he=0,Ri=null,dr=0,da=0,Vd=0,oi=null,Fe=null,Hd=0,cs=1/0,Dt=null,xl=!1,ku=null,In=null,ko=!1,xn=null,wl=0,li=0,bu=null,Ho=-1,Go=0;function je(){return B&6?ae():Ho!==-1?Ho:Ho=ae()}function Tn(t){return t.mode&1?B&2&&Ce!==0?Ce&-Ce:Xw.transition!==null?(Go===0&&(Go=Rg()),Go):(t=V,t!==0||(t=window.event,t=t===void 0?16:Mg(t.type)),t):1}function vt(t,e,n,r){if(50<li)throw li=0,bu=null,Error(S(185));Ki(t,n,r),(!(B&2)||t!==_e)&&(t===_e&&(!(B&2)&&(da|=n),he===4&&fn(t,Ce)),Ge(t,r),n===1&&B===0&&!(e.mode&1)&&(cs=ae()+500,la&&Wn()))}function Ge(t,e){var n=t.callbackNode;Xx(t,e);var r=sl(t,t===_e?Ce:0);if(r===0)n!==null&&yf(n),t.callbackNode=null,t.callbackPriority=0;else if(e=r&-r,t.callbackPriority!==e){if(n!=null&&yf(n),e===1)t.tag===0?Yw(up.bind(null,t)):n0(up.bind(null,t)),Gw(function(){!(B&6)&&Wn()}),n=null;else{switch(Pg(r)){case 1:n=vd;break;case 4:n=Ig;break;case 16:n=rl;break;case 536870912:n=Tg;break;default:n=rl}n=ev(n,K0.bind(null,t))}t.callbackPriority=e,t.callbackNode=n}}function K0(t,e){if(Ho=-1,Go=0,B&6)throw Error(S(327));var n=t.callbackNode;if(Qr()&&t.callbackNode!==n)return null;var r=sl(t,t===_e?Ce:0);if(r===0)return null;if(r&30||r&t.expiredLanes||e)e=El(t,r);else{e=r;var s=B;B|=2;var i=Q0();(_e!==t||Ce!==e)&&(Dt=null,cs=ae()+500,or(t,e));do try{v1();break}catch(a){q0(t,a)}while(!0);Rd(),_l.current=i,B=s,ce!==null?e=0:(_e=null,Ce=0,e=he)}if(e!==0){if(e===2&&(s=eu(t),s!==0&&(r=s,e=Iu(t,s))),e===1)throw n=Ri,or(t,0),fn(t,r),Ge(t,ae()),n;if(e===6)fn(t,r);else{if(s=t.current.alternate,!(r&30)&&!m1(s)&&(e=El(t,r),e===2&&(i=eu(t),i!==0&&(r=i,e=Iu(t,i))),e===1))throw n=Ri,or(t,0),fn(t,r),Ge(t,ae()),n;switch(t.finishedWork=s,t.finishedLanes=r,e){case 0:case 1:throw Error(S(345));case 2:Zn(t,Fe,Dt);break;case 3:if(fn(t,r),(r&130023424)===r&&(e=Hd+500-ae(),10<e)){if(sl(t,0)!==0)break;if(s=t.suspendedLanes,(s&r)!==r){je(),t.pingedLanes|=t.suspendedLanes&s;break}t.timeoutHandle=au(Zn.bind(null,t,Fe,Dt),e);break}Zn(t,Fe,Dt);break;case 4:if(fn(t,r),(r&4194240)===r)break;for(e=t.eventTimes,s=-1;0<r;){var o=31-gt(r);i=1<<o,o=e[o],o>s&&(s=o),r&=~i}if(r=s,r=ae()-r,r=(120>r?120:480>r?480:1080>r?1080:1920>r?1920:3e3>r?3e3:4320>r?4320:1960*p1(r/1960))-r,10<r){t.timeoutHandle=au(Zn.bind(null,t,Fe,Dt),r);break}Zn(t,Fe,Dt);break;case 5:Zn(t,Fe,Dt);break;default:throw Error(S(329))}}}return Ge(t,ae()),t.callbackNode===n?K0.bind(null,t):null}function Iu(t,e){var n=oi;return t.current.memoizedState.isDehydrated&&(or(t,e).flags|=256),t=El(t,e),t!==2&&(e=Fe,Fe=n,e!==null&&Tu(e)),t}function Tu(t){Fe===null?Fe=t:Fe.push.apply(Fe,t)}function m1(t){for(var e=t;;){if(e.flags&16384){var n=e.updateQueue;if(n!==null&&(n=n.stores,n!==null))for(var r=0;r<n.length;r++){var s=n[r],i=s.getSnapshot;s=s.value;try{if(!_t(i(),s))return!1}catch{return!1}}}if(n=e.child,e.subtreeFlags&16384&&n!==null)n.return=e,e=n;else{if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)return!0;e=e.return}e.sibling.return=e.return,e=e.sibling}}return!0}function fn(t,e){for(e&=~Vd,e&=~da,t.suspendedLanes|=e,t.pingedLanes&=~e,t=t.expirationTimes;0<e;){var n=31-gt(e),r=1<<n;t[n]=-1,e&=~r}}function up(t){if(B&6)throw Error(S(327));Qr();var e=sl(t,0);if(!(e&1))return Ge(t,ae()),null;var n=El(t,e);if(t.tag!==0&&n===2){var r=eu(t);r!==0&&(e=r,n=Iu(t,r))}if(n===1)throw n=Ri,or(t,0),fn(t,e),Ge(t,ae()),n;if(n===6)throw Error(S(345));return t.finishedWork=t.current.alternate,t.finishedLanes=e,Zn(t,Fe,Dt),Ge(t,ae()),null}function Gd(t,e){var n=B;B|=1;try{return t(e)}finally{B=n,B===0&&(cs=ae()+500,la&&Wn())}}function hr(t){xn!==null&&xn.tag===0&&!(B&6)&&Qr();var e=B;B|=1;var n=ot.transition,r=V;try{if(ot.transition=null,V=1,t)return t()}finally{V=r,ot.transition=n,B=e,!(B&6)&&Wn()}}function Kd(){Ye=$r.current,J($r)}function or(t,e){t.finishedWork=null,t.finishedLanes=0;var n=t.timeoutHandle;if(n!==-1&&(t.timeoutHandle=-1,Hw(n)),ce!==null)for(n=ce.return;n!==null;){var r=n;switch(bd(r),r.tag){case 1:r=r.type.childContextTypes,r!=null&&cl();break;case 3:ls(),J(Ve),J(Te),Dd();break;case 5:Ld(r);break;case 4:ls();break;case 13:J(ee);break;case 19:J(ee);break;case 10:Pd(r.type._context);break;case 22:case 23:Kd()}n=n.return}if(_e=t,ce=t=Rn(t.current,null),Ce=Ye=e,he=0,Ri=null,Vd=da=dr=0,Fe=oi=null,rr!==null){for(e=0;e<rr.length;e++)if(n=rr[e],r=n.interleaved,r!==null){n.interleaved=null;var s=r.next,i=n.pending;if(i!==null){var o=i.next;i.next=s,r.next=o}n.pending=r}rr=null}return t}function q0(t,e){do{var n=ce;try{if(Rd(),Bo.current=yl,vl){for(var r=te.memoizedState;r!==null;){var s=r.queue;s!==null&&(s.pending=null),r=r.next}vl=!1}if(ur=0,me=ue=te=null,si=!1,bi=0,Wd.current=null,n===null||n.return===null){he=1,Ri=e,ce=null;break}e:{var i=t,o=n.return,a=n,l=e;if(e=Ce,a.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){var c=l,h=a,d=h.tag;if(!(h.mode&1)&&(d===0||d===11||d===15)){var f=h.alternate;f?(h.updateQueue=f.updateQueue,h.memoizedState=f.memoizedState,h.lanes=f.lanes):(h.updateQueue=null,h.memoizedState=null)}var m=Xf(o);if(m!==null){m.flags&=-257,Jf(m,o,a,i,e),m.mode&1&&Yf(i,c,e),e=m,l=c;var g=e.updateQueue;if(g===null){var _=new Set;_.add(l),e.updateQueue=_}else g.add(l);break e}else{if(!(e&1)){Yf(i,c,e),qd();break e}l=Error(S(426))}}else if(Z&&a.mode&1){var x=Xf(o);if(x!==null){!(x.flags&65536)&&(x.flags|=256),Jf(x,o,a,i,e),Id(as(l,a));break e}}i=l=as(l,a),he!==4&&(he=2),oi===null?oi=[i]:oi.push(i),i=o;do{switch(i.tag){case 3:i.flags|=65536,e&=-e,i.lanes|=e;var y=P0(i,l,e);Vf(i,y);break e;case 1:a=l;var v=i.type,p=i.stateNode;if(!(i.flags&128)&&(typeof v.getDerivedStateFromError=="function"||p!==null&&typeof p.componentDidCatch=="function"&&(In===null||!In.has(p)))){i.flags|=65536,e&=-e,i.lanes|=e;var E=A0(i,a,e);Vf(i,E);break e}}i=i.return}while(i!==null)}X0(n)}catch(C){e=C,ce===n&&n!==null&&(ce=n=n.return);continue}break}while(!0)}function Q0(){var t=_l.current;return _l.current=yl,t===null?yl:t}function qd(){(he===0||he===3||he===2)&&(he=4),_e===null||!(dr&268435455)&&!(da&268435455)||fn(_e,Ce)}function El(t,e){var n=B;B|=2;var r=Q0();(_e!==t||Ce!==e)&&(Dt=null,or(t,e));do try{g1();break}catch(s){q0(t,s)}while(!0);if(Rd(),B=n,_l.current=r,ce!==null)throw Error(S(261));return _e=null,Ce=0,he}function g1(){for(;ce!==null;)Y0(ce)}function v1(){for(;ce!==null&&!Bx();)Y0(ce)}function Y0(t){var e=Z0(t.alternate,t,Ye);t.memoizedProps=t.pendingProps,e===null?X0(t):ce=e,Wd.current=null}function X0(t){var e=t;do{var n=e.alternate;if(t=e.return,e.flags&32768){if(n=u1(n,e),n!==null){n.flags&=32767,ce=n;return}if(t!==null)t.flags|=32768,t.subtreeFlags=0,t.deletions=null;else{he=6,ce=null;return}}else if(n=c1(n,e,Ye),n!==null){ce=n;return}if(e=e.sibling,e!==null){ce=e;return}ce=e=t}while(e!==null);he===0&&(he=5)}function Zn(t,e,n){var r=V,s=ot.transition;try{ot.transition=null,V=1,y1(t,e,n,r)}finally{ot.transition=s,V=r}return null}function y1(t,e,n,r){do Qr();while(xn!==null);if(B&6)throw Error(S(327));n=t.finishedWork;var s=t.finishedLanes;if(n===null)return null;if(t.finishedWork=null,t.finishedLanes=0,n===t.current)throw Error(S(177));t.callbackNode=null,t.callbackPriority=0;var i=n.lanes|n.childLanes;if(Jx(t,i),t===_e&&(ce=_e=null,Ce=0),!(n.subtreeFlags&2064)&&!(n.flags&2064)||ko||(ko=!0,ev(rl,function(){return Qr(),null})),i=(n.flags&15990)!==0,n.subtreeFlags&15990||i){i=ot.transition,ot.transition=null;var o=V;V=1;var a=B;B|=4,Wd.current=null,h1(t,n),H0(n,t),Fw(ou),il=!!iu,ou=iu=null,t.current=n,f1(n),Wx(),B=a,V=o,ot.transition=i}else t.current=n;if(ko&&(ko=!1,xn=t,wl=s),i=t.pendingLanes,i===0&&(In=null),Gx(n.stateNode),Ge(t,ae()),e!==null)for(r=t.onRecoverableError,n=0;n<e.length;n++)s=e[n],r(s.value,{componentStack:s.stack,digest:s.digest});if(xl)throw xl=!1,t=ku,ku=null,t;return wl&1&&t.tag!==0&&Qr(),i=t.pendingLanes,i&1?t===bu?li++:(li=0,bu=t):li=0,Wn(),null}function Qr(){if(xn!==null){var t=Pg(wl),e=ot.transition,n=V;try{if(ot.transition=null,V=16>t?16:t,xn===null)var r=!1;else{if(t=xn,xn=null,wl=0,B&6)throw Error(S(331));var s=B;for(B|=4,T=t.current;T!==null;){var i=T,o=i.child;if(T.flags&16){var a=i.deletions;if(a!==null){for(var l=0;l<a.length;l++){var c=a[l];for(T=c;T!==null;){var h=T;switch(h.tag){case 0:case 11:case 15:ii(8,h,i)}var d=h.child;if(d!==null)d.return=h,T=d;else for(;T!==null;){h=T;var f=h.sibling,m=h.return;if(B0(h),h===c){T=null;break}if(f!==null){f.return=m,T=f;break}T=m}}}var g=i.alternate;if(g!==null){var _=g.child;if(_!==null){g.child=null;do{var x=_.sibling;_.sibling=null,_=x}while(_!==null)}}T=i}}if(i.subtreeFlags&2064&&o!==null)o.return=i,T=o;else e:for(;T!==null;){if(i=T,i.flags&2048)switch(i.tag){case 0:case 11:case 15:ii(9,i,i.return)}var y=i.sibling;if(y!==null){y.return=i.return,T=y;break e}T=i.return}}var v=t.current;for(T=v;T!==null;){o=T;var p=o.child;if(o.subtreeFlags&2064&&p!==null)p.return=o,T=p;else e:for(o=v;T!==null;){if(a=T,a.flags&2048)try{switch(a.tag){case 0:case 11:case 15:ua(9,a)}}catch(C){se(a,a.return,C)}if(a===o){T=null;break e}var E=a.sibling;if(E!==null){E.return=a.return,T=E;break e}T=a.return}}if(B=s,Wn(),bt&&typeof bt.onPostCommitFiberRoot=="function")try{bt.onPostCommitFiberRoot(na,t)}catch{}r=!0}return r}finally{V=n,ot.transition=e}}return!1}function dp(t,e,n){e=as(n,e),e=P0(t,e,1),t=bn(t,e,1),e=je(),t!==null&&(Ki(t,1,e),Ge(t,e))}function se(t,e,n){if(t.tag===3)dp(t,t,n);else for(;e!==null;){if(e.tag===3){dp(e,t,n);break}else if(e.tag===1){var r=e.stateNode;if(typeof e.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(In===null||!In.has(r))){t=as(n,t),t=A0(e,t,1),e=bn(e,t,1),t=je(),e!==null&&(Ki(e,1,t),Ge(e,t));break}}e=e.return}}function _1(t,e,n){var r=t.pingCache;r!==null&&r.delete(e),e=je(),t.pingedLanes|=t.suspendedLanes&n,_e===t&&(Ce&n)===n&&(he===4||he===3&&(Ce&130023424)===Ce&&500>ae()-Hd?or(t,0):Vd|=n),Ge(t,e)}function J0(t,e){e===0&&(t.mode&1?(e=go,go<<=1,!(go&130023424)&&(go=4194304)):e=1);var n=je();t=Qt(t,e),t!==null&&(Ki(t,e,n),Ge(t,n))}function x1(t){var e=t.memoizedState,n=0;e!==null&&(n=e.retryLane),J0(t,n)}function w1(t,e){var n=0;switch(t.tag){case 13:var r=t.stateNode,s=t.memoizedState;s!==null&&(n=s.retryLane);break;case 19:r=t.stateNode;break;default:throw Error(S(314))}r!==null&&r.delete(e),J0(t,n)}var Z0;Z0=function(t,e,n){if(t!==null)if(t.memoizedProps!==e.pendingProps||Ve.current)Ue=!0;else{if(!(t.lanes&n)&&!(e.flags&128))return Ue=!1,a1(t,e,n);Ue=!!(t.flags&131072)}else Ue=!1,Z&&e.flags&1048576&&r0(e,hl,e.index);switch(e.lanes=0,e.tag){case 2:var r=e.type;Vo(t,e),t=e.pendingProps;var s=ss(e,Te.current);qr(e,n),s=Fd(null,e,r,t,s,n);var i=Ud();return e.flags|=1,typeof s=="object"&&s!==null&&typeof s.render=="function"&&s.$$typeof===void 0?(e.tag=1,e.memoizedState=null,e.updateQueue=null,He(r)?(i=!0,ul(e)):i=!1,e.memoizedState=s.state!==null&&s.state!==void 0?s.state:null,jd(e),s.updater=ca,e.stateNode=s,s._reactInternals=e,mu(e,r,t,n),e=yu(null,e,r,!0,i,n)):(e.tag=0,Z&&i&&kd(e),Pe(null,e,s,n),e=e.child),e;case 16:r=e.elementType;e:{switch(Vo(t,e),t=e.pendingProps,s=r._init,r=s(r._payload),e.type=r,s=e.tag=C1(r),t=ut(r,t),s){case 0:e=vu(null,e,r,t,n);break e;case 1:e=tp(null,e,r,t,n);break e;case 11:e=Zf(null,e,r,t,n);break e;case 14:e=ep(null,e,r,ut(r.type,t),n);break e}throw Error(S(306,r,""))}return e;case 0:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:ut(r,s),vu(t,e,r,s,n);case 1:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:ut(r,s),tp(t,e,r,s,n);case 3:e:{if(D0(e),t===null)throw Error(S(387));r=e.pendingProps,i=e.memoizedState,s=i.element,c0(t,e),ml(e,r,null,n);var o=e.memoizedState;if(r=o.element,i.isDehydrated)if(i={element:r,isDehydrated:!1,cache:o.cache,pendingSuspenseBoundaries:o.pendingSuspenseBoundaries,transitions:o.transitions},e.updateQueue.baseState=i,e.memoizedState=i,e.flags&256){s=as(Error(S(423)),e),e=np(t,e,r,n,s);break e}else if(r!==s){s=as(Error(S(424)),e),e=np(t,e,r,n,s);break e}else for(Xe=kn(e.stateNode.containerInfo.firstChild),Je=e,Z=!0,ht=null,n=l0(e,null,r,n),e.child=n;n;)n.flags=n.flags&-3|4096,n=n.sibling;else{if(is(),r===s){e=Yt(t,e,n);break e}Pe(t,e,r,n)}e=e.child}return e;case 5:return u0(e),t===null&&hu(e),r=e.type,s=e.pendingProps,i=t!==null?t.memoizedProps:null,o=s.children,lu(r,s)?o=null:i!==null&&lu(r,i)&&(e.flags|=32),L0(t,e),Pe(t,e,o,n),e.child;case 6:return t===null&&hu(e),null;case 13:return M0(t,e,n);case 4:return Od(e,e.stateNode.containerInfo),r=e.pendingProps,t===null?e.child=os(e,null,r,n):Pe(t,e,r,n),e.child;case 11:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:ut(r,s),Zf(t,e,r,s,n);case 7:return Pe(t,e,e.pendingProps,n),e.child;case 8:return Pe(t,e,e.pendingProps.children,n),e.child;case 12:return Pe(t,e,e.pendingProps.children,n),e.child;case 10:e:{if(r=e.type._context,s=e.pendingProps,i=e.memoizedProps,o=s.value,Q(fl,r._currentValue),r._currentValue=o,i!==null)if(_t(i.value,o)){if(i.children===s.children&&!Ve.current){e=Yt(t,e,n);break e}}else for(i=e.child,i!==null&&(i.return=e);i!==null;){var a=i.dependencies;if(a!==null){o=i.child;for(var l=a.firstContext;l!==null;){if(l.context===r){if(i.tag===1){l=Ht(-1,n&-n),l.tag=2;var c=i.updateQueue;if(c!==null){c=c.shared;var h=c.pending;h===null?l.next=l:(l.next=h.next,h.next=l),c.pending=l}}i.lanes|=n,l=i.alternate,l!==null&&(l.lanes|=n),fu(i.return,n,e),a.lanes|=n;break}l=l.next}}else if(i.tag===10)o=i.type===e.type?null:i.child;else if(i.tag===18){if(o=i.return,o===null)throw Error(S(341));o.lanes|=n,a=o.alternate,a!==null&&(a.lanes|=n),fu(o,n,e),o=i.sibling}else o=i.child;if(o!==null)o.return=i;else for(o=i;o!==null;){if(o===e){o=null;break}if(i=o.sibling,i!==null){i.return=o.return,o=i;break}o=o.return}i=o}Pe(t,e,s.children,n),e=e.child}return e;case 9:return s=e.type,r=e.pendingProps.children,qr(e,n),s=lt(s),r=r(s),e.flags|=1,Pe(t,e,r,n),e.child;case 14:return r=e.type,s=ut(r,e.pendingProps),s=ut(r.type,s),ep(t,e,r,s,n);case 15:return j0(t,e,e.type,e.pendingProps,n);case 17:return r=e.type,s=e.pendingProps,s=e.elementType===r?s:ut(r,s),Vo(t,e),e.tag=1,He(r)?(t=!0,ul(e)):t=!1,qr(e,n),R0(e,r,s),mu(e,r,s,n),yu(null,e,r,!0,t,n);case 19:return F0(t,e,n);case 22:return O0(t,e,n)}throw Error(S(156,e.tag))};function ev(t,e){return bg(t,e)}function E1(t,e,n,r){this.tag=t,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=e,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function st(t,e,n,r){return new E1(t,e,n,r)}function Qd(t){return t=t.prototype,!(!t||!t.isReactComponent)}function C1(t){if(typeof t=="function")return Qd(t)?1:0;if(t!=null){if(t=t.$$typeof,t===pd)return 11;if(t===md)return 14}return 2}function Rn(t,e){var n=t.alternate;return n===null?(n=st(t.tag,e,t.key,t.mode),n.elementType=t.elementType,n.type=t.type,n.stateNode=t.stateNode,n.alternate=t,t.alternate=n):(n.pendingProps=e,n.type=t.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=t.flags&14680064,n.childLanes=t.childLanes,n.lanes=t.lanes,n.child=t.child,n.memoizedProps=t.memoizedProps,n.memoizedState=t.memoizedState,n.updateQueue=t.updateQueue,e=t.dependencies,n.dependencies=e===null?null:{lanes:e.lanes,firstContext:e.firstContext},n.sibling=t.sibling,n.index=t.index,n.ref=t.ref,n}function Ko(t,e,n,r,s,i){var o=2;if(r=t,typeof t=="function")Qd(t)&&(o=1);else if(typeof t=="string")o=5;else e:switch(t){case Pr:return lr(n.children,s,i,e);case fd:o=8,s|=8;break;case Uc:return t=st(12,n,e,s|2),t.elementType=Uc,t.lanes=i,t;case zc:return t=st(13,n,e,s),t.elementType=zc,t.lanes=i,t;case $c:return t=st(19,n,e,s),t.elementType=$c,t.lanes=i,t;case ug:return ha(n,s,i,e);default:if(typeof t=="object"&&t!==null)switch(t.$$typeof){case ag:o=10;break e;case cg:o=9;break e;case pd:o=11;break e;case md:o=14;break e;case un:o=16,r=null;break e}throw Error(S(130,t==null?t:typeof t,""))}return e=st(o,n,e,s),e.elementType=t,e.type=r,e.lanes=i,e}function lr(t,e,n,r){return t=st(7,t,r,e),t.lanes=n,t}function ha(t,e,n,r){return t=st(22,t,r,e),t.elementType=ug,t.lanes=n,t.stateNode={isHidden:!1},t}function yc(t,e,n){return t=st(6,t,null,e),t.lanes=n,t}function _c(t,e,n){return e=st(4,t.children!==null?t.children:[],t.key,e),e.lanes=n,e.stateNode={containerInfo:t.containerInfo,pendingChildren:null,implementation:t.implementation},e}function N1(t,e,n,r,s){this.tag=e,this.containerInfo=t,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=Za(0),this.expirationTimes=Za(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Za(0),this.identifierPrefix=r,this.onRecoverableError=s,this.mutableSourceEagerHydrationData=null}function Yd(t,e,n,r,s,i,o,a,l){return t=new N1(t,e,n,a,l),e===1?(e=1,i===!0&&(e|=8)):e=0,i=st(3,null,null,e),t.current=i,i.stateNode=t,i.memoizedState={element:r,isDehydrated:n,cache:null,transitions:null,pendingSuspenseBoundaries:null},jd(i),t}function S1(t,e,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:Rr,key:r==null?null:""+r,children:t,containerInfo:e,implementation:n}}function tv(t){if(!t)return Mn;t=t._reactInternals;e:{if(Er(t)!==t||t.tag!==1)throw Error(S(170));var e=t;do{switch(e.tag){case 3:e=e.stateNode.context;break e;case 1:if(He(e.type)){e=e.stateNode.__reactInternalMemoizedMergedChildContext;break e}}e=e.return}while(e!==null);throw Error(S(171))}if(t.tag===1){var n=t.type;if(He(n))return t0(t,n,e)}return e}function nv(t,e,n,r,s,i,o,a,l){return t=Yd(n,r,!0,t,s,i,o,a,l),t.context=tv(null),n=t.current,r=je(),s=Tn(n),i=Ht(r,s),i.callback=e??null,bn(n,i,s),t.current.lanes=s,Ki(t,s,r),Ge(t,r),t}function fa(t,e,n,r){var s=e.current,i=je(),o=Tn(s);return n=tv(n),e.context===null?e.context=n:e.pendingContext=n,e=Ht(i,o),e.payload={element:t},r=r===void 0?null:r,r!==null&&(e.callback=r),t=bn(s,e,o),t!==null&&(vt(t,s,o,i),$o(t,s,o)),o}function Cl(t){if(t=t.current,!t.child)return null;switch(t.child.tag){case 5:return t.child.stateNode;default:return t.child.stateNode}}function hp(t,e){if(t=t.memoizedState,t!==null&&t.dehydrated!==null){var n=t.retryLane;t.retryLane=n!==0&&n<e?n:e}}function Xd(t,e){hp(t,e),(t=t.alternate)&&hp(t,e)}function k1(){return null}var rv=typeof reportError=="function"?reportError:function(t){console.error(t)};function Jd(t){this._internalRoot=t}pa.prototype.render=Jd.prototype.render=function(t){var e=this._internalRoot;if(e===null)throw Error(S(409));fa(t,e,null,null)};pa.prototype.unmount=Jd.prototype.unmount=function(){var t=this._internalRoot;if(t!==null){this._internalRoot=null;var e=t.containerInfo;hr(function(){fa(null,t,null,null)}),e[qt]=null}};function pa(t){this._internalRoot=t}pa.prototype.unstable_scheduleHydration=function(t){if(t){var e=Og();t={blockedOn:null,target:t,priority:e};for(var n=0;n<hn.length&&e!==0&&e<hn[n].priority;n++);hn.splice(n,0,t),n===0&&Dg(t)}};function Zd(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)}function ma(t){return!(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11&&(t.nodeType!==8||t.nodeValue!==" react-mount-point-unstable "))}function fp(){}function b1(t,e,n,r,s){if(s){if(typeof r=="function"){var i=r;r=function(){var c=Cl(o);i.call(c)}}var o=nv(e,r,t,0,null,!1,!1,"",fp);return t._reactRootContainer=o,t[qt]=o.current,Ei(t.nodeType===8?t.parentNode:t),hr(),o}for(;s=t.lastChild;)t.removeChild(s);if(typeof r=="function"){var a=r;r=function(){var c=Cl(l);a.call(c)}}var l=Yd(t,0,!1,null,null,!1,!1,"",fp);return t._reactRootContainer=l,t[qt]=l.current,Ei(t.nodeType===8?t.parentNode:t),hr(function(){fa(e,l,n,r)}),l}function ga(t,e,n,r,s){var i=n._reactRootContainer;if(i){var o=i;if(typeof s=="function"){var a=s;s=function(){var l=Cl(o);a.call(l)}}fa(e,o,t,s)}else o=b1(n,e,t,s,r);return Cl(o)}Ag=function(t){switch(t.tag){case 3:var e=t.stateNode;if(e.current.memoizedState.isDehydrated){var n=qs(e.pendingLanes);n!==0&&(yd(e,n|1),Ge(e,ae()),!(B&6)&&(cs=ae()+500,Wn()))}break;case 13:hr(function(){var r=Qt(t,1);if(r!==null){var s=je();vt(r,t,1,s)}}),Xd(t,1)}};_d=function(t){if(t.tag===13){var e=Qt(t,134217728);if(e!==null){var n=je();vt(e,t,134217728,n)}Xd(t,134217728)}};jg=function(t){if(t.tag===13){var e=Tn(t),n=Qt(t,e);if(n!==null){var r=je();vt(n,t,e,r)}Xd(t,e)}};Og=function(){return V};Lg=function(t,e){var n=V;try{return V=t,e()}finally{V=n}};Xc=function(t,e,n){switch(e){case"input":if(Vc(t,n),e=n.name,n.type==="radio"&&e!=null){for(n=t;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll("input[name="+JSON.stringify(""+e)+'][type="radio"]'),e=0;e<n.length;e++){var r=n[e];if(r!==t&&r.form===t.form){var s=oa(r);if(!s)throw Error(S(90));hg(r),Vc(r,s)}}}break;case"textarea":pg(t,n);break;case"select":e=n.value,e!=null&&Vr(t,!!n.multiple,e,!1)}};wg=Gd;Eg=hr;var I1={usingClientEntryPoint:!1,Events:[Qi,Lr,oa,_g,xg,Gd]},$s={findFiberByHostInstance:nr,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},T1={bundleType:$s.bundleType,version:$s.version,rendererPackageName:$s.rendererPackageName,rendererConfig:$s.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:rn.ReactCurrentDispatcher,findHostInstanceByFiber:function(t){return t=Sg(t),t===null?null:t.stateNode},findFiberByHostInstance:$s.findFiberByHostInstance||k1,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var bo=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!bo.isDisabled&&bo.supportsFiber)try{na=bo.inject(T1),bt=bo}catch{}}et.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=I1;et.createPortal=function(t,e){var n=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Zd(e))throw Error(S(200));return S1(t,e,null,n)};et.createRoot=function(t,e){if(!Zd(t))throw Error(S(299));var n=!1,r="",s=rv;return e!=null&&(e.unstable_strictMode===!0&&(n=!0),e.identifierPrefix!==void 0&&(r=e.identifierPrefix),e.onRecoverableError!==void 0&&(s=e.onRecoverableError)),e=Yd(t,1,!1,null,null,n,!1,r,s),t[qt]=e.current,Ei(t.nodeType===8?t.parentNode:t),new Jd(e)};et.findDOMNode=function(t){if(t==null)return null;if(t.nodeType===1)return t;var e=t._reactInternals;if(e===void 0)throw typeof t.render=="function"?Error(S(188)):(t=Object.keys(t).join(","),Error(S(268,t)));return t=Sg(e),t=t===null?null:t.stateNode,t};et.flushSync=function(t){return hr(t)};et.hydrate=function(t,e,n){if(!ma(e))throw Error(S(200));return ga(null,t,e,!0,n)};et.hydrateRoot=function(t,e,n){if(!Zd(t))throw Error(S(405));var r=n!=null&&n.hydratedSources||null,s=!1,i="",o=rv;if(n!=null&&(n.unstable_strictMode===!0&&(s=!0),n.identifierPrefix!==void 0&&(i=n.identifierPrefix),n.onRecoverableError!==void 0&&(o=n.onRecoverableError)),e=nv(e,null,t,1,n??null,s,!1,i,o),t[qt]=e.current,Ei(t),r)for(t=0;t<r.length;t++)n=r[t],s=n._getVersion,s=s(n._source),e.mutableSourceEagerHydrationData==null?e.mutableSourceEagerHydrationData=[n,s]:e.mutableSourceEagerHydrationData.push(n,s);return new pa(e)};et.render=function(t,e,n){if(!ma(e))throw Error(S(200));return ga(null,t,e,!1,n)};et.unmountComponentAtNode=function(t){if(!ma(t))throw Error(S(40));return t._reactRootContainer?(hr(function(){ga(null,null,t,!1,function(){t._reactRootContainer=null,t[qt]=null})}),!0):!1};et.unstable_batchedUpdates=Gd;et.unstable_renderSubtreeIntoContainer=function(t,e,n,r){if(!ma(n))throw Error(S(200));if(t==null||t._reactInternals===void 0)throw Error(S(38));return ga(t,e,n,!1,r)};et.version="18.3.1-next-f1338f8080-20240426";function sv(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(sv)}catch(t){console.error(t)}}sv(),sg.exports=et;var R1=sg.exports,pp=R1;Mc.createRoot=pp.createRoot,Mc.hydrateRoot=pp.hydrateRoot;/**
 * @remix-run/router v1.23.2
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Pi(){return Pi=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},Pi.apply(this,arguments)}var wn;(function(t){t.Pop="POP",t.Push="PUSH",t.Replace="REPLACE"})(wn||(wn={}));const mp="popstate";function P1(t){t===void 0&&(t={});function e(r,s){let{pathname:i,search:o,hash:a}=r.location;return Ru("",{pathname:i,search:o,hash:a},s.state&&s.state.usr||null,s.state&&s.state.key||"default")}function n(r,s){return typeof s=="string"?s:Nl(s)}return j1(e,n,null,t)}function ne(t,e){if(t===!1||t===null||typeof t>"u")throw new Error(e)}function eh(t,e){if(!t){typeof console<"u"&&console.warn(e);try{throw new Error(e)}catch{}}}function A1(){return Math.random().toString(36).substr(2,8)}function gp(t,e){return{usr:t.state,key:t.key,idx:e}}function Ru(t,e,n,r){return n===void 0&&(n=null),Pi({pathname:typeof t=="string"?t:t.pathname,search:"",hash:""},typeof e=="string"?Es(e):e,{state:n,key:e&&e.key||r||A1()})}function Nl(t){let{pathname:e="/",search:n="",hash:r=""}=t;return n&&n!=="?"&&(e+=n.charAt(0)==="?"?n:"?"+n),r&&r!=="#"&&(e+=r.charAt(0)==="#"?r:"#"+r),e}function Es(t){let e={};if(t){let n=t.indexOf("#");n>=0&&(e.hash=t.substr(n),t=t.substr(0,n));let r=t.indexOf("?");r>=0&&(e.search=t.substr(r),t=t.substr(0,r)),t&&(e.pathname=t)}return e}function j1(t,e,n,r){r===void 0&&(r={});let{window:s=document.defaultView,v5Compat:i=!1}=r,o=s.history,a=wn.Pop,l=null,c=h();c==null&&(c=0,o.replaceState(Pi({},o.state,{idx:c}),""));function h(){return(o.state||{idx:null}).idx}function d(){a=wn.Pop;let x=h(),y=x==null?null:x-c;c=x,l&&l({action:a,location:_.location,delta:y})}function f(x,y){a=wn.Push;let v=Ru(_.location,x,y);c=h()+1;let p=gp(v,c),E=_.createHref(v);try{o.pushState(p,"",E)}catch(C){if(C instanceof DOMException&&C.name==="DataCloneError")throw C;s.location.assign(E)}i&&l&&l({action:a,location:_.location,delta:1})}function m(x,y){a=wn.Replace;let v=Ru(_.location,x,y);c=h();let p=gp(v,c),E=_.createHref(v);o.replaceState(p,"",E),i&&l&&l({action:a,location:_.location,delta:0})}function g(x){let y=s.location.origin!=="null"?s.location.origin:s.location.href,v=typeof x=="string"?x:Nl(x);return v=v.replace(/ $/,"%20"),ne(y,"No window.location.(origin|href) available to create URL for href: "+v),new URL(v,y)}let _={get action(){return a},get location(){return t(s,o)},listen(x){if(l)throw new Error("A history only accepts one active listener");return s.addEventListener(mp,d),l=x,()=>{s.removeEventListener(mp,d),l=null}},createHref(x){return e(s,x)},createURL:g,encodeLocation(x){let y=g(x);return{pathname:y.pathname,search:y.search,hash:y.hash}},push:f,replace:m,go(x){return o.go(x)}};return _}var vp;(function(t){t.data="data",t.deferred="deferred",t.redirect="redirect",t.error="error"})(vp||(vp={}));function O1(t,e,n){return n===void 0&&(n="/"),L1(t,e,n)}function L1(t,e,n,r){let s=typeof e=="string"?Es(e):e,i=us(s.pathname||"/",n);if(i==null)return null;let o=iv(t);D1(o);let a=null;for(let l=0;a==null&&l<o.length;++l){let c=K1(i);a=H1(o[l],c)}return a}function iv(t,e,n,r){e===void 0&&(e=[]),n===void 0&&(n=[]),r===void 0&&(r="");let s=(i,o,a)=>{let l={relativePath:a===void 0?i.path||"":a,caseSensitive:i.caseSensitive===!0,childrenIndex:o,route:i};l.relativePath.startsWith("/")&&(ne(l.relativePath.startsWith(r),'Absolute route path "'+l.relativePath+'" nested under path '+('"'+r+'" is not valid. An absolute child route path ')+"must start with the combined path of all its parent routes."),l.relativePath=l.relativePath.slice(r.length));let c=Pn([r,l.relativePath]),h=n.concat(l);i.children&&i.children.length>0&&(ne(i.index!==!0,"Index routes must not have child routes. Please remove "+('all child routes from route path "'+c+'".')),iv(i.children,e,h,c)),!(i.path==null&&!i.index)&&e.push({path:c,score:W1(c,i.index),routesMeta:h})};return t.forEach((i,o)=>{var a;if(i.path===""||!((a=i.path)!=null&&a.includes("?")))s(i,o);else for(let l of ov(i.path))s(i,o,l)}),e}function ov(t){let e=t.split("/");if(e.length===0)return[];let[n,...r]=e,s=n.endsWith("?"),i=n.replace(/\?$/,"");if(r.length===0)return s?[i,""]:[i];let o=ov(r.join("/")),a=[];return a.push(...o.map(l=>l===""?i:[i,l].join("/"))),s&&a.push(...o),a.map(l=>t.startsWith("/")&&l===""?"/":l)}function D1(t){t.sort((e,n)=>e.score!==n.score?n.score-e.score:V1(e.routesMeta.map(r=>r.childrenIndex),n.routesMeta.map(r=>r.childrenIndex)))}const M1=/^:[\w-]+$/,F1=3,U1=2,z1=1,$1=10,B1=-2,yp=t=>t==="*";function W1(t,e){let n=t.split("/"),r=n.length;return n.some(yp)&&(r+=B1),e&&(r+=U1),n.filter(s=>!yp(s)).reduce((s,i)=>s+(M1.test(i)?F1:i===""?z1:$1),r)}function V1(t,e){return t.length===e.length&&t.slice(0,-1).every((r,s)=>r===e[s])?t[t.length-1]-e[e.length-1]:0}function H1(t,e,n){let{routesMeta:r}=t,s={},i="/",o=[];for(let a=0;a<r.length;++a){let l=r[a],c=a===r.length-1,h=i==="/"?e:e.slice(i.length)||"/",d=Pu({path:l.relativePath,caseSensitive:l.caseSensitive,end:c},h),f=l.route;if(!d)return null;Object.assign(s,d.params),o.push({params:s,pathname:Pn([i,d.pathname]),pathnameBase:J1(Pn([i,d.pathnameBase])),route:f}),d.pathnameBase!=="/"&&(i=Pn([i,d.pathnameBase]))}return o}function Pu(t,e){typeof t=="string"&&(t={path:t,caseSensitive:!1,end:!0});let[n,r]=G1(t.path,t.caseSensitive,t.end),s=e.match(n);if(!s)return null;let i=s[0],o=i.replace(/(.)\/+$/,"$1"),a=s.slice(1);return{params:r.reduce((c,h,d)=>{let{paramName:f,isOptional:m}=h;if(f==="*"){let _=a[d]||"";o=i.slice(0,i.length-_.length).replace(/(.)\/+$/,"$1")}const g=a[d];return m&&!g?c[f]=void 0:c[f]=(g||"").replace(/%2F/g,"/"),c},{}),pathname:i,pathnameBase:o,pattern:t}}function G1(t,e,n){e===void 0&&(e=!1),n===void 0&&(n=!0),eh(t==="*"||!t.endsWith("*")||t.endsWith("/*"),'Route path "'+t+'" will be treated as if it were '+('"'+t.replace(/\*$/,"/*")+'" because the `*` character must ')+"always follow a `/` in the pattern. To get rid of this warning, "+('please change the route path to "'+t.replace(/\*$/,"/*")+'".'));let r=[],s="^"+t.replace(/\/*\*?$/,"").replace(/^\/*/,"/").replace(/[\\.*+^${}|()[\]]/g,"\\$&").replace(/\/:([\w-]+)(\?)?/g,(o,a,l)=>(r.push({paramName:a,isOptional:l!=null}),l?"/?([^\\/]+)?":"/([^\\/]+)"));return t.endsWith("*")?(r.push({paramName:"*"}),s+=t==="*"||t==="/*"?"(.*)$":"(?:\\/(.+)|\\/*)$"):n?s+="\\/*$":t!==""&&t!=="/"&&(s+="(?:(?=\\/|$))"),[new RegExp(s,e?void 0:"i"),r]}function K1(t){try{return t.split("/").map(e=>decodeURIComponent(e).replace(/\//g,"%2F")).join("/")}catch(e){return eh(!1,'The URL path "'+t+'" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent '+("encoding ("+e+").")),t}}function us(t,e){if(e==="/")return t;if(!t.toLowerCase().startsWith(e.toLowerCase()))return null;let n=e.endsWith("/")?e.length-1:e.length,r=t.charAt(n);return r&&r!=="/"?null:t.slice(n)||"/"}const q1=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,Q1=t=>q1.test(t);function Y1(t,e){e===void 0&&(e="/");let{pathname:n,search:r="",hash:s=""}=typeof t=="string"?Es(t):t,i;if(n)if(Q1(n))i=n;else{if(n.includes("//")){let o=n;n=n.replace(/\/\/+/g,"/"),eh(!1,"Pathnames cannot have embedded double slashes - normalizing "+(o+" -> "+n))}n.startsWith("/")?i=_p(n.substring(1),"/"):i=_p(n,e)}else i=e;return{pathname:i,search:Z1(r),hash:eE(s)}}function _p(t,e){let n=e.replace(/\/+$/,"").split("/");return t.split("/").forEach(s=>{s===".."?n.length>1&&n.pop():s!=="."&&n.push(s)}),n.length>1?n.join("/"):"/"}function xc(t,e,n,r){return"Cannot include a '"+t+"' character in a manually specified "+("`to."+e+"` field ["+JSON.stringify(r)+"].  Please separate it out to the ")+("`to."+n+"` field. Alternatively you may provide the full path as ")+'a string in <Link to="..."> and the router will parse it for you.'}function X1(t){return t.filter((e,n)=>n===0||e.route.path&&e.route.path.length>0)}function th(t,e){let n=X1(t);return e?n.map((r,s)=>s===n.length-1?r.pathname:r.pathnameBase):n.map(r=>r.pathnameBase)}function nh(t,e,n,r){r===void 0&&(r=!1);let s;typeof t=="string"?s=Es(t):(s=Pi({},t),ne(!s.pathname||!s.pathname.includes("?"),xc("?","pathname","search",s)),ne(!s.pathname||!s.pathname.includes("#"),xc("#","pathname","hash",s)),ne(!s.search||!s.search.includes("#"),xc("#","search","hash",s)));let i=t===""||s.pathname==="",o=i?"/":s.pathname,a;if(o==null)a=n;else{let d=e.length-1;if(!r&&o.startsWith("..")){let f=o.split("/");for(;f[0]==="..";)f.shift(),d-=1;s.pathname=f.join("/")}a=d>=0?e[d]:"/"}let l=Y1(s,a),c=o&&o!=="/"&&o.endsWith("/"),h=(i||o===".")&&n.endsWith("/");return!l.pathname.endsWith("/")&&(c||h)&&(l.pathname+="/"),l}const Pn=t=>t.join("/").replace(/\/\/+/g,"/"),J1=t=>t.replace(/\/+$/,"").replace(/^\/*/,"/"),Z1=t=>!t||t==="?"?"":t.startsWith("?")?t:"?"+t,eE=t=>!t||t==="#"?"":t.startsWith("#")?t:"#"+t;function tE(t){return t!=null&&typeof t.status=="number"&&typeof t.statusText=="string"&&typeof t.internal=="boolean"&&"data"in t}const lv=["post","put","patch","delete"];new Set(lv);const nE=["get",...lv];new Set(nE);/**
 * React Router v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Ai(){return Ai=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},Ai.apply(this,arguments)}const va=w.createContext(null),av=w.createContext(null),sn=w.createContext(null),ya=w.createContext(null),on=w.createContext({outlet:null,matches:[],isDataRoute:!1}),cv=w.createContext(null);function rE(t,e){let{relative:n}=e===void 0?{}:e;Cs()||ne(!1);let{basename:r,navigator:s}=w.useContext(sn),{hash:i,pathname:o,search:a}=_a(t,{relative:n}),l=o;return r!=="/"&&(l=o==="/"?r:Pn([r,o])),s.createHref({pathname:l,search:a,hash:i})}function Cs(){return w.useContext(ya)!=null}function Vn(){return Cs()||ne(!1),w.useContext(ya).location}function uv(t){w.useContext(sn).static||w.useLayoutEffect(t)}function Hn(){let{isDataRoute:t}=w.useContext(on);return t?vE():sE()}function sE(){Cs()||ne(!1);let t=w.useContext(va),{basename:e,future:n,navigator:r}=w.useContext(sn),{matches:s}=w.useContext(on),{pathname:i}=Vn(),o=JSON.stringify(th(s,n.v7_relativeSplatPath)),a=w.useRef(!1);return uv(()=>{a.current=!0}),w.useCallback(function(c,h){if(h===void 0&&(h={}),!a.current)return;if(typeof c=="number"){r.go(c);return}let d=nh(c,JSON.parse(o),i,h.relative==="path");t==null&&e!=="/"&&(d.pathname=d.pathname==="/"?e:Pn([e,d.pathname])),(h.replace?r.replace:r.push)(d,h.state,h)},[e,r,o,i,t])}function iE(){let{matches:t}=w.useContext(on),e=t[t.length-1];return e?e.params:{}}function _a(t,e){let{relative:n}=e===void 0?{}:e,{future:r}=w.useContext(sn),{matches:s}=w.useContext(on),{pathname:i}=Vn(),o=JSON.stringify(th(s,r.v7_relativeSplatPath));return w.useMemo(()=>nh(t,JSON.parse(o),i,n==="path"),[t,o,i,n])}function oE(t,e){return lE(t,e)}function lE(t,e,n,r){Cs()||ne(!1);let{navigator:s}=w.useContext(sn),{matches:i}=w.useContext(on),o=i[i.length-1],a=o?o.params:{};o&&o.pathname;let l=o?o.pathnameBase:"/";o&&o.route;let c=Vn(),h;if(e){var d;let x=typeof e=="string"?Es(e):e;l==="/"||(d=x.pathname)!=null&&d.startsWith(l)||ne(!1),h=x}else h=c;let f=h.pathname||"/",m=f;if(l!=="/"){let x=l.replace(/^\//,"").split("/");m="/"+f.replace(/^\//,"").split("/").slice(x.length).join("/")}let g=O1(t,{pathname:m}),_=hE(g&&g.map(x=>Object.assign({},x,{params:Object.assign({},a,x.params),pathname:Pn([l,s.encodeLocation?s.encodeLocation(x.pathname).pathname:x.pathname]),pathnameBase:x.pathnameBase==="/"?l:Pn([l,s.encodeLocation?s.encodeLocation(x.pathnameBase).pathname:x.pathnameBase])})),i,n,r);return e&&_?w.createElement(ya.Provider,{value:{location:Ai({pathname:"/",search:"",hash:"",state:null,key:"default"},h),navigationType:wn.Pop}},_):_}function aE(){let t=gE(),e=tE(t)?t.status+" "+t.statusText:t instanceof Error?t.message:JSON.stringify(t),n=t instanceof Error?t.stack:null,s={padding:"0.5rem",backgroundColor:"rgba(200,200,200, 0.5)"};return w.createElement(w.Fragment,null,w.createElement("h2",null,"Unexpected Application Error!"),w.createElement("h3",{style:{fontStyle:"italic"}},e),n?w.createElement("pre",{style:s},n):null,null)}const cE=w.createElement(aE,null);class uE extends w.Component{constructor(e){super(e),this.state={location:e.location,revalidation:e.revalidation,error:e.error}}static getDerivedStateFromError(e){return{error:e}}static getDerivedStateFromProps(e,n){return n.location!==e.location||n.revalidation!=="idle"&&e.revalidation==="idle"?{error:e.error,location:e.location,revalidation:e.revalidation}:{error:e.error!==void 0?e.error:n.error,location:n.location,revalidation:e.revalidation||n.revalidation}}componentDidCatch(e,n){console.error("React Router caught the following error during render",e,n)}render(){return this.state.error!==void 0?w.createElement(on.Provider,{value:this.props.routeContext},w.createElement(cv.Provider,{value:this.state.error,children:this.props.component})):this.props.children}}function dE(t){let{routeContext:e,match:n,children:r}=t,s=w.useContext(va);return s&&s.static&&s.staticContext&&(n.route.errorElement||n.route.ErrorBoundary)&&(s.staticContext._deepestRenderedBoundaryId=n.route.id),w.createElement(on.Provider,{value:e},r)}function hE(t,e,n,r){var s;if(e===void 0&&(e=[]),n===void 0&&(n=null),r===void 0&&(r=null),t==null){var i;if(!n)return null;if(n.errors)t=n.matches;else if((i=r)!=null&&i.v7_partialHydration&&e.length===0&&!n.initialized&&n.matches.length>0)t=n.matches;else return null}let o=t,a=(s=n)==null?void 0:s.errors;if(a!=null){let h=o.findIndex(d=>d.route.id&&(a==null?void 0:a[d.route.id])!==void 0);h>=0||ne(!1),o=o.slice(0,Math.min(o.length,h+1))}let l=!1,c=-1;if(n&&r&&r.v7_partialHydration)for(let h=0;h<o.length;h++){let d=o[h];if((d.route.HydrateFallback||d.route.hydrateFallbackElement)&&(c=h),d.route.id){let{loaderData:f,errors:m}=n,g=d.route.loader&&f[d.route.id]===void 0&&(!m||m[d.route.id]===void 0);if(d.route.lazy||g){l=!0,c>=0?o=o.slice(0,c+1):o=[o[0]];break}}}return o.reduceRight((h,d,f)=>{let m,g=!1,_=null,x=null;n&&(m=a&&d.route.id?a[d.route.id]:void 0,_=d.route.errorElement||cE,l&&(c<0&&f===0?(yE("route-fallback"),g=!0,x=null):c===f&&(g=!0,x=d.route.hydrateFallbackElement||null)));let y=e.concat(o.slice(0,f+1)),v=()=>{let p;return m?p=_:g?p=x:d.route.Component?p=w.createElement(d.route.Component,null):d.route.element?p=d.route.element:p=h,w.createElement(dE,{match:d,routeContext:{outlet:h,matches:y,isDataRoute:n!=null},children:p})};return n&&(d.route.ErrorBoundary||d.route.errorElement||f===0)?w.createElement(uE,{location:n.location,revalidation:n.revalidation,component:_,error:m,children:v(),routeContext:{outlet:null,matches:y,isDataRoute:!0}}):v()},null)}var dv=function(t){return t.UseBlocker="useBlocker",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t}(dv||{}),hv=function(t){return t.UseBlocker="useBlocker",t.UseLoaderData="useLoaderData",t.UseActionData="useActionData",t.UseRouteError="useRouteError",t.UseNavigation="useNavigation",t.UseRouteLoaderData="useRouteLoaderData",t.UseMatches="useMatches",t.UseRevalidator="useRevalidator",t.UseNavigateStable="useNavigate",t.UseRouteId="useRouteId",t}(hv||{});function fE(t){let e=w.useContext(va);return e||ne(!1),e}function pE(t){let e=w.useContext(av);return e||ne(!1),e}function mE(t){let e=w.useContext(on);return e||ne(!1),e}function fv(t){let e=mE(),n=e.matches[e.matches.length-1];return n.route.id||ne(!1),n.route.id}function gE(){var t;let e=w.useContext(cv),n=pE(),r=fv();return e!==void 0?e:(t=n.errors)==null?void 0:t[r]}function vE(){let{router:t}=fE(dv.UseNavigateStable),e=fv(hv.UseNavigateStable),n=w.useRef(!1);return uv(()=>{n.current=!0}),w.useCallback(function(s,i){i===void 0&&(i={}),n.current&&(typeof s=="number"?t.navigate(s):t.navigate(s,Ai({fromRouteId:e},i)))},[t,e])}const xp={};function yE(t,e,n){xp[t]||(xp[t]=!0)}function _E(t,e){t==null||t.v7_startTransition,t==null||t.v7_relativeSplatPath}function xE(t){let{to:e,replace:n,state:r,relative:s}=t;Cs()||ne(!1);let{future:i,static:o}=w.useContext(sn),{matches:a}=w.useContext(on),{pathname:l}=Vn(),c=Hn(),h=nh(e,th(a,i.v7_relativeSplatPath),l,s==="path"),d=JSON.stringify(h);return w.useEffect(()=>c(JSON.parse(d),{replace:n,state:r,relative:s}),[c,d,s,n,r]),null}function Ct(t){ne(!1)}function wE(t){let{basename:e="/",children:n=null,location:r,navigationType:s=wn.Pop,navigator:i,static:o=!1,future:a}=t;Cs()&&ne(!1);let l=e.replace(/^\/*/,"/"),c=w.useMemo(()=>({basename:l,navigator:i,static:o,future:Ai({v7_relativeSplatPath:!1},a)}),[l,a,i,o]);typeof r=="string"&&(r=Es(r));let{pathname:h="/",search:d="",hash:f="",state:m=null,key:g="default"}=r,_=w.useMemo(()=>{let x=us(h,l);return x==null?null:{location:{pathname:x,search:d,hash:f,state:m,key:g},navigationType:s}},[l,h,d,f,m,g,s]);return _==null?null:w.createElement(sn.Provider,{value:c},w.createElement(ya.Provider,{children:n,value:_}))}function EE(t){let{children:e,location:n}=t;return oE(Au(e),n)}new Promise(()=>{});function Au(t,e){e===void 0&&(e=[]);let n=[];return w.Children.forEach(t,(r,s)=>{if(!w.isValidElement(r))return;let i=[...e,s];if(r.type===w.Fragment){n.push.apply(n,Au(r.props.children,i));return}r.type!==Ct&&ne(!1),!r.props.index||!r.props.children||ne(!1);let o={id:r.props.id||i.join("-"),caseSensitive:r.props.caseSensitive,element:r.props.element,Component:r.props.Component,index:r.props.index,path:r.props.path,loader:r.props.loader,action:r.props.action,errorElement:r.props.errorElement,ErrorBoundary:r.props.ErrorBoundary,hasErrorBoundary:r.props.ErrorBoundary!=null||r.props.errorElement!=null,shouldRevalidate:r.props.shouldRevalidate,handle:r.props.handle,lazy:r.props.lazy};r.props.children&&(o.children=Au(r.props.children,i)),n.push(o)}),n}/**
 * React Router DOM v6.30.3
 *
 * Copyright (c) Remix Software Inc.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE.md file in the root directory of this source tree.
 *
 * @license MIT
 */function Sl(){return Sl=Object.assign?Object.assign.bind():function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var r in n)Object.prototype.hasOwnProperty.call(n,r)&&(t[r]=n[r])}return t},Sl.apply(this,arguments)}function pv(t,e){if(t==null)return{};var n={},r=Object.keys(t),s,i;for(i=0;i<r.length;i++)s=r[i],!(e.indexOf(s)>=0)&&(n[s]=t[s]);return n}function CE(t){return!!(t.metaKey||t.altKey||t.ctrlKey||t.shiftKey)}function NE(t,e){return t.button===0&&(!e||e==="_self")&&!CE(t)}const SE=["onClick","relative","reloadDocument","replace","state","target","to","preventScrollReset","viewTransition"],kE=["aria-current","caseSensitive","className","end","style","to","viewTransition","children"],bE="6";try{window.__reactRouterVersion=bE}catch{}const IE=w.createContext({isTransitioning:!1}),TE="startTransition",wp=_x[TE];function RE(t){let{basename:e,children:n,future:r,window:s}=t,i=w.useRef();i.current==null&&(i.current=P1({window:s,v5Compat:!0}));let o=i.current,[a,l]=w.useState({action:o.action,location:o.location}),{v7_startTransition:c}=r||{},h=w.useCallback(d=>{c&&wp?wp(()=>l(d)):l(d)},[l,c]);return w.useLayoutEffect(()=>o.listen(h),[o,h]),w.useEffect(()=>_E(r),[r]),w.createElement(wE,{basename:e,children:n,location:a.location,navigationType:a.action,navigator:o,future:r})}const PE=typeof window<"u"&&typeof window.document<"u"&&typeof window.document.createElement<"u",AE=/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,X=w.forwardRef(function(e,n){let{onClick:r,relative:s,reloadDocument:i,replace:o,state:a,target:l,to:c,preventScrollReset:h,viewTransition:d}=e,f=pv(e,SE),{basename:m}=w.useContext(sn),g,_=!1;if(typeof c=="string"&&AE.test(c)&&(g=c,PE))try{let p=new URL(window.location.href),E=c.startsWith("//")?new URL(p.protocol+c):new URL(c),C=us(E.pathname,m);E.origin===p.origin&&C!=null?c=C+E.search+E.hash:_=!0}catch{}let x=rE(c,{relative:s}),y=LE(c,{replace:o,state:a,target:l,preventScrollReset:h,relative:s,viewTransition:d});function v(p){r&&r(p),p.defaultPrevented||y(p)}return w.createElement("a",Sl({},f,{href:g||x,onClick:_||i?r:v,ref:n,target:l}))}),jE=w.forwardRef(function(e,n){let{"aria-current":r="page",caseSensitive:s=!1,className:i="",end:o=!1,style:a,to:l,viewTransition:c,children:h}=e,d=pv(e,kE),f=_a(l,{relative:d.relative}),m=Vn(),g=w.useContext(av),{navigator:_,basename:x}=w.useContext(sn),y=g!=null&&DE(f)&&c===!0,v=_.encodeLocation?_.encodeLocation(f).pathname:f.pathname,p=m.pathname,E=g&&g.navigation&&g.navigation.location?g.navigation.location.pathname:null;s||(p=p.toLowerCase(),E=E?E.toLowerCase():null,v=v.toLowerCase()),E&&x&&(E=us(E,x)||E);const C=v!=="/"&&v.endsWith("/")?v.length-1:v.length;let k=p===v||!o&&p.startsWith(v)&&p.charAt(C)==="/",N=E!=null&&(E===v||!o&&E.startsWith(v)&&E.charAt(v.length)==="/"),b={isActive:k,isPending:N,isTransitioning:y},D=k?r:void 0,j;typeof i=="function"?j=i(b):j=[i,k?"active":null,N?"pending":null,y?"transitioning":null].filter(Boolean).join(" ");let qe=typeof a=="function"?a(b):a;return w.createElement(X,Sl({},d,{"aria-current":D,className:j,ref:n,style:qe,to:l,viewTransition:c}),typeof h=="function"?h(b):h)});var ju;(function(t){t.UseScrollRestoration="useScrollRestoration",t.UseSubmit="useSubmit",t.UseSubmitFetcher="useSubmitFetcher",t.UseFetcher="useFetcher",t.useViewTransitionState="useViewTransitionState"})(ju||(ju={}));var Ep;(function(t){t.UseFetcher="useFetcher",t.UseFetchers="useFetchers",t.UseScrollRestoration="useScrollRestoration"})(Ep||(Ep={}));function OE(t){let e=w.useContext(va);return e||ne(!1),e}function LE(t,e){let{target:n,replace:r,state:s,preventScrollReset:i,relative:o,viewTransition:a}=e===void 0?{}:e,l=Hn(),c=Vn(),h=_a(t,{relative:o});return w.useCallback(d=>{if(NE(d,n)){d.preventDefault();let f=r!==void 0?r:Nl(c)===Nl(h);l(t,{replace:f,state:s,preventScrollReset:i,relative:o,viewTransition:a})}},[c,l,h,r,s,n,t,i,o,a])}function DE(t,e){e===void 0&&(e={});let n=w.useContext(IE);n==null&&ne(!1);let{basename:r}=OE(ju.useViewTransitionState),s=_a(t,{relative:e.relative});if(!n.isTransitioning)return!1;let i=us(n.currentLocation.pathname,r)||n.currentLocation.pathname,o=us(n.nextLocation.pathname,r)||n.nextLocation.pathname;return Pu(s.pathname,o)!=null||Pu(s.pathname,i)!=null}let ME={data:""},FE=t=>{if(typeof window=="object"){let e=(t?t.querySelector("#_goober"):window._goober)||Object.assign(document.createElement("style"),{innerHTML:" ",id:"_goober"});return e.nonce=window.__nonce__,e.parentNode||(t||document.head).appendChild(e),e.firstChild}return t||ME},UE=/(?:([\u0080-\uFFFF\w-%@]+) *:? *([^{;]+?);|([^;}{]*?) *{)|(}\s*)/g,zE=/\/\*[^]*?\*\/|  +/g,Cp=/\n+/g,pn=(t,e)=>{let n="",r="",s="";for(let i in t){let o=t[i];i[0]=="@"?i[1]=="i"?n=i+" "+o+";":r+=i[1]=="f"?pn(o,i):i+"{"+pn(o,i[1]=="k"?"":e)+"}":typeof o=="object"?r+=pn(o,e?e.replace(/([^,])+/g,a=>i.replace(/([^,]*:\S+\([^)]*\))|([^,])+/g,l=>/&/.test(l)?l.replace(/&/g,a):a?a+" "+l:l)):i):o!=null&&(i=/^--/.test(i)?i:i.replace(/[A-Z]/g,"-$&").toLowerCase(),s+=pn.p?pn.p(i,o):i+":"+o+";")}return n+(e&&s?e+"{"+s+"}":s)+r},Lt={},mv=t=>{if(typeof t=="object"){let e="";for(let n in t)e+=n+mv(t[n]);return e}return t},$E=(t,e,n,r,s)=>{let i=mv(t),o=Lt[i]||(Lt[i]=(l=>{let c=0,h=11;for(;c<l.length;)h=101*h+l.charCodeAt(c++)>>>0;return"go"+h})(i));if(!Lt[o]){let l=i!==t?t:(c=>{let h,d,f=[{}];for(;h=UE.exec(c.replace(zE,""));)h[4]?f.shift():h[3]?(d=h[3].replace(Cp," ").trim(),f.unshift(f[0][d]=f[0][d]||{})):f[0][h[1]]=h[2].replace(Cp," ").trim();return f[0]})(t);Lt[o]=pn(s?{["@keyframes "+o]:l}:l,n?"":"."+o)}let a=n&&Lt.g?Lt.g:null;return n&&(Lt.g=Lt[o]),((l,c,h,d)=>{d?c.data=c.data.replace(d,l):c.data.indexOf(l)===-1&&(c.data=h?l+c.data:c.data+l)})(Lt[o],e,r,a),o},BE=(t,e,n)=>t.reduce((r,s,i)=>{let o=e[i];if(o&&o.call){let a=o(n),l=a&&a.props&&a.props.className||/^go/.test(a)&&a;o=l?"."+l:a&&typeof a=="object"?a.props?"":pn(a,""):a===!1?"":a}return r+s+(o??"")},"");function xa(t){let e=this||{},n=t.call?t(e.p):t;return $E(n.unshift?n.raw?BE(n,[].slice.call(arguments,1),e.p):n.reduce((r,s)=>Object.assign(r,s&&s.call?s(e.p):s),{}):n,FE(e.target),e.g,e.o,e.k)}let gv,Ou,Lu;xa.bind({g:1});let Xt=xa.bind({k:1});function WE(t,e,n,r){pn.p=e,gv=t,Ou=n,Lu=r}function Gn(t,e){let n=this||{};return function(){let r=arguments;function s(i,o){let a=Object.assign({},i),l=a.className||s.className;n.p=Object.assign({theme:Ou&&Ou()},a),n.o=/ *go\d+/.test(l),a.className=xa.apply(n,r)+(l?" "+l:"");let c=t;return t[0]&&(c=a.as||t,delete a.as),Lu&&c[0]&&Lu(a),gv(c,a)}return s}}var VE=t=>typeof t=="function",kl=(t,e)=>VE(t)?t(e):t,HE=(()=>{let t=0;return()=>(++t).toString()})(),vv=(()=>{let t;return()=>{if(t===void 0&&typeof window<"u"){let e=matchMedia("(prefers-reduced-motion: reduce)");t=!e||e.matches}return t}})(),GE=20,rh="default",yv=(t,e)=>{let{toastLimit:n}=t.settings;switch(e.type){case 0:return{...t,toasts:[e.toast,...t.toasts].slice(0,n)};case 1:return{...t,toasts:t.toasts.map(o=>o.id===e.toast.id?{...o,...e.toast}:o)};case 2:let{toast:r}=e;return yv(t,{type:t.toasts.find(o=>o.id===r.id)?1:0,toast:r});case 3:let{toastId:s}=e;return{...t,toasts:t.toasts.map(o=>o.id===s||s===void 0?{...o,dismissed:!0,visible:!1}:o)};case 4:return e.toastId===void 0?{...t,toasts:[]}:{...t,toasts:t.toasts.filter(o=>o.id!==e.toastId)};case 5:return{...t,pausedAt:e.time};case 6:let i=e.time-(t.pausedAt||0);return{...t,pausedAt:void 0,toasts:t.toasts.map(o=>({...o,pauseDuration:o.pauseDuration+i}))}}},qo=[],_v={toasts:[],pausedAt:void 0,settings:{toastLimit:GE}},kt={},xv=(t,e=rh)=>{kt[e]=yv(kt[e]||_v,t),qo.forEach(([n,r])=>{n===e&&r(kt[e])})},wv=t=>Object.keys(kt).forEach(e=>xv(t,e)),KE=t=>Object.keys(kt).find(e=>kt[e].toasts.some(n=>n.id===t)),wa=(t=rh)=>e=>{xv(e,t)},qE={blank:4e3,error:4e3,success:2e3,loading:1/0,custom:4e3},QE=(t={},e=rh)=>{let[n,r]=w.useState(kt[e]||_v),s=w.useRef(kt[e]);w.useEffect(()=>(s.current!==kt[e]&&r(kt[e]),qo.push([e,r]),()=>{let o=qo.findIndex(([a])=>a===e);o>-1&&qo.splice(o,1)}),[e]);let i=n.toasts.map(o=>{var a,l,c;return{...t,...t[o.type],...o,removeDelay:o.removeDelay||((a=t[o.type])==null?void 0:a.removeDelay)||(t==null?void 0:t.removeDelay),duration:o.duration||((l=t[o.type])==null?void 0:l.duration)||(t==null?void 0:t.duration)||qE[o.type],style:{...t.style,...(c=t[o.type])==null?void 0:c.style,...o.style}}});return{...n,toasts:i}},YE=(t,e="blank",n)=>({createdAt:Date.now(),visible:!0,dismissed:!1,type:e,ariaProps:{role:"status","aria-live":"polite"},message:t,pauseDuration:0,...n,id:(n==null?void 0:n.id)||HE()}),Xi=t=>(e,n)=>{let r=YE(e,t,n);return wa(r.toasterId||KE(r.id))({type:2,toast:r}),r.id},de=(t,e)=>Xi("blank")(t,e);de.error=Xi("error");de.success=Xi("success");de.loading=Xi("loading");de.custom=Xi("custom");de.dismiss=(t,e)=>{let n={type:3,toastId:t};e?wa(e)(n):wv(n)};de.dismissAll=t=>de.dismiss(void 0,t);de.remove=(t,e)=>{let n={type:4,toastId:t};e?wa(e)(n):wv(n)};de.removeAll=t=>de.remove(void 0,t);de.promise=(t,e,n)=>{let r=de.loading(e.loading,{...n,...n==null?void 0:n.loading});return typeof t=="function"&&(t=t()),t.then(s=>{let i=e.success?kl(e.success,s):void 0;return i?de.success(i,{id:r,...n,...n==null?void 0:n.success}):de.dismiss(r),s}).catch(s=>{let i=e.error?kl(e.error,s):void 0;i?de.error(i,{id:r,...n,...n==null?void 0:n.error}):de.dismiss(r)}),t};var XE=1e3,JE=(t,e="default")=>{let{toasts:n,pausedAt:r}=QE(t,e),s=w.useRef(new Map).current,i=w.useCallback((d,f=XE)=>{if(s.has(d))return;let m=setTimeout(()=>{s.delete(d),o({type:4,toastId:d})},f);s.set(d,m)},[]);w.useEffect(()=>{if(r)return;let d=Date.now(),f=n.map(m=>{if(m.duration===1/0)return;let g=(m.duration||0)+m.pauseDuration-(d-m.createdAt);if(g<0){m.visible&&de.dismiss(m.id);return}return setTimeout(()=>de.dismiss(m.id,e),g)});return()=>{f.forEach(m=>m&&clearTimeout(m))}},[n,r,e]);let o=w.useCallback(wa(e),[e]),a=w.useCallback(()=>{o({type:5,time:Date.now()})},[o]),l=w.useCallback((d,f)=>{o({type:1,toast:{id:d,height:f}})},[o]),c=w.useCallback(()=>{r&&o({type:6,time:Date.now()})},[r,o]),h=w.useCallback((d,f)=>{let{reverseOrder:m=!1,gutter:g=8,defaultPosition:_}=f||{},x=n.filter(p=>(p.position||_)===(d.position||_)&&p.height),y=x.findIndex(p=>p.id===d.id),v=x.filter((p,E)=>E<y&&p.visible).length;return x.filter(p=>p.visible).slice(...m?[v+1]:[0,v]).reduce((p,E)=>p+(E.height||0)+g,0)},[n]);return w.useEffect(()=>{n.forEach(d=>{if(d.dismissed)i(d.id,d.removeDelay);else{let f=s.get(d.id);f&&(clearTimeout(f),s.delete(d.id))}})},[n,i]),{toasts:n,handlers:{updateHeight:l,startPause:a,endPause:c,calculateOffset:h}}},ZE=Xt`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
 transform: scale(1) rotate(45deg);
  opacity: 1;
}`,eC=Xt`
from {
  transform: scale(0);
  opacity: 0;
}
to {
  transform: scale(1);
  opacity: 1;
}`,tC=Xt`
from {
  transform: scale(0) rotate(90deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(90deg);
	opacity: 1;
}`,nC=Gn("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${t=>t.primary||"#ff4b4b"};
  position: relative;
  transform: rotate(45deg);

  animation: ${ZE} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;

  &:after,
  &:before {
    content: '';
    animation: ${eC} 0.15s ease-out forwards;
    animation-delay: 150ms;
    position: absolute;
    border-radius: 3px;
    opacity: 0;
    background: ${t=>t.secondary||"#fff"};
    bottom: 9px;
    left: 4px;
    height: 2px;
    width: 12px;
  }

  &:before {
    animation: ${tC} 0.15s ease-out forwards;
    animation-delay: 180ms;
    transform: rotate(90deg);
  }
`,rC=Xt`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`,sC=Gn("div")`
  width: 12px;
  height: 12px;
  box-sizing: border-box;
  border: 2px solid;
  border-radius: 100%;
  border-color: ${t=>t.secondary||"#e0e0e0"};
  border-right-color: ${t=>t.primary||"#616161"};
  animation: ${rC} 1s linear infinite;
`,iC=Xt`
from {
  transform: scale(0) rotate(45deg);
	opacity: 0;
}
to {
  transform: scale(1) rotate(45deg);
	opacity: 1;
}`,oC=Xt`
0% {
	height: 0;
	width: 0;
	opacity: 0;
}
40% {
  height: 0;
	width: 6px;
	opacity: 1;
}
100% {
  opacity: 1;
  height: 10px;
}`,lC=Gn("div")`
  width: 20px;
  opacity: 0;
  height: 20px;
  border-radius: 10px;
  background: ${t=>t.primary||"#61d345"};
  position: relative;
  transform: rotate(45deg);

  animation: ${iC} 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
  animation-delay: 100ms;
  &:after {
    content: '';
    box-sizing: border-box;
    animation: ${oC} 0.2s ease-out forwards;
    opacity: 0;
    animation-delay: 200ms;
    position: absolute;
    border-right: 2px solid;
    border-bottom: 2px solid;
    border-color: ${t=>t.secondary||"#fff"};
    bottom: 6px;
    left: 6px;
    height: 10px;
    width: 6px;
  }
`,aC=Gn("div")`
  position: absolute;
`,cC=Gn("div")`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  min-width: 20px;
  min-height: 20px;
`,uC=Xt`
from {
  transform: scale(0.6);
  opacity: 0.4;
}
to {
  transform: scale(1);
  opacity: 1;
}`,dC=Gn("div")`
  position: relative;
  transform: scale(0.6);
  opacity: 0.4;
  min-width: 20px;
  animation: ${uC} 0.3s 0.12s cubic-bezier(0.175, 0.885, 0.32, 1.275)
    forwards;
`,hC=({toast:t})=>{let{icon:e,type:n,iconTheme:r}=t;return e!==void 0?typeof e=="string"?w.createElement(dC,null,e):e:n==="blank"?null:w.createElement(cC,null,w.createElement(sC,{...r}),n!=="loading"&&w.createElement(aC,null,n==="error"?w.createElement(nC,{...r}):w.createElement(lC,{...r})))},fC=t=>`
0% {transform: translate3d(0,${t*-200}%,0) scale(.6); opacity:.5;}
100% {transform: translate3d(0,0,0) scale(1); opacity:1;}
`,pC=t=>`
0% {transform: translate3d(0,0,-1px) scale(1); opacity:1;}
100% {transform: translate3d(0,${t*-150}%,-1px) scale(.6); opacity:0;}
`,mC="0%{opacity:0;} 100%{opacity:1;}",gC="0%{opacity:1;} 100%{opacity:0;}",vC=Gn("div")`
  display: flex;
  align-items: center;
  background: #fff;
  color: #363636;
  line-height: 1.3;
  will-change: transform;
  box-shadow: 0 3px 10px rgba(0, 0, 0, 0.1), 0 3px 3px rgba(0, 0, 0, 0.05);
  max-width: 350px;
  pointer-events: auto;
  padding: 8px 10px;
  border-radius: 8px;
`,yC=Gn("div")`
  display: flex;
  justify-content: center;
  margin: 4px 10px;
  color: inherit;
  flex: 1 1 auto;
  white-space: pre-line;
`,_C=(t,e)=>{let n=t.includes("top")?1:-1,[r,s]=vv()?[mC,gC]:[fC(n),pC(n)];return{animation:e?`${Xt(r)} 0.35s cubic-bezier(.21,1.02,.73,1) forwards`:`${Xt(s)} 0.4s forwards cubic-bezier(.06,.71,.55,1)`}},xC=w.memo(({toast:t,position:e,style:n,children:r})=>{let s=t.height?_C(t.position||e||"top-center",t.visible):{opacity:0},i=w.createElement(hC,{toast:t}),o=w.createElement(yC,{...t.ariaProps},kl(t.message,t));return w.createElement(vC,{className:t.className,style:{...s,...n,...t.style}},typeof r=="function"?r({icon:i,message:o}):w.createElement(w.Fragment,null,i,o))});WE(w.createElement);var wC=({id:t,className:e,style:n,onHeightUpdate:r,children:s})=>{let i=w.useCallback(o=>{if(o){let a=()=>{let l=o.getBoundingClientRect().height;r(t,l)};a(),new MutationObserver(a).observe(o,{subtree:!0,childList:!0,characterData:!0})}},[t,r]);return w.createElement("div",{ref:i,className:e,style:n},s)},EC=(t,e)=>{let n=t.includes("top"),r=n?{top:0}:{bottom:0},s=t.includes("center")?{justifyContent:"center"}:t.includes("right")?{justifyContent:"flex-end"}:{};return{left:0,right:0,display:"flex",position:"absolute",transition:vv()?void 0:"all 230ms cubic-bezier(.21,1.02,.73,1)",transform:`translateY(${e*(n?1:-1)}px)`,...r,...s}},CC=xa`
  z-index: 9999;
  > * {
    pointer-events: auto;
  }
`,Io=16,NC=({reverseOrder:t,position:e="top-center",toastOptions:n,gutter:r,children:s,toasterId:i,containerStyle:o,containerClassName:a})=>{let{toasts:l,handlers:c}=JE(n,i);return w.createElement("div",{"data-rht-toaster":i||"",style:{position:"fixed",zIndex:9999,top:Io,left:Io,right:Io,bottom:Io,pointerEvents:"none",...o},className:a,onMouseEnter:c.startPause,onMouseLeave:c.endPause},l.map(h=>{let d=h.position||e,f=c.calculateOffset(h,{reverseOrder:t,gutter:r,defaultPosition:e}),m=EC(d,f);return w.createElement(wC,{id:h.id,key:h.id,onHeightUpdate:c.updateHeight,className:h.visible?CC:"",style:m},h.type==="custom"?kl(h.message,h):s?s(h):w.createElement(xC,{toast:h,position:d}))}))},Ae=de,Np={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ev={NODE_ADMIN:!1,SDK_VERSION:"${JSCORE_VERSION}"};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const I=function(t,e){if(!t)throw Ns(e)},Ns=function(t){return new Error("Firebase Database ("+Ev.SDK_VERSION+") INTERNAL ASSERT FAILED: "+t)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cv=function(t){const e=[];let n=0;for(let r=0;r<t.length;r++){let s=t.charCodeAt(r);s<128?e[n++]=s:s<2048?(e[n++]=s>>6|192,e[n++]=s&63|128):(s&64512)===55296&&r+1<t.length&&(t.charCodeAt(r+1)&64512)===56320?(s=65536+((s&1023)<<10)+(t.charCodeAt(++r)&1023),e[n++]=s>>18|240,e[n++]=s>>12&63|128,e[n++]=s>>6&63|128,e[n++]=s&63|128):(e[n++]=s>>12|224,e[n++]=s>>6&63|128,e[n++]=s&63|128)}return e},SC=function(t){const e=[];let n=0,r=0;for(;n<t.length;){const s=t[n++];if(s<128)e[r++]=String.fromCharCode(s);else if(s>191&&s<224){const i=t[n++];e[r++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=t[n++],o=t[n++],a=t[n++],l=((s&7)<<18|(i&63)<<12|(o&63)<<6|a&63)-65536;e[r++]=String.fromCharCode(55296+(l>>10)),e[r++]=String.fromCharCode(56320+(l&1023))}else{const i=t[n++],o=t[n++];e[r++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},sh={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(t,e){if(!Array.isArray(t))throw Error("encodeByteArray takes an array as a parameter");this.init_();const n=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,r=[];for(let s=0;s<t.length;s+=3){const i=t[s],o=s+1<t.length,a=o?t[s+1]:0,l=s+2<t.length,c=l?t[s+2]:0,h=i>>2,d=(i&3)<<4|a>>4;let f=(a&15)<<2|c>>6,m=c&63;l||(m=64,o||(f=64)),r.push(n[h],n[d],n[f],n[m])}return r.join("")},encodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(t):this.encodeByteArray(Cv(t),e)},decodeString(t,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(t):SC(this.decodeStringToByteArray(t,e))},decodeStringToByteArray(t,e){this.init_();const n=e?this.charToByteMapWebSafe_:this.charToByteMap_,r=[];for(let s=0;s<t.length;){const i=n[t.charAt(s++)],a=s<t.length?n[t.charAt(s)]:0;++s;const c=s<t.length?n[t.charAt(s)]:64;++s;const d=s<t.length?n[t.charAt(s)]:64;if(++s,i==null||a==null||c==null||d==null)throw new kC;const f=i<<2|a>>4;if(r.push(f),c!==64){const m=a<<4&240|c>>2;if(r.push(m),d!==64){const g=c<<6&192|d;r.push(g)}}}return r},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let t=0;t<this.ENCODED_VALS.length;t++)this.byteToCharMap_[t]=this.ENCODED_VALS.charAt(t),this.charToByteMap_[this.byteToCharMap_[t]]=t,this.byteToCharMapWebSafe_[t]=this.ENCODED_VALS_WEBSAFE.charAt(t),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[t]]=t,t>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(t)]=t,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(t)]=t)}}};class kC extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const Nv=function(t){const e=Cv(t);return sh.encodeByteArray(e,!0)},bl=function(t){return Nv(t).replace(/\./g,"")},Il=function(t){try{return sh.decodeString(t,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function bC(t){return Sv(void 0,t)}function Sv(t,e){if(!(e instanceof Object))return e;switch(e.constructor){case Date:const n=e;return new Date(n.getTime());case Object:t===void 0&&(t={});break;case Array:t=[];break;default:return e}for(const n in e)!e.hasOwnProperty(n)||!IC(n)||(t[n]=Sv(t[n],e[n]));return t}function IC(t){return t!=="__proto__"}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function TC(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const RC=()=>TC().__FIREBASE_DEFAULTS__,PC=()=>{if(typeof process>"u"||typeof Np>"u")return;const t=Np.__FIREBASE_DEFAULTS__;if(t)return JSON.parse(t)},AC=()=>{if(typeof document>"u")return;let t;try{t=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=t&&Il(t[1]);return e&&JSON.parse(e)},ih=()=>{try{return RC()||PC()||AC()}catch(t){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${t}`);return}},kv=t=>{var e,n;return(n=(e=ih())===null||e===void 0?void 0:e.emulatorHosts)===null||n===void 0?void 0:n[t]},bv=t=>{const e=kv(t);if(!e)return;const n=e.lastIndexOf(":");if(n<=0||n+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const r=parseInt(e.substring(n+1),10);return e[0]==="["?[e.substring(1,n-1),r]:[e.substring(0,n),r]},Iv=()=>{var t;return(t=ih())===null||t===void 0?void 0:t.config},Tv=t=>{var e;return(e=ih())===null||e===void 0?void 0:e[`_${t}`]};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ji{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,n)=>{this.resolve=e,this.reject=n})}wrapCallback(e){return(n,r)=>{n?this.reject(n):this.resolve(r),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(n):e(n,r))}}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rv(t,e){if(t.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const n={alg:"none",type:"JWT"},r=e||"demo-project",s=t.iat||0,i=t.sub||t.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o=Object.assign({iss:`https://securetoken.google.com/${r}`,aud:r,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}}},t);return[bl(JSON.stringify(n)),bl(JSON.stringify(o)),""].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Le(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function oh(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(Le())}function jC(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function OC(){const t=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof t=="object"&&t.id!==void 0}function Pv(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function LC(){const t=Le();return t.indexOf("MSIE ")>=0||t.indexOf("Trident/")>=0}function DC(){return Ev.NODE_ADMIN===!0}function MC(){try{return typeof indexedDB=="object"}catch{return!1}}function FC(){return new Promise((t,e)=>{try{let n=!0;const r="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(r);s.onsuccess=()=>{s.result.close(),n||self.indexedDB.deleteDatabase(r),t(!0)},s.onupgradeneeded=()=>{n=!1},s.onerror=()=>{var i;e(((i=s.error)===null||i===void 0?void 0:i.message)||"")}}catch(n){e(n)}})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const UC="FirebaseError";class ln extends Error{constructor(e,n,r){super(n),this.code=e,this.customData=r,this.name=UC,Object.setPrototypeOf(this,ln.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,Zi.prototype.create)}}class Zi{constructor(e,n,r){this.service=e,this.serviceName=n,this.errors=r}create(e,...n){const r=n[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?zC(i,r):"Error",a=`${this.serviceName}: ${o} (${s}).`;return new ln(s,a,r)}}function zC(t,e){return t.replace($C,(n,r)=>{const s=e[r];return s!=null?String(s):`<${r}?>`})}const $C=/\{\$([^}]+)}/g;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ji(t){return JSON.parse(t)}function ye(t){return JSON.stringify(t)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Av=function(t){let e={},n={},r={},s="";try{const i=t.split(".");e=ji(Il(i[0])||""),n=ji(Il(i[1])||""),s=i[2],r=n.d||{},delete n.d}catch{}return{header:e,claims:n,data:r,signature:s}},BC=function(t){const e=Av(t),n=e.claims;return!!n&&typeof n=="object"&&n.hasOwnProperty("iat")},WC=function(t){const e=Av(t).claims;return typeof e=="object"&&e.admin===!0};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jt(t,e){return Object.prototype.hasOwnProperty.call(t,e)}function ds(t,e){if(Object.prototype.hasOwnProperty.call(t,e))return t[e]}function Du(t){for(const e in t)if(Object.prototype.hasOwnProperty.call(t,e))return!1;return!0}function Tl(t,e,n){const r={};for(const s in t)Object.prototype.hasOwnProperty.call(t,s)&&(r[s]=e.call(n,t[s],s,t));return r}function Rl(t,e){if(t===e)return!0;const n=Object.keys(t),r=Object.keys(e);for(const s of n){if(!r.includes(s))return!1;const i=t[s],o=e[s];if(Sp(i)&&Sp(o)){if(!Rl(i,o))return!1}else if(i!==o)return!1}for(const s of r)if(!n.includes(s))return!1;return!0}function Sp(t){return t!==null&&typeof t=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ss(t){const e=[];for(const[n,r]of Object.entries(t))Array.isArray(r)?r.forEach(s=>{e.push(encodeURIComponent(n)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(n)+"="+encodeURIComponent(r));return e.length?"&"+e.join("&"):""}function Ys(t){const e={};return t.replace(/^\?/,"").split("&").forEach(r=>{if(r){const[s,i]=r.split("=");e[decodeURIComponent(s)]=decodeURIComponent(i)}}),e}function Xs(t){const e=t.indexOf("?");if(!e)return"";const n=t.indexOf("#",e);return t.substring(e,n>0?n:void 0)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class VC{constructor(){this.chain_=[],this.buf_=[],this.W_=[],this.pad_=[],this.inbuf_=0,this.total_=0,this.blockSize=512/8,this.pad_[0]=128;for(let e=1;e<this.blockSize;++e)this.pad_[e]=0;this.reset()}reset(){this.chain_[0]=1732584193,this.chain_[1]=4023233417,this.chain_[2]=2562383102,this.chain_[3]=271733878,this.chain_[4]=3285377520,this.inbuf_=0,this.total_=0}compress_(e,n){n||(n=0);const r=this.W_;if(typeof e=="string")for(let d=0;d<16;d++)r[d]=e.charCodeAt(n)<<24|e.charCodeAt(n+1)<<16|e.charCodeAt(n+2)<<8|e.charCodeAt(n+3),n+=4;else for(let d=0;d<16;d++)r[d]=e[n]<<24|e[n+1]<<16|e[n+2]<<8|e[n+3],n+=4;for(let d=16;d<80;d++){const f=r[d-3]^r[d-8]^r[d-14]^r[d-16];r[d]=(f<<1|f>>>31)&4294967295}let s=this.chain_[0],i=this.chain_[1],o=this.chain_[2],a=this.chain_[3],l=this.chain_[4],c,h;for(let d=0;d<80;d++){d<40?d<20?(c=a^i&(o^a),h=1518500249):(c=i^o^a,h=1859775393):d<60?(c=i&o|a&(i|o),h=2400959708):(c=i^o^a,h=3395469782);const f=(s<<5|s>>>27)+c+l+h+r[d]&4294967295;l=a,a=o,o=(i<<30|i>>>2)&4294967295,i=s,s=f}this.chain_[0]=this.chain_[0]+s&4294967295,this.chain_[1]=this.chain_[1]+i&4294967295,this.chain_[2]=this.chain_[2]+o&4294967295,this.chain_[3]=this.chain_[3]+a&4294967295,this.chain_[4]=this.chain_[4]+l&4294967295}update(e,n){if(e==null)return;n===void 0&&(n=e.length);const r=n-this.blockSize;let s=0;const i=this.buf_;let o=this.inbuf_;for(;s<n;){if(o===0)for(;s<=r;)this.compress_(e,s),s+=this.blockSize;if(typeof e=="string"){for(;s<n;)if(i[o]=e.charCodeAt(s),++o,++s,o===this.blockSize){this.compress_(i),o=0;break}}else for(;s<n;)if(i[o]=e[s],++o,++s,o===this.blockSize){this.compress_(i),o=0;break}}this.inbuf_=o,this.total_+=n}digest(){const e=[];let n=this.total_*8;this.inbuf_<56?this.update(this.pad_,56-this.inbuf_):this.update(this.pad_,this.blockSize-(this.inbuf_-56));for(let s=this.blockSize-1;s>=56;s--)this.buf_[s]=n&255,n/=256;this.compress_(this.buf_);let r=0;for(let s=0;s<5;s++)for(let i=24;i>=0;i-=8)e[r]=this.chain_[s]>>i&255,++r;return e}}function HC(t,e){const n=new GC(t,e);return n.subscribe.bind(n)}class GC{constructor(e,n){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=n,this.task.then(()=>{e(this)}).catch(r=>{this.error(r)})}next(e){this.forEachObserver(n=>{n.next(e)})}error(e){this.forEachObserver(n=>{n.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,n,r){let s;if(e===void 0&&n===void 0&&r===void 0)throw new Error("Missing Observer.");KC(e,["next","error","complete"])?s=e:s={next:e,error:n,complete:r},s.next===void 0&&(s.next=wc),s.error===void 0&&(s.error=wc),s.complete===void 0&&(s.complete=wc);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let n=0;n<this.observers.length;n++)this.sendOne(n,e)}sendOne(e,n){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{n(this.observers[e])}catch(r){typeof console<"u"&&console.error&&console.error(r)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function KC(t,e){if(typeof t!="object"||t===null)return!1;for(const n of e)if(n in t&&typeof t[n]=="function")return!0;return!1}function wc(){}function Ea(t,e){return`${t} failed: ${e} argument `}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qC=function(t){const e=[];let n=0;for(let r=0;r<t.length;r++){let s=t.charCodeAt(r);if(s>=55296&&s<=56319){const i=s-55296;r++,I(r<t.length,"Surrogate pair missing trail surrogate.");const o=t.charCodeAt(r)-56320;s=65536+(i<<10)+o}s<128?e[n++]=s:s<2048?(e[n++]=s>>6|192,e[n++]=s&63|128):s<65536?(e[n++]=s>>12|224,e[n++]=s>>6&63|128,e[n++]=s&63|128):(e[n++]=s>>18|240,e[n++]=s>>12&63|128,e[n++]=s>>6&63|128,e[n++]=s&63|128)}return e},Ca=function(t){let e=0;for(let n=0;n<t.length;n++){const r=t.charCodeAt(n);r<128?e++:r<2048?e+=2:r>=55296&&r<=56319?(e+=4,n++):e+=3}return e};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Re(t){return t&&t._delegate?t._delegate:t}class Fn{constructor(e,n,r){this.name=e,this.instanceFactory=n,this.type=r,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const er="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class QC{constructor(e,n){this.name=e,this.container=n,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const n=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(n)){const r=new Ji;if(this.instancesDeferred.set(n,r),this.isInitialized(n)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:n});s&&r.resolve(s)}catch{}}return this.instancesDeferred.get(n).promise}getImmediate(e){var n;const r=this.normalizeInstanceIdentifier(e==null?void 0:e.identifier),s=(n=e==null?void 0:e.optional)!==null&&n!==void 0?n:!1;if(this.isInitialized(r)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:r})}catch(i){if(s)return null;throw i}else{if(s)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(XC(e))try{this.getOrInitializeService({instanceIdentifier:er})}catch{}for(const[n,r]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(n);try{const i=this.getOrInitializeService({instanceIdentifier:s});r.resolve(i)}catch{}}}}clearInstance(e=er){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(n=>"INTERNAL"in n).map(n=>n.INTERNAL.delete()),...e.filter(n=>"_delete"in n).map(n=>n._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=er){return this.instances.has(e)}getOptions(e=er){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:n={}}=e,r=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(r))throw Error(`${this.name}(${r}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:r,options:n});for(const[i,o]of this.instancesDeferred.entries()){const a=this.normalizeInstanceIdentifier(i);r===a&&o.resolve(s)}return s}onInit(e,n){var r;const s=this.normalizeInstanceIdentifier(n),i=(r=this.onInitCallbacks.get(s))!==null&&r!==void 0?r:new Set;i.add(e),this.onInitCallbacks.set(s,i);const o=this.instances.get(s);return o&&e(o,s),()=>{i.delete(e)}}invokeOnInitCallbacks(e,n){const r=this.onInitCallbacks.get(n);if(r)for(const s of r)try{s(e,n)}catch{}}getOrInitializeService({instanceIdentifier:e,options:n={}}){let r=this.instances.get(e);if(!r&&this.component&&(r=this.component.instanceFactory(this.container,{instanceIdentifier:YC(e),options:n}),this.instances.set(e,r),this.instancesOptions.set(e,n),this.invokeOnInitCallbacks(r,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,r)}catch{}return r||null}normalizeInstanceIdentifier(e=er){return this.component?this.component.multipleInstances?e:er:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function YC(t){return t===er?void 0:t}function XC(t){return t.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class JC{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const n=this.getProvider(e.name);if(n.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);n.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const n=new QC(e,this);return this.providers.set(e,n),n}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var H;(function(t){t[t.DEBUG=0]="DEBUG",t[t.VERBOSE=1]="VERBOSE",t[t.INFO=2]="INFO",t[t.WARN=3]="WARN",t[t.ERROR=4]="ERROR",t[t.SILENT=5]="SILENT"})(H||(H={}));const ZC={debug:H.DEBUG,verbose:H.VERBOSE,info:H.INFO,warn:H.WARN,error:H.ERROR,silent:H.SILENT},eN=H.INFO,tN={[H.DEBUG]:"log",[H.VERBOSE]:"log",[H.INFO]:"info",[H.WARN]:"warn",[H.ERROR]:"error"},nN=(t,e,...n)=>{if(e<t.logLevel)return;const r=new Date().toISOString(),s=tN[e];if(s)console[s](`[${r}]  ${t.name}:`,...n);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class lh{constructor(e){this.name=e,this._logLevel=eN,this._logHandler=nN,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in H))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?ZC[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,H.DEBUG,...e),this._logHandler(this,H.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,H.VERBOSE,...e),this._logHandler(this,H.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,H.INFO,...e),this._logHandler(this,H.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,H.WARN,...e),this._logHandler(this,H.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,H.ERROR,...e),this._logHandler(this,H.ERROR,...e)}}const rN=(t,e)=>e.some(n=>t instanceof n);let kp,bp;function sN(){return kp||(kp=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function iN(){return bp||(bp=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const jv=new WeakMap,Mu=new WeakMap,Ov=new WeakMap,Ec=new WeakMap,ah=new WeakMap;function oN(t){const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("success",i),t.removeEventListener("error",o)},i=()=>{n(An(t.result)),s()},o=()=>{r(t.error),s()};t.addEventListener("success",i),t.addEventListener("error",o)});return e.then(n=>{n instanceof IDBCursor&&jv.set(n,t)}).catch(()=>{}),ah.set(e,t),e}function lN(t){if(Mu.has(t))return;const e=new Promise((n,r)=>{const s=()=>{t.removeEventListener("complete",i),t.removeEventListener("error",o),t.removeEventListener("abort",o)},i=()=>{n(),s()},o=()=>{r(t.error||new DOMException("AbortError","AbortError")),s()};t.addEventListener("complete",i),t.addEventListener("error",o),t.addEventListener("abort",o)});Mu.set(t,e)}let Fu={get(t,e,n){if(t instanceof IDBTransaction){if(e==="done")return Mu.get(t);if(e==="objectStoreNames")return t.objectStoreNames||Ov.get(t);if(e==="store")return n.objectStoreNames[1]?void 0:n.objectStore(n.objectStoreNames[0])}return An(t[e])},set(t,e,n){return t[e]=n,!0},has(t,e){return t instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in t}};function aN(t){Fu=t(Fu)}function cN(t){return t===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...n){const r=t.call(Cc(this),e,...n);return Ov.set(r,e.sort?e.sort():[e]),An(r)}:iN().includes(t)?function(...e){return t.apply(Cc(this),e),An(jv.get(this))}:function(...e){return An(t.apply(Cc(this),e))}}function uN(t){return typeof t=="function"?cN(t):(t instanceof IDBTransaction&&lN(t),rN(t,sN())?new Proxy(t,Fu):t)}function An(t){if(t instanceof IDBRequest)return oN(t);if(Ec.has(t))return Ec.get(t);const e=uN(t);return e!==t&&(Ec.set(t,e),ah.set(e,t)),e}const Cc=t=>ah.get(t);function dN(t,e,{blocked:n,upgrade:r,blocking:s,terminated:i}={}){const o=indexedDB.open(t,e),a=An(o);return r&&o.addEventListener("upgradeneeded",l=>{r(An(o.result),l.oldVersion,l.newVersion,An(o.transaction),l)}),n&&o.addEventListener("blocked",l=>n(l.oldVersion,l.newVersion,l)),a.then(l=>{i&&l.addEventListener("close",()=>i()),s&&l.addEventListener("versionchange",c=>s(c.oldVersion,c.newVersion,c))}).catch(()=>{}),a}const hN=["get","getKey","getAll","getAllKeys","count"],fN=["put","add","delete","clear"],Nc=new Map;function Ip(t,e){if(!(t instanceof IDBDatabase&&!(e in t)&&typeof e=="string"))return;if(Nc.get(e))return Nc.get(e);const n=e.replace(/FromIndex$/,""),r=e!==n,s=fN.includes(n);if(!(n in(r?IDBIndex:IDBObjectStore).prototype)||!(s||hN.includes(n)))return;const i=async function(o,...a){const l=this.transaction(o,s?"readwrite":"readonly");let c=l.store;return r&&(c=c.index(a.shift())),(await Promise.all([c[n](...a),s&&l.done]))[0]};return Nc.set(e,i),i}aN(t=>({...t,get:(e,n,r)=>Ip(e,n)||t.get(e,n,r),has:(e,n)=>!!Ip(e,n)||t.has(e,n)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pN{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(n=>{if(mN(n)){const r=n.getImmediate();return`${r.library}/${r.version}`}else return null}).filter(n=>n).join(" ")}}function mN(t){const e=t.getComponent();return(e==null?void 0:e.type)==="VERSION"}const Uu="@firebase/app",Tp="0.10.13";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jt=new lh("@firebase/app"),gN="@firebase/app-compat",vN="@firebase/analytics-compat",yN="@firebase/analytics",_N="@firebase/app-check-compat",xN="@firebase/app-check",wN="@firebase/auth",EN="@firebase/auth-compat",CN="@firebase/database",NN="@firebase/data-connect",SN="@firebase/database-compat",kN="@firebase/functions",bN="@firebase/functions-compat",IN="@firebase/installations",TN="@firebase/installations-compat",RN="@firebase/messaging",PN="@firebase/messaging-compat",AN="@firebase/performance",jN="@firebase/performance-compat",ON="@firebase/remote-config",LN="@firebase/remote-config-compat",DN="@firebase/storage",MN="@firebase/storage-compat",FN="@firebase/firestore",UN="@firebase/vertexai-preview",zN="@firebase/firestore-compat",$N="firebase",BN="10.14.1";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zu="[DEFAULT]",WN={[Uu]:"fire-core",[gN]:"fire-core-compat",[yN]:"fire-analytics",[vN]:"fire-analytics-compat",[xN]:"fire-app-check",[_N]:"fire-app-check-compat",[wN]:"fire-auth",[EN]:"fire-auth-compat",[CN]:"fire-rtdb",[NN]:"fire-data-connect",[SN]:"fire-rtdb-compat",[kN]:"fire-fn",[bN]:"fire-fn-compat",[IN]:"fire-iid",[TN]:"fire-iid-compat",[RN]:"fire-fcm",[PN]:"fire-fcm-compat",[AN]:"fire-perf",[jN]:"fire-perf-compat",[ON]:"fire-rc",[LN]:"fire-rc-compat",[DN]:"fire-gcs",[MN]:"fire-gcs-compat",[FN]:"fire-fst",[zN]:"fire-fst-compat",[UN]:"fire-vertex","fire-js":"fire-js",[$N]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pl=new Map,VN=new Map,$u=new Map;function Rp(t,e){try{t.container.addComponent(e)}catch(n){Jt.debug(`Component ${e.name} failed to register with FirebaseApp ${t.name}`,n)}}function fr(t){const e=t.name;if($u.has(e))return Jt.debug(`There were multiple attempts to register component ${e}.`),!1;$u.set(e,t);for(const n of Pl.values())Rp(n,t);for(const n of VN.values())Rp(n,t);return!0}function Na(t,e){const n=t.container.getProvider("heartbeat").getImmediate({optional:!0});return n&&n.triggerHeartbeat(),t.container.getProvider(e)}function zt(t){return t.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const HN={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different options or config","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},jn=new Zi("app","Firebase",HN);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class GN{constructor(e,n,r){this._isDeleted=!1,this._options=Object.assign({},e),this._config=Object.assign({},n),this._name=n.name,this._automaticDataCollectionEnabled=n.automaticDataCollectionEnabled,this._container=r,this.container.addComponent(new Fn("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw jn.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Cr=BN;function Lv(t,e={}){let n=t;typeof e!="object"&&(e={name:e});const r=Object.assign({name:zu,automaticDataCollectionEnabled:!1},e),s=r.name;if(typeof s!="string"||!s)throw jn.create("bad-app-name",{appName:String(s)});if(n||(n=Iv()),!n)throw jn.create("no-options");const i=Pl.get(s);if(i){if(Rl(n,i.options)&&Rl(r,i.config))return i;throw jn.create("duplicate-app",{appName:s})}const o=new JC(s);for(const l of $u.values())o.addComponent(l);const a=new GN(n,r,o);return Pl.set(s,a),a}function ch(t=zu){const e=Pl.get(t);if(!e&&t===zu&&Iv())return Lv();if(!e)throw jn.create("no-app",{appName:t});return e}function Tt(t,e,n){var r;let s=(r=WN[t])!==null&&r!==void 0?r:t;n&&(s+=`-${n}`);const i=s.match(/\s|\//),o=e.match(/\s|\//);if(i||o){const a=[`Unable to register library "${s}" with version "${e}":`];i&&a.push(`library name "${s}" contains illegal characters (whitespace or "/")`),i&&o&&a.push("and"),o&&a.push(`version name "${e}" contains illegal characters (whitespace or "/")`),Jt.warn(a.join(" "));return}fr(new Fn(`${s}-version`,()=>({library:s,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const KN="firebase-heartbeat-database",qN=1,Oi="firebase-heartbeat-store";let Sc=null;function Dv(){return Sc||(Sc=dN(KN,qN,{upgrade:(t,e)=>{switch(e){case 0:try{t.createObjectStore(Oi)}catch(n){console.warn(n)}}}}).catch(t=>{throw jn.create("idb-open",{originalErrorMessage:t.message})})),Sc}async function QN(t){try{const n=(await Dv()).transaction(Oi),r=await n.objectStore(Oi).get(Mv(t));return await n.done,r}catch(e){if(e instanceof ln)Jt.warn(e.message);else{const n=jn.create("idb-get",{originalErrorMessage:e==null?void 0:e.message});Jt.warn(n.message)}}}async function Pp(t,e){try{const r=(await Dv()).transaction(Oi,"readwrite");await r.objectStore(Oi).put(e,Mv(t)),await r.done}catch(n){if(n instanceof ln)Jt.warn(n.message);else{const r=jn.create("idb-set",{originalErrorMessage:n==null?void 0:n.message});Jt.warn(r.message)}}}function Mv(t){return`${t.name}!${t.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const YN=1024,XN=30*24*60*60*1e3;class JN{constructor(e){this.container=e,this._heartbeatsCache=null;const n=this.container.getProvider("app").getImmediate();this._storage=new eS(n),this._heartbeatsCachePromise=this._storage.read().then(r=>(this._heartbeatsCache=r,r))}async triggerHeartbeat(){var e,n;try{const s=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),i=Ap();return((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,((n=this._heartbeatsCache)===null||n===void 0?void 0:n.heartbeats)==null)||this._heartbeatsCache.lastSentHeartbeatDate===i||this._heartbeatsCache.heartbeats.some(o=>o.date===i)?void 0:(this._heartbeatsCache.heartbeats.push({date:i,agent:s}),this._heartbeatsCache.heartbeats=this._heartbeatsCache.heartbeats.filter(o=>{const a=new Date(o.date).valueOf();return Date.now()-a<=XN}),this._storage.overwrite(this._heartbeatsCache))}catch(r){Jt.warn(r)}}async getHeartbeatsHeader(){var e;try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,((e=this._heartbeatsCache)===null||e===void 0?void 0:e.heartbeats)==null||this._heartbeatsCache.heartbeats.length===0)return"";const n=Ap(),{heartbeatsToSend:r,unsentEntries:s}=ZN(this._heartbeatsCache.heartbeats),i=bl(JSON.stringify({version:2,heartbeats:r}));return this._heartbeatsCache.lastSentHeartbeatDate=n,s.length>0?(this._heartbeatsCache.heartbeats=s,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),i}catch(n){return Jt.warn(n),""}}}function Ap(){return new Date().toISOString().substring(0,10)}function ZN(t,e=YN){const n=[];let r=t.slice();for(const s of t){const i=n.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),jp(n)>e){i.dates.pop();break}}else if(n.push({agent:s.agent,dates:[s.date]}),jp(n)>e){n.pop();break}r=r.slice(1)}return{heartbeatsToSend:n,unsentEntries:r}}class eS{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return MC()?FC().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const n=await QN(this.app);return n!=null&&n.heartbeats?n:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){var n;if(await this._canUseIndexedDBPromise){const s=await this.read();return Pp(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:s.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){var n;if(await this._canUseIndexedDBPromise){const s=await this.read();return Pp(this.app,{lastSentHeartbeatDate:(n=e.lastSentHeartbeatDate)!==null&&n!==void 0?n:s.lastSentHeartbeatDate,heartbeats:[...s.heartbeats,...e.heartbeats]})}else return}}function jp(t){return bl(JSON.stringify({version:2,heartbeats:t})).length}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tS(t){fr(new Fn("platform-logger",e=>new pN(e),"PRIVATE")),fr(new Fn("heartbeat",e=>new JN(e),"PRIVATE")),Tt(Uu,Tp,t),Tt(Uu,Tp,"esm2017"),Tt("fire-js","")}tS("");function uh(t,e){var n={};for(var r in t)Object.prototype.hasOwnProperty.call(t,r)&&e.indexOf(r)<0&&(n[r]=t[r]);if(t!=null&&typeof Object.getOwnPropertySymbols=="function")for(var s=0,r=Object.getOwnPropertySymbols(t);s<r.length;s++)e.indexOf(r[s])<0&&Object.prototype.propertyIsEnumerable.call(t,r[s])&&(n[r[s]]=t[r[s]]);return n}function Fv(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const nS=Fv,Uv=new Zi("auth","Firebase",Fv());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Al=new lh("@firebase/auth");function rS(t,...e){Al.logLevel<=H.WARN&&Al.warn(`Auth (${Cr}): ${t}`,...e)}function Qo(t,...e){Al.logLevel<=H.ERROR&&Al.error(`Auth (${Cr}): ${t}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function xt(t,...e){throw dh(t,...e)}function Rt(t,...e){return dh(t,...e)}function zv(t,e,n){const r=Object.assign(Object.assign({},nS()),{[e]:n});return new Zi("auth","Firebase",r).create(e,{appName:t.name})}function On(t){return zv(t,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function dh(t,...e){if(typeof t!="string"){const n=e[0],r=[...e.slice(1)];return r[0]&&(r[0].appName=t.name),t._errorFactory.create(n,...r)}return Uv.create(t,...e)}function P(t,e,...n){if(!t)throw dh(e,...n)}function $t(t){const e="INTERNAL ASSERTION FAILED: "+t;throw Qo(e),new Error(e)}function Zt(t,e){t||$t(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Bu(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.href)||""}function sS(){return Op()==="http:"||Op()==="https:"}function Op(){var t;return typeof self<"u"&&((t=self.location)===null||t===void 0?void 0:t.protocol)||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function iS(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(sS()||OC()||"connection"in navigator)?navigator.onLine:!0}function oS(){if(typeof navigator>"u")return null;const t=navigator;return t.languages&&t.languages[0]||t.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eo{constructor(e,n){this.shortDelay=e,this.longDelay=n,Zt(n>e,"Short delay should be less than long delay!"),this.isMobile=oh()||Pv()}get(){return iS()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hh(t,e){Zt(t.emulator,"Emulator should always be set here");const{url:n}=t.emulator;return e?`${n}${e.startsWith("/")?e.slice(1):e}`:n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $v{static initialize(e,n,r){this.fetchImpl=e,n&&(this.headersImpl=n),r&&(this.responseImpl=r)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;$t("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;$t("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;$t("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lS={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const aS=new eo(3e4,6e4);function Nr(t,e){return t.tenantId&&!e.tenantId?Object.assign(Object.assign({},e),{tenantId:t.tenantId}):e}async function Kn(t,e,n,r,s={}){return Bv(t,s,async()=>{let i={},o={};r&&(e==="GET"?o=r:i={body:JSON.stringify(r)});const a=Ss(Object.assign({key:t.config.apiKey},o)).slice(1),l=await t._getAdditionalHeaders();l["Content-Type"]="application/json",t.languageCode&&(l["X-Firebase-Locale"]=t.languageCode);const c=Object.assign({method:e,headers:l},i);return jC()||(c.referrerPolicy="no-referrer"),$v.fetch()(Wv(t,t.config.apiHost,n,a),c)})}async function Bv(t,e,n){t._canInitEmulator=!1;const r=Object.assign(Object.assign({},lS),e);try{const s=new uS(t),i=await Promise.race([n(),s.promise]);s.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw To(t,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const a=i.ok?o.errorMessage:o.error.message,[l,c]=a.split(" : ");if(l==="FEDERATED_USER_ID_ALREADY_LINKED")throw To(t,"credential-already-in-use",o);if(l==="EMAIL_EXISTS")throw To(t,"email-already-in-use",o);if(l==="USER_DISABLED")throw To(t,"user-disabled",o);const h=r[l]||l.toLowerCase().replace(/[_\s]+/g,"-");if(c)throw zv(t,h,c);xt(t,h)}}catch(s){if(s instanceof ln)throw s;xt(t,"network-request-failed",{message:String(s)})}}async function Sa(t,e,n,r,s={}){const i=await Kn(t,e,n,r,s);return"mfaPendingCredential"in i&&xt(t,"multi-factor-auth-required",{_serverResponse:i}),i}function Wv(t,e,n,r){const s=`${e}${n}?${r}`;return t.config.emulator?hh(t.config,s):`${t.config.apiScheme}://${s}`}function cS(t){switch(t){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}class uS{constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((n,r)=>{this.timer=setTimeout(()=>r(Rt(this.auth,"network-request-failed")),aS.get())})}clearNetworkTimeout(){clearTimeout(this.timer)}}function To(t,e,n){const r={appName:t.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);const s=Rt(t,e,r);return s.customData._tokenResponse=n,s}function Lp(t){return t!==void 0&&t.enterprise!==void 0}class dS{constructor(e){if(this.siteKey="",this.recaptchaEnforcementState=[],e.recaptchaKey===void 0)throw new Error("recaptchaKey undefined");this.siteKey=e.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=e.recaptchaEnforcementState}getProviderEnforcementState(e){if(!this.recaptchaEnforcementState||this.recaptchaEnforcementState.length===0)return null;for(const n of this.recaptchaEnforcementState)if(n.provider&&n.provider===e)return cS(n.enforcementState);return null}isProviderEnabled(e){return this.getProviderEnforcementState(e)==="ENFORCE"||this.getProviderEnforcementState(e)==="AUDIT"}}async function hS(t,e){return Kn(t,"GET","/v2/recaptchaConfig",Nr(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function fS(t,e){return Kn(t,"POST","/v1/accounts:delete",e)}async function Vv(t,e){return Kn(t,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ai(t){if(t)try{const e=new Date(Number(t));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function pS(t,e=!1){const n=Re(t),r=await n.getIdToken(e),s=fh(r);P(s&&s.exp&&s.auth_time&&s.iat,n.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,o=i==null?void 0:i.sign_in_provider;return{claims:s,token:r,authTime:ai(kc(s.auth_time)),issuedAtTime:ai(kc(s.iat)),expirationTime:ai(kc(s.exp)),signInProvider:o||null,signInSecondFactor:(i==null?void 0:i.sign_in_second_factor)||null}}function kc(t){return Number(t)*1e3}function fh(t){const[e,n,r]=t.split(".");if(e===void 0||n===void 0||r===void 0)return Qo("JWT malformed, contained fewer than 3 sections"),null;try{const s=Il(n);return s?JSON.parse(s):(Qo("Failed to decode base64 JWT payload"),null)}catch(s){return Qo("Caught error parsing JWT payload as JSON",s==null?void 0:s.toString()),null}}function Dp(t){const e=fh(t);return P(e,"internal-error"),P(typeof e.exp<"u","internal-error"),P(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Li(t,e,n=!1){if(n)return e;try{return await e}catch(r){throw r instanceof ln&&mS(r)&&t.auth.currentUser===t&&await t.auth.signOut(),r}}function mS({code:t}){return t==="auth/user-disabled"||t==="auth/user-token-expired"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gS{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}_start(){this.isRunning||(this.isRunning=!0,this.schedule())}_stop(){this.isRunning&&(this.isRunning=!1,this.timerId!==null&&clearTimeout(this.timerId))}getInterval(e){var n;if(e){const r=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),r}else{this.errorBackoff=3e4;const s=((n=this.user.stsTokenManager.expirationTime)!==null&&n!==void 0?n:0)-Date.now()-3e5;return Math.max(0,s)}}schedule(e=!1){if(!this.isRunning)return;const n=this.getInterval(e);this.timerId=setTimeout(async()=>{await this.iteration()},n)}async iteration(){try{await this.user.getIdToken(!0)}catch(e){(e==null?void 0:e.code)==="auth/network-request-failed"&&this.schedule(!0);return}this.schedule()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wu{constructor(e,n){this.createdAt=e,this.lastLoginAt=n,this._initializeTime()}_initializeTime(){this.lastSignInTime=ai(this.lastLoginAt),this.creationTime=ai(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function jl(t){var e;const n=t.auth,r=await t.getIdToken(),s=await Li(t,Vv(n,{idToken:r}));P(s==null?void 0:s.users.length,n,"internal-error");const i=s.users[0];t._notifyReloadListener(i);const o=!((e=i.providerUserInfo)===null||e===void 0)&&e.length?Hv(i.providerUserInfo):[],a=yS(t.providerData,o),l=t.isAnonymous,c=!(t.email&&i.passwordHash)&&!(a!=null&&a.length),h=l?c:!1,d={uid:i.localId,displayName:i.displayName||null,photoURL:i.photoUrl||null,email:i.email||null,emailVerified:i.emailVerified||!1,phoneNumber:i.phoneNumber||null,tenantId:i.tenantId||null,providerData:a,metadata:new Wu(i.createdAt,i.lastLoginAt),isAnonymous:h};Object.assign(t,d)}async function vS(t){const e=Re(t);await jl(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function yS(t,e){return[...t.filter(r=>!e.some(s=>s.providerId===r.providerId)),...e]}function Hv(t){return t.map(e=>{var{providerId:n}=e,r=uh(e,["providerId"]);return{providerId:n,uid:r.rawId||"",displayName:r.displayName||null,email:r.email||null,phoneNumber:r.phoneNumber||null,photoURL:r.photoUrl||null}})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _S(t,e){const n=await Bv(t,{},async()=>{const r=Ss({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=t.config,o=Wv(t,s,"/v1/token",`key=${i}`),a=await t._getAdditionalHeaders();return a["Content-Type"]="application/x-www-form-urlencoded",$v.fetch()(o,{method:"POST",headers:a,body:r})});return{accessToken:n.access_token,expiresIn:n.expires_in,refreshToken:n.refresh_token}}async function xS(t,e){return Kn(t,"POST","/v2/accounts:revokeToken",Nr(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yr{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}updateFromServerResponse(e){P(e.idToken,"internal-error"),P(typeof e.idToken<"u","internal-error"),P(typeof e.refreshToken<"u","internal-error");const n="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):Dp(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,n)}updateFromIdToken(e){P(e.length!==0,"internal-error");const n=Dp(e);this.updateTokensAndExpiration(e,null,n)}async getToken(e,n=!1){return!n&&this.accessToken&&!this.isExpired?this.accessToken:(P(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,n){const{accessToken:r,refreshToken:s,expiresIn:i}=await _S(e,n);this.updateTokensAndExpiration(r,s,Number(i))}updateTokensAndExpiration(e,n,r){this.refreshToken=n||null,this.accessToken=e||null,this.expirationTime=Date.now()+r*1e3}static fromJSON(e,n){const{refreshToken:r,accessToken:s,expirationTime:i}=n,o=new Yr;return r&&(P(typeof r=="string","internal-error",{appName:e}),o.refreshToken=r),s&&(P(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(P(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Yr,this.toJSON())}_performRefresh(){return $t("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function cn(t,e){P(typeof t=="string"||typeof t>"u","internal-error",{appName:e})}class Bt{constructor(e){var{uid:n,auth:r,stsTokenManager:s}=e,i=uh(e,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new gS(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=n,this.auth=r,this.stsTokenManager=s,this.accessToken=s.accessToken,this.displayName=i.displayName||null,this.email=i.email||null,this.emailVerified=i.emailVerified||!1,this.phoneNumber=i.phoneNumber||null,this.photoURL=i.photoURL||null,this.isAnonymous=i.isAnonymous||!1,this.tenantId=i.tenantId||null,this.providerData=i.providerData?[...i.providerData]:[],this.metadata=new Wu(i.createdAt||void 0,i.lastLoginAt||void 0)}async getIdToken(e){const n=await Li(this,this.stsTokenManager.getToken(this.auth,e));return P(n,this.auth,"internal-error"),this.accessToken!==n&&(this.accessToken=n,await this.auth._persistUserIfCurrent(this),this.auth._notifyListenersIfCurrent(this)),n}getIdTokenResult(e){return pS(this,e)}reload(){return vS(this)}_assign(e){this!==e&&(P(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(n=>Object.assign({},n)),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}_clone(e){const n=new Bt(Object.assign(Object.assign({},this),{auth:e,stsTokenManager:this.stsTokenManager._clone()}));return n.metadata._copy(this.metadata),n}_onReload(e){P(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,n=!1){let r=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),r=!0),n&&await jl(this),await this.auth._persistUserIfCurrent(this),r&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(zt(this.auth.app))return Promise.reject(On(this.auth));const e=await this.getIdToken();return await Li(this,fS(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>Object.assign({},e)),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,n){var r,s,i,o,a,l,c,h;const d=(r=n.displayName)!==null&&r!==void 0?r:void 0,f=(s=n.email)!==null&&s!==void 0?s:void 0,m=(i=n.phoneNumber)!==null&&i!==void 0?i:void 0,g=(o=n.photoURL)!==null&&o!==void 0?o:void 0,_=(a=n.tenantId)!==null&&a!==void 0?a:void 0,x=(l=n._redirectEventId)!==null&&l!==void 0?l:void 0,y=(c=n.createdAt)!==null&&c!==void 0?c:void 0,v=(h=n.lastLoginAt)!==null&&h!==void 0?h:void 0,{uid:p,emailVerified:E,isAnonymous:C,providerData:k,stsTokenManager:N}=n;P(p&&N,e,"internal-error");const b=Yr.fromJSON(this.name,N);P(typeof p=="string",e,"internal-error"),cn(d,e.name),cn(f,e.name),P(typeof E=="boolean",e,"internal-error"),P(typeof C=="boolean",e,"internal-error"),cn(m,e.name),cn(g,e.name),cn(_,e.name),cn(x,e.name),cn(y,e.name),cn(v,e.name);const D=new Bt({uid:p,auth:e,email:f,emailVerified:E,displayName:d,isAnonymous:C,photoURL:g,phoneNumber:m,tenantId:_,stsTokenManager:b,createdAt:y,lastLoginAt:v});return k&&Array.isArray(k)&&(D.providerData=k.map(j=>Object.assign({},j))),x&&(D._redirectEventId=x),D}static async _fromIdTokenResponse(e,n,r=!1){const s=new Yr;s.updateFromServerResponse(n);const i=new Bt({uid:n.localId,auth:e,stsTokenManager:s,isAnonymous:r});return await jl(i),i}static async _fromGetAccountInfoResponse(e,n,r){const s=n.users[0];P(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?Hv(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!(i!=null&&i.length),a=new Yr;a.updateFromIdToken(r);const l=new Bt({uid:s.localId,auth:e,stsTokenManager:a,isAnonymous:o}),c={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new Wu(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!(i!=null&&i.length)};return Object.assign(l,c),l}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Mp=new Map;function Wt(t){Zt(t instanceof Function,"Expected a class definition");let e=Mp.get(t);return e?(Zt(e instanceof t,"Instance stored in cache mismatched with class"),e):(e=new t,Mp.set(t,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gv{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,n){this.storage[e]=n}async _get(e){const n=this.storage[e];return n===void 0?null:n}async _remove(e){delete this.storage[e]}_addListener(e,n){}_removeListener(e,n){}}Gv.type="NONE";const Fp=Gv;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yo(t,e,n){return`firebase:${t}:${e}:${n}`}class Xr{constructor(e,n,r){this.persistence=e,this.auth=n,this.userKey=r;const{config:s,name:i}=this.auth;this.fullUserKey=Yo(this.userKey,s.apiKey,i),this.fullPersistenceKey=Yo("persistence",s.apiKey,i),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}setCurrentUser(e){return this.persistence._set(this.fullUserKey,e.toJSON())}async getCurrentUser(){const e=await this.persistence._get(this.fullUserKey);return e?Bt._fromJSON(this.auth,e):null}removeCurrentUser(){return this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;const n=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,n)return this.setCurrentUser(n)}delete(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}static async create(e,n,r="authUser"){if(!n.length)return new Xr(Wt(Fp),e,r);const s=(await Promise.all(n.map(async c=>{if(await c._isAvailable())return c}))).filter(c=>c);let i=s[0]||Wt(Fp);const o=Yo(r,e.config.apiKey,e.name);let a=null;for(const c of n)try{const h=await c._get(o);if(h){const d=Bt._fromJSON(e,h);c!==i&&(a=d),i=c;break}}catch{}const l=s.filter(c=>c._shouldAllowMigration);return!i._shouldAllowMigration||!l.length?new Xr(i,e,r):(i=l[0],a&&await i._set(o,a.toJSON()),await Promise.all(n.map(async c=>{if(c!==i)try{await c._remove(o)}catch{}})),new Xr(i,e,r))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Up(t){const e=t.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Yv(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Kv(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(Jv(e))return"Blackberry";if(Zv(e))return"Webos";if(qv(e))return"Safari";if((e.includes("chrome/")||Qv(e))&&!e.includes("edge/"))return"Chrome";if(Xv(e))return"Android";{const n=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,r=t.match(n);if((r==null?void 0:r.length)===2)return r[1]}return"Other"}function Kv(t=Le()){return/firefox\//i.test(t)}function qv(t=Le()){const e=t.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Qv(t=Le()){return/crios\//i.test(t)}function Yv(t=Le()){return/iemobile/i.test(t)}function Xv(t=Le()){return/android/i.test(t)}function Jv(t=Le()){return/blackberry/i.test(t)}function Zv(t=Le()){return/webos/i.test(t)}function ph(t=Le()){return/iphone|ipad|ipod/i.test(t)||/macintosh/i.test(t)&&/mobile/i.test(t)}function wS(t=Le()){var e;return ph(t)&&!!(!((e=window.navigator)===null||e===void 0)&&e.standalone)}function ES(){return LC()&&document.documentMode===10}function ey(t=Le()){return ph(t)||Xv(t)||Zv(t)||Jv(t)||/windows phone/i.test(t)||Yv(t)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ty(t,e=[]){let n;switch(t){case"Browser":n=Up(Le());break;case"Worker":n=`${Up(Le())}-${t}`;break;default:n=t}const r=e.length?e.join(","):"FirebaseCore-web";return`${n}/JsCore/${Cr}/${r}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class CS{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,n){const r=i=>new Promise((o,a)=>{try{const l=e(i);o(l)}catch(l){a(l)}});r.onAbort=n,this.queue.push(r);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const n=[];try{for(const r of this.queue)await r(e),r.onAbort&&n.push(r.onAbort)}catch(r){n.reverse();for(const s of n)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:r==null?void 0:r.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function NS(t,e={}){return Kn(t,"GET","/v2/passwordPolicy",Nr(t,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const SS=6;class kS{constructor(e){var n,r,s,i;const o=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=(n=o.minPasswordLength)!==null&&n!==void 0?n:SS,o.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=o.maxPasswordLength),o.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=o.containsLowercaseCharacter),o.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=o.containsUppercaseCharacter),o.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=o.containsNumericCharacter),o.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=o.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=(s=(r=e.allowedNonAlphanumericCharacters)===null||r===void 0?void 0:r.join(""))!==null&&s!==void 0?s:"",this.forceUpgradeOnSignin=(i=e.forceUpgradeOnSignin)!==null&&i!==void 0?i:!1,this.schemaVersion=e.schemaVersion}validatePassword(e){var n,r,s,i,o,a;const l={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,l),this.validatePasswordCharacterOptions(e,l),l.isValid&&(l.isValid=(n=l.meetsMinPasswordLength)!==null&&n!==void 0?n:!0),l.isValid&&(l.isValid=(r=l.meetsMaxPasswordLength)!==null&&r!==void 0?r:!0),l.isValid&&(l.isValid=(s=l.containsLowercaseLetter)!==null&&s!==void 0?s:!0),l.isValid&&(l.isValid=(i=l.containsUppercaseLetter)!==null&&i!==void 0?i:!0),l.isValid&&(l.isValid=(o=l.containsNumericCharacter)!==null&&o!==void 0?o:!0),l.isValid&&(l.isValid=(a=l.containsNonAlphanumericCharacter)!==null&&a!==void 0?a:!0),l}validatePasswordLengthOptions(e,n){const r=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;r&&(n.meetsMinPasswordLength=e.length>=r),s&&(n.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,n){this.updatePasswordCharacterOptionsStatuses(n,!1,!1,!1,!1);let r;for(let s=0;s<e.length;s++)r=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(n,r>="a"&&r<="z",r>="A"&&r<="Z",r>="0"&&r<="9",this.allowedNonAlphanumericCharacters.includes(r))}updatePasswordCharacterOptionsStatuses(e,n,r,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=n)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=r)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bS{constructor(e,n,r,s){this.app=e,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=r,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new zp(this),this.idTokenSubscription=new zp(this),this.beforeStateQueue=new CS(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Uv,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion}_initializeWithPersistence(e,n){return n&&(this._popupRedirectResolver=Wt(n)),this._initializationPromise=this.queue(async()=>{var r,s;if(!this._deleted&&(this.persistenceManager=await Xr.create(this,e),!this._deleted)){if(!((r=this._popupRedirectResolver)===null||r===void 0)&&r._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}await this.initializeCurrentUser(n),this.lastNotifiedUid=((s=this.currentUser)===null||s===void 0?void 0:s.uid)||null,!this._deleted&&(this._isInitialized=!0)}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;const e=await this.assertedPersistence.getCurrentUser();if(!(!this.currentUser&&!e)){if(this.currentUser&&e&&this.currentUser.uid===e.uid){this._currentUser._assign(e),await this.currentUser.getIdToken();return}await this._updateCurrentUser(e,!0)}}async initializeCurrentUserFromIdToken(e){try{const n=await Vv(this,{idToken:e}),r=await Bt._fromGetAccountInfoResponse(this,n,e);await this.directlySetCurrentUser(r)}catch(n){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",n),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){var n;if(zt(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(a=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(a,a))}):this.directlySetCurrentUser(null)}const r=await this.assertedPersistence.getCurrentUser();let s=r,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=(n=this.redirectUser)===null||n===void 0?void 0:n._redirectEventId,a=s==null?void 0:s._redirectEventId,l=await this.tryRedirectSignIn(e);(!o||o===a)&&(l!=null&&l.user)&&(s=l.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(o){s=r,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return s?this.reloadAndSetCurrentUserOrClear(s):this.directlySetCurrentUser(null)}return P(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s):this.reloadAndSetCurrentUserOrClear(s)}async tryRedirectSignIn(e){let n=null;try{n=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return n}async reloadAndSetCurrentUserOrClear(e){try{await jl(e)}catch(n){if((n==null?void 0:n.code)!=="auth/network-request-failed")return this.directlySetCurrentUser(null)}return this.directlySetCurrentUser(e)}useDeviceLanguage(){this.languageCode=oS()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(zt(this.app))return Promise.reject(On(this));const n=e?Re(e):null;return n&&P(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(n&&n._clone(this))}async _updateCurrentUser(e,n=!1){if(!this._deleted)return e&&P(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),n||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{await this.directlySetCurrentUser(e),this.notifyAuthListeners()})}async signOut(){return zt(this.app)?Promise.reject(On(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return zt(this.app)?Promise.reject(On(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(Wt(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const n=this._getPasswordPolicyInternal();return n.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):n.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await NS(this),n=new kS(e);this.tenantId===null?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n}_getPersistence(){return this.assertedPersistence.persistence.type}_updateErrorMap(e){this._errorFactory=new Zi("auth","Firebase",e())}onAuthStateChanged(e,n,r){return this.registerStateListener(this.authStateSubscription,e,n,r)}beforeAuthStateChanged(e,n){return this.beforeStateQueue.pushCallback(e,n)}onIdTokenChanged(e,n,r){return this.registerStateListener(this.idTokenSubscription,e,n,r)}authStateReady(){return new Promise((e,n)=>{if(this.currentUser)e();else{const r=this.onAuthStateChanged(()=>{r(),e()},n)}})}async revokeAccessToken(e){if(this.currentUser){const n=await this.currentUser.getIdToken(),r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:n};this.tenantId!=null&&(r.tenantId=this.tenantId),await xS(this,r)}}toJSON(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:(e=this._currentUser)===null||e===void 0?void 0:e.toJSON()}}async _setRedirectUser(e,n){const r=await this.getOrInitRedirectPersistenceManager(n);return e===null?r.removeCurrentUser():r.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const n=e&&Wt(e)||this._popupRedirectResolver;P(n,this,"argument-error"),this.redirectPersistenceManager=await Xr.create(this,[Wt(n._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){var n,r;return this._isInitialized&&await this.queue(async()=>{}),((n=this._currentUser)===null||n===void 0?void 0:n._redirectEventId)===e?this._currentUser:((r=this.redirectUser)===null||r===void 0?void 0:r._redirectEventId)===e?this.redirectUser:null}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(async()=>this.directlySetCurrentUser(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){var e,n;if(!this._isInitialized)return;this.idTokenSubscription.next(this.currentUser);const r=(n=(e=this.currentUser)===null||e===void 0?void 0:e.uid)!==null&&n!==void 0?n:null;this.lastNotifiedUid!==r&&(this.lastNotifiedUid=r,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,n,r,s){if(this._deleted)return()=>{};const i=typeof n=="function"?n:n.next.bind(n);let o=!1;const a=this._isInitialized?Promise.resolve():this._initializationPromise;if(P(a,this,"internal-error"),a.then(()=>{o||i(this.currentUser)}),typeof n=="function"){const l=e.addObserver(n,r,s);return()=>{o=!0,l()}}else{const l=e.addObserver(n);return()=>{o=!0,l()}}}async directlySetCurrentUser(e){this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&e._startProactiveRefresh(),this.currentUser=e,e?await this.assertedPersistence.setCurrentUser(e):await this.assertedPersistence.removeCurrentUser()}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return P(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=ty(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){var e;const n={"X-Client-Version":this.clientVersion};this.app.options.appId&&(n["X-Firebase-gmpid"]=this.app.options.appId);const r=await((e=this.heartbeatServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getHeartbeatsHeader());r&&(n["X-Firebase-Client"]=r);const s=await this._getAppCheckToken();return s&&(n["X-Firebase-AppCheck"]=s),n}async _getAppCheckToken(){var e;const n=await((e=this.appCheckServiceProvider.getImmediate({optional:!0}))===null||e===void 0?void 0:e.getToken());return n!=null&&n.error&&rS(`Error while retrieving App Check token: ${n.error}`),n==null?void 0:n.token}}function ks(t){return Re(t)}class zp{constructor(e){this.auth=e,this.observer=null,this.addObserver=HC(n=>this.observer=n)}get next(){return P(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ka={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function IS(t){ka=t}function ny(t){return ka.loadJS(t)}function TS(){return ka.recaptchaEnterpriseScript}function RS(){return ka.gapiScript}function PS(t){return`__${t}${Math.floor(Math.random()*1e6)}`}const AS="recaptcha-enterprise",jS="NO_RECAPTCHA";class OS{constructor(e){this.type=AS,this.auth=ks(e)}async verify(e="verify",n=!1){async function r(i){if(!n){if(i.tenantId==null&&i._agentRecaptchaConfig!=null)return i._agentRecaptchaConfig.siteKey;if(i.tenantId!=null&&i._tenantRecaptchaConfigs[i.tenantId]!==void 0)return i._tenantRecaptchaConfigs[i.tenantId].siteKey}return new Promise(async(o,a)=>{hS(i,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then(l=>{if(l.recaptchaKey===void 0)a(new Error("recaptcha Enterprise site key undefined"));else{const c=new dS(l);return i.tenantId==null?i._agentRecaptchaConfig=c:i._tenantRecaptchaConfigs[i.tenantId]=c,o(c.siteKey)}}).catch(l=>{a(l)})})}function s(i,o,a){const l=window.grecaptcha;Lp(l)?l.enterprise.ready(()=>{l.enterprise.execute(i,{action:e}).then(c=>{o(c)}).catch(()=>{o(jS)})}):a(Error("No reCAPTCHA enterprise script loaded."))}return new Promise((i,o)=>{r(this.auth).then(a=>{if(!n&&Lp(window.grecaptcha))s(a,i,o);else{if(typeof window>"u"){o(new Error("RecaptchaVerifier is only supported in browser"));return}let l=TS();l.length!==0&&(l+=a),ny(l).then(()=>{s(a,i,o)}).catch(c=>{o(c)})}}).catch(a=>{o(a)})})}}async function $p(t,e,n,r=!1){const s=new OS(t);let i;try{i=await s.verify(n)}catch{i=await s.verify(n,!0)}const o=Object.assign({},e);return r?Object.assign(o,{captchaResp:i}):Object.assign(o,{captchaResponse:i}),Object.assign(o,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(o,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),o}async function Bp(t,e,n,r){var s;if(!((s=t._getRecaptchaConfig())===null||s===void 0)&&s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")){const i=await $p(t,e,n,n==="getOobCode");return r(t,i)}else return r(t,e).catch(async i=>{if(i.code==="auth/missing-recaptcha-token"){console.log(`${n} is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.`);const o=await $p(t,e,n,n==="getOobCode");return r(t,o)}else return Promise.reject(i)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function LS(t,e){const n=Na(t,"auth");if(n.isInitialized()){const s=n.getImmediate(),i=n.getOptions();if(Rl(i,e??{}))return s;xt(s,"already-initialized")}return n.initialize({options:e})}function DS(t,e){const n=(e==null?void 0:e.persistence)||[],r=(Array.isArray(n)?n:[n]).map(Wt);e!=null&&e.errorMap&&t._updateErrorMap(e.errorMap),t._initializeWithPersistence(r,e==null?void 0:e.popupRedirectResolver)}function MS(t,e,n){const r=ks(t);P(r._canInitEmulator,r,"emulator-config-failed"),P(/^https?:\/\//.test(e),r,"invalid-emulator-scheme");const s=!1,i=ry(e),{host:o,port:a}=FS(e),l=a===null?"":`:${a}`;r.config.emulator={url:`${i}//${o}${l}/`},r.settings.appVerificationDisabledForTesting=!0,r.emulatorConfig=Object.freeze({host:o,port:a,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})}),US()}function ry(t){const e=t.indexOf(":");return e<0?"":t.substr(0,e+1)}function FS(t){const e=ry(t),n=/(\/\/)?([^?#/]+)/.exec(t.substr(e.length));if(!n)return{host:"",port:null};const r=n[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(r);if(s){const i=s[1];return{host:i,port:Wp(r.substr(i.length+1))}}else{const[i,o]=r.split(":");return{host:i,port:Wp(o)}}}function Wp(t){if(!t)return null;const e=Number(t);return isNaN(e)?null:e}function US(){function t(){const e=document.createElement("p"),n=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",n.position="fixed",n.width="100%",n.backgroundColor="#ffffff",n.border=".1em solid #000000",n.color="#b50000",n.bottom="0px",n.left="0px",n.margin="0px",n.zIndex="10000",n.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",t):t())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mh{constructor(e,n){this.providerId=e,this.signInMethod=n}toJSON(){return $t("not implemented")}_getIdTokenResponse(e){return $t("not implemented")}_linkToIdToken(e,n){return $t("not implemented")}_getReauthenticationResolver(e){return $t("not implemented")}}async function zS(t,e){return Kn(t,"POST","/v1/accounts:signUp",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $S(t,e){return Sa(t,"POST","/v1/accounts:signInWithPassword",Nr(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function BS(t,e){return Sa(t,"POST","/v1/accounts:signInWithEmailLink",Nr(t,e))}async function WS(t,e){return Sa(t,"POST","/v1/accounts:signInWithEmailLink",Nr(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Di extends mh{constructor(e,n,r,s=null){super("password",r),this._email=e,this._password=n,this._tenantId=s}static _fromEmailAndPassword(e,n){return new Di(e,n,"password")}static _fromEmailAndCode(e,n,r=null){return new Di(e,n,"emailLink",r)}toJSON(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e;if(n!=null&&n.email&&(n!=null&&n.password)){if(n.signInMethod==="password")return this._fromEmailAndPassword(n.email,n.password);if(n.signInMethod==="emailLink")return this._fromEmailAndCode(n.email,n.password,n.tenantId)}return null}async _getIdTokenResponse(e){switch(this.signInMethod){case"password":const n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Bp(e,n,"signInWithPassword",$S);case"emailLink":return BS(e,{email:this._email,oobCode:this._password});default:xt(e,"internal-error")}}async _linkToIdToken(e,n){switch(this.signInMethod){case"password":const r={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"};return Bp(e,r,"signUpPassword",zS);case"emailLink":return WS(e,{idToken:n,email:this._email,oobCode:this._password});default:xt(e,"internal-error")}}_getReauthenticationResolver(e){return this._getIdTokenResponse(e)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Jr(t,e){return Sa(t,"POST","/v1/accounts:signInWithIdp",Nr(t,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const VS="http://localhost";class pr extends mh{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const n=new pr(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):xt("argument-error"),n}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const n=typeof e=="string"?JSON.parse(e):e,{providerId:r,signInMethod:s}=n,i=uh(n,["providerId","signInMethod"]);if(!r||!s)return null;const o=new pr(r,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const n=this.buildRequest();return Jr(e,n)}_linkToIdToken(e,n){const r=this.buildRequest();return r.idToken=n,Jr(e,r)}_getReauthenticationResolver(e){const n=this.buildRequest();return n.autoCreate=!1,Jr(e,n)}buildRequest(){const e={requestUri:VS,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const n={};this.idToken&&(n.id_token=this.idToken),this.accessToken&&(n.access_token=this.accessToken),this.secret&&(n.oauth_token_secret=this.secret),n.providerId=this.providerId,this.nonce&&!this.pendingToken&&(n.nonce=this.nonce),e.postBody=Ss(n)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function HS(t){switch(t){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}function GS(t){const e=Ys(Xs(t)).link,n=e?Ys(Xs(e)).deep_link_id:null,r=Ys(Xs(t)).deep_link_id;return(r?Ys(Xs(r)).link:null)||r||n||e||t}class gh{constructor(e){var n,r,s,i,o,a;const l=Ys(Xs(e)),c=(n=l.apiKey)!==null&&n!==void 0?n:null,h=(r=l.oobCode)!==null&&r!==void 0?r:null,d=HS((s=l.mode)!==null&&s!==void 0?s:null);P(c&&h&&d,"argument-error"),this.apiKey=c,this.operation=d,this.code=h,this.continueUrl=(i=l.continueUrl)!==null&&i!==void 0?i:null,this.languageCode=(o=l.languageCode)!==null&&o!==void 0?o:null,this.tenantId=(a=l.tenantId)!==null&&a!==void 0?a:null}static parseLink(e){const n=GS(e);try{return new gh(n)}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class bs{constructor(){this.providerId=bs.PROVIDER_ID}static credential(e,n){return Di._fromEmailAndPassword(e,n)}static credentialWithLink(e,n){const r=gh.parseLink(n);return P(r,"argument-error"),Di._fromEmailAndCode(e,r.code,r.tenantId)}}bs.PROVIDER_ID="password";bs.EMAIL_PASSWORD_SIGN_IN_METHOD="password";bs.EMAIL_LINK_SIGN_IN_METHOD="emailLink";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sy{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class to extends sy{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mn extends to{constructor(){super("facebook.com")}static credential(e){return pr._fromParams({providerId:mn.PROVIDER_ID,signInMethod:mn.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return mn.credentialFromTaggedObject(e)}static credentialFromError(e){return mn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return mn.credential(e.oauthAccessToken)}catch{return null}}}mn.FACEBOOK_SIGN_IN_METHOD="facebook.com";mn.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gn extends to{constructor(){super("google.com"),this.addScope("profile")}static credential(e,n){return pr._fromParams({providerId:gn.PROVIDER_ID,signInMethod:gn.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}static credentialFromResult(e){return gn.credentialFromTaggedObject(e)}static credentialFromError(e){return gn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:n,oauthAccessToken:r}=e;if(!n&&!r)return null;try{return gn.credential(n,r)}catch{return null}}}gn.GOOGLE_SIGN_IN_METHOD="google.com";gn.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vn extends to{constructor(){super("github.com")}static credential(e){return pr._fromParams({providerId:vn.PROVIDER_ID,signInMethod:vn.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return vn.credentialFromTaggedObject(e)}static credentialFromError(e){return vn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return vn.credential(e.oauthAccessToken)}catch{return null}}}vn.GITHUB_SIGN_IN_METHOD="github.com";vn.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yn extends to{constructor(){super("twitter.com")}static credential(e,n){return pr._fromParams({providerId:yn.PROVIDER_ID,signInMethod:yn.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}static credentialFromResult(e){return yn.credentialFromTaggedObject(e)}static credentialFromError(e){return yn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:n,oauthTokenSecret:r}=e;if(!n||!r)return null;try{return yn.credential(n,r)}catch{return null}}}yn.TWITTER_SIGN_IN_METHOD="twitter.com";yn.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class hs{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,n,r,s=!1){const i=await Bt._fromIdTokenResponse(e,r,s),o=Vp(r);return new hs({user:i,providerId:o,_tokenResponse:r,operationType:n})}static async _forOperation(e,n,r){await e._updateTokensIfNecessary(r,!0);const s=Vp(r);return new hs({user:e,providerId:s,_tokenResponse:r,operationType:n})}}function Vp(t){return t.providerId?t.providerId:"phoneNumber"in t?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ol extends ln{constructor(e,n,r,s){var i;super(n.code,n.message),this.operationType=r,this.user=s,Object.setPrototypeOf(this,Ol.prototype),this.customData={appName:e.name,tenantId:(i=e.tenantId)!==null&&i!==void 0?i:void 0,_serverResponse:n.customData._serverResponse,operationType:r}}static _fromErrorAndOperation(e,n,r,s){return new Ol(e,n,r,s)}}function iy(t,e,n,r){return(e==="reauthenticate"?n._getReauthenticationResolver(t):n._getIdTokenResponse(t)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Ol._fromErrorAndOperation(t,i,e,r):i})}async function KS(t,e,n=!1){const r=await Li(t,e._linkToIdToken(t.auth,await t.getIdToken()),n);return hs._forOperation(t,"link",r)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function qS(t,e,n=!1){const{auth:r}=t;if(zt(r.app))return Promise.reject(On(r));const s="reauthenticate";try{const i=await Li(t,iy(r,s,e,t),n);P(i.idToken,r,"internal-error");const o=fh(i.idToken);P(o,r,"internal-error");const{sub:a}=o;return P(t.uid===a,r,"user-mismatch"),hs._forOperation(t,s,i)}catch(i){throw(i==null?void 0:i.code)==="auth/user-not-found"&&xt(r,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function oy(t,e,n=!1){if(zt(t.app))return Promise.reject(On(t));const r="signIn",s=await iy(t,r,e),i=await hs._fromIdTokenResponse(t,r,s);return n||await t._updateCurrentUser(i.user),i}async function QS(t,e){return oy(ks(t),e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function YS(t){const e=ks(t);e._getPasswordPolicyInternal()&&await e._updatePasswordPolicy()}function XS(t,e,n){return zt(t.app)?Promise.reject(On(t)):QS(Re(t),bs.credential(e,n)).catch(async r=>{throw r.code==="auth/password-does-not-meet-requirements"&&YS(t),r})}function JS(t,e,n,r){return Re(t).onIdTokenChanged(e,n,r)}function ZS(t,e,n){return Re(t).beforeAuthStateChanged(e,n)}function ba(t,e,n,r){return Re(t).onAuthStateChanged(e,n,r)}function ly(t){return Re(t).signOut()}const Ll="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ay{constructor(e,n){this.storageRetriever=e,this.type=n}_isAvailable(){try{return this.storage?(this.storage.setItem(Ll,"1"),this.storage.removeItem(Ll),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,n){return this.storage.setItem(e,JSON.stringify(n)),Promise.resolve()}_get(e){const n=this.storage.getItem(e);return Promise.resolve(n?JSON.parse(n):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ek=1e3,tk=10;class cy extends ay{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,n)=>this.onStorageEvent(e,n),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=ey(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const n of Object.keys(this.listeners)){const r=this.storage.getItem(n),s=this.localCache[n];r!==s&&e(n,s,r)}}onStorageEvent(e,n=!1){if(!e.key){this.forAllChangedKeys((o,a,l)=>{this.notifyListeners(o,l)});return}const r=e.key;n?this.detachListener():this.stopPolling();const s=()=>{const o=this.storage.getItem(r);!n&&this.localCache[r]===o||this.notifyListeners(r,o)},i=this.storage.getItem(r);ES()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,tk):s()}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n&&JSON.parse(n))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,n,r)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:n,newValue:r}),!0)})},ek)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,n){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,n){await super._set(e,n),this.localCache[e]=JSON.stringify(n)}async _get(e){const n=await super._get(e);return this.localCache[e]=JSON.stringify(n),n}async _remove(e){await super._remove(e),delete this.localCache[e]}}cy.type="LOCAL";const nk=cy;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uy extends ay{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,n){}_removeListener(e,n){}}uy.type="SESSION";const dy=uy;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rk(t){return Promise.all(t.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(n){return{fulfilled:!1,reason:n}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ia{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const n=this.receivers.find(s=>s.isListeningto(e));if(n)return n;const r=new Ia(e);return this.receivers.push(r),r}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const n=e,{eventId:r,eventType:s,data:i}=n.data,o=this.handlersMap[s];if(!(o!=null&&o.size))return;n.ports[0].postMessage({status:"ack",eventId:r,eventType:s});const a=Array.from(o).map(async c=>c(n.origin,i)),l=await rk(a);n.ports[0].postMessage({status:"done",eventId:r,eventType:s,response:l})}_subscribe(e,n){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(n)}_unsubscribe(e,n){this.handlersMap[e]&&n&&this.handlersMap[e].delete(n),(!n||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}Ia.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vh(t="",e=10){let n="";for(let r=0;r<e;r++)n+=Math.floor(Math.random()*10);return t+n}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sk{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,n,r=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((a,l)=>{const c=vh("",20);s.port1.start();const h=setTimeout(()=>{l(new Error("unsupported_event"))},r);o={messageChannel:s,onMessage(d){const f=d;if(f.data.eventId===c)switch(f.data.status){case"ack":clearTimeout(h),i=setTimeout(()=>{l(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),a(f.data.response);break;default:clearTimeout(h),clearTimeout(i),l(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:c,data:n},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Pt(){return window}function ik(t){Pt().location.href=t}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hy(){return typeof Pt().WorkerGlobalScope<"u"&&typeof Pt().importScripts=="function"}async function ok(){if(!(navigator!=null&&navigator.serviceWorker))return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function lk(){var t;return((t=navigator==null?void 0:navigator.serviceWorker)===null||t===void 0?void 0:t.controller)||null}function ak(){return hy()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fy="firebaseLocalStorageDb",ck=1,Dl="firebaseLocalStorage",py="fbase_key";class no{constructor(e){this.request=e}toPromise(){return new Promise((e,n)=>{this.request.addEventListener("success",()=>{e(this.request.result)}),this.request.addEventListener("error",()=>{n(this.request.error)})})}}function Ta(t,e){return t.transaction([Dl],e?"readwrite":"readonly").objectStore(Dl)}function uk(){const t=indexedDB.deleteDatabase(fy);return new no(t).toPromise()}function Vu(){const t=indexedDB.open(fy,ck);return new Promise((e,n)=>{t.addEventListener("error",()=>{n(t.error)}),t.addEventListener("upgradeneeded",()=>{const r=t.result;try{r.createObjectStore(Dl,{keyPath:py})}catch(s){n(s)}}),t.addEventListener("success",async()=>{const r=t.result;r.objectStoreNames.contains(Dl)?e(r):(r.close(),await uk(),e(await Vu()))})})}async function Hp(t,e,n){const r=Ta(t,!0).put({[py]:e,value:n});return new no(r).toPromise()}async function dk(t,e){const n=Ta(t,!1).get(e),r=await new no(n).toPromise();return r===void 0?null:r.value}function Gp(t,e){const n=Ta(t,!0).delete(e);return new no(n).toPromise()}const hk=800,fk=3;class my{constructor(){this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){return this.db?this.db:(this.db=await Vu(),this.db)}async _withRetries(e){let n=0;for(;;)try{const r=await this._openDb();return await e(r)}catch(r){if(n++>fk)throw r;this.db&&(this.db.close(),this.db=void 0)}}async initializeServiceWorkerMessaging(){return hy()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=Ia._getInstance(ak()),this.receiver._subscribe("keyChanged",async(e,n)=>({keyProcessed:(await this._poll()).includes(n.key)})),this.receiver._subscribe("ping",async(e,n)=>["keyChanged"])}async initializeSender(){var e,n;if(this.activeServiceWorker=await ok(),!this.activeServiceWorker)return;this.sender=new sk(this.activeServiceWorker);const r=await this.sender._send("ping",{},800);r&&!((e=r[0])===null||e===void 0)&&e.fulfilled&&!((n=r[0])===null||n===void 0)&&n.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||lk()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _isAvailable(){try{if(!indexedDB)return!1;const e=await Vu();return await Hp(e,Ll,"1"),await Gp(e,Ll),!0}catch{}return!1}async _withPendingWrite(e){this.pendingWrites++;try{await e()}finally{this.pendingWrites--}}async _set(e,n){return this._withPendingWrite(async()=>(await this._withRetries(r=>Hp(r,e,n)),this.localCache[e]=n,this.notifyServiceWorker(e)))}async _get(e){const n=await this._withRetries(r=>dk(r,e));return this.localCache[e]=n,n}async _remove(e){return this._withPendingWrite(async()=>(await this._withRetries(n=>Gp(n,e)),delete this.localCache[e],this.notifyServiceWorker(e)))}async _poll(){const e=await this._withRetries(s=>{const i=Ta(s,!1).getAll();return new no(i).toPromise()});if(!e)return[];if(this.pendingWrites!==0)return[];const n=[],r=new Set;if(e.length!==0)for(const{fbase_key:s,value:i}of e)r.add(s),JSON.stringify(this.localCache[s])!==JSON.stringify(i)&&(this.notifyListeners(s,i),n.push(s));for(const s of Object.keys(this.localCache))this.localCache[s]&&!r.has(s)&&(this.notifyListeners(s,null),n.push(s));return n}notifyListeners(e,n){this.localCache[e]=n;const r=this.listeners[e];if(r)for(const s of Array.from(r))s(n)}startPolling(){this.stopPolling(),this.pollTimer=setInterval(async()=>this._poll(),hk)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,n){Object.keys(this.listeners).length===0&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(n)}_removeListener(e,n){this.listeners[e]&&(this.listeners[e].delete(n),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&this.stopPolling()}}my.type="LOCAL";const pk=my;new eo(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function mk(t,e){return e?Wt(e):(P(t._popupRedirectResolver,t,"argument-error"),t._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yh extends mh{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Jr(e,this._buildIdpRequest())}_linkToIdToken(e,n){return Jr(e,this._buildIdpRequest(n))}_getReauthenticationResolver(e){return Jr(e,this._buildIdpRequest())}_buildIdpRequest(e){const n={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(n.idToken=e),n}}function gk(t){return oy(t.auth,new yh(t),t.bypassAuthState)}function vk(t){const{auth:e,user:n}=t;return P(n,e,"internal-error"),qS(n,new yh(t),t.bypassAuthState)}async function yk(t){const{auth:e,user:n}=t;return P(n,e,"internal-error"),KS(n,new yh(t),t.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gy{constructor(e,n,r,s,i=!1){this.auth=e,this.resolver=r,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}execute(){return new Promise(async(e,n)=>{this.pendingPromise={resolve:e,reject:n};try{this.eventManager=await this.resolver._initialize(this.auth),await this.onExecution(),this.eventManager.registerConsumer(this)}catch(r){this.reject(r)}})}async onAuthEvent(e){const{urlResponse:n,sessionId:r,postBody:s,tenantId:i,error:o,type:a}=e;if(o){this.reject(o);return}const l={auth:this.auth,requestUri:n,sessionId:r,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};try{this.resolve(await this.getIdpTask(a)(l))}catch(c){this.reject(c)}}onError(e){this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return gk;case"linkViaPopup":case"linkViaRedirect":return yk;case"reauthViaPopup":case"reauthViaRedirect":return vk;default:xt(this.auth,"internal-error")}}resolve(e){Zt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}reject(e){Zt(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}unregisterAndCleanUp(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _k=new eo(2e3,1e4);class Br extends gy{constructor(e,n,r,s,i){super(e,n,s,i),this.provider=r,this.authWindow=null,this.pollId=null,Br.currentPopupAction&&Br.currentPopupAction.cancel(),Br.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return P(e,this.auth,"internal-error"),e}async onExecution(){Zt(this.filter.length===1,"Popup operations only handle one event");const e=vh();this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(n=>{this.reject(n)}),this.resolver._isIframeWebStorageSupported(this.auth,n=>{n||this.reject(Rt(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}get eventId(){var e;return((e=this.authWindow)===null||e===void 0?void 0:e.associatedEvent)||null}cancel(){this.reject(Rt(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,Br.currentPopupAction=null}pollUserCancellation(){const e=()=>{var n,r;if(!((r=(n=this.authWindow)===null||n===void 0?void 0:n.window)===null||r===void 0)&&r.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,this.reject(Rt(this.auth,"popup-closed-by-user"))},8e3);return}this.pollId=window.setTimeout(e,_k.get())};e()}}Br.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xk="pendingRedirect",Xo=new Map;class wk extends gy{constructor(e,n,r=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],n,void 0,r),this.eventId=null}async execute(){let e=Xo.get(this.auth._key());if(!e){try{const r=await Ek(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(r)}catch(n){e=()=>Promise.reject(n)}Xo.set(this.auth._key(),e)}return this.bypassAuthState||Xo.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const n=await this.auth._redirectUserForId(e.eventId);if(n)return this.user=n,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function Ek(t,e){const n=Sk(e),r=Nk(t);if(!await r._isAvailable())return!1;const s=await r._get(n)==="true";return await r._remove(n),s}function Ck(t,e){Xo.set(t._key(),e)}function Nk(t){return Wt(t._redirectPersistence)}function Sk(t){return Yo(xk,t.config.apiKey,t.name)}async function kk(t,e,n=!1){if(zt(t.app))return Promise.reject(On(t));const r=ks(t),s=mk(r,e),o=await new wk(r,s,n).execute();return o&&!n&&(delete o.user._redirectEventId,await r._persistUserIfCurrent(o.user),await r._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bk=10*60*1e3;class Ik{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let n=!1;return this.consumers.forEach(r=>{this.isEventForConsumer(e,r)&&(n=!0,this.sendToConsumer(e,r),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Tk(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}sendToConsumer(e,n){var r;if(e.error&&!vy(e)){const s=((r=e.error.code)===null||r===void 0?void 0:r.split("auth/")[1])||"internal-error";n.onError(Rt(this.auth,s))}else n.onAuthEvent(e)}isEventForConsumer(e,n){const r=n.eventId===null||!!e.eventId&&e.eventId===n.eventId;return n.filter.includes(e.type)&&r}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=bk&&this.cachedEventUids.clear(),this.cachedEventUids.has(Kp(e))}saveEventToCache(e){this.cachedEventUids.add(Kp(e)),this.lastProcessedEventTime=Date.now()}}function Kp(t){return[t.type,t.eventId,t.sessionId,t.tenantId].filter(e=>e).join("-")}function vy({type:t,error:e}){return t==="unknown"&&(e==null?void 0:e.code)==="auth/no-auth-event"}function Tk(t){switch(t.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return vy(t);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Rk(t,e={}){return Kn(t,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pk=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Ak=/^https?/;async function jk(t){if(t.config.emulator)return;const{authorizedDomains:e}=await Rk(t);for(const n of e)try{if(Ok(n))return}catch{}xt(t,"unauthorized-domain")}function Ok(t){const e=Bu(),{protocol:n,hostname:r}=new URL(e);if(t.startsWith("chrome-extension://")){const o=new URL(t);return o.hostname===""&&r===""?n==="chrome-extension:"&&t.replace("chrome-extension://","")===e.replace("chrome-extension://",""):n==="chrome-extension:"&&o.hostname===r}if(!Ak.test(n))return!1;if(Pk.test(t))return r===t;const s=t.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(r)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Lk=new eo(3e4,6e4);function qp(){const t=Pt().___jsl;if(t!=null&&t.H){for(const e of Object.keys(t.H))if(t.H[e].r=t.H[e].r||[],t.H[e].L=t.H[e].L||[],t.H[e].r=[...t.H[e].L],t.CP)for(let n=0;n<t.CP.length;n++)t.CP[n]=null}}function Dk(t){return new Promise((e,n)=>{var r,s,i;function o(){qp(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{qp(),n(Rt(t,"network-request-failed"))},timeout:Lk.get()})}if(!((s=(r=Pt().gapi)===null||r===void 0?void 0:r.iframes)===null||s===void 0)&&s.Iframe)e(gapi.iframes.getContext());else if(!((i=Pt().gapi)===null||i===void 0)&&i.load)o();else{const a=PS("iframefcb");return Pt()[a]=()=>{gapi.load?o():n(Rt(t,"network-request-failed"))},ny(`${RS()}?onload=${a}`).catch(l=>n(l))}}).catch(e=>{throw Jo=null,e})}let Jo=null;function Mk(t){return Jo=Jo||Dk(t),Jo}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Fk=new eo(5e3,15e3),Uk="__/auth/iframe",zk="emulator/auth/iframe",$k={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Bk=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function Wk(t){const e=t.config;P(e.authDomain,t,"auth-domain-config-required");const n=e.emulator?hh(e,zk):`https://${t.config.authDomain}/${Uk}`,r={apiKey:e.apiKey,appName:t.name,v:Cr},s=Bk.get(t.config.apiHost);s&&(r.eid=s);const i=t._getFrameworks();return i.length&&(r.fw=i.join(",")),`${n}?${Ss(r).slice(1)}`}async function Vk(t){const e=await Mk(t),n=Pt().gapi;return P(n,t,"internal-error"),e.open({where:document.body,url:Wk(t),messageHandlersFilter:n.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:$k,dontclear:!0},r=>new Promise(async(s,i)=>{await r.restyle({setHideOnLeave:!1});const o=Rt(t,"network-request-failed"),a=Pt().setTimeout(()=>{i(o)},Fk.get());function l(){Pt().clearTimeout(a),s(r)}r.ping(l).then(l,()=>{i(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hk={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},Gk=500,Kk=600,qk="_blank",Qk="http://localhost";class Qp{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function Yk(t,e,n,r=Gk,s=Kk){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-r)/2,0).toString();let a="";const l=Object.assign(Object.assign({},Hk),{width:r.toString(),height:s.toString(),top:i,left:o}),c=Le().toLowerCase();n&&(a=Qv(c)?qk:n),Kv(c)&&(e=e||Qk,l.scrollbars="yes");const h=Object.entries(l).reduce((f,[m,g])=>`${f}${m}=${g},`,"");if(wS(c)&&a!=="_self")return Xk(e||"",a),new Qp(null);const d=window.open(e||"",a,h);P(d,t,"popup-blocked");try{d.focus()}catch{}return new Qp(d)}function Xk(t,e){const n=document.createElement("a");n.href=t,n.target=e;const r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jk="__/auth/handler",Zk="emulator/auth/handler",eb=encodeURIComponent("fac");async function Yp(t,e,n,r,s,i){P(t.config.authDomain,t,"auth-domain-config-required"),P(t.config.apiKey,t,"invalid-api-key");const o={apiKey:t.config.apiKey,appName:t.name,authType:n,redirectUrl:r,v:Cr,eventId:s};if(e instanceof sy){e.setDefaultLanguage(t.languageCode),o.providerId=e.providerId||"",Du(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[h,d]of Object.entries({}))o[h]=d}if(e instanceof to){const h=e.getScopes().filter(d=>d!=="");h.length>0&&(o.scopes=h.join(","))}t.tenantId&&(o.tid=t.tenantId);const a=o;for(const h of Object.keys(a))a[h]===void 0&&delete a[h];const l=await t._getAppCheckToken(),c=l?`#${eb}=${encodeURIComponent(l)}`:"";return`${tb(t)}?${Ss(a).slice(1)}${c}`}function tb({config:t}){return t.emulator?hh(t,Zk):`https://${t.authDomain}/${Jk}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bc="webStorageSupport";class nb{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=dy,this._completeRedirectFn=kk,this._overrideRedirectResult=Ck}async _openPopup(e,n,r,s){var i;Zt((i=this.eventManagers[e._key()])===null||i===void 0?void 0:i.manager,"_initialize() not called before _openPopup()");const o=await Yp(e,n,r,Bu(),s);return Yk(e,o,vh())}async _openRedirect(e,n,r,s){await this._originValidation(e);const i=await Yp(e,n,r,Bu(),s);return ik(i),new Promise(()=>{})}_initialize(e){const n=e._key();if(this.eventManagers[n]){const{manager:s,promise:i}=this.eventManagers[n];return s?Promise.resolve(s):(Zt(i,"If manager is not set, promise should be"),i)}const r=this.initAndGetManager(e);return this.eventManagers[n]={promise:r},r.catch(()=>{delete this.eventManagers[n]}),r}async initAndGetManager(e){const n=await Vk(e),r=new Ik(e);return n.register("authEvent",s=>(P(s==null?void 0:s.authEvent,e,"invalid-auth-event"),{status:r.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:r},this.iframes[e._key()]=n,r}_isIframeWebStorageSupported(e,n){this.iframes[e._key()].send(bc,{type:bc},s=>{var i;const o=(i=s==null?void 0:s[0])===null||i===void 0?void 0:i[bc];o!==void 0&&n(!!o),xt(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const n=e._key();return this.originValidationPromises[n]||(this.originValidationPromises[n]=jk(e)),this.originValidationPromises[n]}get _shouldInitProactively(){return ey()||qv()||ph()}}const rb=nb;var Xp="@firebase/auth",Jp="1.7.9";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sb{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){var e;return this.assertAuthConfigured(),((e=this.auth.currentUser)===null||e===void 0?void 0:e.uid)||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const n=this.auth.onIdTokenChanged(r=>{e((r==null?void 0:r.stsTokenManager.accessToken)||null)});this.internalListeners.set(e,n),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const n=this.internalListeners.get(e);n&&(this.internalListeners.delete(e),n(),this.updateProactiveRefresh())}assertAuthConfigured(){P(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ib(t){switch(t){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function ob(t){fr(new Fn("auth",(e,{options:n})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:a}=r.options;P(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});const l={apiKey:o,authDomain:a,clientPlatform:t,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:ty(t)},c=new bS(r,s,i,l);return DS(c,n),c},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,n,r)=>{e.getProvider("auth-internal").initialize()})),fr(new Fn("auth-internal",e=>{const n=ks(e.getProvider("auth").getImmediate());return(r=>new sb(r))(n)},"PRIVATE").setInstantiationMode("EXPLICIT")),Tt(Xp,Jp,ib(t)),Tt(Xp,Jp,"esm2017")}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const lb=5*60,ab=Tv("authIdTokenMaxAge")||lb;let Zp=null;const cb=t=>async e=>{const n=e&&await e.getIdTokenResult(),r=n&&(new Date().getTime()-Date.parse(n.issuedAtTime))/1e3;if(r&&r>ab)return;const s=n==null?void 0:n.token;Zp!==s&&(Zp=s,await fetch(t,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function ub(t=ch()){const e=Na(t,"auth");if(e.isInitialized())return e.getImmediate();const n=LS(t,{popupRedirectResolver:rb,persistence:[pk,nk,dy]}),r=Tv("authTokenSyncURL");if(r&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(r,location.origin);if(location.origin===i.origin){const o=cb(i.toString());ZS(n,o,()=>o(n.currentUser)),JS(n,a=>o(a))}}const s=kv("auth");return s&&MS(n,`http://${s}`),n}function db(){var t,e;return(e=(t=document.getElementsByTagName("head"))===null||t===void 0?void 0:t[0])!==null&&e!==void 0?e:document}IS({loadJS(t){return new Promise((e,n)=>{const r=document.createElement("script");r.setAttribute("src",t),r.onload=e,r.onerror=s=>{const i=Rt("internal-error");i.customData=s,n(i)},r.type="text/javascript",r.charset="UTF-8",db().appendChild(r)})},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});ob("Browser");var hb="firebase",fb="10.14.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Tt(hb,fb,"app");var em={};const tm="@firebase/database",nm="1.0.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let yy="";function pb(t){yy=t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mb{constructor(e){this.domStorage_=e,this.prefix_="firebase:"}set(e,n){n==null?this.domStorage_.removeItem(this.prefixedName_(e)):this.domStorage_.setItem(this.prefixedName_(e),ye(n))}get(e){const n=this.domStorage_.getItem(this.prefixedName_(e));return n==null?null:ji(n)}remove(e){this.domStorage_.removeItem(this.prefixedName_(e))}prefixedName_(e){return this.prefix_+e}toString(){return this.domStorage_.toString()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gb{constructor(){this.cache_={},this.isInMemoryStorage=!0}set(e,n){n==null?delete this.cache_[e]:this.cache_[e]=n}get(e){return jt(this.cache_,e)?this.cache_[e]:null}remove(e){delete this.cache_[e]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _y=function(t){try{if(typeof window<"u"&&typeof window[t]<"u"){const e=window[t];return e.setItem("firebase:sentinel","cache"),e.removeItem("firebase:sentinel"),new mb(e)}}catch{}return new gb},ir=_y("localStorage"),vb=_y("sessionStorage");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zr=new lh("@firebase/database"),yb=function(){let t=1;return function(){return t++}}(),xy=function(t){const e=qC(t),n=new VC;n.update(e);const r=n.digest();return sh.encodeByteArray(r)},ro=function(...t){let e="";for(let n=0;n<t.length;n++){const r=t[n];Array.isArray(r)||r&&typeof r=="object"&&typeof r.length=="number"?e+=ro.apply(null,r):typeof r=="object"?e+=ye(r):e+=r,e+=" "}return e};let ci=null,rm=!0;const _b=function(t,e){I(!0,"Can't turn on custom loggers persistently."),Zr.logLevel=H.VERBOSE,ci=Zr.log.bind(Zr)},we=function(...t){if(rm===!0&&(rm=!1,ci===null&&vb.get("logging_enabled")===!0&&_b()),ci){const e=ro.apply(null,t);ci(e)}},so=function(t){return function(...e){we(t,...e)}},Hu=function(...t){const e="FIREBASE INTERNAL ERROR: "+ro(...t);Zr.error(e)},en=function(...t){const e=`FIREBASE FATAL ERROR: ${ro(...t)}`;throw Zr.error(e),new Error(e)},Oe=function(...t){const e="FIREBASE WARNING: "+ro(...t);Zr.warn(e)},xb=function(){typeof window<"u"&&window.location&&window.location.protocol&&window.location.protocol.indexOf("https:")!==-1&&Oe("Insecure Firebase access from a secure page. Please use https in calls to new Firebase().")},_h=function(t){return typeof t=="number"&&(t!==t||t===Number.POSITIVE_INFINITY||t===Number.NEGATIVE_INFINITY)},wb=function(t){if(document.readyState==="complete")t();else{let e=!1;const n=function(){if(!document.body){setTimeout(n,Math.floor(10));return}e||(e=!0,t())};document.addEventListener?(document.addEventListener("DOMContentLoaded",n,!1),window.addEventListener("load",n,!1)):document.attachEvent&&(document.attachEvent("onreadystatechange",()=>{document.readyState==="complete"&&n()}),window.attachEvent("onload",n))}},fs="[MIN_NAME]",mr="[MAX_NAME]",Sr=function(t,e){if(t===e)return 0;if(t===fs||e===mr)return-1;if(e===fs||t===mr)return 1;{const n=sm(t),r=sm(e);return n!==null?r!==null?n-r===0?t.length-e.length:n-r:-1:r!==null?1:t<e?-1:1}},Eb=function(t,e){return t===e?0:t<e?-1:1},Bs=function(t,e){if(e&&t in e)return e[t];throw new Error("Missing required key ("+t+") in object: "+ye(e))},xh=function(t){if(typeof t!="object"||t===null)return ye(t);const e=[];for(const r in t)e.push(r);e.sort();let n="{";for(let r=0;r<e.length;r++)r!==0&&(n+=","),n+=ye(e[r]),n+=":",n+=xh(t[e[r]]);return n+="}",n},wy=function(t,e){const n=t.length;if(n<=e)return[t];const r=[];for(let s=0;s<n;s+=e)s+e>n?r.push(t.substring(s,n)):r.push(t.substring(s,s+e));return r};function Se(t,e){for(const n in t)t.hasOwnProperty(n)&&e(n,t[n])}const Ey=function(t){I(!_h(t),"Invalid JSON number");const e=11,n=52,r=(1<<e-1)-1;let s,i,o,a,l;t===0?(i=0,o=0,s=1/t===-1/0?1:0):(s=t<0,t=Math.abs(t),t>=Math.pow(2,1-r)?(a=Math.min(Math.floor(Math.log(t)/Math.LN2),r),i=a+r,o=Math.round(t*Math.pow(2,n-a)-Math.pow(2,n))):(i=0,o=Math.round(t/Math.pow(2,1-r-n))));const c=[];for(l=n;l;l-=1)c.push(o%2?1:0),o=Math.floor(o/2);for(l=e;l;l-=1)c.push(i%2?1:0),i=Math.floor(i/2);c.push(s?1:0),c.reverse();const h=c.join("");let d="";for(l=0;l<64;l+=8){let f=parseInt(h.substr(l,8),2).toString(16);f.length===1&&(f="0"+f),d=d+f}return d.toLowerCase()},Cb=function(){return!!(typeof window=="object"&&window.chrome&&window.chrome.extension&&!/^chrome/.test(window.location.href))},Nb=function(){return typeof Windows=="object"&&typeof Windows.UI=="object"};function Sb(t,e){let n="Unknown Error";t==="too_big"?n="The data requested exceeds the maximum size that can be accessed with a single request.":t==="permission_denied"?n="Client doesn't have permission to access the desired data.":t==="unavailable"&&(n="The service is unavailable");const r=new Error(t+" at "+e._path.toString()+": "+n);return r.code=t.toUpperCase(),r}const kb=new RegExp("^-?(0*)\\d{1,10}$"),bb=-2147483648,Ib=2147483647,sm=function(t){if(kb.test(t)){const e=Number(t);if(e>=bb&&e<=Ib)return e}return null},Is=function(t){try{t()}catch(e){setTimeout(()=>{const n=e.stack||"";throw Oe("Exception was thrown by user callback.",n),e},Math.floor(0))}},Tb=function(){return(typeof window=="object"&&window.navigator&&window.navigator.userAgent||"").search(/googlebot|google webmaster tools|bingbot|yahoo! slurp|baiduspider|yandexbot|duckduckbot/i)>=0},ui=function(t,e){const n=setTimeout(t,e);return typeof n=="number"&&typeof Deno<"u"&&Deno.unrefTimer?Deno.unrefTimer(n):typeof n=="object"&&n.unref&&n.unref(),n};/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rb{constructor(e,n){this.appName_=e,this.appCheckProvider=n,this.appCheck=n==null?void 0:n.getImmediate({optional:!0}),this.appCheck||n==null||n.get().then(r=>this.appCheck=r)}getToken(e){return this.appCheck?this.appCheck.getToken(e):new Promise((n,r)=>{setTimeout(()=>{this.appCheck?this.getToken(e).then(n,r):n(null)},0)})}addTokenChangeListener(e){var n;(n=this.appCheckProvider)===null||n===void 0||n.get().then(r=>r.addTokenListener(e))}notifyForInvalidToken(){Oe(`Provided AppCheck credentials for the app named "${this.appName_}" are invalid. This usually indicates your app was not initialized correctly.`)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pb{constructor(e,n,r){this.appName_=e,this.firebaseOptions_=n,this.authProvider_=r,this.auth_=null,this.auth_=r.getImmediate({optional:!0}),this.auth_||r.onInit(s=>this.auth_=s)}getToken(e){return this.auth_?this.auth_.getToken(e).catch(n=>n&&n.code==="auth/token-not-initialized"?(we("Got auth/token-not-initialized error.  Treating as null token."),null):Promise.reject(n)):new Promise((n,r)=>{setTimeout(()=>{this.auth_?this.getToken(e).then(n,r):n(null)},0)})}addTokenChangeListener(e){this.auth_?this.auth_.addAuthTokenListener(e):this.authProvider_.get().then(n=>n.addAuthTokenListener(e))}removeTokenChangeListener(e){this.authProvider_.get().then(n=>n.removeAuthTokenListener(e))}notifyForInvalidToken(){let e='Provided authentication credentials for the app named "'+this.appName_+'" are invalid. This usually indicates your app was not initialized correctly. ';"credential"in this.firebaseOptions_?e+='Make sure the "credential" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':"serviceAccount"in this.firebaseOptions_?e+='Make sure the "serviceAccount" property provided to initializeApp() is authorized to access the specified "databaseURL" and is from the correct project.':e+='Make sure the "apiKey" and "databaseURL" properties provided to initializeApp() match the values provided for your app at https://console.firebase.google.com/.',Oe(e)}}class Zo{constructor(e){this.accessToken=e}getToken(e){return Promise.resolve({accessToken:this.accessToken})}addTokenChangeListener(e){e(this.accessToken)}removeTokenChangeListener(e){}notifyForInvalidToken(){}}Zo.OWNER="owner";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wh="5",Cy="v",Ny="s",Sy="r",ky="f",by=/(console\.firebase|firebase-console-\w+\.corp|firebase\.corp)\.google\.com/,Iy="ls",Ty="p",Gu="ac",Ry="websocket",Py="long_polling";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ay{constructor(e,n,r,s,i=!1,o="",a=!1,l=!1){this.secure=n,this.namespace=r,this.webSocketOnly=s,this.nodeAdmin=i,this.persistenceKey=o,this.includeNamespaceInQueryParams=a,this.isUsingEmulator=l,this._host=e.toLowerCase(),this._domain=this._host.substr(this._host.indexOf(".")+1),this.internalHost=ir.get("host:"+e)||this._host}isCacheableHost(){return this.internalHost.substr(0,2)==="s-"}isCustomHost(){return this._domain!=="firebaseio.com"&&this._domain!=="firebaseio-demo.com"}get host(){return this._host}set host(e){e!==this.internalHost&&(this.internalHost=e,this.isCacheableHost()&&ir.set("host:"+this._host,this.internalHost))}toString(){let e=this.toURLString();return this.persistenceKey&&(e+="<"+this.persistenceKey+">"),e}toURLString(){const e=this.secure?"https://":"http://",n=this.includeNamespaceInQueryParams?`?ns=${this.namespace}`:"";return`${e}${this.host}/${n}`}}function Ab(t){return t.host!==t.internalHost||t.isCustomHost()||t.includeNamespaceInQueryParams}function jy(t,e,n){I(typeof e=="string","typeof type must == string"),I(typeof n=="object","typeof params must == object");let r;if(e===Ry)r=(t.secure?"wss://":"ws://")+t.internalHost+"/.ws?";else if(e===Py)r=(t.secure?"https://":"http://")+t.internalHost+"/.lp?";else throw new Error("Unknown connection type: "+e);Ab(t)&&(n.ns=t.namespace);const s=[];return Se(n,(i,o)=>{s.push(i+"="+o)}),r+s.join("&")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jb{constructor(){this.counters_={}}incrementCounter(e,n=1){jt(this.counters_,e)||(this.counters_[e]=0),this.counters_[e]+=n}get(){return bC(this.counters_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ic={},Tc={};function Eh(t){const e=t.toString();return Ic[e]||(Ic[e]=new jb),Ic[e]}function Ob(t,e){const n=t.toString();return Tc[n]||(Tc[n]=e()),Tc[n]}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Lb{constructor(e){this.onMessage_=e,this.pendingResponses=[],this.currentResponseNum=0,this.closeAfterResponse=-1,this.onClose=null}closeAfter(e,n){this.closeAfterResponse=e,this.onClose=n,this.closeAfterResponse<this.currentResponseNum&&(this.onClose(),this.onClose=null)}handleResponse(e,n){for(this.pendingResponses[e]=n;this.pendingResponses[this.currentResponseNum];){const r=this.pendingResponses[this.currentResponseNum];delete this.pendingResponses[this.currentResponseNum];for(let s=0;s<r.length;++s)r[s]&&Is(()=>{this.onMessage_(r[s])});if(this.currentResponseNum===this.closeAfterResponse){this.onClose&&(this.onClose(),this.onClose=null);break}this.currentResponseNum++}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const im="start",Db="close",Mb="pLPCommand",Fb="pRTLPCB",Oy="id",Ly="pw",Dy="ser",Ub="cb",zb="seg",$b="ts",Bb="d",Wb="dframe",My=1870,Fy=30,Vb=My-Fy,Hb=25e3,Gb=3e4;class Wr{constructor(e,n,r,s,i,o,a){this.connId=e,this.repoInfo=n,this.applicationId=r,this.appCheckToken=s,this.authToken=i,this.transportSessionId=o,this.lastSessionId=a,this.bytesSent=0,this.bytesReceived=0,this.everConnected_=!1,this.log_=so(e),this.stats_=Eh(n),this.urlFn=l=>(this.appCheckToken&&(l[Gu]=this.appCheckToken),jy(n,Py,l))}open(e,n){this.curSegmentNum=0,this.onDisconnect_=n,this.myPacketOrderer=new Lb(e),this.isClosed_=!1,this.connectTimeoutTimer_=setTimeout(()=>{this.log_("Timed out trying to connect."),this.onClosed_(),this.connectTimeoutTimer_=null},Math.floor(Gb)),wb(()=>{if(this.isClosed_)return;this.scriptTagHolder=new Ch((...i)=>{const[o,a,l,c,h]=i;if(this.incrementIncomingBytes_(i),!!this.scriptTagHolder)if(this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null),this.everConnected_=!0,o===im)this.id=a,this.password=l;else if(o===Db)a?(this.scriptTagHolder.sendNewPolls=!1,this.myPacketOrderer.closeAfter(a,()=>{this.onClosed_()})):this.onClosed_();else throw new Error("Unrecognized command received: "+o)},(...i)=>{const[o,a]=i;this.incrementIncomingBytes_(i),this.myPacketOrderer.handleResponse(o,a)},()=>{this.onClosed_()},this.urlFn);const r={};r[im]="t",r[Dy]=Math.floor(Math.random()*1e8),this.scriptTagHolder.uniqueCallbackIdentifier&&(r[Ub]=this.scriptTagHolder.uniqueCallbackIdentifier),r[Cy]=wh,this.transportSessionId&&(r[Ny]=this.transportSessionId),this.lastSessionId&&(r[Iy]=this.lastSessionId),this.applicationId&&(r[Ty]=this.applicationId),this.appCheckToken&&(r[Gu]=this.appCheckToken),typeof location<"u"&&location.hostname&&by.test(location.hostname)&&(r[Sy]=ky);const s=this.urlFn(r);this.log_("Connecting via long-poll to "+s),this.scriptTagHolder.addTag(s,()=>{})})}start(){this.scriptTagHolder.startLongPoll(this.id,this.password),this.addDisconnectPingFrame(this.id,this.password)}static forceAllow(){Wr.forceAllow_=!0}static forceDisallow(){Wr.forceDisallow_=!0}static isAvailable(){return Wr.forceAllow_?!0:!Wr.forceDisallow_&&typeof document<"u"&&document.createElement!=null&&!Cb()&&!Nb()}markConnectionHealthy(){}shutdown_(){this.isClosed_=!0,this.scriptTagHolder&&(this.scriptTagHolder.close(),this.scriptTagHolder=null),this.myDisconnFrame&&(document.body.removeChild(this.myDisconnFrame),this.myDisconnFrame=null),this.connectTimeoutTimer_&&(clearTimeout(this.connectTimeoutTimer_),this.connectTimeoutTimer_=null)}onClosed_(){this.isClosed_||(this.log_("Longpoll is closing itself"),this.shutdown_(),this.onDisconnect_&&(this.onDisconnect_(this.everConnected_),this.onDisconnect_=null))}close(){this.isClosed_||(this.log_("Longpoll is being closed."),this.shutdown_())}send(e){const n=ye(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const r=Nv(n),s=wy(r,Vb);for(let i=0;i<s.length;i++)this.scriptTagHolder.enqueueSegment(this.curSegmentNum,s.length,s[i]),this.curSegmentNum++}addDisconnectPingFrame(e,n){this.myDisconnFrame=document.createElement("iframe");const r={};r[Wb]="t",r[Oy]=e,r[Ly]=n,this.myDisconnFrame.src=this.urlFn(r),this.myDisconnFrame.style.display="none",document.body.appendChild(this.myDisconnFrame)}incrementIncomingBytes_(e){const n=ye(e).length;this.bytesReceived+=n,this.stats_.incrementCounter("bytes_received",n)}}class Ch{constructor(e,n,r,s){this.onDisconnect=r,this.urlFn=s,this.outstandingRequests=new Set,this.pendingSegs=[],this.currentSerial=Math.floor(Math.random()*1e8),this.sendNewPolls=!0;{this.uniqueCallbackIdentifier=yb(),window[Mb+this.uniqueCallbackIdentifier]=e,window[Fb+this.uniqueCallbackIdentifier]=n,this.myIFrame=Ch.createIFrame_();let i="";this.myIFrame.src&&this.myIFrame.src.substr(0,11)==="javascript:"&&(i='<script>document.domain="'+document.domain+'";<\/script>');const o="<html><body>"+i+"</body></html>";try{this.myIFrame.doc.open(),this.myIFrame.doc.write(o),this.myIFrame.doc.close()}catch(a){we("frame writing exception"),a.stack&&we(a.stack),we(a)}}}static createIFrame_(){const e=document.createElement("iframe");if(e.style.display="none",document.body){document.body.appendChild(e);try{e.contentWindow.document||we("No IE domain setting required")}catch{const r=document.domain;e.src="javascript:void((function(){document.open();document.domain='"+r+"';document.close();})())"}}else throw"Document body has not initialized. Wait to initialize Firebase until after the document is ready.";return e.contentDocument?e.doc=e.contentDocument:e.contentWindow?e.doc=e.contentWindow.document:e.document&&(e.doc=e.document),e}close(){this.alive=!1,this.myIFrame&&(this.myIFrame.doc.body.textContent="",setTimeout(()=>{this.myIFrame!==null&&(document.body.removeChild(this.myIFrame),this.myIFrame=null)},Math.floor(0)));const e=this.onDisconnect;e&&(this.onDisconnect=null,e())}startLongPoll(e,n){for(this.myID=e,this.myPW=n,this.alive=!0;this.newRequest_(););}newRequest_(){if(this.alive&&this.sendNewPolls&&this.outstandingRequests.size<(this.pendingSegs.length>0?2:1)){this.currentSerial++;const e={};e[Oy]=this.myID,e[Ly]=this.myPW,e[Dy]=this.currentSerial;let n=this.urlFn(e),r="",s=0;for(;this.pendingSegs.length>0&&this.pendingSegs[0].d.length+Fy+r.length<=My;){const o=this.pendingSegs.shift();r=r+"&"+zb+s+"="+o.seg+"&"+$b+s+"="+o.ts+"&"+Bb+s+"="+o.d,s++}return n=n+r,this.addLongPollTag_(n,this.currentSerial),!0}else return!1}enqueueSegment(e,n,r){this.pendingSegs.push({seg:e,ts:n,d:r}),this.alive&&this.newRequest_()}addLongPollTag_(e,n){this.outstandingRequests.add(n);const r=()=>{this.outstandingRequests.delete(n),this.newRequest_()},s=setTimeout(r,Math.floor(Hb)),i=()=>{clearTimeout(s),r()};this.addTag(e,i)}addTag(e,n){setTimeout(()=>{try{if(!this.sendNewPolls)return;const r=this.myIFrame.doc.createElement("script");r.type="text/javascript",r.async=!0,r.src=e,r.onload=r.onreadystatechange=function(){const s=r.readyState;(!s||s==="loaded"||s==="complete")&&(r.onload=r.onreadystatechange=null,r.parentNode&&r.parentNode.removeChild(r),n())},r.onerror=()=>{we("Long-poll script failed to load: "+e),this.sendNewPolls=!1,this.close()},this.myIFrame.doc.body.appendChild(r)}catch{}},Math.floor(1))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Kb=16384,qb=45e3;let Ml=null;typeof MozWebSocket<"u"?Ml=MozWebSocket:typeof WebSocket<"u"&&(Ml=WebSocket);class ft{constructor(e,n,r,s,i,o,a){this.connId=e,this.applicationId=r,this.appCheckToken=s,this.authToken=i,this.keepaliveTimer=null,this.frames=null,this.totalFrames=0,this.bytesSent=0,this.bytesReceived=0,this.log_=so(this.connId),this.stats_=Eh(n),this.connURL=ft.connectionURL_(n,o,a,s,r),this.nodeAdmin=n.nodeAdmin}static connectionURL_(e,n,r,s,i){const o={};return o[Cy]=wh,typeof location<"u"&&location.hostname&&by.test(location.hostname)&&(o[Sy]=ky),n&&(o[Ny]=n),r&&(o[Iy]=r),s&&(o[Gu]=s),i&&(o[Ty]=i),jy(e,Ry,o)}open(e,n){this.onDisconnect=n,this.onMessage=e,this.log_("Websocket connecting to "+this.connURL),this.everConnected_=!1,ir.set("previous_websocket_failure",!0);try{let r;DC(),this.mySock=new Ml(this.connURL,[],r)}catch(r){this.log_("Error instantiating WebSocket.");const s=r.message||r.data;s&&this.log_(s),this.onClosed_();return}this.mySock.onopen=()=>{this.log_("Websocket connected."),this.everConnected_=!0},this.mySock.onclose=()=>{this.log_("Websocket connection was disconnected."),this.mySock=null,this.onClosed_()},this.mySock.onmessage=r=>{this.handleIncomingFrame(r)},this.mySock.onerror=r=>{this.log_("WebSocket error.  Closing connection.");const s=r.message||r.data;s&&this.log_(s),this.onClosed_()}}start(){}static forceDisallow(){ft.forceDisallow_=!0}static isAvailable(){let e=!1;if(typeof navigator<"u"&&navigator.userAgent){const n=/Android ([0-9]{0,}\.[0-9]{0,})/,r=navigator.userAgent.match(n);r&&r.length>1&&parseFloat(r[1])<4.4&&(e=!0)}return!e&&Ml!==null&&!ft.forceDisallow_}static previouslyFailed(){return ir.isInMemoryStorage||ir.get("previous_websocket_failure")===!0}markConnectionHealthy(){ir.remove("previous_websocket_failure")}appendFrame_(e){if(this.frames.push(e),this.frames.length===this.totalFrames){const n=this.frames.join("");this.frames=null;const r=ji(n);this.onMessage(r)}}handleNewFrameCount_(e){this.totalFrames=e,this.frames=[]}extractFrameCount_(e){if(I(this.frames===null,"We already have a frame buffer"),e.length<=6){const n=Number(e);if(!isNaN(n))return this.handleNewFrameCount_(n),null}return this.handleNewFrameCount_(1),e}handleIncomingFrame(e){if(this.mySock===null)return;const n=e.data;if(this.bytesReceived+=n.length,this.stats_.incrementCounter("bytes_received",n.length),this.resetKeepAlive(),this.frames!==null)this.appendFrame_(n);else{const r=this.extractFrameCount_(n);r!==null&&this.appendFrame_(r)}}send(e){this.resetKeepAlive();const n=ye(e);this.bytesSent+=n.length,this.stats_.incrementCounter("bytes_sent",n.length);const r=wy(n,Kb);r.length>1&&this.sendString_(String(r.length));for(let s=0;s<r.length;s++)this.sendString_(r[s])}shutdown_(){this.isClosed_=!0,this.keepaliveTimer&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.mySock&&(this.mySock.close(),this.mySock=null)}onClosed_(){this.isClosed_||(this.log_("WebSocket is closing itself"),this.shutdown_(),this.onDisconnect&&(this.onDisconnect(this.everConnected_),this.onDisconnect=null))}close(){this.isClosed_||(this.log_("WebSocket is being closed"),this.shutdown_())}resetKeepAlive(){clearInterval(this.keepaliveTimer),this.keepaliveTimer=setInterval(()=>{this.mySock&&this.sendString_("0"),this.resetKeepAlive()},Math.floor(qb))}sendString_(e){try{this.mySock.send(e)}catch(n){this.log_("Exception thrown from WebSocket.send():",n.message||n.data,"Closing connection."),setTimeout(this.onClosed_.bind(this),0)}}}ft.responsesRequiredToBeHealthy=2;ft.healthyTimeout=3e4;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Mi{constructor(e){this.initTransports_(e)}static get ALL_TRANSPORTS(){return[Wr,ft]}static get IS_TRANSPORT_INITIALIZED(){return this.globalTransportInitialized_}initTransports_(e){const n=ft&&ft.isAvailable();let r=n&&!ft.previouslyFailed();if(e.webSocketOnly&&(n||Oe("wss:// URL used, but browser isn't known to support websockets.  Trying anyway."),r=!0),r)this.transports_=[ft];else{const s=this.transports_=[];for(const i of Mi.ALL_TRANSPORTS)i&&i.isAvailable()&&s.push(i);Mi.globalTransportInitialized_=!0}}initialTransport(){if(this.transports_.length>0)return this.transports_[0];throw new Error("No transports available")}upgradeTransport(){return this.transports_.length>1?this.transports_[1]:null}}Mi.globalTransportInitialized_=!1;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qb=6e4,Yb=5e3,Xb=10*1024,Jb=100*1024,Rc="t",om="d",Zb="s",lm="r",eI="e",am="o",cm="a",um="n",dm="p",tI="h";class nI{constructor(e,n,r,s,i,o,a,l,c,h){this.id=e,this.repoInfo_=n,this.applicationId_=r,this.appCheckToken_=s,this.authToken_=i,this.onMessage_=o,this.onReady_=a,this.onDisconnect_=l,this.onKill_=c,this.lastSessionId=h,this.connectionCount=0,this.pendingDataMessages=[],this.state_=0,this.log_=so("c:"+this.id+":"),this.transportManager_=new Mi(n),this.log_("Connection created"),this.start_()}start_(){const e=this.transportManager_.initialTransport();this.conn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,null,this.lastSessionId),this.primaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.conn_),r=this.disconnReceiver_(this.conn_);this.tx_=this.conn_,this.rx_=this.conn_,this.secondaryConn_=null,this.isHealthy_=!1,setTimeout(()=>{this.conn_&&this.conn_.open(n,r)},Math.floor(0));const s=e.healthyTimeout||0;s>0&&(this.healthyTimeout_=ui(()=>{this.healthyTimeout_=null,this.isHealthy_||(this.conn_&&this.conn_.bytesReceived>Jb?(this.log_("Connection exceeded healthy timeout but has received "+this.conn_.bytesReceived+" bytes.  Marking connection healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()):this.conn_&&this.conn_.bytesSent>Xb?this.log_("Connection exceeded healthy timeout but has sent "+this.conn_.bytesSent+" bytes.  Leaving connection alive."):(this.log_("Closing unhealthy connection after timeout."),this.close()))},Math.floor(s)))}nextTransportId_(){return"c:"+this.id+":"+this.connectionCount++}disconnReceiver_(e){return n=>{e===this.conn_?this.onConnectionLost_(n):e===this.secondaryConn_?(this.log_("Secondary connection lost."),this.onSecondaryConnectionLost_()):this.log_("closing an old connection")}}connReceiver_(e){return n=>{this.state_!==2&&(e===this.rx_?this.onPrimaryMessageReceived_(n):e===this.secondaryConn_?this.onSecondaryMessageReceived_(n):this.log_("message on old connection"))}}sendRequest(e){const n={t:"d",d:e};this.sendData_(n)}tryCleanupConnection(){this.tx_===this.secondaryConn_&&this.rx_===this.secondaryConn_&&(this.log_("cleaning up and promoting a connection: "+this.secondaryConn_.connId),this.conn_=this.secondaryConn_,this.secondaryConn_=null)}onSecondaryControl_(e){if(Rc in e){const n=e[Rc];n===cm?this.upgradeIfSecondaryHealthy_():n===lm?(this.log_("Got a reset on secondary, closing it"),this.secondaryConn_.close(),(this.tx_===this.secondaryConn_||this.rx_===this.secondaryConn_)&&this.close()):n===am&&(this.log_("got pong on secondary."),this.secondaryResponsesRequired_--,this.upgradeIfSecondaryHealthy_())}}onSecondaryMessageReceived_(e){const n=Bs("t",e),r=Bs("d",e);if(n==="c")this.onSecondaryControl_(r);else if(n==="d")this.pendingDataMessages.push(r);else throw new Error("Unknown protocol layer: "+n)}upgradeIfSecondaryHealthy_(){this.secondaryResponsesRequired_<=0?(this.log_("Secondary connection is healthy."),this.isHealthy_=!0,this.secondaryConn_.markConnectionHealthy(),this.proceedWithUpgrade_()):(this.log_("sending ping on secondary."),this.secondaryConn_.send({t:"c",d:{t:dm,d:{}}}))}proceedWithUpgrade_(){this.secondaryConn_.start(),this.log_("sending client ack on secondary"),this.secondaryConn_.send({t:"c",d:{t:cm,d:{}}}),this.log_("Ending transmission on primary"),this.conn_.send({t:"c",d:{t:um,d:{}}}),this.tx_=this.secondaryConn_,this.tryCleanupConnection()}onPrimaryMessageReceived_(e){const n=Bs("t",e),r=Bs("d",e);n==="c"?this.onControl_(r):n==="d"&&this.onDataMessage_(r)}onDataMessage_(e){this.onPrimaryResponse_(),this.onMessage_(e)}onPrimaryResponse_(){this.isHealthy_||(this.primaryResponsesRequired_--,this.primaryResponsesRequired_<=0&&(this.log_("Primary connection is healthy."),this.isHealthy_=!0,this.conn_.markConnectionHealthy()))}onControl_(e){const n=Bs(Rc,e);if(om in e){const r=e[om];if(n===tI){const s=Object.assign({},r);this.repoInfo_.isUsingEmulator&&(s.h=this.repoInfo_.host),this.onHandshake_(s)}else if(n===um){this.log_("recvd end transmission on primary"),this.rx_=this.secondaryConn_;for(let s=0;s<this.pendingDataMessages.length;++s)this.onDataMessage_(this.pendingDataMessages[s]);this.pendingDataMessages=[],this.tryCleanupConnection()}else n===Zb?this.onConnectionShutdown_(r):n===lm?this.onReset_(r):n===eI?Hu("Server Error: "+r):n===am?(this.log_("got pong on primary."),this.onPrimaryResponse_(),this.sendPingOnPrimaryIfNecessary_()):Hu("Unknown control packet command: "+n)}}onHandshake_(e){const n=e.ts,r=e.v,s=e.h;this.sessionId=e.s,this.repoInfo_.host=s,this.state_===0&&(this.conn_.start(),this.onConnectionEstablished_(this.conn_,n),wh!==r&&Oe("Protocol version mismatch detected"),this.tryStartUpgrade_())}tryStartUpgrade_(){const e=this.transportManager_.upgradeTransport();e&&this.startUpgrade_(e)}startUpgrade_(e){this.secondaryConn_=new e(this.nextTransportId_(),this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,this.sessionId),this.secondaryResponsesRequired_=e.responsesRequiredToBeHealthy||0;const n=this.connReceiver_(this.secondaryConn_),r=this.disconnReceiver_(this.secondaryConn_);this.secondaryConn_.open(n,r),ui(()=>{this.secondaryConn_&&(this.log_("Timed out trying to upgrade."),this.secondaryConn_.close())},Math.floor(Qb))}onReset_(e){this.log_("Reset packet received.  New host: "+e),this.repoInfo_.host=e,this.state_===1?this.close():(this.closeConnections_(),this.start_())}onConnectionEstablished_(e,n){this.log_("Realtime connection established."),this.conn_=e,this.state_=1,this.onReady_&&(this.onReady_(n,this.sessionId),this.onReady_=null),this.primaryResponsesRequired_===0?(this.log_("Primary connection is healthy."),this.isHealthy_=!0):ui(()=>{this.sendPingOnPrimaryIfNecessary_()},Math.floor(Yb))}sendPingOnPrimaryIfNecessary_(){!this.isHealthy_&&this.state_===1&&(this.log_("sending ping on primary."),this.sendData_({t:"c",d:{t:dm,d:{}}}))}onSecondaryConnectionLost_(){const e=this.secondaryConn_;this.secondaryConn_=null,(this.tx_===e||this.rx_===e)&&this.close()}onConnectionLost_(e){this.conn_=null,!e&&this.state_===0?(this.log_("Realtime connection failed."),this.repoInfo_.isCacheableHost()&&(ir.remove("host:"+this.repoInfo_.host),this.repoInfo_.internalHost=this.repoInfo_.host)):this.state_===1&&this.log_("Realtime connection lost."),this.close()}onConnectionShutdown_(e){this.log_("Connection shutdown command received. Shutting down..."),this.onKill_&&(this.onKill_(e),this.onKill_=null),this.onDisconnect_=null,this.close()}sendData_(e){if(this.state_!==1)throw"Connection is not connected";this.tx_.send(e)}close(){this.state_!==2&&(this.log_("Closing realtime connection."),this.state_=2,this.closeConnections_(),this.onDisconnect_&&(this.onDisconnect_(),this.onDisconnect_=null))}closeConnections_(){this.log_("Shutting down all connections"),this.conn_&&(this.conn_.close(),this.conn_=null),this.secondaryConn_&&(this.secondaryConn_.close(),this.secondaryConn_=null),this.healthyTimeout_&&(clearTimeout(this.healthyTimeout_),this.healthyTimeout_=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Uy{put(e,n,r,s){}merge(e,n,r,s){}refreshAuthToken(e){}refreshAppCheckToken(e){}onDisconnectPut(e,n,r){}onDisconnectMerge(e,n,r){}onDisconnectCancel(e,n){}reportStats(e){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zy{constructor(e){this.allowedEvents_=e,this.listeners_={},I(Array.isArray(e)&&e.length>0,"Requires a non-empty array")}trigger(e,...n){if(Array.isArray(this.listeners_[e])){const r=[...this.listeners_[e]];for(let s=0;s<r.length;s++)r[s].callback.apply(r[s].context,n)}}on(e,n,r){this.validateEventType_(e),this.listeners_[e]=this.listeners_[e]||[],this.listeners_[e].push({callback:n,context:r});const s=this.getInitialEvent(e);s&&n.apply(r,s)}off(e,n,r){this.validateEventType_(e);const s=this.listeners_[e]||[];for(let i=0;i<s.length;i++)if(s[i].callback===n&&(!r||r===s[i].context)){s.splice(i,1);return}}validateEventType_(e){I(this.allowedEvents_.find(n=>n===e),"Unknown event: "+e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Fl extends zy{constructor(){super(["online"]),this.online_=!0,typeof window<"u"&&typeof window.addEventListener<"u"&&!oh()&&(window.addEventListener("online",()=>{this.online_||(this.online_=!0,this.trigger("online",!0))},!1),window.addEventListener("offline",()=>{this.online_&&(this.online_=!1,this.trigger("online",!1))},!1))}static getInstance(){return new Fl}getInitialEvent(e){return I(e==="online","Unknown event type: "+e),[this.online_]}currentlyOnline(){return this.online_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const hm=32,fm=768;class G{constructor(e,n){if(n===void 0){this.pieces_=e.split("/");let r=0;for(let s=0;s<this.pieces_.length;s++)this.pieces_[s].length>0&&(this.pieces_[r]=this.pieces_[s],r++);this.pieces_.length=r,this.pieceNum_=0}else this.pieces_=e,this.pieceNum_=n}toString(){let e="";for(let n=this.pieceNum_;n<this.pieces_.length;n++)this.pieces_[n]!==""&&(e+="/"+this.pieces_[n]);return e||"/"}}function W(){return new G("")}function F(t){return t.pieceNum_>=t.pieces_.length?null:t.pieces_[t.pieceNum_]}function Un(t){return t.pieces_.length-t.pieceNum_}function q(t){let e=t.pieceNum_;return e<t.pieces_.length&&e++,new G(t.pieces_,e)}function Nh(t){return t.pieceNum_<t.pieces_.length?t.pieces_[t.pieces_.length-1]:null}function rI(t){let e="";for(let n=t.pieceNum_;n<t.pieces_.length;n++)t.pieces_[n]!==""&&(e+="/"+encodeURIComponent(String(t.pieces_[n])));return e||"/"}function Fi(t,e=0){return t.pieces_.slice(t.pieceNum_+e)}function $y(t){if(t.pieceNum_>=t.pieces_.length)return null;const e=[];for(let n=t.pieceNum_;n<t.pieces_.length-1;n++)e.push(t.pieces_[n]);return new G(e,0)}function ie(t,e){const n=[];for(let r=t.pieceNum_;r<t.pieces_.length;r++)n.push(t.pieces_[r]);if(e instanceof G)for(let r=e.pieceNum_;r<e.pieces_.length;r++)n.push(e.pieces_[r]);else{const r=e.split("/");for(let s=0;s<r.length;s++)r[s].length>0&&n.push(r[s])}return new G(n,0)}function z(t){return t.pieceNum_>=t.pieces_.length}function ze(t,e){const n=F(t),r=F(e);if(n===null)return e;if(n===r)return ze(q(t),q(e));throw new Error("INTERNAL ERROR: innerPath ("+e+") is not within outerPath ("+t+")")}function sI(t,e){const n=Fi(t,0),r=Fi(e,0);for(let s=0;s<n.length&&s<r.length;s++){const i=Sr(n[s],r[s]);if(i!==0)return i}return n.length===r.length?0:n.length<r.length?-1:1}function Sh(t,e){if(Un(t)!==Un(e))return!1;for(let n=t.pieceNum_,r=e.pieceNum_;n<=t.pieces_.length;n++,r++)if(t.pieces_[n]!==e.pieces_[r])return!1;return!0}function it(t,e){let n=t.pieceNum_,r=e.pieceNum_;if(Un(t)>Un(e))return!1;for(;n<t.pieces_.length;){if(t.pieces_[n]!==e.pieces_[r])return!1;++n,++r}return!0}class iI{constructor(e,n){this.errorPrefix_=n,this.parts_=Fi(e,0),this.byteLength_=Math.max(1,this.parts_.length);for(let r=0;r<this.parts_.length;r++)this.byteLength_+=Ca(this.parts_[r]);By(this)}}function oI(t,e){t.parts_.length>0&&(t.byteLength_+=1),t.parts_.push(e),t.byteLength_+=Ca(e),By(t)}function lI(t){const e=t.parts_.pop();t.byteLength_-=Ca(e),t.parts_.length>0&&(t.byteLength_-=1)}function By(t){if(t.byteLength_>fm)throw new Error(t.errorPrefix_+"has a key path longer than "+fm+" bytes ("+t.byteLength_+").");if(t.parts_.length>hm)throw new Error(t.errorPrefix_+"path specified exceeds the maximum depth that can be written ("+hm+") or object contains a cycle "+tr(t))}function tr(t){return t.parts_.length===0?"":"in property '"+t.parts_.join(".")+"'"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kh extends zy{constructor(){super(["visible"]);let e,n;typeof document<"u"&&typeof document.addEventListener<"u"&&(typeof document.hidden<"u"?(n="visibilitychange",e="hidden"):typeof document.mozHidden<"u"?(n="mozvisibilitychange",e="mozHidden"):typeof document.msHidden<"u"?(n="msvisibilitychange",e="msHidden"):typeof document.webkitHidden<"u"&&(n="webkitvisibilitychange",e="webkitHidden")),this.visible_=!0,n&&document.addEventListener(n,()=>{const r=!document[e];r!==this.visible_&&(this.visible_=r,this.trigger("visible",r))},!1)}static getInstance(){return new kh}getInitialEvent(e){return I(e==="visible","Unknown event type: "+e),[this.visible_]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ws=1e3,aI=60*5*1e3,pm=30*1e3,cI=1.3,uI=3e4,dI="server_kill",mm=3;class Gt extends Uy{constructor(e,n,r,s,i,o,a,l){if(super(),this.repoInfo_=e,this.applicationId_=n,this.onDataUpdate_=r,this.onConnectStatus_=s,this.onServerInfoUpdate_=i,this.authTokenProvider_=o,this.appCheckTokenProvider_=a,this.authOverride_=l,this.id=Gt.nextPersistentConnectionId_++,this.log_=so("p:"+this.id+":"),this.interruptReasons_={},this.listens=new Map,this.outstandingPuts_=[],this.outstandingGets_=[],this.outstandingPutCount_=0,this.outstandingGetCount_=0,this.onDisconnectRequestQueue_=[],this.connected_=!1,this.reconnectDelay_=Ws,this.maxReconnectDelay_=aI,this.securityDebugCallback_=null,this.lastSessionId=null,this.establishConnectionTimer_=null,this.visible_=!1,this.requestCBHash_={},this.requestNumber_=0,this.realtime_=null,this.authToken_=null,this.appCheckToken_=null,this.forceTokenRefresh_=!1,this.invalidAuthTokenCount_=0,this.invalidAppCheckTokenCount_=0,this.firstConnection_=!0,this.lastConnectionAttemptTime_=null,this.lastConnectionEstablishedTime_=null,l)throw new Error("Auth override specified in options, but not supported on non Node.js platforms");kh.getInstance().on("visible",this.onVisible_,this),e.host.indexOf("fblocal")===-1&&Fl.getInstance().on("online",this.onOnline_,this)}sendRequest(e,n,r){const s=++this.requestNumber_,i={r:s,a:e,b:n};this.log_(ye(i)),I(this.connected_,"sendRequest call when we're not connected not allowed."),this.realtime_.sendRequest(i),r&&(this.requestCBHash_[s]=r)}get(e){this.initConnection_();const n=new Ji,s={action:"g",request:{p:e._path.toString(),q:e._queryObject},onComplete:o=>{const a=o.d;o.s==="ok"?n.resolve(a):n.reject(a)}};this.outstandingGets_.push(s),this.outstandingGetCount_++;const i=this.outstandingGets_.length-1;return this.connected_&&this.sendGet_(i),n.promise}listen(e,n,r,s){this.initConnection_();const i=e._queryIdentifier,o=e._path.toString();this.log_("Listen called for "+o+" "+i),this.listens.has(o)||this.listens.set(o,new Map),I(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"listen() called for non-default but complete query"),I(!this.listens.get(o).has(i),"listen() called twice for same path/queryId.");const a={onComplete:s,hashFn:n,query:e,tag:r};this.listens.get(o).set(i,a),this.connected_&&this.sendListen_(a)}sendGet_(e){const n=this.outstandingGets_[e];this.sendRequest("g",n.request,r=>{delete this.outstandingGets_[e],this.outstandingGetCount_--,this.outstandingGetCount_===0&&(this.outstandingGets_=[]),n.onComplete&&n.onComplete(r)})}sendListen_(e){const n=e.query,r=n._path.toString(),s=n._queryIdentifier;this.log_("Listen on "+r+" for "+s);const i={p:r},o="q";e.tag&&(i.q=n._queryObject,i.t=e.tag),i.h=e.hashFn(),this.sendRequest(o,i,a=>{const l=a.d,c=a.s;Gt.warnOnListenWarnings_(l,n),(this.listens.get(r)&&this.listens.get(r).get(s))===e&&(this.log_("listen response",a),c!=="ok"&&this.removeListen_(r,s),e.onComplete&&e.onComplete(c,l))})}static warnOnListenWarnings_(e,n){if(e&&typeof e=="object"&&jt(e,"w")){const r=ds(e,"w");if(Array.isArray(r)&&~r.indexOf("no_index")){const s='".indexOn": "'+n._queryParams.getIndex().toString()+'"',i=n._path.toString();Oe(`Using an unspecified index. Your data will be downloaded and filtered on the client. Consider adding ${s} at ${i} to your security rules for better performance.`)}}}refreshAuthToken(e){this.authToken_=e,this.log_("Auth token refreshed"),this.authToken_?this.tryAuth():this.connected_&&this.sendRequest("unauth",{},()=>{}),this.reduceReconnectDelayIfAdminCredential_(e)}reduceReconnectDelayIfAdminCredential_(e){(e&&e.length===40||WC(e))&&(this.log_("Admin auth credential detected.  Reducing max reconnect time."),this.maxReconnectDelay_=pm)}refreshAppCheckToken(e){this.appCheckToken_=e,this.log_("App check token refreshed"),this.appCheckToken_?this.tryAppCheck():this.connected_&&this.sendRequest("unappeck",{},()=>{})}tryAuth(){if(this.connected_&&this.authToken_){const e=this.authToken_,n=BC(e)?"auth":"gauth",r={cred:e};this.authOverride_===null?r.noauth=!0:typeof this.authOverride_=="object"&&(r.authvar=this.authOverride_),this.sendRequest(n,r,s=>{const i=s.s,o=s.d||"error";this.authToken_===e&&(i==="ok"?this.invalidAuthTokenCount_=0:this.onAuthRevoked_(i,o))})}}tryAppCheck(){this.connected_&&this.appCheckToken_&&this.sendRequest("appcheck",{token:this.appCheckToken_},e=>{const n=e.s,r=e.d||"error";n==="ok"?this.invalidAppCheckTokenCount_=0:this.onAppCheckRevoked_(n,r)})}unlisten(e,n){const r=e._path.toString(),s=e._queryIdentifier;this.log_("Unlisten called for "+r+" "+s),I(e._queryParams.isDefault()||!e._queryParams.loadsAllData(),"unlisten() called for non-default but complete query"),this.removeListen_(r,s)&&this.connected_&&this.sendUnlisten_(r,s,e._queryObject,n)}sendUnlisten_(e,n,r,s){this.log_("Unlisten on "+e+" for "+n);const i={p:e},o="n";s&&(i.q=r,i.t=s),this.sendRequest(o,i)}onDisconnectPut(e,n,r){this.initConnection_(),this.connected_?this.sendOnDisconnect_("o",e,n,r):this.onDisconnectRequestQueue_.push({pathString:e,action:"o",data:n,onComplete:r})}onDisconnectMerge(e,n,r){this.initConnection_(),this.connected_?this.sendOnDisconnect_("om",e,n,r):this.onDisconnectRequestQueue_.push({pathString:e,action:"om",data:n,onComplete:r})}onDisconnectCancel(e,n){this.initConnection_(),this.connected_?this.sendOnDisconnect_("oc",e,null,n):this.onDisconnectRequestQueue_.push({pathString:e,action:"oc",data:null,onComplete:n})}sendOnDisconnect_(e,n,r,s){const i={p:n,d:r};this.log_("onDisconnect "+e,i),this.sendRequest(e,i,o=>{s&&setTimeout(()=>{s(o.s,o.d)},Math.floor(0))})}put(e,n,r,s){this.putInternal("p",e,n,r,s)}merge(e,n,r,s){this.putInternal("m",e,n,r,s)}putInternal(e,n,r,s,i){this.initConnection_();const o={p:n,d:r};i!==void 0&&(o.h=i),this.outstandingPuts_.push({action:e,request:o,onComplete:s}),this.outstandingPutCount_++;const a=this.outstandingPuts_.length-1;this.connected_?this.sendPut_(a):this.log_("Buffering put: "+n)}sendPut_(e){const n=this.outstandingPuts_[e].action,r=this.outstandingPuts_[e].request,s=this.outstandingPuts_[e].onComplete;this.outstandingPuts_[e].queued=this.connected_,this.sendRequest(n,r,i=>{this.log_(n+" response",i),delete this.outstandingPuts_[e],this.outstandingPutCount_--,this.outstandingPutCount_===0&&(this.outstandingPuts_=[]),s&&s(i.s,i.d)})}reportStats(e){if(this.connected_){const n={c:e};this.log_("reportStats",n),this.sendRequest("s",n,r=>{if(r.s!=="ok"){const i=r.d;this.log_("reportStats","Error sending stats: "+i)}})}}onDataMessage_(e){if("r"in e){this.log_("from server: "+ye(e));const n=e.r,r=this.requestCBHash_[n];r&&(delete this.requestCBHash_[n],r(e.b))}else{if("error"in e)throw"A server-side error has occurred: "+e.error;"a"in e&&this.onDataPush_(e.a,e.b)}}onDataPush_(e,n){this.log_("handleServerMessage",e,n),e==="d"?this.onDataUpdate_(n.p,n.d,!1,n.t):e==="m"?this.onDataUpdate_(n.p,n.d,!0,n.t):e==="c"?this.onListenRevoked_(n.p,n.q):e==="ac"?this.onAuthRevoked_(n.s,n.d):e==="apc"?this.onAppCheckRevoked_(n.s,n.d):e==="sd"?this.onSecurityDebugPacket_(n):Hu("Unrecognized action received from server: "+ye(e)+`
Are you using the latest client?`)}onReady_(e,n){this.log_("connection ready"),this.connected_=!0,this.lastConnectionEstablishedTime_=new Date().getTime(),this.handleTimestamp_(e),this.lastSessionId=n,this.firstConnection_&&this.sendConnectStats_(),this.restoreState_(),this.firstConnection_=!1,this.onConnectStatus_(!0)}scheduleConnect_(e){I(!this.realtime_,"Scheduling a connect when we're already connected/ing?"),this.establishConnectionTimer_&&clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=setTimeout(()=>{this.establishConnectionTimer_=null,this.establishConnection_()},Math.floor(e))}initConnection_(){!this.realtime_&&this.firstConnection_&&this.scheduleConnect_(0)}onVisible_(e){e&&!this.visible_&&this.reconnectDelay_===this.maxReconnectDelay_&&(this.log_("Window became visible.  Reducing delay."),this.reconnectDelay_=Ws,this.realtime_||this.scheduleConnect_(0)),this.visible_=e}onOnline_(e){e?(this.log_("Browser went online."),this.reconnectDelay_=Ws,this.realtime_||this.scheduleConnect_(0)):(this.log_("Browser went offline.  Killing connection."),this.realtime_&&this.realtime_.close())}onRealtimeDisconnect_(){if(this.log_("data client disconnected"),this.connected_=!1,this.realtime_=null,this.cancelSentTransactions_(),this.requestCBHash_={},this.shouldReconnect_()){this.visible_?this.lastConnectionEstablishedTime_&&(new Date().getTime()-this.lastConnectionEstablishedTime_>uI&&(this.reconnectDelay_=Ws),this.lastConnectionEstablishedTime_=null):(this.log_("Window isn't visible.  Delaying reconnect."),this.reconnectDelay_=this.maxReconnectDelay_,this.lastConnectionAttemptTime_=new Date().getTime());const e=new Date().getTime()-this.lastConnectionAttemptTime_;let n=Math.max(0,this.reconnectDelay_-e);n=Math.random()*n,this.log_("Trying to reconnect in "+n+"ms"),this.scheduleConnect_(n),this.reconnectDelay_=Math.min(this.maxReconnectDelay_,this.reconnectDelay_*cI)}this.onConnectStatus_(!1)}async establishConnection_(){if(this.shouldReconnect_()){this.log_("Making a connection attempt"),this.lastConnectionAttemptTime_=new Date().getTime(),this.lastConnectionEstablishedTime_=null;const e=this.onDataMessage_.bind(this),n=this.onReady_.bind(this),r=this.onRealtimeDisconnect_.bind(this),s=this.id+":"+Gt.nextConnectionId_++,i=this.lastSessionId;let o=!1,a=null;const l=function(){a?a.close():(o=!0,r())},c=function(d){I(a,"sendRequest call when we're not connected not allowed."),a.sendRequest(d)};this.realtime_={close:l,sendRequest:c};const h=this.forceTokenRefresh_;this.forceTokenRefresh_=!1;try{const[d,f]=await Promise.all([this.authTokenProvider_.getToken(h),this.appCheckTokenProvider_.getToken(h)]);o?we("getToken() completed but was canceled"):(we("getToken() completed. Creating connection."),this.authToken_=d&&d.accessToken,this.appCheckToken_=f&&f.token,a=new nI(s,this.repoInfo_,this.applicationId_,this.appCheckToken_,this.authToken_,e,n,r,m=>{Oe(m+" ("+this.repoInfo_.toString()+")"),this.interrupt(dI)},i))}catch(d){this.log_("Failed to get token: "+d),o||(this.repoInfo_.nodeAdmin&&Oe(d),l())}}}interrupt(e){we("Interrupting connection for reason: "+e),this.interruptReasons_[e]=!0,this.realtime_?this.realtime_.close():(this.establishConnectionTimer_&&(clearTimeout(this.establishConnectionTimer_),this.establishConnectionTimer_=null),this.connected_&&this.onRealtimeDisconnect_())}resume(e){we("Resuming connection for reason: "+e),delete this.interruptReasons_[e],Du(this.interruptReasons_)&&(this.reconnectDelay_=Ws,this.realtime_||this.scheduleConnect_(0))}handleTimestamp_(e){const n=e-new Date().getTime();this.onServerInfoUpdate_({serverTimeOffset:n})}cancelSentTransactions_(){for(let e=0;e<this.outstandingPuts_.length;e++){const n=this.outstandingPuts_[e];n&&"h"in n.request&&n.queued&&(n.onComplete&&n.onComplete("disconnect"),delete this.outstandingPuts_[e],this.outstandingPutCount_--)}this.outstandingPutCount_===0&&(this.outstandingPuts_=[])}onListenRevoked_(e,n){let r;n?r=n.map(i=>xh(i)).join("$"):r="default";const s=this.removeListen_(e,r);s&&s.onComplete&&s.onComplete("permission_denied")}removeListen_(e,n){const r=new G(e).toString();let s;if(this.listens.has(r)){const i=this.listens.get(r);s=i.get(n),i.delete(n),i.size===0&&this.listens.delete(r)}else s=void 0;return s}onAuthRevoked_(e,n){we("Auth token revoked: "+e+"/"+n),this.authToken_=null,this.forceTokenRefresh_=!0,this.realtime_.close(),(e==="invalid_token"||e==="permission_denied")&&(this.invalidAuthTokenCount_++,this.invalidAuthTokenCount_>=mm&&(this.reconnectDelay_=pm,this.authTokenProvider_.notifyForInvalidToken()))}onAppCheckRevoked_(e,n){we("App check token revoked: "+e+"/"+n),this.appCheckToken_=null,this.forceTokenRefresh_=!0,(e==="invalid_token"||e==="permission_denied")&&(this.invalidAppCheckTokenCount_++,this.invalidAppCheckTokenCount_>=mm&&this.appCheckTokenProvider_.notifyForInvalidToken())}onSecurityDebugPacket_(e){this.securityDebugCallback_?this.securityDebugCallback_(e):"msg"in e&&console.log("FIREBASE: "+e.msg.replace(`
`,`
FIREBASE: `))}restoreState_(){this.tryAuth(),this.tryAppCheck();for(const e of this.listens.values())for(const n of e.values())this.sendListen_(n);for(let e=0;e<this.outstandingPuts_.length;e++)this.outstandingPuts_[e]&&this.sendPut_(e);for(;this.onDisconnectRequestQueue_.length;){const e=this.onDisconnectRequestQueue_.shift();this.sendOnDisconnect_(e.action,e.pathString,e.data,e.onComplete)}for(let e=0;e<this.outstandingGets_.length;e++)this.outstandingGets_[e]&&this.sendGet_(e)}sendConnectStats_(){const e={};let n="js";e["sdk."+n+"."+yy.replace(/\./g,"-")]=1,oh()?e["framework.cordova"]=1:Pv()&&(e["framework.reactnative"]=1),this.reportStats(e)}shouldReconnect_(){const e=Fl.getInstance().currentlyOnline();return Du(this.interruptReasons_)&&e}}Gt.nextPersistentConnectionId_=0;Gt.nextConnectionId_=0;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class U{constructor(e,n){this.name=e,this.node=n}static Wrap(e,n){return new U(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ra{getCompare(){return this.compare.bind(this)}indexedValueChanged(e,n){const r=new U(fs,e),s=new U(fs,n);return this.compare(r,s)!==0}minPost(){return U.MIN}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ro;class Wy extends Ra{static get __EMPTY_NODE(){return Ro}static set __EMPTY_NODE(e){Ro=e}compare(e,n){return Sr(e.name,n.name)}isDefinedOn(e){throw Ns("KeyIndex.isDefinedOn not expected to be called.")}indexedValueChanged(e,n){return!1}minPost(){return U.MIN}maxPost(){return new U(mr,Ro)}makePost(e,n){return I(typeof e=="string","KeyIndex indexValue must always be a string."),new U(e,Ro)}toString(){return".key"}}const es=new Wy;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Po{constructor(e,n,r,s,i=null){this.isReverse_=s,this.resultGenerator_=i,this.nodeStack_=[];let o=1;for(;!e.isEmpty();)if(e=e,o=n?r(e.key,n):1,s&&(o*=-1),o<0)this.isReverse_?e=e.left:e=e.right;else if(o===0){this.nodeStack_.push(e);break}else this.nodeStack_.push(e),this.isReverse_?e=e.right:e=e.left}getNext(){if(this.nodeStack_.length===0)return null;let e=this.nodeStack_.pop(),n;if(this.resultGenerator_?n=this.resultGenerator_(e.key,e.value):n={key:e.key,value:e.value},this.isReverse_)for(e=e.left;!e.isEmpty();)this.nodeStack_.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack_.push(e),e=e.left;return n}hasNext(){return this.nodeStack_.length>0}peek(){if(this.nodeStack_.length===0)return null;const e=this.nodeStack_[this.nodeStack_.length-1];return this.resultGenerator_?this.resultGenerator_(e.key,e.value):{key:e.key,value:e.value}}}class ge{constructor(e,n,r,s,i){this.key=e,this.value=n,this.color=r??ge.RED,this.left=s??$e.EMPTY_NODE,this.right=i??$e.EMPTY_NODE}copy(e,n,r,s,i){return new ge(e??this.key,n??this.value,r??this.color,s??this.left,i??this.right)}count(){return this.left.count()+1+this.right.count()}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||!!e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min_(){return this.left.isEmpty()?this:this.left.min_()}minKey(){return this.min_().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,n,r){let s=this;const i=r(e,s.key);return i<0?s=s.copy(null,null,null,s.left.insert(e,n,r),null):i===0?s=s.copy(null,n,null,null,null):s=s.copy(null,null,null,null,s.right.insert(e,n,r)),s.fixUp_()}removeMin_(){if(this.left.isEmpty())return $e.EMPTY_NODE;let e=this;return!e.left.isRed_()&&!e.left.left.isRed_()&&(e=e.moveRedLeft_()),e=e.copy(null,null,null,e.left.removeMin_(),null),e.fixUp_()}remove(e,n){let r,s;if(r=this,n(e,r.key)<0)!r.left.isEmpty()&&!r.left.isRed_()&&!r.left.left.isRed_()&&(r=r.moveRedLeft_()),r=r.copy(null,null,null,r.left.remove(e,n),null);else{if(r.left.isRed_()&&(r=r.rotateRight_()),!r.right.isEmpty()&&!r.right.isRed_()&&!r.right.left.isRed_()&&(r=r.moveRedRight_()),n(e,r.key)===0){if(r.right.isEmpty())return $e.EMPTY_NODE;s=r.right.min_(),r=r.copy(s.key,s.value,null,null,r.right.removeMin_())}r=r.copy(null,null,null,null,r.right.remove(e,n))}return r.fixUp_()}isRed_(){return this.color}fixUp_(){let e=this;return e.right.isRed_()&&!e.left.isRed_()&&(e=e.rotateLeft_()),e.left.isRed_()&&e.left.left.isRed_()&&(e=e.rotateRight_()),e.left.isRed_()&&e.right.isRed_()&&(e=e.colorFlip_()),e}moveRedLeft_(){let e=this.colorFlip_();return e.right.left.isRed_()&&(e=e.copy(null,null,null,null,e.right.rotateRight_()),e=e.rotateLeft_(),e=e.colorFlip_()),e}moveRedRight_(){let e=this.colorFlip_();return e.left.left.isRed_()&&(e=e.rotateRight_(),e=e.colorFlip_()),e}rotateLeft_(){const e=this.copy(null,null,ge.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight_(){const e=this.copy(null,null,ge.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip_(){const e=this.left.copy(null,null,!this.left.color,null,null),n=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,n)}checkMaxDepth_(){const e=this.check_();return Math.pow(2,e)<=this.count()+1}check_(){if(this.isRed_()&&this.left.isRed_())throw new Error("Red node has red child("+this.key+","+this.value+")");if(this.right.isRed_())throw new Error("Right child of ("+this.key+","+this.value+") is red");const e=this.left.check_();if(e!==this.right.check_())throw new Error("Black depths differ");return e+(this.isRed_()?0:1)}}ge.RED=!0;ge.BLACK=!1;class hI{copy(e,n,r,s,i){return this}insert(e,n,r){return new ge(e,n,null)}remove(e,n){return this}count(){return 0}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}check_(){return 0}isRed_(){return!1}}class $e{constructor(e,n=$e.EMPTY_NODE){this.comparator_=e,this.root_=n}insert(e,n){return new $e(this.comparator_,this.root_.insert(e,n,this.comparator_).copy(null,null,ge.BLACK,null,null))}remove(e){return new $e(this.comparator_,this.root_.remove(e,this.comparator_).copy(null,null,ge.BLACK,null,null))}get(e){let n,r=this.root_;for(;!r.isEmpty();){if(n=this.comparator_(e,r.key),n===0)return r.value;n<0?r=r.left:n>0&&(r=r.right)}return null}getPredecessorKey(e){let n,r=this.root_,s=null;for(;!r.isEmpty();)if(n=this.comparator_(e,r.key),n===0){if(r.left.isEmpty())return s?s.key:null;for(r=r.left;!r.right.isEmpty();)r=r.right;return r.key}else n<0?r=r.left:n>0&&(s=r,r=r.right);throw new Error("Attempted to find predecessor key for a nonexistent key.  What gives?")}isEmpty(){return this.root_.isEmpty()}count(){return this.root_.count()}minKey(){return this.root_.minKey()}maxKey(){return this.root_.maxKey()}inorderTraversal(e){return this.root_.inorderTraversal(e)}reverseTraversal(e){return this.root_.reverseTraversal(e)}getIterator(e){return new Po(this.root_,null,this.comparator_,!1,e)}getIteratorFrom(e,n){return new Po(this.root_,e,this.comparator_,!1,n)}getReverseIteratorFrom(e,n){return new Po(this.root_,e,this.comparator_,!0,n)}getReverseIterator(e){return new Po(this.root_,null,this.comparator_,!0,e)}}$e.EMPTY_NODE=new hI;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fI(t,e){return Sr(t.name,e.name)}function bh(t,e){return Sr(t,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ku;function pI(t){Ku=t}const Vy=function(t){return typeof t=="number"?"number:"+Ey(t):"string:"+t},Hy=function(t){if(t.isLeafNode()){const e=t.val();I(typeof e=="string"||typeof e=="number"||typeof e=="object"&&jt(e,".sv"),"Priority must be a string or number.")}else I(t===Ku||t.isEmpty(),"priority of unexpected type.");I(t===Ku||t.getPriority().isEmpty(),"Priority nodes can't have a priority of their own.")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let gm;class pe{constructor(e,n=pe.__childrenNodeConstructor.EMPTY_NODE){this.value_=e,this.priorityNode_=n,this.lazyHash_=null,I(this.value_!==void 0&&this.value_!==null,"LeafNode shouldn't be created with null/undefined value."),Hy(this.priorityNode_)}static set __childrenNodeConstructor(e){gm=e}static get __childrenNodeConstructor(){return gm}isLeafNode(){return!0}getPriority(){return this.priorityNode_}updatePriority(e){return new pe(this.value_,e)}getImmediateChild(e){return e===".priority"?this.priorityNode_:pe.__childrenNodeConstructor.EMPTY_NODE}getChild(e){return z(e)?this:F(e)===".priority"?this.priorityNode_:pe.__childrenNodeConstructor.EMPTY_NODE}hasChild(){return!1}getPredecessorChildName(e,n){return null}updateImmediateChild(e,n){return e===".priority"?this.updatePriority(n):n.isEmpty()&&e!==".priority"?this:pe.__childrenNodeConstructor.EMPTY_NODE.updateImmediateChild(e,n).updatePriority(this.priorityNode_)}updateChild(e,n){const r=F(e);return r===null?n:n.isEmpty()&&r!==".priority"?this:(I(r!==".priority"||Un(e)===1,".priority must be the last token in a path"),this.updateImmediateChild(r,pe.__childrenNodeConstructor.EMPTY_NODE.updateChild(q(e),n)))}isEmpty(){return!1}numChildren(){return 0}forEachChild(e,n){return!1}val(e){return e&&!this.getPriority().isEmpty()?{".value":this.getValue(),".priority":this.getPriority().val()}:this.getValue()}hash(){if(this.lazyHash_===null){let e="";this.priorityNode_.isEmpty()||(e+="priority:"+Vy(this.priorityNode_.val())+":");const n=typeof this.value_;e+=n+":",n==="number"?e+=Ey(this.value_):e+=this.value_,this.lazyHash_=xy(e)}return this.lazyHash_}getValue(){return this.value_}compareTo(e){return e===pe.__childrenNodeConstructor.EMPTY_NODE?1:e instanceof pe.__childrenNodeConstructor?-1:(I(e.isLeafNode(),"Unknown node type"),this.compareToLeafNode_(e))}compareToLeafNode_(e){const n=typeof e.value_,r=typeof this.value_,s=pe.VALUE_TYPE_ORDER.indexOf(n),i=pe.VALUE_TYPE_ORDER.indexOf(r);return I(s>=0,"Unknown leaf type: "+n),I(i>=0,"Unknown leaf type: "+r),s===i?r==="object"?0:this.value_<e.value_?-1:this.value_===e.value_?0:1:i-s}withIndex(){return this}isIndexed(){return!0}equals(e){if(e===this)return!0;if(e.isLeafNode()){const n=e;return this.value_===n.value_&&this.priorityNode_.equals(n.priorityNode_)}else return!1}}pe.VALUE_TYPE_ORDER=["object","boolean","number","string"];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Gy,Ky;function mI(t){Gy=t}function gI(t){Ky=t}class vI extends Ra{compare(e,n){const r=e.node.getPriority(),s=n.node.getPriority(),i=r.compareTo(s);return i===0?Sr(e.name,n.name):i}isDefinedOn(e){return!e.getPriority().isEmpty()}indexedValueChanged(e,n){return!e.getPriority().equals(n.getPriority())}minPost(){return U.MIN}maxPost(){return new U(mr,new pe("[PRIORITY-POST]",Ky))}makePost(e,n){const r=Gy(e);return new U(n,new pe("[PRIORITY-POST]",r))}toString(){return".priority"}}const oe=new vI;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const yI=Math.log(2);class _I{constructor(e){const n=i=>parseInt(Math.log(i)/yI,10),r=i=>parseInt(Array(i+1).join("1"),2);this.count=n(e+1),this.current_=this.count-1;const s=r(this.count);this.bits_=e+1&s}nextBitIsOne(){const e=!(this.bits_&1<<this.current_);return this.current_--,e}}const Ul=function(t,e,n,r){t.sort(e);const s=function(l,c){const h=c-l;let d,f;if(h===0)return null;if(h===1)return d=t[l],f=n?n(d):d,new ge(f,d.node,ge.BLACK,null,null);{const m=parseInt(h/2,10)+l,g=s(l,m),_=s(m+1,c);return d=t[m],f=n?n(d):d,new ge(f,d.node,ge.BLACK,g,_)}},i=function(l){let c=null,h=null,d=t.length;const f=function(g,_){const x=d-g,y=d;d-=g;const v=s(x+1,y),p=t[x],E=n?n(p):p;m(new ge(E,p.node,_,null,v))},m=function(g){c?(c.left=g,c=g):(h=g,c=g)};for(let g=0;g<l.count;++g){const _=l.nextBitIsOne(),x=Math.pow(2,l.count-(g+1));_?f(x,ge.BLACK):(f(x,ge.BLACK),f(x,ge.RED))}return h},o=new _I(t.length),a=i(o);return new $e(r||e,a)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Pc;const Ir={};class Vt{constructor(e,n){this.indexes_=e,this.indexSet_=n}static get Default(){return I(Ir&&oe,"ChildrenNode.ts has not been loaded"),Pc=Pc||new Vt({".priority":Ir},{".priority":oe}),Pc}get(e){const n=ds(this.indexes_,e);if(!n)throw new Error("No index defined for "+e);return n instanceof $e?n:null}hasIndex(e){return jt(this.indexSet_,e.toString())}addIndex(e,n){I(e!==es,"KeyIndex always exists and isn't meant to be added to the IndexMap.");const r=[];let s=!1;const i=n.getIterator(U.Wrap);let o=i.getNext();for(;o;)s=s||e.isDefinedOn(o.node),r.push(o),o=i.getNext();let a;s?a=Ul(r,e.getCompare()):a=Ir;const l=e.toString(),c=Object.assign({},this.indexSet_);c[l]=e;const h=Object.assign({},this.indexes_);return h[l]=a,new Vt(h,c)}addToIndexes(e,n){const r=Tl(this.indexes_,(s,i)=>{const o=ds(this.indexSet_,i);if(I(o,"Missing index implementation for "+i),s===Ir)if(o.isDefinedOn(e.node)){const a=[],l=n.getIterator(U.Wrap);let c=l.getNext();for(;c;)c.name!==e.name&&a.push(c),c=l.getNext();return a.push(e),Ul(a,o.getCompare())}else return Ir;else{const a=n.get(e.name);let l=s;return a&&(l=l.remove(new U(e.name,a))),l.insert(e,e.node)}});return new Vt(r,this.indexSet_)}removeFromIndexes(e,n){const r=Tl(this.indexes_,s=>{if(s===Ir)return s;{const i=n.get(e.name);return i?s.remove(new U(e.name,i)):s}});return new Vt(r,this.indexSet_)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Vs;class A{constructor(e,n,r){this.children_=e,this.priorityNode_=n,this.indexMap_=r,this.lazyHash_=null,this.priorityNode_&&Hy(this.priorityNode_),this.children_.isEmpty()&&I(!this.priorityNode_||this.priorityNode_.isEmpty(),"An empty node cannot have a priority")}static get EMPTY_NODE(){return Vs||(Vs=new A(new $e(bh),null,Vt.Default))}isLeafNode(){return!1}getPriority(){return this.priorityNode_||Vs}updatePriority(e){return this.children_.isEmpty()?this:new A(this.children_,e,this.indexMap_)}getImmediateChild(e){if(e===".priority")return this.getPriority();{const n=this.children_.get(e);return n===null?Vs:n}}getChild(e){const n=F(e);return n===null?this:this.getImmediateChild(n).getChild(q(e))}hasChild(e){return this.children_.get(e)!==null}updateImmediateChild(e,n){if(I(n,"We should always be passing snapshot nodes"),e===".priority")return this.updatePriority(n);{const r=new U(e,n);let s,i;n.isEmpty()?(s=this.children_.remove(e),i=this.indexMap_.removeFromIndexes(r,this.children_)):(s=this.children_.insert(e,n),i=this.indexMap_.addToIndexes(r,this.children_));const o=s.isEmpty()?Vs:this.priorityNode_;return new A(s,o,i)}}updateChild(e,n){const r=F(e);if(r===null)return n;{I(F(e)!==".priority"||Un(e)===1,".priority must be the last token in a path");const s=this.getImmediateChild(r).updateChild(q(e),n);return this.updateImmediateChild(r,s)}}isEmpty(){return this.children_.isEmpty()}numChildren(){return this.children_.count()}val(e){if(this.isEmpty())return null;const n={};let r=0,s=0,i=!0;if(this.forEachChild(oe,(o,a)=>{n[o]=a.val(e),r++,i&&A.INTEGER_REGEXP_.test(o)?s=Math.max(s,Number(o)):i=!1}),!e&&i&&s<2*r){const o=[];for(const a in n)o[a]=n[a];return o}else return e&&!this.getPriority().isEmpty()&&(n[".priority"]=this.getPriority().val()),n}hash(){if(this.lazyHash_===null){let e="";this.getPriority().isEmpty()||(e+="priority:"+Vy(this.getPriority().val())+":"),this.forEachChild(oe,(n,r)=>{const s=r.hash();s!==""&&(e+=":"+n+":"+s)}),this.lazyHash_=e===""?"":xy(e)}return this.lazyHash_}getPredecessorChildName(e,n,r){const s=this.resolveIndex_(r);if(s){const i=s.getPredecessorKey(new U(e,n));return i?i.name:null}else return this.children_.getPredecessorKey(e)}getFirstChildName(e){const n=this.resolveIndex_(e);if(n){const r=n.minKey();return r&&r.name}else return this.children_.minKey()}getFirstChild(e){const n=this.getFirstChildName(e);return n?new U(n,this.children_.get(n)):null}getLastChildName(e){const n=this.resolveIndex_(e);if(n){const r=n.maxKey();return r&&r.name}else return this.children_.maxKey()}getLastChild(e){const n=this.getLastChildName(e);return n?new U(n,this.children_.get(n)):null}forEachChild(e,n){const r=this.resolveIndex_(e);return r?r.inorderTraversal(s=>n(s.name,s.node)):this.children_.inorderTraversal(n)}getIterator(e){return this.getIteratorFrom(e.minPost(),e)}getIteratorFrom(e,n){const r=this.resolveIndex_(n);if(r)return r.getIteratorFrom(e,s=>s);{const s=this.children_.getIteratorFrom(e.name,U.Wrap);let i=s.peek();for(;i!=null&&n.compare(i,e)<0;)s.getNext(),i=s.peek();return s}}getReverseIterator(e){return this.getReverseIteratorFrom(e.maxPost(),e)}getReverseIteratorFrom(e,n){const r=this.resolveIndex_(n);if(r)return r.getReverseIteratorFrom(e,s=>s);{const s=this.children_.getReverseIteratorFrom(e.name,U.Wrap);let i=s.peek();for(;i!=null&&n.compare(i,e)>0;)s.getNext(),i=s.peek();return s}}compareTo(e){return this.isEmpty()?e.isEmpty()?0:-1:e.isLeafNode()||e.isEmpty()?1:e===io?-1:0}withIndex(e){if(e===es||this.indexMap_.hasIndex(e))return this;{const n=this.indexMap_.addIndex(e,this.children_);return new A(this.children_,this.priorityNode_,n)}}isIndexed(e){return e===es||this.indexMap_.hasIndex(e)}equals(e){if(e===this)return!0;if(e.isLeafNode())return!1;{const n=e;if(this.getPriority().equals(n.getPriority()))if(this.children_.count()===n.children_.count()){const r=this.getIterator(oe),s=n.getIterator(oe);let i=r.getNext(),o=s.getNext();for(;i&&o;){if(i.name!==o.name||!i.node.equals(o.node))return!1;i=r.getNext(),o=s.getNext()}return i===null&&o===null}else return!1;else return!1}}resolveIndex_(e){return e===es?null:this.indexMap_.get(e.toString())}}A.INTEGER_REGEXP_=/^(0|[1-9]\d*)$/;class xI extends A{constructor(){super(new $e(bh),A.EMPTY_NODE,Vt.Default)}compareTo(e){return e===this?0:1}equals(e){return e===this}getPriority(){return this}getImmediateChild(e){return A.EMPTY_NODE}isEmpty(){return!1}}const io=new xI;Object.defineProperties(U,{MIN:{value:new U(fs,A.EMPTY_NODE)},MAX:{value:new U(mr,io)}});Wy.__EMPTY_NODE=A.EMPTY_NODE;pe.__childrenNodeConstructor=A;pI(io);gI(io);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wI=!0;function ve(t,e=null){if(t===null)return A.EMPTY_NODE;if(typeof t=="object"&&".priority"in t&&(e=t[".priority"]),I(e===null||typeof e=="string"||typeof e=="number"||typeof e=="object"&&".sv"in e,"Invalid priority type found: "+typeof e),typeof t=="object"&&".value"in t&&t[".value"]!==null&&(t=t[".value"]),typeof t!="object"||".sv"in t){const n=t;return new pe(n,ve(e))}if(!(t instanceof Array)&&wI){const n=[];let r=!1;if(Se(t,(o,a)=>{if(o.substring(0,1)!=="."){const l=ve(a);l.isEmpty()||(r=r||!l.getPriority().isEmpty(),n.push(new U(o,l)))}}),n.length===0)return A.EMPTY_NODE;const i=Ul(n,fI,o=>o.name,bh);if(r){const o=Ul(n,oe.getCompare());return new A(i,ve(e),new Vt({".priority":o},{".priority":oe}))}else return new A(i,ve(e),Vt.Default)}else{let n=A.EMPTY_NODE;return Se(t,(r,s)=>{if(jt(t,r)&&r.substring(0,1)!=="."){const i=ve(s);(i.isLeafNode()||!i.isEmpty())&&(n=n.updateImmediateChild(r,i))}}),n.updatePriority(ve(e))}}mI(ve);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class EI extends Ra{constructor(e){super(),this.indexPath_=e,I(!z(e)&&F(e)!==".priority","Can't create PathIndex with empty path or .priority key")}extractChild(e){return e.getChild(this.indexPath_)}isDefinedOn(e){return!e.getChild(this.indexPath_).isEmpty()}compare(e,n){const r=this.extractChild(e.node),s=this.extractChild(n.node),i=r.compareTo(s);return i===0?Sr(e.name,n.name):i}makePost(e,n){const r=ve(e),s=A.EMPTY_NODE.updateChild(this.indexPath_,r);return new U(n,s)}maxPost(){const e=A.EMPTY_NODE.updateChild(this.indexPath_,io);return new U(mr,e)}toString(){return Fi(this.indexPath_,0).join("/")}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class CI extends Ra{compare(e,n){const r=e.node.compareTo(n.node);return r===0?Sr(e.name,n.name):r}isDefinedOn(e){return!0}indexedValueChanged(e,n){return!e.equals(n)}minPost(){return U.MIN}maxPost(){return U.MAX}makePost(e,n){const r=ve(e);return new U(n,r)}toString(){return".value"}}const NI=new CI;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function qy(t){return{type:"value",snapshotNode:t}}function ps(t,e){return{type:"child_added",snapshotNode:e,childName:t}}function Ui(t,e){return{type:"child_removed",snapshotNode:e,childName:t}}function zi(t,e,n){return{type:"child_changed",snapshotNode:e,childName:t,oldSnap:n}}function SI(t,e){return{type:"child_moved",snapshotNode:e,childName:t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ih{constructor(e){this.index_=e}updateChild(e,n,r,s,i,o){I(e.isIndexed(this.index_),"A node must be indexed if only a child is updated");const a=e.getImmediateChild(n);return a.getChild(s).equals(r.getChild(s))&&a.isEmpty()===r.isEmpty()||(o!=null&&(r.isEmpty()?e.hasChild(n)?o.trackChildChange(Ui(n,a)):I(e.isLeafNode(),"A child remove without an old child only makes sense on a leaf node"):a.isEmpty()?o.trackChildChange(ps(n,r)):o.trackChildChange(zi(n,r,a))),e.isLeafNode()&&r.isEmpty())?e:e.updateImmediateChild(n,r).withIndex(this.index_)}updateFullNode(e,n,r){return r!=null&&(e.isLeafNode()||e.forEachChild(oe,(s,i)=>{n.hasChild(s)||r.trackChildChange(Ui(s,i))}),n.isLeafNode()||n.forEachChild(oe,(s,i)=>{if(e.hasChild(s)){const o=e.getImmediateChild(s);o.equals(i)||r.trackChildChange(zi(s,i,o))}else r.trackChildChange(ps(s,i))})),n.withIndex(this.index_)}updatePriority(e,n){return e.isEmpty()?A.EMPTY_NODE:e.updatePriority(n)}filtersNodes(){return!1}getIndexedFilter(){return this}getIndex(){return this.index_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $i{constructor(e){this.indexedFilter_=new Ih(e.getIndex()),this.index_=e.getIndex(),this.startPost_=$i.getStartPost_(e),this.endPost_=$i.getEndPost_(e),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}getStartPost(){return this.startPost_}getEndPost(){return this.endPost_}matches(e){const n=this.startIsInclusive_?this.index_.compare(this.getStartPost(),e)<=0:this.index_.compare(this.getStartPost(),e)<0,r=this.endIsInclusive_?this.index_.compare(e,this.getEndPost())<=0:this.index_.compare(e,this.getEndPost())<0;return n&&r}updateChild(e,n,r,s,i,o){return this.matches(new U(n,r))||(r=A.EMPTY_NODE),this.indexedFilter_.updateChild(e,n,r,s,i,o)}updateFullNode(e,n,r){n.isLeafNode()&&(n=A.EMPTY_NODE);let s=n.withIndex(this.index_);s=s.updatePriority(A.EMPTY_NODE);const i=this;return n.forEachChild(oe,(o,a)=>{i.matches(new U(o,a))||(s=s.updateImmediateChild(o,A.EMPTY_NODE))}),this.indexedFilter_.updateFullNode(e,s,r)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.indexedFilter_}getIndex(){return this.index_}static getStartPost_(e){if(e.hasStart()){const n=e.getIndexStartName();return e.getIndex().makePost(e.getIndexStartValue(),n)}else return e.getIndex().minPost()}static getEndPost_(e){if(e.hasEnd()){const n=e.getIndexEndName();return e.getIndex().makePost(e.getIndexEndValue(),n)}else return e.getIndex().maxPost()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class kI{constructor(e){this.withinDirectionalStart=n=>this.reverse_?this.withinEndPost(n):this.withinStartPost(n),this.withinDirectionalEnd=n=>this.reverse_?this.withinStartPost(n):this.withinEndPost(n),this.withinStartPost=n=>{const r=this.index_.compare(this.rangedFilter_.getStartPost(),n);return this.startIsInclusive_?r<=0:r<0},this.withinEndPost=n=>{const r=this.index_.compare(n,this.rangedFilter_.getEndPost());return this.endIsInclusive_?r<=0:r<0},this.rangedFilter_=new $i(e),this.index_=e.getIndex(),this.limit_=e.getLimit(),this.reverse_=!e.isViewFromLeft(),this.startIsInclusive_=!e.startAfterSet_,this.endIsInclusive_=!e.endBeforeSet_}updateChild(e,n,r,s,i,o){return this.rangedFilter_.matches(new U(n,r))||(r=A.EMPTY_NODE),e.getImmediateChild(n).equals(r)?e:e.numChildren()<this.limit_?this.rangedFilter_.getIndexedFilter().updateChild(e,n,r,s,i,o):this.fullLimitUpdateChild_(e,n,r,i,o)}updateFullNode(e,n,r){let s;if(n.isLeafNode()||n.isEmpty())s=A.EMPTY_NODE.withIndex(this.index_);else if(this.limit_*2<n.numChildren()&&n.isIndexed(this.index_)){s=A.EMPTY_NODE.withIndex(this.index_);let i;this.reverse_?i=n.getReverseIteratorFrom(this.rangedFilter_.getEndPost(),this.index_):i=n.getIteratorFrom(this.rangedFilter_.getStartPost(),this.index_);let o=0;for(;i.hasNext()&&o<this.limit_;){const a=i.getNext();if(this.withinDirectionalStart(a))if(this.withinDirectionalEnd(a))s=s.updateImmediateChild(a.name,a.node),o++;else break;else continue}}else{s=n.withIndex(this.index_),s=s.updatePriority(A.EMPTY_NODE);let i;this.reverse_?i=s.getReverseIterator(this.index_):i=s.getIterator(this.index_);let o=0;for(;i.hasNext();){const a=i.getNext();o<this.limit_&&this.withinDirectionalStart(a)&&this.withinDirectionalEnd(a)?o++:s=s.updateImmediateChild(a.name,A.EMPTY_NODE)}}return this.rangedFilter_.getIndexedFilter().updateFullNode(e,s,r)}updatePriority(e,n){return e}filtersNodes(){return!0}getIndexedFilter(){return this.rangedFilter_.getIndexedFilter()}getIndex(){return this.index_}fullLimitUpdateChild_(e,n,r,s,i){let o;if(this.reverse_){const d=this.index_.getCompare();o=(f,m)=>d(m,f)}else o=this.index_.getCompare();const a=e;I(a.numChildren()===this.limit_,"");const l=new U(n,r),c=this.reverse_?a.getFirstChild(this.index_):a.getLastChild(this.index_),h=this.rangedFilter_.matches(l);if(a.hasChild(n)){const d=a.getImmediateChild(n);let f=s.getChildAfterChild(this.index_,c,this.reverse_);for(;f!=null&&(f.name===n||a.hasChild(f.name));)f=s.getChildAfterChild(this.index_,f,this.reverse_);const m=f==null?1:o(f,l);if(h&&!r.isEmpty()&&m>=0)return i!=null&&i.trackChildChange(zi(n,r,d)),a.updateImmediateChild(n,r);{i!=null&&i.trackChildChange(Ui(n,d));const _=a.updateImmediateChild(n,A.EMPTY_NODE);return f!=null&&this.rangedFilter_.matches(f)?(i!=null&&i.trackChildChange(ps(f.name,f.node)),_.updateImmediateChild(f.name,f.node)):_}}else return r.isEmpty()?e:h&&o(c,l)>=0?(i!=null&&(i.trackChildChange(Ui(c.name,c.node)),i.trackChildChange(ps(n,r))),a.updateImmediateChild(n,r).updateImmediateChild(c.name,A.EMPTY_NODE)):e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Th{constructor(){this.limitSet_=!1,this.startSet_=!1,this.startNameSet_=!1,this.startAfterSet_=!1,this.endSet_=!1,this.endNameSet_=!1,this.endBeforeSet_=!1,this.limit_=0,this.viewFrom_="",this.indexStartValue_=null,this.indexStartName_="",this.indexEndValue_=null,this.indexEndName_="",this.index_=oe}hasStart(){return this.startSet_}isViewFromLeft(){return this.viewFrom_===""?this.startSet_:this.viewFrom_==="l"}getIndexStartValue(){return I(this.startSet_,"Only valid if start has been set"),this.indexStartValue_}getIndexStartName(){return I(this.startSet_,"Only valid if start has been set"),this.startNameSet_?this.indexStartName_:fs}hasEnd(){return this.endSet_}getIndexEndValue(){return I(this.endSet_,"Only valid if end has been set"),this.indexEndValue_}getIndexEndName(){return I(this.endSet_,"Only valid if end has been set"),this.endNameSet_?this.indexEndName_:mr}hasLimit(){return this.limitSet_}hasAnchoredLimit(){return this.limitSet_&&this.viewFrom_!==""}getLimit(){return I(this.limitSet_,"Only valid if limit has been set"),this.limit_}getIndex(){return this.index_}loadsAllData(){return!(this.startSet_||this.endSet_||this.limitSet_)}isDefault(){return this.loadsAllData()&&this.index_===oe}copy(){const e=new Th;return e.limitSet_=this.limitSet_,e.limit_=this.limit_,e.startSet_=this.startSet_,e.startAfterSet_=this.startAfterSet_,e.indexStartValue_=this.indexStartValue_,e.startNameSet_=this.startNameSet_,e.indexStartName_=this.indexStartName_,e.endSet_=this.endSet_,e.endBeforeSet_=this.endBeforeSet_,e.indexEndValue_=this.indexEndValue_,e.endNameSet_=this.endNameSet_,e.indexEndName_=this.indexEndName_,e.index_=this.index_,e.viewFrom_=this.viewFrom_,e}}function bI(t){return t.loadsAllData()?new Ih(t.getIndex()):t.hasLimit()?new kI(t):new $i(t)}function vm(t){const e={};if(t.isDefault())return e;let n;if(t.index_===oe?n="$priority":t.index_===NI?n="$value":t.index_===es?n="$key":(I(t.index_ instanceof EI,"Unrecognized index type!"),n=t.index_.toString()),e.orderBy=ye(n),t.startSet_){const r=t.startAfterSet_?"startAfter":"startAt";e[r]=ye(t.indexStartValue_),t.startNameSet_&&(e[r]+=","+ye(t.indexStartName_))}if(t.endSet_){const r=t.endBeforeSet_?"endBefore":"endAt";e[r]=ye(t.indexEndValue_),t.endNameSet_&&(e[r]+=","+ye(t.indexEndName_))}return t.limitSet_&&(t.isViewFromLeft()?e.limitToFirst=t.limit_:e.limitToLast=t.limit_),e}function ym(t){const e={};if(t.startSet_&&(e.sp=t.indexStartValue_,t.startNameSet_&&(e.sn=t.indexStartName_),e.sin=!t.startAfterSet_),t.endSet_&&(e.ep=t.indexEndValue_,t.endNameSet_&&(e.en=t.indexEndName_),e.ein=!t.endBeforeSet_),t.limitSet_){e.l=t.limit_;let n=t.viewFrom_;n===""&&(t.isViewFromLeft()?n="l":n="r"),e.vf=n}return t.index_!==oe&&(e.i=t.index_.toString()),e}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class zl extends Uy{constructor(e,n,r,s){super(),this.repoInfo_=e,this.onDataUpdate_=n,this.authTokenProvider_=r,this.appCheckTokenProvider_=s,this.log_=so("p:rest:"),this.listens_={}}reportStats(e){throw new Error("Method not implemented.")}static getListenId_(e,n){return n!==void 0?"tag$"+n:(I(e._queryParams.isDefault(),"should have a tag if it's not a default query."),e._path.toString())}listen(e,n,r,s){const i=e._path.toString();this.log_("Listen called for "+i+" "+e._queryIdentifier);const o=zl.getListenId_(e,r),a={};this.listens_[o]=a;const l=vm(e._queryParams);this.restRequest_(i+".json",l,(c,h)=>{let d=h;if(c===404&&(d=null,c=null),c===null&&this.onDataUpdate_(i,d,!1,r),ds(this.listens_,o)===a){let f;c?c===401?f="permission_denied":f="rest_error:"+c:f="ok",s(f,null)}})}unlisten(e,n){const r=zl.getListenId_(e,n);delete this.listens_[r]}get(e){const n=vm(e._queryParams),r=e._path.toString(),s=new Ji;return this.restRequest_(r+".json",n,(i,o)=>{let a=o;i===404&&(a=null,i=null),i===null?(this.onDataUpdate_(r,a,!1,null),s.resolve(a)):s.reject(new Error(a))}),s.promise}refreshAuthToken(e){}restRequest_(e,n={},r){return n.format="export",Promise.all([this.authTokenProvider_.getToken(!1),this.appCheckTokenProvider_.getToken(!1)]).then(([s,i])=>{s&&s.accessToken&&(n.auth=s.accessToken),i&&i.token&&(n.ac=i.token);const o=(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host+e+"?ns="+this.repoInfo_.namespace+Ss(n);this.log_("Sending REST request for "+o);const a=new XMLHttpRequest;a.onreadystatechange=()=>{if(r&&a.readyState===4){this.log_("REST Response for "+o+" received. status:",a.status,"response:",a.responseText);let l=null;if(a.status>=200&&a.status<300){try{l=ji(a.responseText)}catch{Oe("Failed to parse JSON response for "+o+": "+a.responseText)}r(null,l)}else a.status!==401&&a.status!==404&&Oe("Got unsuccessful REST response for "+o+" Status: "+a.status),r(a.status);r=null}},a.open("GET",o,!0),a.send()})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class II{constructor(){this.rootNode_=A.EMPTY_NODE}getNode(e){return this.rootNode_.getChild(e)}updateSnapshot(e,n){this.rootNode_=this.rootNode_.updateChild(e,n)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function $l(){return{value:null,children:new Map}}function Qy(t,e,n){if(z(e))t.value=n,t.children.clear();else if(t.value!==null)t.value=t.value.updateChild(e,n);else{const r=F(e);t.children.has(r)||t.children.set(r,$l());const s=t.children.get(r);e=q(e),Qy(s,e,n)}}function qu(t,e,n){t.value!==null?n(e,t.value):TI(t,(r,s)=>{const i=new G(e.toString()+"/"+r);qu(s,i,n)})}function TI(t,e){t.children.forEach((n,r)=>{e(r,n)})}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class RI{constructor(e){this.collection_=e,this.last_=null}get(){const e=this.collection_.get(),n=Object.assign({},e);return this.last_&&Se(this.last_,(r,s)=>{n[r]=n[r]-s}),this.last_=e,n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _m=10*1e3,PI=30*1e3,AI=5*60*1e3;class jI{constructor(e,n){this.server_=n,this.statsToReport_={},this.statsListener_=new RI(e);const r=_m+(PI-_m)*Math.random();ui(this.reportStats_.bind(this),Math.floor(r))}reportStats_(){const e=this.statsListener_.get(),n={};let r=!1;Se(e,(s,i)=>{i>0&&jt(this.statsToReport_,s)&&(n[s]=i,r=!0)}),r&&this.server_.reportStats(n),ui(this.reportStats_.bind(this),Math.floor(Math.random()*2*AI))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var pt;(function(t){t[t.OVERWRITE=0]="OVERWRITE",t[t.MERGE=1]="MERGE",t[t.ACK_USER_WRITE=2]="ACK_USER_WRITE",t[t.LISTEN_COMPLETE=3]="LISTEN_COMPLETE"})(pt||(pt={}));function Rh(){return{fromUser:!0,fromServer:!1,queryId:null,tagged:!1}}function Ph(){return{fromUser:!1,fromServer:!0,queryId:null,tagged:!1}}function Ah(t){return{fromUser:!1,fromServer:!0,queryId:t,tagged:!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bl{constructor(e,n,r){this.path=e,this.affectedTree=n,this.revert=r,this.type=pt.ACK_USER_WRITE,this.source=Rh()}operationForChild(e){if(z(this.path)){if(this.affectedTree.value!=null)return I(this.affectedTree.children.isEmpty(),"affectedTree should not have overlapping affected paths."),this;{const n=this.affectedTree.subtree(new G(e));return new Bl(W(),n,this.revert)}}else return I(F(this.path)===e,"operationForChild called for unrelated child."),new Bl(q(this.path),this.affectedTree,this.revert)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bi{constructor(e,n){this.source=e,this.path=n,this.type=pt.LISTEN_COMPLETE}operationForChild(e){return z(this.path)?new Bi(this.source,W()):new Bi(this.source,q(this.path))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gr{constructor(e,n,r){this.source=e,this.path=n,this.snap=r,this.type=pt.OVERWRITE}operationForChild(e){return z(this.path)?new gr(this.source,W(),this.snap.getImmediateChild(e)):new gr(this.source,q(this.path),this.snap)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ms{constructor(e,n,r){this.source=e,this.path=n,this.children=r,this.type=pt.MERGE}operationForChild(e){if(z(this.path)){const n=this.children.subtree(new G(e));return n.isEmpty()?null:n.value?new gr(this.source,W(),n.value):new ms(this.source,W(),n)}else return I(F(this.path)===e,"Can't get a merge for a child not on the path of the operation"),new ms(this.source,q(this.path),this.children)}toString(){return"Operation("+this.path+": "+this.source.toString()+" merge: "+this.children.toString()+")"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vr{constructor(e,n,r){this.node_=e,this.fullyInitialized_=n,this.filtered_=r}isFullyInitialized(){return this.fullyInitialized_}isFiltered(){return this.filtered_}isCompleteForPath(e){if(z(e))return this.isFullyInitialized()&&!this.filtered_;const n=F(e);return this.isCompleteForChild(n)}isCompleteForChild(e){return this.isFullyInitialized()&&!this.filtered_||this.node_.hasChild(e)}getNode(){return this.node_}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class OI{constructor(e){this.query_=e,this.index_=this.query_._queryParams.getIndex()}}function LI(t,e,n,r){const s=[],i=[];return e.forEach(o=>{o.type==="child_changed"&&t.index_.indexedValueChanged(o.oldSnap,o.snapshotNode)&&i.push(SI(o.childName,o.snapshotNode))}),Hs(t,s,"child_removed",e,r,n),Hs(t,s,"child_added",e,r,n),Hs(t,s,"child_moved",i,r,n),Hs(t,s,"child_changed",e,r,n),Hs(t,s,"value",e,r,n),s}function Hs(t,e,n,r,s,i){const o=r.filter(a=>a.type===n);o.sort((a,l)=>MI(t,a,l)),o.forEach(a=>{const l=DI(t,a,i);s.forEach(c=>{c.respondsTo(a.type)&&e.push(c.createEvent(l,t.query_))})})}function DI(t,e,n){return e.type==="value"||e.type==="child_removed"||(e.prevName=n.getPredecessorChildName(e.childName,e.snapshotNode,t.index_)),e}function MI(t,e,n){if(e.childName==null||n.childName==null)throw Ns("Should only compare child_ events.");const r=new U(e.childName,e.snapshotNode),s=new U(n.childName,n.snapshotNode);return t.index_.compare(r,s)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Pa(t,e){return{eventCache:t,serverCache:e}}function di(t,e,n,r){return Pa(new vr(e,n,r),t.serverCache)}function Yy(t,e,n,r){return Pa(t.eventCache,new vr(e,n,r))}function Qu(t){return t.eventCache.isFullyInitialized()?t.eventCache.getNode():null}function yr(t){return t.serverCache.isFullyInitialized()?t.serverCache.getNode():null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ac;const FI=()=>(Ac||(Ac=new $e(Eb)),Ac);class K{constructor(e,n=FI()){this.value=e,this.children=n}static fromObject(e){let n=new K(null);return Se(e,(r,s)=>{n=n.set(new G(r),s)}),n}isEmpty(){return this.value===null&&this.children.isEmpty()}findRootMostMatchingPathAndValue(e,n){if(this.value!=null&&n(this.value))return{path:W(),value:this.value};if(z(e))return null;{const r=F(e),s=this.children.get(r);if(s!==null){const i=s.findRootMostMatchingPathAndValue(q(e),n);return i!=null?{path:ie(new G(r),i.path),value:i.value}:null}else return null}}findRootMostValueAndPath(e){return this.findRootMostMatchingPathAndValue(e,()=>!0)}subtree(e){if(z(e))return this;{const n=F(e),r=this.children.get(n);return r!==null?r.subtree(q(e)):new K(null)}}set(e,n){if(z(e))return new K(n,this.children);{const r=F(e),i=(this.children.get(r)||new K(null)).set(q(e),n),o=this.children.insert(r,i);return new K(this.value,o)}}remove(e){if(z(e))return this.children.isEmpty()?new K(null):new K(null,this.children);{const n=F(e),r=this.children.get(n);if(r){const s=r.remove(q(e));let i;return s.isEmpty()?i=this.children.remove(n):i=this.children.insert(n,s),this.value===null&&i.isEmpty()?new K(null):new K(this.value,i)}else return this}}get(e){if(z(e))return this.value;{const n=F(e),r=this.children.get(n);return r?r.get(q(e)):null}}setTree(e,n){if(z(e))return n;{const r=F(e),i=(this.children.get(r)||new K(null)).setTree(q(e),n);let o;return i.isEmpty()?o=this.children.remove(r):o=this.children.insert(r,i),new K(this.value,o)}}fold(e){return this.fold_(W(),e)}fold_(e,n){const r={};return this.children.inorderTraversal((s,i)=>{r[s]=i.fold_(ie(e,s),n)}),n(e,this.value,r)}findOnPath(e,n){return this.findOnPath_(e,W(),n)}findOnPath_(e,n,r){const s=this.value?r(n,this.value):!1;if(s)return s;if(z(e))return null;{const i=F(e),o=this.children.get(i);return o?o.findOnPath_(q(e),ie(n,i),r):null}}foreachOnPath(e,n){return this.foreachOnPath_(e,W(),n)}foreachOnPath_(e,n,r){if(z(e))return this;{this.value&&r(n,this.value);const s=F(e),i=this.children.get(s);return i?i.foreachOnPath_(q(e),ie(n,s),r):new K(null)}}foreach(e){this.foreach_(W(),e)}foreach_(e,n){this.children.inorderTraversal((r,s)=>{s.foreach_(ie(e,r),n)}),this.value&&n(e,this.value)}foreachChild(e){this.children.inorderTraversal((n,r)=>{r.value&&e(n,r.value)})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yt{constructor(e){this.writeTree_=e}static empty(){return new yt(new K(null))}}function hi(t,e,n){if(z(e))return new yt(new K(n));{const r=t.writeTree_.findRootMostValueAndPath(e);if(r!=null){const s=r.path;let i=r.value;const o=ze(s,e);return i=i.updateChild(o,n),new yt(t.writeTree_.set(s,i))}else{const s=new K(n),i=t.writeTree_.setTree(e,s);return new yt(i)}}}function Yu(t,e,n){let r=t;return Se(n,(s,i)=>{r=hi(r,ie(e,s),i)}),r}function xm(t,e){if(z(e))return yt.empty();{const n=t.writeTree_.setTree(e,new K(null));return new yt(n)}}function Xu(t,e){return kr(t,e)!=null}function kr(t,e){const n=t.writeTree_.findRootMostValueAndPath(e);return n!=null?t.writeTree_.get(n.path).getChild(ze(n.path,e)):null}function wm(t){const e=[],n=t.writeTree_.value;return n!=null?n.isLeafNode()||n.forEachChild(oe,(r,s)=>{e.push(new U(r,s))}):t.writeTree_.children.inorderTraversal((r,s)=>{s.value!=null&&e.push(new U(r,s.value))}),e}function Ln(t,e){if(z(e))return t;{const n=kr(t,e);return n!=null?new yt(new K(n)):new yt(t.writeTree_.subtree(e))}}function Ju(t){return t.writeTree_.isEmpty()}function gs(t,e){return Xy(W(),t.writeTree_,e)}function Xy(t,e,n){if(e.value!=null)return n.updateChild(t,e.value);{let r=null;return e.children.inorderTraversal((s,i)=>{s===".priority"?(I(i.value!==null,"Priority writes must always be leaf nodes"),r=i.value):n=Xy(ie(t,s),i,n)}),!n.getChild(t).isEmpty()&&r!==null&&(n=n.updateChild(ie(t,".priority"),r)),n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function jh(t,e){return t_(e,t)}function UI(t,e,n,r,s){I(r>t.lastWriteId,"Stacking an older write on top of newer ones"),s===void 0&&(s=!0),t.allWrites.push({path:e,snap:n,writeId:r,visible:s}),s&&(t.visibleWrites=hi(t.visibleWrites,e,n)),t.lastWriteId=r}function zI(t,e,n,r){I(r>t.lastWriteId,"Stacking an older merge on top of newer ones"),t.allWrites.push({path:e,children:n,writeId:r,visible:!0}),t.visibleWrites=Yu(t.visibleWrites,e,n),t.lastWriteId=r}function $I(t,e){for(let n=0;n<t.allWrites.length;n++){const r=t.allWrites[n];if(r.writeId===e)return r}return null}function BI(t,e){const n=t.allWrites.findIndex(a=>a.writeId===e);I(n>=0,"removeWrite called with nonexistent writeId.");const r=t.allWrites[n];t.allWrites.splice(n,1);let s=r.visible,i=!1,o=t.allWrites.length-1;for(;s&&o>=0;){const a=t.allWrites[o];a.visible&&(o>=n&&WI(a,r.path)?s=!1:it(r.path,a.path)&&(i=!0)),o--}if(s){if(i)return VI(t),!0;if(r.snap)t.visibleWrites=xm(t.visibleWrites,r.path);else{const a=r.children;Se(a,l=>{t.visibleWrites=xm(t.visibleWrites,ie(r.path,l))})}return!0}else return!1}function WI(t,e){if(t.snap)return it(t.path,e);for(const n in t.children)if(t.children.hasOwnProperty(n)&&it(ie(t.path,n),e))return!0;return!1}function VI(t){t.visibleWrites=Jy(t.allWrites,HI,W()),t.allWrites.length>0?t.lastWriteId=t.allWrites[t.allWrites.length-1].writeId:t.lastWriteId=-1}function HI(t){return t.visible}function Jy(t,e,n){let r=yt.empty();for(let s=0;s<t.length;++s){const i=t[s];if(e(i)){const o=i.path;let a;if(i.snap)it(n,o)?(a=ze(n,o),r=hi(r,a,i.snap)):it(o,n)&&(a=ze(o,n),r=hi(r,W(),i.snap.getChild(a)));else if(i.children){if(it(n,o))a=ze(n,o),r=Yu(r,a,i.children);else if(it(o,n))if(a=ze(o,n),z(a))r=Yu(r,W(),i.children);else{const l=ds(i.children,F(a));if(l){const c=l.getChild(q(a));r=hi(r,W(),c)}}}else throw Ns("WriteRecord should have .snap or .children")}}return r}function Zy(t,e,n,r,s){if(!r&&!s){const i=kr(t.visibleWrites,e);if(i!=null)return i;{const o=Ln(t.visibleWrites,e);if(Ju(o))return n;if(n==null&&!Xu(o,W()))return null;{const a=n||A.EMPTY_NODE;return gs(o,a)}}}else{const i=Ln(t.visibleWrites,e);if(!s&&Ju(i))return n;if(!s&&n==null&&!Xu(i,W()))return null;{const o=function(c){return(c.visible||s)&&(!r||!~r.indexOf(c.writeId))&&(it(c.path,e)||it(e,c.path))},a=Jy(t.allWrites,o,e),l=n||A.EMPTY_NODE;return gs(a,l)}}}function GI(t,e,n){let r=A.EMPTY_NODE;const s=kr(t.visibleWrites,e);if(s)return s.isLeafNode()||s.forEachChild(oe,(i,o)=>{r=r.updateImmediateChild(i,o)}),r;if(n){const i=Ln(t.visibleWrites,e);return n.forEachChild(oe,(o,a)=>{const l=gs(Ln(i,new G(o)),a);r=r.updateImmediateChild(o,l)}),wm(i).forEach(o=>{r=r.updateImmediateChild(o.name,o.node)}),r}else{const i=Ln(t.visibleWrites,e);return wm(i).forEach(o=>{r=r.updateImmediateChild(o.name,o.node)}),r}}function KI(t,e,n,r,s){I(r||s,"Either existingEventSnap or existingServerSnap must exist");const i=ie(e,n);if(Xu(t.visibleWrites,i))return null;{const o=Ln(t.visibleWrites,i);return Ju(o)?s.getChild(n):gs(o,s.getChild(n))}}function qI(t,e,n,r){const s=ie(e,n),i=kr(t.visibleWrites,s);if(i!=null)return i;if(r.isCompleteForChild(n)){const o=Ln(t.visibleWrites,s);return gs(o,r.getNode().getImmediateChild(n))}else return null}function QI(t,e){return kr(t.visibleWrites,e)}function YI(t,e,n,r,s,i,o){let a;const l=Ln(t.visibleWrites,e),c=kr(l,W());if(c!=null)a=c;else if(n!=null)a=gs(l,n);else return[];if(a=a.withIndex(o),!a.isEmpty()&&!a.isLeafNode()){const h=[],d=o.getCompare(),f=i?a.getReverseIteratorFrom(r,o):a.getIteratorFrom(r,o);let m=f.getNext();for(;m&&h.length<s;)d(m,r)!==0&&h.push(m),m=f.getNext();return h}else return[]}function XI(){return{visibleWrites:yt.empty(),allWrites:[],lastWriteId:-1}}function Wl(t,e,n,r){return Zy(t.writeTree,t.treePath,e,n,r)}function Oh(t,e){return GI(t.writeTree,t.treePath,e)}function Em(t,e,n,r){return KI(t.writeTree,t.treePath,e,n,r)}function Vl(t,e){return QI(t.writeTree,ie(t.treePath,e))}function JI(t,e,n,r,s,i){return YI(t.writeTree,t.treePath,e,n,r,s,i)}function Lh(t,e,n){return qI(t.writeTree,t.treePath,e,n)}function e_(t,e){return t_(ie(t.treePath,e),t.writeTree)}function t_(t,e){return{treePath:t,writeTree:e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ZI{constructor(){this.changeMap=new Map}trackChildChange(e){const n=e.type,r=e.childName;I(n==="child_added"||n==="child_changed"||n==="child_removed","Only child changes supported for tracking"),I(r!==".priority","Only non-priority child changes can be tracked.");const s=this.changeMap.get(r);if(s){const i=s.type;if(n==="child_added"&&i==="child_removed")this.changeMap.set(r,zi(r,e.snapshotNode,s.snapshotNode));else if(n==="child_removed"&&i==="child_added")this.changeMap.delete(r);else if(n==="child_removed"&&i==="child_changed")this.changeMap.set(r,Ui(r,s.oldSnap));else if(n==="child_changed"&&i==="child_added")this.changeMap.set(r,ps(r,e.snapshotNode));else if(n==="child_changed"&&i==="child_changed")this.changeMap.set(r,zi(r,e.snapshotNode,s.oldSnap));else throw Ns("Illegal combination of changes: "+e+" occurred after "+s)}else this.changeMap.set(r,e)}getChanges(){return Array.from(this.changeMap.values())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eT{getCompleteChild(e){return null}getChildAfterChild(e,n,r){return null}}const n_=new eT;class Dh{constructor(e,n,r=null){this.writes_=e,this.viewCache_=n,this.optCompleteServerCache_=r}getCompleteChild(e){const n=this.viewCache_.eventCache;if(n.isCompleteForChild(e))return n.getNode().getImmediateChild(e);{const r=this.optCompleteServerCache_!=null?new vr(this.optCompleteServerCache_,!0,!1):this.viewCache_.serverCache;return Lh(this.writes_,e,r)}}getChildAfterChild(e,n,r){const s=this.optCompleteServerCache_!=null?this.optCompleteServerCache_:yr(this.viewCache_),i=JI(this.writes_,s,n,1,r,e);return i.length===0?null:i[0]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tT(t){return{filter:t}}function nT(t,e){I(e.eventCache.getNode().isIndexed(t.filter.getIndex()),"Event snap not indexed"),I(e.serverCache.getNode().isIndexed(t.filter.getIndex()),"Server snap not indexed")}function rT(t,e,n,r,s){const i=new ZI;let o,a;if(n.type===pt.OVERWRITE){const c=n;c.source.fromUser?o=Zu(t,e,c.path,c.snap,r,s,i):(I(c.source.fromServer,"Unknown source."),a=c.source.tagged||e.serverCache.isFiltered()&&!z(c.path),o=Hl(t,e,c.path,c.snap,r,s,a,i))}else if(n.type===pt.MERGE){const c=n;c.source.fromUser?o=iT(t,e,c.path,c.children,r,s,i):(I(c.source.fromServer,"Unknown source."),a=c.source.tagged||e.serverCache.isFiltered(),o=ed(t,e,c.path,c.children,r,s,a,i))}else if(n.type===pt.ACK_USER_WRITE){const c=n;c.revert?o=aT(t,e,c.path,r,s,i):o=oT(t,e,c.path,c.affectedTree,r,s,i)}else if(n.type===pt.LISTEN_COMPLETE)o=lT(t,e,n.path,r,i);else throw Ns("Unknown operation type: "+n.type);const l=i.getChanges();return sT(e,o,l),{viewCache:o,changes:l}}function sT(t,e,n){const r=e.eventCache;if(r.isFullyInitialized()){const s=r.getNode().isLeafNode()||r.getNode().isEmpty(),i=Qu(t);(n.length>0||!t.eventCache.isFullyInitialized()||s&&!r.getNode().equals(i)||!r.getNode().getPriority().equals(i.getPriority()))&&n.push(qy(Qu(e)))}}function r_(t,e,n,r,s,i){const o=e.eventCache;if(Vl(r,n)!=null)return e;{let a,l;if(z(n))if(I(e.serverCache.isFullyInitialized(),"If change path is empty, we must have complete server data"),e.serverCache.isFiltered()){const c=yr(e),h=c instanceof A?c:A.EMPTY_NODE,d=Oh(r,h);a=t.filter.updateFullNode(e.eventCache.getNode(),d,i)}else{const c=Wl(r,yr(e));a=t.filter.updateFullNode(e.eventCache.getNode(),c,i)}else{const c=F(n);if(c===".priority"){I(Un(n)===1,"Can't have a priority with additional path components");const h=o.getNode();l=e.serverCache.getNode();const d=Em(r,n,h,l);d!=null?a=t.filter.updatePriority(h,d):a=o.getNode()}else{const h=q(n);let d;if(o.isCompleteForChild(c)){l=e.serverCache.getNode();const f=Em(r,n,o.getNode(),l);f!=null?d=o.getNode().getImmediateChild(c).updateChild(h,f):d=o.getNode().getImmediateChild(c)}else d=Lh(r,c,e.serverCache);d!=null?a=t.filter.updateChild(o.getNode(),c,d,h,s,i):a=o.getNode()}}return di(e,a,o.isFullyInitialized()||z(n),t.filter.filtersNodes())}}function Hl(t,e,n,r,s,i,o,a){const l=e.serverCache;let c;const h=o?t.filter:t.filter.getIndexedFilter();if(z(n))c=h.updateFullNode(l.getNode(),r,null);else if(h.filtersNodes()&&!l.isFiltered()){const m=l.getNode().updateChild(n,r);c=h.updateFullNode(l.getNode(),m,null)}else{const m=F(n);if(!l.isCompleteForPath(n)&&Un(n)>1)return e;const g=q(n),x=l.getNode().getImmediateChild(m).updateChild(g,r);m===".priority"?c=h.updatePriority(l.getNode(),x):c=h.updateChild(l.getNode(),m,x,g,n_,null)}const d=Yy(e,c,l.isFullyInitialized()||z(n),h.filtersNodes()),f=new Dh(s,d,i);return r_(t,d,n,s,f,a)}function Zu(t,e,n,r,s,i,o){const a=e.eventCache;let l,c;const h=new Dh(s,e,i);if(z(n))c=t.filter.updateFullNode(e.eventCache.getNode(),r,o),l=di(e,c,!0,t.filter.filtersNodes());else{const d=F(n);if(d===".priority")c=t.filter.updatePriority(e.eventCache.getNode(),r),l=di(e,c,a.isFullyInitialized(),a.isFiltered());else{const f=q(n),m=a.getNode().getImmediateChild(d);let g;if(z(f))g=r;else{const _=h.getCompleteChild(d);_!=null?Nh(f)===".priority"&&_.getChild($y(f)).isEmpty()?g=_:g=_.updateChild(f,r):g=A.EMPTY_NODE}if(m.equals(g))l=e;else{const _=t.filter.updateChild(a.getNode(),d,g,f,h,o);l=di(e,_,a.isFullyInitialized(),t.filter.filtersNodes())}}}return l}function Cm(t,e){return t.eventCache.isCompleteForChild(e)}function iT(t,e,n,r,s,i,o){let a=e;return r.foreach((l,c)=>{const h=ie(n,l);Cm(e,F(h))&&(a=Zu(t,a,h,c,s,i,o))}),r.foreach((l,c)=>{const h=ie(n,l);Cm(e,F(h))||(a=Zu(t,a,h,c,s,i,o))}),a}function Nm(t,e,n){return n.foreach((r,s)=>{e=e.updateChild(r,s)}),e}function ed(t,e,n,r,s,i,o,a){if(e.serverCache.getNode().isEmpty()&&!e.serverCache.isFullyInitialized())return e;let l=e,c;z(n)?c=r:c=new K(null).setTree(n,r);const h=e.serverCache.getNode();return c.children.inorderTraversal((d,f)=>{if(h.hasChild(d)){const m=e.serverCache.getNode().getImmediateChild(d),g=Nm(t,m,f);l=Hl(t,l,new G(d),g,s,i,o,a)}}),c.children.inorderTraversal((d,f)=>{const m=!e.serverCache.isCompleteForChild(d)&&f.value===null;if(!h.hasChild(d)&&!m){const g=e.serverCache.getNode().getImmediateChild(d),_=Nm(t,g,f);l=Hl(t,l,new G(d),_,s,i,o,a)}}),l}function oT(t,e,n,r,s,i,o){if(Vl(s,n)!=null)return e;const a=e.serverCache.isFiltered(),l=e.serverCache;if(r.value!=null){if(z(n)&&l.isFullyInitialized()||l.isCompleteForPath(n))return Hl(t,e,n,l.getNode().getChild(n),s,i,a,o);if(z(n)){let c=new K(null);return l.getNode().forEachChild(es,(h,d)=>{c=c.set(new G(h),d)}),ed(t,e,n,c,s,i,a,o)}else return e}else{let c=new K(null);return r.foreach((h,d)=>{const f=ie(n,h);l.isCompleteForPath(f)&&(c=c.set(h,l.getNode().getChild(f)))}),ed(t,e,n,c,s,i,a,o)}}function lT(t,e,n,r,s){const i=e.serverCache,o=Yy(e,i.getNode(),i.isFullyInitialized()||z(n),i.isFiltered());return r_(t,o,n,r,n_,s)}function aT(t,e,n,r,s,i){let o;if(Vl(r,n)!=null)return e;{const a=new Dh(r,e,s),l=e.eventCache.getNode();let c;if(z(n)||F(n)===".priority"){let h;if(e.serverCache.isFullyInitialized())h=Wl(r,yr(e));else{const d=e.serverCache.getNode();I(d instanceof A,"serverChildren would be complete if leaf node"),h=Oh(r,d)}h=h,c=t.filter.updateFullNode(l,h,i)}else{const h=F(n);let d=Lh(r,h,e.serverCache);d==null&&e.serverCache.isCompleteForChild(h)&&(d=l.getImmediateChild(h)),d!=null?c=t.filter.updateChild(l,h,d,q(n),a,i):e.eventCache.getNode().hasChild(h)?c=t.filter.updateChild(l,h,A.EMPTY_NODE,q(n),a,i):c=l,c.isEmpty()&&e.serverCache.isFullyInitialized()&&(o=Wl(r,yr(e)),o.isLeafNode()&&(c=t.filter.updateFullNode(c,o,i)))}return o=e.serverCache.isFullyInitialized()||Vl(r,W())!=null,di(e,c,o,t.filter.filtersNodes())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class cT{constructor(e,n){this.query_=e,this.eventRegistrations_=[];const r=this.query_._queryParams,s=new Ih(r.getIndex()),i=bI(r);this.processor_=tT(i);const o=n.serverCache,a=n.eventCache,l=s.updateFullNode(A.EMPTY_NODE,o.getNode(),null),c=i.updateFullNode(A.EMPTY_NODE,a.getNode(),null),h=new vr(l,o.isFullyInitialized(),s.filtersNodes()),d=new vr(c,a.isFullyInitialized(),i.filtersNodes());this.viewCache_=Pa(d,h),this.eventGenerator_=new OI(this.query_)}get query(){return this.query_}}function uT(t){return t.viewCache_.serverCache.getNode()}function dT(t,e){const n=yr(t.viewCache_);return n&&(t.query._queryParams.loadsAllData()||!z(e)&&!n.getImmediateChild(F(e)).isEmpty())?n.getChild(e):null}function Sm(t){return t.eventRegistrations_.length===0}function hT(t,e){t.eventRegistrations_.push(e)}function km(t,e,n){const r=[];if(n){I(e==null,"A cancel should cancel all event registrations.");const s=t.query._path;t.eventRegistrations_.forEach(i=>{const o=i.createCancelEvent(n,s);o&&r.push(o)})}if(e){let s=[];for(let i=0;i<t.eventRegistrations_.length;++i){const o=t.eventRegistrations_[i];if(!o.matches(e))s.push(o);else if(e.hasAnyCallback()){s=s.concat(t.eventRegistrations_.slice(i+1));break}}t.eventRegistrations_=s}else t.eventRegistrations_=[];return r}function bm(t,e,n,r){e.type===pt.MERGE&&e.source.queryId!==null&&(I(yr(t.viewCache_),"We should always have a full cache before handling merges"),I(Qu(t.viewCache_),"Missing event cache, even though we have a server cache"));const s=t.viewCache_,i=rT(t.processor_,s,e,n,r);return nT(t.processor_,i.viewCache),I(i.viewCache.serverCache.isFullyInitialized()||!s.serverCache.isFullyInitialized(),"Once a server snap is complete, it should never go back"),t.viewCache_=i.viewCache,s_(t,i.changes,i.viewCache.eventCache.getNode(),null)}function fT(t,e){const n=t.viewCache_.eventCache,r=[];return n.getNode().isLeafNode()||n.getNode().forEachChild(oe,(i,o)=>{r.push(ps(i,o))}),n.isFullyInitialized()&&r.push(qy(n.getNode())),s_(t,r,n.getNode(),e)}function s_(t,e,n,r){const s=r?[r]:t.eventRegistrations_;return LI(t.eventGenerator_,e,n,s)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Gl;class pT{constructor(){this.views=new Map}}function mT(t){I(!Gl,"__referenceConstructor has already been defined"),Gl=t}function gT(){return I(Gl,"Reference.ts has not been loaded"),Gl}function vT(t){return t.views.size===0}function Mh(t,e,n,r){const s=e.source.queryId;if(s!==null){const i=t.views.get(s);return I(i!=null,"SyncTree gave us an op for an invalid query."),bm(i,e,n,r)}else{let i=[];for(const o of t.views.values())i=i.concat(bm(o,e,n,r));return i}}function yT(t,e,n,r,s){const i=e._queryIdentifier,o=t.views.get(i);if(!o){let a=Wl(n,s?r:null),l=!1;a?l=!0:r instanceof A?(a=Oh(n,r),l=!1):(a=A.EMPTY_NODE,l=!1);const c=Pa(new vr(a,l,!1),new vr(r,s,!1));return new cT(e,c)}return o}function _T(t,e,n,r,s,i){const o=yT(t,e,r,s,i);return t.views.has(e._queryIdentifier)||t.views.set(e._queryIdentifier,o),hT(o,n),fT(o,n)}function xT(t,e,n,r){const s=e._queryIdentifier,i=[];let o=[];const a=zn(t);if(s==="default")for(const[l,c]of t.views.entries())o=o.concat(km(c,n,r)),Sm(c)&&(t.views.delete(l),c.query._queryParams.loadsAllData()||i.push(c.query));else{const l=t.views.get(s);l&&(o=o.concat(km(l,n,r)),Sm(l)&&(t.views.delete(s),l.query._queryParams.loadsAllData()||i.push(l.query)))}return a&&!zn(t)&&i.push(new(gT())(e._repo,e._path)),{removed:i,events:o}}function i_(t){const e=[];for(const n of t.views.values())n.query._queryParams.loadsAllData()||e.push(n);return e}function ts(t,e){let n=null;for(const r of t.views.values())n=n||dT(r,e);return n}function o_(t,e){if(e._queryParams.loadsAllData())return Aa(t);{const r=e._queryIdentifier;return t.views.get(r)}}function l_(t,e){return o_(t,e)!=null}function zn(t){return Aa(t)!=null}function Aa(t){for(const e of t.views.values())if(e.query._queryParams.loadsAllData())return e;return null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Kl;function wT(t){I(!Kl,"__referenceConstructor has already been defined"),Kl=t}function ET(){return I(Kl,"Reference.ts has not been loaded"),Kl}let CT=1;class Im{constructor(e){this.listenProvider_=e,this.syncPointTree_=new K(null),this.pendingWriteTree_=XI(),this.tagToQueryMap=new Map,this.queryToTagMap=new Map}}function a_(t,e,n,r,s){return UI(t.pendingWriteTree_,e,n,r,s),s?Ts(t,new gr(Rh(),e,n)):[]}function NT(t,e,n,r){zI(t.pendingWriteTree_,e,n,r);const s=K.fromObject(n);return Ts(t,new ms(Rh(),e,s))}function En(t,e,n=!1){const r=$I(t.pendingWriteTree_,e);if(BI(t.pendingWriteTree_,e)){let i=new K(null);return r.snap!=null?i=i.set(W(),!0):Se(r.children,o=>{i=i.set(new G(o),!0)}),Ts(t,new Bl(r.path,i,n))}else return[]}function ja(t,e,n){return Ts(t,new gr(Ph(),e,n))}function ST(t,e,n){const r=K.fromObject(n);return Ts(t,new ms(Ph(),e,r))}function kT(t,e){return Ts(t,new Bi(Ph(),e))}function bT(t,e,n){const r=Uh(t,n);if(r){const s=zh(r),i=s.path,o=s.queryId,a=ze(i,e),l=new Bi(Ah(o),a);return $h(t,i,l)}else return[]}function td(t,e,n,r,s=!1){const i=e._path,o=t.syncPointTree_.get(i);let a=[];if(o&&(e._queryIdentifier==="default"||l_(o,e))){const l=xT(o,e,n,r);vT(o)&&(t.syncPointTree_=t.syncPointTree_.remove(i));const c=l.removed;if(a=l.events,!s){const h=c.findIndex(f=>f._queryParams.loadsAllData())!==-1,d=t.syncPointTree_.findOnPath(i,(f,m)=>zn(m));if(h&&!d){const f=t.syncPointTree_.subtree(i);if(!f.isEmpty()){const m=RT(f);for(let g=0;g<m.length;++g){const _=m[g],x=_.query,y=d_(t,_);t.listenProvider_.startListening(fi(x),ql(t,x),y.hashFn,y.onComplete)}}}!d&&c.length>0&&!r&&(h?t.listenProvider_.stopListening(fi(e),null):c.forEach(f=>{const m=t.queryToTagMap.get(Oa(f));t.listenProvider_.stopListening(fi(f),m)}))}PT(t,c)}return a}function IT(t,e,n,r){const s=Uh(t,r);if(s!=null){const i=zh(s),o=i.path,a=i.queryId,l=ze(o,e),c=new gr(Ah(a),l,n);return $h(t,o,c)}else return[]}function TT(t,e,n,r){const s=Uh(t,r);if(s){const i=zh(s),o=i.path,a=i.queryId,l=ze(o,e),c=K.fromObject(n),h=new ms(Ah(a),l,c);return $h(t,o,h)}else return[]}function Tm(t,e,n,r=!1){const s=e._path;let i=null,o=!1;t.syncPointTree_.foreachOnPath(s,(f,m)=>{const g=ze(f,s);i=i||ts(m,g),o=o||zn(m)});let a=t.syncPointTree_.get(s);a?(o=o||zn(a),i=i||ts(a,W())):(a=new pT,t.syncPointTree_=t.syncPointTree_.set(s,a));let l;i!=null?l=!0:(l=!1,i=A.EMPTY_NODE,t.syncPointTree_.subtree(s).foreachChild((m,g)=>{const _=ts(g,W());_&&(i=i.updateImmediateChild(m,_))}));const c=l_(a,e);if(!c&&!e._queryParams.loadsAllData()){const f=Oa(e);I(!t.queryToTagMap.has(f),"View does not exist, but we have a tag");const m=AT();t.queryToTagMap.set(f,m),t.tagToQueryMap.set(m,f)}const h=jh(t.pendingWriteTree_,s);let d=_T(a,e,n,h,i,l);if(!c&&!o&&!r){const f=o_(a,e);d=d.concat(jT(t,e,f))}return d}function Fh(t,e,n){const s=t.pendingWriteTree_,i=t.syncPointTree_.findOnPath(e,(o,a)=>{const l=ze(o,e),c=ts(a,l);if(c)return c});return Zy(s,e,i,n,!0)}function Ts(t,e){return c_(e,t.syncPointTree_,null,jh(t.pendingWriteTree_,W()))}function c_(t,e,n,r){if(z(t.path))return u_(t,e,n,r);{const s=e.get(W());n==null&&s!=null&&(n=ts(s,W()));let i=[];const o=F(t.path),a=t.operationForChild(o),l=e.children.get(o);if(l&&a){const c=n?n.getImmediateChild(o):null,h=e_(r,o);i=i.concat(c_(a,l,c,h))}return s&&(i=i.concat(Mh(s,t,r,n))),i}}function u_(t,e,n,r){const s=e.get(W());n==null&&s!=null&&(n=ts(s,W()));let i=[];return e.children.inorderTraversal((o,a)=>{const l=n?n.getImmediateChild(o):null,c=e_(r,o),h=t.operationForChild(o);h&&(i=i.concat(u_(h,a,l,c)))}),s&&(i=i.concat(Mh(s,t,r,n))),i}function d_(t,e){const n=e.query,r=ql(t,n);return{hashFn:()=>(uT(e)||A.EMPTY_NODE).hash(),onComplete:s=>{if(s==="ok")return r?bT(t,n._path,r):kT(t,n._path);{const i=Sb(s,n);return td(t,n,null,i)}}}}function ql(t,e){const n=Oa(e);return t.queryToTagMap.get(n)}function Oa(t){return t._path.toString()+"$"+t._queryIdentifier}function Uh(t,e){return t.tagToQueryMap.get(e)}function zh(t){const e=t.indexOf("$");return I(e!==-1&&e<t.length-1,"Bad queryKey."),{queryId:t.substr(e+1),path:new G(t.substr(0,e))}}function $h(t,e,n){const r=t.syncPointTree_.get(e);I(r,"Missing sync point for query tag that we're tracking");const s=jh(t.pendingWriteTree_,e);return Mh(r,n,s,null)}function RT(t){return t.fold((e,n,r)=>{if(n&&zn(n))return[Aa(n)];{let s=[];return n&&(s=i_(n)),Se(r,(i,o)=>{s=s.concat(o)}),s}})}function fi(t){return t._queryParams.loadsAllData()&&!t._queryParams.isDefault()?new(ET())(t._repo,t._path):t}function PT(t,e){for(let n=0;n<e.length;++n){const r=e[n];if(!r._queryParams.loadsAllData()){const s=Oa(r),i=t.queryToTagMap.get(s);t.queryToTagMap.delete(s),t.tagToQueryMap.delete(i)}}}function AT(){return CT++}function jT(t,e,n){const r=e._path,s=ql(t,e),i=d_(t,n),o=t.listenProvider_.startListening(fi(e),s,i.hashFn,i.onComplete),a=t.syncPointTree_.subtree(r);if(s)I(!zn(a.value),"If we're adding a query, it shouldn't be shadowed");else{const l=a.fold((c,h,d)=>{if(!z(c)&&h&&zn(h))return[Aa(h).query];{let f=[];return h&&(f=f.concat(i_(h).map(m=>m.query))),Se(d,(m,g)=>{f=f.concat(g)}),f}});for(let c=0;c<l.length;++c){const h=l[c];t.listenProvider_.stopListening(fi(h),ql(t,h))}}return o}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bh{constructor(e){this.node_=e}getImmediateChild(e){const n=this.node_.getImmediateChild(e);return new Bh(n)}node(){return this.node_}}class Wh{constructor(e,n){this.syncTree_=e,this.path_=n}getImmediateChild(e){const n=ie(this.path_,e);return new Wh(this.syncTree_,n)}node(){return Fh(this.syncTree_,this.path_)}}const OT=function(t){return t=t||{},t.timestamp=t.timestamp||new Date().getTime(),t},Rm=function(t,e,n){if(!t||typeof t!="object")return t;if(I(".sv"in t,"Unexpected leaf node or priority contents"),typeof t[".sv"]=="string")return LT(t[".sv"],e,n);if(typeof t[".sv"]=="object")return DT(t[".sv"],e);I(!1,"Unexpected server value: "+JSON.stringify(t,null,2))},LT=function(t,e,n){switch(t){case"timestamp":return n.timestamp;default:I(!1,"Unexpected server value: "+t)}},DT=function(t,e,n){t.hasOwnProperty("increment")||I(!1,"Unexpected server value: "+JSON.stringify(t,null,2));const r=t.increment;typeof r!="number"&&I(!1,"Unexpected increment value: "+r);const s=e.node();if(I(s!==null&&typeof s<"u","Expected ChildrenNode.EMPTY_NODE for nulls"),!s.isLeafNode())return r;const o=s.getValue();return typeof o!="number"?r:o+r},h_=function(t,e,n,r){return Vh(e,new Wh(n,t),r)},f_=function(t,e,n){return Vh(t,new Bh(e),n)};function Vh(t,e,n){const r=t.getPriority().val(),s=Rm(r,e.getImmediateChild(".priority"),n);let i;if(t.isLeafNode()){const o=t,a=Rm(o.getValue(),e,n);return a!==o.getValue()||s!==o.getPriority().val()?new pe(a,ve(s)):t}else{const o=t;return i=o,s!==o.getPriority().val()&&(i=i.updatePriority(new pe(s))),o.forEachChild(oe,(a,l)=>{const c=Vh(l,e.getImmediateChild(a),n);c!==l&&(i=i.updateImmediateChild(a,c))}),i}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Hh{constructor(e="",n=null,r={children:{},childCount:0}){this.name=e,this.parent=n,this.node=r}}function Gh(t,e){let n=e instanceof G?e:new G(e),r=t,s=F(n);for(;s!==null;){const i=ds(r.node.children,s)||{children:{},childCount:0};r=new Hh(s,r,i),n=q(n),s=F(n)}return r}function Rs(t){return t.node.value}function p_(t,e){t.node.value=e,nd(t)}function m_(t){return t.node.childCount>0}function MT(t){return Rs(t)===void 0&&!m_(t)}function La(t,e){Se(t.node.children,(n,r)=>{e(new Hh(n,t,r))})}function g_(t,e,n,r){n&&e(t),La(t,s=>{g_(s,e,!0)})}function FT(t,e,n){let r=t.parent;for(;r!==null;){if(e(r))return!0;r=r.parent}return!1}function oo(t){return new G(t.parent===null?t.name:oo(t.parent)+"/"+t.name)}function nd(t){t.parent!==null&&UT(t.parent,t.name,t)}function UT(t,e,n){const r=MT(n),s=jt(t.node.children,e);r&&s?(delete t.node.children[e],t.node.childCount--,nd(t)):!r&&!s&&(t.node.children[e]=n.node,t.node.childCount++,nd(t))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zT=/[\[\].#$\/\u0000-\u001F\u007F]/,$T=/[\[\].#$\u0000-\u001F\u007F]/,jc=10*1024*1024,Kh=function(t){return typeof t=="string"&&t.length!==0&&!zT.test(t)},v_=function(t){return typeof t=="string"&&t.length!==0&&!$T.test(t)},BT=function(t){return t&&(t=t.replace(/^\/*\.info(\/|$)/,"/")),v_(t)},WT=function(t){return t===null||typeof t=="string"||typeof t=="number"&&!_h(t)||t&&typeof t=="object"&&jt(t,".sv")},y_=function(t,e,n,r){r&&e===void 0||Da(Ea(t,"value"),e,n)},Da=function(t,e,n){const r=n instanceof G?new iI(n,t):n;if(e===void 0)throw new Error(t+"contains undefined "+tr(r));if(typeof e=="function")throw new Error(t+"contains a function "+tr(r)+" with contents = "+e.toString());if(_h(e))throw new Error(t+"contains "+e.toString()+" "+tr(r));if(typeof e=="string"&&e.length>jc/3&&Ca(e)>jc)throw new Error(t+"contains a string greater than "+jc+" utf8 bytes "+tr(r)+" ('"+e.substring(0,50)+"...')");if(e&&typeof e=="object"){let s=!1,i=!1;if(Se(e,(o,a)=>{if(o===".value")s=!0;else if(o!==".priority"&&o!==".sv"&&(i=!0,!Kh(o)))throw new Error(t+" contains an invalid key ("+o+") "+tr(r)+`.  Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`);oI(r,o),Da(t,a,r),lI(r)}),s&&i)throw new Error(t+' contains ".value" child '+tr(r)+" in addition to actual children.")}},VT=function(t,e){let n,r;for(n=0;n<e.length;n++){r=e[n];const i=Fi(r);for(let o=0;o<i.length;o++)if(!(i[o]===".priority"&&o===i.length-1)){if(!Kh(i[o]))throw new Error(t+"contains an invalid key ("+i[o]+") in path "+r.toString()+`. Keys must be non-empty strings and can't contain ".", "#", "$", "/", "[", or "]"`)}}e.sort(sI);let s=null;for(n=0;n<e.length;n++){if(r=e[n],s!==null&&it(s,r))throw new Error(t+"contains a path "+s.toString()+" that is ancestor of another path "+r.toString());s=r}},HT=function(t,e,n,r){const s=Ea(t,"values");if(!(e&&typeof e=="object")||Array.isArray(e))throw new Error(s+" must be an object containing the children to replace.");const i=[];Se(e,(o,a)=>{const l=new G(o);if(Da(s,a,ie(n,l)),Nh(l)===".priority"&&!WT(a))throw new Error(s+"contains an invalid value for '"+l.toString()+"', which must be a valid Firebase priority (a string, finite number, server value, or null).");i.push(l)}),VT(s,i)},__=function(t,e,n,r){if(!v_(n))throw new Error(Ea(t,e)+'was an invalid path = "'+n+`". Paths must be non-empty strings and can't contain ".", "#", "$", "[", or "]"`)},GT=function(t,e,n,r){n&&(n=n.replace(/^\/*\.info(\/|$)/,"/")),__(t,e,n)},qh=function(t,e){if(F(e)===".info")throw new Error(t+" failed = Can't modify data under /.info/")},KT=function(t,e){const n=e.path.toString();if(typeof e.repoInfo.host!="string"||e.repoInfo.host.length===0||!Kh(e.repoInfo.namespace)&&e.repoInfo.host.split(":")[0]!=="localhost"||n.length!==0&&!BT(n))throw new Error(Ea(t,"url")+`must be a valid firebase URL and the path can't contain ".", "#", "$", "[", or "]".`)};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qT{constructor(){this.eventLists_=[],this.recursionDepth_=0}}function Ma(t,e){let n=null;for(let r=0;r<e.length;r++){const s=e[r],i=s.getPath();n!==null&&!Sh(i,n.path)&&(t.eventLists_.push(n),n=null),n===null&&(n={events:[],path:i}),n.events.push(s)}n&&t.eventLists_.push(n)}function x_(t,e,n){Ma(t,n),w_(t,r=>Sh(r,e))}function wt(t,e,n){Ma(t,n),w_(t,r=>it(r,e)||it(e,r))}function w_(t,e){t.recursionDepth_++;let n=!0;for(let r=0;r<t.eventLists_.length;r++){const s=t.eventLists_[r];if(s){const i=s.path;e(i)?(QT(t.eventLists_[r]),t.eventLists_[r]=null):n=!1}}n&&(t.eventLists_=[]),t.recursionDepth_--}function QT(t){for(let e=0;e<t.events.length;e++){const n=t.events[e];if(n!==null){t.events[e]=null;const r=n.getEventRunner();ci&&we("event: "+n.toString()),Is(r)}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const YT="repo_interrupt",XT=25;class JT{constructor(e,n,r,s){this.repoInfo_=e,this.forceRestClient_=n,this.authTokenProvider_=r,this.appCheckProvider_=s,this.dataUpdateCount=0,this.statsListener_=null,this.eventQueue_=new qT,this.nextWriteId_=1,this.interceptServerDataCallback_=null,this.onDisconnect_=$l(),this.transactionQueueTree_=new Hh,this.persistentConnection_=null,this.key=this.repoInfo_.toURLString()}toString(){return(this.repoInfo_.secure?"https://":"http://")+this.repoInfo_.host}}function ZT(t,e,n){if(t.stats_=Eh(t.repoInfo_),t.forceRestClient_||Tb())t.server_=new zl(t.repoInfo_,(r,s,i,o)=>{Pm(t,r,s,i,o)},t.authTokenProvider_,t.appCheckProvider_),setTimeout(()=>Am(t,!0),0);else{if(typeof n<"u"&&n!==null){if(typeof n!="object")throw new Error("Only objects are supported for option databaseAuthVariableOverride");try{ye(n)}catch(r){throw new Error("Invalid authOverride provided: "+r)}}t.persistentConnection_=new Gt(t.repoInfo_,e,(r,s,i,o)=>{Pm(t,r,s,i,o)},r=>{Am(t,r)},r=>{e2(t,r)},t.authTokenProvider_,t.appCheckProvider_,n),t.server_=t.persistentConnection_}t.authTokenProvider_.addTokenChangeListener(r=>{t.server_.refreshAuthToken(r)}),t.appCheckProvider_.addTokenChangeListener(r=>{t.server_.refreshAppCheckToken(r.token)}),t.statsReporter_=Ob(t.repoInfo_,()=>new jI(t.stats_,t.server_)),t.infoData_=new II,t.infoSyncTree_=new Im({startListening:(r,s,i,o)=>{let a=[];const l=t.infoData_.getNode(r._path);return l.isEmpty()||(a=ja(t.infoSyncTree_,r._path,l),setTimeout(()=>{o("ok")},0)),a},stopListening:()=>{}}),Qh(t,"connected",!1),t.serverSyncTree_=new Im({startListening:(r,s,i,o)=>(t.server_.listen(r,i,s,(a,l)=>{const c=o(a,l);wt(t.eventQueue_,r._path,c)}),[]),stopListening:(r,s)=>{t.server_.unlisten(r,s)}})}function E_(t){const n=t.infoData_.getNode(new G(".info/serverTimeOffset")).val()||0;return new Date().getTime()+n}function Fa(t){return OT({timestamp:E_(t)})}function Pm(t,e,n,r,s){t.dataUpdateCount++;const i=new G(e);n=t.interceptServerDataCallback_?t.interceptServerDataCallback_(e,n):n;let o=[];if(s)if(r){const l=Tl(n,c=>ve(c));o=TT(t.serverSyncTree_,i,l,s)}else{const l=ve(n);o=IT(t.serverSyncTree_,i,l,s)}else if(r){const l=Tl(n,c=>ve(c));o=ST(t.serverSyncTree_,i,l)}else{const l=ve(n);o=ja(t.serverSyncTree_,i,l)}let a=i;o.length>0&&(a=vs(t,i)),wt(t.eventQueue_,a,o)}function Am(t,e){Qh(t,"connected",e),e===!1&&r2(t)}function e2(t,e){Se(e,(n,r)=>{Qh(t,n,r)})}function Qh(t,e,n){const r=new G("/.info/"+e),s=ve(n);t.infoData_.updateSnapshot(r,s);const i=ja(t.infoSyncTree_,r,s);wt(t.eventQueue_,r,i)}function Yh(t){return t.nextWriteId_++}function t2(t,e,n,r,s){Ua(t,"set",{path:e.toString(),value:n,priority:r});const i=Fa(t),o=ve(n,r),a=Fh(t.serverSyncTree_,e),l=f_(o,a,i),c=Yh(t),h=a_(t.serverSyncTree_,e,l,c,!0);Ma(t.eventQueue_,h),t.server_.put(e.toString(),o.val(!0),(f,m)=>{const g=f==="ok";g||Oe("set at "+e+" failed: "+f);const _=En(t.serverSyncTree_,c,!g);wt(t.eventQueue_,e,_),rd(t,s,f,m)});const d=Jh(t,e);vs(t,d),wt(t.eventQueue_,d,[])}function n2(t,e,n,r){Ua(t,"update",{path:e.toString(),value:n});let s=!0;const i=Fa(t),o={};if(Se(n,(a,l)=>{s=!1,o[a]=h_(ie(e,a),ve(l),t.serverSyncTree_,i)}),s)we("update() called with empty data.  Don't do anything."),rd(t,r,"ok",void 0);else{const a=Yh(t),l=NT(t.serverSyncTree_,e,o,a);Ma(t.eventQueue_,l),t.server_.merge(e.toString(),n,(c,h)=>{const d=c==="ok";d||Oe("update at "+e+" failed: "+c);const f=En(t.serverSyncTree_,a,!d),m=f.length>0?vs(t,e):e;wt(t.eventQueue_,m,f),rd(t,r,c,h)}),Se(n,c=>{const h=Jh(t,ie(e,c));vs(t,h)}),wt(t.eventQueue_,e,[])}}function r2(t){Ua(t,"onDisconnectEvents");const e=Fa(t),n=$l();qu(t.onDisconnect_,W(),(s,i)=>{const o=h_(s,i,t.serverSyncTree_,e);Qy(n,s,o)});let r=[];qu(n,W(),(s,i)=>{r=r.concat(ja(t.serverSyncTree_,s,i));const o=Jh(t,s);vs(t,o)}),t.onDisconnect_=$l(),wt(t.eventQueue_,W(),r)}function s2(t,e,n){let r;F(e._path)===".info"?r=Tm(t.infoSyncTree_,e,n):r=Tm(t.serverSyncTree_,e,n),x_(t.eventQueue_,e._path,r)}function i2(t,e,n){let r;F(e._path)===".info"?r=td(t.infoSyncTree_,e,n):r=td(t.serverSyncTree_,e,n),x_(t.eventQueue_,e._path,r)}function o2(t){t.persistentConnection_&&t.persistentConnection_.interrupt(YT)}function Ua(t,...e){let n="";t.persistentConnection_&&(n=t.persistentConnection_.id+":"),we(n,...e)}function rd(t,e,n,r){e&&Is(()=>{if(n==="ok")e(null);else{const s=(n||"error").toUpperCase();let i=s;r&&(i+=": "+r);const o=new Error(i);o.code=s,e(o)}})}function C_(t,e,n){return Fh(t.serverSyncTree_,e,n)||A.EMPTY_NODE}function Xh(t,e=t.transactionQueueTree_){if(e||za(t,e),Rs(e)){const n=S_(t,e);I(n.length>0,"Sending zero length transaction queue"),n.every(s=>s.status===0)&&l2(t,oo(e),n)}else m_(e)&&La(e,n=>{Xh(t,n)})}function l2(t,e,n){const r=n.map(c=>c.currentWriteId),s=C_(t,e,r);let i=s;const o=s.hash();for(let c=0;c<n.length;c++){const h=n[c];I(h.status===0,"tryToSendTransactionQueue_: items in queue should all be run."),h.status=1,h.retryCount++;const d=ze(e,h.path);i=i.updateChild(d,h.currentOutputSnapshotRaw)}const a=i.val(!0),l=e;t.server_.put(l.toString(),a,c=>{Ua(t,"transaction put response",{path:l.toString(),status:c});let h=[];if(c==="ok"){const d=[];for(let f=0;f<n.length;f++)n[f].status=2,h=h.concat(En(t.serverSyncTree_,n[f].currentWriteId)),n[f].onComplete&&d.push(()=>n[f].onComplete(null,!0,n[f].currentOutputSnapshotResolved)),n[f].unwatcher();za(t,Gh(t.transactionQueueTree_,e)),Xh(t,t.transactionQueueTree_),wt(t.eventQueue_,e,h);for(let f=0;f<d.length;f++)Is(d[f])}else{if(c==="datastale")for(let d=0;d<n.length;d++)n[d].status===3?n[d].status=4:n[d].status=0;else{Oe("transaction at "+l.toString()+" failed: "+c);for(let d=0;d<n.length;d++)n[d].status=4,n[d].abortReason=c}vs(t,e)}},o)}function vs(t,e){const n=N_(t,e),r=oo(n),s=S_(t,n);return a2(t,s,r),r}function a2(t,e,n){if(e.length===0)return;const r=[];let s=[];const o=e.filter(a=>a.status===0).map(a=>a.currentWriteId);for(let a=0;a<e.length;a++){const l=e[a],c=ze(n,l.path);let h=!1,d;if(I(c!==null,"rerunTransactionsUnderNode_: relativePath should not be null."),l.status===4)h=!0,d=l.abortReason,s=s.concat(En(t.serverSyncTree_,l.currentWriteId,!0));else if(l.status===0)if(l.retryCount>=XT)h=!0,d="maxretry",s=s.concat(En(t.serverSyncTree_,l.currentWriteId,!0));else{const f=C_(t,l.path,o);l.currentInputSnapshot=f;const m=e[a].update(f.val());if(m!==void 0){Da("transaction failed: Data returned ",m,l.path);let g=ve(m);typeof m=="object"&&m!=null&&jt(m,".priority")||(g=g.updatePriority(f.getPriority()));const x=l.currentWriteId,y=Fa(t),v=f_(g,f,y);l.currentOutputSnapshotRaw=g,l.currentOutputSnapshotResolved=v,l.currentWriteId=Yh(t),o.splice(o.indexOf(x),1),s=s.concat(a_(t.serverSyncTree_,l.path,v,l.currentWriteId,l.applyLocally)),s=s.concat(En(t.serverSyncTree_,x,!0))}else h=!0,d="nodata",s=s.concat(En(t.serverSyncTree_,l.currentWriteId,!0))}wt(t.eventQueue_,n,s),s=[],h&&(e[a].status=2,function(f){setTimeout(f,Math.floor(0))}(e[a].unwatcher),e[a].onComplete&&(d==="nodata"?r.push(()=>e[a].onComplete(null,!1,e[a].currentInputSnapshot)):r.push(()=>e[a].onComplete(new Error(d),!1,null))))}za(t,t.transactionQueueTree_);for(let a=0;a<r.length;a++)Is(r[a]);Xh(t,t.transactionQueueTree_)}function N_(t,e){let n,r=t.transactionQueueTree_;for(n=F(e);n!==null&&Rs(r)===void 0;)r=Gh(r,n),e=q(e),n=F(e);return r}function S_(t,e){const n=[];return k_(t,e,n),n.sort((r,s)=>r.order-s.order),n}function k_(t,e,n){const r=Rs(e);if(r)for(let s=0;s<r.length;s++)n.push(r[s]);La(e,s=>{k_(t,s,n)})}function za(t,e){const n=Rs(e);if(n){let r=0;for(let s=0;s<n.length;s++)n[s].status!==2&&(n[r]=n[s],r++);n.length=r,p_(e,n.length>0?n:void 0)}La(e,r=>{za(t,r)})}function Jh(t,e){const n=oo(N_(t,e)),r=Gh(t.transactionQueueTree_,e);return FT(r,s=>{Oc(t,s)}),Oc(t,r),g_(r,s=>{Oc(t,s)}),n}function Oc(t,e){const n=Rs(e);if(n){const r=[];let s=[],i=-1;for(let o=0;o<n.length;o++)n[o].status===3||(n[o].status===1?(I(i===o-1,"All SENT items should be at beginning of queue."),i=o,n[o].status=3,n[o].abortReason="set"):(I(n[o].status===0,"Unexpected transaction status in abort"),n[o].unwatcher(),s=s.concat(En(t.serverSyncTree_,n[o].currentWriteId,!0)),n[o].onComplete&&r.push(n[o].onComplete.bind(null,new Error("set"),!1,null))));i===-1?p_(e,void 0):n.length=i+1,wt(t.eventQueue_,oo(e),s);for(let o=0;o<r.length;o++)Is(r[o])}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function c2(t){let e="";const n=t.split("/");for(let r=0;r<n.length;r++)if(n[r].length>0){let s=n[r];try{s=decodeURIComponent(s.replace(/\+/g," "))}catch{}e+="/"+s}return e}function u2(t){const e={};t.charAt(0)==="?"&&(t=t.substring(1));for(const n of t.split("&")){if(n.length===0)continue;const r=n.split("=");r.length===2?e[decodeURIComponent(r[0])]=decodeURIComponent(r[1]):Oe(`Invalid query segment '${n}' in query '${t}'`)}return e}const jm=function(t,e){const n=d2(t),r=n.namespace;n.domain==="firebase.com"&&en(n.host+" is no longer supported. Please use <YOUR FIREBASE>.firebaseio.com instead"),(!r||r==="undefined")&&n.domain!=="localhost"&&en("Cannot parse Firebase url. Please use https://<YOUR FIREBASE>.firebaseio.com"),n.secure||xb();const s=n.scheme==="ws"||n.scheme==="wss";return{repoInfo:new Ay(n.host,n.secure,r,s,e,"",r!==n.subdomain),path:new G(n.pathString)}},d2=function(t){let e="",n="",r="",s="",i="",o=!0,a="https",l=443;if(typeof t=="string"){let c=t.indexOf("//");c>=0&&(a=t.substring(0,c-1),t=t.substring(c+2));let h=t.indexOf("/");h===-1&&(h=t.length);let d=t.indexOf("?");d===-1&&(d=t.length),e=t.substring(0,Math.min(h,d)),h<d&&(s=c2(t.substring(h,d)));const f=u2(t.substring(Math.min(t.length,d)));c=e.indexOf(":"),c>=0?(o=a==="https"||a==="wss",l=parseInt(e.substring(c+1),10)):c=e.length;const m=e.slice(0,c);if(m.toLowerCase()==="localhost")n="localhost";else if(m.split(".").length<=2)n=m;else{const g=e.indexOf(".");r=e.substring(0,g).toLowerCase(),n=e.substring(g+1),i=r}"ns"in f&&(i=f.ns)}return{host:e,port:l,domain:n,subdomain:r,secure:o,scheme:a,pathString:s,namespace:i}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Om="-0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ_abcdefghijklmnopqrstuvwxyz",h2=function(){let t=0;const e=[];return function(n){const r=n===t;t=n;let s;const i=new Array(8);for(s=7;s>=0;s--)i[s]=Om.charAt(n%64),n=Math.floor(n/64);I(n===0,"Cannot push at time == 0");let o=i.join("");if(r){for(s=11;s>=0&&e[s]===63;s--)e[s]=0;e[s]++}else for(s=0;s<12;s++)e[s]=Math.floor(Math.random()*64);for(s=0;s<12;s++)o+=Om.charAt(e[s]);return I(o.length===20,"nextPushId: Length should be 20."),o}}();/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class f2{constructor(e,n,r,s){this.eventType=e,this.eventRegistration=n,this.snapshot=r,this.prevName=s}getPath(){const e=this.snapshot.ref;return this.eventType==="value"?e._path:e.parent._path}getEventType(){return this.eventType}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.getPath().toString()+":"+this.eventType+":"+ye(this.snapshot.exportVal())}}class p2{constructor(e,n,r){this.eventRegistration=e,this.error=n,this.path=r}getPath(){return this.path}getEventType(){return"cancel"}getEventRunner(){return this.eventRegistration.getEventRunner(this)}toString(){return this.path.toString()+":cancel"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class m2{constructor(e,n){this.snapshotCallback=e,this.cancelCallback=n}onValue(e,n){this.snapshotCallback.call(null,e,n)}onCancel(e){return I(this.hasCancelCallback,"Raising a cancel event on a listener with no cancel callback"),this.cancelCallback.call(null,e)}get hasCancelCallback(){return!!this.cancelCallback}matches(e){return this.snapshotCallback===e.snapshotCallback||this.snapshotCallback.userCallback!==void 0&&this.snapshotCallback.userCallback===e.snapshotCallback.userCallback&&this.snapshotCallback.context===e.snapshotCallback.context}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zh{constructor(e,n,r,s){this._repo=e,this._path=n,this._queryParams=r,this._orderByCalled=s}get key(){return z(this._path)?null:Nh(this._path)}get ref(){return new qn(this._repo,this._path)}get _queryIdentifier(){const e=ym(this._queryParams),n=xh(e);return n==="{}"?"default":n}get _queryObject(){return ym(this._queryParams)}isEqual(e){if(e=Re(e),!(e instanceof Zh))return!1;const n=this._repo===e._repo,r=Sh(this._path,e._path),s=this._queryIdentifier===e._queryIdentifier;return n&&r&&s}toJSON(){return this.toString()}toString(){return this._repo.toString()+rI(this._path)}}class qn extends Zh{constructor(e,n){super(e,n,new Th,!1)}get parent(){const e=$y(this._path);return e===null?null:new qn(this._repo,e)}get root(){let e=this;for(;e.parent!==null;)e=e.parent;return e}}class Ql{constructor(e,n,r){this._node=e,this.ref=n,this._index=r}get priority(){return this._node.getPriority().val()}get key(){return this.ref.key}get size(){return this._node.numChildren()}child(e){const n=new G(e),r=Wi(this.ref,e);return new Ql(this._node.getChild(n),r,oe)}exists(){return!this._node.isEmpty()}exportVal(){return this._node.val(!0)}forEach(e){return this._node.isLeafNode()?!1:!!this._node.forEachChild(this._index,(r,s)=>e(new Ql(s,Wi(this.ref,r),oe)))}hasChild(e){const n=new G(e);return!this._node.getChild(n).isEmpty()}hasChildren(){return this._node.isLeafNode()?!1:!this._node.isEmpty()}toJSON(){return this.exportVal()}val(){return this._node.val()}}function Be(t,e){return t=Re(t),t._checkNotDeleted("ref"),e!==void 0?Wi(t._root,e):t._root}function Wi(t,e){return t=Re(t),F(t._path)===null?GT("child","path",e):__("child","path",e),new qn(t._repo,ie(t._path,e))}function b_(t,e){t=Re(t),qh("push",t._path),y_("push",e,t._path,!0);const n=E_(t._repo),r=h2(n),s=Wi(t,r),i=Wi(t,r);let o;return e!=null?o=I_(i,e).then(()=>i):o=Promise.resolve(i),s.then=o.then.bind(o),s.catch=o.then.bind(o,void 0),s}function g2(t){return qh("remove",t._path),I_(t,null)}function I_(t,e){t=Re(t),qh("set",t._path),y_("set",e,t._path,!1);const n=new Ji;return t2(t._repo,t._path,e,null,n.wrapCallback(()=>{})),n.promise}function Lm(t,e){HT("update",e,t._path);const n=new Ji;return n2(t._repo,t._path,e,n.wrapCallback(()=>{})),n.promise}class ef{constructor(e){this.callbackContext=e}respondsTo(e){return e==="value"}createEvent(e,n){const r=n._queryParams.getIndex();return new f2("value",this,new Ql(e.snapshotNode,new qn(n._repo,n._path),r))}getEventRunner(e){return e.getEventType()==="cancel"?()=>this.callbackContext.onCancel(e.error):()=>this.callbackContext.onValue(e.snapshot,null)}createCancelEvent(e,n){return this.callbackContext.hasCancelCallback?new p2(this,e,n):null}matches(e){return e instanceof ef?!e.callbackContext||!this.callbackContext?!0:e.callbackContext.matches(this.callbackContext):!1}hasAnyCallback(){return this.callbackContext!==null}}function v2(t,e,n,r,s){const i=new m2(n,void 0),o=new ef(i);return s2(t._repo,t,o),()=>i2(t._repo,t,o)}function tn(t,e,n,r){return v2(t,"value",e)}mT(qn);wT(qn);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const y2="FIREBASE_DATABASE_EMULATOR_HOST",sd={};let _2=!1;function x2(t,e,n,r){t.repoInfo_=new Ay(`${e}:${n}`,!1,t.repoInfo_.namespace,t.repoInfo_.webSocketOnly,t.repoInfo_.nodeAdmin,t.repoInfo_.persistenceKey,t.repoInfo_.includeNamespaceInQueryParams,!0),r&&(t.authTokenProvider_=r)}function w2(t,e,n,r,s){let i=r||t.options.databaseURL;i===void 0&&(t.options.projectId||en("Can't determine Firebase Database URL. Be sure to include  a Project ID when calling firebase.initializeApp()."),we("Using default host for project ",t.options.projectId),i=`${t.options.projectId}-default-rtdb.firebaseio.com`);let o=jm(i,s),a=o.repoInfo,l;typeof process<"u"&&em&&(l=em[y2]),l?(i=`http://${l}?ns=${a.namespace}`,o=jm(i,s),a=o.repoInfo):o.repoInfo.secure;const c=new Pb(t.name,t.options,e);KT("Invalid Firebase Database URL",o),z(o.path)||en("Database URL must point to the root of a Firebase Database (not including a child path).");const h=C2(a,t,c,new Rb(t.name,n));return new N2(h,t)}function E2(t,e){const n=sd[e];(!n||n[t.key]!==t)&&en(`Database ${e}(${t.repoInfo_}) has already been deleted.`),o2(t),delete n[t.key]}function C2(t,e,n,r){let s=sd[e.name];s||(s={},sd[e.name]=s);let i=s[t.toURLString()];return i&&en("Database initialized multiple times. Please make sure the format of the database URL matches with each database() call."),i=new JT(t,_2,n,r),s[t.toURLString()]=i,i}class N2{constructor(e,n){this._repoInternal=e,this.app=n,this.type="database",this._instanceStarted=!1}get _repo(){return this._instanceStarted||(ZT(this._repoInternal,this.app.options.appId,this.app.options.databaseAuthVariableOverride),this._instanceStarted=!0),this._repoInternal}get _root(){return this._rootInternal||(this._rootInternal=new qn(this._repo,W())),this._rootInternal}_delete(){return this._rootInternal!==null&&(E2(this._repo,this.app.name),this._repoInternal=null,this._rootInternal=null),Promise.resolve()}_checkNotDeleted(e){this._rootInternal===null&&en("Cannot call "+e+" on a deleted database.")}}function S2(t=ch(),e){const n=Na(t,"database").getImmediate({identifier:e});if(!n._instanceStarted){const r=bv("database");r&&k2(n,...r)}return n}function k2(t,e,n,r={}){t=Re(t),t._checkNotDeleted("useEmulator"),t._instanceStarted&&en("Cannot call useEmulator() after instance has already been initialized.");const s=t._repoInternal;let i;if(s.repoInfo_.nodeAdmin)r.mockUserToken&&en('mockUserToken is not supported by the Admin SDK. For client access with mock users, please use the "firebase" package instead of "firebase-admin".'),i=new Zo(Zo.OWNER);else if(r.mockUserToken){const o=typeof r.mockUserToken=="string"?r.mockUserToken:Rv(r.mockUserToken,t.app.options.projectId);i=new Zo(o)}x2(s,e,n,i)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function b2(t){pb(Cr),fr(new Fn("database",(e,{instanceIdentifier:n})=>{const r=e.getProvider("app").getImmediate(),s=e.getProvider("auth-internal"),i=e.getProvider("app-check-internal");return w2(r,s,i,n)},"PUBLIC").setMultipleInstances(!0)),Tt(tm,nm,t),Tt(tm,nm,"esm2017")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const I2={".sv":"timestamp"};function T2(){return I2}Gt.prototype.simpleListen=function(t,e){this.sendRequest("q",{p:t},e)};Gt.prototype.echo=function(t,e){this.sendRequest("echo",{d:t},e)};b2();/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const T_="firebasestorage.googleapis.com",R2="storageBucket",P2=2*60*1e3,A2=10*60*1e3;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ot extends ln{constructor(e,n,r=0){super(Lc(e),`Firebase Storage: ${n} (${Lc(e)})`),this.status_=r,this.customData={serverResponse:null},this._baseMessage=this.message,Object.setPrototypeOf(this,Ot.prototype)}get status(){return this.status_}set status(e){this.status_=e}_codeEquals(e){return Lc(e)===this.code}get serverResponse(){return this.customData.serverResponse}set serverResponse(e){this.customData.serverResponse=e,this.customData.serverResponse?this.message=`${this._baseMessage}
${this.customData.serverResponse}`:this.message=this._baseMessage}}var At;(function(t){t.UNKNOWN="unknown",t.OBJECT_NOT_FOUND="object-not-found",t.BUCKET_NOT_FOUND="bucket-not-found",t.PROJECT_NOT_FOUND="project-not-found",t.QUOTA_EXCEEDED="quota-exceeded",t.UNAUTHENTICATED="unauthenticated",t.UNAUTHORIZED="unauthorized",t.UNAUTHORIZED_APP="unauthorized-app",t.RETRY_LIMIT_EXCEEDED="retry-limit-exceeded",t.INVALID_CHECKSUM="invalid-checksum",t.CANCELED="canceled",t.INVALID_EVENT_NAME="invalid-event-name",t.INVALID_URL="invalid-url",t.INVALID_DEFAULT_BUCKET="invalid-default-bucket",t.NO_DEFAULT_BUCKET="no-default-bucket",t.CANNOT_SLICE_BLOB="cannot-slice-blob",t.SERVER_FILE_WRONG_SIZE="server-file-wrong-size",t.NO_DOWNLOAD_URL="no-download-url",t.INVALID_ARGUMENT="invalid-argument",t.INVALID_ARGUMENT_COUNT="invalid-argument-count",t.APP_DELETED="app-deleted",t.INVALID_ROOT_OPERATION="invalid-root-operation",t.INVALID_FORMAT="invalid-format",t.INTERNAL_ERROR="internal-error",t.UNSUPPORTED_ENVIRONMENT="unsupported-environment"})(At||(At={}));function Lc(t){return"storage/"+t}function j2(){const t="An unknown error occurred, please check the error payload for server response.";return new Ot(At.UNKNOWN,t)}function O2(){return new Ot(At.RETRY_LIMIT_EXCEEDED,"Max retry time for operation exceeded, please try again.")}function L2(){return new Ot(At.CANCELED,"User canceled the upload/download.")}function D2(t){return new Ot(At.INVALID_URL,"Invalid URL '"+t+"'.")}function M2(t){return new Ot(At.INVALID_DEFAULT_BUCKET,"Invalid default bucket '"+t+"'.")}function Dm(t){return new Ot(At.INVALID_ARGUMENT,t)}function R_(){return new Ot(At.APP_DELETED,"The Firebase app was deleted.")}function F2(t){return new Ot(At.INVALID_ROOT_OPERATION,"The operation '"+t+"' cannot be performed on a root reference, create a non-root reference using child, such as .child('file.png').")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mt{constructor(e,n){this.bucket=e,this.path_=n}get path(){return this.path_}get isRoot(){return this.path.length===0}fullServerUrl(){const e=encodeURIComponent;return"/b/"+e(this.bucket)+"/o/"+e(this.path)}bucketOnlyServerUrl(){return"/b/"+encodeURIComponent(this.bucket)+"/o"}static makeFromBucketSpec(e,n){let r;try{r=mt.makeFromUrl(e,n)}catch{return new mt(e,"")}if(r.path==="")return r;throw M2(e)}static makeFromUrl(e,n){let r=null;const s="([A-Za-z0-9.\\-_]+)";function i(E){E.path.charAt(E.path.length-1)==="/"&&(E.path_=E.path_.slice(0,-1))}const o="(/(.*))?$",a=new RegExp("^gs://"+s+o,"i"),l={bucket:1,path:3};function c(E){E.path_=decodeURIComponent(E.path)}const h="v[A-Za-z0-9_]+",d=n.replace(/[.]/g,"\\."),f="(/([^?#]*).*)?$",m=new RegExp(`^https?://${d}/${h}/b/${s}/o${f}`,"i"),g={bucket:1,path:3},_=n===T_?"(?:storage.googleapis.com|storage.cloud.google.com)":n,x="([^?#]*)",y=new RegExp(`^https?://${_}/${s}/${x}`,"i"),p=[{regex:a,indices:l,postModify:i},{regex:m,indices:g,postModify:c},{regex:y,indices:{bucket:1,path:2},postModify:c}];for(let E=0;E<p.length;E++){const C=p[E],k=C.regex.exec(e);if(k){const N=k[C.indices.bucket];let b=k[C.indices.path];b||(b=""),r=new mt(N,b),C.postModify(r);break}}if(r==null)throw D2(e);return r}}class U2{constructor(e){this.promise_=Promise.reject(e)}getPromise(){return this.promise_}cancel(e=!1){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function z2(t,e,n){let r=1,s=null,i=null,o=!1,a=0;function l(){return a===2}let c=!1;function h(...x){c||(c=!0,e.apply(null,x))}function d(x){s=setTimeout(()=>{s=null,t(m,l())},x)}function f(){i&&clearTimeout(i)}function m(x,...y){if(c){f();return}if(x){f(),h.call(null,x,...y);return}if(l()||o){f(),h.call(null,x,...y);return}r<64&&(r*=2);let p;a===1?(a=2,p=0):p=(r+Math.random())*1e3,d(p)}let g=!1;function _(x){g||(g=!0,f(),!c&&(s!==null?(x||(a=2),clearTimeout(s),d(0)):x||(a=1)))}return d(0),i=setTimeout(()=>{o=!0,_(!0)},n),_}function $2(t){t(!1)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function B2(t){return t!==void 0}function Mm(t,e,n,r){if(r<e)throw Dm(`Invalid value for '${t}'. Expected ${e} or greater.`);if(r>n)throw Dm(`Invalid value for '${t}'. Expected ${n} or less.`)}function W2(t){const e=encodeURIComponent;let n="?";for(const r in t)if(t.hasOwnProperty(r)){const s=e(r)+"="+e(t[r]);n=n+s+"&"}return n=n.slice(0,-1),n}var Yl;(function(t){t[t.NO_ERROR=0]="NO_ERROR",t[t.NETWORK_ERROR=1]="NETWORK_ERROR",t[t.ABORT=2]="ABORT"})(Yl||(Yl={}));/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function V2(t,e){const n=t>=500&&t<600,s=[408,429].indexOf(t)!==-1,i=e.indexOf(t)!==-1;return n||s||i}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class H2{constructor(e,n,r,s,i,o,a,l,c,h,d,f=!0){this.url_=e,this.method_=n,this.headers_=r,this.body_=s,this.successCodes_=i,this.additionalRetryCodes_=o,this.callback_=a,this.errorCallback_=l,this.timeout_=c,this.progressCallback_=h,this.connectionFactory_=d,this.retry=f,this.pendingConnection_=null,this.backoffId_=null,this.canceled_=!1,this.appDelete_=!1,this.promise_=new Promise((m,g)=>{this.resolve_=m,this.reject_=g,this.start_()})}start_(){const e=(r,s)=>{if(s){r(!1,new Ao(!1,null,!0));return}const i=this.connectionFactory_();this.pendingConnection_=i;const o=a=>{const l=a.loaded,c=a.lengthComputable?a.total:-1;this.progressCallback_!==null&&this.progressCallback_(l,c)};this.progressCallback_!==null&&i.addUploadProgressListener(o),i.send(this.url_,this.method_,this.body_,this.headers_).then(()=>{this.progressCallback_!==null&&i.removeUploadProgressListener(o),this.pendingConnection_=null;const a=i.getErrorCode()===Yl.NO_ERROR,l=i.getStatus();if(!a||V2(l,this.additionalRetryCodes_)&&this.retry){const h=i.getErrorCode()===Yl.ABORT;r(!1,new Ao(!1,null,h));return}const c=this.successCodes_.indexOf(l)!==-1;r(!0,new Ao(c,i))})},n=(r,s)=>{const i=this.resolve_,o=this.reject_,a=s.connection;if(s.wasSuccessCode)try{const l=this.callback_(a,a.getResponse());B2(l)?i(l):i()}catch(l){o(l)}else if(a!==null){const l=j2();l.serverResponse=a.getErrorText(),this.errorCallback_?o(this.errorCallback_(a,l)):o(l)}else if(s.canceled){const l=this.appDelete_?R_():L2();o(l)}else{const l=O2();o(l)}};this.canceled_?n(!1,new Ao(!1,null,!0)):this.backoffId_=z2(e,n,this.timeout_)}getPromise(){return this.promise_}cancel(e){this.canceled_=!0,this.appDelete_=e||!1,this.backoffId_!==null&&$2(this.backoffId_),this.pendingConnection_!==null&&this.pendingConnection_.abort()}}class Ao{constructor(e,n,r){this.wasSuccessCode=e,this.connection=n,this.canceled=!!r}}function G2(t,e){e!==null&&e.length>0&&(t.Authorization="Firebase "+e)}function K2(t,e){t["X-Firebase-Storage-Version"]="webjs/"+(e??"AppManager")}function q2(t,e){e&&(t["X-Firebase-GMPID"]=e)}function Q2(t,e){e!==null&&(t["X-Firebase-AppCheck"]=e)}function Y2(t,e,n,r,s,i,o=!0){const a=W2(t.urlParams),l=t.url+a,c=Object.assign({},t.headers);return q2(c,e),G2(c,n),K2(c,i),Q2(c,r),new H2(l,t.method,c,t.body,t.successCodes,t.additionalRetryCodes,t.handler,t.errorHandler,t.timeout,t.progressCallback,s,o)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function X2(t){if(t.length===0)return null;const e=t.lastIndexOf("/");return e===-1?"":t.slice(0,e)}function J2(t){const e=t.lastIndexOf("/",t.length-2);return e===-1?t:t.slice(e+1)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xl{constructor(e,n){this._service=e,n instanceof mt?this._location=n:this._location=mt.makeFromUrl(n,e.host)}toString(){return"gs://"+this._location.bucket+"/"+this._location.path}_newRef(e,n){return new Xl(e,n)}get root(){const e=new mt(this._location.bucket,"");return this._newRef(this._service,e)}get bucket(){return this._location.bucket}get fullPath(){return this._location.path}get name(){return J2(this._location.path)}get storage(){return this._service}get parent(){const e=X2(this._location.path);if(e===null)return null;const n=new mt(this._location.bucket,e);return new Xl(this._service,n)}_throwIfRoot(e){if(this._location.path==="")throw F2(e)}}function Fm(t,e){const n=e==null?void 0:e[R2];return n==null?null:mt.makeFromBucketSpec(n,t)}function Z2(t,e,n,r={}){t.host=`${e}:${n}`,t._protocol="http";const{mockUserToken:s}=r;s&&(t._overrideAuthToken=typeof s=="string"?s:Rv(s,t.app.options.projectId))}class eR{constructor(e,n,r,s,i){this.app=e,this._authProvider=n,this._appCheckProvider=r,this._url=s,this._firebaseVersion=i,this._bucket=null,this._host=T_,this._protocol="https",this._appId=null,this._deleted=!1,this._maxOperationRetryTime=P2,this._maxUploadRetryTime=A2,this._requests=new Set,s!=null?this._bucket=mt.makeFromBucketSpec(s,this._host):this._bucket=Fm(this._host,this.app.options)}get host(){return this._host}set host(e){this._host=e,this._url!=null?this._bucket=mt.makeFromBucketSpec(this._url,e):this._bucket=Fm(e,this.app.options)}get maxUploadRetryTime(){return this._maxUploadRetryTime}set maxUploadRetryTime(e){Mm("time",0,Number.POSITIVE_INFINITY,e),this._maxUploadRetryTime=e}get maxOperationRetryTime(){return this._maxOperationRetryTime}set maxOperationRetryTime(e){Mm("time",0,Number.POSITIVE_INFINITY,e),this._maxOperationRetryTime=e}async _getAuthToken(){if(this._overrideAuthToken)return this._overrideAuthToken;const e=this._authProvider.getImmediate({optional:!0});if(e){const n=await e.getToken();if(n!==null)return n.accessToken}return null}async _getAppCheckToken(){const e=this._appCheckProvider.getImmediate({optional:!0});return e?(await e.getToken()).token:null}_delete(){return this._deleted||(this._deleted=!0,this._requests.forEach(e=>e.cancel()),this._requests.clear()),Promise.resolve()}_makeStorageReference(e){return new Xl(this,e)}_makeRequest(e,n,r,s,i=!0){if(this._deleted)return new U2(R_());{const o=Y2(e,this._appId,r,s,n,this._firebaseVersion,i);return this._requests.add(o),o.getPromise().then(()=>this._requests.delete(o),()=>this._requests.delete(o)),o}}async makeRequestWithTokens(e,n){const[r,s]=await Promise.all([this._getAuthToken(),this._getAppCheckToken()]);return this._makeRequest(e,n,r,s).getPromise()}}const Um="@firebase/storage",zm="0.13.2";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const P_="storage";function tR(t=ch(),e){t=Re(t);const r=Na(t,P_).getImmediate({identifier:e}),s=bv("storage");return s&&nR(r,...s),r}function nR(t,e,n,r={}){Z2(t,e,n,r)}function rR(t,{instanceIdentifier:e}){const n=t.getProvider("app").getImmediate(),r=t.getProvider("auth-internal"),s=t.getProvider("app-check-internal");return new eR(n,r,s,e,Cr)}function sR(){fr(new Fn(P_,rR,"PUBLIC").setMultipleInstances(!0)),Tt(Um,zm,""),Tt(Um,zm,"esm2017")}sR();const iR={apiKey:"AIzaSyCxPaI92_LNH8CXqypqP_HaaB2rBObIcVQ",authDomain:"techelite-8d22b.firebaseapp.com",databaseURL:"https://techelite-8d22b-default-rtdb.firebaseio.com",projectId:"techelite-8d22b",storageBucket:"techelite-8d22b.appspot.com",messagingSenderId:"734556807752",appId:"1:734556807752:web:58dfcac5e0b7f87e0fae7d"},tf=Lv(iR),We=S2(tf),_r=ub(tf);tR(tf);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oR=t=>t.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),A_=(...t)=>t.filter((e,n,r)=>!!e&&r.indexOf(e)===n).join(" ");/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var lR={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const aR=w.forwardRef(({color:t="currentColor",size:e=24,strokeWidth:n=2,absoluteStrokeWidth:r,className:s="",children:i,iconNode:o,...a},l)=>w.createElement("svg",{ref:l,...lR,width:e,height:e,stroke:t,strokeWidth:r?Number(n)*24/Number(e):n,className:A_("lucide",s),...a},[...o.map(([c,h])=>w.createElement(c,h)),...Array.isArray(i)?i:[i]]));/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L=(t,e)=>{const n=w.forwardRef(({className:r,...s},i)=>w.createElement(aR,{ref:i,iconNode:e,className:A_(`lucide-${oR(t)}`,r),...s}));return n.displayName=`${t}`,n};/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cR=L("ArrowLeft",[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ns=L("ArrowRight",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"m12 5 7 7-7 7",key:"xquz4c"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uR=L("Award",[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ke=L("BookOpen",[["path",{d:"M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z",key:"vv98re"}],["path",{d:"M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z",key:"1cyq3y"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dR=L("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const j_=L("CircleAlert",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"12",x2:"12",y1:"8",y2:"12",key:"1pkeuh"}],["line",{x1:"12",x2:"12.01",y1:"16",y2:"16",key:"4dfq90"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nn=L("CircleCheckBig",[["path",{d:"M22 11.08V12a10 10 0 1 1-5.93-9.14",key:"g774vq"}],["path",{d:"m9 11 3 3L22 4",key:"1pflzl"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jl=L("CirclePlus",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M8 12h8",key:"1wcyev"}],["path",{d:"M12 8v8",key:"napkw2"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $a=L("CircleX",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m15 9-6 6",key:"1uzhvr"}],["path",{d:"m9 9 6 6",key:"z0biqf"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ps=L("Clock",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hR=L("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fR=L("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ba=L("ExternalLink",[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const pR=L("EyeOff",[["path",{d:"M9.88 9.88a3 3 0 1 0 4.24 4.24",key:"1jxqfv"}],["path",{d:"M10.73 5.08A10.43 10.43 0 0 1 12 5c7 0 10 7 10 7a13.16 13.16 0 0 1-1.67 2.68",key:"9wicm4"}],["path",{d:"M6.61 6.61A13.526 13.526 0 0 0 2 12s3 7 10 7a9.74 9.74 0 0 0 5.39-1.61",key:"1jreej"}],["line",{x1:"2",x2:"22",y1:"2",y2:"22",key:"a6p6uj"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const mR=L("Eye",[["path",{d:"M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z",key:"rwhkz3"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const gR=L("Globe",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vi=L("GraduationCap",[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const O_=L("Image",[["rect",{width:"18",height:"18",x:"3",y:"3",rx:"2",ry:"2",key:"1m3agn"}],["circle",{cx:"9",cy:"9",r:"2",key:"af1f0g"}],["path",{d:"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21",key:"1xmnt7"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const vR=L("Info",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 16v-4",key:"1dtifu"}],["path",{d:"M12 8h.01",key:"e9boi3"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const L_=L("LayoutDashboard",[["rect",{width:"7",height:"9",x:"3",y:"3",rx:"1",key:"10lvy0"}],["rect",{width:"7",height:"5",x:"14",y:"3",rx:"1",key:"16une8"}],["rect",{width:"7",height:"9",x:"14",y:"12",rx:"1",key:"1hutg5"}],["rect",{width:"7",height:"5",x:"3",y:"16",rx:"1",key:"ldoo1y"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const yR=L("Link",[["path",{d:"M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71",key:"1cjeqo"}],["path",{d:"M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71",key:"19qd67"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const _R=L("LoaderCircle",[["path",{d:"M21 12a9 9 0 1 1-6.219-8.56",key:"13zald"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const xR=L("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $m=L("LogIn",[["path",{d:"M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4",key:"u53s6r"}],["polyline",{points:"10 17 15 12 10 7",key:"1ail0h"}],["line",{x1:"15",x2:"3",y1:"12",y2:"12",key:"v6grx8"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zl=L("LogOut",[["path",{d:"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4",key:"1uf3rs"}],["polyline",{points:"16 17 21 12 16 7",key:"1gabdz"}],["line",{x1:"21",x2:"9",y1:"12",y2:"12",key:"1uyos4"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const D_=L("Mail",[["rect",{width:"20",height:"16",x:"2",y:"4",rx:"2",key:"18n3k1"}],["path",{d:"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7",key:"1ocrg3"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const wR=L("Menu",[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M_=L("Package",[["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}],["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nf=L("Search",[["circle",{cx:"11",cy:"11",r:"8",key:"4ej97u"}],["path",{d:"m21 21-4.3-4.3",key:"1qie3q"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ER=L("ShieldCheck",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const F_=L("Shield",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const id=L("ShoppingBag",[["path",{d:"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z",key:"hou9p0"}],["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M16 10a4 4 0 0 1-8 0",key:"1ltviw"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CR=L("SlidersHorizontal",[["line",{x1:"21",x2:"14",y1:"4",y2:"4",key:"obuewd"}],["line",{x1:"10",x2:"3",y1:"4",y2:"4",key:"1q6298"}],["line",{x1:"21",x2:"12",y1:"12",y2:"12",key:"1iu8h1"}],["line",{x1:"8",x2:"3",y1:"12",y2:"12",key:"ntss68"}],["line",{x1:"21",x2:"16",y1:"20",y2:"20",key:"14d8ph"}],["line",{x1:"12",x2:"3",y1:"20",y2:"20",key:"m0wm8r"}],["line",{x1:"14",x2:"14",y1:"2",y2:"6",key:"14e1ph"}],["line",{x1:"8",x2:"8",y1:"10",y2:"14",key:"1i6ji0"}],["line",{x1:"16",x2:"16",y1:"18",y2:"22",key:"1lctlv"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wa=L("Star",[["polygon",{points:"12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2",key:"8f66p6"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const U_=L("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NR=L("TrendingUp",[["polyline",{points:"22 7 13.5 15.5 8.5 10.5 2 17",key:"126l90"}],["polyline",{points:"16 7 22 7 22 13",key:"kwv8wd"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const SR=L("TriangleAlert",[["path",{d:"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",key:"wmoenq"}],["path",{d:"M12 9v4",key:"juzpu7"}],["path",{d:"M12 17h.01",key:"p32p05"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Bm=L("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Va=L("Users",[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ys=L("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]);/**
 * @license lucide-react v0.383.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const z_=L("Zap",[["path",{d:"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",key:"1xq2db"}]]),kR="ffd806001@gmail.com";function bR(){const[t,e]=w.useState(!1),[n,r]=w.useState(void 0),[s,i]=w.useState(!1),o=Hn(),a=Vn();w.useEffect(()=>ba(_r,r),[]),w.useEffect(()=>{const d=()=>i(window.scrollY>24);return window.addEventListener("scroll",d,{passive:!0}),()=>window.removeEventListener("scroll",d)},[]),w.useEffect(()=>e(!1),[a.pathname]);const l=async()=>{await ly(_r),Ae.success("Logged out successfully"),o("/")},c=(n==null?void 0:n.email)===kR,h=[{to:"/",label:"Home",end:!0},{to:"/courses",label:"Courses",end:!1},...n?[{to:"/my-orders",label:"My Orders",end:!1}]:[],...c?[{to:"/admin",label:"Admin",end:!1}]:[]];return u.jsxs("header",{className:`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${s?"bg-[#0b0f19]/95 backdrop-blur-xl border-b border-gray-800/50 shadow-2xl shadow-black/30":"bg-transparent"}`,children:[u.jsx("div",{className:"max-w-7xl mx-auto px-4 sm:px-6 lg:px-8",children:u.jsxs("div",{className:"flex items-center justify-between h-16",children:[u.jsxs(X,{to:"/",className:"flex items-center gap-2.5 group select-none flex-shrink-0",children:[u.jsx("div",{className:"w-9 h-9 rounded-xl bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center shadow-lg shadow-teal-500/30 group-hover:shadow-teal-500/50 transition-all duration-200",children:u.jsx(Vi,{className:"w-5 h-5 text-gray-900"})}),u.jsxs("div",{className:"hidden sm:block",children:[u.jsx("div",{className:"font-black text-white text-[17px] leading-none tracking-tight",children:"TechElite"}),u.jsx("div",{className:"text-teal-400 text-[9px] font-extrabold tracking-[4px] leading-none mt-0.5",children:"ACADEMY"})]})]}),u.jsx("nav",{className:"hidden md:flex items-center gap-1",children:h.map(({to:d,label:f,end:m})=>u.jsx(jE,{to:d,end:m,className:({isActive:g})=>`px-3.5 py-2 rounded-lg text-sm font-medium transition-all duration-150 ${g?"text-teal-400 bg-teal-500/10":"text-gray-400 hover:text-gray-100 hover:bg-gray-800/50"}`,children:f},d))}),u.jsx("div",{className:"hidden md:flex items-center gap-2",children:n===void 0?null:n?u.jsxs(u.Fragment,{children:[u.jsx("span",{className:"text-xs text-gray-600 mr-1 max-w-[140px] truncate",children:n.email}),u.jsxs("button",{onClick:l,className:"flex items-center gap-1.5 px-3 py-2 text-sm text-gray-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all duration-150 cursor-pointer font-medium",children:[u.jsx(Zl,{className:"w-4 h-4"})," Logout"]})]}):u.jsxs(u.Fragment,{children:[u.jsx(X,{to:"/login",className:"btn-outline py-2 px-4 text-sm",children:"Sign In"}),u.jsxs(X,{to:"/courses",className:"btn-primary py-2 px-4 text-sm",children:[u.jsx(Ke,{className:"w-4 h-4"})," Explore"]})]})}),u.jsx("button",{onClick:()=>e(d=>!d),className:"md:hidden p-2 text-gray-400 hover:text-white rounded-xl hover:bg-gray-800/60 transition-colors cursor-pointer",children:t?u.jsx(ys,{className:"w-5 h-5"}):u.jsx(wR,{className:"w-5 h-5"})})]})}),t&&u.jsxs("div",{className:"md:hidden bg-[#0b0f19]/98 backdrop-blur-xl border-t border-gray-800/40 px-4 pt-2 pb-5",children:[u.jsx("div",{className:"space-y-0.5",children:h.map(({to:d,label:f})=>u.jsx(X,{to:d,className:"flex items-center px-3 py-3 text-sm font-medium text-gray-300 hover:text-teal-400 hover:bg-gray-800/50 rounded-xl transition-all",children:f},d))}),u.jsx("div",{className:"mt-3 pt-3 border-t border-gray-800/50",children:n?u.jsxs("button",{onClick:l,className:"w-full flex items-center justify-center gap-2 px-3 py-3 text-sm font-semibold text-red-400 hover:bg-red-500/10 rounded-xl transition-all cursor-pointer",children:[u.jsx(Zl,{className:"w-4 h-4"})," Logout"]}):u.jsxs(X,{to:"/login",className:"btn-primary w-full py-3 justify-center",children:[u.jsx(L_,{className:"w-4 h-4"})," Admin Login"]})})]})]})}function $_({text:t="Loading..."}){return u.jsx("div",{className:"min-h-screen bg-[#0b0f19] flex items-center justify-center",children:u.jsxs("div",{className:"text-center",children:[u.jsxs("div",{className:"relative mx-auto mb-5 w-14 h-14",children:[u.jsx("div",{className:"absolute inset-0 rounded-full border-2 border-teal-500/20"}),u.jsx("div",{className:"absolute inset-0 rounded-full border-2 border-transparent border-t-teal-500 animate-spin"})]}),u.jsx("p",{className:"text-sm text-gray-400 font-medium",children:t})]})})}function Qn({size:t=18,className:e=""}){return u.jsx(_R,{style:{width:t,height:t},className:`text-teal-400 animate-spin flex-shrink-0 ${e}`})}function B_(){return u.jsxs("div",{className:"card overflow-hidden",children:[u.jsx("div",{className:"h-44 shimmer"}),u.jsxs("div",{className:"p-5 space-y-3",children:[u.jsx("div",{className:"h-3 w-16 rounded shimmer"}),u.jsx("div",{className:"h-4 w-4/5 rounded shimmer"}),u.jsx("div",{className:"h-3 w-3/5 rounded shimmer"}),u.jsx("div",{className:"h-10 rounded-xl shimmer mt-4"})]})]})}const IR="ffd806001@gmail.com";function jo({children:t}){const[e,n]=w.useState({user:void 0});return w.useEffect(()=>ba(_r,s=>n({user:s})),[]),e.user===void 0?u.jsx($_,{text:"Verifying access..."}):!e.user||e.user.email!==IR?u.jsx(xE,{to:"/login",replace:!0}):t}function W_({course:t,id:e}){const n=t.originalPrice?Math.round((1-t.price/t.originalPrice)*100):null;return u.jsxs("div",{className:"card-hover group flex flex-col overflow-hidden cursor-pointer",children:[u.jsxs("div",{className:"relative h-44 overflow-hidden bg-gray-900/80 flex-shrink-0",children:[t.image?u.jsx("img",{src:t.image,alt:t.title,className:"w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"}):u.jsx("div",{className:"w-full h-full flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800",children:u.jsx(Ke,{className:"w-12 h-12 text-teal-500/20"})}),u.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-gray-900/60 via-transparent to-transparent"}),n&&u.jsxs("span",{className:"absolute top-3 left-3 bg-teal-500 text-gray-900 text-[10px] font-black px-2.5 py-0.5 rounded-full",children:[n,"% OFF"]}),t.isNew&&u.jsx("span",{className:"absolute top-3 right-3 bg-violet-500 text-white text-[10px] font-black px-2.5 py-0.5 rounded-full",children:"NEW"})]}),u.jsxs("div",{className:"p-5 flex flex-col flex-1 gap-0",children:[t.category&&u.jsx("span",{className:"inline-block text-[10px] font-bold text-teal-400 bg-teal-500/10 border border-teal-500/20 px-2.5 py-0.5 rounded-full uppercase tracking-wider mb-2.5 w-fit",children:t.category}),u.jsx("h3",{className:"font-bold text-gray-100 text-[15px] leading-snug mb-1.5 line-clamp-2 group-hover:text-teal-400 transition-colors",children:t.title}),t.description&&u.jsx("p",{className:"text-xs text-gray-500 line-clamp-2 mb-3 leading-relaxed flex-1",children:t.description}),u.jsxs("div",{className:"flex items-center gap-3 mb-4 text-[11px] text-gray-500 flex-wrap",children:[t.duration&&u.jsxs("span",{className:"flex items-center gap-1",children:[u.jsx(Ps,{className:"w-3 h-3 text-teal-500/50"}),t.duration]}),t.students!=null&&u.jsxs("span",{className:"flex items-center gap-1",children:[u.jsx(Va,{className:"w-3 h-3 text-teal-500/50"}),Number(t.students).toLocaleString("en-IN")]}),t.rating&&u.jsxs("span",{className:"flex items-center gap-1 text-yellow-400",children:[u.jsx(Wa,{className:"w-3 h-3 fill-yellow-400"}),t.rating]})]}),u.jsxs("div",{className:"flex items-center justify-between pt-4 border-t border-gray-700/40 mt-auto",children:[u.jsxs("div",{className:"flex items-baseline gap-2",children:[u.jsxs("span",{className:"text-xl font-black text-teal-400",children:["₹",Number(t.price).toLocaleString("en-IN")]}),t.originalPrice&&u.jsxs("span",{className:"text-xs text-gray-600 line-through",children:["₹",Number(t.originalPrice).toLocaleString("en-IN")]})]}),u.jsxs(X,{to:`/course/${e}`,className:"btn-primary py-2 px-4 text-xs gap-1.5",children:["Enroll ",u.jsx(ns,{className:"w-3.5 h-3.5"})]})]})]})]})}const TR=[{icon:Va,value:"80,000+",label:"Active Students"},{icon:Ke,value:"50+",label:"Premium Courses"},{icon:Wa,value:"4.8",label:"Average Rating"},{icon:uR,value:"95%",label:"Placement Rate"}],RR=[{icon:z_,title:"FAANG Instructors",desc:"Learn directly from engineers at Google, Amazon & Meta."},{icon:F_,title:"Lifetime Access",desc:"Pay once, access forever. Revisit anytime, anywhere."},{icon:gR,title:"Real Projects",desc:"5+ industry-grade projects per course for your portfolio."},{icon:nn,title:"24hr Doubt Support",desc:"Never get stuck. Answers guaranteed within 24 hours."}];function PR(){const[t,e]=w.useState([]),[n,r]=w.useState(!0);return w.useEffect(()=>{const s=Be(We,"courses");return tn(s,o=>{const a=o.val();if(a){const l=Object.entries(a).map(([c,h])=>({id:c,...h}));e(l.slice(0,3))}else e([]);r(!1)})},[]),u.jsxs("div",{className:"min-h-screen bg-[#0b0f19] relative overflow-hidden",children:[u.jsxs("div",{"aria-hidden":!0,className:"bokeh-layer",children:[u.jsx("div",{className:"bokeh-dot",style:{left:"5%",top:"15%",width:300,height:300,background:"radial-gradient(circle,rgba(20,184,166,.12) 0%,transparent 70%)",filter:"blur(80px)","--dur":"12s","--delay":"0s"}}),u.jsx("div",{className:"bokeh-dot",style:{right:"8%",top:"30%",width:250,height:250,background:"radial-gradient(circle,rgba(20,184,166,.1) 0%,transparent 70%)",filter:"blur(70px)","--dur":"9s","--delay":"3s"}}),u.jsx("div",{className:"bokeh-dot",style:{left:"40%",bottom:"20%",width:200,height:200,background:"radial-gradient(circle,rgba(59,130,246,.08) 0%,transparent 70%)",filter:"blur(60px)","--dur":"15s","--delay":"6s"}}),u.jsx("div",{className:"bokeh-dot",style:{right:"25%",bottom:"10%",width:180,height:180,background:"radial-gradient(circle,rgba(20,184,166,.08) 0%,transparent 70%)",filter:"blur(60px)","--dur":"11s","--delay":"2s"}}),u.jsx("div",{style:{position:"absolute",inset:0,backgroundImage:"linear-gradient(rgba(20,184,166,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(20,184,166,.03) 1px,transparent 1px)",backgroundSize:"60px 60px"}})]}),u.jsx("section",{className:"relative z-10 pt-32 pb-20 px-4",children:u.jsx("div",{className:"max-w-7xl mx-auto",children:u.jsxs("div",{className:"max-w-3xl mx-auto text-center",children:[u.jsxs("div",{className:"inline-flex items-center gap-2 border border-teal-500/25 bg-teal-500/8 rounded-full px-4 py-1.5 mb-7",children:[u.jsx("div",{className:"w-1.5 h-1.5 rounded-full bg-teal-400 animate-pulse"}),u.jsx("span",{className:"text-teal-300 text-xs font-semibold tracking-wide",children:"India's #1 Premium Tech Academy"})]}),u.jsxs("h1",{className:"text-4xl sm:text-5xl md:text-6xl font-black text-white leading-[1.08] tracking-tight mb-6",children:["Master Tech Skills"," ",u.jsx("span",{className:"relative",children:u.jsx("span",{className:"bg-gradient-to-r from-teal-400 via-teal-300 to-teal-500 bg-clip-text text-transparent",children:"That Pay Well"})})]}),u.jsx("p",{className:"text-gray-400 text-lg leading-relaxed max-w-2xl mx-auto mb-9",children:"Learn from FAANG engineers, build production-grade projects, and land your dream job. Join 80,000 students already transforming their careers."}),u.jsxs("div",{className:"flex items-center justify-center gap-3 flex-wrap",children:[u.jsxs(X,{to:"/courses",className:"btn-primary px-7 py-3.5 text-base",children:["Explore Courses ",u.jsx(ns,{className:"w-4 h-4"})]}),u.jsx(X,{to:"/my-orders",className:"btn-outline px-7 py-3.5 text-base",children:"My Orders"})]})]})})}),u.jsx("section",{className:"relative z-10 py-14 px-4 border-y border-gray-800/40",children:u.jsx("div",{className:"max-w-7xl mx-auto",children:u.jsx("div",{className:"grid grid-cols-2 md:grid-cols-4 gap-5",children:TR.map(({icon:s,value:i,label:o})=>u.jsxs("div",{className:"glass rounded-2xl p-5 text-center hover:border-teal-500/25 transition-all duration-300 hover:-translate-y-0.5",children:[u.jsx("div",{className:"inline-flex items-center justify-center w-10 h-10 bg-teal-500/10 rounded-xl border border-teal-500/20 mb-3",children:u.jsx(s,{className:"w-5 h-5 text-teal-400"})}),u.jsx("div",{className:"text-2xl font-black text-white mb-0.5",children:i}),u.jsx("div",{className:"text-xs text-gray-500 font-medium",children:o})]},o))})})}),u.jsx("section",{className:"relative z-10 py-16 px-4",children:u.jsxs("div",{className:"max-w-7xl mx-auto",children:[u.jsxs("div",{className:"flex items-end justify-between mb-9 flex-wrap gap-4",children:[u.jsxs("div",{children:[u.jsx("p",{className:"section-tag mb-2",children:"Top Picks"}),u.jsx("h2",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight",children:"Bestselling Courses"}),u.jsx("p",{className:"text-gray-500 text-sm mt-2",children:"Curated for maximum career impact"})]}),u.jsxs(X,{to:"/courses",className:"btn-outline gap-1.5 py-2.5 px-5 text-sm",children:["View All Courses ",u.jsx(ns,{className:"w-4 h-4"})]})]}),n?u.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",children:[1,2,3].map(s=>u.jsx(B_,{},s))}):t.length===0?u.jsxs("div",{className:"glass rounded-2xl py-16 text-center",children:[u.jsx(Ke,{className:"w-12 h-12 text-gray-700 mx-auto mb-4"}),u.jsx("p",{className:"text-gray-500 text-sm",children:"No courses published yet. Check back soon."})]}):u.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",children:t.map(s=>u.jsx(W_,{id:s.id,course:s},s.id))})]})}),u.jsx("section",{className:"relative z-10 py-16 px-4 border-t border-gray-800/40",children:u.jsxs("div",{className:"max-w-7xl mx-auto",children:[u.jsxs("div",{className:"text-center mb-11",children:[u.jsx("p",{className:"section-tag mb-2",children:"Why TechElite"}),u.jsx("h2",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight",children:"Built for Real Careers"})]}),u.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5",children:RR.map(({icon:s,title:i,desc:o})=>u.jsxs("div",{className:"glass rounded-2xl p-6 hover:border-teal-500/25 hover:-translate-y-0.5 transition-all duration-300",children:[u.jsx("div",{className:"inline-flex items-center justify-center w-11 h-11 bg-teal-500/10 rounded-xl border border-teal-500/20 mb-4",children:u.jsx(s,{className:"w-5 h-5 text-teal-400"})}),u.jsx("h3",{className:"font-bold text-gray-100 text-[15px] mb-2",children:i}),u.jsx("p",{className:"text-gray-500 text-sm leading-relaxed",children:o})]},i))})]})}),u.jsx("section",{className:"relative z-10 py-16 px-4",children:u.jsx("div",{className:"max-w-4xl mx-auto",children:u.jsxs("div",{className:"relative overflow-hidden rounded-3xl p-10 text-center",style:{background:"linear-gradient(135deg,rgba(20,184,166,.12) 0%,rgba(15,118,110,.08) 50%,rgba(20,184,166,.06) 100%)",border:"1px solid rgba(20,184,166,.2)"},children:[u.jsx("div",{"aria-hidden":!0,style:{position:"absolute",top:"-40%",left:"-10%",width:"60%",height:"200%",background:"radial-gradient(circle,rgba(20,184,166,.08) 0%,transparent 60%)",transform:"rotate(-15deg)",pointerEvents:"none"}}),u.jsx(Vi,{className:"w-12 h-12 text-teal-400 mx-auto mb-5"}),u.jsx("h2",{className:"text-3xl sm:text-4xl font-black text-white mb-3 tracking-tight",children:"Start Your Tech Journey Today"}),u.jsx("p",{className:"text-gray-400 mb-7 max-w-xl mx-auto",children:"Limited time — up to 85% off on all premium courses. Over 80,000 students already enrolled."}),u.jsxs(X,{to:"/courses",className:"btn-primary px-8 py-3.5 text-base",children:["Claim Discount Now ",u.jsx(z_,{className:"w-4 h-4"})]})]})})}),u.jsx("footer",{className:"relative z-10 border-t border-gray-800/40 py-8 px-4",children:u.jsxs("div",{className:"max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-gray-600",children:[u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsx("div",{className:"w-6 h-6 rounded-lg bg-gradient-to-br from-teal-400 to-teal-600 flex items-center justify-center",children:u.jsx(Vi,{className:"w-3.5 h-3.5 text-gray-900"})}),u.jsx("span",{className:"font-semibold text-gray-500",children:"TechElite Academy"})]}),u.jsx("span",{children:"2024 TechElite Academy. All rights reserved."}),u.jsx("span",{children:"Payments secured • UPI"})]})})]})}const AR=["All","Web Development","AI & ML","DevOps","DSA","Design","Cybersecurity","Mobile"];function jR(){const[t,e]=w.useState([]),[n,r]=w.useState(!0),[s,i]=w.useState(""),[o,a]=w.useState("All");w.useEffect(()=>{const d=Be(We,"courses");return tn(d,m=>{const g=m.val();e(g?Object.entries(g).map(([_,x])=>({id:_,...x})):[]),r(!1)})},[]);const l=t.filter(d=>{var g,_,x;const f=!s||((g=d.title)==null?void 0:g.toLowerCase().includes(s.toLowerCase()))||((_=d.description)==null?void 0:_.toLowerCase().includes(s.toLowerCase()))||((x=d.instructor)==null?void 0:x.toLowerCase().includes(s.toLowerCase())),m=o==="All"||d.category===o;return f&&m}),c=()=>{i(""),a("All")},h=s||o!=="All";return u.jsxs("div",{className:"min-h-screen bg-[#0b0f19] relative",children:[u.jsxs("div",{"aria-hidden":!0,className:"bokeh-layer",children:[u.jsx("div",{className:"bokeh-dot",style:{left:"5%",top:"10%",width:220,height:220,background:"radial-gradient(circle,rgba(20,184,166,.1) 0%,transparent 70%)",filter:"blur(70px)","--dur":"12s","--delay":"0s"}}),u.jsx("div",{className:"bokeh-dot",style:{right:"5%",bottom:"20%",width:200,height:200,background:"radial-gradient(circle,rgba(20,184,166,.08) 0%,transparent 70%)",filter:"blur(65px)","--dur":"10s","--delay":"4s"}}),u.jsx("div",{style:{position:"absolute",inset:0,backgroundImage:"linear-gradient(rgba(20,184,166,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(20,184,166,.025) 1px,transparent 1px)",backgroundSize:"56px 56px"}})]}),u.jsx("div",{className:"relative z-10 pt-28 pb-16 px-4",children:u.jsxs("div",{className:"max-w-7xl mx-auto",children:[u.jsxs("div",{className:"mb-9",children:[u.jsx("p",{className:"section-tag mb-2",children:"All Courses"}),u.jsx("h1",{className:"text-3xl sm:text-4xl font-black text-white tracking-tight mb-2",children:"Premium Courses"}),u.jsx("p",{className:"text-gray-500 text-sm",children:n?"Loading...":`${t.length} courses available`})]}),u.jsxs("div",{className:"flex flex-col gap-4 mb-8",children:[u.jsxs("div",{className:"relative max-w-lg",children:[u.jsx(nf,{className:"absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"}),u.jsx("input",{value:s,onChange:d=>i(d.target.value),className:"field pl-11 pr-10",placeholder:"Search courses, topics, instructors..."}),s&&u.jsx("button",{onClick:()=>i(""),className:"absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 cursor-pointer",children:u.jsx(ys,{className:"w-4 h-4"})})]}),u.jsxs("div",{className:"flex items-center gap-2 flex-wrap",children:[u.jsx(CR,{className:"w-4 h-4 text-gray-500 flex-shrink-0"}),AR.map(d=>u.jsx("button",{onClick:()=>a(d),className:`px-3.5 py-1.5 rounded-full text-xs font-semibold border transition-all duration-150 cursor-pointer ${o===d?"bg-teal-500/15 border-teal-500/40 text-teal-300":"border-gray-700/50 text-gray-500 hover:text-gray-200 hover:border-gray-500/50"}`,children:d},d)),h&&u.jsxs("button",{onClick:c,className:"px-3 py-1.5 rounded-full text-xs font-medium text-gray-600 hover:text-gray-300 transition-colors flex items-center gap-1 cursor-pointer",children:[u.jsx(ys,{className:"w-3.5 h-3.5"})," Clear"]})]})]}),n?u.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",children:[1,2,3,4,5,6].map(d=>u.jsx(B_,{},d))}):l.length===0?u.jsxs("div",{className:"glass rounded-2xl py-20 text-center",children:[u.jsx(Ke,{className:"w-12 h-12 text-gray-700 mx-auto mb-4"}),u.jsx("p",{className:"text-gray-400 font-medium mb-1",children:t.length===0?"No courses available yet":"No courses match your search"}),h&&u.jsx("button",{onClick:c,className:"mt-4 btn-outline py-2 px-5 text-sm",children:"Clear filters"})]}):u.jsxs(u.Fragment,{children:[u.jsxs("p",{className:"text-xs text-gray-600 mb-5",children:[l.length," result",l.length!==1?"s":""]}),u.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5",children:l.map(d=>u.jsx(W_,{id:d.id,course:d},d.id))})]})]})})]})}var OR=Object.defineProperty,ea=Object.getOwnPropertySymbols,V_=Object.prototype.hasOwnProperty,H_=Object.prototype.propertyIsEnumerable,Wm=(t,e,n)=>e in t?OR(t,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):t[e]=n,LR=(t,e)=>{for(var n in e||(e={}))V_.call(e,n)&&Wm(t,n,e[n]);if(ea)for(var n of ea(e))H_.call(e,n)&&Wm(t,n,e[n]);return t},DR=(t,e)=>{var n={};for(var r in t)V_.call(t,r)&&e.indexOf(r)<0&&(n[r]=t[r]);if(t!=null&&ea)for(var r of ea(t))e.indexOf(r)<0&&H_.call(t,r)&&(n[r]=t[r]);return n};/**
 * @license QR Code generator library (TypeScript)
 * Copyright (c) Project Nayuki.
 * SPDX-License-Identifier: MIT
 */var xr;(t=>{const e=class{constructor(l,c,h,d){if(this.version=l,this.errorCorrectionLevel=c,this.modules=[],this.isFunction=[],l<e.MIN_VERSION||l>e.MAX_VERSION)throw new RangeError("Version value out of range");if(d<-1||d>7)throw new RangeError("Mask value out of range");this.size=l*4+17;let f=[];for(let g=0;g<this.size;g++)f.push(!1);for(let g=0;g<this.size;g++)this.modules.push(f.slice()),this.isFunction.push(f.slice());this.drawFunctionPatterns();const m=this.addEccAndInterleave(h);if(this.drawCodewords(m),d==-1){let g=1e9;for(let _=0;_<8;_++){this.applyMask(_),this.drawFormatBits(_);const x=this.getPenaltyScore();x<g&&(d=_,g=x),this.applyMask(_)}}i(0<=d&&d<=7),this.mask=d,this.applyMask(d),this.drawFormatBits(d),this.isFunction=[]}static encodeText(l,c){const h=t.QrSegment.makeSegments(l);return e.encodeSegments(h,c)}static encodeBinary(l,c){const h=t.QrSegment.makeBytes(l);return e.encodeSegments([h],c)}static encodeSegments(l,c,h=1,d=40,f=-1,m=!0){if(!(e.MIN_VERSION<=h&&h<=d&&d<=e.MAX_VERSION)||f<-1||f>7)throw new RangeError("Invalid value");let g,_;for(g=h;;g++){const p=e.getNumDataCodewords(g,c)*8,E=a.getTotalBits(l,g);if(E<=p){_=E;break}if(g>=d)throw new RangeError("Data too long")}for(const p of[e.Ecc.MEDIUM,e.Ecc.QUARTILE,e.Ecc.HIGH])m&&_<=e.getNumDataCodewords(g,p)*8&&(c=p);let x=[];for(const p of l){r(p.mode.modeBits,4,x),r(p.numChars,p.mode.numCharCountBits(g),x);for(const E of p.getData())x.push(E)}i(x.length==_);const y=e.getNumDataCodewords(g,c)*8;i(x.length<=y),r(0,Math.min(4,y-x.length),x),r(0,(8-x.length%8)%8,x),i(x.length%8==0);for(let p=236;x.length<y;p^=253)r(p,8,x);let v=[];for(;v.length*8<x.length;)v.push(0);return x.forEach((p,E)=>v[E>>>3]|=p<<7-(E&7)),new e(g,c,v,f)}getModule(l,c){return 0<=l&&l<this.size&&0<=c&&c<this.size&&this.modules[c][l]}getModules(){return this.modules}drawFunctionPatterns(){for(let h=0;h<this.size;h++)this.setFunctionModule(6,h,h%2==0),this.setFunctionModule(h,6,h%2==0);this.drawFinderPattern(3,3),this.drawFinderPattern(this.size-4,3),this.drawFinderPattern(3,this.size-4);const l=this.getAlignmentPatternPositions(),c=l.length;for(let h=0;h<c;h++)for(let d=0;d<c;d++)h==0&&d==0||h==0&&d==c-1||h==c-1&&d==0||this.drawAlignmentPattern(l[h],l[d]);this.drawFormatBits(0),this.drawVersion()}drawFormatBits(l){const c=this.errorCorrectionLevel.formatBits<<3|l;let h=c;for(let f=0;f<10;f++)h=h<<1^(h>>>9)*1335;const d=(c<<10|h)^21522;i(d>>>15==0);for(let f=0;f<=5;f++)this.setFunctionModule(8,f,s(d,f));this.setFunctionModule(8,7,s(d,6)),this.setFunctionModule(8,8,s(d,7)),this.setFunctionModule(7,8,s(d,8));for(let f=9;f<15;f++)this.setFunctionModule(14-f,8,s(d,f));for(let f=0;f<8;f++)this.setFunctionModule(this.size-1-f,8,s(d,f));for(let f=8;f<15;f++)this.setFunctionModule(8,this.size-15+f,s(d,f));this.setFunctionModule(8,this.size-8,!0)}drawVersion(){if(this.version<7)return;let l=this.version;for(let h=0;h<12;h++)l=l<<1^(l>>>11)*7973;const c=this.version<<12|l;i(c>>>18==0);for(let h=0;h<18;h++){const d=s(c,h),f=this.size-11+h%3,m=Math.floor(h/3);this.setFunctionModule(f,m,d),this.setFunctionModule(m,f,d)}}drawFinderPattern(l,c){for(let h=-4;h<=4;h++)for(let d=-4;d<=4;d++){const f=Math.max(Math.abs(d),Math.abs(h)),m=l+d,g=c+h;0<=m&&m<this.size&&0<=g&&g<this.size&&this.setFunctionModule(m,g,f!=2&&f!=4)}}drawAlignmentPattern(l,c){for(let h=-2;h<=2;h++)for(let d=-2;d<=2;d++)this.setFunctionModule(l+d,c+h,Math.max(Math.abs(d),Math.abs(h))!=1)}setFunctionModule(l,c,h){this.modules[c][l]=h,this.isFunction[c][l]=!0}addEccAndInterleave(l){const c=this.version,h=this.errorCorrectionLevel;if(l.length!=e.getNumDataCodewords(c,h))throw new RangeError("Invalid argument");const d=e.NUM_ERROR_CORRECTION_BLOCKS[h.ordinal][c],f=e.ECC_CODEWORDS_PER_BLOCK[h.ordinal][c],m=Math.floor(e.getNumRawDataModules(c)/8),g=d-m%d,_=Math.floor(m/d);let x=[];const y=e.reedSolomonComputeDivisor(f);for(let p=0,E=0;p<d;p++){let C=l.slice(E,E+_-f+(p<g?0:1));E+=C.length;const k=e.reedSolomonComputeRemainder(C,y);p<g&&C.push(0),x.push(C.concat(k))}let v=[];for(let p=0;p<x[0].length;p++)x.forEach((E,C)=>{(p!=_-f||C>=g)&&v.push(E[p])});return i(v.length==m),v}drawCodewords(l){if(l.length!=Math.floor(e.getNumRawDataModules(this.version)/8))throw new RangeError("Invalid argument");let c=0;for(let h=this.size-1;h>=1;h-=2){h==6&&(h=5);for(let d=0;d<this.size;d++)for(let f=0;f<2;f++){const m=h-f,_=(h+1&2)==0?this.size-1-d:d;!this.isFunction[_][m]&&c<l.length*8&&(this.modules[_][m]=s(l[c>>>3],7-(c&7)),c++)}}i(c==l.length*8)}applyMask(l){if(l<0||l>7)throw new RangeError("Mask value out of range");for(let c=0;c<this.size;c++)for(let h=0;h<this.size;h++){let d;switch(l){case 0:d=(h+c)%2==0;break;case 1:d=c%2==0;break;case 2:d=h%3==0;break;case 3:d=(h+c)%3==0;break;case 4:d=(Math.floor(h/3)+Math.floor(c/2))%2==0;break;case 5:d=h*c%2+h*c%3==0;break;case 6:d=(h*c%2+h*c%3)%2==0;break;case 7:d=((h+c)%2+h*c%3)%2==0;break;default:throw new Error("Unreachable")}!this.isFunction[c][h]&&d&&(this.modules[c][h]=!this.modules[c][h])}}getPenaltyScore(){let l=0;for(let f=0;f<this.size;f++){let m=!1,g=0,_=[0,0,0,0,0,0,0];for(let x=0;x<this.size;x++)this.modules[f][x]==m?(g++,g==5?l+=e.PENALTY_N1:g>5&&l++):(this.finderPenaltyAddHistory(g,_),m||(l+=this.finderPenaltyCountPatterns(_)*e.PENALTY_N3),m=this.modules[f][x],g=1);l+=this.finderPenaltyTerminateAndCount(m,g,_)*e.PENALTY_N3}for(let f=0;f<this.size;f++){let m=!1,g=0,_=[0,0,0,0,0,0,0];for(let x=0;x<this.size;x++)this.modules[x][f]==m?(g++,g==5?l+=e.PENALTY_N1:g>5&&l++):(this.finderPenaltyAddHistory(g,_),m||(l+=this.finderPenaltyCountPatterns(_)*e.PENALTY_N3),m=this.modules[x][f],g=1);l+=this.finderPenaltyTerminateAndCount(m,g,_)*e.PENALTY_N3}for(let f=0;f<this.size-1;f++)for(let m=0;m<this.size-1;m++){const g=this.modules[f][m];g==this.modules[f][m+1]&&g==this.modules[f+1][m]&&g==this.modules[f+1][m+1]&&(l+=e.PENALTY_N2)}let c=0;for(const f of this.modules)c=f.reduce((m,g)=>m+(g?1:0),c);const h=this.size*this.size,d=Math.ceil(Math.abs(c*20-h*10)/h)-1;return i(0<=d&&d<=9),l+=d*e.PENALTY_N4,i(0<=l&&l<=2568888),l}getAlignmentPatternPositions(){if(this.version==1)return[];{const l=Math.floor(this.version/7)+2,c=this.version==32?26:Math.ceil((this.version*4+4)/(l*2-2))*2;let h=[6];for(let d=this.size-7;h.length<l;d-=c)h.splice(1,0,d);return h}}static getNumRawDataModules(l){if(l<e.MIN_VERSION||l>e.MAX_VERSION)throw new RangeError("Version number out of range");let c=(16*l+128)*l+64;if(l>=2){const h=Math.floor(l/7)+2;c-=(25*h-10)*h-55,l>=7&&(c-=36)}return i(208<=c&&c<=29648),c}static getNumDataCodewords(l,c){return Math.floor(e.getNumRawDataModules(l)/8)-e.ECC_CODEWORDS_PER_BLOCK[c.ordinal][l]*e.NUM_ERROR_CORRECTION_BLOCKS[c.ordinal][l]}static reedSolomonComputeDivisor(l){if(l<1||l>255)throw new RangeError("Degree out of range");let c=[];for(let d=0;d<l-1;d++)c.push(0);c.push(1);let h=1;for(let d=0;d<l;d++){for(let f=0;f<c.length;f++)c[f]=e.reedSolomonMultiply(c[f],h),f+1<c.length&&(c[f]^=c[f+1]);h=e.reedSolomonMultiply(h,2)}return c}static reedSolomonComputeRemainder(l,c){let h=c.map(d=>0);for(const d of l){const f=d^h.shift();h.push(0),c.forEach((m,g)=>h[g]^=e.reedSolomonMultiply(m,f))}return h}static reedSolomonMultiply(l,c){if(l>>>8||c>>>8)throw new RangeError("Byte out of range");let h=0;for(let d=7;d>=0;d--)h=h<<1^(h>>>7)*285,h^=(c>>>d&1)*l;return i(h>>>8==0),h}finderPenaltyCountPatterns(l){const c=l[1];i(c<=this.size*3);const h=c>0&&l[2]==c&&l[3]==c*3&&l[4]==c&&l[5]==c;return(h&&l[0]>=c*4&&l[6]>=c?1:0)+(h&&l[6]>=c*4&&l[0]>=c?1:0)}finderPenaltyTerminateAndCount(l,c,h){return l&&(this.finderPenaltyAddHistory(c,h),c=0),c+=this.size,this.finderPenaltyAddHistory(c,h),this.finderPenaltyCountPatterns(h)}finderPenaltyAddHistory(l,c){c[0]==0&&(l+=this.size),c.pop(),c.unshift(l)}};let n=e;n.MIN_VERSION=1,n.MAX_VERSION=40,n.PENALTY_N1=3,n.PENALTY_N2=3,n.PENALTY_N3=40,n.PENALTY_N4=10,n.ECC_CODEWORDS_PER_BLOCK=[[-1,7,10,15,20,26,18,20,24,30,18,20,24,26,30,22,24,28,30,28,28,28,28,30,30,26,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,10,16,26,18,24,16,18,22,22,26,30,22,22,24,24,28,28,26,26,26,26,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28,28],[-1,13,22,18,26,18,24,18,22,20,24,28,26,24,20,30,24,28,28,26,30,28,30,30,30,30,28,30,30,30,30,30,30,30,30,30,30,30,30,30,30],[-1,17,28,22,16,22,28,26,26,24,28,24,28,22,24,24,30,28,28,26,28,30,24,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30,30]],n.NUM_ERROR_CORRECTION_BLOCKS=[[-1,1,1,1,1,1,2,2,2,2,4,4,4,4,4,6,6,6,6,7,8,8,9,9,10,12,12,12,13,14,15,16,17,18,19,19,20,21,22,24,25],[-1,1,1,1,2,2,4,4,4,5,5,5,8,9,9,10,10,11,13,14,16,17,17,18,20,21,23,25,26,28,29,31,33,35,37,38,40,43,45,47,49],[-1,1,1,2,2,4,4,6,6,8,8,8,10,12,16,12,17,16,18,21,20,23,23,25,27,29,34,34,35,38,40,43,45,48,51,53,56,59,62,65,68],[-1,1,1,2,4,4,4,5,6,8,8,11,11,16,16,18,16,19,21,25,25,25,34,30,32,35,37,40,42,45,48,51,54,57,60,63,66,70,74,77,81]],t.QrCode=n;function r(l,c,h){if(c<0||c>31||l>>>c)throw new RangeError("Value out of range");for(let d=c-1;d>=0;d--)h.push(l>>>d&1)}function s(l,c){return(l>>>c&1)!=0}function i(l){if(!l)throw new Error("Assertion error")}const o=class{constructor(l,c,h){if(this.mode=l,this.numChars=c,this.bitData=h,c<0)throw new RangeError("Invalid argument");this.bitData=h.slice()}static makeBytes(l){let c=[];for(const h of l)r(h,8,c);return new o(o.Mode.BYTE,l.length,c)}static makeNumeric(l){if(!o.isNumeric(l))throw new RangeError("String contains non-numeric characters");let c=[];for(let h=0;h<l.length;){const d=Math.min(l.length-h,3);r(parseInt(l.substr(h,d),10),d*3+1,c),h+=d}return new o(o.Mode.NUMERIC,l.length,c)}static makeAlphanumeric(l){if(!o.isAlphanumeric(l))throw new RangeError("String contains unencodable characters in alphanumeric mode");let c=[],h;for(h=0;h+2<=l.length;h+=2){let d=o.ALPHANUMERIC_CHARSET.indexOf(l.charAt(h))*45;d+=o.ALPHANUMERIC_CHARSET.indexOf(l.charAt(h+1)),r(d,11,c)}return h<l.length&&r(o.ALPHANUMERIC_CHARSET.indexOf(l.charAt(h)),6,c),new o(o.Mode.ALPHANUMERIC,l.length,c)}static makeSegments(l){return l==""?[]:o.isNumeric(l)?[o.makeNumeric(l)]:o.isAlphanumeric(l)?[o.makeAlphanumeric(l)]:[o.makeBytes(o.toUtf8ByteArray(l))]}static makeEci(l){let c=[];if(l<0)throw new RangeError("ECI assignment value out of range");if(l<128)r(l,8,c);else if(l<16384)r(2,2,c),r(l,14,c);else if(l<1e6)r(6,3,c),r(l,21,c);else throw new RangeError("ECI assignment value out of range");return new o(o.Mode.ECI,0,c)}static isNumeric(l){return o.NUMERIC_REGEX.test(l)}static isAlphanumeric(l){return o.ALPHANUMERIC_REGEX.test(l)}getData(){return this.bitData.slice()}static getTotalBits(l,c){let h=0;for(const d of l){const f=d.mode.numCharCountBits(c);if(d.numChars>=1<<f)return 1/0;h+=4+f+d.bitData.length}return h}static toUtf8ByteArray(l){l=encodeURI(l);let c=[];for(let h=0;h<l.length;h++)l.charAt(h)!="%"?c.push(l.charCodeAt(h)):(c.push(parseInt(l.substr(h+1,2),16)),h+=2);return c}};let a=o;a.NUMERIC_REGEX=/^[0-9]*$/,a.ALPHANUMERIC_REGEX=/^[A-Z0-9 $%*+.\/:-]*$/,a.ALPHANUMERIC_CHARSET="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ $%*+-./:",t.QrSegment=a})(xr||(xr={}));(t=>{(e=>{const n=class{constructor(s,i){this.ordinal=s,this.formatBits=i}};let r=n;r.LOW=new n(0,1),r.MEDIUM=new n(1,0),r.QUARTILE=new n(2,3),r.HIGH=new n(3,2),e.Ecc=r})(t.QrCode||(t.QrCode={}))})(xr||(xr={}));(t=>{(e=>{const n=class{constructor(s,i){this.modeBits=s,this.numBitsCharCount=i}numCharCountBits(s){return this.numBitsCharCount[Math.floor((s+7)/17)]}};let r=n;r.NUMERIC=new n(1,[10,12,14]),r.ALPHANUMERIC=new n(2,[9,11,13]),r.BYTE=new n(4,[8,16,16]),r.KANJI=new n(8,[8,10,12]),r.ECI=new n(7,[0,0,0]),e.Mode=r})(t.QrSegment||(t.QrSegment={}))})(xr||(xr={}));var Js=xr;/**
 * @license qrcode.react
 * Copyright (c) Paul O'Shannessy
 * SPDX-License-Identifier: ISC
 */var MR={L:Js.QrCode.Ecc.LOW,M:Js.QrCode.Ecc.MEDIUM,Q:Js.QrCode.Ecc.QUARTILE,H:Js.QrCode.Ecc.HIGH},FR=128,UR="L",zR="#FFFFFF",$R="#000000",BR=!1,G_=4,WR=.1;function VR(t,e=0){const n=[];return t.forEach(function(r,s){let i=null;r.forEach(function(o,a){if(!o&&i!==null){n.push(`M${i+e} ${s+e}h${a-i}v1H${i+e}z`),i=null;return}if(a===r.length-1){if(!o)return;i===null?n.push(`M${a+e},${s+e} h1v1H${a+e}z`):n.push(`M${i+e},${s+e} h${a+1-i}v1H${i+e}z`);return}o&&i===null&&(i=a)})}),n.join("")}function HR(t,e){return t.slice().map((n,r)=>r<e.y||r>=e.y+e.h?n:n.map((s,i)=>i<e.x||i>=e.x+e.w?s:!1))}function GR(t,e,n,r){if(r==null)return null;const s=n?G_:0,i=t.length+s*2,o=Math.floor(e*WR),a=i/e,l=(r.width||o)*a,c=(r.height||o)*a,h=r.x==null?t.length/2-l/2:r.x*a,d=r.y==null?t.length/2-c/2:r.y*a;let f=null;if(r.excavate){let m=Math.floor(h),g=Math.floor(d),_=Math.ceil(l+h-m),x=Math.ceil(c+d-g);f={x:m,y:g,w:_,h:x}}return{x:h,y:d,h:c,w:l,excavation:f}}(function(){try{new Path2D().addPath(new Path2D)}catch{return!1}return!0})();function KR(t){const e=t,{value:n,size:r=FR,level:s=UR,bgColor:i=zR,fgColor:o=$R,includeMargin:a=BR,imageSettings:l}=e,c=DR(e,["value","size","level","bgColor","fgColor","includeMargin","imageSettings"]);let h=Js.QrCode.encodeText(n,MR[s]).getModules();const d=a?G_:0,f=h.length+d*2,m=GR(h,r,a,l);let g=null;l!=null&&m!=null&&(m.excavation!=null&&(h=HR(h,m.excavation)),g=Tr.createElement("image",{xlinkHref:l.src,height:m.h,width:m.w,x:m.x+d,y:m.y+d,preserveAspectRatio:"none"}));const _=VR(h,d);return Tr.createElement("svg",LR({height:r,width:r,viewBox:`0 0 ${f} ${f}`},c),Tr.createElement("path",{fill:i,d:`M0,0 h${f}v${f}H0z`,shapeRendering:"crispEdges"}),Tr.createElement("path",{fill:o,d:_,shapeRendering:"crispEdges"}),g)}const Oo="9031399291@fam";function Dc({label:t,children:e}){return u.jsxs("div",{children:[u.jsx("label",{className:"label",children:t}),e]})}function qR(){const{id:t}=iE(),e=Hn(),[n,r]=w.useState(null),[s,i]=w.useState(!0),[o,a]=w.useState(void 0),[l,c]=w.useState(!1),[h,d]=w.useState(1),[f,m]=w.useState(!1),[g,_]=w.useState({name:"",email:"",screenshotUrl:""}),[x,y]=w.useState({});w.useEffect(()=>{const N=Be(We,`courses/${t}`);return tn(N,D=>{r(D.val()?{id:t,...D.val()}:null),i(!1)})},[t]),w.useEffect(()=>ba(_r,b=>{a(b),b&&_(D=>({...D,email:b.email||""}))}),[]);const v=()=>{navigator.clipboard.writeText(Oo).then(()=>Ae.success("UPI ID copied!"))},p=N=>b=>{_(D=>({...D,[N]:b.target.value})),y(D=>({...D,[N]:""}))},E=()=>{const N={};return g.name.trim()||(N.name="Name is required"),g.email.trim()||(N.email="Email is required"),/\S+@\S+\.\S+/.test(g.email)||(N.email="Enter a valid email"),g.screenshotUrl.trim()||(N.screenshotUrl="Screenshot URL is required"),g.screenshotUrl.trim()&&!/^https?:\/\/.+/.test(g.screenshotUrl)&&(N.screenshotUrl="Must be a valid URL (https://...)"),y(N),Object.keys(N).length===0},C=async N=>{if(N.preventDefault(),!!E()){m(!0);try{await b_(Be(We,"orders"),{userName:g.name.trim(),userEmail:g.email.trim().toLowerCase(),courseId:t,courseTitle:n.title,paymentScreenshot:g.screenshotUrl.trim(),status:"pending",createdAt:T2()}),Ae.success("Order submitted! Admin will verify and approve within 24 hours."),c(!1),d(1),_({name:"",email:(o==null?void 0:o.email)||"",screenshotUrl:""})}catch(b){Ae.error("Submission failed. Please try again."),console.error(b)}finally{m(!1)}}};if(s)return u.jsx($_,{text:"Loading course..."});if(!n)return u.jsx("div",{className:"min-h-screen bg-[#0b0f19] flex items-center justify-center px-4",children:u.jsxs("div",{className:"text-center",children:[u.jsx(Ke,{className:"w-14 h-14 text-gray-700 mx-auto mb-4"}),u.jsx("h2",{className:"text-xl font-bold text-gray-300 mb-2",children:"Course Not Found"}),u.jsx("p",{className:"text-gray-600 mb-6 text-sm",children:"This course may have been removed."}),u.jsx("button",{onClick:()=>e("/courses"),className:"btn-outline py-2.5 px-5 text-sm",children:"Back to Courses"})]})});const k=n.originalPrice?Math.round((1-n.price/n.originalPrice)*100):null;return u.jsxs("div",{className:"min-h-screen bg-[#0b0f19] relative",children:[u.jsxs("div",{"aria-hidden":!0,className:"bokeh-layer",children:[u.jsx("div",{className:"bokeh-dot",style:{left:"5%",top:"12%",width:220,height:220,background:"radial-gradient(circle,rgba(20,184,166,.1) 0%,transparent 70%)",filter:"blur(70px)","--dur":"12s","--delay":"0s"}}),u.jsx("div",{className:"bokeh-dot",style:{right:"5%",top:"40%",width:200,height:200,background:"radial-gradient(circle,rgba(20,184,166,.08) 0%,transparent 70%)",filter:"blur(65px)","--dur":"10s","--delay":"3s"}})]}),u.jsx("div",{className:"relative z-10 pt-24 pb-16 px-4",children:u.jsxs("div",{className:"max-w-7xl mx-auto",children:[u.jsxs("button",{onClick:()=>e("/courses"),className:"btn-ghost mb-6 -ml-1 text-gray-500 hover:text-gray-200 text-sm gap-1.5",children:[u.jsx(cR,{className:"w-4 h-4"})," Back to Courses"]}),u.jsxs("div",{className:"grid grid-cols-1 lg:grid-cols-3 gap-8",children:[u.jsxs("div",{className:"lg:col-span-2 space-y-6",children:[u.jsxs("div",{className:"glass rounded-2xl overflow-hidden",children:[n.image?u.jsxs("div",{className:"relative h-56 sm:h-72 overflow-hidden",children:[u.jsx("img",{src:n.image,alt:n.title,className:"w-full h-full object-cover"}),u.jsx("div",{className:"absolute inset-0 bg-gradient-to-t from-gray-900/80 via-gray-900/30 to-transparent"}),k&&u.jsxs("span",{className:"absolute top-4 left-4 bg-teal-500 text-gray-900 text-xs font-black px-2.5 py-1 rounded-full",children:[k,"% OFF"]})]}):u.jsx("div",{className:"h-48 bg-gray-900/80 flex items-center justify-center border-b border-gray-800/50",children:u.jsx(Ke,{className:"w-16 h-16 text-teal-500/20"})}),u.jsxs("div",{className:"p-6 sm:p-8",children:[n.category&&u.jsx("span",{className:"inline-block text-[10px] font-bold text-teal-400 bg-teal-500/10 border border-teal-500/20 px-2.5 py-1 rounded-full uppercase tracking-wider mb-3",children:n.category}),u.jsx("h1",{className:"text-2xl sm:text-3xl font-black text-white leading-snug mb-3",children:n.title}),u.jsx("p",{className:"text-gray-400 leading-relaxed text-sm mb-5",children:n.description}),u.jsxs("div",{className:"flex flex-wrap gap-5 text-sm text-gray-500 border-t border-gray-700/40 pt-5",children:[n.instructor&&u.jsxs("span",{className:"flex items-center gap-1.5",children:[u.jsx(Bm,{className:"w-4 h-4 text-teal-500/60"}),u.jsx("span",{children:n.instructor})]}),n.duration&&u.jsxs("span",{className:"flex items-center gap-1.5",children:[u.jsx(Ps,{className:"w-4 h-4 text-teal-500/60"}),u.jsx("span",{children:n.duration})]}),n.students!=null&&u.jsxs("span",{className:"flex items-center gap-1.5",children:[u.jsx(Va,{className:"w-4 h-4 text-teal-500/60"}),u.jsxs("span",{children:[Number(n.students).toLocaleString("en-IN")," students"]})]}),n.rating&&u.jsxs("span",{className:"flex items-center gap-1.5 text-yellow-400",children:[u.jsx(Wa,{className:"w-4 h-4 fill-yellow-400"}),u.jsx("span",{children:n.rating})]})]})]})]}),n.features&&u.jsxs("div",{className:"glass rounded-2xl p-6 sm:p-8",children:[u.jsx("h2",{className:"font-bold text-gray-100 text-lg mb-5",children:"What You Will Get"}),u.jsx("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-3",children:(Array.isArray(n.features)?n.features:n.features.split(`
`).filter(Boolean)).map((N,b)=>u.jsxs("div",{className:"flex items-start gap-3",children:[u.jsx(nn,{className:"w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0"}),u.jsx("span",{className:"text-gray-400 text-sm leading-snug",children:N})]},b))})]})]}),u.jsx("div",{className:"lg:sticky lg:top-24 h-fit",children:u.jsxs("div",{className:"glass rounded-2xl p-6 shadow-2xl",style:{boxShadow:"0 0 0 1px rgba(20,184,166,.15),0 25px 50px rgba(0,0,0,.4)"},children:[u.jsx("div",{className:"absolute top-0 left-0 right-0 h-0.5 rounded-t-2xl bg-gradient-to-r from-transparent via-teal-500 to-transparent"}),u.jsxs("div",{className:"mb-5",children:[u.jsxs("div",{className:"flex items-baseline gap-3 mb-1",children:[u.jsxs("span",{className:"text-3xl font-black text-teal-400",children:["₹",Number(n.price).toLocaleString("en-IN")]}),n.originalPrice&&u.jsxs("span",{className:"text-base text-gray-600 line-through",children:["₹",Number(n.originalPrice).toLocaleString("en-IN")]})]}),k&&u.jsxs("span",{className:"inline-block bg-teal-500/15 text-teal-300 text-xs font-bold px-2.5 py-0.5 rounded-full border border-teal-500/25",children:[k,"% discount applied"]})]}),u.jsx("div",{className:"bg-amber-500/8 border border-amber-500/15 rounded-xl px-3.5 py-2.5 mb-5",children:u.jsx("p",{className:"text-amber-300/80 text-xs font-medium",children:"Limited seats — offer ends soon"})}),u.jsx("button",{onClick:()=>c(!0),className:"btn-primary w-full py-3.5 text-base mb-4",children:"Buy Now — Pay via UPI"}),u.jsxs("div",{className:"flex items-center justify-center gap-2 text-xs text-gray-600 mb-5",children:[u.jsx(F_,{className:"w-3.5 h-3.5"}),u.jsx("span",{children:"Secure payment • 7-day refund guarantee"})]}),u.jsxs("div",{className:"border-t border-gray-700/40 pt-5 space-y-2.5",children:[u.jsx("p",{className:"text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3",children:"This course includes"}),[n.duration&&`${n.duration} of content`,"Lifetime access","Certificate of completion","Downloadable resources","Course download link after approval"].filter(Boolean).map((N,b)=>u.jsxs("div",{className:"flex items-center gap-2 text-sm text-gray-500",children:[u.jsx(nn,{className:"w-3.5 h-3.5 text-teal-500/60 flex-shrink-0"}),u.jsx("span",{children:N})]},b))]})]})})]})]})}),l&&u.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center px-4 py-8 bg-black/70 backdrop-blur-sm",onClick:N=>{N.target===N.currentTarget&&!f&&c(!1)},children:u.jsxs("div",{className:"glass rounded-2xl w-full max-w-md shadow-2xl relative overflow-hidden max-h-[90vh] overflow-y-auto",style:{boxShadow:"0 0 0 1px rgba(20,184,166,.2),0 30px 60px rgba(0,0,0,.6)"},children:[u.jsx("div",{className:"absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-teal-500 to-transparent"}),u.jsxs("div",{className:"flex items-center justify-between p-5 border-b border-gray-700/40",children:[u.jsxs("div",{children:[u.jsx("h2",{className:"font-bold text-gray-100",children:h===1?"Complete Payment":"Submit Payment Proof"}),u.jsx("p",{className:"text-xs text-gray-500 mt-0.5",children:n.title})]}),!f&&u.jsx("button",{onClick:()=>{c(!1),d(1)},className:"p-1.5 text-gray-500 hover:text-gray-200 hover:bg-gray-800/60 rounded-lg transition-colors cursor-pointer",children:u.jsx(ys,{className:"w-5 h-5"})})]}),h===1?u.jsxs("div",{className:"p-6 space-y-5",children:[u.jsxs("div",{className:"bg-teal-500/8 border border-teal-500/20 rounded-xl p-4 text-center",children:[u.jsxs("p",{className:"text-teal-300 font-bold text-xl mb-0.5",children:["₹",Number(n.price).toLocaleString("en-IN")]}),u.jsx("p",{className:"text-gray-500 text-xs",children:"Amount to pay"})]}),u.jsxs("div",{className:"flex flex-col items-center gap-4",children:[u.jsx("div",{className:"bg-white rounded-2xl p-3 shadow-lg",children:u.jsx(KR,{value:`upi://pay?pa=${Oo}&pn=TechElite%20Academy&am=${n.price}&cu=INR&tn=${encodeURIComponent(n.title)}`,size:160,bgColor:"#ffffff",fgColor:"#0f172a"})}),u.jsx("p",{className:"text-xs text-gray-500",children:"Scan QR code with any UPI app"})]}),u.jsx("div",{className:"text-center text-gray-600 text-xs font-medium",children:"OR"}),u.jsxs("div",{className:"bg-gray-900/60 border border-gray-700/50 rounded-xl p-4",children:[u.jsx("p",{className:"text-xs text-gray-500 mb-2 font-medium uppercase tracking-wider",children:"Send payment to UPI ID"}),u.jsxs("div",{className:"flex items-center justify-between gap-3",children:[u.jsx("span",{className:"font-mono font-bold text-teal-400 text-sm",children:Oo}),u.jsxs("button",{onClick:v,className:"btn-ghost py-1.5 px-3 text-xs gap-1.5 text-gray-400 hover:text-teal-400",children:[u.jsx(hR,{className:"w-3.5 h-3.5"})," Copy"]})]})]}),u.jsxs("div",{className:"bg-gray-900/60 rounded-xl p-4 space-y-2",children:[u.jsx("p",{className:"text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3",children:"Payment Steps"}),["Open any UPI app (GPay, PhonePe, Paytm, BHIM)",`Pay ₹${Number(n.price).toLocaleString("en-IN")} to ${Oo}`,"Take a screenshot of the payment confirmation","Upload screenshot to Imgur / Google Drive","Click Next and submit the screenshot URL"].map((N,b)=>u.jsxs("div",{className:"flex items-start gap-3",children:[u.jsx("span",{className:"flex-shrink-0 w-5 h-5 rounded-full bg-teal-500/15 border border-teal-500/25 text-teal-400 text-[10px] font-bold flex items-center justify-center mt-0.5",children:b+1}),u.jsx("span",{className:"text-gray-400 text-sm leading-snug",children:N})]},b))]}),u.jsx("button",{onClick:()=>d(2),className:"btn-primary w-full py-3.5",children:"I Have Paid — Next"})]}):u.jsxs("form",{onSubmit:C,className:"p-6 space-y-4",noValidate:!0,children:[u.jsxs("div",{className:"bg-teal-500/8 border border-teal-500/20 rounded-xl p-3.5 flex gap-3",children:[u.jsx(j_,{className:"w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5"}),u.jsx("p",{className:"text-teal-300/80 text-xs leading-relaxed",children:"After submission, admin will verify your payment and unlock the course within 24 hours."})]}),u.jsxs(Dc,{label:"Full Name",children:[u.jsxs("div",{className:"relative",children:[u.jsx(Bm,{className:"absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"}),u.jsx("input",{value:g.name,onChange:p("name"),className:`field pl-10 ${x.name?"border-red-500/50":""}`,placeholder:"Your full name"})]}),x.name&&u.jsx("p",{className:"text-red-400 text-xs mt-1",children:x.name})]}),u.jsxs(Dc,{label:"Email Address",children:[u.jsxs("div",{className:"relative",children:[u.jsx(D_,{className:"absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"}),u.jsx("input",{type:"email",value:g.email,onChange:p("email"),className:`field pl-10 ${x.email?"border-red-500/50":""}`,placeholder:"your@email.com"})]}),x.email&&u.jsx("p",{className:"text-red-400 text-xs mt-1",children:x.email})]}),u.jsxs(Dc,{label:"Payment Screenshot URL",children:[u.jsxs("div",{className:"relative",children:[u.jsx(O_,{className:"absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"}),u.jsx("input",{value:g.screenshotUrl,onChange:p("screenshotUrl"),className:`field pl-10 ${x.screenshotUrl?"border-red-500/50":""}`,placeholder:"https://imgur.com/your-screenshot"})]}),x.screenshotUrl&&u.jsx("p",{className:"text-red-400 text-xs mt-1",children:x.screenshotUrl}),u.jsxs("p",{className:"text-gray-600 text-xs mt-1.5 flex items-center gap-1",children:[u.jsx(Ba,{className:"w-3 h-3"}),"Upload to Imgur.com or Google Drive (public link)"]})]}),u.jsxs("div",{className:"flex gap-3 pt-1",children:[u.jsx("button",{type:"button",onClick:()=>d(1),disabled:f,className:"btn-ghost flex-1 py-3 border border-gray-700/50 text-sm",children:"Back"}),u.jsx("button",{type:"submit",disabled:f,className:"btn-primary flex-[2] py-3.5",children:f?u.jsxs(u.Fragment,{children:[u.jsx(Qn,{size:16})," Submitting..."]}):"Submit Order"})]})]})]})})]})}const QR="ffd806001@gmail.com",YR={"auth/wrong-password":"Incorrect password. Please try again.","auth/user-not-found":"No admin account found.","auth/too-many-requests":"Too many failed attempts. Try again later.","auth/invalid-credential":"Invalid credentials.","auth/invalid-email":"Invalid email address."};function XR(){const[t,e]=w.useState({email:"",password:""}),[n,r]=w.useState(!1),[s,i]=w.useState(!1),[o,a]=w.useState(""),l=Hn(),c=d=>f=>{e(m=>({...m,[d]:f.target.value})),a("")},h=async d=>{if(d.preventDefault(),a(""),!t.email||!t.password){a("Please fill in all fields.");return}if(t.email.trim()!==QR){a("Access denied. Admin credentials required.");return}i(!0);try{await XS(_r,t.email.trim(),t.password),Ae.success("Welcome back, Admin!"),l("/admin")}catch(f){a(YR[f.code]||"Authentication failed. Please try again.")}finally{i(!1)}};return u.jsxs("div",{className:"min-h-screen bg-[#0b0f19] flex items-center justify-center px-4 relative overflow-hidden",children:[u.jsxs("div",{"aria-hidden":!0,className:"bokeh-layer",children:[u.jsx("div",{className:"bokeh-dot",style:{left:"12%",top:"20%",width:180,height:180,background:"radial-gradient(circle,rgba(20,184,166,.18) 0%,transparent 70%)",filter:"blur(60px)","--dur":"11s","--delay":"0s"}}),u.jsx("div",{className:"bokeh-dot",style:{right:"10%",bottom:"25%",width:220,height:220,background:"radial-gradient(circle,rgba(59,130,246,.12) 0%,transparent 70%)",filter:"blur(80px)","--dur":"14s","--delay":"3s"}}),u.jsx("div",{style:{position:"absolute",inset:0,backgroundImage:"linear-gradient(rgba(20,184,166,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(20,184,166,.03) 1px,transparent 1px)",backgroundSize:"56px 56px"}})]}),u.jsxs("div",{className:"relative w-full max-w-md",children:[u.jsxs("div",{className:"text-center mb-8",children:[u.jsx("div",{className:"inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-400 to-teal-600 rounded-2xl shadow-xl shadow-teal-500/30 mb-4",children:u.jsx(Vi,{className:"w-8 h-8 text-gray-900"})}),u.jsx("h1",{className:"text-2xl font-black text-white tracking-tight",children:"Admin Login"}),u.jsx("p",{className:"text-gray-500 text-sm mt-1",children:"TechElite Academy — Restricted Access"})]}),u.jsxs("div",{className:"glass rounded-2xl p-7 shadow-2xl shadow-black/40",style:{boxShadow:"0 0 0 1px rgba(20,184,166,.12), 0 25px 60px rgba(0,0,0,.5)"},children:[o&&u.jsxs("div",{className:"mb-5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/20 flex items-start gap-3",children:[u.jsx(j_,{className:"w-4 h-4 text-red-400 mt-0.5 flex-shrink-0"}),u.jsx("p",{className:"text-sm text-red-400 leading-snug",children:o})]}),u.jsxs("form",{onSubmit:h,className:"space-y-4",noValidate:!0,children:[u.jsxs("div",{children:[u.jsx("label",{className:"label",children:"Email Address"}),u.jsxs("div",{className:"relative",children:[u.jsx(D_,{className:"absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"}),u.jsx("input",{type:"email",value:t.email,onChange:c("email"),className:"field pl-10",placeholder:"admin@techelite.academy",autoComplete:"email"})]})]}),u.jsxs("div",{children:[u.jsx("label",{className:"label",children:"Password"}),u.jsxs("div",{className:"relative",children:[u.jsx(xR,{className:"absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"}),u.jsx("input",{type:n?"text":"password",value:t.password,onChange:c("password"),className:"field pl-10 pr-11",placeholder:"Enter your password",autoComplete:"current-password"}),u.jsx("button",{type:"button",onClick:()=>r(d=>!d),className:"absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 transition-colors",children:n?u.jsx(pR,{className:"w-4 h-4"}):u.jsx(mR,{className:"w-4 h-4"})})]})]}),u.jsx("button",{type:"submit",disabled:s,className:"btn-primary w-full py-3.5 text-sm mt-2",children:s?u.jsxs(u.Fragment,{children:[u.jsx(Qn,{size:16})," Authenticating..."]}):"Login to Admin Panel"})]}),u.jsxs("div",{className:"mt-5 flex items-center justify-center gap-2 text-xs text-gray-600",children:[u.jsx(ER,{className:"w-3.5 h-3.5"}),u.jsx("span",{children:"Restricted to authorized administrators only"})]})]}),u.jsx("div",{className:"text-center mt-5",children:u.jsx(X,{to:"/",className:"text-sm text-gray-600 hover:text-teal-400 transition-colors",children:"Back to website"})})]})]})}const Vm={pending:{icon:Ps,label:"Pending Review",cls:"text-amber-400  bg-amber-400/10  border-amber-400/20"},approved:{icon:nn,label:"Approved",cls:"text-teal-400   bg-teal-400/10   border-teal-400/20"},rejected:{icon:$a,label:"Rejected",cls:"text-red-400    bg-red-400/10    border-red-400/20"}};function JR({status:t}){const e=Vm[t]||Vm.pending,n=e.icon;return u.jsxs("span",{className:`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${e.cls}`,children:[u.jsx(n,{className:"w-3.5 h-3.5"}),e.label]})}function ZR(){const[t,e]=w.useState(void 0),[n,r]=w.useState([]),[s,i]=w.useState(!0);return Hn(),w.useEffect(()=>ba(_r,a=>e(a)),[]),w.useEffect(()=>{if(t===void 0)return;if(!t){i(!1);return}const o=Be(We,"orders");return tn(o,l=>{const c=l.val();if(c){const h=Object.entries(c).map(([d,f])=>({id:d,...f})).filter(d=>{var f,m;return((f=d.userEmail)==null?void 0:f.toLowerCase())===((m=t.email)==null?void 0:m.toLowerCase())}).sort((d,f)=>(f.createdAt||0)-(d.createdAt||0));r(h)}else r([]);i(!1)})},[t]),t===void 0||s?u.jsx("div",{className:"min-h-screen bg-[#0b0f19] flex items-center justify-center",children:u.jsx(Qn,{size:32})}):t?u.jsxs("div",{className:"min-h-screen bg-[#0b0f19] relative",children:[u.jsxs("div",{"aria-hidden":!0,className:"bokeh-layer",children:[u.jsx("div",{className:"bokeh-dot",style:{left:"5%",top:"20%",width:220,height:220,background:"radial-gradient(circle,rgba(20,184,166,.1) 0%,transparent 70%)",filter:"blur(70px)","--dur":"12s","--delay":"0s"}}),u.jsx("div",{className:"bokeh-dot",style:{right:"5%",bottom:"20%",width:200,height:200,background:"radial-gradient(circle,rgba(20,184,166,.07) 0%,transparent 70%)",filter:"blur(65px)","--dur":"10s","--delay":"4s"}}),u.jsx("div",{style:{position:"absolute",inset:0,backgroundImage:"linear-gradient(rgba(20,184,166,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(20,184,166,.025) 1px,transparent 1px)",backgroundSize:"56px 56px"}})]}),u.jsx("div",{className:"relative z-10 pt-28 pb-16 px-4",children:u.jsxs("div",{className:"max-w-4xl mx-auto",children:[u.jsxs("div",{className:"mb-8",children:[u.jsx("p",{className:"section-tag mb-2",children:"Your Account"}),u.jsx("h1",{className:"text-3xl font-black text-white tracking-tight",children:"My Orders"}),u.jsx("p",{className:"text-gray-500 text-sm mt-1.5",children:t.email})]}),n.length===0?u.jsxs("div",{className:"glass rounded-2xl py-20 text-center",children:[u.jsx(M_,{className:"w-14 h-14 text-gray-700 mx-auto mb-4"}),u.jsx("h3",{className:"font-bold text-gray-400 text-lg mb-2",children:"No Orders Yet"}),u.jsx("p",{className:"text-gray-600 text-sm mb-6 max-w-xs mx-auto",children:"You have not enrolled in any courses yet. Browse our catalog and start learning."}),u.jsxs(X,{to:"/courses",className:"btn-primary py-2.5 px-6",children:[u.jsx(Ke,{className:"w-4 h-4"})," Browse Courses"]})]}):u.jsx("div",{className:"space-y-4",children:n.map(o=>u.jsx("div",{className:"glass rounded-2xl overflow-hidden hover:border-teal-500/20 transition-all duration-300",children:u.jsxs("div",{className:"p-5 sm:p-6",children:[u.jsxs("div",{className:"flex items-start justify-between gap-4 flex-wrap",children:[u.jsxs("div",{className:"flex items-start gap-4 min-w-0",children:[u.jsx("div",{className:"w-10 h-10 bg-teal-500/10 rounded-xl border border-teal-500/20 flex items-center justify-center flex-shrink-0",children:u.jsx(Ke,{className:"w-5 h-5 text-teal-400"})}),u.jsxs("div",{className:"min-w-0",children:[u.jsx("h3",{className:"font-bold text-gray-100 text-base truncate",children:o.courseTitle}),u.jsxs("p",{className:"text-gray-600 text-xs mt-0.5",children:["Order ID: ",u.jsx("span",{className:"font-mono text-gray-500",children:o.id.slice(-8).toUpperCase()})]}),o.createdAt&&u.jsx("p",{className:"text-gray-600 text-xs mt-0.5",children:new Date(o.createdAt).toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"})})]})]}),u.jsx(JR,{status:o.status})]}),o.paymentScreenshot&&u.jsxs("div",{className:"mt-4 flex items-center gap-2",children:[u.jsx("span",{className:"text-xs text-gray-600",children:"Screenshot:"}),u.jsxs("a",{href:o.paymentScreenshot,target:"_blank",rel:"noopener noreferrer",className:"text-xs text-teal-400 hover:text-teal-300 flex items-center gap-1 transition-colors",children:["View proof ",u.jsx(Ba,{className:"w-3 h-3"})]})]}),o.status==="pending"&&u.jsxs("div",{className:"mt-4 flex items-start gap-3 bg-amber-500/8 border border-amber-500/15 rounded-xl p-4",children:[u.jsx(Ps,{className:"w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5"}),u.jsxs("div",{children:[u.jsx("p",{className:"text-amber-300 text-sm font-semibold",children:"Awaiting Admin Approval"}),u.jsx("p",{className:"text-amber-300/60 text-xs mt-0.5",children:"Your payment is being verified. Course access will be unlocked within 24 hours."})]})]}),o.status==="rejected"&&u.jsxs("div",{className:"mt-4 flex items-start gap-3 bg-red-500/8 border border-red-500/15 rounded-xl p-4",children:[u.jsx($a,{className:"w-4 h-4 text-red-400 flex-shrink-0 mt-0.5"}),u.jsxs("div",{children:[u.jsx("p",{className:"text-red-400 text-sm font-semibold",children:"Order Rejected"}),u.jsx("p",{className:"text-red-400/60 text-xs mt-0.5",children:"Payment could not be verified. Please contact support or place a new order."})]})]}),o.status==="approved"&&u.jsxs("div",{className:"mt-4 space-y-3",children:[u.jsxs("div",{className:"flex items-start gap-3 bg-teal-500/8 border border-teal-500/15 rounded-xl p-4",children:[u.jsx(nn,{className:"w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5"}),u.jsxs("div",{children:[u.jsx("p",{className:"text-teal-300 text-sm font-semibold",children:"Payment Approved — Course Unlocked!"}),u.jsx("p",{className:"text-teal-300/60 text-xs mt-0.5",children:"Your course is ready. Click the button below to download."})]})]}),o.downloadLink?u.jsxs("a",{href:o.downloadLink,target:"_blank",rel:"noopener noreferrer",className:"btn-primary py-3 px-5 text-sm gap-2 inline-flex",children:[u.jsx(fR,{className:"w-4 h-4"})," Download Course"]}):u.jsx("p",{className:"text-xs text-gray-600",children:"Download link will be provided by admin."})]})]})},o.id))}),u.jsx("div",{className:"mt-8 text-center",children:u.jsxs(X,{to:"/courses",className:"btn-ghost text-sm text-gray-500 hover:text-gray-200",children:[u.jsx(Ke,{className:"w-4 h-4"})," Browse More Courses"]})})]})})]}):u.jsxs("div",{className:"min-h-screen bg-[#0b0f19] flex items-center justify-center px-4 relative",children:[u.jsx("div",{"aria-hidden":!0,className:"bokeh-layer",children:u.jsx("div",{className:"bokeh-dot",style:{left:"10%",top:"30%",width:200,height:200,background:"radial-gradient(circle,rgba(20,184,166,.1) 0%,transparent 70%)",filter:"blur(70px)","--dur":"10s","--delay":"0s"}})}),u.jsxs("div",{className:"relative z-10 glass rounded-2xl p-10 text-center max-w-sm w-full",children:[u.jsx($m,{className:"w-12 h-12 text-teal-500/40 mx-auto mb-4"}),u.jsx("h2",{className:"font-black text-xl text-white mb-2",children:"Sign In Required"}),u.jsx("p",{className:"text-gray-500 text-sm mb-6",children:"You need to sign in to view your orders and access your courses."}),u.jsxs(X,{to:"/login",className:"btn-primary w-full py-3 justify-center",children:[u.jsx($m,{className:"w-4 h-4"})," Sign In"]}),u.jsx(X,{to:"/courses",className:"btn-ghost w-full py-3 mt-2 justify-center text-gray-500 hover:text-gray-200",children:"Browse Courses"})]})]})}const Hm=[{to:"/admin",icon:L_,label:"Dashboard",exact:!0},{to:"/admin/add-course",icon:Jl,label:"Add Course",exact:!1},{to:"/admin/courses",icon:Ke,label:"All Courses",exact:!1},{to:"/admin/orders",icon:id,label:"Orders",exact:!1}];function Hi({children:t,title:e,subtitle:n}){const{pathname:r}=Vn(),s=Hn(),i=async()=>{await ly(_r),Ae.success("Logged out"),s("/")};return u.jsxs("div",{style:{minHeight:"100vh",background:"#0b0f19",display:"flex"},children:[u.jsxs("aside",{style:{width:230,flexShrink:0,position:"fixed",top:0,left:0,bottom:0,zIndex:40,background:"rgba(15,23,42,.85)",backdropFilter:"blur(20px)",borderRight:"1px solid rgba(255,255,255,.06)",display:"none",flexDirection:"column"},className:"md-sidebar",children:[u.jsx("style",{children:"@media(min-width:768px){.md-sidebar{display:flex!important}}"}),u.jsx("div",{style:{padding:"20px 16px",borderBottom:"1px solid rgba(255,255,255,.06)"},children:u.jsxs(X,{to:"/",style:{display:"flex",alignItems:"center",gap:10,textDecoration:"none"},children:[u.jsx("div",{style:{width:32,height:32,borderRadius:10,background:"linear-gradient(135deg,#2dd4bf,#0d9488)",display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0},children:u.jsx(Vi,{style:{width:16,height:16,color:"#0b0f19"}})}),u.jsxs("div",{children:[u.jsx("div",{style:{fontWeight:900,color:"#fff",fontSize:14,lineHeight:1},children:"TechElite"}),u.jsx("div",{style:{color:"#2dd4bf",fontSize:8,fontWeight:800,letterSpacing:3,marginTop:3},children:"ADMIN"})]})]})}),u.jsx("nav",{style:{flex:1,padding:10,overflowY:"auto",display:"flex",flexDirection:"column",gap:2},children:Hm.map(({to:o,icon:a,label:l,exact:c})=>{const h=c?r===o:r.startsWith(o);return u.jsxs(X,{to:o,className:`sb-link ${h?"on":""}`,children:[u.jsx(a,{style:{width:16,height:16,flexShrink:0}}),u.jsx("span",{style:{flex:1},children:l}),h&&u.jsx(dR,{style:{width:14,height:14,opacity:.4}})]},o)})}),u.jsx("div",{style:{padding:10,borderTop:"1px solid rgba(255,255,255,.05)"},children:u.jsxs("button",{onClick:i,className:"sb-link",style:{width:"100%",background:"none",border:"none",color:"#6b7280",cursor:"pointer"},onMouseEnter:o=>{o.currentTarget.style.color="#f87171",o.currentTarget.style.background="rgba(239,68,68,.06)"},onMouseLeave:o=>{o.currentTarget.style.color="#6b7280",o.currentTarget.style.background="transparent"},children:[u.jsx(Zl,{style:{width:16,height:16,flexShrink:0}}),"Logout"]})})]}),u.jsxs("div",{style:{flex:1,display:"flex",flexDirection:"column"},className:"admin-main-wrap",children:[u.jsx("style",{children:"@media(min-width:768px){.admin-main-wrap{margin-left:230px}}"}),u.jsx("header",{style:{position:"sticky",top:0,zIndex:30,background:"rgba(11,15,25,.92)",backdropFilter:"blur(20px)",borderBottom:"1px solid rgba(255,255,255,.05)",padding:"14px 20px"},children:u.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"space-between"},children:[u.jsxs("div",{children:[e&&u.jsx("h1",{style:{fontWeight:900,color:"#fff",fontSize:18,letterSpacing:-.3,lineHeight:1},children:e}),n&&u.jsx("p",{style:{color:"#4b5563",fontSize:12,marginTop:3},children:n})]}),u.jsxs("div",{style:{display:"flex",gap:4},className:"admin-mobile-nav",children:[u.jsx("style",{children:"@media(min-width:768px){.admin-mobile-nav{display:none!important}}"}),Hm.map(({to:o,icon:a,exact:l})=>{const c=l?r===o:r.startsWith(o);return u.jsx(X,{to:o,style:{padding:7,borderRadius:10,color:c?"#2dd4bf":"#6b7280",background:c?"rgba(45,212,191,.1)":"transparent",display:"flex"},children:u.jsx(a,{style:{width:16,height:16}})},o)}),u.jsx("button",{onClick:i,style:{padding:7,borderRadius:10,color:"#6b7280",background:"transparent",border:"none",cursor:"pointer",display:"flex"},children:u.jsx(Zl,{style:{width:16,height:16}})})]})]})}),u.jsx("main",{style:{flex:1,padding:"24px 20px"},children:t})]})]})}function Lo({icon:t,label:e,value:n,sub:r,color:s="teal",to:i}){const o={teal:"from-teal-500/10 to-teal-500/5 border-teal-500/20 text-teal-400",amber:"from-amber-500/10 to-amber-500/5 border-amber-500/20 text-amber-400",violet:"from-violet-500/10 to-violet-500/5 border-violet-500/20 text-violet-400",green:"from-green-500/10 to-green-500/5 border-green-500/20 text-green-400"},a=o[s]||o.teal,l=u.jsxs("div",{className:`glass rounded-2xl p-5 bg-gradient-to-br ${a.split(" ").slice(0,2).join(" ")} border ${a.split(" ")[2]} hover:border-opacity-50 transition-all duration-200 h-full`,children:[u.jsx("div",{className:`inline-flex items-center justify-center w-10 h-10 rounded-xl bg-gray-900/60 border ${a.split(" ")[2]} mb-3`,children:u.jsx(t,{className:`w-5 h-5 ${a.split(" ")[3]}`})}),u.jsx("div",{className:"text-3xl font-black text-white mb-0.5",children:n}),u.jsx("div",{className:"text-sm font-semibold text-gray-300",children:e}),r&&u.jsx("div",{className:"text-xs text-gray-600 mt-1",children:r})]});return i?u.jsx(X,{to:i,className:"block",children:l}):u.jsx("div",{children:l})}function eP(){const[t,e]=w.useState({courses:0,total:0,pending:0,approved:0}),[n,r]=w.useState([]),[s,i]=w.useState(!0);w.useEffect(()=>{let a=0;const l=()=>{a++,a>=2&&i(!1)},c=Be(We,"courses"),h=Be(We,"orders"),d=tn(c,m=>{e(g=>({...g,courses:m.val()?Object.keys(m.val()).length:0})),l()}),f=tn(h,m=>{const g=m.val();if(g){const _=Object.entries(g).map(([v,p])=>({id:v,...p})),x=_.filter(v=>v.status==="pending").length,y=_.filter(v=>v.status==="approved").length;e(v=>({...v,total:_.length,pending:x,approved:y})),r(_.sort((v,p)=>(p.createdAt||0)-(v.createdAt||0)).slice(0,6))}else e(_=>({..._,total:0,pending:0,approved:0})),r([]);l()});return()=>{d(),f()}},[]);const o={pending:"text-amber-400 bg-amber-400/10",approved:"text-teal-400 bg-teal-400/10",rejected:"text-red-400 bg-red-400/10"};return u.jsxs(Hi,{title:"Dashboard",subtitle:"Welcome back, Admin",children:[u.jsxs("div",{className:"grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8",children:[u.jsx(Lo,{icon:Ke,label:"Total Courses",value:t.courses,color:"teal",to:"/admin/courses"}),u.jsx(Lo,{icon:id,label:"Total Orders",value:t.total,color:"violet",to:"/admin/orders"}),u.jsx(Lo,{icon:Ps,label:"Pending",value:t.pending,color:"amber",to:"/admin/orders",sub:"Awaiting review"}),u.jsx(Lo,{icon:nn,label:"Approved",value:t.approved,color:"green",sub:"Courses unlocked"})]}),u.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8",children:[u.jsxs(X,{to:"/admin/add-course",className:"glass rounded-2xl p-5 flex items-center gap-4 hover:border-teal-500/30 transition-all duration-200 group",children:[u.jsx("div",{className:"w-11 h-11 bg-teal-500/10 border border-teal-500/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-teal-500/20 transition-colors",children:u.jsx(Jl,{className:"w-5 h-5 text-teal-400"})}),u.jsxs("div",{className:"flex-1 min-w-0",children:[u.jsx("div",{className:"font-bold text-gray-100 text-sm",children:"Add New Course"}),u.jsx("div",{className:"text-gray-600 text-xs mt-0.5",children:"Publish a new course to the platform"})]}),u.jsx(ns,{className:"w-4 h-4 text-gray-600 group-hover:text-teal-400 group-hover:translate-x-0.5 transition-all"})]}),u.jsxs(X,{to:"/admin/orders",className:"glass rounded-2xl p-5 flex items-center gap-4 hover:border-amber-500/20 transition-all duration-200 group",children:[u.jsx("div",{className:"w-11 h-11 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-amber-500/20 transition-colors",children:u.jsx(NR,{className:"w-5 h-5 text-amber-400"})}),u.jsxs("div",{className:"flex-1 min-w-0",children:[u.jsx("div",{className:"font-bold text-gray-100 text-sm",children:"Review Orders"}),u.jsx("div",{className:"text-gray-600 text-xs mt-0.5",children:t.pending>0?u.jsxs("span",{className:"text-amber-400",children:[t.pending," order",t.pending!==1?"s":""," awaiting approval"]}):"No pending orders"})]}),u.jsx(ns,{className:"w-4 h-4 text-gray-600 group-hover:text-amber-400 group-hover:translate-x-0.5 transition-all"})]})]}),u.jsxs("div",{className:"glass rounded-2xl overflow-hidden",children:[u.jsxs("div",{className:"flex items-center justify-between px-6 py-4 border-b border-gray-700/40",children:[u.jsx("h2",{className:"font-bold text-gray-100",children:"Recent Orders"}),u.jsxs(X,{to:"/admin/orders",className:"text-xs text-teal-400 hover:text-teal-300 font-medium flex items-center gap-1",children:["View all ",u.jsx(ns,{className:"w-3.5 h-3.5"})]})]}),s?u.jsx("div",{className:"py-12 flex justify-center",children:u.jsx("div",{className:"w-6 h-6 rounded-full border-2 border-teal-500/20 border-t-teal-500 animate-spin"})}):n.length===0?u.jsxs("div",{className:"py-14 text-center text-gray-600",children:[u.jsx(id,{className:"w-10 h-10 mx-auto mb-3 opacity-30"}),u.jsx("p",{className:"text-sm",children:"No orders yet"})]}):u.jsx("div",{className:"overflow-x-auto",children:u.jsxs("table",{className:"w-full",children:[u.jsx("thead",{children:u.jsxs("tr",{className:"border-b border-gray-700/30",children:[u.jsx("th",{className:"tbl-head",children:"Student"}),u.jsx("th",{className:"tbl-head",children:"Course"}),u.jsx("th",{className:"tbl-head",children:"Date"}),u.jsx("th",{className:"tbl-head",children:"Status"})]})}),u.jsx("tbody",{children:n.map(a=>u.jsxs("tr",{className:"hover:bg-gray-800/20 transition-colors",children:[u.jsxs("td",{className:"tbl-cell",children:[u.jsx("div",{className:"font-medium text-gray-200 text-sm",children:a.userName}),u.jsx("div",{className:"text-gray-600 text-xs",children:a.userEmail})]}),u.jsx("td",{className:"tbl-cell text-gray-400 max-w-[180px] truncate",children:a.courseTitle}),u.jsx("td",{className:"tbl-cell text-gray-600 text-xs whitespace-nowrap",children:a.createdAt?new Date(a.createdAt).toLocaleDateString("en-IN",{day:"2-digit",month:"short"}):"—"}),u.jsx("td",{className:"tbl-cell",children:u.jsx("span",{className:`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize ${o[a.status]||o.pending}`,children:a.status})})]},a.id))})]})})]})]})}const tP=["Web Development","AI & ML","DevOps","DSA","Design","Cybersecurity","Mobile","Data Science","Cloud","Other"],nP=["Beginner","Intermediate","Advanced","All Levels"];function Qe({label:t,error:e,hint:n,children:r}){return u.jsxs("div",{children:[u.jsx("label",{className:"label",children:t}),r,n&&!e&&u.jsxs("p",{className:"text-gray-600 text-xs mt-1.5 flex items-center gap-1",children:[u.jsx(vR,{className:"w-3 h-3"}),n]}),e&&u.jsx("p",{className:"text-red-400 text-xs mt-1",children:e})]})}function rP(){const t=Hn(),[e,n]=w.useState(!1),[r,s]=w.useState(!1),[i,o]=w.useState({title:"",description:"",price:"",originalPrice:"",category:"",level:"Beginner",instructor:"",duration:"",students:"",rating:"",image:"",downloadLink:"",features:"",isNew:!1}),[a,l]=w.useState({}),c=f=>m=>{const g=m.target.type==="checkbox"?m.target.checked:m.target.value;o(_=>({..._,[f]:g})),l(_=>({..._,[f]:""}))},h=()=>{const f={};return i.title.trim()||(f.title="Course title is required"),i.description.trim()||(f.description="Description is required"),(!i.price||isNaN(+i.price)||+i.price<=0)&&(f.price="Enter a valid price"),i.category||(f.category="Select a category"),i.image&&!/^https?:\/\/.+/.test(i.image)&&(f.image="Must be a valid URL (https://...)"),i.downloadLink&&!/^https?:\/\/.+/.test(i.downloadLink)&&(f.downloadLink="Must be a valid URL (https://...)"),i.originalPrice&&(isNaN(+i.originalPrice)||+i.originalPrice<=0)&&(f.originalPrice="Must be a valid number"),l(f),Object.keys(f).length===0},d=async f=>{if(f.preventDefault(),!!h()){n(!0);try{const m={title:i.title.trim(),description:i.description.trim(),price:Number(i.price),category:i.category,level:i.level,isNew:i.isNew,createdAt:Date.now()};i.originalPrice&&(m.originalPrice=Number(i.originalPrice)),i.instructor&&(m.instructor=i.instructor.trim()),i.duration&&(m.duration=i.duration.trim()),i.students&&(m.students=Number(i.students)),i.rating&&(m.rating=Number(i.rating)),i.image&&(m.image=i.image.trim()),i.downloadLink&&(m.downloadLink=i.downloadLink.trim()),i.features&&(m.features=i.features.trim()),await b_(Be(We,"courses"),m),s(!0),Ae.success("Course published successfully!"),setTimeout(()=>t("/admin/courses"),1800)}catch(m){Ae.error("Failed to save course. Check your connection."),console.error(m)}finally{n(!1)}}};return r?u.jsx(Hi,{title:"Add Course",children:u.jsxs("div",{className:"max-w-md mx-auto glass rounded-2xl p-10 text-center mt-8",children:[u.jsx("div",{className:"w-16 h-16 bg-teal-500/10 border border-teal-500/20 rounded-2xl flex items-center justify-center mx-auto mb-5",children:u.jsx(nn,{className:"w-8 h-8 text-teal-400"})}),u.jsx("h2",{className:"font-black text-xl text-white mb-2",children:"Course Published!"}),u.jsx("p",{className:"text-gray-500 text-sm",children:"Redirecting to course list..."}),u.jsx("div",{className:"mt-4 w-8 h-8 rounded-full border-2 border-teal-500/20 border-t-teal-500 animate-spin mx-auto"})]})}):u.jsx(Hi,{title:"Add Course",subtitle:"Create a new course listing",children:u.jsx("div",{className:"max-w-3xl mx-auto",children:u.jsxs("form",{onSubmit:d,className:"space-y-6",noValidate:!0,children:[u.jsxs("div",{className:"glass rounded-2xl p-6 space-y-5",children:[u.jsx("h2",{className:"font-bold text-gray-200 text-sm uppercase tracking-wider border-b border-gray-700/50 pb-3",children:"Basic Information"}),u.jsx(Qe,{label:"Course Title *",error:a.title,children:u.jsx("input",{value:i.title,onChange:c("title"),className:`field ${a.title?"border-red-500/50":""}`,placeholder:"e.g. Full Stack Web Development"})}),u.jsx(Qe,{label:"Description *",error:a.description,children:u.jsx("textarea",{value:i.description,onChange:c("description"),rows:4,className:`field resize-none ${a.description?"border-red-500/50":""}`,placeholder:"Describe what students will learn..."})}),u.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-5",children:[u.jsx(Qe,{label:"Category *",error:a.category,children:u.jsxs("select",{value:i.category,onChange:c("category"),className:`field ${a.category?"border-red-500/50":""}`,children:[u.jsx("option",{value:"",children:"Select category"}),tP.map(f=>u.jsx("option",{value:f,children:f},f))]})}),u.jsx(Qe,{label:"Level",children:u.jsx("select",{value:i.level,onChange:c("level"),className:"field",children:nP.map(f=>u.jsx("option",{value:f,children:f},f))})})]}),u.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-5",children:[u.jsx(Qe,{label:"Instructor Name",children:u.jsx("input",{value:i.instructor,onChange:c("instructor"),className:"field",placeholder:"e.g. Rahul Sharma"})}),u.jsx(Qe,{label:"Duration",children:u.jsx("input",{value:i.duration,onChange:c("duration"),className:"field",placeholder:"e.g. 48 hours"})})]}),u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx("input",{type:"checkbox",id:"isNew",checked:i.isNew,onChange:c("isNew"),className:"w-4 h-4 rounded accent-teal-500 cursor-pointer"}),u.jsx("label",{htmlFor:"isNew",className:"text-sm text-gray-400 cursor-pointer select-none",children:"Mark as New Course"})]})]}),u.jsxs("div",{className:"glass rounded-2xl p-6 space-y-5",children:[u.jsx("h2",{className:"font-bold text-gray-200 text-sm uppercase tracking-wider border-b border-gray-700/50 pb-3",children:"Pricing"}),u.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-5",children:[u.jsx(Qe,{label:"Selling Price (INR) *",error:a.price,children:u.jsxs("div",{className:"relative",children:[u.jsx("span",{className:"absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm",children:"₹"}),u.jsx("input",{type:"number",min:"1",value:i.price,onChange:c("price"),className:`field pl-8 ${a.price?"border-red-500/50":""}`,placeholder:"2999"})]})}),u.jsx(Qe,{label:"Original Price (optional)",error:a.originalPrice,hint:"Used for showing strikethrough discount",children:u.jsxs("div",{className:"relative",children:[u.jsx("span",{className:"absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm",children:"₹"}),u.jsx("input",{type:"number",min:"1",value:i.originalPrice,onChange:c("originalPrice"),className:`field pl-8 ${a.originalPrice?"border-red-500/50":""}`,placeholder:"9999"})]})})]}),u.jsxs("div",{className:"grid grid-cols-1 sm:grid-cols-2 gap-5",children:[u.jsx(Qe,{label:"Number of Students",children:u.jsx("input",{type:"number",min:"0",value:i.students,onChange:c("students"),className:"field",placeholder:"e.g. 12500"})}),u.jsx(Qe,{label:"Rating (1–5)",children:u.jsx("input",{type:"number",min:"1",max:"5",step:"0.1",value:i.rating,onChange:c("rating"),className:"field",placeholder:"e.g. 4.8"})})]})]}),u.jsxs("div",{className:"glass rounded-2xl p-6 space-y-5",children:[u.jsx("h2",{className:"font-bold text-gray-200 text-sm uppercase tracking-wider border-b border-gray-700/50 pb-3",children:"Media & Links"}),u.jsx(Qe,{label:"Course Thumbnail URL",error:a.image,hint:"Paste a public image URL (e.g. from Unsplash, Imgur, Drive)",children:u.jsxs("div",{className:"relative",children:[u.jsx(O_,{className:"absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"}),u.jsx("input",{value:i.image,onChange:c("image"),className:`field pl-10 ${a.image?"border-red-500/50":""}`,placeholder:"https://..."})]})}),i.image&&/^https?:\/\/.+/.test(i.image)&&u.jsx("div",{className:"rounded-xl overflow-hidden h-40 border border-gray-700/50",children:u.jsx("img",{src:i.image,alt:"Preview",className:"w-full h-full object-cover",onError:f=>{f.target.style.display="none"}})}),u.jsx(Qe,{label:"Download / Access Link",error:a.downloadLink,hint:"Students will see this link only after admin approval",children:u.jsxs("div",{className:"relative",children:[u.jsx(yR,{className:"absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"}),u.jsx("input",{value:i.downloadLink,onChange:c("downloadLink"),className:`field pl-10 ${a.downloadLink?"border-red-500/50":""}`,placeholder:"https://drive.google.com/..."})]})})]}),u.jsxs("div",{className:"glass rounded-2xl p-6 space-y-5",children:[u.jsx("h2",{className:"font-bold text-gray-200 text-sm uppercase tracking-wider border-b border-gray-700/50 pb-3",children:"Course Highlights"}),u.jsx(Qe,{label:"Key Features",hint:"One feature per line (shown as checkmarks on course page)",children:u.jsx("textarea",{value:i.features,onChange:c("features"),rows:5,className:"field resize-none",placeholder:`Lifetime access
Certificate of completion
5 real-world projects
Doubt support
Mobile app access`})})]}),u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx("button",{type:"submit",disabled:e,className:"btn-primary py-3.5 px-8 text-sm",children:e?u.jsxs(u.Fragment,{children:[u.jsx(Qn,{size:16})," Publishing..."]}):"Publish Course"}),u.jsx("button",{type:"button",onClick:()=>t("/admin/courses"),className:"btn-ghost text-gray-500 py-3.5 px-6 text-sm border border-gray-700/50",children:"Cancel"})]})]})})})}function sP({course:t,onConfirm:e,onCancel:n,loading:r}){return u.jsx("div",{className:"fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/70 backdrop-blur-sm",children:u.jsxs("div",{className:"glass rounded-2xl w-full max-w-sm p-6 shadow-2xl",style:{boxShadow:"0 0 0 1px rgba(239,68,68,.15),0 25px 50px rgba(0,0,0,.5)"},children:[u.jsx("div",{className:"w-12 h-12 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center justify-center mb-4",children:u.jsx(SR,{className:"w-6 h-6 text-red-400"})}),u.jsx("h3",{className:"font-bold text-white text-lg mb-1",children:"Delete Course?"}),u.jsx("p",{className:"text-gray-500 text-sm mb-1",children:"This will permanently delete:"}),u.jsx("p",{className:"text-gray-300 text-sm font-semibold mb-5 line-clamp-2",children:t.title}),u.jsxs("div",{className:"flex gap-3",children:[u.jsx("button",{onClick:n,disabled:r,className:"btn-ghost flex-1 border border-gray-700/50 py-2.5 text-sm",children:"Cancel"}),u.jsx("button",{onClick:e,disabled:r,className:"btn-danger flex-1 py-2.5 text-sm bg-red-500/10",children:r?u.jsx(Qn,{size:15}):u.jsxs(u.Fragment,{children:[u.jsx(U_,{className:"w-4 h-4"})," Delete"]})})]})]})})}function iP(){const[t,e]=w.useState([]),[n,r]=w.useState(!0),[s,i]=w.useState(""),[o,a]=w.useState(null),[l,c]=w.useState(!1);w.useEffect(()=>{const f=Be(We,"courses");return tn(f,g=>{const _=g.val();e(_?Object.entries(_).map(([x,y])=>({id:x,...y})).sort((x,y)=>(y.createdAt||0)-(x.createdAt||0)):[]),r(!1)})},[]);const h=async()=>{if(o){c(!0);try{await g2(Be(We,`courses/${o.id}`)),Ae.success(`"${o.title}" deleted`),a(null)}catch{Ae.error("Delete failed. Try again.")}finally{c(!1)}}},d=t.filter(f=>{var m,g;return!s||((m=f.title)==null?void 0:m.toLowerCase().includes(s.toLowerCase()))||((g=f.category)==null?void 0:g.toLowerCase().includes(s.toLowerCase()))});return u.jsxs(Hi,{title:"All Courses",subtitle:`${t.length} course${t.length!==1?"s":""} published`,children:[o&&u.jsx(sP,{course:o,onConfirm:h,onCancel:()=>a(null),loading:l}),u.jsxs("div",{className:"flex items-center justify-between gap-4 mb-6 flex-wrap",children:[u.jsxs("div",{className:"relative",children:[u.jsx(nf,{className:"absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"}),u.jsx("input",{value:s,onChange:f=>i(f.target.value),className:"field pl-10 w-64",placeholder:"Search courses..."}),s&&u.jsx("button",{onClick:()=>i(""),className:"absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 cursor-pointer",children:u.jsx(ys,{className:"w-4 h-4"})})]}),u.jsxs(X,{to:"/admin/add-course",className:"btn-primary py-2.5 px-5 text-sm",children:[u.jsx(Jl,{className:"w-4 h-4"})," Add Course"]})]}),n?u.jsx("div",{className:"glass rounded-2xl py-16 flex justify-center",children:u.jsx(Qn,{size:28})}):d.length===0?u.jsxs("div",{className:"glass rounded-2xl py-20 text-center",children:[u.jsx(Ke,{className:"w-12 h-12 text-gray-700 mx-auto mb-4"}),u.jsx("p",{className:"text-gray-400 font-medium mb-1",children:t.length===0?"No courses yet":"No results found"}),t.length===0&&u.jsxs(X,{to:"/admin/add-course",className:"btn-primary py-2.5 px-5 text-sm mt-5 inline-flex",children:[u.jsx(Jl,{className:"w-4 h-4"})," Add First Course"]})]}):u.jsx("div",{className:"glass rounded-2xl overflow-hidden",children:u.jsx("div",{className:"overflow-x-auto",children:u.jsxs("table",{className:"w-full",children:[u.jsx("thead",{children:u.jsxs("tr",{className:"border-b border-gray-700/30",children:[u.jsx("th",{className:"tbl-head",children:"Course"}),u.jsx("th",{className:"tbl-head",children:"Category"}),u.jsx("th",{className:"tbl-head",children:"Price"}),u.jsx("th",{className:"tbl-head",children:"Stats"}),u.jsx("th",{className:"tbl-head",children:"Download"}),u.jsx("th",{className:"tbl-head",children:"Actions"})]})}),u.jsx("tbody",{children:d.map(f=>u.jsxs("tr",{className:"hover:bg-gray-800/20 transition-colors group",children:[u.jsx("td",{className:"tbl-cell",children:u.jsxs("div",{className:"flex items-center gap-3",children:[u.jsx("div",{className:"w-10 h-10 rounded-xl overflow-hidden bg-gray-800/60 border border-gray-700/50 flex-shrink-0",children:f.image?u.jsx("img",{src:f.image,alt:"",className:"w-full h-full object-cover",onError:m=>{m.target.style.display="none"}}):u.jsx("div",{className:"w-full h-full flex items-center justify-center",children:u.jsx(Ke,{className:"w-4 h-4 text-gray-600"})})}),u.jsxs("div",{children:[u.jsx("div",{className:"font-semibold text-gray-100 text-sm line-clamp-1 max-w-[200px]",children:f.title}),f.instructor&&u.jsx("div",{className:"text-gray-600 text-xs",children:f.instructor}),f.isNew&&u.jsx("span",{className:"text-[9px] font-black text-violet-400 uppercase tracking-wider",children:"NEW"})]})]})}),u.jsx("td",{className:"tbl-cell",children:u.jsx("span",{className:"text-xs text-teal-400 bg-teal-500/10 border border-teal-500/20 px-2 py-0.5 rounded-full font-medium",children:f.category||"—"})}),u.jsxs("td",{className:"tbl-cell",children:[u.jsxs("div",{className:"font-bold text-teal-400 text-sm",children:["₹",Number(f.price).toLocaleString("en-IN")]}),f.originalPrice&&u.jsxs("div",{className:"text-gray-600 text-xs line-through",children:["₹",Number(f.originalPrice).toLocaleString("en-IN")]})]}),u.jsx("td",{className:"tbl-cell",children:u.jsxs("div",{className:"space-y-0.5",children:[f.students!=null&&u.jsxs("div",{className:"flex items-center gap-1 text-xs text-gray-500",children:[u.jsx(Va,{className:"w-3 h-3"}),Number(f.students).toLocaleString("en-IN")]}),f.rating&&u.jsxs("div",{className:"flex items-center gap-1 text-xs text-yellow-400",children:[u.jsx(Wa,{className:"w-3 h-3 fill-yellow-400"}),f.rating]})]})}),u.jsx("td",{className:"tbl-cell",children:f.downloadLink?u.jsxs("a",{href:f.downloadLink,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1 text-xs text-teal-400 hover:text-teal-300 transition-colors",children:["View ",u.jsx(Ba,{className:"w-3 h-3"})]}):u.jsx("span",{className:"text-gray-700 text-xs",children:"—"})}),u.jsx("td",{className:"tbl-cell",children:u.jsxs("button",{onClick:()=>a(f),className:"btn-danger py-1.5 px-3 text-xs",children:[u.jsx(U_,{className:"w-3.5 h-3.5"})," Delete"]})})]},f.id))})]})})})]})}class lo{constructor(e=0,n="Network Error"){this.status=e,this.text=n}}const oP=()=>{if(!(typeof localStorage>"u"))return{get:t=>Promise.resolve(localStorage.getItem(t)),set:(t,e)=>Promise.resolve(localStorage.setItem(t,e)),remove:t=>Promise.resolve(localStorage.removeItem(t))}},Ee={origin:"https://api.emailjs.com",blockHeadless:!1,storageProvider:oP()},rf=t=>t?typeof t=="string"?{publicKey:t}:t.toString()==="[object Object]"?t:{}:{},lP=(t,e="https://api.emailjs.com")=>{if(!t)return;const n=rf(t);Ee.publicKey=n.publicKey,Ee.blockHeadless=n.blockHeadless,Ee.storageProvider=n.storageProvider,Ee.blockList=n.blockList,Ee.limitRate=n.limitRate,Ee.origin=n.origin||e},K_=async(t,e,n={})=>{const r=await fetch(Ee.origin+t,{method:"POST",headers:n,body:e}),s=await r.text(),i=new lo(r.status,s);if(r.ok)return i;throw i},q_=(t,e,n)=>{if(!t||typeof t!="string")throw"The public key is required. Visit https://dashboard.emailjs.com/admin/account";if(!e||typeof e!="string")throw"The service ID is required. Visit https://dashboard.emailjs.com/admin";if(!n||typeof n!="string")throw"The template ID is required. Visit https://dashboard.emailjs.com/admin/templates"},aP=t=>{if(t&&t.toString()!=="[object Object]")throw"The template params have to be the object. Visit https://www.emailjs.com/docs/sdk/send/"},Q_=t=>t.webdriver||!t.languages||t.languages.length===0,Y_=()=>new lo(451,"Unavailable For Headless Browser"),cP=(t,e)=>{if(!Array.isArray(t))throw"The BlockList list has to be an array";if(typeof e!="string")throw"The BlockList watchVariable has to be a string"},uP=t=>{var e;return!((e=t.list)!=null&&e.length)||!t.watchVariable},dP=(t,e)=>t instanceof FormData?t.get(e):t[e],X_=(t,e)=>{if(uP(t))return!1;cP(t.list,t.watchVariable);const n=dP(e,t.watchVariable);return typeof n!="string"?!1:t.list.includes(n)},J_=()=>new lo(403,"Forbidden"),hP=(t,e)=>{if(typeof t!="number"||t<0)throw"The LimitRate throttle has to be a positive number";if(e&&typeof e!="string")throw"The LimitRate ID has to be a non-empty string"},fP=async(t,e,n)=>{const r=Number(await n.get(t)||0);return e-Date.now()+r},Z_=async(t,e,n)=>{if(!e.throttle||!n)return!1;hP(e.throttle,e.id);const r=e.id||t;return await fP(r,e.throttle,n)>0?!0:(await n.set(r,Date.now().toString()),!1)},ex=()=>new lo(429,"Too Many Requests"),pP=async(t,e,n,r)=>{const s=rf(r),i=s.publicKey||Ee.publicKey,o=s.blockHeadless||Ee.blockHeadless,a=s.storageProvider||Ee.storageProvider,l={...Ee.blockList,...s.blockList},c={...Ee.limitRate,...s.limitRate};return o&&Q_(navigator)?Promise.reject(Y_()):(q_(i,t,e),aP(n),n&&X_(l,n)?Promise.reject(J_()):await Z_(location.pathname,c,a)?Promise.reject(ex()):K_("/api/v1.0/email/send",JSON.stringify({lib_version:"4.4.1",user_id:i,service_id:t,template_id:e,template_params:n}),{"Content-type":"application/json"}))},mP=t=>{if(!t||t.nodeName!=="FORM")throw"The 3rd parameter is expected to be the HTML form element or the style selector of the form"},gP=t=>typeof t=="string"?document.querySelector(t):t,vP=async(t,e,n,r)=>{const s=rf(r),i=s.publicKey||Ee.publicKey,o=s.blockHeadless||Ee.blockHeadless,a=Ee.storageProvider||s.storageProvider,l={...Ee.blockList,...s.blockList},c={...Ee.limitRate,...s.limitRate};if(o&&Q_(navigator))return Promise.reject(Y_());const h=gP(n);q_(i,t,e),mP(h);const d=new FormData(h);return X_(l,d)?Promise.reject(J_()):await Z_(location.pathname,c,a)?Promise.reject(ex()):(d.append("lib_version","4.4.1"),d.append("service_id",t),d.append("template_id",e),d.append("user_id",i),K_("/api/v1.0/email/send-form",d))},yP={init:lP,send:pP,sendForm:vP,EmailJSResponseStatus:lo},_P="YOUR_SERVICE_ID",xP="YOUR_TEMPLATE_ID",wP="YOUR_PUBLIC_KEY",EP=async({toEmail:t,toName:e,courseTitle:n,downloadLink:r})=>{try{return{success:!0,res:await yP.send(_P,xP,{to_name:e,to_email:t,course_title:n,download_link:r,from_name:"TechElite Academy"},wP)}}catch(s){return console.error("[EmailJS]",s),{success:!1,err:s}}},Gm={pending:{icon:Ps,label:"Pending",cls:"text-amber-400 bg-amber-400/10 border-amber-400/20"},approved:{icon:nn,label:"Approved",cls:"text-teal-400  bg-teal-400/10  border-teal-400/20"},rejected:{icon:$a,label:"Rejected",cls:"text-red-400   bg-red-400/10   border-red-400/20"}};function CP({status:t}){const e=Gm[t]||Gm.pending,n=e.icon;return u.jsxs("span",{className:`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${e.cls}`,children:[u.jsx(n,{className:"w-3.5 h-3.5 flex-shrink-0"}),e.label]})}function NP({order:t,onApprove:e,onReject:n,actionLoading:r}){var i;const s=r===t.id;return u.jsxs("tr",{className:"hover:bg-gray-800/20 transition-colors",children:[u.jsxs("td",{className:"tbl-cell",children:[u.jsx("div",{className:"font-medium text-gray-200 text-sm",children:t.userName}),u.jsx("div",{className:"text-gray-600 text-xs mt-0.5",children:t.userEmail})]}),u.jsxs("td",{className:"tbl-cell",children:[u.jsx("div",{className:"text-gray-300 text-sm font-medium max-w-[180px] truncate",children:t.courseTitle}),u.jsx("div",{className:"text-gray-600 text-xs font-mono mt-0.5",children:(i=t.courseId)==null?void 0:i.slice(-6).toUpperCase()})]}),u.jsx("td",{className:"tbl-cell text-xs whitespace-nowrap text-gray-500",children:t.createdAt?new Date(t.createdAt).toLocaleDateString("en-IN",{day:"2-digit",month:"short",year:"numeric"}):"—"}),u.jsx("td",{className:"tbl-cell",children:t.paymentScreenshot?u.jsxs("a",{href:t.paymentScreenshot,target:"_blank",rel:"noopener noreferrer",className:"inline-flex items-center gap-1 text-xs text-teal-400 hover:text-teal-300 font-medium transition-colors",children:["View ",u.jsx(Ba,{className:"w-3 h-3"})]}):u.jsx("span",{className:"text-gray-700 text-xs",children:"—"})}),u.jsx("td",{className:"tbl-cell",children:u.jsx(CP,{status:t.status})}),u.jsx("td",{className:"tbl-cell",children:t.status==="pending"?u.jsxs("div",{className:"flex items-center gap-2",children:[u.jsxs("button",{onClick:()=>e(t),disabled:!!r,className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-teal-500/10 border border-teal-500/20 text-teal-400 hover:bg-teal-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer",children:[s?u.jsx(Qn,{size:13}):u.jsx(nn,{className:"w-3.5 h-3.5"}),"Approve"]}),u.jsxs("button",{onClick:()=>n(t),disabled:!!r,className:"inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-red-500/10 border border-red-500/20 text-red-400 hover:bg-red-500/20 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer",children:[u.jsx($a,{className:"w-3.5 h-3.5"})," Reject"]})]}):u.jsx("span",{className:"text-gray-700 text-xs",children:"No action"})})]})}function SP(){const[t,e]=w.useState([]),[n,r]=w.useState({}),[s,i]=w.useState(!0),[o,a]=w.useState("all"),[l,c]=w.useState(""),[h,d]=w.useState(null);w.useEffect(()=>{let p=0;const E=()=>{p++,p>=2&&i(!1)},C=tn(Be(We,"orders"),N=>{const b=N.val();e(b?Object.entries(b).map(([D,j])=>({id:D,...j})).sort((D,j)=>(j.createdAt||0)-(D.createdAt||0)):[]),E()}),k=tn(Be(We,"courses"),N=>{const b=N.val();r(b||{}),E()});return()=>{C(),k()}},[]);const f=async p=>{d(p.id);try{const C=(n[p.courseId]||{}).downloadLink||"",k={};k[`orders/${p.id}/status`]="approved",k[`orders/${p.id}/approvedAt`]=Date.now(),k[`orders/${p.id}/downloadLink`]=C,k[`userCourses/${p.userEmail.replace(/\./g,"_")}/${p.courseId}`]={courseTitle:p.courseTitle,downloadLink:C,approvedAt:Date.now()},await Lm(Be(We),k),(await EP({toEmail:p.userEmail,toName:p.userName,courseTitle:p.courseTitle,downloadLink:C})).success?Ae.success(`Order approved! Email sent to ${p.userEmail}`):Ae.success("Order approved! (Email not configured — see utils/email.js)")}catch(E){Ae.error("Approval failed. Please try again."),console.error(E)}finally{d(null)}},m=async p=>{d(p.id);try{await Lm(Be(We,`orders/${p.id}`),{status:"rejected",rejectedAt:Date.now()}),Ae.error(`Order rejected for ${p.userName}`)}catch{Ae.error("Action failed. Please try again.")}finally{d(null)}},g=t.filter(p=>p.status==="pending").length,_=t.filter(p=>p.status==="approved").length,x=t.filter(p=>p.status==="rejected").length,y=t.filter(p=>{var k,N,b;const E=o==="all"||p.status===o,C=!l||((k=p.userName)==null?void 0:k.toLowerCase().includes(l.toLowerCase()))||((N=p.userEmail)==null?void 0:N.toLowerCase().includes(l.toLowerCase()))||((b=p.courseTitle)==null?void 0:b.toLowerCase().includes(l.toLowerCase()));return E&&C}),v=[{key:"all",label:"All",count:t.length},{key:"pending",label:"Pending",count:g},{key:"approved",label:"Approved",count:_},{key:"rejected",label:"Rejected",count:x}];return u.jsxs(Hi,{title:"Orders",subtitle:`${t.length} total order${t.length!==1?"s":""}`,children:[u.jsx("div",{className:"grid grid-cols-2 sm:grid-cols-4 gap-4 mb-7",children:[{label:"Total",val:t.length,cls:"text-gray-300"},{label:"Pending",val:g,cls:"text-amber-400"},{label:"Approved",val:_,cls:"text-teal-400"},{label:"Rejected",val:x,cls:"text-red-400"}].map(({label:p,val:E,cls:C})=>u.jsxs("div",{className:"glass rounded-xl p-4",children:[u.jsx("div",{className:`text-2xl font-black ${C}`,children:E}),u.jsx("div",{className:"text-xs text-gray-600 mt-0.5",children:p})]},p))}),u.jsxs("div",{className:"flex items-center gap-3 mb-5 flex-wrap",children:[u.jsxs("div",{className:"relative",children:[u.jsx(nf,{className:"absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 pointer-events-none"}),u.jsx("input",{value:l,onChange:p=>c(p.target.value),className:"field pl-10 w-56",placeholder:"Search student or course..."}),l&&u.jsx("button",{onClick:()=>c(""),className:"absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300 cursor-pointer",children:u.jsx(ys,{className:"w-4 h-4"})})]}),u.jsx("div",{className:"flex items-center gap-1.5 bg-gray-900/60 border border-gray-700/50 rounded-xl p-1",children:v.map(({key:p,label:E,count:C})=>u.jsxs("button",{onClick:()=>a(p),className:`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${o===p?"bg-teal-500/15 text-teal-300 border border-teal-500/20":"text-gray-500 hover:text-gray-200"}`,children:[E,u.jsx("span",{className:`rounded-full px-1.5 py-0.5 text-[10px] font-black ${o===p?"bg-teal-500/20 text-teal-300":"bg-gray-800/60 text-gray-600"}`,children:C})]},p))})]}),s?u.jsx("div",{className:"glass rounded-2xl py-16 flex justify-center",children:u.jsx(Qn,{size:28})}):y.length===0?u.jsxs("div",{className:"glass rounded-2xl py-20 text-center",children:[u.jsx(M_,{className:"w-12 h-12 text-gray-700 mx-auto mb-4"}),u.jsx("p",{className:"text-gray-500 text-sm",children:t.length===0?"No orders received yet":"No orders match filters"})]}):u.jsxs("div",{className:"glass rounded-2xl overflow-hidden",children:[u.jsx("div",{className:"overflow-x-auto",children:u.jsxs("table",{className:"w-full",children:[u.jsx("thead",{children:u.jsxs("tr",{className:"border-b border-gray-700/30",children:[u.jsx("th",{className:"tbl-head",children:"Student"}),u.jsx("th",{className:"tbl-head",children:"Course"}),u.jsx("th",{className:"tbl-head",children:"Date"}),u.jsx("th",{className:"tbl-head",children:"Screenshot"}),u.jsx("th",{className:"tbl-head",children:"Status"}),u.jsx("th",{className:"tbl-head",children:"Actions"})]})}),u.jsx("tbody",{children:y.map(p=>u.jsx(NP,{order:p,onApprove:f,onReject:m,actionLoading:h},p.id))})]})}),u.jsxs("div",{className:"px-6 py-3 border-t border-gray-700/30 text-xs text-gray-600",children:["Showing ",y.length," of ",t.length," orders"]})]})]})}function kP(){return u.jsxs(RE,{children:[u.jsx(NC,{position:"top-right",toastOptions:{duration:4e3,style:{background:"#1e293b",color:"#e2e8f0",border:"1px solid rgba(20,184,166,.2)",borderRadius:"12px",fontSize:"13px",fontWeight:500},success:{iconTheme:{primary:"#14b8a6",secondary:"#0b0f19"}},error:{iconTheme:{primary:"#ef4444",secondary:"#0b0f19"}}}}),u.jsx(bR,{}),u.jsxs(EE,{children:[u.jsx(Ct,{path:"/",element:u.jsx(PR,{})}),u.jsx(Ct,{path:"/courses",element:u.jsx(jR,{})}),u.jsx(Ct,{path:"/course/:id",element:u.jsx(qR,{})}),u.jsx(Ct,{path:"/login",element:u.jsx(XR,{})}),u.jsx(Ct,{path:"/my-orders",element:u.jsx(ZR,{})}),u.jsx(Ct,{path:"/admin",element:u.jsx(jo,{children:u.jsx(eP,{})})}),u.jsx(Ct,{path:"/admin/add-course",element:u.jsx(jo,{children:u.jsx(rP,{})})}),u.jsx(Ct,{path:"/admin/courses",element:u.jsx(jo,{children:u.jsx(iP,{})})}),u.jsx(Ct,{path:"/admin/orders",element:u.jsx(jo,{children:u.jsx(SP,{})})})]})]})}Mc.createRoot(document.getElementById("root")).render(u.jsx(Tr.StrictMode,{children:u.jsx(kP,{})}));
