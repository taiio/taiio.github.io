var e=Object.create,t=Object.defineProperty,n=Object.getOwnPropertyDescriptor,r=Object.getOwnPropertyNames,i=Object.getPrototypeOf,a=Object.prototype.hasOwnProperty,o=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t,t.exports),e=null),t.exports),s=(e,i,o,s)=>{if(i&&typeof i==`object`||typeof i==`function`)for(let c of r(i))!a.call(e,c)&&c!==o&&(s=n(i,c),t(e,c,{get:s&&s.get&&!s.configurable?s.get:()=>i[c],enumerable:!s||s.enumerable}));return e},c=(n,r,o)=>(o=n==null?{}:e(i(n)),s(r||!n||!n.__esModule||!a.call(n,`default`)?t(o,`default`,{value:n,enumerable:!0}):o,n));(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var l=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.portal`),r=Symbol.for(`react.fragment`),i=Symbol.for(`react.strict_mode`),a=Symbol.for(`react.profiler`),o=Symbol.for(`react.consumer`),s=Symbol.for(`react.context`),c=Symbol.for(`react.forward_ref`),l=Symbol.for(`react.suspense`),u=Symbol.for(`react.memo`),d=Symbol.for(`react.lazy`),f=Symbol.for(`react.activity`),p=Symbol.for(`react.view_transition`),m=Symbol.iterator;function h(e){return typeof e!=`object`||!e?null:(e=m&&e[m]||e[`@@iterator`],typeof e==`function`?e:null)}var g={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},_=Object.assign,v={};function y(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}y.prototype.isReactComponent={},y.prototype.setState=function(e,t){if(typeof e!=`object`&&typeof e!=`function`&&e!=null)throw Error(`takes an object of state variables to update or a function which returns an object of state variables.`);this.updater.enqueueSetState(this,e,t,`setState`)},y.prototype.forceUpdate=function(e){this.updater.enqueueForceUpdate(this,e,`forceUpdate`)};function b(){}b.prototype=y.prototype;function x(e,t,n){this.props=e,this.context=t,this.refs=v,this.updater=n||g}var ee=x.prototype=new b;ee.constructor=x,_(ee,y.prototype),ee.isPureReactComponent=!0;var te=Array.isArray;function ne(){}var S={H:null,A:null,T:null,S:null},re=Object.prototype.hasOwnProperty;function C(e,n,r){var i=r.ref;return{$$typeof:t,type:e,key:n,ref:i===void 0?null:i,props:r}}function ie(e,t){return C(e.type,t,e.props)}function ae(e){return typeof e==`object`&&!!e&&e.$$typeof===t}function w(e){var t={"=":`=0`,":":`=2`};return`$`+e.replace(/[=:]/g,function(e){return t[e]})}var oe=/\/+/g;function T(e,t){return typeof e==`object`&&e&&e.key!=null?w(``+e.key):t.toString(36)}function se(e){switch(e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason;default:switch(typeof e.status==`string`?e.then(ne,ne):(e.status=`pending`,e.then(function(t){e.status===`pending`&&(e.status=`fulfilled`,e.value=t)},function(t){e.status===`pending`&&(e.status=`rejected`,e.reason=t)})),e.status){case`fulfilled`:return e.value;case`rejected`:throw e.reason}}throw e}function E(e,r,i,a,o){var s=typeof e;(s===`undefined`||s===`boolean`)&&(e=null);var c=!1;if(e===null)c=!0;else switch(s){case`bigint`:case`string`:case`number`:c=!0;break;case`object`:switch(e.$$typeof){case t:case n:c=!0;break;case d:return c=e._init,E(c(e._payload),r,i,a,o)}}if(c)return o=o(e),c=a===``?`.`+T(e,0):a,te(o)?(i=``,c!=null&&(i=c.replace(oe,`$&/`)+`/`),E(o,r,i,``,function(e){return e})):o!=null&&(ae(o)&&(o=ie(o,i+(o.key==null||e&&e.key===o.key?``:(``+o.key).replace(oe,`$&/`)+`/`)+c)),r.push(o)),1;c=0;var l=a===``?`.`:a+`:`;if(te(e))for(var u=0;u<e.length;u++)a=e[u],s=l+T(a,u),c+=E(a,r,i,s,o);else if(u=h(e),typeof u==`function`)for(e=u.call(e),u=0;!(a=e.next()).done;)a=a.value,s=l+T(a,u++),c+=E(a,r,i,s,o);else if(s===`object`){if(typeof e.then==`function`)return E(se(e),r,i,a,o);throw r=String(e),Error(`Objects are not valid as a React child (found: `+(r===`[object Object]`?`object with keys {`+Object.keys(e).join(`, `)+`}`:r)+`). If you meant to render a collection of children, use an array instead.`)}return c}function D(e,t,n){if(e==null)return e;var r=[],i=0;return E(e,r,``,``,function(e){return t.call(n,e,i++)}),r}function ce(e){if(e._status===-1){var t=(0,e._result)();t.then(function(n){(e._status===0||e._status===-1)&&(e._status=1,e._result=n,t.status===void 0&&(t.status=`fulfilled`,t.value=n))},function(n){(e._status===0||e._status===-1)&&(e._status=2,e._result=n,t.status===void 0&&(t.status=`rejected`,t.reason=n))}),e._status===-1&&(e._status=0,e._result=t)}if(e._status===1)return e._result.default;throw e._result}var le=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)};function ue(e){var t=S.T,n={};n.types=t===null?null:t.types,S.T=n;try{var r=e(),i=S.S;i!==null&&i(n,r),typeof r==`object`&&r&&typeof r.then==`function`&&r.then(ne,le)}catch(e){le(e)}finally{t!==null&&n.types!==null&&(t.types=n.types),S.T=t}}function de(e){var t=S.T;if(t!==null){var n=t.types;n===null?t.types=[e]:n.indexOf(e)===-1&&n.push(e)}else ue(de.bind(null,e))}var fe={map:D,forEach:function(e,t,n){D(e,function(){t.apply(this,arguments)},n)},count:function(e){var t=0;return D(e,function(){t++}),t},toArray:function(e){return D(e,function(e){return e})||[]},only:function(e){if(!ae(e))throw Error(`React.Children.only expected to receive a single React element child.`);return e}};e.Activity=f,e.Children=fe,e.Component=y,e.Fragment=r,e.Profiler=a,e.PureComponent=x,e.StrictMode=i,e.Suspense=l,e.ViewTransition=p,e.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=S,e.__COMPILER_RUNTIME={__proto__:null,c:function(e){return S.H.useMemoCache(e)}},e.addTransitionType=de,e.cache=function(e){return function(){return e.apply(null,arguments)}},e.cacheSignal=function(){return null},e.cloneElement=function(e,t,n){if(e==null)throw Error(`The argument must be a React element, but you passed `+e+`.`);var r=_({},e.props),i=e.key;if(t!=null)for(a in t.key!==void 0&&(i=``+t.key),t)!re.call(t,a)||a===`key`||a===`__self`||a===`__source`||a===`ref`&&t.ref===void 0||(r[a]=t[a]);var a=arguments.length-2;if(a===1)r.children=n;else if(1<a){for(var o=Array(a),s=0;s<a;s++)o[s]=arguments[s+2];r.children=o}return C(e.type,i,r)},e.createContext=function(e){return e={$$typeof:s,_currentValue:e,_currentValue2:e,_threadCount:0,Provider:null,Consumer:null},e.Provider=e,e.Consumer={$$typeof:o,_context:e},e},e.createElement=function(e,t,n){var r,i={},a=null;if(t!=null)for(r in t.key!==void 0&&(a=``+t.key),t)re.call(t,r)&&r!==`key`&&r!==`__self`&&r!==`__source`&&(i[r]=t[r]);var o=arguments.length-2;if(o===1)i.children=n;else if(1<o){for(var s=Array(o),c=0;c<o;c++)s[c]=arguments[c+2];i.children=s}if(e&&e.defaultProps)for(r in o=e.defaultProps,o)i[r]===void 0&&(i[r]=o[r]);return C(e,a,i)},e.createRef=function(){return{current:null}},e.forwardRef=function(e){return{$$typeof:c,render:e}},e.isValidElement=ae,e.lazy=function(e){return{$$typeof:d,_payload:{_status:-1,_result:e},_init:ce}},e.memo=function(e,t){return{$$typeof:u,type:e,compare:t===void 0?null:t}},e.startTransition=ue,e.unstable_useCacheRefresh=function(){return S.H.useCacheRefresh()},e.use=function(e){return S.H.use(e)},e.useActionState=function(e,t,n){return S.H.useActionState(e,t,n)},e.useCallback=function(e,t){return S.H.useCallback(e,t)},e.useContext=function(e){return S.H.useContext(e)},e.useDebugValue=function(){},e.useDeferredValue=function(e,t){return S.H.useDeferredValue(e,t)},e.useEffect=function(e,t){return S.H.useEffect(e,t)},e.useEffectEvent=function(e){return S.H.useEffectEvent(e)},e.useId=function(){return S.H.useId()},e.useImperativeHandle=function(e,t,n){return S.H.useImperativeHandle(e,t,n)},e.useInsertionEffect=function(e,t){return S.H.useInsertionEffect(e,t)},e.useLayoutEffect=function(e,t){return S.H.useLayoutEffect(e,t)},e.useMemo=function(e,t){return S.H.useMemo(e,t)},e.useOptimistic=function(e,t){return S.H.useOptimistic(e,t)},e.useReducer=function(e,t,n){return S.H.useReducer(e,t,n)},e.useRef=function(e){return S.H.useRef(e)},e.useState=function(e){return S.H.useState(e)},e.useSyncExternalStore=function(e,t,n){return S.H.useSyncExternalStore(e,t,n)},e.useTransition=function(){return S.H.useTransition()},e.version=`19.3.1`})),u=o(((e,t)=>{t.exports=l()})),d=o((e=>{function t(e,t){var n=e.length;for(e.push(t);0<n;){var r=n-1>>>1,a=e[r];if(0<i(a,t))e[r]=t,e[n]=a,n=r;else break}}function n(e){return e.length===0?null:e[0]}function r(e){if(e.length===0)return null;var t=e[0],n=e.pop();if(n!==t){e[0]=n;for(var r=0,a=e.length,o=a>>>1;r<o;){var s=2*(r+1)-1,c=e[s],l=s+1,u=e[l];if(0>i(c,n))l<a&&0>i(u,c)?(e[r]=u,e[l]=n,r=l):(e[r]=c,e[s]=n,r=s);else if(l<a&&0>i(u,n))e[r]=u,e[l]=n,r=l;else break}}return t}function i(e,t){var n=e.sortIndex-t.sortIndex;return n===0?e.id-t.id:n}if(e.unstable_now=void 0,typeof performance==`object`&&typeof performance.now==`function`){var a=performance;e.unstable_now=function(){return a.now()}}else{var o=Date,s=o.now();e.unstable_now=function(){return o.now()-s}}var c=[],l=[],u=1,d=null,f=3,p=!1,m=!1,h=!1,g=!1,_=typeof setTimeout==`function`?setTimeout:null,v=typeof clearTimeout==`function`?clearTimeout:null,y=typeof setImmediate<`u`?setImmediate:null;function b(e){for(var i=n(l);i!==null;){if(i.callback===null)r(l);else if(i.startTime<=e)r(l),i.sortIndex=i.expirationTime,t(c,i);else break;i=n(l)}}function x(e){if(h=!1,b(e),!m){if(n(c)!==null)m=!0,ee||(ee=!0,ie());else{var t=n(l);t!==null&&oe(x,t.startTime-e)}}}var ee=!1,te=-1,ne=5,S=-1;function re(){return g?!0:!(e.unstable_now()-S<ne)}function C(){if(g=!1,ee){var t=e.unstable_now();S=t;var i=!0;try{e:{m=!1,h&&(h=!1,v(te),te=-1),p=!0;var a=f;try{t:{for(b(t),d=n(c);d!==null&&!(d.expirationTime>t&&re());){var o=d.callback;if(typeof o==`function`){d.callback=null,f=d.priorityLevel;var s=o(d.expirationTime<=t);if(t=e.unstable_now(),typeof s==`function`){d.callback=s,b(t),i=!0;break t}d===n(c)&&r(c),b(t)}else r(c);d=n(c)}if(d!==null)i=!0;else{var u=n(l);u!==null&&oe(x,u.startTime-t),i=!1}}break e}finally{d=null,f=a,p=!1}i=void 0}}finally{i?ie():ee=!1}}}var ie;if(typeof y==`function`)ie=function(){y(C)};else if(typeof MessageChannel<`u`){var ae=new MessageChannel,w=ae.port2;ae.port1.onmessage=C,ie=function(){w.postMessage(null)}}else ie=function(){_(C,0)};function oe(t,n){te=_(function(){t(e.unstable_now())},n)}e.unstable_IdlePriority=5,e.unstable_ImmediatePriority=1,e.unstable_LowPriority=4,e.unstable_NormalPriority=3,e.unstable_Profiling=null,e.unstable_UserBlockingPriority=2,e.unstable_cancelCallback=function(e){e.callback=null},e.unstable_forceFrameRate=function(e){0>e||125<e?console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`):ne=0<e?Math.floor(1e3/e):5},e.unstable_getCurrentPriorityLevel=function(){return f},e.unstable_next=function(e){switch(f){case 1:case 2:case 3:var t=3;break;default:t=f}var n=f;f=t;try{return e()}finally{f=n}},e.unstable_requestPaint=function(){g=!0},e.unstable_runWithPriority=function(e,t){switch(e){case 1:case 2:case 3:case 4:case 5:break;default:e=3}var n=f;f=e;try{return t()}finally{f=n}},e.unstable_scheduleCallback=function(r,i,a){var o=e.unstable_now();switch(typeof a==`object`&&a?(a=a.delay,a=typeof a==`number`&&0<a?o+a:o):a=o,r){case 1:var s=-1;break;case 2:s=250;break;case 5:s=0x3fffffff;break;case 4:s=1e4;break;default:s=5e3}return s=a+s,r={id:u++,callback:i,priorityLevel:r,startTime:a,expirationTime:s,sortIndex:-1},a>o?(r.sortIndex=a,t(l,r),n(c)===null&&r===n(l)&&(h?(v(te),te=-1):h=!0,oe(x,a-o))):(r.sortIndex=s,t(c,r),m||p||(m=!0,ee||(ee=!0,ie()))),r},e.unstable_shouldYield=re,e.unstable_wrapCallback=function(e){var t=f;return function(){var n=f;f=t;try{return e.apply(this,arguments)}finally{f=n}}}})),f=o(((e,t)=>{t.exports=d()})),p=o((e=>{var t=u();function n(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function r(){}var i={d:{f:r,r:function(){throw Error(n(522))},D:r,C:r,L:r,m:r,X:r,S:r,M:r},p:0,findDOMNode:null},a=Symbol.for(`react.portal`),o=Symbol.for(`react.recoverable`),s=Symbol.for(`react.optimistic_key`);function c(e,t,n){var r=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:a,key:r==null?null:r===s?s:``+r,children:e,containerInfo:t,implementation:n}}var l=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function d(e,t){if(e===`font`)return``;if(typeof t==`string`)return t===`use-credentials`?t:``}e.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=i,e.browser=function(e){return{$$typeof:o,_reason:e}},e.createPortal=function(e,t){var r=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!t||t.nodeType!==1&&t.nodeType!==9&&t.nodeType!==11)throw Error(n(299));return c(e,t,null,r)},e.flushSync=function(e){var t=l.T,n=i.p;try{if(l.T=null,i.p=2,e)return e()}finally{l.T=t,i.p=n,i.d.f()}},e.preconnect=function(e,t){typeof e==`string`&&(t?(t=t.crossOrigin,t=typeof t==`string`?t===`use-credentials`?t:``:void 0):t=null,i.d.C(e,t))},e.prefetchDNS=function(e){typeof e==`string`&&i.d.D(e)},e.preinit=function(e,t){if(typeof e==`string`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin),a=typeof t.integrity==`string`?t.integrity:void 0,o=typeof t.fetchPriority==`string`?t.fetchPriority:void 0;n===`style`?i.d.S(e,typeof t.precedence==`string`?t.precedence:void 0,{crossOrigin:r,integrity:a,fetchPriority:o}):n===`script`&&i.d.X(e,{crossOrigin:r,integrity:a,fetchPriority:o,nonce:typeof t.nonce==`string`?t.nonce:void 0})}},e.preinitModule=function(e,t){if(typeof e==`string`){if(typeof t==`object`&&t){if(t.as==null||t.as===`script`){var n=d(t.as,t.crossOrigin);i.d.M(e,{crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}}else t??i.d.M(e)}},e.preload=function(e,t){if(typeof e==`string`&&typeof t==`object`&&t&&typeof t.as==`string`){var n=t.as,r=d(n,t.crossOrigin);i.d.L(e,n,{crossOrigin:r,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,type:typeof t.type==`string`?t.type:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0,referrerPolicy:typeof t.referrerPolicy==`string`?t.referrerPolicy:void 0,imageSrcSet:typeof t.imageSrcSet==`string`?t.imageSrcSet:void 0,imageSizes:typeof t.imageSizes==`string`?t.imageSizes:void 0,media:typeof t.media==`string`?t.media:void 0})}},e.preloadModule=function(e,t){if(typeof e==`string`){if(t){var n=d(t.as,t.crossOrigin);i.d.m(e,{as:typeof t.as==`string`&&t.as!==`script`?t.as:void 0,crossOrigin:n,integrity:typeof t.integrity==`string`?t.integrity:void 0,nonce:typeof t.nonce==`string`?t.nonce:void 0,fetchPriority:typeof t.fetchPriority==`string`?t.fetchPriority:void 0})}else i.d.m(e)}},e.requestFormReset=function(e){i.d.r(e)},e.unstable_batchedUpdates=function(e,t){return e(t)},e.useFormState=function(e,t,n){return l.H.useFormState(e,t,n)},e.useFormStatus=function(){return l.H.useHostTransitionStatus()},e.version=`19.3.1`})),m=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=p()})),h=o((e=>{var t=f(),n=u(),r=m();function i(e){var t=`https://react.dev/errors/`+e;if(1<arguments.length){t+=`?args[]=`+encodeURIComponent(arguments[1]);for(var n=2;n<arguments.length;n++)t+=`&args[]=`+encodeURIComponent(arguments[n])}return`Minified React error #`+e+`; visit `+t+` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`}function a(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function o(e){for(var t=e,n=t;n&&!n.alternate;)t=n,t.flags&4098&&(e=t.return),n=t.return;for(;t.return;)t=t.return;return t.tag===3?e:null}function s(e){if(e.tag===13){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function c(e){if(e.tag===31){var t=e.memoizedState;if(t===null&&(e=e.alternate,e!==null&&(t=e.memoizedState)),t!==null)return t.dehydrated}return null}function l(e){if(o(e)!==e)throw Error(i(188))}function d(e){var t=e.alternate;if(!t){if(t=o(e),t===null)throw Error(i(188));return t===e?e:null}for(var n=e,r=t;;){var a=n.return;if(a===null)break;var s=a.alternate;if(s===null){if(r=a.return,r!==null){n=r;continue}break}if(a.child===s.child){for(s=a.child;s;){if(s===n)return l(a),e;if(s===r)return l(a),t;s=s.sibling}throw Error(i(188))}if(n.return!==r.return)n=a,r=s;else{for(var c=!1,u=a.child;u;){if(u===n){c=!0,n=a,r=s;break}if(u===r){c=!0,r=a,n=s;break}u=u.sibling}if(!c){for(u=s.child;u;){if(u===n){c=!0,n=s,r=a;break}if(u===r){c=!0,r=s,n=a;break}u=u.sibling}if(!c)throw Error(i(189))}}if(n.alternate!==r)throw Error(i(190))}if(n.tag!==3)throw Error(i(188));return n.stateNode.current===n?e:t}function p(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e;for(e=e.child;e!==null;){if(t=p(e),t!==null)return t;e=e.sibling}return null}function h(e,t,n,r,i,a){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&n(e,r,i,a)||(e.tag!==22||e.memoizedState===null)&&(t||e.tag!==5&&e.tag!==27)&&h(e.child,t,n,r,i,a))return!0;e=e.sibling}return!1}function g(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function _(e){var t=!1;for(e=e.return;e!==null&&(e.tag===4&&(t=!0),e.tag!==3&&e.tag!==5&&e.tag!==27);)e=e.return;return t}function v(e){var t=[null,null],n=g(e);return n===null||y(t,e,n.child,{foundSelf:!1}),t}function y(e,t,n,r){for(;n!==null;){if(n===t)r.foundSelf=!0;else if(n.tag===5||n.tag===27||n.tag===6){if(r.foundSelf)return e[1]=n,!0;e[0]=n}else if((n.tag!==22||n.memoizedState===null)&&y(e,t,n.child,r))return!0;n=n.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(i(559))}}var x=null,ee=null;function te(e,t,n){return e===n||e===t&&(x=e,!0)}function ne(e,t,n){return e===n?(ee=e,!1):e===t&&(ee!==null&&(x=e),!0)}function S(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function re(e,t,n){for(var r=0,i=e;i;i=n(i))r++;i=0;for(var a=t;a;a=n(a))i++;for(;0<r-i;)e=n(e),r--;for(;0<i-r;)t=n(t),i--;for(;r--;){if(e===t||t!==null&&e===t.alternate)return e;e=n(e),t=n(t)}return null}var C=Object.assign,ie=Symbol.for(`react.element`),ae=Symbol.for(`react.transitional.element`),w=Symbol.for(`react.portal`),oe=Symbol.for(`react.fragment`),T=Symbol.for(`react.strict_mode`),se=Symbol.for(`react.profiler`),E=Symbol.for(`react.consumer`),D=Symbol.for(`react.context`),ce=Symbol.for(`react.forward_ref`),le=Symbol.for(`react.suspense`),ue=Symbol.for(`react.suspense_list`),de=Symbol.for(`react.memo`),fe=Symbol.for(`react.lazy`),pe=Symbol.for(`react.activity`),me=Symbol.for(`react.legacy_hidden`),he=Symbol.for(`react.memo_cache_sentinel`),ge=Symbol.for(`react.view_transition`),_e=Symbol.for(`react.recoverable`),ve=Symbol.iterator;function ye(e){return typeof e!=`object`||!e?null:(e=ve&&e[ve]||e[`@@iterator`],typeof e==`function`?e:null)}var be=Symbol.for(`react.client.reference`);function xe(e){if(e==null)return null;if(typeof e==`function`)return e.$$typeof===be?null:e.displayName||e.name||null;if(typeof e==`string`)return e;switch(e){case oe:return`Fragment`;case se:return`Profiler`;case T:return`StrictMode`;case le:return`Suspense`;case ue:return`SuspenseList`;case pe:return`Activity`;case ge:return`ViewTransition`}if(typeof e==`object`)switch(e.$$typeof){case w:return`Portal`;case D:return e.displayName||`Context`;case E:return(e._context.displayName||`Context`)+`.Consumer`;case ce:var t=e.render;return e=e.displayName,e||=(e=t.displayName||t.name||``,e===``?`ForwardRef`:`ForwardRef(`+e+`)`),e;case de:return t=e.displayName||null,t===null?xe(e.type)||`Memo`:t;case fe:t=e._payload,e=e._init;try{return xe(e(t))}catch{}}return null}var Se=Array.isArray,O=n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,k=r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,Ce={pending:!1,data:null,method:null,action:null},we=[],Te=-1;function Ee(e){return{current:e}}function A(e){0>Te||(e.current=we[Te],we[Te]=null,Te--)}function j(e,t){Te++,we[Te]=e.current,e.current=t}var De=Ee(null),Oe=Ee(null),ke=Ee(null),Ae=Ee(null);function je(e,t){switch(j(ke,t),j(Oe,e),j(De,null),t.nodeType){case 9:case 11:e=(e=t.documentElement)&&(e=e.namespaceURI)?up(e):0;break;default:if(e=t.tagName,t=t.namespaceURI)t=up(t),e=dp(t,e);else switch(e){case`svg`:e=1;break;case`math`:e=2;break;default:e=0}}A(De),j(De,e)}function Me(){A(De),A(Oe),A(ke)}function Ne(e){var t=e.memoizedState;t!==null&&(sh._currentValue=t.memoizedState,j(Ae,e)),t=De.current;var n=dp(t,e.type);t!==n&&(j(Oe,e),j(De,n))}function Pe(e){Oe.current===e&&(A(De),A(Oe)),Ae.current===e&&(A(Ae),sh._currentValue=Ce)}var Fe,M;function Ie(e){if(Fe===void 0)try{throw Error()}catch(e){var t=e.stack.trim().match(/\n( *(at )?)/);Fe=t&&t[1]||``,M=-1<e.stack.indexOf(`
    at`)?` (<anonymous>)`:-1<e.stack.indexOf(`@`)?`@unknown:0:0`:``}return`
`+Fe+e+M}var Le=!1;function Re(e,t){if(!e||Le)return``;Le=!0;var n=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(t){var n=function(){throw Error()};if(Object.defineProperty(n.prototype,"props",{set:function(){throw Error()}}),typeof Reflect==`object`&&Reflect.construct){try{Reflect.construct(n,[])}catch(e){var r=e}Reflect.construct(e,[],n)}else{try{n.call()}catch(e){r=e}n=!1;try{var i=Object.getOwnPropertyDescriptor(e.prototype,`props`);Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),n=!0,new e}finally{n&&(i===void 0?delete e.prototype.props:Object.defineProperty(e.prototype,"props",i))}}}else{try{throw Error()}catch(e){r=e}(n=e())&&typeof n.catch==`function`&&n.catch(function(){})}}catch(e){if(e&&r&&typeof e.stack==`string`)return[e.stack,r.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName=`DetermineComponentFrameRoot`;var i=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,`name`);i&&i.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:`DetermineComponentFrameRoot`});var a=r.DetermineComponentFrameRoot(),o=a[0],s=a[1];if(o&&s){var c=o.split(`
`),l=s.split(`
`);for(i=r=0;r<c.length&&!c[r].includes(`DetermineComponentFrameRoot`);)r++;for(;i<l.length&&!l[i].includes(`DetermineComponentFrameRoot`);)i++;if(r===c.length||i===l.length)for(r=c.length-1,i=l.length-1;1<=r&&0<=i&&c[r]!==l[i];)i--;for(;1<=r&&0<=i;r--,i--)if(c[r]!==l[i]){if(r!==1||i!==1)do if(r--,i--,0>i||c[r]!==l[i]){var u=`
`+c[r].replace(` at new `,` at `);return e.displayName&&u.includes(`<anonymous>`)&&(u=u.replace(`<anonymous>`,e.displayName)),u}while(1<=r&&0<=i);break}}}finally{Le=!1,Error.prepareStackTrace=n}return(n=e?e.displayName||e.name:``)?Ie(n):``}function ze(e,t){switch(e.tag){case 26:case 27:case 5:return Ie(e.type);case 16:return Ie(`Lazy`);case 13:return e.child!==t&&t!==null?Ie(`Suspense Fallback`):Ie(`Suspense`);case 19:return Ie(`SuspenseList`);case 0:case 15:return Re(e.type,!1);case 11:return Re(e.type.render,!1);case 1:return Re(e.type,!0);case 31:return Ie(`Activity`);case 30:return Ie(`ViewTransition`);default:return``}}function Be(e){try{var t=``,n=null;do t+=ze(e,n),n=e,e=e.return;while(e);return t}catch(e){return`
Error generating stack: `+e.message+`
`+e.stack}}var Ve=Object.prototype.hasOwnProperty,He=t.unstable_scheduleCallback,Ue=t.unstable_cancelCallback,We=t.unstable_shouldYield,Ge=t.unstable_requestPaint,Ke=t.unstable_now,qe=t.unstable_getCurrentPriorityLevel,Je=t.unstable_ImmediatePriority,Ye=t.unstable_UserBlockingPriority,Xe=t.unstable_NormalPriority,Ze=t.unstable_LowPriority,Qe=t.unstable_IdlePriority,$e=t.log,et=t.unstable_setDisableYieldValue,tt=null,nt=null;function rt(e){if(typeof $e==`function`&&et(e),nt&&typeof nt.setStrictMode==`function`)try{nt.setStrictMode(tt,e)}catch{}}var it=Math.clz32?Math.clz32:st,at=Math.log,ot=Math.LN2;function st(e){return e>>>=0,e===0?32:31-(at(e)/ot|0)|0}var ct=256,lt=262144,N=4194304;function ut(e){var t=e&42;if(t!==0)return t;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 0x8000000:return 0x8000000;case 268435456:return 268435456;case 536870912:return 536870912;case 0x40000000:return 0;default:return e}}function dt(e,t,n){var r=e.pendingLanes;if(r===0)return 0;var i=0,a=e.suspendedLanes,o=e.pingedLanes;e=e.warmLanes;var s=r&0x7ffffff;return s===0?(s=r&~a,s===0?o===0?n||(n=r&~e,n!==0&&(i=ut(n))):i=ut(o):i=ut(s)):(r=s&~a,r===0?(o&=s,o===0?n||(n=s&~e,n!==0&&(i=ut(n))):i=ut(o)):i=ut(r)),i===0?0:t!==0&&t!==i&&(t&a)===0&&(a=i&-i,n=t&-t,a>=n||a===32&&n&4194048)?t:i}function P(e,t){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&t)===0}function ft(e,t){t&8&&(t|=t&32);var n=e.entangledLanes;if(n!==0)for(e=e.entanglements,n&=t;0<n;){var r=31-it(n),i=1<<r;t|=e[r],n&=~i}return t}function pt(e,t){switch(e){case 1:case 2:case 4:case 8:case 64:return t+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return t+5e3;default:return-1}}function mt(){var e=N;return N<<=1,!(N&62914560)&&(N=4194304),e}function ht(e){for(var t=[],n=0;31>n;n++)t.push(e);return t}function gt(e,t){e.pendingLanes|=t,t!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function _t(e,t,n,r,i,a){var o=e.pendingLanes;e.pendingLanes=n,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=n,e.entangledLanes&=n,e.errorRecoveryDisabledLanes&=n,e.shellSuspendCounter=0;var s=e.entanglements,c=e.expirationTimes,l=e.hiddenUpdates;for(n=o&~n;0<n;){var u=31-it(n),d=1<<u;s[u]=0,c[u]=-1;var f=l[u];if(f!==null)for(l[u]=null,u=0;u<f.length;u++){var p=f[u];p!==null&&(p.lane&=-536870913)}n&=~d}r!==0&&vt(e,r,0),a!==0&&i===0&&e.tag!==0&&(e.suspendedLanes|=a&~(o&~t))}function vt(e,t,n){e.pendingLanes|=t,e.suspendedLanes&=~t;var r=31-it(t);e.entangledLanes|=t,e.entanglements[r]=e.entanglements[r]|0x40000000|n&261930}function yt(e,t){var n=e.entangledLanes|=t;for(e=e.entanglements;n;){var r=31-it(n),i=1<<r;i&t|e[r]&t&&(e[r]|=t),n&=~i}}function bt(e,t){var n=t&-t;return n=n&42?1:xt(n),(n&(e.suspendedLanes|t))===0?n:0}function xt(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=0x8000000;break;default:e=0}return e}function St(e){return e&=-e,2<e?8<e?e&0x7ffffff?32:268435456:8:2}function Ct(){var e=k.p;return e===0?(e=window.event,e===void 0?32:Ch(e.type)):e}function wt(e,t){var n=k.p;try{return k.p=e,t()}finally{k.p=n}}var Tt=Math.random().toString(36).slice(2),Et=`__reactFiber$`+Tt,Dt=`__reactProps$`+Tt,Ot=`__reactContainer$`+Tt,kt=`__reactEvents$`+Tt,At=`__reactListeners$`+Tt,jt=`__reactHandles$`+Tt,Mt=`__reactResources$`+Tt,Nt=`__reactMarker$`+Tt,Pt=`__reactLoad$`+Tt;function Ft(e){delete e[Et],delete e[Dt],delete e[At],delete e[jt]}function It(e){var t;if(t=e[Et])return t;for(var n=e.parentNode;n;){if(t=n[Ot]||n[Et]){if(n=t.alternate,t.child!==null||n!==null&&n.child!==null)for(e=fm(e);e!==null;){if(n=e[Et])return n;e=fm(e)}return t}e=n,n=e.parentNode}return null}function Lt(e){if(e=e[Et]||e[Ot]){var t=e.tag;if(t===5||t===6||t===13||t===31||t===26||t===27||t===3)return e}return null}function Rt(e){var t=e.tag;if(t===5||t===26||t===27||t===6)return e.stateNode;throw Error(i(33))}function zt(e){var t=e[Mt];return t||=e[Mt]={hoistableStyles:new Map,hoistableScripts:new Map},t}function Bt(e){e[Nt]=!0}function Vt(e){e[Pt]=void 0}var Ht=new Set,Ut={};function Wt(e,t){Gt(e,t),Gt(e+`Capture`,t)}function Gt(e,t){for(Ut[e]=t,e=0;e<t.length;e++)Ht.add(t[e])}var Kt=RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`),qt={},Jt={};function Yt(e){return Ve.call(Jt,e)?!0:Ve.call(qt,e)?!1:Kt.test(e)?Jt[e]=!0:(qt[e]=!0,!1)}var F=!1;function Xt(){var e=F;return F=!1,e}function Zt(e,t,n){if(Yt(t)){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:e.removeAttribute(t);return;case`boolean`:var r=t.toLowerCase().slice(0,5);if(r!==`data-`&&r!==`aria-`){e.removeAttribute(t);return}}e.setAttribute(t,n)}}}function Qt(e,t,n){if(n===null)e.removeAttribute(t);else{switch(typeof n){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(t);return}e.setAttribute(t,n)}}function $t(e,t,n,r){if(r===null)e.removeAttribute(n);else{switch(typeof r){case`undefined`:case`function`:case`symbol`:case`boolean`:e.removeAttribute(n);return}e.setAttributeNS(t,n,r)}}function en(e){switch(typeof e){case`bigint`:case`boolean`:case`number`:case`string`:case`undefined`:case`object`:return e;default:return``}}function tn(e){var t=e.type;return(e=e.nodeName)&&e.toLowerCase()===`input`&&(t===`checkbox`||t===`radio`)}function nn(e,t,n){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,t);if(!e.hasOwnProperty(t)&&r!==void 0&&typeof r.get==`function`&&typeof r.set==`function`){var i=r.get,a=r.set;return Object.defineProperty(e,t,{configurable:!0,get:function(){return i.call(this)},set:function(e){n=``+e,a.call(this,e)}}),Object.defineProperty(e,t,{enumerable:r.enumerable}),{getValue:function(){return n},setValue:function(e){n=``+e},stopTracking:function(){e._valueTracker=null,delete e[t]}}}}function rn(e){if(!e._valueTracker){var t=tn(e)?`checked`:`value`;e._valueTracker=nn(e,t,``+e[t])}}function an(e){if(!e)return!1;var t=e._valueTracker;if(!t)return!0;var n=t.getValue(),r=``;return e&&(r=tn(e)?e.checked?`true`:`false`:e.value),e=r,e!==n&&(t.setValue(e),!0)}var on=/[\n"\\]/g;function sn(e){return e.replace(on,function(e){return`\\`+e.charCodeAt(0).toString(16)+` `})}function cn(e,t,n,r,i,a,o,s){e.name=``,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`?e.type=o:e.removeAttribute(`type`),t==null?o!==`submit`&&o!==`reset`||e.removeAttribute(`value`):o===`number`?(t===0&&e.value===``||e.value!=t)&&(e.value=``+en(t)):e.value!==``+en(t)&&(e.value=``+en(t)),t==null?n==null?r!=null&&e.removeAttribute(`value`):un(e,en(n)):o===`number`&&e.value==t?un(e,en(e.value)):un(e,en(t)),i==null&&a!=null&&(e.defaultChecked=!!a),i!=null&&(e.checked=i&&typeof i!=`function`&&typeof i!=`symbol`),s!=null&&typeof s!=`function`&&typeof s!=`symbol`&&typeof s!=`boolean`?e.name=``+en(s):e.removeAttribute(`name`)}function ln(e,t,n,r,i,a,o,s){if(a!=null&&typeof a!=`function`&&typeof a!=`symbol`&&typeof a!=`boolean`&&(e.type=a),t!=null||n!=null){if(!(a!==`submit`&&a!==`reset`||t!=null)){rn(e);return}n=n==null?``:``+en(n),t=t==null?n:``+en(t),s||t===e.value||(e.value=t),e.defaultValue=t}r??=i,r=typeof r!=`function`&&typeof r!=`symbol`&&!!r,e.checked=s?e.checked:!!r,e.defaultChecked=!!r,o!=null&&typeof o!=`function`&&typeof o!=`symbol`&&typeof o!=`boolean`&&(e.name=o),rn(e)}function un(e,t){e.defaultValue!==``+t&&(e.defaultValue=``+t)}function dn(e,t,n,r){if(e=e.options,t){t={};for(var i=0;i<n.length;i++)t[`$`+n[i]]=!0;for(n=0;n<e.length;n++)i=t.hasOwnProperty(`$`+e[n].value),e[n].selected!==i&&(e[n].selected=i),i&&r&&(e[n].defaultSelected=!0)}else{for(n=``+en(n),t=null,i=0;i<e.length;i++){if(e[i].value===n){e[i].selected=!0,r&&(e[i].defaultSelected=!0);return}t!==null||e[i].disabled||(t=e[i])}t!==null&&(t.selected=!0)}}function fn(e,t,n){t!=null&&(t=``+en(t),t!==e.value&&(e.value=t),n==null)?e.defaultValue!==t&&(e.defaultValue=t):e.defaultValue=n==null?``:``+en(n)}function pn(e,t,n,r){if(t==null){if(r!=null){if(n!=null)throw Error(i(92));if(Se(r)){if(1<r.length)throw Error(i(93));r=r[0]}n=r}n??=``,t=n}n=en(t),e.defaultValue=n,r=e.textContent,r===n&&r!==``&&r!==null&&(e.value=r),rn(e)}function mn(e,t){if(t){var n=e.firstChild;if(n&&n===e.lastChild&&n.nodeType===3){n.nodeValue=t;return}}e.textContent=t}var hn=new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));function gn(e,t,n){var r=t.indexOf(`--`)===0;n==null||typeof n==`boolean`||n===``?r?e.setProperty(t,``):t===`float`?e.cssFloat=``:e[t]=``:r?e.setProperty(t,n):typeof n!=`number`||n===0||hn.has(t)?t===`float`?e.cssFloat=n:e[t]=(``+n).trim():e[t]=n+`px`}function _n(e,t,n){if(t!=null&&typeof t!=`object`)throw Error(i(62));if(e=e.style,n!=null){for(var r in n)!n.hasOwnProperty(r)||t!=null&&t.hasOwnProperty(r)||(r.indexOf(`--`)===0?e.setProperty(r,``):r===`float`?e.cssFloat=``:e[r]=``,F=!0);for(var a in t)r=t[a],t.hasOwnProperty(a)&&n[a]!==r&&(gn(e,a,r),F=!0)}else for(var o in t)t.hasOwnProperty(o)&&gn(e,o,t[o])}function vn(e){if(e.indexOf(`-`)===-1)return!1;switch(e){case`annotation-xml`:case`color-profile`:case`font-face`:case`font-face-src`:case`font-face-uri`:case`font-face-format`:case`font-face-name`:case`missing-glyph`:return!1;default:return!0}}var yn=new Map([[`acceptCharset`,`accept-charset`],[`htmlFor`,`for`],[`httpEquiv`,`http-equiv`],[`crossOrigin`,`crossorigin`],[`accentHeight`,`accent-height`],[`alignmentBaseline`,`alignment-baseline`],[`arabicForm`,`arabic-form`],[`baselineShift`,`baseline-shift`],[`capHeight`,`cap-height`],[`clipPath`,`clip-path`],[`clipRule`,`clip-rule`],[`colorInterpolation`,`color-interpolation`],[`colorInterpolationFilters`,`color-interpolation-filters`],[`colorProfile`,`color-profile`],[`colorRendering`,`color-rendering`],[`dominantBaseline`,`dominant-baseline`],[`enableBackground`,`enable-background`],[`fillOpacity`,`fill-opacity`],[`fillRule`,`fill-rule`],[`floodColor`,`flood-color`],[`floodOpacity`,`flood-opacity`],[`fontFamily`,`font-family`],[`fontSize`,`font-size`],[`fontSizeAdjust`,`font-size-adjust`],[`fontStretch`,`font-stretch`],[`fontStyle`,`font-style`],[`fontVariant`,`font-variant`],[`fontWeight`,`font-weight`],[`glyphName`,`glyph-name`],[`glyphOrientationHorizontal`,`glyph-orientation-horizontal`],[`glyphOrientationVertical`,`glyph-orientation-vertical`],[`horizAdvX`,`horiz-adv-x`],[`horizOriginX`,`horiz-origin-x`],[`imageRendering`,`image-rendering`],[`letterSpacing`,`letter-spacing`],[`lightingColor`,`lighting-color`],[`markerEnd`,`marker-end`],[`markerMid`,`marker-mid`],[`markerStart`,`marker-start`],[`maskType`,`mask-type`],[`overlinePosition`,`overline-position`],[`overlineThickness`,`overline-thickness`],[`paintOrder`,`paint-order`],[`panose-1`,`panose-1`],[`pointerEvents`,`pointer-events`],[`renderingIntent`,`rendering-intent`],[`shapeRendering`,`shape-rendering`],[`stopColor`,`stop-color`],[`stopOpacity`,`stop-opacity`],[`strikethroughPosition`,`strikethrough-position`],[`strikethroughThickness`,`strikethrough-thickness`],[`strokeDasharray`,`stroke-dasharray`],[`strokeDashoffset`,`stroke-dashoffset`],[`strokeLinecap`,`stroke-linecap`],[`strokeLinejoin`,`stroke-linejoin`],[`strokeMiterlimit`,`stroke-miterlimit`],[`strokeOpacity`,`stroke-opacity`],[`strokeWidth`,`stroke-width`],[`textAnchor`,`text-anchor`],[`textDecoration`,`text-decoration`],[`textRendering`,`text-rendering`],[`transformOrigin`,`transform-origin`],[`underlinePosition`,`underline-position`],[`underlineThickness`,`underline-thickness`],[`unicodeBidi`,`unicode-bidi`],[`unicodeRange`,`unicode-range`],[`unitsPerEm`,`units-per-em`],[`vAlphabetic`,`v-alphabetic`],[`vHanging`,`v-hanging`],[`vIdeographic`,`v-ideographic`],[`vMathematical`,`v-mathematical`],[`vectorEffect`,`vector-effect`],[`vertAdvY`,`vert-adv-y`],[`vertOriginX`,`vert-origin-x`],[`vertOriginY`,`vert-origin-y`],[`wordSpacing`,`word-spacing`],[`writingMode`,`writing-mode`],[`xmlnsXlink`,`xmlns:xlink`],[`xHeight`,`x-height`]]),bn=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function xn(e){return bn.test(``+e)?`javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')`:e}function Sn(){}var Cn=null;function wn(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Tn=null,En=null;function Dn(e){var t=Lt(e);if(t&&(e=t.stateNode)){var n=e[Dt]||null;switch(e=t.stateNode,t.type){case`input`:if(cn(e,n.value,n.defaultValue,n.defaultValue,n.checked,n.defaultChecked,n.type,n.name),t=n.name,n.type===`radio`&&t!=null){for(n=e;n.parentNode;)n=n.parentNode;for(n=n.querySelectorAll(`input[name="`+sn(``+t)+`"][type="radio"]`),t=0;t<n.length;t++){var r=n[t];if(r!==e&&r.form===e.form){var a=r[Dt]||null;if(!a)throw Error(i(90));cn(r,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name)}}for(t=0;t<n.length;t++)r=n[t],r.form===e.form&&an(r)}break;case`textarea`:fn(e,n.value,n.defaultValue);break;case`select`:t=n.value,t!=null&&dn(e,!!n.multiple,t,!1)}}}var On=!1;function kn(e,t,n){if(On)return e(t,n);On=!0;try{return e(t)}finally{if(On=!1,(Tn!==null||En!==null)&&(zd(),Tn&&(t=Tn,e=En,En=Tn=null,Dn(t),e)))for(t=0;t<e.length;t++)Dn(e[t])}}function An(e,t){var n=e.stateNode;if(n===null)return null;var r=n[Dt]||null;if(r===null)return null;switch(n=r[t],t){case`onClick`:case`onClickCapture`:case`onDoubleClick`:case`onDoubleClickCapture`:case`onMouseDown`:case`onMouseDownCapture`:case`onMouseMove`:case`onMouseMoveCapture`:case`onMouseUp`:case`onMouseUpCapture`:case`onMouseEnter`:(r=!r.disabled)||(e=e.type,r=e!==`button`&&e!==`input`&&e!==`select`&&e!==`textarea`),e=!r;break;default:e=!1}if(e)return null;if(n&&typeof n!=`function`)throw Error(i(231,t,typeof n));return n}var jn=typeof window<`u`&&window.document!==void 0&&window.document.createElement!==void 0,Mn=!1;if(jn)try{var Nn={};Object.defineProperty(Nn,"passive",{get:function(){Mn=!0}}),window.addEventListener(`test`,Nn,Nn),window.removeEventListener(`test`,Nn,Nn)}catch{Mn=!1}var Pn=null,Fn=null,In=null;function Ln(){if(In)return In;var e,t=Fn,n=t.length,r,i=`value`in Pn?Pn.value:Pn.textContent,a=i.length;for(e=0;e<n&&t[e]===i[e];e++);var o=n-e;for(r=1;r<=o&&t[n-r]===i[a-r];r++);return In=i.slice(e,1<r?1-r:void 0)}function Rn(e){var t=e.keyCode;return`charCode`in e?(e=e.charCode,e===0&&t===13&&(e=13)):e=t,e===10&&(e=13),32<=e||e===13?e:0}function zn(){return!0}function Bn(){return!1}function I(e){function t(t,n,r,i,a){for(var o in this._reactName=t,this._targetInst=r,this.type=n,this.nativeEvent=i,this.target=a,this.currentTarget=null,e)e.hasOwnProperty(o)&&(t=e[o],this[o]=t?t(i):i[o]);return this.isDefaultPrevented=(i.defaultPrevented==null?!1===i.returnValue:i.defaultPrevented)?zn:Bn,this.isPropagationStopped=Bn,this}return C(t.prototype,{preventDefault:function(){this.defaultPrevented=!0;var e=this.nativeEvent;e&&(e.preventDefault?e.preventDefault():typeof e.returnValue!=`unknown`&&(e.returnValue=!1),this.isDefaultPrevented=zn)},stopPropagation:function(){var e=this.nativeEvent;e&&(e.stopPropagation?e.stopPropagation():typeof e.cancelBubble!=`unknown`&&(e.cancelBubble=!0),this.isPropagationStopped=zn)},persist:function(){},isPersistent:zn}),t}var Vn={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Hn=I(Vn),Un=C({},Vn,{view:0,detail:0}),Wn=I(Un),Gn,Kn,qn,Jn=C({},Un,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ar,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return`movementX`in e?e.movementX:(e!==qn&&(qn&&e.type===`mousemove`?(Gn=e.screenX-qn.screenX,Kn=e.screenY-qn.screenY):Kn=Gn=0,qn=e),Gn)},movementY:function(e){return`movementY`in e?e.movementY:Kn}}),Yn=I(Jn),Xn=I(C({},Jn,{dataTransfer:0})),Zn=I(C({},Un,{relatedTarget:0})),Qn=I(C({},Vn,{animationName:0,elapsedTime:0,pseudoElement:0})),$n=I(C({},Vn,{clipboardData:function(e){return`clipboardData`in e?e.clipboardData:window.clipboardData}})),er=I(C({},Vn,{data:0})),tr={Esc:`Escape`,Spacebar:` `,Left:`ArrowLeft`,Up:`ArrowUp`,Right:`ArrowRight`,Down:`ArrowDown`,Del:`Delete`,Win:`OS`,Menu:`ContextMenu`,Apps:`ContextMenu`,Scroll:`ScrollLock`,MozPrintableKey:`Unidentified`},nr={8:`Backspace`,9:`Tab`,12:`Clear`,13:`Enter`,16:`Shift`,17:`Control`,18:`Alt`,19:`Pause`,20:`CapsLock`,27:`Escape`,32:` `,33:`PageUp`,34:`PageDown`,35:`End`,36:`Home`,37:`ArrowLeft`,38:`ArrowUp`,39:`ArrowRight`,40:`ArrowDown`,45:`Insert`,46:`Delete`,112:`F1`,113:`F2`,114:`F3`,115:`F4`,116:`F5`,117:`F6`,118:`F7`,119:`F8`,120:`F9`,121:`F10`,122:`F11`,123:`F12`,144:`NumLock`,145:`ScrollLock`,224:`Meta`},rr={Alt:`altKey`,Control:`ctrlKey`,Meta:`metaKey`,Shift:`shiftKey`};function ir(e){var t=this.nativeEvent;return t.getModifierState?t.getModifierState(e):(e=rr[e])?!!t[e]:!1}function ar(){return ir}var or=I(C({},Un,{key:function(e){if(e.key){var t=tr[e.key]||e.key;if(t!==`Unidentified`)return t}return e.type===`keypress`?(e=Rn(e),e===13?`Enter`:String.fromCharCode(e)):e.type===`keydown`||e.type===`keyup`?nr[e.keyCode]||`Unidentified`:``},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ar,charCode:function(e){return e.type===`keypress`?Rn(e):0},keyCode:function(e){return e.type===`keydown`||e.type===`keyup`?e.keyCode:0},which:function(e){return e.type===`keypress`?Rn(e):e.type===`keydown`||e.type===`keyup`?e.keyCode:0}})),sr=I(C({},Jn,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0})),cr=I(C({},Vn,{submitter:0})),lr=I(C({},Un,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ar})),ur=I(C({},Vn,{propertyName:0,elapsedTime:0,pseudoElement:0})),dr=I(C({},Jn,{deltaX:function(e){return`deltaX`in e?e.deltaX:`wheelDeltaX`in e?-e.wheelDeltaX:0},deltaY:function(e){return`deltaY`in e?e.deltaY:`wheelDeltaY`in e?-e.wheelDeltaY:`wheelDelta`in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0})),fr=I(C({},Vn,{newState:0,oldState:0,source:0})),L=[9,13,27,32],pr=jn&&`CompositionEvent`in window,mr=null;jn&&`documentMode`in document&&(mr=document.documentMode);var hr=jn&&`TextEvent`in window&&!mr,gr=jn&&(!pr||mr&&8<mr&&11>=mr),_r=` `,vr=!1;function yr(e,t){switch(e){case`keyup`:return L.indexOf(t.keyCode)!==-1;case`keydown`:return t.keyCode!==229;case`keypress`:case`mousedown`:case`focusout`:return!0;default:return!1}}function br(e){return e=e.detail,typeof e==`object`&&`data`in e?e.data:null}var xr=!1;function Sr(e,t){switch(e){case`compositionend`:return br(t);case`keypress`:return t.which===32?(vr=!0,_r):null;case`textInput`:return e=t.data,e===_r&&vr?null:e;default:return null}}function Cr(e,t){if(xr)return e===`compositionend`||!pr&&yr(e,t)?(e=Ln(),In=Fn=Pn=null,xr=!1,e):null;switch(e){case`paste`:return null;case`keypress`:if(!(t.ctrlKey||t.altKey||t.metaKey)||t.ctrlKey&&t.altKey){if(t.char&&1<t.char.length)return t.char;if(t.which)return String.fromCharCode(t.which)}return null;case`compositionend`:return gr&&t.locale!==`ko`?null:t.data;default:return null}}var wr={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function Tr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t===`input`?!!wr[e.type]:t===`textarea`}function Er(e,t,n,r){Tn?En?En.push(r):En=[r]:Tn=r,t=Jf(t,`onChange`),0<t.length&&(n=new Hn(`onChange`,`change`,null,n,r),e.push({event:n,listeners:t}))}var Dr=null,Or=null;function kr(e){Vf(e,0)}function Ar(e){if(an(Rt(e)))return e}function jr(e,t){if(e===`change`)return t}var Mr=!1;if(jn){var Nr;if(jn){var Pr=`oninput`in document;if(!Pr){var Fr=document.createElement(`div`);Fr.setAttribute(`oninput`,`return;`),Pr=typeof Fr.oninput==`function`}Nr=Pr}else Nr=!1;Mr=Nr&&(!document.documentMode||9<document.documentMode)}function Ir(){Dr&&(Dr.detachEvent(`onpropertychange`,Lr),Or=Dr=null)}function Lr(e){if(e.propertyName===`value`&&Ar(Or)){var t=[];Er(t,Or,e,wn(e)),kn(kr,t)}}function Rr(e,t,n){e===`focusin`?(Ir(),Dr=t,Or=n,Dr.attachEvent(`onpropertychange`,Lr)):e===`focusout`&&Ir()}function zr(e){if(e===`selectionchange`||e===`keyup`||e===`keydown`)return Ar(Or)}function Br(e,t){if(e===`click`)return Ar(t)}function Vr(e,t){if(e===`input`||e===`change`)return Ar(t)}function Hr(e,t){return e===t&&(e!==0||1/e==1/t)||e!==e&&t!==t}var Ur=typeof Object.is==`function`?Object.is:Hr;function Wr(e,t){if(Ur(e,t))return!0;if(typeof e!=`object`||!e||typeof t!=`object`||!t)return!1;var n=Object.keys(e),r=Object.keys(t);if(n.length!==r.length)return!1;for(r=0;r<n.length;r++){var i=n[r];if(!Ve.call(t,i)||!Ur(e[i],t[i]))return!1}return!0}function Gr(e){if(e||=typeof document<`u`?document:void 0,e===void 0)return null;try{return e.activeElement||e.body}catch{return e.body}}function Kr(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function qr(e,t){var n=Kr(e);e=0;for(var r;n;){if(n.nodeType===3){if(r=e+n.textContent.length,e<=t&&r>=t)return{node:n,offset:t-e};e=r}e:{for(;n;){if(n.nextSibling){n=n.nextSibling;break e}n=n.parentNode}n=void 0}n=Kr(n)}}function Jr(e,t){return e&&t?e===t?!0:e&&e.nodeType===3?!1:t&&t.nodeType===3?Jr(e,t.parentNode):`contains`in e?e.contains(t):e.compareDocumentPosition?!!(e.compareDocumentPosition(t)&16):!1:!1}function Yr(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var t=Gr(e.document);t instanceof e.HTMLIFrameElement;){try{var n=typeof t.contentWindow.location.href==`string`}catch{n=!1}if(n)e=t.contentWindow;else break;t=Gr(e.document)}return t}function Xr(e){var t=e&&e.nodeName&&e.nodeName.toLowerCase();return t&&(t===`input`&&(e.type===`text`||e.type===`search`||e.type===`tel`||e.type===`url`||e.type===`password`)||t===`textarea`||e.contentEditable===`true`)}var Zr=jn&&`documentMode`in document&&11>=document.documentMode,Qr=null,$r=null,ei=null,ti=!1;function ni(e,t,n){var r=n.window===n?n.document:n.nodeType===9?n:n.ownerDocument;ti||Qr==null||Qr!==Gr(r)||(r=Qr,`selectionStart`in r&&Xr(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),ei&&Wr(ei,r)||(ei=r,r=Jf($r,`onSelect`),0<r.length&&(t=new Hn(`onSelect`,`select`,null,t,n),e.push({event:t,listeners:r}),t.target=Qr)))}function ri(e,t){var n={};return n[e.toLowerCase()]=t.toLowerCase(),n[`Webkit`+e]=`webkit`+t,n[`Moz`+e]=`moz`+t,n}var ii={animationend:ri(`Animation`,`AnimationEnd`),animationiteration:ri(`Animation`,`AnimationIteration`),animationstart:ri(`Animation`,`AnimationStart`),transitionrun:ri(`Transition`,`TransitionRun`),transitionstart:ri(`Transition`,`TransitionStart`),transitioncancel:ri(`Transition`,`TransitionCancel`),transitionend:ri(`Transition`,`TransitionEnd`)},ai={},oi={};jn&&(oi=document.createElement(`div`).style,`AnimationEvent`in window||(delete ii.animationend.animation,delete ii.animationiteration.animation,delete ii.animationstart.animation),`TransitionEvent`in window||delete ii.transitionend.transition);function si(e){if(ai[e])return ai[e];if(!ii[e])return e;var t=ii[e],n;for(n in t)if(t.hasOwnProperty(n)&&n in oi)return ai[e]=t[n];return e}var ci=si(`animationend`),li=si(`animationiteration`),ui=si(`animationstart`),di=si(`transitionrun`),fi=si(`transitionstart`),pi=si(`transitioncancel`),mi=si(`transitionend`),hi=new Map,gi=`abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);gi.push(`scrollEnd`);function _i(e,t){hi.set(e,t),Wt(t,[e])}var vi=0;function yi(e,t){if(e.name!=null&&e.name!==`auto`)return e.name;if(t.autoName!==null)return t.autoName;e=bd.identifierPrefix;var n=vi++;return e=`_`+e+`t_`+n.toString(32)+`_`,t.autoName=e}function bi(e){if(e==null||typeof e==`string`)return e;var t=null,n=Od;if(n!==null)for(var r=0;r<n.length;r++){var i=e[n[r]];if(i!=null){if(i===`none`)return`none`;t=t==null?i:t+(` `+i)}}return t??e.default}function xi(e,t){return e=bi(e),t=bi(t),t==null?e===`auto`?null:e:t===`auto`?null:t}var Si=typeof reportError==`function`?reportError:function(e){if(typeof window==`object`&&typeof window.ErrorEvent==`function`){var t=new window.ErrorEvent(`error`,{bubbles:!0,cancelable:!0,message:typeof e==`object`&&e&&typeof e.message==`string`?String(e.message):String(e),error:e});if(!window.dispatchEvent(t))return}else if(typeof process==`object`&&typeof process.emit==`function`){process.emit(`uncaughtException`,e);return}console.error(e)},Ci=[],wi=0,Ti=0;function Ei(){for(var e=wi,t=Ti=wi=0;t<e;){var n=Ci[t];Ci[t++]=null;var r=Ci[t];Ci[t++]=null;var i=Ci[t];Ci[t++]=null;var a=Ci[t];if(Ci[t++]=null,r!==null&&i!==null){var o=r.pending;o===null?i.next=i:(i.next=o.next,o.next=i),r.pending=i}a!==0&&Ai(n,i,a)}}function Di(e,t,n,r){Ci[wi++]=e,Ci[wi++]=t,Ci[wi++]=n,Ci[wi++]=r,Ti|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function Oi(e,t,n,r){return Di(e,t,n,r),ji(e)}function ki(e,t){return Di(e,null,null,t),ji(e)}function Ai(e,t,n){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n);for(var i=!1,a=e.return;a!==null;)a.childLanes|=n,r=a.alternate,r!==null&&(r.childLanes|=n),a.tag===22&&(e=a.stateNode,e===null||e._visibility&1||(i=!0)),e=a,a=a.return;return e.tag===3?(a=e.stateNode,i&&t!==null&&(i=31-it(n),e=a.hiddenUpdates,r=e[i],r===null?e[i]=[t]:r.push(t),t.lane=n|536870912),a):null}function ji(e){if(50<kd)throw kd=0,Ad=null,Error(i(185));for(var t=e.return;t!==null;)e=t,t=e.return;return e.tag===3?e.stateNode:null}var Mi={};function Ni(e,t,n,r){this.tag=e,this.key=n,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=t,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Pi(e,t,n,r){return new Ni(e,t,n,r)}function Fi(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ii(e,t){var n=e.alternate;return n===null?(n=Pi(e.tag,t,e.key,e.mode),n.elementType=e.elementType,n.type=e.type,n.stateNode=e.stateNode,n.alternate=e,e.alternate=n):(n.pendingProps=t,n.type=e.type,n.flags=0,n.subtreeFlags=0,n.deletions=null),n.flags=e.flags&0x47f00000,n.childLanes=e.childLanes,n.lanes=e.lanes,n.child=e.child,n.memoizedProps=e.memoizedProps,n.memoizedState=e.memoizedState,n.updateQueue=e.updateQueue,t=e.dependencies,n.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext},n.sibling=e.sibling,n.index=e.index,n.ref=e.ref,n.refCleanup=e.refCleanup,n}function Li(e,t){e.flags&=0x47f00002;var n=e.alternate;return n===null?(e.childLanes=0,e.lanes=t,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=n.childLanes,e.lanes=n.lanes,e.child=n.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=n.memoizedProps,e.memoizedState=n.memoizedState,e.updateQueue=n.updateQueue,e.type=n.type,t=n.dependencies,e.dependencies=t===null?null:{lanes:t.lanes,firstContext:t.firstContext}),e}function Ri(e,t,n,r,a,o){var s=0;if(r=e,typeof r==`function`)Fi(r)&&(s=1);else if(typeof r==`string`)s=qm(e,n,De.current)?26:e===`html`||e===`head`||e===`body`?27:5;else e:switch(r){case pe:return e=Pi(31,n,t,a),e.elementType=pe,e.lanes=o,e;case oe:return zi(n.children,a,o,t);case T:s=8,a|=24;break;case se:return e=Pi(12,n,t,a|2),e.elementType=se,e.lanes=o,e;case le:return e=Pi(13,n,t,a),e.elementType=le,e.lanes=o,e;case ue:return e=Pi(19,n,t,a),e.elementType=ue,e.lanes=o,e;case me:case ge:return e=a|32,e=Pi(30,n,t,e),e.elementType=ge,e.lanes=o,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r==`object`&&r)switch(r.$$typeof){case D:s=10;break e;case E:s=9;break e;case ce:s=11;break e;case de:s=14;break e;case fe:s=16,r=null;break e}s=29,n=Error(i(130,e===null?`null`:typeof e,``)),r=null}return t=Pi(s,n,t,a),t.elementType=e,t.type=r,t.lanes=o,t}function zi(e,t,n,r){return e=Pi(7,e,r,t),e.lanes=n,e}function Bi(e,t,n){return e=Pi(6,e,null,t),e.lanes=n,e}function Vi(e){var t=Pi(18,null,null,0);return t.stateNode=e,t}function Hi(e,t,n){return t=Pi(4,e.children===null?[]:e.children,e.key,t),t.lanes=n,t.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},t}var Ui=new WeakMap;function Wi(e,t){if(typeof e==`object`&&e){var n=Ui.get(e);return n===void 0?(t={value:e,source:t,stack:Be(t)},Ui.set(e,t),t):n}return{value:e,source:t,stack:Be(t)}}var Gi=[],Ki=0,qi=null,Ji=0,Yi=[],Xi=0,Zi=null,Qi=1,$i=``;function ea(e,t){Gi[Ki++]=Ji,Gi[Ki++]=qi,qi=e,Ji=t}function ta(e,t,n){Yi[Xi++]=Qi,Yi[Xi++]=$i,Yi[Xi++]=Zi,Zi=e;var r=Qi;e=$i;var i=32-it(r)-1;r&=~(1<<i),n+=1;var a=32-it(t)+i;if(30<a){var o=i-i%5;a=(r&(1<<o)-1).toString(32),r>>=o,i-=o,Qi=1<<32-it(t)+i|n<<i|r,$i=a+e}else Qi=1<<a|n<<i|r,$i=e}function na(e){e.return!==null&&(ea(e,1),ta(e,1,0))}function ra(e){for(;e===qi;)qi=Gi[--Ki],Gi[Ki]=null,Ji=Gi[--Ki],Gi[Ki]=null;for(;e===Zi;)Zi=Yi[--Xi],Yi[Xi]=null,$i=Yi[--Xi],Yi[Xi]=null,Qi=Yi[--Xi],Yi[Xi]=null}function ia(e,t){Yi[Xi++]=Qi,Yi[Xi++]=$i,Yi[Xi++]=Zi,Qi=t.id,$i=t.overflow,Zi=e}var aa=null,R=null,z=!1,oa=null,sa=!1,ca=Error(i(519));function la(e){throw ha(Wi(Error(i(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?`text`:`HTML`,``)),e)),ca}function ua(e){var t=e.stateNode,n=e.type,r=e.memoizedProps;switch(t[Et]=e,t[Dt]=r,n){case`dialog`:Q(`cancel`,t),Q(`close`,t);break;case`iframe`:case`object`:case`embed`:Q(`load`,t);break;case`video`:case`audio`:for(n=0;n<zf.length;n++)Q(zf[n],t);break;case`source`:Q(`error`,t);break;case`img`:case`image`:case`link`:Q(`error`,t),Q(`load`,t);break;case`details`:Q(`toggle`,t);break;case`input`:Q(`invalid`,t),ln(t,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case`select`:Q(`invalid`,t);break;case`textarea`:Q(`invalid`,t),pn(t,r.value,r.defaultValue,r.children)}n=r.children,typeof n!=`string`&&typeof n!=`number`&&typeof n!=`bigint`||t.textContent===``+n||!0===r.suppressHydrationWarning||ep(t.textContent,n)?(r.popover!=null&&(Q(`beforetoggle`,t),Q(`toggle`,t)),r.onScroll!=null&&Q(`scroll`,t),r.onScrollEnd!=null&&Q(`scrollend`,t),r.onClick!=null&&(t.onclick=Sn),t=!0):t=!1,t||la(e,!0)}function da(e){for(aa=e.return;aa;)switch(aa.tag){case 5:case 31:case 13:sa=!1;return;case 27:case 3:sa=!0;return;default:aa=aa.return}}function fa(e){if(e!==aa)return!1;if(!z)return da(e),z=!0,!1;var t=e.tag,n;if((n=t!==3&&t!==27)&&((n=t===5)&&(n=e.type,n=n===`form`||n===`button`||pp(e.type,e.memoizedProps)),n=!n),n&&R&&la(e),da(e),t===13){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));R=dm(e)}else if(t===31){if(e=e.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(317));R=dm(e)}else t===27?(t=R,Sp(e.type)?(e=um,um=null,R=e):R=t):R=aa?lm(e.stateNode.nextSibling):null;return!0}function pa(){R=aa=null,z=!1}function ma(){var e=oa;return e!==null&&(pd===null?pd=e:pd.push.apply(pd,e),oa=null),e}function ha(e){oa===null?oa=[e]:oa.push(e)}var ga=Ee(null),_a=null,va=null;function ya(e,t,n){j(ga,t._currentValue),t._currentValue=n}function ba(e){e._currentValue=ga.current,A(ga)}function xa(e,t,n){for(;e!==null;){var r=e.alternate;if((e.childLanes&t)===t?r!==null&&(r.childLanes&t)!==t&&(r.childLanes|=t):(e.childLanes|=t,r!==null&&(r.childLanes|=t)),e===n)break;e=e.return}}function Sa(e,t,n,r){var a=e.child;for(a!==null&&(a.return=e);a!==null;){var o=a.dependencies;if(o!==null){var s=a.child;o=o.firstContext;e:for(;o!==null;){var c=o;o=a;for(var l=0;l<t.length;l++)if(c.context===t[l]){o.lanes|=n,c=o.alternate,c!==null&&(c.lanes|=n),xa(o.return,n,e),r||(s=null);break e}o=c.next}}else if(a.tag===18){if(s=a.return,s===null)throw Error(i(341));s.lanes|=n,o=s.alternate,o!==null&&(o.lanes|=n),xa(s,n,e),s=null}else a.tag===13&&a.memoizedState!==null&&a.memoizedState.dehydrated===null?(a.lanes|=n,s=a.alternate,s!==null&&(s.lanes|=n),xa(a.return,n,e),s=a.child,s=s===null?null:s.sibling):s=a.child;if(s!==null)s.return=a;else for(s=a;s!==null;){if(s===e){s=null;break}if(a=s.sibling,a!==null){a.return=s.return,s=a;break}s=s.return}a=s}}function Ca(e,t,n,r){e=null;for(var a=t,o=!1;a!==null;){if(!o){if(a.flags&524288)o=!0;else if(a.flags&262144)break}if(a.tag===10){var s=a.alternate;if(s===null)throw Error(i(387));if(s=s.memoizedProps,s!==null){var c=a.type;Ur(a.pendingProps.value,s.value)||(e===null?e=[c]:e.push(c))}}else if(a===Ae.current){if(s=a.alternate,s===null)throw Error(i(387));s.memoizedState.memoizedState!==a.memoizedState.memoizedState&&(e===null?e=[sh]:e.push(sh))}a=a.return}return e!==null&&Sa(t,e,n,r),t.flags|=262144,e!==null}function wa(e){for(e=e.firstContext;e!==null;){if(!Ur(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Ta(e){_a=e,va=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Ea(e){return Oa(_a,e)}function Da(e,t){return _a===null&&Ta(e),Oa(e,t)}function Oa(e,t){var n=t._currentValue;if(t={context:t,memoizedValue:n,next:null},va===null){if(e===null)throw Error(i(308));va=t,e.dependencies={lanes:0,firstContext:t},e.flags|=524288}else va=va.next=t;return n}var ka=typeof AbortController<`u`?AbortController:function(){var e=[],t=this.signal={aborted:!1,addEventListener:function(t,n){e.push(n)}};this.abort=function(){t.aborted=!0,e.forEach(function(e){return e()})}},Aa=t.unstable_scheduleCallback,ja=t.unstable_NormalPriority,Ma={$$typeof:D,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Na(){return{controller:new ka,data:new Map,refCount:0}}function Pa(e){e.refCount--,e.refCount===0&&Aa(ja,function(){e.controller.abort()})}function Fa(e,t){if(e.pendingLanes&4194048){var n=e.transitionTypes;for(n===null&&(n=e.transitionTypes=[]),e=0;e<t.length;e++){var r=t[e];n.indexOf(r)===-1&&n.push(r)}}}var Ia=null;function La(e){var t=e.transitionTypes;return e.transitionTypes=null,t}var Ra=null,za=0,Ba=0,Va=null;function Ha(e,t){if(Ra===null){var n=Ra=[];za=0,Ba=Pf(),Va={status:`pending`,value:void 0,then:function(e){n.push(e)}}}return za++,t.then(Ua,Ua),t}function Ua(){if(--za===0&&(Ia=null,Ra!==null)){Va!==null&&(Va.status=`fulfilled`);var e=Ra;Ra=null,Ba=0,Va=null;for(var t=0;t<e.length;t++)(0,e[t])()}}function Wa(e,t){var n=[],r={status:`pending`,value:null,reason:null,then:function(e){n.push(e)}};return e.then(function(){r.status=`fulfilled`,r.value=t;for(var e=0;e<n.length;e++)(0,n[e])(t)},function(e){for(r.status=`rejected`,r.reason=e,e=0;e<n.length;e++)(0,n[e])(void 0)}),r}var Ga=O.S;O.S=function(e,t){if(gd=Ke(),typeof t==`object`&&t&&typeof t.then==`function`&&Ha(e,t),Ia!==null)for(var n=bf;n!==null;)Fa(n,Ia),n=n.next;if(n=e.types,n!==null){for(var r=bf;r!==null;)Fa(r,n),r=r.next;if(Ba!==0){r=Ia,r===null&&(r=Ia=[]);for(var i=0;i<n.length;i++){var a=n[i];r.indexOf(a)===-1&&r.push(a)}}}Ga!==null&&Ga(e,t)};var Ka=Ee(null);function qa(){var e=Ka.current;return e===null?K.pooledCache:e}function Ja(e,t){t===null?j(Ka,Ka.current):j(Ka,t.pool)}function Ya(){var e=qa();return e===null?null:{parent:Ma._currentValue,pool:e}}var Xa=Error(i(460)),Za=Error(i(474)),Qa=Error(i(542)),$a={then:function(){}};function eo(e){return e=e.status,e===`fulfilled`||e===`rejected`}function to(e,t,n){switch(n=e[n],n===void 0?e.push(t):n!==t&&(t.then(Sn,Sn),t=n),t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ao(e),e===void 0&&!(`reason`in t)?Error(i(600)):e;default:if(typeof t.status==`string`)t.then(Sn,Sn);else{if(e=K,e!==null&&100<e.shellSuspendCounter)throw Error(i(482));e=t,e.status=`pending`,e.then(function(e){if(t.status===`pending`){var n=t;n.status=`fulfilled`,n.value=e}},function(e){if(t.status===`pending`){var n=t;n.status=`rejected`,n.reason=e}})}switch(t.status){case`fulfilled`:return t.value;case`rejected`:throw e=t.reason,ao(e),e}throw ro=t,Xa}}function no(e){try{return(0,e._init)(e._payload)}catch(e){throw typeof e==`object`&&e&&typeof e.then==`function`?(ro=e,Xa):e}}var ro=null;function io(){if(ro===null)throw Error(i(459));var e=ro;return ro=null,e}function ao(e){if(e===Xa||e===Qa)throw Error(i(483))}var oo=null,so=0;function co(e){var t=so;return so+=1,oo===null&&(oo=[]),to(oo,e,t)}function lo(e,t){t=t.props.ref,e.ref=t===void 0?null:t}function uo(e,t){throw t.$$typeof===ie?Error(i(525)):(e=Object.prototype.toString.call(t),Error(i(31,e===`[object Object]`?`object with keys {`+Object.keys(t).join(`, `)+`}`:e)))}function fo(e){function t(t,n){if(e){var r=t.deletions;r===null?(t.deletions=[n],t.flags|=16):r.push(n)}}function n(n,r){if(!e)return null;for(;r!==null;)t(n,r),r=r.sibling;return null}function r(e){for(var t=new Map;e!==null;)e.key===null?t.set(e.index,e):t.set(e.key,e),e=e.sibling;return t}function a(e,t){return e=Ii(e,t),e.index=0,e.sibling=null,e}function o(t,n,r){return t.index=r,e?(r=t.alternate,r===null?(t.flags|=0x8000002,n):(r=r.index,r<n?(t.flags|=2,n):r)):(t.flags|=1048576,n)}function s(t){return e&&t.alternate===null&&(t.flags|=0x8000002),t}function c(e,t,n,r){return t===null||t.tag!==6?(t=Bi(n,e.mode,r),t.return=e,t):(t=a(t,n),t.return=e,t)}function l(e,t,n,r){var i=n.type;return i===oe?(e=d(e,t,n.props.children,r,n.key),lo(e,n),e):t!==null&&(t.elementType===i||typeof i==`object`&&i&&i.$$typeof===fe&&no(i)===t.type)?(t=a(t,n.props),lo(t,n),t.return=e,t):(t=Ri(n.type,n.key,n.props,null,e.mode,r),lo(t,n),t.return=e,t)}function u(e,t,n,r){return t===null||t.tag!==4||t.stateNode.containerInfo!==n.containerInfo||t.stateNode.implementation!==n.implementation?(t=Hi(n,e.mode,r),t.return=e,t):(t=a(t,n.children||[]),t.return=e,t)}function d(e,t,n,r,i){return t===null||t.tag!==7?(t=zi(n,e.mode,r,i),t.return=e,t):(t=a(t,n),t.return=e,t)}function f(e,t,n){if(typeof t==`string`&&t!==``||typeof t==`number`||typeof t==`bigint`)return t=Bi(``+t,e.mode,n),t.return=e,t;if(typeof t==`object`&&t){switch(t.$$typeof){case ae:return n=Ri(t.type,t.key,t.props,null,e.mode,n),lo(n,t),n.return=e,n;case w:return t=Hi(t,e.mode,n),t.return=e,t;case fe:return t=no(t),f(e,t,n)}if(Se(t)||ye(t))return t=zi(t,e.mode,n,null),t.return=e,t;if(typeof t.then==`function`)return f(e,co(t),n);if(t.$$typeof===D)return f(e,Da(e,t),n);uo(e,t)}return null}function p(e,t,n,r){var i=t===null?null:t.key;if(typeof n==`string`&&n!==``||typeof n==`number`||typeof n==`bigint`)return i===null?c(e,t,``+n,r):null;if(typeof n==`object`&&n){switch(n.$$typeof){case ae:return n.key===i?l(e,t,n,r):null;case w:return n.key===i?u(e,t,n,r):null;case fe:return n=no(n),p(e,t,n,r)}if(Se(n)||ye(n))return i===null?d(e,t,n,r,null):null;if(typeof n.then==`function`)return p(e,t,co(n),r);if(n.$$typeof===D)return p(e,t,Da(e,n),r);uo(e,n)}return null}function m(e,t,n,r,i){if(typeof r==`string`&&r!==``||typeof r==`number`||typeof r==`bigint`)return e=e.get(n)||null,c(t,e,``+r,i);if(typeof r==`object`&&r){switch(r.$$typeof){case ae:return e=e.get(r.key===null?n:r.key)||null,l(t,e,r,i);case w:return e=e.get(r.key===null?n:r.key)||null,u(t,e,r,i);case fe:return r=no(r),m(e,t,n,r,i)}if(Se(r)||ye(r))return e=e.get(n)||null,d(t,e,r,i,null);if(typeof r.then==`function`)return m(e,t,n,co(r),i);if(r.$$typeof===D)return m(e,t,n,Da(t,r),i);uo(t,r)}return null}function h(i,a,s,c){for(var l=null,u=null,d=a,h=a=0,g=null;d!==null&&h<s.length;h++){d.index>h?(g=d,d=null):g=d.sibling;var _=p(i,d,s[h],c);if(_===null){d===null&&(d=g);break}e&&d&&_.alternate===null&&t(i,d),a=o(_,a,h),u===null?l=_:u.sibling=_,u=_,d=g}if(h===s.length)return n(i,d),z&&ea(i,h),l;if(d===null){for(;h<s.length;h++)d=f(i,s[h],c),d!==null&&(a=o(d,a,h),u===null?l=d:u.sibling=d,u=d);return z&&ea(i,h),l}for(d=r(d);h<s.length;h++)g=m(d,i,h,s[h],c),g!==null&&(e&&(_=g.alternate,_!==null&&d.delete(_.key===null?h:_.key)),a=o(g,a,h),u===null?l=g:u.sibling=g,u=g);return e&&d.forEach(function(e){return t(i,e)}),z&&ea(i,h),l}function g(a,s,c,l){if(c==null)throw Error(i(151));for(var u=null,d=null,h=s,g=s=0,_=null,v=c.next();h!==null&&!v.done;g++,v=c.next()){h.index>g?(_=h,h=null):_=h.sibling;var y=p(a,h,v.value,l);if(y===null){h===null&&(h=_);break}e&&h&&y.alternate===null&&t(a,h),s=o(y,s,g),d===null?u=y:d.sibling=y,d=y,h=_}if(v.done)return n(a,h),z&&ea(a,g),u;if(h===null){for(;!v.done;g++,v=c.next())v=f(a,v.value,l),v!==null&&(s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return z&&ea(a,g),u}for(h=r(h);!v.done;g++,v=c.next())v=m(h,a,g,v.value,l),v!==null&&(e&&(_=v.alternate,_!==null&&h.delete(_.key===null?g:_.key)),s=o(v,s,g),d===null?u=v:d.sibling=v,d=v);return e&&h.forEach(function(e){return t(a,e)}),z&&ea(a,g),u}function _(e,r,o,c){if(typeof o==`object`&&o&&o.type===oe&&o.key===null&&o.props.ref===void 0&&(o=o.props.children),typeof o==`object`&&o){switch(o.$$typeof){case ae:e:{for(var l=o.key;r!==null;){if(r.key===l){if(l=o.type,l===oe){if(r.tag===7){n(e,r.sibling),c=a(r,o.props.children),lo(c,o),c.return=e,e=c;break e}}else if(r.elementType===l||typeof l==`object`&&l&&l.$$typeof===fe&&no(l)===r.type){n(e,r.sibling),c=a(r,o.props),lo(c,o),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}o.type===oe?(c=zi(o.props.children,e.mode,c,o.key),lo(c,o),c.return=e,e=c):(c=Ri(o.type,o.key,o.props,null,e.mode,c),lo(c,o),c.return=e,e=c)}return s(e);case w:e:{for(l=o.key;r!==null;){if(r.key===l){if(r.tag===4&&r.stateNode.containerInfo===o.containerInfo&&r.stateNode.implementation===o.implementation){n(e,r.sibling),c=a(r,o.children||[]),c.return=e,e=c;break e}n(e,r);break}t(e,r),r=r.sibling}c=Hi(o,e.mode,c),c.return=e,e=c}return s(e);case fe:return o=no(o),_(e,r,o,c)}if(Se(o))return h(e,r,o,c);if(ye(o)){if(l=ye(o),typeof l!=`function`)throw Error(i(150));return o=l.call(o),g(e,r,o,c)}if(typeof o.then==`function`)return _(e,r,co(o),c);if(o.$$typeof===D)return _(e,r,Da(e,o),c);uo(e,o)}return typeof o==`string`&&o!==``||typeof o==`number`||typeof o==`bigint`?(o=``+o,r!==null&&r.tag===6?(n(e,r.sibling),c=a(r,o),c.return=e,e=c):(n(e,r),c=Bi(o,e.mode,c),c.return=e,e=c),s(e)):n(e,r)}return function(e,t,n,r){try{so=0;var i=_(e,t,n,r);return oo=null,i}catch(t){if(t===Xa||t===Qa)throw t;var a=Pi(29,t,null,e.mode);return a.lanes=r,a.return=e,a}}}var po=fo(!0),mo=fo(!1),ho=!1;function go(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function _o(e,t){e=e.updateQueue,t.updateQueue===e&&(t.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function vo(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function yo(e,t,n){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,G&2){var i=r.pending;return i===null?t.next=t:(t.next=i.next,i.next=t),r.pending=t,t=ji(e),Ai(e,null,n),t}return Di(e,r,t,n),ji(e)}function bo(e,t,n){if(t=t.updateQueue,t!==null&&(t=t.shared,n&4194048)){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,yt(e,n)}}function xo(e,t){var n=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,n===r)){var i=null,a=null;if(n=n.firstBaseUpdate,n!==null){do{var o={lane:n.lane,tag:n.tag,payload:n.payload,callback:null,next:null};a===null?i=a=o:a=a.next=o,n=n.next}while(n!==null);a===null?i=a=t:a=a.next=t}else i=a=t;n={baseState:r.baseState,firstBaseUpdate:i,lastBaseUpdate:a,shared:r.shared,callbacks:r.callbacks},e.updateQueue=n}else e=n.lastBaseUpdate,e===null?n.firstBaseUpdate=t:e.next=t,n.lastBaseUpdate=t}var So=!1;function Co(){if(So){var e=Va;if(e!==null)throw e}}function wo(e,t,n,r){So=!1;var i=e.updateQueue;ho=!1;var a=i.firstBaseUpdate,o=i.lastBaseUpdate,s=i.shared.pending;if(s!==null){i.shared.pending=null;var c=s,l=c.next;c.next=null,o===null?a=l:o.next=l,o=c;var u=e.alternate;u!==null&&(u=u.updateQueue,s=u.lastBaseUpdate,s!==o&&(s===null?u.firstBaseUpdate=l:s.next=l,u.lastBaseUpdate=c))}if(a!==null){var d=i.baseState;o=0,u=l=c=null,s=a;do{var f=s.lane&-536870913,p=f!==s.lane;if(p?(J&f)===f:(r&f)===f){f!==0&&f===Ba&&(So=!0),u!==null&&(u=u.next={lane:0,tag:s.tag,payload:s.payload,callback:null,next:null});e:{var m=e,h=s;f=t;var g=n;switch(h.tag){case 1:if(m=h.payload,typeof m==`function`){d=m.call(g,d,f);break e}d=m;break e;case 3:m.flags=m.flags&-65537|128;case 0:if(m=h.payload,f=typeof m==`function`?m.call(g,d,f):m,f==null)break e;d=C({},d,f);break e;case 2:ho=!0}}f=s.callback,f!==null&&(e.flags|=64,p&&(e.flags|=8192),p=i.callbacks,p===null?i.callbacks=[f]:p.push(f))}else p={lane:f,tag:s.tag,payload:s.payload,callback:s.callback,next:null},u===null?(l=u=p,c=d):u=u.next=p,o|=f;if(s=s.next,s===null){if(s=i.shared.pending,s===null)break;p=s,s=p.next,p.next=null,i.lastBaseUpdate=p,i.shared.pending=null}}while(1);u===null&&(c=d),i.baseState=c,i.firstBaseUpdate=l,i.lastBaseUpdate=u,a===null&&(i.shared.lanes=0),sd|=o,e.lanes=o,e.memoizedState=d}}function To(e,t){if(typeof e!=`function`)throw Error(i(191,e));e.call(t)}function Eo(e,t){var n=e.callbacks;if(n!==null)for(e.callbacks=null,e=0;e<n.length;e++)To(n[e],t)}var Do=Ee(null),Oo=Ee(0);function ko(e,t){e=ad,j(Oo,e),j(Do,t),ad=e|t.baseLanes}function Ao(){j(Oo,ad),j(Do,Do.current)}function jo(){ad=Oo.current,A(Do),A(Oo)}var Mo=Ee(null),No=null;function Po(e){var t=e.alternate;j(zo,zo.current&1),j(Mo,e),No===null&&(t===null||Do.current!==null||t.memoizedState!==null)&&(No=e)}function Fo(e){j(zo,zo.current),j(Mo,e),No===null&&(No=e)}function Io(e){e.tag===22?(j(zo,zo.current),j(Mo,e),No===null&&(No=e)):Lo()}function Lo(){j(zo,zo.current),j(Mo,Mo.current)}function Ro(e){A(Mo),No===e&&(No=null),A(zo)}var zo=Ee(0);function Bo(e,t){j(Mo,Mo.current),j(zo,t)}function Vo(e){A(zo),A(Mo),No===e&&(No=null)}function Ho(e){for(var t=e;t!==null;){if(t.tag===13){var n=t.memoizedState;if(n!==null&&(n=n.dehydrated,n===null||om(n)||sm(n)))return t}else if(t.tag===19&&t.memoizedProps.revealOrder!==`independent`){if(t.flags&128)return t}else if(t.child!==null){t.child.return=t,t=t.child;continue}if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return null;t=t.return}t.sibling.return=t.return,t=t.sibling}return null}var Uo=0,B=null,V=null,Wo=null,Go=!1,Ko=!1,qo=!1,Jo=0,Yo=0,Xo=null,Zo=0;function Qo(){throw Error(i(321))}function $o(e,t){if(t===null)return!1;for(var n=0;n<t.length&&n<e.length;n++)if(!Ur(e[n],t[n]))return!1;return!0}function es(e,t,n,r,i,a){return Uo=a,B=t,t.memoizedState=null,t.updateQueue=null,t.lanes=0,O.H=e===null||e.memoizedState===null?_c:vc,qo=!1,a=n(r,i),qo=!1,Ko&&(a=ns(t,n,r,i)),ts(e),a}function ts(e){O.H=gc;var t=V!==null&&V.next!==null;if(Uo=0,Wo=V=B=null,Go=!1,Yo=0,Xo=null,t)throw Error(i(300));e===null||Fc||(e=e.dependencies,e!==null&&wa(e)&&(Fc=!0))}function ns(e,t,n,r){B=e;var a=0;do{if(Ko&&(Xo=null),Yo=0,Ko=!1,25<=a)throw Error(i(301));if(a+=1,Wo=V=null,e.updateQueue!=null){var o=e.updateQueue;o.lastEffect=null,o.events=null,o.stores=null,o.memoCache!=null&&(o.memoCache.index=0)}O.H=yc,o=t(n,r)}while(Ko);return o}function rs(){var e=O.H,t=e.useState()[0];return t=typeof t.then==`function`?us(t):t,e=e.useState()[0],(V===null?null:V.memoizedState)!==e&&(B.flags|=1024),t}function is(){var e=Jo!==0;return Jo=0,e}function as(e,t,n){t.updateQueue=e.updateQueue,t.flags&=-2053,e.lanes&=~n}function os(e){if(Go){for(e=e.memoizedState;e!==null;){var t=e.queue;t!==null&&(t.pending=null),e=e.next}Go=!1}Uo=0,Wo=V=B=null,Ko=!1,Yo=Jo=0,Xo=null}function ss(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Wo===null?B.memoizedState=Wo=e:Wo=Wo.next=e,Wo}function cs(){if(V===null){var e=B.alternate;e=e===null?null:e.memoizedState}else e=V.next;var t=Wo===null?B.memoizedState:Wo.next;if(t!==null)Wo=t,V=e;else{if(e===null)throw B.alternate===null?Error(i(467)):Error(i(310));V=e,e={memoizedState:V.memoizedState,baseState:V.baseState,baseQueue:V.baseQueue,queue:V.queue,next:null},Wo===null?B.memoizedState=Wo=e:Wo=Wo.next=e}return Wo}function ls(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function us(e){var t=Yo;return Yo+=1,Xo===null&&(Xo=[]),e=to(Xo,e,t),t=B,(Wo===null?t.memoizedState:Wo.next)===null&&(t=t.alternate,O.H=t===null||t.memoizedState===null?_c:vc),e}function ds(e){if(typeof e==`object`&&e){if(typeof e.then==`function`)return us(e);if(e.$$typeof===_e)return;if(e.$$typeof===D)return Ea(e)}throw Error(i(438,String(e)))}function fs(e){var t=null,n=B.updateQueue;if(n!==null&&(t=n.memoCache),t==null){var r=B.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(t={data:r.data.map(function(e){return e.slice()}),index:0})))}if(t??={data:[],index:0},n===null&&(n=ls(),B.updateQueue=n),n.memoCache=t,n=t.data[t.index],n===void 0)for(n=t.data[t.index]=Array(e),r=0;r<e;r++)n[r]=he;return t.index++,n}function ps(e,t){return typeof t==`function`?t(e):t}function ms(e){return hs(cs(),V,e)}function hs(e,t,n){var r=e.queue;if(r===null)throw Error(i(311));r.lastRenderedReducer=n;var a=e.baseQueue,o=r.pending;if(o!==null){if(a!==null){var s=a.next;a.next=o.next,o.next=s}t.baseQueue=a=o,r.pending=null}if(o=e.baseState,a===null)e.memoizedState=o;else{t=a.next;var c=s=null,l=null,u=t,d=!1;do{var f=u.lane&-536870913;if(f===u.lane?(Uo&f)===f:(J&f)===f){var p=u.revertLane;if(p===0)l!==null&&(l=l.next={lane:0,revertLane:0,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null}),f===Ba&&(d=!0);else if((Uo&p)===p){u=u.next,p===Ba&&(d=!0);continue}else f={lane:0,revertLane:u.revertLane,gesture:null,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=f,s=o):l=l.next=f,B.lanes|=p,sd|=p;f=u.action,qo&&n(o,f),o=u.hasEagerState?u.eagerState:n(o,f)}else p={lane:f,revertLane:u.revertLane,gesture:u.gesture,action:u.action,hasEagerState:u.hasEagerState,eagerState:u.eagerState,next:null},l===null?(c=l=p,s=o):l=l.next=p,B.lanes|=f,sd|=f;u=u.next}while(u!==null&&u!==t);if(l===null?s=o:l.next=c,!Ur(o,e.memoizedState)&&(Fc=!0,d&&(n=Va,n!==null)))throw n;e.memoizedState=o,e.baseState=s,e.baseQueue=l,r.lastRenderedState=o}return a===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function gs(e){var t=cs(),n=t.queue;if(n===null)throw Error(i(311));n.lastRenderedReducer=e;var r=n.dispatch,a=n.pending,o=t.memoizedState;if(a!==null){n.pending=null;var s=a=a.next;do o=e(o,s.action),s=s.next;while(s!==a);Ur(o,t.memoizedState)||(Fc=!0),t.memoizedState=o,t.baseQueue===null&&(t.baseState=o),n.lastRenderedState=o}return[o,r]}function _s(e,t,n){var r=B,a=cs(),o=z;if(o){if(n===void 0)throw Error(i(407));n=n()}else n=t();var s=!Ur((V||a).memoizedState,n);if(s&&(a.memoizedState=n,Fc=!0),a=a.queue,Hs(bs.bind(null,r,a,e),[e]),e=a.getSnapshot!==t||s||Wo!==null&&!!(Wo.memoizedState.tag&1),Ls(e?9:8,{destroy:void 0},ys.bind(null,r,a,n,t),null),e){if(r.flags|=2048,K===null)throw Error(i(349));o||Uo&127||vs(r,t,n)}return n}function vs(e,t,n){e.flags|=16384,e={getSnapshot:t,value:n},t=B.updateQueue,t===null?(t=ls(),B.updateQueue=t,t.stores=[e]):(n=t.stores,n===null?t.stores=[e]:n.push(e))}function ys(e,t,n,r){t.value=n,t.getSnapshot=r,xs(t)&&Ss(e)}function bs(e,t,n){return n(function(){xs(t)&&Ss(e)})}function xs(e){var t=e.getSnapshot;e=e.value;try{var n=t();return!Ur(e,n)}catch{return!0}}function Ss(e){var t=ki(e,2);t!==null&&Pd(t,e,2)}function Cs(e){var t=ss();if(typeof e==`function`){var n=e;if(e=n(),qo){rt(!0);try{n()}finally{rt(!1)}}}return t.memoizedState=t.baseState=e,t.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ps,lastRenderedState:e},t}function ws(e,t,n,r){return e.baseState=n,hs(e,V,typeof r==`function`?r:ps)}function Ts(e,t,n,r,a){if(pc(e))throw Error(i(485));if(e=t.action,e!==null){var o={payload:a,action:e,next:null,isTransition:!0,status:`pending`,value:null,reason:null,listeners:[],then:function(e){o.listeners.push(e)}};O.T===null?o.isTransition=!1:n(!0),r(o),n=t.pending,n===null?(o.next=t.pending=o,Es(t,o)):(o.next=n.next,t.pending=n.next=o)}}function Es(e,t){var n=t.action,r=t.payload,i=e.state;if(t.isTransition){var a=O.T,o={};o.types=a===null?null:a.types,O.T=o;try{var s=n(i,r),c=O.S;c!==null&&c(o,s),Ds(e,t,s)}catch(n){ks(e,t,n)}finally{a!==null&&o.types!==null&&(a.types=o.types),O.T=a}}else try{a=n(i,r),Ds(e,t,a)}catch(n){ks(e,t,n)}}function Ds(e,t,n){typeof n==`object`&&n&&typeof n.then==`function`?n.then(function(n){Os(e,t,n)},function(n){return ks(e,t,n)}):Os(e,t,n)}function Os(e,t,n){t.status=`fulfilled`,t.value=n,As(t),e.state=n,t=e.pending,t!==null&&(n=t.next,n===t?e.pending=null:(n=n.next,t.next=n,Es(e,n)))}function ks(e,t,n){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do t.status=`rejected`,t.reason=n,As(t),t=t.next;while(t!==r)}e.action=null}function As(e){e=e.listeners;for(var t=0;t<e.length;t++)(0,e[t])()}function js(e,t){return t}function Ms(e,t){if(z){var n=K.formState;if(n!==null){e:{var r=B;if(z){if(R){t:{for(var i=R,a=sa;i.nodeType!==8;)if(!a||(i=lm(i.nextSibling),i===null)){i=null;break t}a=i.data,i=a===`F!`||a===`F`?i:null}if(i){R=lm(i.nextSibling),r=i.data===`F!`;break e}}la(r)}r=!1}r&&(t=n[0])}}return n=ss(),n.memoizedState=n.baseState=t,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:js,lastRenderedState:t},n.queue=r,n=uc.bind(null,B,r),r.dispatch=n,r=Cs(!1),a=fc.bind(null,B,!1,r.queue),r=ss(),i={state:t,dispatch:null,action:e,pending:null},r.queue=i,n=Ts.bind(null,B,i,a,n),i.dispatch=n,r.memoizedState=e,[t,n,!1]}function Ns(e){return Ps(cs(),V,e)}function Ps(e,t,n){if(t=hs(e,t,js)[0],e=ms(ps)[0],typeof t==`object`&&t&&typeof t.then==`function`)try{var r=us(t)}catch(e){throw e===Xa?Qa:e}else r=t;t=cs();var i=t.queue,a=i.dispatch;return n!==t.memoizedState&&(B.flags|=2048,Ls(9,{destroy:void 0},Fs.bind(null,i,n),null)),[r,a,e]}function Fs(e,t){e.action=t}function Is(e){var t=cs(),n=V;if(n!==null)return Ps(t,n,e);cs(),t=t.memoizedState,n=cs();var r=n.queue.dispatch;return n.memoizedState=e,[t,r,!1]}function Ls(e,t,n,r){return e={tag:e,create:n,deps:r,inst:t,next:null},t=B.updateQueue,t===null&&(t=ls(),B.updateQueue=t),n=t.lastEffect,n===null?t.lastEffect=e.next=e:(r=n.next,n.next=e,e.next=r,t.lastEffect=e),e}function Rs(){return cs().memoizedState}function zs(e,t,n,r){var i=ss();B.flags|=e,i.memoizedState=Ls(1|t,{destroy:void 0},n,r===void 0?null:r)}function Bs(e,t,n,r){var i=cs();r=r===void 0?null:r;var a=i.memoizedState.inst;V!==null&&r!==null&&$o(r,V.memoizedState.deps)?i.memoizedState=Ls(t,a,n,r):(B.flags|=e,i.memoizedState=Ls(1|t,a,n,r))}function Vs(e,t){zs(8390656,8,e,t)}function Hs(e,t){Bs(2048,8,e,t)}function Us(e){B.flags|=4;var t=B.updateQueue;if(t===null)t=ls(),B.updateQueue=t,t.events=[e];else{var n=t.events;n===null?t.events=[e]:n.push(e)}}function Ws(e){var t=cs().memoizedState;return Us({ref:t,nextImpl:e}),function(){if(G&2)throw Error(i(440));return t.impl.apply(void 0,arguments)}}function Gs(e,t){return Bs(4,2,e,t)}function Ks(e,t){return Bs(4,4,e,t)}function qs(e,t){if(typeof t==`function`){e=e();var n=t(e);return function(){typeof n==`function`?n():t(null)}}if(t!=null)return e=e(),t.current=e,function(){t.current=null}}function Js(e,t,n){n=n==null?null:n.concat([e]),Bs(4,4,qs.bind(null,t,e),n)}function Ys(){}function Xs(e,t){var n=cs();t=t===void 0?null:t;var r=n.memoizedState;return t!==null&&$o(t,r[1])?r[0]:(n.memoizedState=[e,t],e)}function Zs(e,t){var n=cs();t=t===void 0?null:t;var r=n.memoizedState;if(t!==null&&$o(t,r[1]))return r[0];if(r=e(),qo){rt(!0);try{e()}finally{rt(!1)}}return n.memoizedState=[r,t],r}function Qs(e,t,n){return n===void 0||Uo&0x40000000&&!(J&261930)?e.memoizedState=t:(e.memoizedState=n,e=Md(),B.lanes|=e,sd|=e,n)}function $s(e,t,n,r){return Ur(n,t)?n:Do.current===null?!(Uo&106)||Uo&0x40000000&&!(J&261930)?(Fc=!0,e.memoizedState=n):(e=Md(),B.lanes|=e,sd|=e,t):(e=Qs(e,n,r),Ur(e,t)||(Fc=!0),e)}function ec(e,t,n,r,i){var a=k.p;k.p=a!==0&&8>a?a:8;var o=O.T,s={};s.types=o===null?null:o.types,O.T=s,fc(e,!1,t,n);try{var c=i(),l=O.S;l!==null&&l(s,c),typeof c==`object`&&c&&typeof c.then==`function`?dc(e,t,Wa(c,r),jd(e)):dc(e,t,r,jd(e))}catch(n){dc(e,t,{then:function(){},status:`rejected`,reason:n},jd())}finally{k.p=a,o!==null&&s.types!==null&&(o.types=s.types),O.T=o}}function tc(){}function nc(e,t,n,r){if(e.tag!==5)throw Error(i(476));ec(e,rc(e).queue,t,Ce,n===null?tc:function(){return ic(e),n(r)})}function rc(e){var t=e.memoizedState;if(t!==null)return t;t={memoizedState:Ce,baseState:Ce,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ps,lastRenderedState:Ce},next:null};var n={};return t.next={memoizedState:n,baseState:n,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ps,lastRenderedState:n},next:null},e.memoizedState=t,e=e.alternate,e!==null&&(e.memoizedState=t),t}function ic(e){var t=rc(e);t.next===null&&(t=e.alternate.memoizedState),dc(e,t.next.queue,{},jd())}function ac(){return Ea(sh)}function oc(){return cs().memoizedState}function sc(){return cs().memoizedState}function cc(e){for(var t=e.return;t!==null;){switch(t.tag){case 24:case 3:var n=jd();e=vo(n);var r=yo(t,e,n);r!==null&&(Pd(r,t,n),bo(r,t,n)),t={cache:Na()},e.payload=t;return}t=t.return}}function lc(e,t,n){var r=jd();n={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null},pc(e)?mc(t,n):(n=Oi(e,t,n,r),n!==null&&(Pd(n,e,r),hc(n,t,r)))}function uc(e,t,n){dc(e,t,n,jd())}function dc(e,t,n,r){var i={lane:r,revertLane:0,gesture:null,action:n,hasEagerState:!1,eagerState:null,next:null};if(pc(e))mc(t,i);else{var a=e.alternate;if(e.lanes===0&&(a===null||a.lanes===0)&&(a=t.lastRenderedReducer,a!==null))try{var o=t.lastRenderedState,s=a(o,n);if(i.hasEagerState=!0,i.eagerState=s,Ur(s,o))return Di(e,t,i,0),K===null&&Ei(),!1}catch{}if(n=Oi(e,t,i,r),n!==null)return Pd(n,e,r),hc(n,t,r),!0}return!1}function fc(e,t,n,r){if(r={lane:2,revertLane:Pf(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},pc(e)){if(t)throw Error(i(479))}else t=Oi(e,n,r,2),t!==null&&Pd(t,e,2)}function pc(e){var t=e.alternate;return e===B||t!==null&&t===B}function mc(e,t){Ko=Go=!0;var n=e.pending;n===null?t.next=t:(t.next=n.next,n.next=t),e.pending=t}function hc(e,t,n){if(n&4194048){var r=t.lanes;r&=e.pendingLanes,n|=r,t.lanes=n,yt(e,n)}}var gc={readContext:Ea,use:ds,useCallback:Qo,useContext:Qo,useEffect:Qo,useImperativeHandle:Qo,useLayoutEffect:Qo,useInsertionEffect:Qo,useMemo:Qo,useReducer:Qo,useRef:Qo,useState:Qo,useDebugValue:Qo,useDeferredValue:Qo,useTransition:Qo,useSyncExternalStore:Qo,useId:Qo,useHostTransitionStatus:Qo,useFormState:Qo,useActionState:Qo,useOptimistic:Qo,useMemoCache:Qo,useCacheRefresh:Qo,useEffectEvent:Qo},_c={readContext:Ea,use:ds,useCallback:function(e,t){return ss().memoizedState=[e,t===void 0?null:t],e},useContext:Ea,useEffect:Vs,useImperativeHandle:function(e,t,n){n=n==null?null:n.concat([e]),zs(4194308,4,qs.bind(null,t,e),n)},useLayoutEffect:function(e,t){return zs(4194308,4,e,t)},useInsertionEffect:function(e,t){zs(4,2,e,t)},useMemo:function(e,t){var n=ss();t=t===void 0?null:t;var r=e();if(qo){rt(!0);try{e()}finally{rt(!1)}}return n.memoizedState=[r,t],r},useReducer:function(e,t,n){var r=ss();if(n!==void 0){var i=n(t);if(qo){rt(!0);try{n(t)}finally{rt(!1)}}}else i=t;return r.memoizedState=r.baseState=i,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:i},r.queue=e,e=e.dispatch=lc.bind(null,B,e),[r.memoizedState,e]},useRef:function(e){var t=ss();return e={current:e},t.memoizedState=e},useState:function(e){e=Cs(e);var t=e.queue,n=uc.bind(null,B,t);return t.dispatch=n,[e.memoizedState,n]},useDebugValue:Ys,useDeferredValue:function(e,t){return Qs(ss(),e,t)},useTransition:function(){var e=Cs(!1);return e=ec.bind(null,B,e.queue,!0,!1),ss().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,t,n){var r=B,a=ss();if(z){if(n===void 0)throw Error(i(407));n=n()}else{if(n=t(),K===null)throw Error(i(349));J&127||vs(r,t,n)}a.memoizedState=n;var o={value:n,getSnapshot:t};return a.queue=o,Vs(bs.bind(null,r,o,e),[e]),r.flags|=2048,Ls(9,{destroy:void 0},ys.bind(null,r,o,n,t),null),n},useId:function(){var e=ss(),t=K.identifierPrefix;if(z){var n=$i,r=Qi;n=(r&~(1<<32-it(r)-1)).toString(32)+n,t=`_`+t+`R_`+n,n=Jo++,0<n&&(t+=`H`+n.toString(32)),t+=`_`}else n=Zo++,t=`_`+t+`r_`+n.toString(32)+`_`;return e.memoizedState=t},useHostTransitionStatus:ac,useFormState:Ms,useActionState:Ms,useOptimistic:function(e){var t=ss();t.memoizedState=t.baseState=e;var n={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return t.queue=n,t=fc.bind(null,B,!0,n),n.dispatch=t,[e,t]},useMemoCache:fs,useCacheRefresh:function(){return ss().memoizedState=cc.bind(null,B)},useEffectEvent:function(e){var t=ss(),n={impl:e};return t.memoizedState=n,function(){if(G&2)throw Error(i(440));return n.impl.apply(void 0,arguments)}}},vc={readContext:Ea,use:ds,useCallback:Xs,useContext:Ea,useEffect:Hs,useImperativeHandle:Js,useInsertionEffect:Gs,useLayoutEffect:Ks,useMemo:Zs,useReducer:ms,useRef:Rs,useState:function(){return ms(ps)},useDebugValue:Ys,useDeferredValue:function(e,t){return $s(cs(),V.memoizedState,e,t)},useTransition:function(){var e=ms(ps)[0],t=cs().memoizedState;return[typeof e==`boolean`?e:us(e),t]},useSyncExternalStore:_s,useId:oc,useHostTransitionStatus:ac,useFormState:Ns,useActionState:Ns,useOptimistic:function(e,t){return ws(cs(),V,e,t)},useMemoCache:fs,useCacheRefresh:sc,useEffectEvent:Ws},yc={readContext:Ea,use:ds,useCallback:Xs,useContext:Ea,useEffect:Hs,useImperativeHandle:Js,useInsertionEffect:Gs,useLayoutEffect:Ks,useMemo:Zs,useReducer:gs,useRef:Rs,useState:function(){return gs(ps)},useDebugValue:Ys,useDeferredValue:function(e,t){var n=cs();return V===null?Qs(n,e,t):$s(n,V.memoizedState,e,t)},useTransition:function(){var e=gs(ps)[0],t=cs().memoizedState;return[typeof e==`boolean`?e:us(e),t]},useSyncExternalStore:_s,useId:oc,useHostTransitionStatus:ac,useFormState:Is,useActionState:Is,useOptimistic:function(e,t){var n=cs();return V===null?(n.baseState=e,[e,n.queue.dispatch]):ws(n,V,e,t)},useMemoCache:fs,useCacheRefresh:sc,useEffectEvent:Ws};function bc(e,t,n,r){t=e.memoizedState,n=n(r,t),n=n==null?t:C({},t,n),e.memoizedState=n,e.lanes===0&&(e.updateQueue.baseState=n)}var xc={enqueueSetState:function(e,t,n){e=e._reactInternals;var r=jd(),i=vo(r);i.payload=t,n!=null&&(i.callback=n),t=yo(e,i,r),t!==null&&(Pd(t,e,r),bo(t,e,r))},enqueueReplaceState:function(e,t,n){e=e._reactInternals;var r=jd(),i=vo(r);i.tag=1,i.payload=t,n!=null&&(i.callback=n),t=yo(e,i,r),t!==null&&(Pd(t,e,r),bo(t,e,r))},enqueueForceUpdate:function(e,t){e=e._reactInternals;var n=jd(),r=vo(n);r.tag=2,t!=null&&(r.callback=t),t=yo(e,r,n),t!==null&&(Pd(t,e,n),bo(t,e,n))}};function Sc(e,t,n,r,i,a,o){return e=e.stateNode,typeof e.shouldComponentUpdate==`function`?e.shouldComponentUpdate(r,a,o):t.prototype&&t.prototype.isPureReactComponent?!Wr(n,r)||!Wr(i,a):!0}function Cc(e,t,n,r){e=t.state,typeof t.componentWillReceiveProps==`function`&&t.componentWillReceiveProps(n,r),typeof t.UNSAFE_componentWillReceiveProps==`function`&&t.UNSAFE_componentWillReceiveProps(n,r),t.state!==e&&xc.enqueueReplaceState(t,t.state,null)}function wc(e,t){var n=t;if(`ref`in t)for(var r in n={},t)r!==`ref`&&(n[r]=t[r]);if(e=e.defaultProps)for(var i in n===t&&(n=C({},n)),e)n[i]===void 0&&(n[i]=e[i]);return n}function Tc(e){Si(e)}function Ec(e){console.error(e)}function Dc(e){Si(e)}function Oc(e,t){try{(0,e.onUncaughtError)(t.value,{componentStack:t.stack})}catch(e){setTimeout(function(){throw e})}}function kc(e,t,n){try{(0,e.onCaughtError)(n.value,{componentStack:n.stack,errorBoundary:t.tag===1?t.stateNode:null})}catch(e){setTimeout(function(){throw e})}}function Ac(e,t,n){return n=vo(n),n.tag=3,n.payload={element:null},n.callback=function(){Oc(e,t)},n}function jc(e){return e=vo(e),e.tag=3,e}function Mc(e,t,n,r){var i=n.type.getDerivedStateFromError;if(typeof i==`function`){var a=r.value;e.payload=function(){return i(a)},e.callback=function(){kc(t,n,r)}}var o=n.stateNode;o!==null&&typeof o.componentDidCatch==`function`&&(e.callback=function(){kc(t,n,r),typeof i!=`function`&&(yd===null?yd=new Set([this]):yd.add(this));var e=r.stack;this.componentDidCatch(r.value,{componentStack:e===null?``:e})})}function Nc(e,t,n,r,a){if(n.flags|=32768,typeof r==`object`&&r&&typeof r.then==`function`){if(t=n.alternate,t!==null&&Ca(t,n,a,!0),n=Mo.current,n!==null){switch(n.tag){case 31:case 13:case 19:return No===null?Kd():n.alternate===null&&od===0&&(od=3),n.flags&=-257,n.flags|=65536,n.lanes=a,r===$a?n.flags|=16384:(t=n.updateQueue,t===null?n.updateQueue=new Set([r]):t.add(r),mf(e,r,a)),!1;case 22:return n.flags|=65536,r===$a?n.flags|=16384:(t=n.updateQueue,t===null?(t={transitions:null,markerInstances:null,retryQueue:new Set([r])},n.updateQueue=t):(n=t.retryQueue,n===null?t.retryQueue=new Set([r]):n.add(r)),mf(e,r,a)),!1}throw Error(i(435,n.tag))}return mf(e,r,a),Kd(),!1}if(z)return t=Mo.current,t===null?(r!==ca&&(t=Error(i(423),{cause:r}),ha(Wi(t,n))),e=e.current.alternate,e.flags|=65536,a&=-a,e.lanes|=a,r=Wi(r,n),a=Ac(e.stateNode,r,a),xo(e,a),od!==4&&(od=2)):(!(t.flags&65536)&&(t.flags|=256),t.flags|=65536,t.lanes=a,r!==ca&&(e=Error(i(422),{cause:r}),ha(Wi(e,n)))),!1;var o=Error(i(520),{cause:r});if(o=Wi(o,n),fd===null?fd=[o]:fd.push(o),od!==4&&(od=2),t===null)return!0;r=Wi(r,n),n=t;do{switch(n.tag){case 3:return n.flags|=65536,e=a&-a,n.lanes|=e,e=Ac(n.stateNode,r,e),xo(n,e),!1;case 1:if(t=n.type,o=n.stateNode,!(n.flags&128)&&(typeof t.getDerivedStateFromError==`function`||o!==null&&typeof o.componentDidCatch==`function`&&(yd===null||!yd.has(o))))return n.flags|=65536,a&=-a,n.lanes|=a,a=jc(a),Mc(a,e,n,r),xo(n,a),!1;break;case 22:if(n.memoizedState!==null)return n.flags|=65536,!1}n=n.return}while(n!==null);return!1}var Pc=Error(i(461)),Fc=!1;function Ic(e,t,n,r){t.child=e===null?mo(t,null,n,r):po(t,e.child,n,r)}function Lc(e,t,n,r,i){n=n.render;var a=t.ref;if(`ref`in r){var o={};for(var s in r)s!==`ref`&&(o[s]=r[s])}else o=r;return Ta(t),r=es(e,t,n,o,a,i),s=is(),e!==null&&!Fc?(as(e,t,i),dl(e,t,i)):(z&&s&&na(t),t.flags|=1,Ic(e,t,r,i),t.child)}function Rc(e,t,n,r,i){if(e===null){var a=n.type;return typeof a==`function`&&!Fi(a)&&a.defaultProps===void 0&&n.compare===null?(t.tag=15,t.type=a,zc(e,t,a,r,i)):(e=Ri(n.type,null,r,t,t.mode,i),e.ref=t.ref,e.return=t,t.child=e)}if(a=e.child,!fl(e,i)){var o=a.memoizedProps;if(n=n.compare,n=n===null?Wr:n,n(o,r)&&e.ref===t.ref)return dl(e,t,i)}return t.flags|=1,e=Ii(a,r),e.ref=t.ref,e.return=t,t.child=e}function zc(e,t,n,r,i){if(e!==null){var a=e.memoizedProps;if(Wr(a,r)&&e.ref===t.ref){if(Fc=!1,t.pendingProps=r=a,fl(e,i))e.flags&131072&&(Fc=!0);else return t.lanes=e.lanes,dl(e,t,i)}}return qc(e,t,n,r,i)}function Bc(e,t,n,r){var i=r.children,a=e===null?null:e.memoizedState;if(e===null&&t.stateNode===null&&(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode===`hidden`){if(t.flags&128){if(a=a===null?n:a.baseLanes|n,e!==null){for(r=t.child=e.child,i=0;r!==null;)i=i|r.lanes|r.childLanes,r=r.sibling;r=i&~a}else r=0,t.child=null;return Hc(e,t,a,n,r)}if(n&536870912)t.memoizedState={baseLanes:0,cachePool:null},e!==null&&Ja(t,a===null?null:a.cachePool),a===null?Ao():ko(t,a),Io(t);else return r=t.lanes=536870912,Hc(e,t,a===null?n:a.baseLanes|n,n,r)}else a===null?(e!==null&&Ja(t,null),Ao(),Lo()):(Ja(t,a.cachePool),ko(t,a),Lo(),t.memoizedState=null);return Ic(e,t,i,n),t.child}function Vc(e,t){return e!==null&&e.tag===22||t.stateNode!==null||(t.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),t.sibling}function Hc(e,t,n,r,i){var a=qa();return a=a===null?null:{parent:Ma._currentValue,pool:a},t.memoizedState={baseLanes:n,cachePool:a},e!==null&&Ja(t,null),Ao(),Io(t),e!==null&&Ca(e,t,r,!0),t.childLanes=i,null}function Uc(e,t){return t=nl({mode:t.mode,children:t.children},e.mode),t.ref=e.ref,e.child=t,t.return=e,t}function Wc(e,t,n){return po(t,e.child,null,n),e=Uc(t,t.pendingProps),e.flags|=2,Ro(t),t.memoizedState=null,e}function Gc(e,t,n){var r=t.pendingProps,a=!!(t.flags&128);if(t.flags&=-129,e===null){if(z){if(r.mode===`hidden`)return e=Uc(t,r),t.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Vc(null,e);if(Fo(t),(e=R)?(e=am(e,sa),e=e!==null&&e.data===`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Zi===null?null:{id:Qi,overflow:$i},retryLane:536870912,hydrationErrors:null},n=Vi(e),n.return=t,t.child=n,aa=t,R=null)):e=null,e===null)throw la(t);return t.lanes=536870912,null}return Uc(t,r)}var o=e.memoizedState;if(o!==null){var s=o.dehydrated;if(Fo(t),a){if(t.flags&256)t.flags&=-257,t=Wc(e,t,n);else if(t.memoizedState!==null)t.child=e.child,t.flags|=128,t=null;else throw Error(i(558))}else if(Fc||Ca(e,t,n,!1),a=(n&e.childLanes)!==0,Fc||a){if(Do.current===null){if(r=K,r!==null&&(s=bt(r,n),s!==0&&s!==o.retryLane))throw o.retryLane=s,ki(e,s),Pd(r,e,s),Pc;Kd()}t=Wc(e,t,n)}else e=o.treeContext,R=lm(s.nextSibling),aa=t,z=!0,oa=null,sa=!1,e!==null&&ia(t,e),t=Uc(t,r),t.flags|=0x8001000;return t}return e=Ii(e.child,{mode:r.mode,children:r.children}),e.ref=t.ref,t.child=e,e.return=t,e}function Kc(e,t){var n=t.ref;if(n===null)e!==null&&e.ref!==null&&(t.flags|=4194816);else{if(typeof n!=`function`&&typeof n!=`object`)throw Error(i(284));(e===null||e.ref!==n)&&(t.flags|=4194816)}}function qc(e,t,n,r,i){return Ta(t),n=es(e,t,n,r,void 0,i),r=is(),e!==null&&!Fc?(as(e,t,i),dl(e,t,i)):(z&&r&&na(t),t.flags|=1,Ic(e,t,n,i),t.child)}function Jc(e,t,n,r,i,a){return Ta(t),t.updateQueue=null,n=ns(t,r,n,i),ts(e),r=is(),e!==null&&!Fc?(as(e,t,a),dl(e,t,a)):(z&&r&&na(t),t.flags|=1,Ic(e,t,n,a),t.child)}function Yc(e,t,n,r,i){if(Ta(t),t.stateNode===null){var a=Mi,o=n.contextType;typeof o==`object`&&o&&(a=Ea(o)),a=new n(r,a),t.memoizedState=a.state!==null&&a.state!==void 0?a.state:null,a.updater=xc,t.stateNode=a,a._reactInternals=t,a=t.stateNode,a.props=r,a.state=t.memoizedState,a.refs={},go(t),o=n.contextType,a.context=typeof o==`object`&&o?Ea(o):Mi,a.state=t.memoizedState,o=n.getDerivedStateFromProps,typeof o==`function`&&(bc(t,n,o,r),a.state=t.memoizedState),typeof n.getDerivedStateFromProps==`function`||typeof a.getSnapshotBeforeUpdate==`function`||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(o=a.state,typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount(),o!==a.state&&xc.enqueueReplaceState(a,a.state,null),wo(t,r,a,i),Co(),a.state=t.memoizedState),typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!0}else if(e===null){a=t.stateNode;var s=t.memoizedProps,c=wc(n,s);a.props=c;var l=a.context,u=n.contextType;o=Mi,typeof u==`object`&&u&&(o=Ea(u));var d=n.getDerivedStateFromProps;u=typeof d==`function`||typeof a.getSnapshotBeforeUpdate==`function`,s=t.pendingProps!==s,u||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(s||l!==o)&&Cc(t,a,r,o),ho=!1;var f=t.memoizedState;a.state=f,wo(t,r,a,i),Co(),l=t.memoizedState,s||f!==l||ho?(typeof d==`function`&&(bc(t,n,d,r),l=t.memoizedState),(c=ho||Sc(t,n,c,r,f,l,o))?(u||typeof a.UNSAFE_componentWillMount!=`function`&&typeof a.componentWillMount!=`function`||(typeof a.componentWillMount==`function`&&a.componentWillMount(),typeof a.UNSAFE_componentWillMount==`function`&&a.UNSAFE_componentWillMount()),typeof a.componentDidMount==`function`&&(t.flags|=4194308)):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),t.memoizedProps=r,t.memoizedState=l),a.props=r,a.state=l,a.context=o,r=c):(typeof a.componentDidMount==`function`&&(t.flags|=4194308),r=!1)}else{a=t.stateNode,_o(e,t),o=t.memoizedProps,u=wc(n,o),a.props=u,d=t.pendingProps,f=a.context,l=n.contextType,c=Mi,typeof l==`object`&&l&&(c=Ea(l)),s=n.getDerivedStateFromProps,(l=typeof s==`function`||typeof a.getSnapshotBeforeUpdate==`function`)||typeof a.UNSAFE_componentWillReceiveProps!=`function`&&typeof a.componentWillReceiveProps!=`function`||(o!==d||f!==c)&&Cc(t,a,r,c),ho=!1,f=t.memoizedState,a.state=f,wo(t,r,a,i),Co();var p=t.memoizedState;o!==d||f!==p||ho||e!==null&&e.dependencies!==null&&wa(e.dependencies)?(typeof s==`function`&&(bc(t,n,s,r),p=t.memoizedState),(u=ho||Sc(t,n,u,r,f,p,c)||e!==null&&e.dependencies!==null&&wa(e.dependencies))?(l||typeof a.UNSAFE_componentWillUpdate!=`function`&&typeof a.componentWillUpdate!=`function`||(typeof a.componentWillUpdate==`function`&&a.componentWillUpdate(r,p,c),typeof a.UNSAFE_componentWillUpdate==`function`&&a.UNSAFE_componentWillUpdate(r,p,c)),typeof a.componentDidUpdate==`function`&&(t.flags|=4),typeof a.getSnapshotBeforeUpdate==`function`&&(t.flags|=1024)):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),t.memoizedProps=r,t.memoizedState=p),a.props=r,a.state=p,a.context=c,r=u):(typeof a.componentDidUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=4),typeof a.getSnapshotBeforeUpdate!=`function`||o===e.memoizedProps&&f===e.memoizedState||(t.flags|=1024),r=!1)}return a=r,Kc(e,t),r=!!(t.flags&128),a||r?(a=t.stateNode,n=r&&typeof n.getDerivedStateFromError!=`function`?null:a.render(),t.flags|=1,e!==null&&r?(t.child=po(t,e.child,null,i),t.child=po(t,null,n,i)):Ic(e,t,n,i),t.memoizedState=a.state,e=t.child):e=dl(e,t,i),e}function Xc(e,t,n,r){return pa(),t.flags|=256,Ic(e,t,n,r),t.child}var Zc={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function Qc(e){return{baseLanes:e,cachePool:Ya()}}function $c(e,t,n){return e=e===null?0:e.childLanes&~n,t&&(e|=ud),e}function el(e,t,n){var r=t.pendingProps,i=!1,a=!!(t.flags&128),o;if((o=a)||(o=e!==null&&e.memoizedState===null?!1:!!(zo.current&2)),o&&(i=!0,t.flags&=-129),o=!!(t.flags&32),t.flags&=-33,e===null){if(z){if(i?Po(t):Lo(),(e=R)?(e=am(e,sa),e=e!==null&&e.data!==`&`?e:null,e!==null&&(t.memoizedState={dehydrated:e,treeContext:Zi===null?null:{id:Qi,overflow:$i},retryLane:536870912,hydrationErrors:null},n=Vi(e),n.return=t,t.child=n,aa=t,R=null)):e=null,e===null)throw la(t);return t.lanes=sm(e)?32:536870912,null}return a=r.children,r=r.fallback,i?(Lo(),i=t.mode,a=nl({mode:`hidden`,children:a},i),r=zi(r,i,n,null),a.return=t,r.return=t,a.sibling=r,t.child=a,r=t.child,r.memoizedState=Qc(n),r.childLanes=$c(e,o,n),t.memoizedState=Zc,Vc(null,r)):(Po(t),tl(t,a))}var s=e.memoizedState;if(s!==null){var c=s.dehydrated;if(c!==null)return il(e,t,a,o,r,c,s,n)}return i?(Lo(),i=r.fallback,a=t.mode,s=e.child,c=s.sibling,r=Ii(s,{mode:`hidden`,children:r.children}),r.subtreeFlags=s.subtreeFlags&0x47f00000,c===null?(i=zi(i,a,n,null),i.flags|=2):i=Ii(c,i),i.return=t,r.return=t,r.sibling=i,t.child=r,Vc(null,r),r=t.child,i=e.child.memoizedState,i===null?i=Qc(n):(a=i.cachePool,a===null?a=Ya():(s=Ma._currentValue,a=a.parent===s?a:{parent:s,pool:s}),i={baseLanes:i.baseLanes|n,cachePool:a}),r.memoizedState=i,r.childLanes=$c(e,o,n),t.memoizedState=Zc,Vc(e.child,r)):(Po(t),n=e.child,e=n.sibling,n=Ii(n,{mode:`visible`,children:r.children}),n.return=t,n.sibling=null,e!==null&&(o=t.deletions,o===null?(t.deletions=[e],t.flags|=16):o.push(e)),t.child=n,t.memoizedState=null,n)}function tl(e,t){return t=nl({mode:`visible`,children:t},e.mode),t.return=e,e.child=t}function nl(e,t){return e=Pi(22,e,null,t),e.lanes=0,e}function rl(e,t,n){return po(t,e.child,null,n),e=tl(t,t.pendingProps.children),e.flags|=2,t.memoizedState=null,e}function il(e,t,n,r,a,o,s,c){if(n)return t.flags&256?(Po(t),t.flags&=-257,rl(e,t,c)):t.memoizedState===null?(Lo(),o=a.fallback,s=t.mode,a=nl({mode:`visible`,children:a.children},s),o=zi(o,s,c,null),o.flags|=2,a.return=t,o.return=t,a.sibling=o,t.child=a,po(t,e.child,null,c),a=t.child,a.memoizedState=Qc(c),a.childLanes=$c(e,r,c),t.memoizedState=Zc,Vc(null,a)):(Lo(),t.child=e.child,t.flags|=128,null);if(Po(t),sm(o)){if(r=o.nextSibling&&o.nextSibling.dataset,r)var l=r.dgst;return r=l,r!==``&&(a=Error(i(419)),a.stack=``,a.digest=r,ha({value:a,source:null,stack:null})),rl(e,t,c)}if(Fc||Ca(e,t,c,!1),r=(c&e.childLanes)!==0,Fc||r){if(Do.current!==null)return rl(e,t,c);if(r=K,r!==null&&(a=bt(r,c),a!==0&&a!==s.retryLane))throw s.retryLane=a,ki(e,a),Pd(r,e,a),Pc;return om(o)||Kd(),rl(e,t,c)}return om(o)?(t.flags|=192,t.child=e.child,null):(e=s.treeContext,R=lm(o.nextSibling),aa=t,z=!0,oa=null,sa=!1,e!==null&&ia(t,e),t=tl(t,a.children),t.flags|=0x8001000,t)}function al(e,t,n){e.lanes|=t;var r=e.alternate;r!==null&&(r.lanes|=t),xa(e.return,t,n)}function ol(e){for(var t=null;e!==null;){var n=e.alternate;n!==null&&Ho(n)===null&&(t=e),e=e.sibling}return t}function sl(e,t,n,r,i,a){var o=e.memoizedState;o===null?e.memoizedState={isBackwards:t,rendering:null,renderingStartTime:0,last:r,tail:n,tailMode:i,treeForkCount:a}:(o.isBackwards=t,o.rendering=null,o.renderingStartTime=0,o.last=r,o.tail=n,o.tailMode=i,o.treeForkCount=a)}function cl(e){var t=e.child;for(e.child=null;t!==null;){var n=t.sibling;t.sibling=e.child,e.child=t,t=n}}function ll(e,t,n){var r=t.pendingProps,i=r.revealOrder,a=r.tail;r=r.children;var o=zo.current;if(t.flags&128)return Bo(t,o),null;var s=!!(o&2);if(s?(o=o&1|2,t.flags|=128):o&=1,Bo(t,o),i===`backwards`&&e!==null?(cl(e),Ic(e,t,r,n),cl(e)):Ic(e,t,r,n),r=z?Ji:0,!s&&e!==null&&e.flags&128)e:for(e=t.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&al(e,n,t);else if(e.tag===19)al(e,n,t);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===t)break;for(;e.sibling===null;){if(e.return===null||e.return===t)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(i){case`backwards`:n=ol(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null,cl(t)),sl(t,!0,i,null,a,r);break;case`unstable_legacy-backwards`:for(n=null,i=t.child,t.child=null;i!==null;){if(e=i.alternate,e!==null&&Ho(e)===null){t.child=i;break}e=i.sibling,i.sibling=n,n=i,i=e}sl(t,!0,n,null,a,r);break;case`together`:sl(t,!1,null,null,void 0,r);break;case`independent`:t.memoizedState=null;break;default:n=ol(t.child),n===null?(i=t.child,t.child=null):(i=n.sibling,n.sibling=null),sl(t,!1,i,n,a,r)}return t.child}function ul(e,t,n){var r=t.pendingProps;return ya(t,t.type,r.value),Ic(e,t,r.children,n),t.child}function dl(e,t,n){if(e!==null&&(t.dependencies=e.dependencies),sd|=t.lanes,(n&t.childLanes)===0){if(e!==null){if(Ca(e,t,n,!1),(n&t.childLanes)===0)return null}else return null}if(e!==null&&t.child!==e.child)throw Error(i(153));if(t.child!==null){for(e=t.child,n=Ii(e,e.pendingProps),t.child=n,n.return=t;e.sibling!==null;)e=e.sibling,n=n.sibling=Ii(e,e.pendingProps),n.return=t;n.sibling=null}return t.child}function fl(e,t){return(e.lanes&t)!==0||(e=e.dependencies,!!(e!==null&&wa(e)))}function pl(e,t,n){switch(t.tag){case 3:je(t,t.stateNode.containerInfo),ya(t,Ma,e.memoizedState.cache),pa();break;case 27:case 5:Ne(t);break;case 4:je(t,t.stateNode.containerInfo);break;case 10:ya(t,t.type,t.memoizedProps.value);break;case 31:if(t.memoizedState!==null)return t.flags|=128,Fo(t),null;break;case 13:var r=t.memoizedState;if(r!==null){if(r.dehydrated!==null)return Po(t),t.flags|=128,null;r=Ca(e,t,n,!1);var i=t.child.childLanes;return r||(n&i)!==0?el(e,t,n):(Po(t),e=dl(e,t,n),e===null?null:e.sibling)}Po(t);break;case 19:if(t.flags&128)return ll(e,t,n);if(i=!!(e.flags&128),r=(n&t.childLanes)!==0,r||=(Ca(e,t,n,!1),(n&t.childLanes)!==0),i){if(r)return ll(e,t,n);t.flags|=128}if(i=t.memoizedState,i!==null&&(i.rendering=null,i.tail=null,i.lastEffect=null),Bo(t,zo.current),r)break;return null;case 22:return t.lanes=0,Bc(e,t,n,t.pendingProps);case 24:ya(t,Ma,e.memoizedState.cache)}return dl(e,t,n)}function ml(e,t,n){if(e!==null){if(e.memoizedProps!==t.pendingProps)Fc=!0;else{if(!fl(e,n)&&!(t.flags&128))return Fc=!1,pl(e,t,n);Fc=!!(e.flags&131072)}}else Fc=!1,z&&t.flags&1048576&&ta(t,Ji,t.index);switch(t.lanes=0,t.tag){case 16:e:{var r=t.pendingProps;if(e=no(t.elementType),t.type=e,typeof e==`function`)Fi(e)?(r=wc(e,r),t.tag=1,t=Yc(null,t,e,r,n)):(t.tag=0,t=qc(null,t,e,r,n));else{if(e!=null){var a=e.$$typeof;if(a===ce){t.tag=11,t=Lc(null,t,e,r,n);break e}if(a===de){t.tag=14,t=Rc(null,t,e,r,n);break e}if(a===D){t.tag=10,t.type=e,t=ul(null,t,n);break e}}throw t=xe(e)||e,Error(i(306,t,``))}}return t;case 0:return qc(e,t,t.type,t.pendingProps,n);case 1:return r=t.type,a=wc(r,t.pendingProps),Yc(e,t,r,a,n);case 3:e:{if(je(t,t.stateNode.containerInfo),e===null)throw Error(i(387));r=t.pendingProps;var o=t.memoizedState;a=o.element,_o(e,t),wo(t,r,null,n);var s=t.memoizedState;if(r=s.cache,ya(t,Ma,r),r!==o.cache&&Sa(t,[Ma],n,!0),Co(),r=s.element,o.isDehydrated){if(o={element:r,isDehydrated:!1,cache:s.cache},t.updateQueue.baseState=o,t.memoizedState=o,t.flags&256){t=Xc(e,t,r,n);break e}if(r!==a){a=Wi(Error(i(424)),t),ha(a),t=Xc(e,t,r,n);break e}for(e=t.stateNode.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,R=lm(e.firstChild),aa=t,z=!0,oa=null,sa=!0,n=mo(t,null,r,n),t.child=n;n;)n.flags=n.flags&-3|0x8001000,n=n.sibling}else{if(pa(),r===a){t=dl(e,t,n);break e}Ic(e,t,r,n)}t=t.child}return t;case 26:return Kc(e,t),e===null?(n=Nm(t.type,null,t.pendingProps,null))?t.memoizedState=n:z||(t.stateNode=fp(t.type,t.pendingProps,ke.current,t)):t.memoizedState=Nm(t.type,e.memoizedProps,t.pendingProps,e.memoizedState),null;case 27:return Ne(t),e===null&&z&&(r=t.stateNode=hm(t.type,t.pendingProps,ke.current),aa=t,sa=!0,a=R,Sp(t.type)?(um=a,R=lm(r.firstChild)):R=a),Ic(e,t,t.pendingProps.children,n),Kc(e,t),e===null&&(t.flags|=4194304),t.child;case 5:return e===null&&z&&((a=r=R)&&(r=rm(r,t.type,t.pendingProps,sa),r===null?a=!1:(t.stateNode=r,aa=t,R=lm(r.firstChild),sa=!1,a=!0)),a||la(t)),Ne(t),a=t.type,o=t.pendingProps,s=e===null?null:e.memoizedProps,r=o.children,pp(a,o)?r=null:s!==null&&pp(a,s)&&(t.flags|=32),t.memoizedState!==null&&(a=es(e,t,rs,null,null,n),sh._currentValue=a),Kc(e,t),Ic(e,t,r,n),t.child;case 6:return e===null&&z&&((e=n=R)&&(n=im(n,t.pendingProps,sa),n===null?e=!1:(t.stateNode=n,aa=t,R=null,e=!0)),e||la(t)),null;case 13:return el(e,t,n);case 4:return je(t,t.stateNode.containerInfo),r=t.pendingProps,e===null?t.child=po(t,null,r,n):Ic(e,t,r,n),t.child;case 11:return Lc(e,t,t.type,t.pendingProps,n);case 7:return r=t.pendingProps,Kc(e,t),Ic(e,t,r,n),t.child;case 8:case 12:return Ic(e,t,t.pendingProps.children,n),t.child;case 10:return ul(e,t,n);case 9:return a=t.type._context,r=t.pendingProps.children,Ta(t),a=Ea(a),r=r(a),t.flags|=1,Ic(e,t,r,n),t.child;case 14:return Rc(e,t,t.type,t.pendingProps,n);case 15:return zc(e,t,t.type,t.pendingProps,n);case 19:return ll(e,t,n);case 31:return Gc(e,t,n);case 22:return Bc(e,t,n,t.pendingProps);case 24:return Ta(t),r=Ea(Ma),e===null?(a=qa(),a===null&&(a=K,o=Na(),a.pooledCache=o,o.refCount++,o!==null&&(a.pooledCacheLanes|=n),a=o),t.memoizedState={parent:r,cache:a},go(t),ya(t,Ma,a)):((e.lanes&n)!==0&&(_o(e,t),wo(t,null,null,n),Co()),a=e.memoizedState,o=t.memoizedState,a.parent===r?(r=o.cache,ya(t,Ma,r),r!==a.cache&&Sa(t,[Ma],n,!0)):(a={parent:r,cache:r},t.memoizedState=a,t.lanes===0&&(t.memoizedState=t.updateQueue.baseState=a),ya(t,Ma,r))),Ic(e,t,t.pendingProps.children,n),t.child;case 30:return t.stateNode===null&&(t.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=t.pendingProps,r.name!=null&&r.name!==`auto`?t.flags|=e===null?18882560:18874368:z&&na(t),e!==null&&e.memoizedProps.name!==r.name?t.flags|=4194816:Kc(e,t),Ic(e,t,r.children,n),t.child;case 29:throw t.pendingProps}throw Error(i(156,t.tag))}function hl(e){e.flags|=4}function gl(e,t,n,r,i){var a;if((a=!!(e.mode&32))&&(a=n===null?Jm(t,r):Jm(t,r)&&(r.src!==n.src||r.srcSet!==n.srcSet)),a){if(e.flags|=16777216,(i&335544128)===i){if(e.stateNode.complete)e.flags|=8192;else if(Ud())e.flags|=8192;else throw ro=$a,Za}}else e.flags&=-16777217}function _l(e,t){if(t.type!==`stylesheet`||t.state.loading&4)e.flags&=-16777217;else if(e.flags|=16777216,!Ym(t)){if(Ud())e.flags|=8192;else throw ro=$a,Za}}function vl(e,t){t!==null&&(e.flags|=4),e.flags&16384&&(t=e.tag===22?536870912:mt(),e.lanes|=t,dd|=t)}function yl(e,t){if(!z)switch(e.tailMode){case`visible`:break;case`collapsed`:for(var n=e.tail,r=null;n!==null;)n.alternate!==null&&(r=n),n=n.sibling;r===null?t||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(t=e.tail,n=null;t!==null;)t.alternate!==null&&(n=t),t=t.sibling;n===null?e.tail=null:n.sibling=null}}function H(e){var t=e.alternate!==null&&e.alternate.child===e.child,n=0,r=0;if(t)for(var i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags&0x47f00000,r|=i.flags&0x47f00000,i.return=e,i=i.sibling;else for(i=e.child;i!==null;)n|=i.lanes|i.childLanes,r|=i.subtreeFlags,r|=i.flags,i.return=e,i=i.sibling;return e.subtreeFlags|=r,e.childLanes=n,t}function bl(e,t,n){var r=t.pendingProps;switch(ra(t),t.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:case 1:return H(t),null;case 3:return n=t.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),t.memoizedState.cache!==r&&(t.flags|=2048),ba(Ma),Me(),n.pendingContext&&(n.context=n.pendingContext,n.pendingContext=null),(e===null||e.child===null)&&(fa(t)?hl(t):e===null||e.memoizedState.isDehydrated&&!(t.flags&256)||(t.flags|=1024,ma())),H(t),null;case 26:var a=t.type,o=t.memoizedState;return e===null?(hl(t),o===null?(H(t),gl(t,a,null,r,n)):(H(t),_l(t,o))):o?o===e.memoizedState?(H(t),t.flags&=-16777217):(hl(t),H(t),_l(t,o)):(e=e.memoizedProps,e!==r&&hl(t),H(t),gl(t,a,e,r,n)),null;case 27:if(Pe(t),n=ke.current,a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return H(t),t.subtreeFlags&=-33554433,null}e=De.current,fa(t)?ua(t,e):(e=hm(a,r,n),t.stateNode=e,hl(t))}return H(t),t.subtreeFlags&=-33554433,null;case 5:if(Pe(t),a=t.type,e!==null&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(!r){if(t.stateNode===null)throw Error(i(166));return H(t),t.subtreeFlags&=-33554433,null}if(o=De.current,fa(t))ua(t,o);else{var s=lp(ke.current);switch(o){case 1:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case 2:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;default:switch(a){case`svg`:o=s.createElementNS(`http://www.w3.org/2000/svg`,a);break;case`math`:o=s.createElementNS(`http://www.w3.org/1998/Math/MathML`,a);break;case`script`:o=s.createElement(`div`),o.innerHTML=`<script><\/script>`,o=o.removeChild(o.firstChild);break;case`select`:o=typeof r.is==`string`?s.createElement(`select`,{is:r.is}):s.createElement(`select`),r.multiple?o.multiple=!0:r.size&&(o.size=r.size);break;default:o=typeof r.is==`string`?s.createElement(a,{is:r.is}):s.createElement(a)}}o[Et]=t,o[Dt]=r;e:for(s=t.child;s!==null;){if(s.tag===5||s.tag===6)o.appendChild(s.stateNode);else if(s.tag!==4&&s.tag!==27&&s.child!==null){s.child.return=s,s=s.child;continue}if(s===t)break;for(;s.sibling===null;){if(s.return===null||s.return===t)break e;s=s.return}s.sibling.return=s.return,s=s.sibling}switch(t.stateNode=o,np(o,a,r),a){case`button`:case`input`:case`select`:case`textarea`:r=!!r.autoFocus;break;case`img`:r=!0;break;default:r=!1}r&&hl(t)}}return H(t),t.subtreeFlags&=-33554433,gl(t,t.type,e===null?null:e.memoizedProps,t.pendingProps,n),null;case 6:if(e&&t.stateNode!=null)e.memoizedProps!==r&&hl(t);else{if(typeof r!=`string`&&t.stateNode===null)throw Error(i(166));if(e=ke.current,fa(t)){if(e=t.stateNode,n=t.memoizedProps,r=null,a=aa,a!==null)switch(a.tag){case 27:case 5:r=a.memoizedProps}e[Et]=t,e=!!(e.nodeValue===n||r!==null&&!0===r.suppressHydrationWarning||ep(e.nodeValue,n)),e||la(t,!0)}else e=lp(e).createTextNode(r),e[Et]=t,t.stateNode=e}return H(t),null;case 31:if(n=t.memoizedState,e===null||e.memoizedState!==null){if(r=fa(t),n!==null){if(e===null){if(!r)throw Error(i(318));if(e=t.memoizedState,e=e===null?null:e.dehydrated,!e)throw Error(i(557));e[Et]=t}else pa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),e=!1}else n=ma(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=n),e=!0;if(!e)return t.flags&256?(Ro(t),t):(Ro(t),null);if(t.flags&128)throw Error(i(558))}return H(t),null;case 13:if(r=t.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(a=fa(t),r!==null&&r.dehydrated!==null){if(e===null){if(!a)throw Error(i(318));if(a=t.memoizedState,a=a===null?null:a.dehydrated,!a)throw Error(i(317));a[Et]=t}else pa(),!(t.flags&128)&&(t.memoizedState=null),t.flags|=4;H(t),a=!1}else a=ma(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),a=!0;if(!a)return t.flags&256?(Ro(t),t):(Ro(t),null)}return Ro(t),t.flags&128?(t.lanes=n,t):(n=r!==null,e=e!==null&&e.memoizedState!==null,n&&(r=t.child,a=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(a=r.alternate.memoizedState.cachePool.pool),o=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(o=r.memoizedState.cachePool.pool),o!==a&&(r.flags|=2048)),n!==e&&n&&(t.child.flags|=8192),vl(t,t.updateQueue),H(t),null);case 4:return Me(),e===null&&Wf(t.stateNode.containerInfo),t.flags|=67108864,H(t),null;case 10:return ba(t.type),H(t),null;case 19:if(Vo(t),r=t.memoizedState,r===null)return H(t),null;if(a=!!(t.flags&128),o=r.rendering,o===null){if(a)yl(r,!1);else{if(od!==0||e!==null&&e.flags&128)for(e=t.child;e!==null;){if(o=Ho(e),o!==null){for(t.flags|=128,yl(r,!1),e=o.updateQueue,t.updateQueue=e,vl(t,e),t.subtreeFlags=0,e=n,n=t.child;n!==null;)Li(n,e),n=n.sibling;return Bo(t,zo.current&1|2),z&&ea(t,r.treeForkCount),t.child}e=e.sibling}r.tail!==null&&Ke()>_d&&(t.flags|=128,a=!0,yl(r,!1),t.lanes=4194304)}}else{if(!a){if(e=Ho(o),e!==null){if(t.flags|=128,a=!0,e=e.updateQueue,t.updateQueue=e,vl(t,e),yl(r,!0),r.tail===null&&r.tailMode!==`collapsed`&&r.tailMode!==`visible`&&!o.alternate&&!z)return H(t),null}else 2*Ke()-r.renderingStartTime>_d&&n!==536870912&&(t.flags|=128,a=!0,yl(r,!1),t.lanes=4194304)}r.isBackwards?(o.sibling=t.child,t.child=o):(e=r.last,e===null?t.child=o:e.sibling=o,r.last=o)}if(r.tail!==null){e=r.tail;e:{for(n=e;n!==null;){if(n.alternate!==null){n=!1;break e}n=n.sibling}n=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=Ke(),e.sibling=null,o=zo.current,o=a?o&1|2:o&1,r.tailMode===`visible`||r.tailMode===`collapsed`||!n||z?Bo(t,o):(n=o,j(Mo,t),j(zo,n),No===null&&(No=t)),z&&ea(t,r.treeForkCount),e}return H(t),null;case 22:case 23:return Ro(t),jo(),r=t.memoizedState!==null,e===null?r&&(t.flags|=8192):e.memoizedState!==null!==r&&(t.flags|=8192),r?n&536870912&&!(t.flags&128)&&(H(t),t.subtreeFlags&6&&(t.flags|=8192)):H(t),n=t.updateQueue,n!==null&&vl(t,n.retryQueue),n=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),r=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(r=t.memoizedState.cachePool.pool),r!==n&&(t.flags|=2048),e!==null&&A(Ka),null;case 24:return n=null,e!==null&&(n=e.memoizedState.cache),t.memoizedState.cache!==n&&(t.flags|=2048),ba(Ma),H(t),null;case 25:return null;case 30:return t.flags|=33554432,H(t),null}throw Error(i(156,t.tag))}function xl(e,t){switch(ra(t),t.tag){case 1:return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 3:return ba(Ma),Me(),e=t.flags,e&65536&&!(e&128)?(t.flags=e&-65537|128,t):null;case 26:case 27:case 5:return Pe(t),null;case 31:if(t.memoizedState!==null){if(Ro(t),t.alternate===null)throw Error(i(340));pa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 13:if(Ro(t),e=t.memoizedState,e!==null&&e.dehydrated!==null){if(t.alternate===null)throw Error(i(340));pa()}return e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 19:return Vo(t),e=t.flags,e&65536?(t.flags=e&-65537|128,e=t.memoizedState,e!==null&&(e.rendering=null,e.tail=null),t.flags|=4,t):null;case 4:return Me(),null;case 10:return ba(t.type),null;case 22:case 23:return Ro(t),jo(),e!==null&&A(Ka),e=t.flags,e&65536?(t.flags=e&-65537|128,t):null;case 24:return ba(Ma),null;default:return null}}function Sl(e,t){switch(ra(t),t.tag){case 3:ba(Ma),Me();break;case 26:case 27:case 5:Pe(t);break;case 4:Me();break;case 31:t.memoizedState!==null&&Ro(t);break;case 13:Ro(t);break;case 19:Vo(t);break;case 10:ba(t.type);break;case 22:case 23:Ro(t),jo(),e!==null&&A(Ka);break;case 24:ba(Ma)}}function Cl(e,t){try{var n=t.updateQueue,r=n===null?null:n.lastEffect;if(r!==null){var i=r.next;n=i;do{if((n.tag&e)===e){r=void 0;var a=n.create,o=n.inst;r=a(),o.destroy=r}n=n.next}while(n!==i)}}catch(e){Z(t,t.return,e)}}function wl(e,t,n){try{var r=t.updateQueue,i=r===null?null:r.lastEffect;if(i!==null){var a=i.next;r=a;do{if((r.tag&e)===e){var o=r.inst,s=o.destroy;if(s!==void 0){o.destroy=void 0,i=t;var c=n,l=s;try{l()}catch(e){Z(i,c,e)}}}r=r.next}while(r!==a)}}catch(e){Z(t,t.return,e)}}function Tl(e){var t=e.updateQueue;if(t!==null){var n=e.stateNode;try{Eo(t,n)}catch(t){Z(e,e.return,t)}}}function El(e,t,n){n.props=wc(e.type,e.memoizedProps),n.state=e.memoizedState;try{n.componentWillUnmount()}catch(n){Z(e,t,n)}}function Dl(e,t){try{var n=e.ref;if(n!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var i=e.stateNode,a=yi(e.memoizedProps,i);(i.ref===null||i.ref.name!==a)&&(i.ref=Pp(a)),r=i.ref;break;case 7:if(e.stateNode===null){var o=new Fp(e);h(e.child,!1,Qp,o,void 0,void 0),e.stateNode=o}r=e.stateNode;break;default:r=e.stateNode}typeof n==`function`?e.refCleanup=n(r):n.current=r}}catch(n){Z(e,t,n)}}function Ol(e,t){var n=e.ref,r=e.refCleanup;if(n!==null){if(typeof r==`function`)try{r()}catch(n){Z(e,t,n)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof n==`function`)try{n(null)}catch(n){Z(e,t,n)}else n.current=null}}function kl(e,t){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&t!==null)for(var n=0;n<t.length;n++)em(e.stateNode,t[n])}function Al(e){for(var t=e.return;t!==null&&(Nl(t)&&em(e.stateNode,t.stateNode),!Ml(t));)t=t.return}function jl(e){for(var t=e.return;t!==null&&(Nl(t)&&tm(e.stateNode,t.stateNode),!Ml(t));)t=t.return}function Ml(e){return e.tag===5||e.tag===3||e.tag===27}function Nl(e){return e&&e.tag===7&&e.stateNode!==null}function Pl(e){var t=e.type,n=e.memoizedProps,r=e.stateNode;try{switch(t){case`button`:case`input`:case`select`:case`textarea`:n.autoFocus&&r.focus();break;case`img`:n.src?r.src=n.src:n.srcSet&&(r.srcset=n.srcSet)}}catch(t){Z(e,e.return,t)}}function Fl(e,t,n){try{var r=e.stateNode;ip(r,e.type,n,t),r[Dt]=t}catch(t){Z(e,e.return,t)}}function Il(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Sp(e.type)||e.tag===4}function Ll(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||Il(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Sp(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function Rl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?(n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n).insertBefore(i,t):(t=n.nodeType===9?n.body:n.nodeName===`HTML`?n.ownerDocument.body:n,t.appendChild(i),n=n._reactRootContainer,n!=null||t.onclick!==null||(t.onclick=Sn)),kl(e,r),F=!0;else if(i!==4&&(i===27&&(kl(e,r),r=null,Sp(e.type)&&(n=e.stateNode,t=null)),e=e.child,e!==null))for(Rl(e,t,n,r),e=e.sibling;e!==null;)Rl(e,t,n,r),e=e.sibling}function zl(e,t,n,r){var i=e.tag;if(i===5||i===6)i=e.stateNode,t?n.insertBefore(i,t):n.appendChild(i),kl(e,r),F=!0;else if(i!==4&&(i===27&&(kl(e,r),r=null,Sp(e.type)&&(n=e.stateNode)),e=e.child,e!==null))for(zl(e,t,n,r),e=e.sibling;e!==null;)zl(e,t,n,r),e=e.sibling}function Bl(e){var t=e.stateNode,n=e.memoizedProps;try{for(var r=e.type,i=t.attributes;i.length;)t.removeAttributeNode(i[0]);np(t,r,n),t[Et]=e,t[Dt]=n}catch(t){Z(e,e.return,t)}}var Vl=!1,Hl=null;function Ul(e){(e.tag===30||e.subtreeFlags&33554432)&&(Vl=!0)}var Wl=null;function Gl(){var e=Wl;return Wl=null,e}var Kl=0;function ql(e,t,n,r,i){return Kl=0,Jl(e.child,t,n,r,i)}function Jl(e,t,n,r,i){for(var a=!1;e!==null;){if(e.tag===5){var o=e.stateNode;if(r!==null){var s=Op(o);r.push(s),s.view&&(a=!0)}else a||Op(o).view&&(a=!0);Vl=!0,Tp(o,Kl===0?t:t+`_`+Kl,n),Kl++}else e.tag===22&&e.memoizedState!==null||e.tag===30&&i||Jl(e.child,t,n,r,i)&&(a=!0);e=e.sibling}return a}function Yl(e,t){for(;e!==null;)e.tag===5?Ep(e.stateNode,e.memoizedProps):e.tag===22&&e.memoizedState!==null||e.tag===30&&t||Yl(e.child,t),e=e.sibling}function Xl(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Xl(e),e.tag===30&&e.flags&18874368&&e.stateNode.paired)){var t=e.memoizedProps;if(t.name==null||t.name===`auto`)throw Error(i(544));var n=t.name;t=xi(t.default,t.share),t!==`none`&&(ql(e,n,t,null,!1)||Yl(e.child,!1))}e=e.sibling}}function Zl(e,t){if(e.tag===30){var n=e.stateNode,r=e.memoizedProps,i=yi(r,n),a=xi(r.default,n.paired?r.share:r.enter);a===`none`?Xl(e):ql(e,i,a,null,!1)?(Xl(e),n.paired||t||Nd(e,r.onEnter)):Yl(e.child,!1)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)Zl(e,t),e=e.sibling;else Xl(e)}function Ql(e){if(Hl!==null&&Hl.size!==0){var t=Hl;if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var n=e.memoizedProps,r=n.name;if(r!=null&&r!==`auto`){var i=t.get(r);if(i!==void 0){var a=xi(n.default,n.share);if(a!==`none`&&(ql(e,r,a,null,!1)?(a=e.stateNode,i.paired=a,a.paired=i,Nd(e,n.onShare)):Yl(e.child,!1)),t.delete(r),t.size===0)break}}}Ql(e)}e=e.sibling}}}function $l(e){if(e.tag===30){var t=e.memoizedProps,n=yi(t,e.stateNode),r=Hl===null?void 0:Hl.get(n),i=xi(t.default,r===void 0?t.exit:t.share);i!==`none`&&(ql(e,n,i,null,!1)?r===void 0?Nd(e,t.onExit):(i=e.stateNode,r.paired=i,i.paired=r,Hl.delete(n),Nd(e,t.onShare)):Yl(e.child,!1)),Hl!==null&&Ql(e)}else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)$l(e),e=e.sibling;else Hl!==null&&Ql(e)}function eu(e){for(e=e.child;e!==null;){if(e.tag===30){var t=e.memoizedProps,n=yi(t,e.stateNode);t=xi(t.default,t.update),e.flags&=-5,t!==`none`&&ql(e,n,t,e.memoizedState=[],!1)}else e.subtreeFlags&33554432&&eu(e);e=e.sibling}}function tu(e){if(e.subtreeFlags&18874368)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&e.flags&18874368){var t=e.stateNode;t.paired!==null&&(t.paired=null,Yl(e.child,!1))}tu(e)}e=e.sibling}}function nu(e){if(e.tag===30)e.stateNode.paired=null,Yl(e.child,!1),tu(e);else if(e.subtreeFlags&33554432)for(e=e.child;e!==null;)nu(e),e=e.sibling;else tu(e)}function ru(e){for(e=e.child;e!==null;)e.tag===30?Yl(e.child,!1):e.subtreeFlags&33554432&&ru(e),e=e.sibling}function iu(e,t,n,r,i,a,o){for(var s=!1;t!==null;){if(t.tag===5){var c=t.stateNode;if(a!==null&&Kl<a.length){var l=a[Kl],u=Op(c);(l.view||u.view)&&(s=!0);var d;if(d=!(e.flags&4)){if(u.clip)d=!0;else{d=l.rect;var f=u.rect;d=d.y!==f.y||d.x!==f.x||d.height!==f.height||d.width!==f.width}}d&&(e.flags|=4),u.abs?u=!l.abs:(l=l.rect,u=u.rect,u=l.height!==u.height||l.width!==u.width),u&&(e.flags|=32)}else e.flags|=32;e.flags&4&&Tp(c,Kl===0?n:n+`_`+Kl,i),s&&e.flags&4||(Wl===null&&(Wl=[]),Wl.push(c,Kl===0?r:r+`_`+Kl,t.memoizedProps)),Kl++}else(t.tag!==22||t.memoizedState===null)&&(t.tag===30&&o?e.flags|=t.flags&32:iu(e,t.child,n,r,i,a,o)&&(s=!0));t=t.sibling}return s}function au(e,t){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,r=e.stateNode,i=yi(n,r),a=xi(n.default,n.update);if(t){r=r.clones;var o=r===null?null:r.map(kp)}else o=e.memoizedState,e.memoizedState=null;r=e;var s=e.child;Kl=0,i=iu(r,s,i,i,a,o,!1),e.flags&4&&i&&(t||Nd(e,n.onUpdate))}else e.subtreeFlags&33554432&&au(e,t);e=e.sibling}}var ou=!1,U=!1,su=!1,cu=!1,lu=typeof WeakSet==`function`?WeakSet:Set,uu=null,du=!1,fu=!1,pu=!1,mu=!1;function hu(e,t,n){if(e=e.containerInfo,sp=gh,e=Yr(e),Xr(e)){if(`selectionStart`in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var i=r.getSelection&&r.getSelection();if(i&&i.rangeCount!==0){r=i.anchorNode;var a=i.anchorOffset,o=i.focusNode;i=i.focusOffset;try{r.nodeType,o.nodeType}catch{r=null;break e}var s=0,c=-1,l=-1,u=0,d=0,f=e,p=null;t:for(;;){for(var m;f!==r||a!==0&&f.nodeType!==3||(c=s+a),f!==o||i!==0&&f.nodeType!==3||(l=s+i),f.nodeType===3&&(s+=f.nodeValue.length),(m=f.firstChild)!==null;)p=f,f=m;for(;;){if(f===e)break t;if(p===r&&++u===a&&(c=s),p===o&&++d===i&&(l=s),(m=f.nextSibling)!==null)break;f=p,p=f.parentNode}f=m}r=c===-1||l===-1?null:{start:c,end:l}}else r=null}r||={start:0,end:0}}else r=null;for(cp={focusedElem:e,selectionRange:r},gh=!1,n=(n&335544064)===n,uu=t,t=n?9270:1024;uu!==null;){if(e=uu,n&&(r=e.deletions,r!==null))for(a=0;a<r.length;a++)n&&$l(r[a]);if(e.alternate===null&&e.flags&2)n&&Ul(e),gu(n);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&n&&$l(r),gu(n);continue}if(r!==null&&r.memoizedState!==null){n&&Ul(e),gu(n);continue}}r=e.child,(e.subtreeFlags&t)!==0&&r!==null?(r.return=e,uu=r):(n&&eu(e),gu(n))}}Hl=null}function gu(e){for(;uu!==null;){var t=uu,n=e,r=t.alternate,a=t.flags;switch(t.tag){case 0:case 11:case 15:break;case 1:if(a&1024&&r!==null){n=void 0,a=r.memoizedProps,r=r.memoizedState;var o=t.stateNode;try{var s=wc(t.type,a);n=o.getSnapshotBeforeUpdate(s,r),o.__reactInternalSnapshotBeforeUpdate=n}catch(e){Z(t,t.return,e)}}break;case 3:if(a&1024){if(r=t.stateNode.containerInfo,n=r.nodeType,n===9)nm(r);else if(n===1)switch(r.nodeName){case`HEAD`:case`HTML`:case`BODY`:nm(r);break;default:r.textContent=``}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:n&&r!==null&&(n=yi(r.memoizedProps,r.stateNode),a=t.memoizedProps,a=xi(a.default,a.update),a!==`none`&&ql(r,n,a,r.memoizedState=[],!0));break;default:if(a&1024)throw Error(i(163))}if(r=t.sibling,r!==null){r.return=t.return,uu=r;break}uu=t.return}}function _u(e,t,n){var r=n.flags;switch(n.tag){case 0:case 11:case 15:Iu(e,n),r&4&&Cl(5,n);break;case 1:if(Iu(e,n),r&4){if(e=n.stateNode,t===null)try{e.componentDidMount()}catch(e){Z(n,n.return,e)}else{var i=wc(n.type,t.memoizedProps);t=t.memoizedState;try{e.componentDidUpdate(i,t,e.__reactInternalSnapshotBeforeUpdate)}catch(e){Z(n,n.return,e)}}}r&64&&Tl(n),r&512&&Dl(n,n.return);break;case 3:if(Iu(e,n),r&64&&(e=n.updateQueue,e!==null)){if(t=null,n.child!==null)switch(n.child.tag){case 27:case 5:case 1:t=n.child.stateNode}try{Eo(e,t)}catch(e){Z(n,n.return,e)}}break;case 27:t===null&&r&4&&Bl(n);case 26:case 5:Iu(e,n),t===null&&r&4&&Pl(n),r&512&&Dl(n,n.return);break;case 12:Iu(e,n);break;case 31:Iu(e,n),r&4&&Tu(e,n);break;case 13:Iu(e,n),r&4&&Eu(e,n),r&64&&(e=n.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(n=_f.bind(null,n),cm(e,n))));break;case 22:if(r=n.memoizedState!==null||ou,!r){var a=t!==null&&t.memoizedState!==null||U;t=ou,i=U,ou=r,(U=a)&&!i?(r=2,n.subtreeFlags&8772&&(r|=1),Ru(e,n,r)):Iu(e,n),ou=t,U=i}break;case 30:Iu(e,n),r&512&&Dl(n,n.return);break;case 7:r&512&&Dl(n,n.return);default:Iu(e,n)}}function vu(e,t){for(e=e.child;e!==null;)yu(e,t),e=e.sibling}function yu(e,t){switch(e.tag){case 5:case 26:try{var n=e.stateNode;if(t){var r=n.style;typeof r.setProperty==`function`?r.setProperty(`display`,`none`,`important`):r.display=`none`}else{var i=e.stateNode,a=e.memoizedProps.style,o=a!=null&&a.hasOwnProperty(`display`)?a.display:null;i.style.display=o==null||typeof o==`boolean`?``:(``+o).trim()}}catch(t){Z(e,e.return,t)}bu(e,t);break;case 6:try{e.stateNode.nodeValue=t?``:e.memoizedProps,F=!0}catch(t){Z(e,e.return,t)}break;case 18:try{var s=e.stateNode;t?wp(s,!0):wp(e.stateNode,!1)}catch(t){Z(e,e.return,t)}break;case 22:case 23:e.memoizedState===null&&vu(e,t);break;default:vu(e,t)}}function bu(e,t){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var n=e,r=t;switch(n.tag){case 4:yu(n,r);break e;case 22:n.memoizedState===null&&bu(n,r);break e;default:bu(n,r)}}e=e.sibling}}function xu(e){var t=e.alternate;t!==null&&(e.alternate=null,xu(t)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(t=e.stateNode,t!==null&&Ft(t)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var W=null,Su=!1;function Cu(e,t,n){for(n=n.child;n!==null;)wu(e,t,n),n=n.sibling}function wu(e,t,n){if(nt&&typeof nt.onCommitFiberUnmount==`function`)try{nt.onCommitFiberUnmount(tt,n)}catch{}switch(n.tag){case 26:U||Ol(n,t),Cu(e,t,n),n.memoizedState?n.memoizedState.count--:n.stateNode&&!U&&(n=n.stateNode,n.parentNode.removeChild(n));break;case 27:U||Ol(n,t),jl(n);var r=W,i=Su;Sp(n.type)&&(W=n.stateNode,Su=!1),Cu(e,t,n),gm(n.stateNode,n.type,n.memoizedProps),W=r,Su=i;break;case 5:U||Ol(n,t),jl(n);case 6:if(n.tag===6&&jl(n),r=W,i=Su,W=null,Cu(e,t,n),W=r,Su=i,W!==null){if(Su)try{(W.nodeType===9?W.body:W.nodeName===`HTML`?W.ownerDocument.body:W).removeChild(n.stateNode),F=!0}catch(e){Z(n,t,e)}else try{W.removeChild(n.stateNode),F=!0}catch(e){Z(n,t,e)}}break;case 18:W!==null&&(Su?(e=W,Cp(e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,n.stateNode),Hh(e)):Cp(W,n.stateNode));break;case 4:r=W,i=Su,W=n.stateNode.containerInfo,Su=!0,Cu(e,t,n),W=r,Su=i;break;case 0:case 11:case 14:case 15:wl(2,n,t),U||wl(4,n,t),Cu(e,t,n);break;case 1:U||(Ol(n,t),r=n.stateNode,typeof r.componentWillUnmount==`function`&&El(n,t,r)),Cu(e,t,n);break;case 21:Cu(e,t,n);break;case 22:U=(r=U)||n.memoizedState!==null,Cu(e,t,n),U=r;break;case 30:Ol(n,t),Cu(e,t,n);break;case 7:U||Ol(n,t),Cu(e,t,n);break;default:Cu(e,t,n)}}function Tu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Hh(e)}catch(e){Z(t,t.return,e)}}}function Eu(e,t){if(t.memoizedState===null&&(e=t.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Hh(e)}catch(e){Z(t,t.return,e)}}function Du(e){switch(e.tag){case 31:case 13:case 19:var t=e.stateNode;return t===null&&(t=e.stateNode=new lu),t;case 22:return e=e.stateNode,t=e._retryCache,t===null&&(t=e._retryCache=new lu),t;default:throw Error(i(435,e.tag))}}function Ou(e,t){var n=Du(e);t.forEach(function(t){if(!n.has(t)){n.add(t);var r=vf.bind(null,e,t);t.then(r,r)}})}function ku(e,t,n){var r=t.deletions;if(r!==null)for(var a=0;a<r.length;a++){var o=r[a],s=e,c=t,l=c;e:for(;l!==null;){switch(l.tag){case 27:if(Sp(l.type)){W=l.stateNode,Su=!1;break e}break;case 5:W=l.stateNode,Su=!1;break e;case 3:case 4:W=l.stateNode.containerInfo,Su=!0;break e}l=l.return}if(W===null)throw Error(i(160));wu(s,c,o),W=null,Su=!1,s=o.alternate,s!==null&&(s.return=null),o.return=null}if(t.subtreeFlags&13886)for(t=t.child;t!==null;)ju(t,e,n),t=t.sibling}var Au=null;function ju(e,t,n){var r=e.alternate,a=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(a&4&&(r=e.updateQueue,r=r===null?null:r.events,r!==null))for(var o=0;o<r.length;o++){var s=r[o];s.ref.impl=s.nextImpl}ku(t,e,n),Mu(e),a&4&&(wl(3,e,e.return),Cl(3,e),wl(5,e,e.return));break;case 1:ku(t,e,n),Mu(e),a&512&&(U||r===null||Ol(r,r.return)),a&64&&ou&&(e=e.updateQueue,e!==null&&(t=e.callbacks,t!==null&&(n=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=n===null?t:n.concat(t))));break;case 26:if(o=Au,ku(t,e,n),Mu(e),a&512&&(U||r===null||Ol(r,r.return)),a&4){if(a=r===null?null:r.memoizedState,n=e.memoizedState,r===null){if(n===null){if(e.stateNode===null){if(ou)e.stateNode=fp(e.type,e.memoizedProps,t.containerInfo,e);else{e:{t=e.type,n=e.memoizedProps,a=o.ownerDocument||o;t:switch(t){case`title`:r=a.getElementsByTagName(`title`)[0],(!r||r[Nt]||r[Et]||r.namespaceURI===`http://www.w3.org/2000/svg`||r.hasAttribute(`itemprop`))&&(r=a.createElement(t),a.head.insertBefore(r,a.querySelector(`head > title`))),np(r,t,n),r[Et]=e,Bt(r),t=r;break e;case`link`:if(o=Gm(`link`,`href`,a).get(t+(n.href||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`href`)===(n.href==null||n.href===``?null:n.href)&&r.getAttribute(`rel`)===(n.rel==null?null:n.rel)&&r.getAttribute(`title`)===(n.title==null?null:n.title)&&r.getAttribute(`crossorigin`)===(n.crossOrigin==null?null:n.crossOrigin)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;case`meta`:if(o=Gm(`meta`,`content`,a).get(t+(n.content||``))){for(s=0;s<o.length;s++)if(r=o[s],r.getAttribute(`content`)===(n.content==null?null:``+n.content)&&r.getAttribute(`name`)===(n.name==null?null:n.name)&&r.getAttribute(`property`)===(n.property==null?null:n.property)&&r.getAttribute(`http-equiv`)===(n.httpEquiv==null?null:n.httpEquiv)&&r.getAttribute(`charset`)===(n.charSet==null?null:n.charSet)){o.splice(s,1);break t}}r=a.createElement(t),np(r,t,n),a.head.appendChild(r);break;default:throw Error(i(468,t))}r[Et]=e,Bt(r),t=r}e.stateNode=t}}else ou||Km(o,e.type,e.stateNode)}else e.stateNode=Bm(o,n,e.memoizedProps)}else a===n?n===null&&e.stateNode!==null&&Fl(e,e.memoizedProps,r.memoizedProps):(a===null?(t=r.stateNode,t===null||U||t.parentNode.removeChild(t)):a.count--,n===null?ou||Km(o,e.type,e.stateNode):Bm(o,n,e.memoizedProps))}break;case 27:ku(t,e,n),Mu(e),a&512&&(U||r===null||Ol(r,r.return)),r!==null&&a&4&&Fl(e,e.memoizedProps,r.memoizedProps);break;case 5:if(o=su,su=!1,ku(t,e,n),su=o,Mu(e),a&512&&(U||r===null||Ol(r,r.return)),e.flags&32){t=e.stateNode;try{mn(t,``),F=!0}catch(t){Z(e,e.return,t)}}a&4&&e.stateNode!=null&&(t=e.memoizedProps,Fl(e,t,r===null?t:r.memoizedProps)),a&1024&&(cu=!0);break;case 6:if(ku(t,e,n),Mu(e),a&4){if(e.stateNode===null)throw Error(i(162));t=e.memoizedProps,n=e.stateNode;try{n.nodeValue=t,F=!0}catch(t){Z(e,e.return,t)}}break;case 3:if(F=!1,Wm=null,o=Au,Au=bm(t.containerInfo),ku(t,e,n),Au=o,Mu(e),a&4&&r!==null&&r.memoizedState.isDehydrated)try{Hh(t.containerInfo)}catch(t){Z(e,e.return,t)}cu&&(cu=!1,Nu(e)),F=!1;break;case 4:a=su,su=ou,r=Xt(),o=Au,Au=bm(e.stateNode.containerInfo),ku(t,e,n),Mu(e),Au=o,F&&fu&&(pu=!0),F=r,su=a;break;case 12:ku(t,e,n),Mu(e);break;case 31:ku(t,e,n),Mu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 13:ku(t,e,n),Mu(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(hd=Ke()),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 22:o=e.memoizedState!==null,s=r!==null&&r.memoizedState!==null;var c=ou,l=U,u=su;ou=c||o,su=u||o,U=l||s,ku(t,e,n),U=l,su=u,ou=c,Mu(e),a&8192&&(t=e.stateNode,t._visibility=o?t._visibility&-2:t._visibility|1,!o||r===null||s||ou||U||(t=s||U,n=ou,r=U,ou=o||ou,U=t,Lu(e,2),ou=n,U=r),!o&&su||vu(e,o)),a&4&&(t=e.updateQueue,t!==null&&(n=t.retryQueue,n!==null&&(t.retryQueue=null,Ou(e,n))));break;case 19:ku(t,e,n),Mu(e),a&4&&(t=e.updateQueue,t!==null&&(e.updateQueue=null,Ou(e,t)));break;case 30:a&512&&(U||r===null||Ol(r,r.return)),a=Xt(),o=fu,s=(n&335544064)===n,c=e.memoizedProps,fu=s&&xi(c.default,c.update)!==`none`,ku(t,e,n),Mu(e),s&&r!==null&&F&&(e.flags|=4),fu=o,F=a;break;case 21:break;case 7:a&512&&(U||r===null||Ol(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:ku(t,e,n),Mu(e)}}function Mu(e){var t=e.flags;if(t&2){try{for(var n,r=e.return;r!==null;){if(Il(r)){n=r;break}r=r.return}r=null;for(var a=e.return;a!==null;){if(Nl(a)){var o=a.stateNode;r===null?r=[o]:r.push(o)}if(Ml(a))break;a=a.return}var s=r;if(n==null)throw Error(i(160));switch(n.tag){case 27:var c=n.stateNode;zl(e,Ll(e),c,s);break;case 5:var l=n.stateNode;n.flags&32&&(mn(l,``),n.flags&=-33),zl(e,Ll(e),l,s);break;case 3:case 4:var u=n.stateNode.containerInfo;Rl(e,Ll(e),u,s);break;default:throw Error(i(161))}}catch(t){Z(e,e.return,t)}e.flags&=-3}t&4096&&(e.flags&=-4097)}function Nu(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var t=e;Nu(t),t.tag===5&&t.flags&1024&&(t=t.stateNode,gh=!0,t.reset(),gh=!1),e=e.sibling}}function Pu(e,t){if(t.subtreeFlags&9270)for(t=t.child;t!==null;)Fu(t,e),t=t.sibling;else au(t,!1)}function Fu(e,t){var n=e.alternate;if(n===null)Zl(e,!1);else switch(e.tag){case 3:if(mu=du=!1,Gl(),Pu(t,e),!du&&!pu){if(e=Wl,e!==null)for(var r=0;r<e.length;r+=3){n=e[r];var i=e[r+1];Ep(n,e[r+2]),n=n.ownerDocument.documentElement,n!==null&&n.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(`+i+`)`})}e=t.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===``&&(e.style.viewTransitionName=`none`,e.animate({opacity:[0,0],pointerEvents:[`none`,`none`]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition-group(root)`}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:`forwards`,pseudoElement:`::view-transition`})),mu=!0}Wl=null;break;case 5:Pu(t,e);break;case 4:r=du,du=!1,Pu(t,e),du&&(pu=!0),du=r;break;case 22:e.memoizedState===null&&(n.memoizedState===null?Pu(t,e):Zl(e,!1));break;case 30:r=du,i=Gl(),du=!1,Pu(t,e),du&&(e.flags|=4);var a=e.memoizedProps,o=e.stateNode;t=yi(a,o),o=yi(n.memoizedProps,o);var s=xi(a.default,a.update);s===`none`?t=!1:(a=n.memoizedState,n.memoizedState=null,n=e.child,Kl=0,t=iu(e,n,t,o,s,a,!0),Kl!==(a===null?0:a.length)&&(e.flags|=32)),e.flags&4&&t?(Nd(e,e.memoizedProps.onUpdate),Wl=i):i!==null&&(i.push.apply(i,Wl),Wl=i),du=e.flags&32?!0:r;break;default:Pu(t,e)}}function Iu(e,t){if(t.subtreeFlags&8772)for(t=t.child;t!==null;)_u(e,t.alternate,t),t=t.sibling}function Lu(e,t){for(e=e.child;e!==null;){var n=e,r=t;switch(n.tag){case 0:case 11:case 14:case 15:wl(4,n,n.return),Lu(n,r);break;case 1:Ol(n,n.return);var i=n.stateNode;typeof i.componentWillUnmount==`function`&&El(n,n.return,i),Lu(n,r);break;case 27:r&2&&gm(n.stateNode,n.type,n.memoizedProps);case 5:Ol(n,n.return),n.tag!==5&&n.tag!==27||jl(n),Lu(n,r);break;case 6:jl(n);break;case 26:Ol(n,n.return),i=n.stateNode,n.memoizedState!==null||i===null||U||i.parentNode.removeChild(i),Lu(n,r);break;case 22:n.memoizedState===null&&Lu(n,r);break;case 30:Ol(n,n.return),Lu(n,r);break;case 7:Ol(n,n.return);default:Lu(n,r)}e=e.sibling}}function Ru(e,t,n){for(n=t.subtreeFlags&8772?n:n&-2,t=t.child;t!==null;){var r=t.alternate,i=e,a=t,o=a.flags,s=!!(n&1);switch(a.tag){case 0:case 11:case 15:Ru(i,a,n),Cl(4,a);break;case 1:if(Ru(i,a,n),r=a,i=r.stateNode,typeof i.componentDidMount==`function`)try{i.componentDidMount()}catch(e){Z(r,r.return,e)}if(r=a,i=r.updateQueue,i!==null){var c=r.stateNode;try{var l=i.shared.hiddenCallbacks;if(l!==null)for(i.shared.hiddenCallbacks=null,i=0;i<l.length;i++)To(l[i],c)}catch(e){Z(r,r.return,e)}}s&&o&64&&Tl(a),Dl(a,a.return);break;case 27:n&2&&Bl(a);case 5:a.tag!==5&&a.tag!==27||Al(a),Ru(i,a,n),s&&r===null&&o&4&&Pl(a),Dl(a,a.return);break;case 6:Al(a);break;case 26:c=a.stateNode,a.memoizedState!==null||c===null||ou||Km(bm(c.ownerDocument),a.type,c),Ru(i,a,n),s&&r===null&&o&4&&Pl(a),Dl(a,a.return);break;case 12:Ru(i,a,n);break;case 31:Ru(i,a,n),s&&o&4&&Tu(i,a);break;case 13:Ru(i,a,n),s&&o&4&&Eu(i,a);break;case 22:a.memoizedState===null&&Ru(i,a,n),Dl(a,a.return);break;case 30:Ru(i,a,n),Dl(a,a.return);break;case 7:Dl(a,a.return);default:Ru(i,a,n)}t=t.sibling}}function zu(e,t){var n=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(n=e.memoizedState.cachePool.pool),e=null,t.memoizedState!==null&&t.memoizedState.cachePool!==null&&(e=t.memoizedState.cachePool.pool),e!==n&&(e!=null&&e.refCount++,n!=null&&Pa(n))}function Bu(e,t){e=null,t.alternate!==null&&(e=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==e&&(t.refCount++,e!=null&&Pa(e))}function Vu(e,t,n,r){var i=(n&335544064)===n;if(t.subtreeFlags&(i?10262:10256))for(t=t.child;t!==null;)Hu(e,t,n,r),t=t.sibling;else i&&ru(t)}function Hu(e,t,n,r){var i=(n&335544064)===n;i&&t.alternate===null&&t.return!==null&&t.return.alternate!==null&&nu(t);var a=t.flags;switch(t.tag){case 0:case 11:case 15:Vu(e,t,n,r),a&2048&&Cl(9,t);break;case 1:Vu(e,t,n,r);break;case 3:Vu(e,t,n,r),i&&mu&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName===`HTML`?e.ownerDocument.body:e,e.style.viewTransitionName===`root`&&(e.style.viewTransitionName=``),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===`none`&&(e.style.viewTransitionName=``)),a&2048&&(a=null,t.alternate!==null&&(a=t.alternate.memoizedState.cache),t=t.memoizedState.cache,t!==a&&(t.refCount++,a!=null&&Pa(a)));break;case 12:if(a&2048){Vu(e,t,n,r),a=t.stateNode;try{var o=t.memoizedProps,s=o.id,c=o.onPostCommit;typeof c==`function`&&c(s,t.alternate===null?`mount`:`update`,a.passiveEffectDuration,-0)}catch(e){Z(t,t.return,e)}}else Vu(e,t,n,r);break;case 31:case 13:Vu(e,t,n,r);break;case 23:break;case 22:o=t.stateNode,s=t.alternate,t.memoizedState===null?(i&&s!==null&&s.memoizedState!==null&&nu(t),o._visibility&2?Vu(e,t,n,r):(o._visibility|=2,Uu(e,t,n,r,!!(t.subtreeFlags&10256)||!1))):(i&&s!==null&&s.memoizedState===null&&nu(s),o._visibility&2?Vu(e,t,n,r):Wu(e,t)),a&2048&&zu(s,t);break;case 24:Vu(e,t,n,r),a&2048&&Bu(t.alternate,t);break;case 30:i&&(a=t.alternate,a!==null&&(Yl(a.child,!0),Yl(t.child,!0))),Vu(e,t,n,r);break;default:Vu(e,t,n,r)}}function Uu(e,t,n,r,i){for(i&&=!!(t.subtreeFlags&10256)||!1,t=t.child;t!==null;){var a=e,o=t,s=n,c=r,l=o.flags;switch(o.tag){case 0:case 11:case 15:Uu(a,o,s,c,i),Cl(8,o);break;case 23:break;case 22:var u=o.stateNode;o.memoizedState===null?(u._visibility|=2,Uu(a,o,s,c,i)):u._visibility&2?Uu(a,o,s,c,i):Wu(a,o),i&&l&2048&&zu(o.alternate,o);break;case 24:Uu(a,o,s,c,i),i&&l&2048&&Bu(o.alternate,o);break;default:Uu(a,o,s,c,i)}t=t.sibling}}function Wu(e,t){if(t.subtreeFlags&10256)for(t=t.child;t!==null;){var n=e,r=t,i=r.flags;switch(r.tag){case 22:Wu(n,r),i&2048&&zu(r.alternate,r);break;case 24:Wu(n,r),i&2048&&Bu(r.alternate,r);break;default:Wu(n,r)}t=t.sibling}}var Gu=8192;function Ku(e,t,n){if(e.subtreeFlags&Gu)for(e=e.child;e!==null;)qu(e,t,n),e=e.sibling}function qu(e,t,n){switch(e.tag){case 26:Ku(e,t,n),e.flags&Gu&&(e.memoizedState===null?(e=e.stateNode,(t&335544128)===t&&Zm(n,e)):Qm(n,Au,e.memoizedState,e.memoizedProps));break;case 5:Ku(e,t,n),e.flags&Gu&&(e=e.stateNode,(t&335544128)===t&&Zm(n,e));break;case 3:case 4:var r=Au;Au=bm(e.stateNode.containerInfo),Ku(e,t,n),Au=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Gu,Gu=16777216,Ku(e,t,n),Gu=r):Ku(e,t,n));break;case 30:if((e.flags&Gu)!==0&&(r=e.memoizedProps.name,r!=null&&r!==`auto`)){var i=e.stateNode;i.paired=null,Hl===null&&(Hl=new Map),Hl.set(r,i)}Ku(e,t,n);break;default:Ku(e,t,n)}}function Ju(e){var t=e.alternate;if(t!==null&&(e=t.child,e!==null)){t.child=null;do t=e.sibling,e.sibling=null,e=t;while(e!==null)}}function Yu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];uu=r,Qu(r,e)}Ju(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Xu(e),e=e.sibling}function Xu(e){switch(e.tag){case 0:case 11:case 15:Yu(e),e.flags&2048&&wl(9,e,e.return);break;case 3:case 12:Yu(e);break;case 22:var t=e.stateNode;e.memoizedState!==null&&t._visibility&2&&(e.return===null||e.return.tag!==13)?(t._visibility&=-3,Zu(e)):Yu(e);break;default:Yu(e)}}function Zu(e){var t=e.deletions;if(e.flags&16){if(t!==null)for(var n=0;n<t.length;n++){var r=t[n];uu=r,Qu(r,e)}Ju(e)}for(e=e.child;e!==null;){switch(t=e,t.tag){case 0:case 11:case 15:wl(8,t,t.return),Zu(t);break;case 22:n=t.stateNode,n._visibility&2&&(n._visibility&=-3,Zu(t));break;default:Zu(t)}e=e.sibling}}function Qu(e,t){for(;uu!==null;){var n=uu;switch(n.tag){case 0:case 11:case 15:wl(8,n,t);break;case 23:case 22:if(n.memoizedState!==null&&n.memoizedState.cachePool!==null){var r=n.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Pa(n.memoizedState.cache)}if(r=n.child,r!==null)r.return=n,uu=r;else for(n=e;uu!==null;){r=uu;var i=r.sibling,a=r.return;if(xu(r),r===n){uu=null;break}if(i!==null){i.return=a,uu=i;break}uu=a}}}var $u={getCacheForType:function(e){var t=Ea(Ma),n=t.data.get(e);return n===void 0&&(n=e(),t.data.set(e,n)),n},cacheSignal:function(){return Ea(Ma).controller.signal}},ed=typeof WeakMap==`function`?WeakMap:Map,G=0,K=null,q=null,J=0,Y=0,td=null,nd=!1,rd=!1,id=!1,ad=0,od=0,sd=0,cd=0,ld=0,ud=0,dd=0,fd=null,pd=null,md=!1,hd=0,gd=0,_d=1/0,vd=null,yd=null,X=0,bd=null,xd=null,Sd=0,Cd=0,wd=null,Td=null,Ed=null,Dd=null,Od=null,kd=0,Ad=null;function jd(){return G&2&&J!==0?J&-J:O.T===null?Ct():Pf()}function Md(){if(ud===0){if(!(J&536870912)||z){var e=lt;lt<<=1,!(lt&3932160)&&(lt=262144),ud=e}else ud=536870912}return e=Mo.current,e!==null&&(e.flags|=32),ud}function Nd(e,t){if(t!=null){var n=e.stateNode,r=n.ref;r===null&&(r=n.ref=Pp(yi(e.memoizedProps,n))),Dd===null&&(Dd=[]),Dd.push(t.bind(null,r))}}function Pd(e,t,n){(e===K&&(Y===2||Y===9)||e.cancelPendingCommit!==null)&&(Vd(e,0),Rd(e,J,ud,!1)),gt(e,n),G&2&&e===K||(e===K&&(!(G&2)&&(cd|=n),od===4&&Rd(e,J,ud,!1)),Ef(e))}function Fd(e,t,n){if(G&6)throw Error(i(327));var r=!n&&!(t&127)&&(t&e.expiredLanes)===0||P(e,t),a=r?Yd(e,t):qd(e,t,!0),o=r;do{if(a===0){rd&&!r&&Rd(e,t,0,!1);break}if(n=e.current.alternate,o&&!Ld(n))a=qd(e,t,!1),o=!1;else{if(a===2){if(o=t,e.errorRecoveryDisabledLanes&o)var s=0;else s=e.pendingLanes&-536870913,s=s===0?s&536870912?536870912:0:s;if(s!==0){t=s;e:{var c=e;a=fd;var l=c.current.memoizedState.isDehydrated;if(l&&(Vd(c,s).flags|=256),s=qd(c,s,!1),s!==2&&s!==6){if(id&&!l){c.errorRecoveryDisabledLanes|=o,cd|=o,a=4;break e}o=pd,pd=a,o!==null&&(pd===null?pd=o:pd.push.apply(pd,o))}a=s}if(o=!1,a!==2)continue}}if(a===1){Vd(e,0),Rd(e,t,0,!0);break}e:{switch(r=e,o=a,o){case 0:case 1:throw Error(i(345));case 4:if((t&4194048)!==t&&(t&62914560)!==t)break;case 6:Rd(r,t,ud,!nd);break e;case 2:pd=null;break;case 3:case 5:break;default:throw Error(i(329))}if((t&62914560)===t&&(a=hd+300-Ke(),10<a)){if(Rd(r,t,ud,!nd),dt(r,0,!0)!==0)break e;Sd=t,r.timeoutHandle=gp(Id.bind(null,r,n,pd,vd,md,t,ud,cd,dd,nd,o,`Throttled`,-0,0),a);break e}Id(r,n,pd,vd,md,t,ud,cd,dd,nd,o,null,-0,0)}break}}while(1);Ef(e)}function Id(e,t,n,r,i,a,o,s,c,l,u,d,f,p){e.timeoutHandle=-1;var m=t.subtreeFlags,h=(a&335544064)===a;d=null,(h||m&8192||(m&16785408)==16785408)&&(d={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:Sn},Hl=null,qu(t,a,d),h&&(m=d,h=e.containerInfo,h=(h.nodeType===9?h:h.ownerDocument).__reactViewTransition,h!=null&&(m.count++,m.waitingForViewTransition=!0,m=nh.bind(m),h.finished.then(m,m))),m=(a&62914560)===a?hd-Ke():(a&4194048)===a?gd-Ke():0,m=eh(d,m),m!==null)?(Sd=a,e.cancelPendingCommit=m(nf.bind(null,e,t,a,n,r,i,o,s,c,l,u,d,null,f,p)),Rd(e,a,o,!l)):nf(e,t,a,n,r,i,o,s,c,l,u,d)}function Ld(e){for(var t=e;;){var n=t.tag;if((n===0||n===11||n===15)&&t.flags&16384&&(n=t.updateQueue,n!==null&&(n=n.stores,n!==null)))for(var r=0;r<n.length;r++){var i=n[r],a=i.getSnapshot;i=i.value;try{if(!Ur(a(),i))return!1}catch{return!1}}if(n=t.child,t.subtreeFlags&16384&&n!==null)n.return=t,t=n;else{if(t===e)break;for(;t.sibling===null;){if(t.return===null||t.return===e)return!0;t=t.return}t.sibling.return=t.return,t=t.sibling}}return!0}function Rd(e,t,n,r){t=ft(e,t),t&=~ld,t&=~cd,e.suspendedLanes|=t,e.pingedLanes&=~t,r&&(e.warmLanes|=t),r=e.expirationTimes;for(var i=t;0<i;){var a=31-it(i),o=1<<a;r[a]=-1,i&=~o}n!==0&&vt(e,n,t)}function zd(){return G&6?!0:(Df(0,!1),!1)}function Bd(){if(q!==null){if(Y===0)var e=q.return;else e=q,va=_a=null,os(e),oo=null,so=0,e=q;for(;e!==null;)Sl(e.alternate,e),e=e.return;q=null}}function Vd(e,t){var n=e.timeoutHandle;return n!==-1&&(e.timeoutHandle=-1,_p(n)),n=e.cancelPendingCommit,n!==null&&(e.cancelPendingCommit=null,n()),Sd=0,Bd(),K=e,q=n=Ii(e.current,null),J=t,Y=0,td=null,nd=!1,rd=P(e,t),id=!1,dd=ud=ld=cd=sd=od=0,pd=fd=null,md=!1,ad=ft(e,t),Ei(),n}function Hd(e,t){B=null,O.H=gc,t===Xa||t===Qa?(t=io(),Y=3):t===Za?(t=io(),Y=4):Y=t===Pc?8:typeof t==`object`&&t&&typeof t.then==`function`?6:1,td=t,q===null&&(od=1,Oc(e,Wi(t,e.current)))}function Ud(){var e=Mo.current;return e===null?!0:(J&4194048)===J?No===null:(J&62914560)===J||J&536870912?e===No:!1}function Wd(){var e=O.H;return O.H=gc,e===null?gc:e}function Gd(){var e=O.A;return O.A=$u,e}function Kd(){od=4,nd||(J&4194048)!==J&&Mo.current!==null||(rd=!0),!(sd&0x7ffffff)&&!(cd&0x7ffffff)||K===null||Rd(K,J,ud,!1)}function qd(e,t,n){var r=G;G|=2;var i=Wd(),a=Gd();(K!==e||J!==t)&&(vd=null,Vd(e,t)),t=!1;var o=od;e:do try{if(Y!==0&&q!==null){var s=q,c=td;switch(Y){case 8:Bd(),o=6;break e;case 3:case 2:case 9:case 6:Mo.current===null&&(t=!0);var l=Y;if(Y=0,td=null,$d(e,s,c,l),n&&rd){o=0;break e}break;default:l=Y,Y=0,td=null,$d(e,s,c,l)}}Jd(),o=od;break}catch(t){Hd(e,t)}while(1);return t&&e.shellSuspendCounter++,va=_a=null,G=r,O.H=i,O.A=a,q===null&&(K=null,J=0,Ei()),o}function Jd(){for(;q!==null;)Zd(q)}function Yd(e,t){var n=G;G|=2;var r=Wd(),a=Gd();K!==e||J!==t?(vd=null,_d=Ke()+500,Vd(e,t)):rd=P(e,t);e:do try{if(Y!==0&&q!==null){t=q;var o=td;t:switch(Y){case 1:Y=0,td=null,$d(e,t,o,1);break;case 2:case 9:if(eo(o)){Y=0,td=null,Qd(t);break}t=function(){Y!==2&&Y!==9||K!==e||(Y=7),Ef(e)},o.then(t,t);break e;case 3:Y=7;break e;case 4:Y=5;break e;case 7:eo(o)?(Y=0,td=null,Qd(t)):(Y=0,td=null,$d(e,t,o,7));break;case 5:var s=null;switch(q.tag){case 26:s=q.memoizedState;case 5:case 27:var c=q;if(s?Ym(s):c.stateNode.complete){Y=0,td=null;var l=c.sibling;if(l!==null)q=l;else{var u=c.return;u===null?q=null:(q=u,ef(u))}break t}}Y=0,td=null,$d(e,t,o,5);break;case 6:Y=0,td=null,$d(e,t,o,6);break;case 8:Bd(),od=6;break e;default:throw Error(i(462))}}Xd();break}catch(t){Hd(e,t)}while(1);return va=_a=null,O.H=r,O.A=a,G=n,q===null?(K=null,J=0,Ei(),od):0}function Xd(){for(;q!==null&&!We();)Zd(q)}function Zd(e){var t=ml(e.alternate,e,ad);e.memoizedProps=e.pendingProps,t===null?ef(e):q=t}function Qd(e){var t=e,n=t.alternate;switch(t.tag){case 15:case 0:t=Jc(n,t,t.pendingProps,t.type,void 0,J);break;case 11:t=Jc(n,t,t.pendingProps,t.type.render,t.ref,J);break;case 5:os(t);var r=t;r===aa&&(z?(da(r),r.tag===5&&r.stateNode!=null&&(R=r.stateNode)):(da(r),z=!0));default:Sl(n,t),t=q=Li(t,ad),t=ml(n,t,ad)}e.memoizedProps=e.pendingProps,t===null?ef(e):q=t}function $d(e,t,n,r){va=_a=null,os(t),oo=null,so=0;var i=t.return;try{if(Nc(e,i,t,n,J)){od=1,Oc(e,Wi(n,e.current)),q=null;return}}catch(t){if(i!==null)throw q=i,t;od=1,Oc(e,Wi(n,e.current)),q=null;return}t.flags&32768?(z||r===1?e=!0:rd||J&536870912?e=!1:(nd=e=!0,(r===2||r===9||r===3||r===6)&&(r=Mo.current,r!==null&&r.tag===13&&(r.flags|=16384))),tf(t,e)):ef(t)}function ef(e){var t=e;do{if(t.flags&32768){tf(t,nd);return}e=t.return;var n=bl(t.alternate,t,ad);if(n!==null){q=n;return}if(t=t.sibling,t!==null){q=t;return}q=t=e}while(t!==null);od===0&&(od=5)}function tf(e,t){do{var n=xl(e.alternate,e);if(n!==null){n.flags&=32767,q=n;return}if(n=e.return,n!==null&&(n.flags|=32768,n.subtreeFlags=0,n.deletions=null),!t&&(e=e.sibling,e!==null)){q=e;return}q=e=n}while(e!==null);od=6,q=null}function nf(e,t,n,r,a,o,s,c,l,u,d,f){e.cancelPendingCommit=null;do df();while(X!==0);if(G&6)throw Error(i(327));if(t!==null){if(t===e.current)throw Error(i(177));e===K&&(q=K=null,J=0),xd=t,bd=e,Sd=n,wd=a,Td=r,rf(e,t,n,s,c,l,f)}}function rf(e,t,n,r,i,a,o){var s=t.lanes|t.childLanes;if(Cd=s,s|=Ti,_t(e,n,s,r,i,a),Dd=null,(n&335544064)===n?(Od=La(e),r=10262):(Od=null,r=10256),(t.subtreeFlags&r)!==0||(t.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,yf(Xe,function(){return ff(),null})):(e.callbackNode=null,e.callbackPriority=0),Vl=!1,r=!!(t.flags&13878),t.subtreeFlags&13878||r){r=O.T,O.T=null,i=k.p,k.p=2,a=G,G|=4;try{hu(e,t,n)}finally{G=a,k.p=i,O.T=r}}X=1,Vl?Ed=Mp(o,e.containerInfo,Od,sf,cf,of,lf,ff,af,null,null):(sf(),cf(),lf())}function af(e){X!==0&&(0,bd.onRecoverableError)(e,{componentStack:null})}function of(){X===3&&(X=0,Fu(xd,bd),X=4)}function sf(){if(X===1){X=0;var e=bd,t=xd,n=Sd,r=!!(t.flags&13878);if(t.subtreeFlags&13878||r){r=O.T,O.T=null;var i=k.p;k.p=2;var a=G;G|=4;try{fu=pu=!1,ju(t,e,n),n=cp;var o=Yr(e.containerInfo),s=n.focusedElem,c=n.selectionRange;if(o!==s&&s&&s.ownerDocument&&Jr(s.ownerDocument.documentElement,s)){if(c!==null&&Xr(s)){var l=c.start,u=c.end;if(u===void 0&&(u=l),`selectionStart`in s)s.selectionStart=l,s.selectionEnd=Math.min(u,s.value.length);else{var d=s.ownerDocument||document,f=d&&d.defaultView||window;if(f.getSelection){var p=f.getSelection(),m=s.textContent.length,h=Math.min(c.start,m),g=c.end===void 0?h:Math.min(c.end,m);!p.extend&&h>g&&(o=g,g=h,h=o);var _=qr(s,h),v=qr(s,g);if(_&&v&&(p.rangeCount!==1||p.anchorNode!==_.node||p.anchorOffset!==_.offset||p.focusNode!==v.node||p.focusOffset!==v.offset)){var y=d.createRange();y.setStart(_.node,_.offset),p.removeAllRanges(),h>g?(p.addRange(y),p.extend(v.node,v.offset)):(y.setEnd(v.node,v.offset),p.addRange(y))}}}}for(d=[],p=s;p=p.parentNode;)p.nodeType===1&&d.push({element:p,left:p.scrollLeft,top:p.scrollTop});for(typeof s.focus==`function`&&s.focus(),s=0;s<d.length;s++){var b=d[s];b.element.scrollLeft=b.left,b.element.scrollTop=b.top}}gh=!!sp,cp=sp=null}finally{G=a,k.p=i,O.T=r}}e.current=t,X=2}}function cf(){if(X===2){X=0;var e=bd,t=xd,n=!!(t.flags&8772);if(t.subtreeFlags&8772||n){n=O.T,O.T=null;var r=k.p;k.p=2;var i=G;G|=4;try{_u(e,t.alternate,t)}finally{G=i,k.p=r,O.T=n}}X=3}}function lf(){if(X===4||X===3){X=0;var e=Ed;Ed=null,Ge();var t=bd,n=xd,r=Sd,i=Td,a=(r&335544064)===r?10262:10256;if((n.subtreeFlags&a)!==0||(n.flags&a)!==0?X=5:(X=0,xd=bd=null,uf(t,t.pendingLanes)),a=t.pendingLanes,a===0&&(yd=null),St(r),n=n.stateNode,nt&&typeof nt.onCommitFiberRoot==`function`)try{nt.onCommitFiberRoot(tt,n,void 0,(n.current.flags&128)==128)}catch{}if(i!==null){n=O.T,a=k.p,k.p=2,O.T=null;try{for(var o=t.onRecoverableError,s=0;s<i.length;s++){var c=i[s];o(c.value,{componentStack:c.stack})}}finally{O.T=n,k.p=a}}if(i=Dd,o=Od,Od=null,i!==null&&(Dd=null,o===null&&(o=[]),e!==null))for(c=0;c<i.length;c++)n=(0,i[c])(o),n!==void 0&&e.finished.finally(n);Sd&3&&df(),Ef(t),a=t.pendingLanes,r&261930&&a&42?t===Ad?kd++:(kd=0,Ad=t):(kd=0,Ad=null),Df(0,!1)}}function uf(e,t){(e.pooledCacheLanes&=t)===0&&(t=e.pooledCache,t!=null&&(e.pooledCache=null,Pa(t)))}function df(){return Ed!==null&&(Ed.skipTransition(),Ed=null),sf(),cf(),lf(),ff()}function ff(){if(X!==5)return!1;var e=bd,t=Cd;Cd=0;var n=St(Sd),r=O.T,a=k.p;try{k.p=32>n?32:n,O.T=null,n=wd,wd=null;var o=bd,s=Sd;if(X=0,xd=bd=null,Sd=0,G&6)throw Error(i(331));var c=G;if(G|=4,Xu(o.current),Hu(o,o.current,s,n),G=c,Df(0,!1),nt&&typeof nt.onPostCommitFiberRoot==`function`)try{nt.onPostCommitFiberRoot(tt,o)}catch{}return!0}finally{k.p=a,O.T=r,uf(e,t)}}function pf(e,t,n){t=Wi(n,t),t=Ac(e.stateNode,t,2),e=yo(e,t,2),e!==null&&(gt(e,2),Ef(e))}function Z(e,t,n){if(e.tag===3)pf(e,e,n);else for(;t!==null;){if(t.tag===3){pf(t,e,n);break}if(t.tag===1){var r=t.stateNode;if(typeof t.type.getDerivedStateFromError==`function`||typeof r.componentDidCatch==`function`&&(yd===null||!yd.has(r))){e=Wi(n,e),n=jc(2),r=yo(t,n,2),r!==null&&(Mc(n,r,t,e),gt(r,2),Ef(r));break}}t=t.return}}function mf(e,t,n){var r=e.pingCache;if(r===null){r=e.pingCache=new ed;var i=new Set;r.set(t,i)}else i=r.get(t),i===void 0&&(i=new Set,r.set(t,i));i.has(n)||(id=!0,i.add(n),e=hf.bind(null,e,t,n),t.then(e,e))}function hf(e,t,n){var r=e.pingCache;r!==null&&r.delete(t),e.pingedLanes|=e.suspendedLanes&n,e.warmLanes&=~n,K===e&&(J&n)===n&&(od===4||od===3&&(J&62914560)===J&&300>Ke()-hd?G&2?ld|=n:Vd(e,0):ld|=n,dd===J&&(dd=0)),Ef(e)}function gf(e,t){t===0&&(t=mt()),e=ki(e,t),e!==null&&(gt(e,t),Ef(e))}function _f(e){var t=e.memoizedState,n=0;t!==null&&(n=t.retryLane),gf(e,n)}function vf(e,t){var n=0;switch(e.tag){case 31:case 13:var r=e.stateNode,a=e.memoizedState;a!==null&&(n=a.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(i(314))}r!==null&&r.delete(t),gf(e,n)}function yf(e,t){return He(e,t)}var bf=null,xf=null,Sf=!1,Cf=!1,wf=!1,Tf=0;function Ef(e){e!==xf&&e.next===null&&(xf===null?bf=xf=e:xf=xf.next=e),Cf=!0,Sf||(Sf=!0,Nf())}function Df(e,t){if(!wf&&Cf){wf=!0;do for(var n=!1,r=bf;r!==null;){if(!t){if(e!==0){var i=r.pendingLanes;if(i===0)var a=0;else{var o=r.suspendedLanes,s=r.pingedLanes;a=(1<<31-it(42|e)+1)-1,a&=i&~(o&~s),a=a&0xc000095?a&0xc000095|1:a?a|2:0}a!==0&&(n=!0,Mf(r,a))}else a=J,a=dt(r,r===K?a:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),!(a&3)||P(r,a)||(n=!0,Mf(r,a))}r=r.next}while(n);wf=!1}}function Of(){kf()}function kf(){Cf=Sf=!1;var e=0;Tf!==0&&hp()&&(e=Tf);for(var t=Ke(),n=null,r=bf;r!==null;){var i=r.next,a=Af(r,t);a===0?(r.next=null,n===null?bf=i:n.next=i,i===null&&(xf=n)):(n=r,(e!==0||a&3)&&(Cf=!0)),r=i}X!==0&&X!==5||Df(e,!1),Tf!==0&&(Tf=0)}function Af(e,t){for(var n=e.suspendedLanes,r=e.pingedLanes,i=e.expirationTimes,a=e.pendingLanes&-62914561;0<a;){var o=31-it(a),s=1<<o,c=i[o];c===-1?((s&n)===0||(s&r)!==0)&&(i[o]=pt(s,t)):c<=t&&(e.expiredLanes|=s),a&=~s}if(t=K,n=J,n=dt(e,e===t?n:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,n===0||e===t&&(Y===2||Y===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&Ue(r),e.callbackNode=null,e.callbackPriority=0;if(!(n&3)||P(e,n)){if(t=n&-n,t===e.callbackPriority)return t;switch(r!==null&&Ue(r),St(n)){case 2:case 8:n=Ye;break;case 32:n=Xe;break;case 268435456:n=Qe;break;default:n=Xe}return r=jf.bind(null,e),n=He(n,r),e.callbackPriority=t,e.callbackNode=n,t}return r!==null&&r!==null&&Ue(r),e.callbackPriority=2,e.callbackNode=null,2}function jf(e,t){if(X!==0&&X!==5)return e.callbackNode=null,e.callbackPriority=0,null;var n=e.callbackNode;if(df()&&e.callbackNode!==n)return null;var r=J;return r=dt(e,e===K?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Fd(e,r,t),Af(e,Ke()),e.callbackNode!=null&&e.callbackNode===n?jf.bind(null,e):null)}function Mf(e,t){if(df())return null;Fd(e,t,!0)}function Nf(){bp(function(){G&6?He(Je,Of):kf()})}function Pf(){if(Tf===0){var e=Ba;e===0&&(e=ct,ct<<=1,!(ct&261888)&&(ct=256)),Tf=e}return Tf}function Ff(e){return e==null||typeof e==`symbol`||typeof e==`boolean`?null:typeof e==`function`?e:xn(e)}function If(e,t,n,r,i){if(t===`submit`&&n&&n.stateNode===i){var a=Ff((i[Dt]||null).action),o=r.submitter;o&&(t=(t=o[Dt]||null)?Ff(t.formAction):o.getAttribute(`formAction`),t!==null&&(a=t,o=null));var s=new Hn(`action`,`action`,null,r,i);e.push({event:s,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(Tf!==0){var e=new FormData(i,o);nc(n,{pending:!0,data:e,method:i.method,action:a},null,e)}}else typeof a==`function`&&(s.preventDefault(),e=new FormData(i,o),nc(n,{pending:!0,data:e,method:i.method,action:a},a,e))},currentTarget:i}]})}}for(var Lf=0;Lf<gi.length;Lf++){var Rf=gi[Lf];_i(Rf.toLowerCase(),`on`+(Rf[0].toUpperCase()+Rf.slice(1)))}_i(ci,`onAnimationEnd`),_i(li,`onAnimationIteration`),_i(ui,`onAnimationStart`),_i(`dblclick`,`onDoubleClick`),_i(`focusin`,`onFocus`),_i(`focusout`,`onBlur`),_i(di,`onTransitionRun`),_i(fi,`onTransitionStart`),_i(pi,`onTransitionCancel`),_i(mi,`onTransitionEnd`),Gt(`onMouseEnter`,[`mouseout`,`mouseover`]),Gt(`onMouseLeave`,[`mouseout`,`mouseover`]),Gt(`onPointerEnter`,[`pointerout`,`pointerover`]),Gt(`onPointerLeave`,[`pointerout`,`pointerover`]),Wt(`onChange`,`change click focusin focusout input keydown keyup selectionchange`.split(` `)),Wt(`onSelect`,`focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)),Wt(`onBeforeInput`,[`compositionend`,`keypress`,`textInput`,`paste`]),Wt(`onCompositionEnd`,`compositionend focusout keydown keypress keyup mousedown`.split(` `)),Wt(`onCompositionStart`,`compositionstart focusout keydown keypress keyup mousedown`.split(` `)),Wt(`onCompositionUpdate`,`compositionupdate focusout keydown keypress keyup mousedown`.split(` `));var zf=`abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `),Bf=new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(zf));function Vf(e,t){t=!!(t&4);for(var n=0;n<e.length;n++){var r=e[n],i=r.event;r=r.listeners;e:{var a=void 0;if(t)for(var o=r.length-1;0<=o;o--){var s=r[o],c=s.instance,l=s.currentTarget;if(s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Si(e)}i.currentTarget=null,a=c}else for(o=0;o<r.length;o++){if(s=r[o],c=s.instance,l=s.currentTarget,s=s.listener,c!==a&&i.isPropagationStopped())break e;a=s,i.currentTarget=l;try{a(i)}catch(e){Si(e)}i.currentTarget=null,a=c}}}}function Q(e,t){var n=t[kt];n===void 0&&(n=t[kt]=new Set);var r=e+`__bubble`;n.has(r)||(Gf(t,e,2,!1),n.add(r))}function Hf(e,t,n){var r=0;t&&(r|=4),Gf(n,e,r,t)}var Uf=`_reactListening`+Math.random().toString(36).slice(2);function Wf(e){if(!e[Uf]){e[Uf]=!0,Ht.forEach(function(t){t!==`selectionchange`&&(Bf.has(t)||Hf(t,!1,e),Hf(t,!0,e))});var t=e.nodeType===9?e:e.ownerDocument;t===null||t[Uf]||(t[Uf]=!0,Hf(`selectionchange`,!1,t))}}function Gf(e,t,n,r){switch(Ch(t)){case 2:var i=_h;break;case 8:i=vh;break;default:i=yh}n=i.bind(null,t,n,e),i=void 0,!Mn||t!==`touchstart`&&t!==`touchmove`&&t!==`wheel`||(i=!0),r?i===void 0?e.addEventListener(t,n,!0):e.addEventListener(t,n,{capture:!0,passive:i}):i===void 0?e.addEventListener(t,n,!1):e.addEventListener(t,n,{passive:i})}function Kf(e,t,n,r,i){var a=r;if(!(t&1)&&!(t&2)&&r!==null)e:for(;;){if(r===null)return;var s=r.tag;if(s===3||s===4){var c=r.stateNode.containerInfo;if(c===i)break;if(s===4)for(s=r.return;s!==null;){var l=s.tag;if((l===3||l===4)&&s.stateNode.containerInfo===i)return;s=s.return}for(;c!==null;){if(s=It(c),s===null)return;if(l=s.tag,l===5||l===6||l===26||l===27){r=a=s;continue e}c=c.parentNode}}r=r.return}kn(function(){var r=a,i=wn(n),s=[];e:{var c=hi.get(e);if(c!==void 0){var l=Hn,u=e;switch(e){case`keypress`:if(Rn(n)===0)break e;case`keydown`:case`keyup`:l=or;break;case`focusin`:u=`focus`,l=Zn;break;case`focusout`:u=`blur`,l=Zn;break;case`beforeblur`:case`afterblur`:l=Zn;break;case`click`:if(n.button===2)break e;case`auxclick`:case`dblclick`:case`mousedown`:case`mousemove`:case`mouseup`:case`mouseout`:case`mouseover`:case`contextmenu`:l=Yn;break;case`drag`:case`dragend`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`dragstart`:case`drop`:l=Xn;break;case`touchcancel`:case`touchend`:case`touchmove`:case`touchstart`:l=lr;break;case ci:case li:case ui:l=Qn;break;case mi:l=ur;break;case`scroll`:case`scrollend`:l=Wn;break;case`wheel`:l=dr;break;case`copy`:case`cut`:case`paste`:l=$n;break;case`gotpointercapture`:case`lostpointercapture`:case`pointercancel`:case`pointerdown`:case`pointermove`:case`pointerout`:case`pointerover`:case`pointerup`:l=sr;break;case`submit`:l=cr;break;case`toggle`:case`beforetoggle`:l=fr}var d=!!(t&4),f=!d&&(e===`scroll`||e===`scrollend`),p=d?c===null?null:c+`Capture`:c;d=[];for(var m=r,h;m!==null;){var g=m;if(h=g.stateNode,g=g.tag,g!==5&&g!==26&&g!==27||h===null||p===null||(g=An(m,p),g!=null&&d.push(qf(m,g,h))),f)break;m=m.return}0<d.length&&(c=new l(c,u,null,n,i),s.push({event:c,listeners:d}))}}if(!(t&7)){e:{if(l=e===`mouseover`||e===`pointerover`,c=e===`mouseout`||e===`pointerout`,l&&n!==Cn&&(u=n.relatedTarget||n.fromElement)&&(It(u)||u[Ot]))break e;(c||l)&&(u=i.window===i?i:(l=i.ownerDocument)?l.defaultView||l.parentWindow:window,c?(l=n.relatedTarget||n.toElement,c=r,l=l?It(l):null,l!==null&&(f=o(l),d=l.tag,l!==f||d!==5&&d!==27&&d!==6)&&(l=null)):(c=null,l=r),c!==l&&(d=Yn,g=`onMouseLeave`,p=`onMouseEnter`,m=`mouse`,(e===`pointerout`||e===`pointerover`)&&(d=sr,g=`onPointerLeave`,p=`onPointerEnter`,m=`pointer`),f=c==null?u:Rt(c),h=l==null?u:Rt(l),u=new d(g,m+`leave`,c,n,i),u.target=f,u.relatedTarget=h,g=null,It(i)===r&&(d=new d(p,m+`enter`,l,n,i),d.target=h,d.relatedTarget=f,g=d),f=g,d=c&&l?re(c,l,Yf):null,c!==null&&Xf(s,u,c,d,!1),l!==null&&f!==null&&Xf(s,f,l,d,!0)))}e:{if(c=r?Rt(r):window,l=c.nodeName&&c.nodeName.toLowerCase(),l===`select`||l===`input`&&c.type===`file`)var _=jr;else if(Tr(c)){if(Mr)_=Vr;else{_=zr;var v=Rr}}else l=c.nodeName,!l||l.toLowerCase()!==`input`||c.type!==`checkbox`&&c.type!==`radio`?r&&vn(r.elementType)&&(_=jr):_=Br;if(_&&=_(e,r)){Er(s,_,n,i);break e}v&&v(e,c,r)}switch(v=r?Rt(r):window,e){case`focusin`:(Tr(v)||v.contentEditable===`true`)&&(Qr=v,$r=r,ei=null);break;case`focusout`:ei=$r=Qr=null;break;case`mousedown`:ti=!0;break;case`contextmenu`:case`mouseup`:case`dragend`:ti=!1,ni(s,n,i);break;case`selectionchange`:if(Zr)break;case`keydown`:case`keyup`:ni(s,n,i)}var y;if(pr)e:{switch(e){case`compositionstart`:var b=`onCompositionStart`;break e;case`compositionend`:b=`onCompositionEnd`;break e;case`compositionupdate`:b=`onCompositionUpdate`;break e}b=void 0}else xr?yr(e,n)&&(b=`onCompositionEnd`):e===`keydown`&&n.keyCode===229&&(b=`onCompositionStart`);b&&(gr&&n.locale!==`ko`&&(xr||b!==`onCompositionStart`?b===`onCompositionEnd`&&xr&&(y=Ln()):(Pn=i,Fn=`value`in Pn?Pn.value:Pn.textContent,xr=!0)),v=Jf(r,b),0<v.length&&(b=new er(b,e,null,n,i),s.push({event:b,listeners:v}),y?b.data=y:(y=br(n),y!==null&&(b.data=y)))),(y=hr?Sr(e,n):Cr(e,n))&&(b=Jf(r,`onBeforeInput`),0<b.length&&(v=new er(`onBeforeInput`,`beforeinput`,null,n,i),s.push({event:v,listeners:b}),v.data=y)),If(s,e,r,n,i)}Vf(s,t)})}function qf(e,t,n){return{instance:e,listener:t,currentTarget:n}}function Jf(e,t){for(var n=t+`Capture`,r=[];e!==null;){var i=e,a=i.stateNode;if(i=i.tag,i!==5&&i!==26&&i!==27||a===null||(i=An(e,n),i!=null&&r.unshift(qf(e,i,a)),i=An(e,t),i!=null&&r.push(qf(e,i,a))),e.tag===3)return r;e=e.return}return[]}function Yf(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Xf(e,t,n,r,i){for(var a=t._reactName,o=[];n!==null&&n!==r;){var s=n,c=s.alternate,l=s.stateNode;if(s=s.tag,c!==null&&c===r)break;s!==5&&s!==26&&s!==27||l===null||(c=l,i?(l=An(n,a),l!=null&&o.unshift(qf(n,l,c))):i||(l=An(n,a),l!=null&&o.push(qf(n,l,c)))),n=n.return}o.length!==0&&e.push({event:t,listeners:o})}var Zf=/\r\n?/g,Qf=/\u0000|\uFFFD/g;function $f(e){return(typeof e==`string`?e:``+e).replace(Zf,`
`).replace(Qf,``)}function ep(e,t){return t=$f(t),$f(e)===t}function $(e,t,n,r,a,o){switch(n){case`children`:if(typeof r==`string`)t===`body`||t===`textarea`&&r===``||mn(e,r);else if(typeof r==`number`||typeof r==`bigint`)t!==`body`&&mn(e,``+r);else return;break;case`className`:Qt(e,`class`,r);break;case`tabIndex`:Qt(e,`tabindex`,r);break;case`dir`:case`role`:case`viewBox`:case`width`:case`height`:Qt(e,n,r);break;case`style`:_n(e,r,o);return;case`data`:if(t!==`object`){Qt(e,`data`,r);break}case`src`:case`href`:if(r===``&&(t!==`a`||n!==`href`)||r==null||typeof r==`function`||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=xn(r),e.setAttribute(n,r);break;case`action`:case`formAction`:if(typeof r==`function`){e.setAttribute(n,`javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);break}if(typeof o==`function`&&(n===`formAction`?(t!==`input`&&$(e,t,`name`,a.name,a,null),$(e,t,`formEncType`,a.formEncType,a,null),$(e,t,`formMethod`,a.formMethod,a,null),$(e,t,`formTarget`,a.formTarget,a,null)):($(e,t,`encType`,a.encType,a,null),$(e,t,`method`,a.method,a,null),$(e,t,`target`,a.target,a,null))),r==null||typeof r==`symbol`||typeof r==`boolean`){e.removeAttribute(n);break}r=xn(r),e.setAttribute(n,r);break;case`onClick`:r!=null&&(e.onclick=Sn);return;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`multiple`:e.multiple=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`muted`:e.muted=r&&typeof r!=`function`&&typeof r!=`symbol`;break;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`defaultValue`:case`defaultChecked`:case`innerHTML`:case`ref`:case`autoFocus`:break;case`xlinkHref`:if(r==null||typeof r==`function`||typeof r==`boolean`||typeof r==`symbol`){e.removeAttribute(`xlink:href`);break}n=xn(r),e.setAttributeNS(`http://www.w3.org/1999/xlink`,`xlink:href`,n);break;case`contentEditable`:case`spellCheck`:case`draggable`:case`value`:case`autoReverse`:case`externalResourcesRequired`:case`focusable`:case`preserveAlpha`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`inert`:case`allowFullScreen`:case`async`:case`autoPlay`:case`controls`:case`credentialless`:case`default`:case`defer`:case`disabled`:case`disablePictureInPicture`:case`disableRemotePlayback`:case`formNoValidate`:case`hidden`:case`loop`:case`noModule`:case`noValidate`:case`open`:case`playsInline`:case`readOnly`:case`required`:case`reversed`:case`scoped`:case`seamless`:case`itemScope`:r&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,``):e.removeAttribute(n);break;case`capture`:case`download`:!0===r?e.setAttribute(n,``):!1!==r&&r!=null&&typeof r!=`function`&&typeof r!=`symbol`?e.setAttribute(n,r):e.removeAttribute(n);break;case`cols`:case`rows`:case`size`:case`span`:r!=null&&typeof r!=`function`&&typeof r!=`symbol`&&!isNaN(r)&&1<=r?e.setAttribute(n,r):e.removeAttribute(n);break;case`rowSpan`:case`start`:r==null||typeof r==`function`||typeof r==`symbol`||isNaN(r)?e.removeAttribute(n):e.setAttribute(n,r);break;case`popover`:Q(`beforetoggle`,e),Q(`toggle`,e),Zt(e,`popover`,r);break;case`xlinkActuate`:$t(e,`http://www.w3.org/1999/xlink`,`xlink:actuate`,r);break;case`xlinkArcrole`:$t(e,`http://www.w3.org/1999/xlink`,`xlink:arcrole`,r);break;case`xlinkRole`:$t(e,`http://www.w3.org/1999/xlink`,`xlink:role`,r);break;case`xlinkShow`:$t(e,`http://www.w3.org/1999/xlink`,`xlink:show`,r);break;case`xlinkTitle`:$t(e,`http://www.w3.org/1999/xlink`,`xlink:title`,r);break;case`xlinkType`:$t(e,`http://www.w3.org/1999/xlink`,`xlink:type`,r);break;case`xmlBase`:$t(e,`http://www.w3.org/XML/1998/namespace`,`xml:base`,r);break;case`xmlLang`:$t(e,`http://www.w3.org/XML/1998/namespace`,`xml:lang`,r);break;case`xmlSpace`:$t(e,`http://www.w3.org/XML/1998/namespace`,`xml:space`,r);break;case`is`:Zt(e,`is`,r);break;case`innerText`:case`textContent`:return;default:if(!(2<n.length)||n[0]!==`o`&&n[0]!==`O`||n[1]!==`n`&&n[1]!==`N`)n=yn.get(n)||n,Zt(e,n,r);else return}F=!0}function tp(e,t,n,r,a,o){switch(n){case`style`:_n(e,r,o);return;case`dangerouslySetInnerHTML`:if(r!=null){if(typeof r!=`object`||!(`__html`in r))throw Error(i(61));if(n=r.__html,n!=null){if(a.children!=null)throw Error(i(60));o?.__html!==n&&(e.innerHTML=n)}}break;case`children`:if(typeof r==`string`)mn(e,r);else if(typeof r==`number`||typeof r==`bigint`)mn(e,``+r);else return;break;case`onScroll`:r!=null&&Q(`scroll`,e);return;case`onScrollEnd`:r!=null&&Q(`scrollend`,e);return;case`onClick`:r!=null&&(e.onclick=Sn);return;case`suppressContentEditableWarning`:case`suppressHydrationWarning`:case`innerHTML`:case`ref`:case`innerText`:case`textContent`:return;default:if(!Ut.hasOwnProperty(n))e:{if(n[0]===`o`&&n[1]===`n`&&(a=n.endsWith(`Capture`),o=n.slice(2,a?n.length-7:void 0),t=e[Dt]||null,t=t==null?null:t[n],typeof t==`function`&&e.removeEventListener(o,t,a),typeof r==`function`)){typeof t!=`function`&&t!==null&&(n in e?e[n]=null:e.hasAttribute(n)&&e.removeAttribute(n)),e.addEventListener(o,r,a);break e}F=!0,n in e?e[n]=r:!0===r?e.setAttribute(n,``):Zt(e,n,r)}return}F=!0}function np(e,t,n){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`img`:Q(`error`,e),Q(`load`,e);var r=!1,a=!1,o;for(o in n)if(n.hasOwnProperty(o)){var s=n[o];if(s!=null)switch(o){case`src`:r=!0;break;case`srcSet`:a=!0;break;case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,o,s,n,null)}}a&&$(e,t,`srcSet`,n.srcSet,n,null),r&&$(e,t,`src`,n.src,n,null);return;case`input`:Q(`invalid`,e);var c=o=s=a=null,l=null,u=null;for(r in n)if(n.hasOwnProperty(r)){var d=n[r];if(d!=null)switch(r){case`name`:a=d;break;case`type`:s=d;break;case`checked`:l=d;break;case`defaultChecked`:u=d;break;case`value`:o=d;break;case`defaultValue`:c=d;break;case`children`:case`dangerouslySetInnerHTML`:if(d!=null)throw Error(i(137,t));break;default:$(e,t,r,d,n,null)}}ln(e,o,c,l,u,s,a,!1);return;case`select`:for(a in Q(`invalid`,e),r=s=o=null,n)if(n.hasOwnProperty(a)&&(c=n[a],c!=null))switch(a){case`value`:o=c;break;case`defaultValue`:s=c;break;case`multiple`:r=c;default:$(e,t,a,c,n,null)}t=o,n=s,e.multiple=!!r,t==null?n!=null&&dn(e,!!r,n,!0):dn(e,!!r,t,!1);return;case`textarea`:for(s in Q(`invalid`,e),o=a=r=null,n)if(n.hasOwnProperty(s)&&(c=n[s],c!=null))switch(s){case`value`:r=c;break;case`defaultValue`:a=c;break;case`children`:o=c;break;case`dangerouslySetInnerHTML`:if(c!=null)throw Error(i(91));break;default:$(e,t,s,c,n,null)}pn(e,r,a,o);return;case`option`:for(l in n)n.hasOwnProperty(l)&&(r=n[l],r!=null)&&(l===`selected`?e.selected=r&&typeof r!=`function`&&typeof r!=`symbol`:$(e,t,l,r,n,null));return;case`dialog`:Q(`beforetoggle`,e),Q(`toggle`,e),Q(`cancel`,e),Q(`close`,e);break;case`iframe`:case`object`:Q(`load`,e);break;case`video`:case`audio`:for(r=0;r<zf.length;r++)Q(zf[r],e);break;case`image`:Q(`error`,e),Q(`load`,e);break;case`details`:Q(`toggle`,e);break;case`embed`:case`source`:case`link`:Q(`error`,e),Q(`load`,e);case`area`:case`base`:case`br`:case`col`:case`hr`:case`keygen`:case`meta`:case`param`:case`track`:case`wbr`:case`menuitem`:for(u in n)if(n.hasOwnProperty(u)&&(r=n[u],r!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:throw Error(i(137,t));default:$(e,t,u,r,n,null)}return;default:if(vn(t)){for(d in n)n.hasOwnProperty(d)&&(r=n[d],r!==void 0&&tp(e,t,d,r,n,void 0));return}}for(c in n)n.hasOwnProperty(c)&&(r=n[c],r!=null&&$(e,t,c,r,n,null))}var rp={};function ip(e,t,n,r){switch(t){case`div`:case`span`:case`svg`:case`path`:case`a`:case`g`:case`p`:case`li`:break;case`input`:var a=null,o=null,s=null,c=null,l=null,u=null,d=null;for(m in n){var f=n[m];if(n.hasOwnProperty(m)&&f!=null)switch(m){case`checked`:case`value`:break;case`defaultValue`:l=f;default:r.hasOwnProperty(m)||$(e,t,m,null,r,f)}}for(var p in r){var m=r[p];if(f=n[p],r.hasOwnProperty(p)&&(m!=null||f!=null))switch(p){case`type`:m!==f&&(F=!0),o=m;break;case`name`:m!==f&&(F=!0),a=m;break;case`checked`:m!==f&&(F=!0),u=m;break;case`defaultChecked`:m!==f&&(F=!0),d=m;break;case`value`:m!==f&&(F=!0),s=m;break;case`defaultValue`:m!==f&&(F=!0),c=m;break;case`children`:case`dangerouslySetInnerHTML`:if(m!=null)throw Error(i(137,t));break;default:m!==f&&$(e,t,p,m,r,f)}}cn(e,s,c,l,u,d,o,a);return;case`select`:for(o in m=s=c=p=null,n)if(l=n[o],n.hasOwnProperty(o)&&l!=null)switch(o){case`value`:break;case`multiple`:m=l;default:r.hasOwnProperty(o)||$(e,t,o,null,r,l)}for(a in r)if(o=r[a],l=n[a],r.hasOwnProperty(a)&&(o!=null||l!=null))switch(a){case`value`:o!==l&&(F=!0),p=o;break;case`defaultValue`:o!==l&&(F=!0),c=o;break;case`multiple`:o!==l&&(F=!0),s=o;default:o!==l&&$(e,t,a,o,r,l)}t=c,n=s,r=m,p==null?!!r!=!!n&&(t==null?dn(e,!!n,n?[]:``,!1):dn(e,!!n,t,!0)):dn(e,!!n,p,!1);return;case`textarea`:for(c in m=p=null,n)if(a=n[c],n.hasOwnProperty(c)&&a!=null&&!r.hasOwnProperty(c))switch(c){case`value`:case`children`:break;default:$(e,t,c,null,r,a)}for(s in r)if(a=r[s],o=n[s],r.hasOwnProperty(s)&&(a!=null||o!=null))switch(s){case`value`:a!==o&&(F=!0),p=a;break;case`defaultValue`:a!==o&&(F=!0),m=a;break;case`children`:break;case`dangerouslySetInnerHTML`:if(a!=null)throw Error(i(91));break;default:a!==o&&$(e,t,s,a,r,o)}fn(e,p,m);return;case`option`:for(var h in n)p=n[h],n.hasOwnProperty(h)&&p!=null&&!r.hasOwnProperty(h)&&(h===`selected`?e.selected=!1:$(e,t,h,null,r,p));for(l in r)p=r[l],m=n[l],r.hasOwnProperty(l)&&p!==m&&(p!=null||m!=null)&&(l===`selected`?(p!==m&&(F=!0),e.selected=p&&typeof p!=`function`&&typeof p!=`symbol`):$(e,t,l,p,r,m));return;case`img`:case`link`:case`area`:case`base`:case`br`:case`col`:case`embed`:case`hr`:case`keygen`:case`meta`:case`param`:case`source`:case`track`:case`wbr`:case`menuitem`:for(var g in n)p=n[g],n.hasOwnProperty(g)&&p!=null&&!r.hasOwnProperty(g)&&$(e,t,g,null,r,p);for(u in r)if(p=r[u],m=n[u],r.hasOwnProperty(u)&&p!==m&&(p!=null||m!=null))switch(u){case`children`:case`dangerouslySetInnerHTML`:if(p!=null)throw Error(i(137,t));break;default:$(e,t,u,p,r,m)}return;default:if(vn(t)){for(var _ in n)p=n[_],n.hasOwnProperty(_)&&p!==void 0&&!r.hasOwnProperty(_)&&tp(e,t,_,void 0,r,p);for(d in r)p=r[d],m=n[d],!r.hasOwnProperty(d)||p===m||p===void 0&&m===void 0||tp(e,t,d,p,r,m);return}}for(var v in n)p=n[v],n.hasOwnProperty(v)&&p!=null&&!r.hasOwnProperty(v)&&$(e,t,v,null,r,p);for(f in r)p=r[f],m=n[f],!r.hasOwnProperty(f)||p===m||p==null&&m==null||$(e,t,f,p,r,m)}function ap(e){switch(e){case`css`:case`script`:case`font`:case`img`:case`image`:case`input`:case`link`:return!0;default:return!1}}function op(){if(typeof performance.getEntriesByType==`function`){for(var e=0,t=0,n=performance.getEntriesByType(`resource`),r=0;r<n.length;r++){var i=n[r],a=i.transferSize,o=i.initiatorType,s=i.duration;if(a&&s&&ap(o)){for(o=0,s=i.responseEnd,r+=1;r<n.length;r++){var c=n[r],l=c.startTime;if(l>s)break;var u=c.transferSize,d=c.initiatorType;u&&ap(d)&&(c=c.responseEnd,o+=u*(c<s?1:(s-l)/(c-l)))}if(--r,t+=8*(a+o)/(i.duration/1e3),e++,10<e)break}}if(0<e)return t/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e==`number`)?e:5}var sp=null,cp=null;function lp(e){return e.nodeType===9?e:e.ownerDocument}function up(e){switch(e){case`http://www.w3.org/2000/svg`:return 1;case`http://www.w3.org/1998/Math/MathML`:return 2;default:return 0}}function dp(e,t){if(e===0)switch(t){case`svg`:return 1;case`math`:return 2;default:return 0}return e===1&&t===`foreignObject`?0:e}function fp(e,t,n,r){return n=lp(n).createElement(e),n[Et]=r,n[Dt]=t,np(n,e,t),Bt(n),n}function pp(e,t){return e===`textarea`||e===`noscript`||typeof t.children==`string`||typeof t.children==`number`||typeof t.children==`bigint`||typeof t.dangerouslySetInnerHTML==`object`&&t.dangerouslySetInnerHTML!==null&&t.dangerouslySetInnerHTML.__html!=null}var mp=null;function hp(){var e=window.event;return e&&e.type===`popstate`?e!==mp&&(mp=e,!0):(mp=null,!1)}var gp=typeof setTimeout==`function`?setTimeout:void 0,_p=typeof clearTimeout==`function`?clearTimeout:void 0,vp=typeof Promise==`function`?Promise:void 0,yp=typeof requestAnimationFrame==`function`?requestAnimationFrame:gp,bp=typeof queueMicrotask==`function`?queueMicrotask:vp===void 0?gp:function(e){return vp.resolve(null).then(e).catch(xp)};function xp(e){setTimeout(function(){throw e})}function Sp(e){return e===`head`}function Cp(e,t){var n=t,r=0;do{var i=n.nextSibling;if(e.removeChild(n),i&&i.nodeType===8){if(n=i.data,n===`/$`||n===`/&`){if(r===0){e.removeChild(i),Hh(t);return}r--}else if(n===`$`||n===`$?`||n===`$~`||n===`$!`||n===`&`)r++;else if(n===`html`)_m(e.ownerDocument.documentElement);else if(n===`head`){n=e.ownerDocument.head,_m(n);for(var a=n.firstChild;a;){var o=a.nextSibling,s=a.nodeName;a[Nt]||s===`SCRIPT`||s===`STYLE`||s===`LINK`&&a.rel.toLowerCase()===`stylesheet`||n.removeChild(a),a=o}}else n===`body`&&_m(e.ownerDocument.body)}n=i}while(n);Hh(t)}function wp(e,t){var n=e;e=0;do{var r=n.nextSibling;if(n.nodeType===1?t?(n._stashedDisplay=n.style.display,n.style.display=`none`):(n.style.display=n._stashedDisplay||``,n.getAttribute(`style`)===``&&n.removeAttribute(`style`)):n.nodeType===3&&(t?(n._stashedText=n.nodeValue,n.nodeValue=``):n.nodeValue=n._stashedText||``),r&&r.nodeType===8){if(n=r.data,n===`/$`){if(e===0)break;e--}else n!==`$`&&n!==`$?`&&n!==`$~`&&n!==`$!`||e++}n=r}while(n)}function Tp(e,t,n){if(t=CSS.escape(t)===t?t:`r-`+btoa(t).replace(/=/g,``),e.style.viewTransitionName=t,n!=null&&(e.style.viewTransitionClass=n),n=getComputedStyle(e),n.display===`inline`){if(t=e.getClientRects(),t.length===1)var r=1;else for(var i=r=0;i<t.length;i++){var a=t[i];0<a.width&&0<a.height&&r++}r===1&&(e=e.style,e.display=t.length===1?`inline-block`:`block`,e.marginTop=`-`+n.paddingTop,e.marginBottom=`-`+n.paddingBottom)}}function Ep(e,t){e=e.style,t=t.style;var n=t==null?null:t.hasOwnProperty(`viewTransitionName`)?t.viewTransitionName:t.hasOwnProperty(`view-transition-name`)?t[`view-transition-name`]:null;e.viewTransitionName=n==null||typeof n==`boolean`?``:(``+n).trim(),n=t==null?null:t.hasOwnProperty(`viewTransitionClass`)?t.viewTransitionClass:t.hasOwnProperty(`view-transition-class`)?t[`view-transition-class`]:null,e.viewTransitionClass=n==null||typeof n==`boolean`?``:(``+n).trim(),e.display===`inline-block`&&(t==null?e.display=e.margin=``:(n=t.display,e.display=n==null||typeof n==`boolean`?``:n,n=t.margin,n==null?(n=t.hasOwnProperty(`marginTop`)?t.marginTop:t[`margin-top`],e.marginTop=n==null||typeof n==`boolean`?``:n,t=t.hasOwnProperty(`marginBottom`)?t.marginBottom:t[`margin-bottom`],e.marginBottom=t==null||typeof t==`boolean`?``:t):e.margin=n))}function Dp(e,t,n){return n=n.ownerDocument.defaultView,{rect:e,abs:t.position===`absolute`||t.position===`fixed`,clip:t.clipPath!==`none`||t.overflow!==`visible`||t.filter!==`none`||t.mask!==`none`||t.mask!==`none`||t.borderRadius!==`0px`,view:0<=e.bottom&&0<=e.right&&e.top<=n.innerHeight&&e.left<=n.innerWidth}}function Op(e){return Dp(e.getBoundingClientRect(),getComputedStyle(e),e)}function kp(e){var t=e.getBoundingClientRect();t=new DOMRect(t.x+2e4,t.y+2e4,t.width,t.height);var n=getComputedStyle(e);return Dp(t,n,e)}function Ap(e){return e.documentElement.clientHeight}function jp(e){this.addEventListener(`load`,e),this.addEventListener(`error`,e)}function Mp(e,t,n,r,i,a,o,s,c){var l=t.nodeType===9?t:t.ownerDocument;try{var u=l.startViewTransition({update:function(){var t=l.defaultView,n=t.navigation&&t.navigation.transition,o=l.fonts.status;r();var s=[];if(o===`loaded`&&(Ap(l),l.fonts.status===`loading`&&s.push(l.fonts.ready)),o=s.length,e!==null)for(var c=e.suspenseyImages,u=0,d=0;d<c.length;d++){var f=c[d];if(!f.complete){var p=f.getBoundingClientRect();if(0<p.bottom&&0<p.right&&p.top<t.innerHeight&&p.left<t.innerWidth){if(u+=Xm(f),u>$m){s.length=o;break}f=new Promise(jp.bind(f)),s.push(f)}}}if(0<s.length)return t=Promise.race([Promise.all(s),new Promise(function(e){return setTimeout(e,500)})]).then(i,i),(n?Promise.allSettled([n.finished,t]):t).then(a,a);if(i(),n)return n.finished.then(a,a);a()},types:n});l.__reactViewTransition=u;var d=[];return u.ready.then(function(){for(var e=l.documentElement.getAnimations({subtree:!0}),t=0;t<e.length;t++){var n=e[t],r=n.effect,i=r.pseudoElement;if(i!=null&&i.startsWith(`::view-transition`)){d.push(n),n=r.getKeyframes();for(var a=i=void 0,s=!0,c=0;c<n.length;c++){var u=n[c],f=u.width;if(i===void 0)i=f;else if(i!==f){s=!1;break}if(f=u.height,a===void 0)a=f;else if(a!==f){s=!1;break}delete u.width,delete u.height,u.transform===`none`&&delete u.transform}s&&i!==void 0&&a!==void 0&&(r.setKeyframes(n),s=getComputedStyle(r.target,r.pseudoElement),s.width!==i||s.height!==a)&&(s=n[0],s.width=i,s.height=a,s=n[n.length-1],s.width=i,s.height=a,r.setKeyframes(n))}}o()},function(e){l.__reactViewTransition===u&&(l.__reactViewTransition=null);try{if(typeof e==`object`&&e)switch(e.name){case`InvalidStateError`:(e.message===`View transition was skipped because document visibility state is hidden.`||e.message===`Skipping view transition because document visibility state has become hidden.`||e.message===`Skipping view transition because viewport size changed.`||e.message===`Transition was aborted because of invalid state`)&&(e=null)}e!==null&&c(e)}finally{r(),i(),o()}}),u.finished.finally(function(){for(var e=0;e<d.length;e++)d[e].cancel();l.__reactViewTransition===u&&(l.__reactViewTransition=null),s()}),u}catch{return r(),i(),o(),null}}function Np(e,t){this._scope=document.documentElement,this._selector=`::view-transition-`+e+`(`+t+`)`}Np.prototype.animate=function(e,t){return t=typeof t==`number`?{duration:t}:C({},t),t.pseudoElement=this._selector,this._scope.animate(e,t)},Np.prototype.getAnimations=function(){for(var e=this._scope,t=this._selector,n=e.getAnimations({subtree:!0}),r=[],i=0;i<n.length;i++){var a=n[i].effect;a!==null&&a.target===e&&a.pseudoElement===t&&r.push(n[i])}return r},Np.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function Pp(e){return{name:e,group:new Np(`group`,e),imagePair:new Np(`image-pair`,e),old:new Np(`old`,e),new:new Np(`new`,e)}}function Fp(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}Fp.prototype.addEventListener=function(e,t,n){var r=null,i=null;if(!(n!=null&&typeof n!=`boolean`&&(r=n.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var a=this._eventListeners;if(Bp(a,e,t,n)===-1){var o=this,s=t;n!=null&&typeof n!=`boolean`&&!0===n.once&&(s=function(r){o.removeEventListener(e,t,n),typeof t==`function`?t.call(this,r):t.handleEvent(r)}),r!==null&&(i=o.removeEventListener.bind(o,e,t,n),r.addEventListener(`abort`,i,{once:!0}),i=r.removeEventListener.bind(r,`abort`,i)),r=Rp(n),a.push({type:e,listener:t,optionsOrUseCapture:n,attachedListener:s,cleanup:i}),h(this._fragmentFiber.child,!1,Ip,e,s,r)}this._eventListeners=a}};function Ip(e,t,n,r){return b(e).addEventListener(t,n,r),!1}Fp.prototype.removeEventListener=function(e,t,n){var r=this._eventListeners;if(r!==null&&(t=Bp(r,e,t,n),t!==-1)){var i=r[t];n=i.attachedListener;var a=i.cleanup;i=Rp(i.optionsOrUseCapture),h(this._fragmentFiber.child,!1,Lp,e,n,i),r.splice(t,1),a!==null&&a()}};function Lp(e,t,n,r){return b(e).removeEventListener(t,n,r),!1}function Rp(e){return e!=null&&typeof e!=`boolean`&&(!0===e.once||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function zp(e){return e==null?`c=0`:typeof e==`boolean`?`c=`+(e?`1`:`0`):`c=`+(e.capture?`1`:`0`)}function Bp(e,t,n,r){if(e.length===0)return-1;r=zp(r);for(var i=0;i<e.length;i++){var a=e[i];if(a.type===t&&a.listener===n&&zp(a.optionsOrUseCapture)===r)return i}return-1}Fp.prototype.dispatchEvent=function(e){var t=g(this._fragmentFiber);if(t===null)return!0;t=b(t);var n=this._eventListeners;if(n!==null&&0<n.length||!e.bubbles){var r=t.nodeType===9?t.createComment(``):document.createTextNode(``);if(n)for(var i=0;i<n.length;i++){var a=n[i];r.addEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture))}if(t.appendChild(r),e=r.dispatchEvent(e),n)for(i=0;i<n.length;i++)a=n[i],r.removeEventListener(a.type,a.attachedListener,Rp(a.optionsOrUseCapture));return t.removeChild(r),e}return t.dispatchEvent(e)},Fp.prototype.focus=function(e){h(this._fragmentFiber.child,!0,Vp,e,void 0,void 0)};function Vp(e,t){return e.tag!==6&&(e=b(e),pm(e,t))}Fp.prototype.focusLast=function(e){var t=[];h(this._fragmentFiber.child,!0,Hp,t,void 0,void 0);for(var n=t.length-1;0<=n&&!Vp(t[n],e);n--);};function Hp(e,t){return t.push(e),!1}Fp.prototype.blur=function(){var e=g(this._fragmentFiber);e!==null&&(e=b(e),e=lp(e).activeElement,e!==null&&h(this._fragmentFiber.child,!1,Up,e,void 0,void 0))};function Up(e,t){return e.tag!==6&&(e=b(e),e===t||e.contains(t)?(t.blur(),!0):!1)}Fp.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),h(this._fragmentFiber.child,!1,Wp,e,void 0,void 0)};function Wp(e,t){return e.tag===6||(e=b(e),t.observe(e)),!1}Fp.prototype.unobserveUsing=function(e){var t=this._observers;if(t!==null&&t.has(e)){t.delete(e),h(this._fragmentFiber.child,!1,Gp,e,void 0,void 0);for(var n=t=0;n<Kp.length;n++){var r=Kp[n];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Kp[t++]=r}Kp.length=t}};function Gp(e,t){return e.tag===6||(e=b(e),t.unobserve(e)),!1}var Kp=[],qp=!1;function Jp(e,t,n){Kp.push({fragmentInstance:e,observer:t,instance:n}),qp||(qp=!0,mm(function(){qp=!1;var e=Kp;Kp=[];for(var t=0;t<e.length;t++){var n=e[t];n.observer.unobserve(n.instance)}}))}Fp.prototype.getClientRects=function(){var e=[];return h(this._fragmentFiber.child,!1,Yp,e,void 0,void 0),e};function Yp(e,t){if(e.tag===6){e=e.stateNode;var n=e.ownerDocument.createRange();n.selectNodeContents(e),t.push.apply(t,n.getClientRects())}else e=b(e),t.push.apply(t,e.getClientRects());return!1}Fp.prototype.getRootNode=function(e){var t=g(this._fragmentFiber);return t===null?this:b(t).getRootNode(e)},Fp.prototype.compareDocumentPosition=function(e){var t=g(this._fragmentFiber);if(t===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var n=[];h(this._fragmentFiber.child,!1,Hp,n,void 0,void 0);var r=b(t);if(n.length===0){if(n=r,_(this._fragmentFiber)){e:{for(t=this._fragmentFiber.return;t!==null;){if(t.tag===4){t=t.stateNode.containerInfo;break e}if(t.tag===3||t.tag===5||t.tag===27)break;t=t.return}t=null}t!=null&&(n=t)}t=this._fragmentFiber;var i=r=n.compareDocumentPosition(e);return n===e?i=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(n=v(t)[1],n===null?i=Node.DOCUMENT_POSITION_PRECEDING:(e=b(n).compareDocumentPosition(e),i=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),i|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}t=b(n[0]),i=b(n[n.length-1]);var a=_(this._fragmentFiber)?t.parentElement:r;if(a==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=a.compareDocumentPosition(t)&Node.DOCUMENT_POSITION_CONTAINED_BY,a=a.compareDocumentPosition(i)&Node.DOCUMENT_POSITION_CONTAINED_BY;var o=t.compareDocumentPosition(e),s=i.compareDocumentPosition(e),c=o&Node.DOCUMENT_POSITION_CONTAINED_BY||s&Node.DOCUMENT_POSITION_CONTAINED_BY;return s=r&&a&&o&Node.DOCUMENT_POSITION_FOLLOWING&&s&Node.DOCUMENT_POSITION_PRECEDING,t=r&&t===e||a&&i===e||c||s?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&t===e||!a&&i===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:o,t&Node.DOCUMENT_POSITION_DISCONNECTED||t&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||Xp(t,this._fragmentFiber,n[0],n[n.length-1],e)?t:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function Xp(e,t,n,r,i){var a=It(i);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(n=!!a)e:{for(;a!==null;){if(a.tag===7&&(a===t||a.alternate===t)){n=!0;break e}a=a.return}n=!1}return n}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(a===null)return a=i.ownerDocument,i===a||i===a.documentElement||i===a.body;e:{for(a=t,t=g(t);a!==null;){if(!(a.tag!==5&&a.tag!==3&&a.tag!==27||a!==t&&a.alternate!==t)){a=!0;break e}a=a.return}a=!1}return a}return e&Node.DOCUMENT_POSITION_PRECEDING?((t=!!a)&&!(t=a===n)&&(t=re(n,a,S),t===null?t=!1:(h(t,!0,te,a,n),a=x,x=null,t=a!==null)),t):e&Node.DOCUMENT_POSITION_FOLLOWING?((t=!!a)&&!(t=a===r)&&(t=re(r,a,S),t===null?t=!1:(h(t,!0,ne,a,r),a=x,ee=x=null,t=a!==null)),t):!1}function Zp(e,t){var n=e.ownerDocument.createRange();n.selectNodeContents(e),e=n.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,t?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}Fp.prototype.scrollIntoView=function(e){if(typeof e==`object`)throw Error(i(566));var t=[];h(this._fragmentFiber.child,!1,Hp,t,void 0,void 0);var n=!1!==e;if(t.length===0){var r=v(this._fragmentFiber);if(r=n?r[1]||r[0]||g(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),Zp(e,n);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){n=`host`in r?r.host:null,n!==null&&n.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=n?t.length-1:0;r!==(n?-1:t.length);){var a=t[r];a.tag===6?(a=b(a),Zp(a,n)):b(a).scrollIntoView(e),r+=n?-1:1}};function Qp(e,t){return e=b(e),$p(e,t),!1}function $p(e,t){e.reactFragments??=new Set,e.reactFragments.add(t)}function em(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.addEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){for(var r=0,i=0;i<Kp.length;i++){var a=Kp[i];(a.fragmentInstance!==t||a.observer!==n||a.instance!==e)&&(Kp[r++]=a)}Kp.length=r,n.observe(e)}),$p(e,t))}function tm(e,t){var n=t._eventListeners;if(n!==null)for(var r=0;r<n.length;r++){var i=n[r];e.removeEventListener(i.type,i.attachedListener,Rp(i.optionsOrUseCapture))}e.nodeType!==3&&(n=t._observers,n!==null&&n.forEach(function(n){typeof n.rootMargin==`string`?Jp(t,n,e):n.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(t))}function nm(e){var t=e.firstChild;for(t&&t.nodeType===10&&(t=t.nextSibling);t;){var n=t;switch(t=t.nextSibling,n.nodeName){case`HTML`:case`HEAD`:case`BODY`:nm(n),Ft(n);continue;case`SCRIPT`:case`STYLE`:continue;case`LINK`:if(n.rel.toLowerCase()===`stylesheet`)continue}e.removeChild(n)}}function rm(e,t,n,r){for(;e.nodeType===1;){var i=n;if(e.nodeName.toLowerCase()!==t.toLowerCase()){if(!r&&(e.nodeName!==`INPUT`||e.type!==`hidden`))break}else if(!r){if(t===`input`&&e.type===`hidden`){var a=i.name==null?null:``+i.name;if(i.type===`hidden`&&e.getAttribute(`name`)===a)return e}else return e}else if(!e[Nt])switch(t){case`meta`:if(!e.hasAttribute(`itemprop`))break;return e;case`link`:if(a=e.getAttribute(`rel`),a===`stylesheet`&&e.hasAttribute(`data-precedence`)||a!==i.rel||e.getAttribute(`href`)!==(i.href==null||i.href===``?null:i.href)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin)||e.getAttribute(`title`)!==(i.title==null?null:i.title))break;return e;case`style`:if(e.hasAttribute(`data-precedence`))break;return e;case`script`:if(a=e.getAttribute(`src`),(a!==(i.src==null?null:i.src)||e.getAttribute(`type`)!==(i.type==null?null:i.type)||e.getAttribute(`crossorigin`)!==(i.crossOrigin==null?null:i.crossOrigin))&&a&&e.hasAttribute(`async`)&&!e.hasAttribute(`itemprop`))break;return e;default:return e}if(e=lm(e.nextSibling),e===null)break}return null}function im(e,t,n){if(t===``)return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!n||(e=lm(e.nextSibling),e===null))return null;return e}function am(e,t){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!==`INPUT`||e.type!==`hidden`)&&!t||(e=lm(e.nextSibling),e===null))return null;return e}function om(e){return e.data===`$?`||e.data===`$~`}function sm(e){return e.data===`$!`||e.data===`$?`&&e.ownerDocument.readyState!==`loading`}function cm(e,t){var n=e.ownerDocument;if(e.data===`$~`)e._reactRetry=t;else if(e.data!==`$?`||n.readyState!==`loading`)t();else{var r=function(){t(),n.removeEventListener(`DOMContentLoaded`,r)};n.addEventListener(`DOMContentLoaded`,r),e._reactRetry=r}}function lm(e){for(;e!=null;e=e.nextSibling){var t=e.nodeType;if(t===1||t===3)break;if(t===8){if(t=e.data,t===`$`||t===`$!`||t===`$?`||t===`$~`||t===`&`||t===`F!`||t===`F`)break;if(t===`/$`||t===`/&`)return null}}return e}var um=null;function dm(e){e=e.nextSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`/$`||n===`/&`){if(t===0)return lm(e.nextSibling);t--}else n!==`$`&&n!==`$!`&&n!==`$?`&&n!==`$~`&&n!==`&`||t++}e=e.nextSibling}return null}function fm(e){e=e.previousSibling;for(var t=0;e;){if(e.nodeType===8){var n=e.data;if(n===`$`||n===`$!`||n===`$?`||n===`$~`||n===`&`){if(t===0)return e;t--}else n!==`/$`&&n!==`/&`||t++}e=e.previousSibling}return null}function pm(e,t){function n(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener(`focus`,n,!0),(e.focus||HTMLElement.prototype.focus).call(e,t)}finally{e.ownerDocument.removeEventListener(`focus`,n,!0)}return r}function mm(e){yp(function(){yp(function(t){return e(t)})})}function hm(e,t,n){switch(t=lp(n),e){case`html`:if(e=t.documentElement,!e)throw Error(i(452));return e;case`head`:if(e=t.head,!e)throw Error(i(453));return e;case`body`:if(e=t.body,!e)throw Error(i(454));return e;default:throw Error(i(451))}}function gm(e,t,n){for(var r in n){var i=n[r];n.hasOwnProperty(r)&&i!=null&&$(e,t,r,null,rp,i)}n.dangerouslySetInnerHTML!=null&&(e.textContent=``),e.onclick===Sn&&(e.onclick=null),Ft(e)}function _m(e){for(var t=e.attributes;t.length;)e.removeAttributeNode(t[0]);Ft(e)}var vm=new Map,ym=new Set;function bm(e){if(typeof e.getRootNode==`function`){var t=e.getRootNode();if(t.nodeType===9||t.nodeType===11)return t}return e.nodeType===9?e:e.ownerDocument}var xm=k.d;k.d={f:Sm,r:Cm,D:Em,C:Dm,L:Om,m:km,X:jm,S:Am,M:Mm};function Sm(){var e=xm.f(),t=zd();return e||t}function Cm(e){var t=Lt(e);t!==null&&t.tag===5&&t.type===`form`?ic(t):xm.r(e)}var wm=typeof document>`u`?null:document;function Tm(e,t,n){var r=wm;if(r&&typeof t==`string`&&t){var i=sn(t);i=`link[rel="`+e+`"][href="`+i+`"]`,typeof n==`string`&&(i+=`[crossorigin="`+n+`"]`),ym.has(i)||(ym.add(i),e={rel:e,crossOrigin:n,href:t},r.querySelector(i)===null&&(t=r.createElement(`link`),np(t,`link`,e),Bt(t),r.head.appendChild(t)))}}function Em(e){xm.D(e),Tm(`dns-prefetch`,e,null)}function Dm(e,t){xm.C(e,t),Tm(`preconnect`,e,t)}function Om(e,t,n){xm.L(e,t,n);var r=wm;if(r&&e&&t){var i=`link[rel="preload"][as="`+sn(t)+`"]`;t===`image`&&n&&n.imageSrcSet?(i+=`[imagesrcset="`+sn(n.imageSrcSet)+`"]`,typeof n.imageSizes==`string`&&(i+=`[imagesizes="`+sn(n.imageSizes)+`"]`)):i+=`[href="`+sn(e)+`"]`;var a=i;switch(t){case`style`:a=Pm(e);break;case`script`:a=Rm(e)}if(!(vm.has(a)||(e=C({rel:`preload`,href:t===`image`&&n&&n.imageSrcSet?void 0:e,as:t},n),vm.set(a,e),r.querySelector(i)!==null||t===`style`&&r.querySelector(Fm(a))||t===`script`&&r.querySelector(zm(a))))){var o=r.createElement(`link`);np(o,`link`,e),t===`style`&&(o[Pt]=!0,o.onload=o.onerror=function(){Vt(o)}),Bt(o),r.head.appendChild(o)}}}function km(e,t){xm.m(e,t);var n=wm;if(n&&e){var r=t&&typeof t.as==`string`?t.as:`script`,i=`link[rel="modulepreload"][as="`+sn(r)+`"][href="`+sn(e)+`"]`,a=i;switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:a=Rm(e)}if(!vm.has(a)&&(e=C({rel:`modulepreload`,href:e},t),vm.set(a,e),n.querySelector(i)===null)){switch(r){case`audioworklet`:case`paintworklet`:case`serviceworker`:case`sharedworker`:case`worker`:case`script`:if(n.querySelector(zm(a)))return}r=n.createElement(`link`),np(r,`link`,e),Bt(r),n.head.appendChild(r)}}}function Am(e,t,n){xm.S(e,t,n);var r=wm;if(r&&e){var i=zt(r).hoistableStyles,a=Pm(e);t||=`default`;var o=i.get(a);if(!o){var s={loading:0,preload:null};if(o=r.querySelector(Fm(a)))s.loading=5;else{e=C({rel:`stylesheet`,href:e,"data-precedence":t},n),(n=vm.get(a))&&Hm(e,n);var c=o=r.createElement(`link`);Bt(c),np(c,`link`,e),c._p=new Promise(function(e,t){c.onload=e,c.onerror=t}),c.addEventListener(`load`,function(){s.loading|=1}),c.addEventListener(`error`,function(){s.loading|=2}),s.loading|=4,Vm(o,t,r)}o={type:`stylesheet`,instance:o,count:1,state:s},i.set(a,o)}}}function jm(e,t){xm.X(e,t);var n=wm;if(n&&e){var r=zt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=C({src:e,async:!0},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Bt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Mm(e,t){xm.M(e,t);var n=wm;if(n&&e){var r=zt(n).hoistableScripts,i=Rm(e),a=r.get(i);a||(a=n.querySelector(zm(i)),a||(e=C({src:e,async:!0,type:`module`},t),(t=vm.get(i))&&Um(e,t),a=n.createElement(`script`),Bt(a),np(a,`link`,e),n.head.appendChild(a)),a={type:`script`,instance:a,count:1,state:null},r.set(i,a))}}function Nm(e,t,n,r){var a=(a=ke.current)?bm(a):null;if(!a)throw Error(i(446));switch(e){case`meta`:case`title`:return null;case`style`:return typeof n.precedence==`string`&&typeof n.href==`string`?(n=Pm(n.href),t=zt(a).hoistableStyles,r=t.get(n),r||(r={type:`style`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};case`link`:if(n.rel===`stylesheet`&&typeof n.href==`string`&&typeof n.precedence==`string`){e=Pm(n.href);var o=zt(a).hoistableStyles,s=o.get(e);if(s||(a=a.ownerDocument||a,s={type:`stylesheet`,instance:null,count:0,state:{loading:0,preload:null}},o.set(e,s),(o=a.querySelector(Fm(e)))?o._p||(s.instance=o,s.state.loading=5):(o=vm.get(e),o||(o={rel:`preload`,as:`style`,href:n.href,crossOrigin:n.crossOrigin,integrity:n.integrity,media:n.media,hrefLang:n.hrefLang,referrerPolicy:n.referrerPolicy},vm.set(e,o)),Lm(a,e,o,s.state))),t&&r===null)throw Error(i(528,``));return s}if(t&&r!==null)throw Error(i(529,``));return null;case`script`:return t=n.async,n=n.src,typeof n==`string`&&t&&typeof t!=`function`&&typeof t!=`symbol`?(n=Rm(n),t=zt(a).hoistableScripts,r=t.get(n),r||(r={type:`script`,instance:null,count:0,state:null},t.set(n,r)),r):{type:`void`,instance:null,count:0,state:null};default:throw Error(i(444,e))}}function Pm(e){return`href="`+sn(e)+`"`}function Fm(e){return`link[rel="stylesheet"][`+e+`]`}function Im(e){return C({},e,{"data-precedence":e.precedence,precedence:null})}function Lm(e,t,n,r){if(t=e.querySelector(`link[rel="preload"][as="style"][`+t+`]`)){if(!0!==t[Pt]){r.loading=1;return}}else t=e.createElement(`link`),t[Pt]=!0,t.onload=t.onerror=Vt.bind(null,t),np(t,`link`,n),Bt(t),e.head.appendChild(t);r.preload=t,t.addEventListener(`load`,function(){return r.loading|=1}),t.addEventListener(`error`,function(){return r.loading|=2})}function Rm(e){return`[src="`+sn(e)+`"]`}function zm(e){return`script[async]`+e}function Bm(e,t,n){if(t.count++,t.instance===null)switch(t.type){case`style`:var r=e.querySelector(`style[data-href~="`+sn(n.href)+`"]`);if(r)return t.instance=r,Bt(r),r;var a=C({},n,{"data-href":n.href,"data-precedence":n.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement(`style`),Bt(r),np(r,`style`,a),Vm(r,n.precedence,e),t.instance=r;case`stylesheet`:a=Pm(n.href);var o=e.querySelector(Fm(a));if(o)return t.state.loading|=4,t.instance=o,Bt(o),o;r=Im(n),(a=vm.get(a))&&Hm(r,a),o=(e.ownerDocument||e).createElement(`link`),Bt(o);var s=o;return s._p=new Promise(function(e,t){s.onload=e,s.onerror=t}),np(o,`link`,r),t.state.loading|=4,Vm(o,n.precedence,e),t.instance=o;case`script`:return o=Rm(n.src),(a=e.querySelector(zm(o)))?(t.instance=a,Bt(a),a):(r=n,(a=vm.get(o))&&(r=C({},n),Um(r,a)),e=e.ownerDocument||e,a=e.createElement(`script`),Bt(a),np(a,`link`,r),e.head.appendChild(a),t.instance=a);case`void`:return null;default:throw Error(i(443,t.type))}else t.type===`stylesheet`&&!(t.state.loading&4)&&(r=t.instance,t.state.loading|=4,Vm(r,n.precedence,e));return t.instance}function Vm(e,t,n){for(var r=n.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`),i=r.length?r[r.length-1]:null,a=i,o=0;o<r.length;o++){var s=r[o];if(s.dataset.precedence===t)a=s;else if(a!==i)break}a?a.parentNode.insertBefore(e,a.nextSibling):(t=n.nodeType===9?n.head:n,t.insertBefore(e,t.firstChild))}function Hm(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.title??=t.title}function Um(e,t){e.crossOrigin??=t.crossOrigin,e.referrerPolicy??=t.referrerPolicy,e.integrity??=t.integrity}var Wm=null;function Gm(e,t,n){if(Wm===null){var r=new Map,i=Wm=new Map;i.set(n,r)}else i=Wm,r=i.get(n),r||(r=new Map,i.set(n,r));if(r.has(e))return r;for(r.set(e,null),n=n.getElementsByTagName(e),i=0;i<n.length;i++){var a=n[i];if(!(a[Nt]||a[Et]||e===`link`&&a.getAttribute(`rel`)===`stylesheet`)&&a.namespaceURI!==`http://www.w3.org/2000/svg`){var o=a.getAttribute(t)||``;o=e+o;var s=r.get(o);s?s.push(a):r.set(o,[a])}}return r}function Km(e,t,n){e=e.ownerDocument||e,e.head.insertBefore(n,t===`title`?e.querySelector(`head > title`):null)}function qm(e,t,n){if(n===1||t.itemProp!=null)return!1;switch(e){case`meta`:case`title`:return!0;case`style`:if(typeof t.precedence!=`string`||typeof t.href!=`string`||t.href===``)break;return!0;case`link`:if(typeof t.rel!=`string`||typeof t.href!=`string`||t.href===``||t.onLoad||t.onError)break;return t.rel!==`stylesheet`||(e=t.disabled,typeof t.precedence==`string`&&e==null);case`script`:if(t.async&&typeof t.async!=`function`&&typeof t.async!=`symbol`&&!t.onLoad&&!t.onError&&t.src&&typeof t.src==`string`)return!0}return!1}function Jm(e,t){return e===`img`&&t.src!=null&&t.src!==``&&t.onLoad==null&&t.loading!==`lazy`}function Ym(e){return!(e.type===`stylesheet`&&!(e.state.loading&3))}function Xm(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio==`number`?devicePixelRatio:1)*.25}function Zm(e,t){typeof t.decode==`function`&&(e.imgCount++,t.complete||(e.imgBytes+=Xm(t),e.suspenseyImages.push(t)),e=rh.bind(e),t.decode().then(e,e))}function Qm(e,t,n,r){if(n.type===`stylesheet`&&(typeof r.media!=`string`||!1!==matchMedia(r.media).matches)&&!(n.state.loading&4)){if(n.instance===null){var i=Pm(r.href),a=t.querySelector(Fm(i));if(a){t=a._p,typeof t==`object`&&t&&typeof t.then==`function`&&(e.count++,e=nh.bind(e),t.then(e,e)),n.state.loading|=4,n.instance=a,Bt(a);return}a=t.ownerDocument||t,r=Im(r),(i=vm.get(i))&&Hm(r,i),a=a.createElement(`link`),Bt(a);var o=a;o._p=new Promise(function(e,t){o.onload=e,o.onerror=t}),np(a,`link`,r),n.instance=a}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(n,t),(t=n.state.preload)&&!(n.state.loading&3)&&(e.count++,n=nh.bind(e),t.addEventListener(`load`,n),t.addEventListener(`error`,n))}}var $m=0;function eh(e,t){return e.stylesheets&&e.count===0&&ah(e,e.stylesheets),0<e.count||0<e.imgCount?function(n){var r=setTimeout(function(){if(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}},6e4+t);0<e.imgBytes&&$m===0&&($m=62500*op());var i=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&ah(e,e.stylesheets),e.unsuspend)){var t=e.unsuspend;e.unsuspend=null,t()}},(e.imgBytes>$m?50:800)+t);return e.unsuspend=n,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(i)}}:null}function th(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)ah(e,e.stylesheets);else if(e.unsuspend){var t=e.unsuspend;e.unsuspend=null,t()}}}function nh(){this.count--,th(this)}function rh(){this.imgCount--,th(this)}var ih=null;function ah(e,t){e.stylesheets=null,e.unsuspend!==null&&(e.count++,ih=new Map,t.forEach(oh,e),ih=null,nh.call(e))}function oh(e,t){if(!(t.state.loading&4)){var n=ih.get(e);if(n)var r=n.get(null);else{n=new Map,ih.set(e,n);for(var i=e.querySelectorAll(`link[data-precedence],style[data-precedence]`),a=0;a<i.length;a++){var o=i[a];(o.nodeName===`LINK`||o.getAttribute(`media`)!==`not all`)&&(n.set(o.dataset.precedence,o),r=o)}r&&n.set(null,r)}i=t.instance,o=i.getAttribute(`data-precedence`),a=n.get(o)||r,a===r&&n.set(null,i),n.set(o,i),this.count++,r=nh.bind(this),i.addEventListener(`load`,r),i.addEventListener(`error`,r),a?a.parentNode.insertBefore(i,a.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(i,e.firstChild)),t.state.loading|=4}}var sh={$$typeof:D,Provider:null,Consumer:null,_currentValue:Ce,_currentValue2:Ce,_threadCount:0};function ch(e,t,n,r,i,a,o,s,c){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=ht(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=ht(0),this.hiddenUpdates=ht(null),this.identifierPrefix=r,this.onUncaughtError=i,this.onCaughtError=a,this.onRecoverableError=o,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=c,this.transitionTypes=null,this.incompleteTransitions=new Map}function lh(e,t,n,r,i,a,o,s,c,l,u,d){return e=new ch(e,t,n,o,c,l,u,d,s),t=1,!0===a&&(t|=24),a=Pi(3,null,null,t),e.current=a,a.stateNode=e,t=Na(),t.refCount++,e.pooledCache=t,t.refCount++,a.memoizedState={element:r,isDehydrated:n,cache:t},go(a),e}function uh(e){return e?(e=Mi,e):Mi}function dh(e,t,n,r,i,a){i=uh(i),r.context===null?r.context=i:r.pendingContext=i,r=vo(t),r.payload={element:n},a=a===void 0?null:a,a!==null&&(r.callback=a),n=yo(e,r,t),n!==null&&(Pd(n,e,t),bo(n,e,t))}function fh(e,t){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var n=e.retryLane;e.retryLane=n!==0&&n<t?n:t}}function ph(e,t){fh(e,t),(e=e.alternate)&&fh(e,t)}function mh(e){if(e.tag===13||e.tag===31){var t=ki(e,67108864);t!==null&&Pd(t,e,67108864),ph(e,67108864)}}function hh(e){if(e.tag===13||e.tag===31){var t=jd();t=xt(t);var n=ki(e,t);n!==null&&Pd(n,e,t),ph(e,t)}}var gh=!0;function _h(e,t,n,r){var i=O.T;O.T=null;var a=k.p;try{k.p=2,yh(e,t,n,r)}finally{k.p=a,O.T=i}}function vh(e,t,n,r){var i=O.T;O.T=null;var a=k.p;try{k.p=8,yh(e,t,n,r)}finally{k.p=a,O.T=i}}function yh(e,t,n,r){if(gh){var i=bh(r);if(i===null)Kf(e,t,r,xh,n),Mh(e,r);else if(Ph(i,e,t,n,r))r.stopPropagation();else if(Mh(e,r),t&4&&-1<jh.indexOf(e)){for(;i!==null;){var a=Lt(i);if(a!==null)switch(a.tag){case 3:if(a=a.stateNode,a.current.memoizedState.isDehydrated){var o=ut(a.pendingLanes);if(o!==0){var s=a;for(s.pendingLanes|=2,s.entangledLanes|=2;o;){var c=1<<31-it(o);s.entanglements[1]|=c,o&=~c}Ef(a),!(G&6)&&(_d=Ke()+500,Df(0,!1))}}break;case 31:case 13:s=ki(a,2),s!==null&&Pd(s,a,2),zd(),ph(a,2)}if(a=bh(r),a===null&&Kf(e,t,r,xh,n),a===i)break;i=a}i!==null&&r.stopPropagation()}else Kf(e,t,r,null,n)}}function bh(e){return e=wn(e),Sh(e)}var xh=null;function Sh(e){if(xh=null,e=It(e),e!==null){var t=o(e);if(t===null)e=null;else{var n=t.tag;if(n===13){if(e=s(t),e!==null)return e;e=null}else if(n===31){if(e=c(t),e!==null)return e;e=null}else if(n===3){if(t.stateNode.current.memoizedState.isDehydrated)return t.tag===3?t.stateNode.containerInfo:null;e=null}else t!==e&&(e=null)}}return xh=e,null}function Ch(e){switch(e){case`beforetoggle`:case`cancel`:case`click`:case`close`:case`contextmenu`:case`copy`:case`cut`:case`auxclick`:case`dblclick`:case`dragend`:case`dragstart`:case`drop`:case`focusin`:case`focusout`:case`input`:case`invalid`:case`keydown`:case`keypress`:case`keyup`:case`mousedown`:case`mouseup`:case`paste`:case`pause`:case`play`:case`pointercancel`:case`pointerdown`:case`pointerup`:case`ratechange`:case`reset`:case`seeked`:case`submit`:case`toggle`:case`touchcancel`:case`touchend`:case`touchstart`:case`volumechange`:case`change`:case`selectionchange`:case`textInput`:case`compositionstart`:case`compositionend`:case`compositionupdate`:case`beforeblur`:case`afterblur`:case`beforeinput`:case`blur`:case`fullscreenchange`:case`fullscreenerror`:case`focus`:case`hashchange`:case`popstate`:case`select`:case`selectstart`:return 2;case`drag`:case`dragenter`:case`dragexit`:case`dragleave`:case`dragover`:case`mousemove`:case`mouseout`:case`mouseover`:case`pointermove`:case`pointerout`:case`pointerover`:case`resize`:case`scroll`:case`touchmove`:case`wheel`:case`mouseenter`:case`mouseleave`:case`pointerenter`:case`pointerleave`:return 8;case`message`:switch(qe()){case Je:return 2;case Ye:return 8;case Xe:case Ze:return 32;case Qe:return 268435456;default:return 32}default:return 32}}var wh=!1,Th=null,Eh=null,Dh=null,Oh=new Map,kh=new Map,Ah=[],jh=`mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);function Mh(e,t){switch(e){case`focusin`:case`focusout`:Th=null;break;case`dragenter`:case`dragleave`:Eh=null;break;case`mouseover`:case`mouseout`:Dh=null;break;case`pointerover`:case`pointerout`:Oh.delete(t.pointerId);break;case`gotpointercapture`:case`lostpointercapture`:kh.delete(t.pointerId)}}function Nh(e,t,n,r,i,a){return e===null||e.nativeEvent!==a?(e={blockedOn:t,domEventName:n,eventSystemFlags:r,nativeEvent:a,targetContainers:[i]},t!==null&&(t=Lt(t),t!==null&&mh(t)),e):(e.eventSystemFlags|=r,t=e.targetContainers,i!==null&&t.indexOf(i)===-1&&t.push(i),e)}function Ph(e,t,n,r,i){switch(t){case`focusin`:return Th=Nh(Th,e,t,n,r,i),!0;case`dragenter`:return Eh=Nh(Eh,e,t,n,r,i),!0;case`mouseover`:return Dh=Nh(Dh,e,t,n,r,i),!0;case`pointerover`:var a=i.pointerId;return Oh.set(a,Nh(Oh.get(a)||null,e,t,n,r,i)),!0;case`gotpointercapture`:return a=i.pointerId,kh.set(a,Nh(kh.get(a)||null,e,t,n,r,i)),!0}return!1}function Fh(e){var t=It(e.target);if(t!==null){var n=o(t);if(n!==null){if(t=n.tag,t===13){if(t=s(n),t!==null){e.blockedOn=t,wt(e.priority,function(){hh(n)});return}}else if(t===31){if(t=c(n),t!==null){e.blockedOn=t,wt(e.priority,function(){hh(n)});return}}else if(t===3&&n.stateNode.current.memoizedState.isDehydrated){e.blockedOn=n.tag===3?n.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Ih(e){if(e.blockedOn!==null)return!1;for(var t=e.targetContainers;0<t.length;){var n=bh(e.nativeEvent);if(n===null){n=e.nativeEvent;var r=new n.constructor(n.type,n);Cn=r,n.target.dispatchEvent(r),Cn=null}else return t=Lt(n),t!==null&&mh(t),e.blockedOn=n,!1;t.shift()}return!0}function Lh(e,t,n){Ih(e)&&n.delete(t)}function Rh(){wh=!1,Th!==null&&Ih(Th)&&(Th=null),Eh!==null&&Ih(Eh)&&(Eh=null),Dh!==null&&Ih(Dh)&&(Dh=null),Oh.forEach(Lh),kh.forEach(Lh)}function zh(e,n){e.blockedOn===n&&(e.blockedOn=null,wh||(wh=!0,t.unstable_scheduleCallback(t.unstable_NormalPriority,Rh)))}var Bh=null;function Vh(e){Bh!==e&&(Bh=e,t.unstable_scheduleCallback(t.unstable_NormalPriority,function(){Bh===e&&(Bh=null);for(var t=0;t<e.length;t+=3){var n=e[t],r=e[t+1],i=e[t+2];if(typeof r!=`function`){if(Sh(r||n)===null)continue;break}var a=Lt(n);a!==null&&(e.splice(t,3),t-=3,nc(a,{pending:!0,data:i,method:n.method,action:r},r,i))}}))}function Hh(e){function t(t){return zh(t,e)}Th!==null&&zh(Th,e),Eh!==null&&zh(Eh,e),Dh!==null&&zh(Dh,e),Oh.forEach(t),kh.forEach(t);for(var n=0;n<Ah.length;n++){var r=Ah[n];r.blockedOn===e&&(r.blockedOn=null)}for(;0<Ah.length&&(n=Ah[0],n.blockedOn===null);)Fh(n),n.blockedOn===null&&Ah.shift();if(n=(e.ownerDocument||e).$$reactFormReplay,n!=null)for(r=0;r<n.length;r+=3){var i=n[r],a=n[r+1],o=i[Dt]||null;if(typeof a==`function`)o||Vh(n);else if(o){var s=null;if(a&&a.hasAttribute(`formAction`)){if(i=a,o=a[Dt]||null)s=o.formAction;else if(Sh(i)!==null)continue}else s=o.action;typeof s==`function`?n[r+1]=s:(n.splice(r,3),r-=3),Vh(n)}}}function Uh(){function e(e){e.canIntercept&&e.info===`react-transition`&&e.intercept({handler:function(){return new Promise(function(e){return i=e})},focusReset:`manual`,scroll:`manual`})}function t(){i!==null&&(i(),i=null),r||setTimeout(n,20)}function n(){if(!r&&!navigation.transition){var e=navigation.currentEntry;e&&e.url!=null&&navigation.navigate(e.url,{state:e.getState(),info:`react-transition`,history:`replace`})}}if(typeof navigation==`object`){var r=!1,i=null;return navigation.addEventListener(`navigate`,e),navigation.addEventListener(`navigatesuccess`,t),navigation.addEventListener(`navigateerror`,t),setTimeout(n,100),function(){r=!0,navigation.removeEventListener(`navigate`,e),navigation.removeEventListener(`navigatesuccess`,t),navigation.removeEventListener(`navigateerror`,t),i!==null&&(i(),i=null)}}}function Wh(e){this._internalRoot=e}Gh.prototype.render=Wh.prototype.render=function(e){var t=this._internalRoot;if(t===null)throw Error(i(409));dh(t.current,jd(),e,t,null,null)},Gh.prototype.unmount=Wh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var t=e.containerInfo;dh(e.current,2,null,e,null,null),zd(),t[Ot]=null}};function Gh(e){this._internalRoot=e}Gh.prototype.unstable_scheduleHydration=function(e){if(e){var t=Ct();e={blockedOn:null,target:e,priority:t};for(var n=0;n<Ah.length&&t!==0&&t<Ah[n].priority;n++);Ah.splice(n,0,e),n===0&&Fh(e)}};var Kh=n.version;if(Kh!==`19.3.1`)throw Error(i(527,Kh,`19.3.1`));k.findDOMNode=function(e){var t=e._reactInternals;if(t===void 0)throw typeof e.render==`function`?Error(i(188)):(e=Object.keys(e).join(`,`),Error(i(268,e)));return e=d(t),e=e===null?null:p(e),e=e===null?null:e.stateNode,e};var qh={bundleType:0,version:`19.3.1`,rendererPackageName:`react-dom`,currentDispatcherRef:O,reconcilerVersion:`19.3.1`};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`){var Jh=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!Jh.isDisabled&&Jh.supportsFiber)try{tt=Jh.inject(qh),nt=Jh}catch{}}e.createRoot=function(e,t){if(!a(e))throw Error(i(299));var n=!1,r=``,o=Tc,s=Ec,c=Dc;return t!=null&&(!0===t.unstable_strictMode&&(n=!0),t.identifierPrefix!==void 0&&(r=t.identifierPrefix),t.onUncaughtError!==void 0&&(o=t.onUncaughtError),t.onCaughtError!==void 0&&(s=t.onCaughtError),t.onRecoverableError!==void 0&&(c=t.onRecoverableError)),t=lh(e,1,!1,null,null,n,r,null,o,s,c,Uh),e[Ot]=t.current,Wf(e),new Wh(t)}})),g=o(((e,t)=>{function n(){if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<`u`&&typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE==`function`)try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n)}catch(e){console.error(e)}}n(),t.exports=h()})),_=u(),v=g(),y=`---
title: Problem Title
number: 0
source: LeetCode
category: Category Name
difficulty: Easy
tags: Tag One, Tag Two
url: https://link-to-original-problem
---

## Problem
Paste problem description here. Supports full Markdown: **bold**, \`code\`, \`\`\`block\`\`\`, lists... and provide examples:...

## Hints
- You need provide full hint for the website provide.
- Hint 1 (remove the entire "## Hints" section if hints are not needed)
- Hint 2

## Template
(Optional — starter code for the "Try it yourself" scratchpad. Remove this section if not needed.
TypeScript is prioritized — place \`\`\`typescript fence first.)

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function solve(): void {
  // TODO
}
\`\`\`

\`\`\`python
def solve():
    # TODO
    pass
\`\`\`

## Solution: Solution Name (e.g. Brute Force)
- time: O(n)
- space: O(1)

### Explanation
Explain the general intuition of this approach.

### Walkthrough
- Step 1 (remove "### Walkthrough" if step-by-step breakdown is not needed).
- Step 2
- Step 3

\`\`\`typescript
// TypeScript solution code here
\`\`\`

\`\`\`python
# Python solution code here
\`\`\`

## Solution: Second Approach Name (if multiple approaches)
- time: O(n log n)
- space: O(1)

### Explanation
...

### Walkthrough
- Step 1
- Step 2

\`\`\`typescript
// Ok. you can provide full solution here. please init, explain if the function depent on Class or other function likes: BST, Linkedin list,...
// Please format /newline and /tab to easy read the code
// TypeScript solution code here
\`\`\`

<!--
NAMING CONVENTIONS:
- source: Use consistent casing (e.g. "LeetCode", "HackerRank", "NeetCode").
- category: Level 2 in the sidebar (e.g. "Arrays & Hashing", "Two Pointers", "Trees").
- tags: Title Case, separated by commas (e.g. "Hash Table, Two Pointers").
- number: Problem number on the original platform.
- code language: TypeScript fence \`\`\`typescript placed first in Template and Solution blocks.
-->

`,b=`---
title: Template to resolve on problem
number: 217
source: Hackerrank
category: DFS, BFS, Linkedin List, BST
difficulty: Easy
tags: DFS, BFS, Linkedin List, BST 
url: 
---

## Solution: DFS - BFS.
- time: O(n)
- space: O(n)


\`\`\`typescript

/* ============================================================
   DFS / BFS DSA TEMPLATE - TYPESCRIPT
   Includes:
   - Binary Search Tree (BST)
   - Graph (Adjacency List)
   - DFS / BFS
   - Shortest Path
   - Connected Components
   - Cycle Detection
   - Grid / Matrix DFS & BFS
   - Multi-source BFS
   ============================================================ */


/* ============================================================
   1. BINARY SEARCH TREE (BST)
   ============================================================ */

class TreeNode<T> {
  val: T;
  left: TreeNode<T> | null = null;
  right: TreeNode<T> | null = null;

  constructor(val: T) {
    this.val = val;
  }
}

class BST<T> {
  root: TreeNode<T> | null = null;

  // ------------------------------------------------------------
  // Insert
  // ------------------------------------------------------------

  insert(val: T): void {
    const newNode = new TreeNode(val);

    if (!this.root) {
      this.root = newNode;
      return;
    }

    let cur = this.root;

    while (true) {
      if (val < cur.val) {
        if (!cur.left) {
          cur.left = newNode;
          return;
        }

        cur = cur.left;
      } else {
        if (!cur.right) {
          cur.right = newNode;
          return;
        }

        cur = cur.right;
      }
    }
  }

  // ------------------------------------------------------------
  // Search
  // ------------------------------------------------------------

  search(val: T): TreeNode<T> | null {
    let cur = this.root;

    while (cur) {
      if (val === cur.val) return cur;

      if (val < cur.val) {
        cur = cur.left;
      } else {
        cur = cur.right;
      }
    }

    return null;
  }

  // ------------------------------------------------------------
  // DFS - Recursive
  // ------------------------------------------------------------

  // Preorder: Node -> Left -> Right
  dfsPreorder(
    node: TreeNode<T> | null = this.root,
    res: T[] = []
  ): T[] {
    if (!node) return res;

    res.push(node.val);

    this.dfsPreorder(node.left, res);
    this.dfsPreorder(node.right, res);

    return res;
  }

  // Inorder: Left -> Node -> Right
  //
  // IMPORTANT:
  // In a BST, inorder traversal produces sorted values.
  dfsInorder(
    node: TreeNode<T> | null = this.root,
    res: T[] = []
  ): T[] {
    if (!node) return res;

    this.dfsInorder(node.left, res);
    res.push(node.val);
    this.dfsInorder(node.right, res);

    return res;
  }

  // Postorder: Left -> Right -> Node
  dfsPostorder(
    node: TreeNode<T> | null = this.root,
    res: T[] = []
  ): T[] {
    if (!node) return res;

    this.dfsPostorder(node.left, res);
    this.dfsPostorder(node.right, res);
    res.push(node.val);

    return res;
  }

  // ------------------------------------------------------------
  // DFS - Iterative
  // ------------------------------------------------------------

  // Iterative preorder traversal
  dfsIterative(): T[] {
    const res: T[] = [];

    if (!this.root) return res;

    const stack: TreeNode<T>[] = [this.root];

    while (stack.length > 0) {
      const node = stack.pop()!;

      res.push(node.val);

      // Push right first so left is processed first.
      if (node.right) stack.push(node.right);
      if (node.left) stack.push(node.left);
    }

    return res;
  }

  // ------------------------------------------------------------
  // BFS - Level Order
  // ------------------------------------------------------------

  bfs(): T[][] {
    const res: T[][] = [];

    if (!this.root) return res;

    const queue: TreeNode<T>[] = [this.root];

    while (queue.length > 0) {
      const levelSize = queue.length;
      const level: T[] = [];

      for (let i = 0; i < levelSize; i++) {
        const node = queue.shift()!;

        level.push(node.val);

        if (node.left) queue.push(node.left);
        if (node.right) queue.push(node.right);
      }

      res.push(level);
    }

    return res;
  }

  // ------------------------------------------------------------
  // Find Minimum
  // ------------------------------------------------------------

  findMin(node: TreeNode<T> | null = this.root): T | null {
    if (!node) return null;

    let cur = node;

    while (cur.left) {
      cur = cur.left;
    }

    return cur.val;
  }

  // ------------------------------------------------------------
  // Find Maximum
  // ------------------------------------------------------------

  findMax(node: TreeNode<T> | null = this.root): T | null {
    if (!node) return null;

    let cur = node;

    while (cur.right) {
      cur = cur.right;
    }

    return cur.val;
  }

  // ------------------------------------------------------------
  // Tree Height
  // ------------------------------------------------------------

  height(node: TreeNode<T> | null = this.root): number {
    if (!node) return 0;

    return 1 + Math.max(
      this.height(node.left),
      this.height(node.right)
    );
  }

  // ------------------------------------------------------------
  // Count Nodes
  // ------------------------------------------------------------

  countNodes(node: TreeNode<T> | null = this.root): number {
    if (!node) return 0;

    return (
      1 +
      this.countNodes(node.left) +
      this.countNodes(node.right)
    );
  }

  // ------------------------------------------------------------
  // Check if Tree Contains a Value
  // ------------------------------------------------------------

  contains(val: T): boolean {
    return this.search(val) !== null;
  }
}


/* ============================================================
   2. GRAPH - ADJACENCY LIST
   ============================================================ */

class Graph<T> {
  private adjList: Map<T, T[]> = new Map();
  private directed: boolean;

  constructor(directed: boolean = false) {
    this.directed = directed;
  }

  // ------------------------------------------------------------
  // Add Vertex
  // ------------------------------------------------------------

  addVertex(v: T): void {
    if (!this.adjList.has(v)) {
      this.adjList.set(v, []);
    }
  }

  // ------------------------------------------------------------
  // Add Edge
  // ------------------------------------------------------------

  addEdge(u: T, v: T): void {
    this.addVertex(u);
    this.addVertex(v);

    this.adjList.get(u)!.push(v);

    if (!this.directed) {
      this.adjList.get(v)!.push(u);
    }
  }

  // ------------------------------------------------------------
  // Get Neighbors
  // ------------------------------------------------------------

  getNeighbors(v: T): T[] {
    return this.adjList.get(v) ?? [];
  }

  // ------------------------------------------------------------
  // Get All Vertices
  // ------------------------------------------------------------

  getVertices(): T[] {
    return [...this.adjList.keys()];
  }

  // ------------------------------------------------------------
  // DFS - Recursive
  // ------------------------------------------------------------

  dfsRecursive(
    start: T,
    visited: Set<T> = new Set(),
    res: T[] = []
  ): T[] {
    if (visited.has(start)) return res;

    visited.add(start);
    res.push(start);

    for (const neighbor of this.getNeighbors(start)) {
      this.dfsRecursive(neighbor, visited, res);
    }

    return res;
  }

  // ------------------------------------------------------------
  // DFS - Iterative
  // ------------------------------------------------------------

  dfsIterative(start: T): T[] {
    const visited = new Set<T>();
    const stack: T[] = [start];
    const res: T[] = [];

    while (stack.length > 0) {
      const node = stack.pop()!;

      if (visited.has(node)) continue;

      visited.add(node);
      res.push(node);

      const neighbors = this.getNeighbors(node);

      // Reverse so traversal follows insertion order.
      for (let i = neighbors.length - 1; i >= 0; i--) {
        if (!visited.has(neighbors[i])) {
          stack.push(neighbors[i]);
        }
      }
    }

    return res;
  }

  // ------------------------------------------------------------
  // BFS
  // ------------------------------------------------------------

  bfs(start: T): T[] {
    const visited = new Set<T>([start]);
    const queue: T[] = [start];
    const res: T[] = [];

    let head = 0;

    while (head < queue.length) {
      const node = queue[head++];

      res.push(node);

      for (const neighbor of this.getNeighbors(node)) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push(neighbor);
        }
      }
    }

    return res;
  }

  // ------------------------------------------------------------
  // BFS - Shortest Path in Unweighted Graph
  // ------------------------------------------------------------

  bfsShortestPath(start: T, end: T): T[] | null {
    const visited = new Set<T>([start]);

    const queue: T[] = [start];

    const parent = new Map<T, T | null>();
    parent.set(start, null);

    let head = 0;

    while (head < queue.length) {
      const node = queue[head++];

      if (node === end) {
        const path: T[] = [];

        let cur: T | null = end;

        while (cur !== null) {
          path.push(cur);
          cur = parent.get(cur)!;
        }

        path.reverse();

        return path;
      }

      for (const neighbor of this.getNeighbors(node)) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          parent.set(neighbor, node);
          queue.push(neighbor);
        }
      }
    }

    return null;
  }

  // ------------------------------------------------------------
  // BFS - Shortest Distance
  // ------------------------------------------------------------

  bfsShortestDistance(start: T, end: T): number {
    const visited = new Set<T>([start]);

    const queue: Array<[T, number]> = [[start, 0]];

    let head = 0;

    while (head < queue.length) {
      const [node, distance] = queue[head++];

      if (node === end) {
        return distance;
      }

      for (const neighbor of this.getNeighbors(node)) {
        if (!visited.has(neighbor)) {
          visited.add(neighbor);
          queue.push([neighbor, distance + 1]);
        }
      }
    }

    return -1;
  }

  // ------------------------------------------------------------
  // Count Connected Components
  // ------------------------------------------------------------

  countComponents(): number {
    const visited = new Set<T>();
    let count = 0;

    for (const vertex of this.getVertices()) {
      if (visited.has(vertex)) continue;

      count++;

      const stack: T[] = [vertex];

      while (stack.length > 0) {
        const node = stack.pop()!;

        if (visited.has(node)) continue;

        visited.add(node);

        for (const neighbor of this.getNeighbors(node)) {
          if (!visited.has(neighbor)) {
            stack.push(neighbor);
          }
        }
      }
    }

    return count;
  }

  // ------------------------------------------------------------
  // Detect Cycle - Undirected Graph
  // ------------------------------------------------------------

  hasCycleUndirected(): boolean {
    const visited = new Set<T>();

    for (const start of this.getVertices()) {
      if (visited.has(start)) continue;

      const stack: Array<[T, T | null]> = [
        [start, null]
      ];

      while (stack.length > 0) {
        const [node, parent] = stack.pop()!;

        if (visited.has(node)) {
          return true;
        }

        visited.add(node);

        for (const neighbor of this.getNeighbors(node)) {
          if (neighbor !== parent) {
            stack.push([neighbor, node]);
          }
        }
      }
    }

    return false;
  }
}


/* ============================================================
   3. GRID / MATRIX DFS
   ============================================================ */

// Common 4-direction movement:
//
//        UP
//         |
// LEFT -- (r,c) -- RIGHT
//         |
//       DOWN

const dirs = [
  [0, 1],   // right
  [0, -1],  // left
  [1, 0],   // down
  [-1, 0]   // up
];


// ------------------------------------------------------------
// Grid DFS
// ------------------------------------------------------------

function dfsGrid(
  grid: number[][],
  startRow: number,
  startCol: number
): void {
  const rows = grid.length;
  const cols = grid[0].length;

  const visited = new Set<string>();

  function dfs(r: number, c: number): void {
    // Boundary check
    if (
      r < 0 ||
      r >= rows ||
      c < 0 ||
      c >= cols
    ) {
      return;
    }

    const key = \`\${r},\${c}\`;

    // Already visited
    if (visited.has(key)) return;

    // Example condition:
    // Only visit cells containing 1.
    if (grid[r][c] !== 1) return;

    visited.add(key);

    for (const [dr, dc] of dirs) {
      dfs(r + dr, c + dc);
    }
  }

  dfs(startRow, startCol);
}


/* ============================================================
   4. NUMBER OF ISLANDS
   ============================================================ */

function numIslands(grid: string[][]): number {
  if (grid.length === 0) return 0;

  const rows = grid.length;
  const cols = grid[0].length;

  let count = 0;

  function dfs(r: number, c: number): void {
    if (
      r < 0 ||
      r >= rows ||
      c < 0 ||
      c >= cols ||
      grid[r][c] !== "1"
    ) {
      return;
    }

    // Mark visited by changing "1" -> "0"
    grid[r][c] = "0";

    for (const [dr, dc] of dirs) {
      dfs(r + dr, c + dc);
    }
  }

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === "1") {
        count++;
        dfs(r, c);
      }
    }
  }

  return count;
}


/* ============================================================
   5. GRID BFS - SHORTEST PATH
   ============================================================ */

function shortestPathGrid(
  grid: number[][],
  start: [number, number],
  end: [number, number]
): number {
  const rows = grid.length;
  const cols = grid[0].length;

  const [sr, sc] = start;
  const [er, ec] = end;

  if (grid[sr][sc] === 0 || grid[er][ec] === 0) {
    return -1;
  }

  const queue: Array<[number, number, number]> = [
    [sr, sc, 0]
  ];

  const visited = new Set<string>();
  visited.add(\`\${sr},\${sc}\`);

  let head = 0;

  while (head < queue.length) {
    const [r, c, distance] = queue[head++];

    if (r === er && c === ec) {
      return distance;
    }

    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;

      if (
        nr < 0 ||
        nr >= rows ||
        nc < 0 ||
        nc >= cols
      ) {
        continue;
      }

      if (grid[nr][nc] === 0) continue;

      const key = \`\${nr},\${nc}\`;

      if (visited.has(key)) continue;

      visited.add(key);

      queue.push([
        nr,
        nc,
        distance + 1
      ]);
    }
  }

  return -1;
}


/* ============================================================
   6. MULTI-SOURCE BFS
   ============================================================ */

// Useful for problems like:
//
// - Rotting Oranges
// - Walls and Gates
// - Distance from nearest 0
// - Infection / spreading problems
// - Fire spreading
// - Multiple starting points

function multiSourceBFS(
  grid: number[][]
): number[][] {
  const rows = grid.length;
  const cols = grid[0].length;

  const distance = Array.from(
    { length: rows },
    () => Array(cols).fill(-1)
  );

  const queue: Array<[number, number]> = [];

  // Add ALL starting points first.
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r][c] === 0) {
        distance[r][c] = 0;
        queue.push([r, c]);
      }
    }
  }

  let head = 0;

  while (head < queue.length) {
    const [r, c] = queue[head++];

    for (const [dr, dc] of dirs) {
      const nr = r + dr;
      const nc = c + dc;

      if (
        nr < 0 ||
        nr >= rows ||
        nc < 0 ||
        nc >= cols
      ) {
        continue;
      }

      if (distance[nr][nc] !== -1) continue;

      distance[nr][nc] = distance[r][c] + 1;

      queue.push([nr, nc]);
    }
  }

  return distance;
}


/* ============================================================
   7. TOPOLOGICAL SORT - DIRECTED GRAPH
   ============================================================ */

// Kahn's Algorithm
//
// Useful for:
// - Course Schedule
// - Dependency problems
// - Build systems
// - Task scheduling

function topologicalSort(
  numNodes: number,
  edges: Array<[number, number]>
): number[] {
  const graph: number[][] = Array.from(
    { length: numNodes },
    () => []
  );

  const indegree = new Array(numNodes).fill(0);

  for (const [u, v] of edges) {
    graph[u].push(v);
    indegree[v]++;
  }

  const queue: number[] = [];

  for (let i = 0; i < numNodes; i++) {
    if (indegree[i] === 0) {
      queue.push(i);
    }
  }

  const result: number[] = [];

  let head = 0;

  while (head < queue.length) {
    const node = queue[head++];

    result.push(node);

    for (const neighbor of graph[node]) {
      indegree[neighbor]--;

      if (indegree[neighbor] === 0) {
        queue.push(neighbor);
      }
    }
  }

  // If not all nodes were processed,
  // the graph contains a cycle.
  if (result.length !== numNodes) {
    return [];
  }

  return result;
}


/* ============================================================
   8. BFS TREE / LEVEL ORDER TEMPLATE
   ============================================================ */

function levelOrder<T>(
  root: TreeNode<T> | null
): T[][] {
  if (!root) return [];

  const result: T[][] = [];
  const queue: TreeNode<T>[] = [root];

  let head = 0;

  while (head < queue.length) {
    const levelSize = queue.length - head;
    const level: T[] = [];

    for (let i = 0; i < levelSize; i++) {
      const node = queue[head++];

      level.push(node.val);

      if (node.left) {
        queue.push(node.left);
      }

      if (node.right) {
        queue.push(node.right);
      }
    }

    result.push(level);
  }

  return result;
}


/* ============================================================
   9. TREE DFS - COMMON PATTERN
   ============================================================ */

// Example:
// Find maximum value in a binary tree.

function maxTreeValue(
  root: TreeNode<number> | null
): number {
  if (!root) return -Infinity;

  const leftMax = maxTreeValue(root.left);
  const rightMax = maxTreeValue(root.right);

  return Math.max(
    root.val,
    leftMax,
    rightMax
  );
}


/* ============================================================
   10. TREE DFS - PATH SUM
   ============================================================ */

function hasPathSum(
  root: TreeNode<number> | null,
  targetSum: number
): boolean {
  if (!root) return false;

  // Leaf node
  if (!root.left && !root.right) {
    return root.val === targetSum;
  }

  const remaining = targetSum - root.val;

  return (
    hasPathSum(root.left, remaining) ||
    hasPathSum(root.right, remaining)
  );
}


/* ============================================================
   11. GENERIC DFS TEMPLATE
   ============================================================ */

function dfsTemplate<T>(
  start: T,
  getNeighbors: (node: T) => T[]
): T[] {
  const visited = new Set<T>();
  const result: T[] = [];

  function dfs(node: T): void {
    if (visited.has(node)) return;

    visited.add(node);
    result.push(node);

    for (const neighbor of getNeighbors(node)) {
      dfs(neighbor);
    }
  }

  dfs(start);

  return result;
}


/* ============================================================
   12. GENERIC BFS TEMPLATE
   ============================================================ */

function bfsTemplate<T>(
  start: T,
  getNeighbors: (node: T) => T[]
): T[] {
  const visited = new Set<T>([start]);
  const queue: T[] = [start];
  const result: T[] = [];

  let head = 0;

  while (head < queue.length) {
    const node = queue[head++];

    result.push(node);

    for (const neighbor of getNeighbors(node)) {
      if (visited.has(neighbor)) continue;

      visited.add(neighbor);
      queue.push(neighbor);
    }
  }

  return result;
}


/* ============================================================
   13. EXAMPLE USAGE
   ============================================================ */

// ------------------------------------------------------------
// BST
// ------------------------------------------------------------

const bst = new BST<number>();

[5, 3, 8, 1, 4, 7, 9].forEach(n => {
  bst.insert(n);
});

console.log(
  "Preorder:",
  bst.dfsPreorder()
);

console.log(
  "Inorder:",
  bst.dfsInorder()
);

console.log(
  "Postorder:",
  bst.dfsPostorder()
);

console.log(
  "DFS iterative:",
  bst.dfsIterative()
);

console.log(
  "BFS:",
  bst.bfs()
);

console.log(
  "Search 7:",
  bst.contains(7)
);

console.log(
  "Min:",
  bst.findMin()
);

console.log(
  "Max:",
  bst.findMax()
);

console.log(
  "Height:",
  bst.height()
);


// ------------------------------------------------------------
// Graph
// ------------------------------------------------------------

const graph = new Graph<string>(false);

graph.addEdge("A", "B");
graph.addEdge("A", "C");
graph.addEdge("B", "D");
graph.addEdge("C", "D");
graph.addEdge("D", "E");

console.log(
  "DFS recursive:",
  graph.dfsRecursive("A")
);

console.log(
  "DFS iterative:",
  graph.dfsIterative("A")
);

console.log(
  "BFS:",
  graph.bfs("A")
);

console.log(
  "Shortest path A -> E:",
  graph.bfsShortestPath("A", "E")
);

console.log(
  "Shortest distance A -> E:",
  graph.bfsShortestDistance("A", "E")
);


/* ============================================================
   14. QUICK DSA NOTES
   ============================================================

   DFS
   ---
   Use DFS when you need to:

   - Explore an entire branch
   - Search for a path
   - Backtracking
   - Count connected components
   - Detect cycles
   - Explore trees
   - Solve recursive problems


   BFS
   ---
   Use BFS when you need to:

   - Find shortest path in an unweighted graph
   - Traverse level by level
   - Solve tree level-order problems
   - Simulate spreading / infection
   - Multi-source BFS
   - Find minimum number of steps


   GRAPH
   -----

   Adjacency List:

       A -> [B, C]
       B -> [A, D]
       C -> [A, D]
       D -> [B, C, E]
       E -> [D]


   DFS:

       stack / recursion
       visited Set


   BFS:

       queue
       visited Set


   GRID
   ----

   Common directions:

       const dirs = [
         [0, 1],    // right
         [0, -1],   // left
         [1, 0],    // down
         [-1, 0]    // up
       ];


   8-DIRECTION GRID
   ----------------

   const dirs8 = [
     [-1, -1], [-1, 0], [-1, 1],
     [ 0, -1],          [ 0, 1],
     [ 1, -1], [ 1, 0], [ 1, 1]
   ];


   IMPORTANT:
   ----------

   For BFS in TypeScript, avoid repeated queue.shift()
   for large inputs because shift() is O(n).

   Prefer:

       let head = 0;

       while (head < queue.length) {
         const node = queue[head++];
       }


   COMPLEXITY
   ----------

   DFS:
       Time  = O(V + E)
       Space = O(V)

   BFS:
       Time  = O(V + E)
       Space = O(V)

   Grid DFS/BFS:
       Time  = O(rows * cols)
       Space = O(rows * cols)


   BST:
       Average search/insert = O(log n)
       Worst-case            = O(n)

   ============================================================ */
\`\`\`


## Solution: DP - Dynamic Programing.
- time: O(n)
- space: O(n)



\`\`\`typescript

/* ============================================================
   DYNAMIC PROGRAMMING — SENIOR DSA INTERVIEW PLAYBOOK
   TypeScript

   Goal:
   - Recognize DP
   - Derive the state
   - Derive the transition
   - Implement Top-Down
   - Implement Bottom-Up
   - Optimize Space
   - Explain trade-offs in an interview
   ============================================================ */


/* ============================================================
   0. UNIVERSAL DP THINKING PROCESS
   ============================================================

   When you see a problem, ask:

   1. Can I define the problem using a smaller subproblem?
   2. Are the same subproblems repeated?
   3. What is my STATE?
   4. What is my TRANSITION?
   5. What are my BASE CASES?
   6. What is the ORDER of computation?
   7. Can I reduce SPACE?

   General form:

       dp[state] = best / number of ways / possible(state)

   Interview explanation:

       State:
       Transition:
       Base case:
       Iteration order:
       Time:
       Space:
       Space optimization:
*/


/* ============================================================
   1. FIBONACCI / LINEAR DP
   ============================================================

   Problem:
   Given n, return the nth Fibonacci number.

   Example:
   F(5) = 5

   Recurrence:

       F(n) = F(n - 1) + F(n - 2)
*/


// ------------------------------------------------------------
// Way 1: Brute Force Recursion
// ------------------------------------------------------------

function fibBruteForce(n: number): number {
    if (n <= 1) {
        return n;
    }

    return fibBruteForce(n - 1) + fibBruteForce(n - 2);
}

/*
Time:  O(2^n)
Space: O(n) recursion stack

Problem:
The same subproblems are calculated repeatedly.
*/


// ------------------------------------------------------------
// Way 2: Top-Down DP / Memoization
// ------------------------------------------------------------

function fibMemo(n: number): number {
    const memo = new Map<number, number>();

    function dfs(n: number): number {
        if (n <= 1) {
            return n;
        }

        if (memo.has(n)) {
            return memo.get(n)!;
        }

        const result = dfs(n - 1) + dfs(n - 2);

        memo.set(n, result);

        return result;
    }

    return dfs(n);
}

/*
Time:  O(n)
Space: O(n)

Pattern:

    function dfs(state) {
        if (base case) return ...

        if (memo.has(state)) {
            return memo.get(state)!
        }

        const result = ...

        memo.set(state, result)

        return result
    }
*/


// ------------------------------------------------------------
// Way 3: Bottom-Up DP
// ------------------------------------------------------------

function fibBottomUp(n: number): number {
    if (n <= 1) {
        return n;
    }

    const dp = new Array<number>(n + 1);

    dp[0] = 0;
    dp[1] = 1;

    for (let i = 2; i <= n; i++) {
        dp[i] = dp[i - 1] + dp[i - 2];
    }

    return dp[n];
}

/*
Time:  O(n)
Space: O(n)
*/


// ------------------------------------------------------------
// Way 4: Space Optimized
// ------------------------------------------------------------

function fibOptimized(n: number): number {
    if (n <= 1) {
        return n;
    }

    let prev2 = 0;
    let prev1 = 1;

    for (let i = 2; i <= n; i++) {
        const current = prev1 + prev2;

        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}

/*
Time:  O(n)
Space: O(1)

Senior interview point:

    We only need dp[i - 1] and dp[i - 2].

    Therefore the entire DP array is unnecessary.
*/


/* ============================================================
   2. CLIMBING STAIRS
   ============================================================

   Problem:

   You can climb either 1 or 2 steps.

   How many distinct ways can you reach step n?

   State:

       dp[i] = number of ways to reach i

   Transition:

       dp[i] = dp[i - 1] + dp[i - 2]

   Base:

       dp[0] = 1
       dp[1] = 1
*/


function climbStairs(n: number): number {
    if (n <= 1) {
        return 1;
    }

    let one = 1;
    let two = 1;

    for (let i = 2; i <= n; i++) {
        const current = one + two;

        two = one;
        one = current;
    }

    return one;
}


/* ============================================================
   3. HOUSE ROBBER
   ============================================================

   Problem:

   Cannot rob two adjacent houses.

   Example:

       [2, 7, 9, 3, 1]

   Answer:

       12

   State:

       dp[i] = maximum money using houses [0..i]

   Choice:

       Skip house i
       Take house i

   Transition:

       dp[i] = max(
           dp[i - 1],
           dp[i - 2] + nums[i]
       )
*/


function robMemo(nums: number[]): number {
    const memo = new Map<number, number>();

    function dfs(i: number): number {
        if (i < 0) {
            return 0;
        }

        if (memo.has(i)) {
            return memo.get(i)!;
        }

        const skip = dfs(i - 1);
        const take = dfs(i - 2) + nums[i];

        const result = Math.max(skip, take);

        memo.set(i, result);

        return result;
    }

    return dfs(nums.length - 1);
}


function robBottomUp(nums: number[]): number {
    const n = nums.length;

    if (n === 0) {
        return 0;
    }

    if (n === 1) {
        return nums[0];
    }

    const dp = new Array<number>(n);

    dp[0] = nums[0];
    dp[1] = Math.max(nums[0], nums[1]);

    for (let i = 2; i < n; i++) {
        dp[i] = Math.max(
            dp[i - 1],
            dp[i - 2] + nums[i]
        );
    }

    return dp[n - 1];
}


function robOptimized(nums: number[]): number {
    let prev2 = 0;
    let prev1 = 0;

    for (const money of nums) {
        const current = Math.max(
            prev1,
            prev2 + money
        );

        prev2 = prev1;
        prev1 = current;
    }

    return prev1;
}


/* ============================================================
   4. 0/1 KNAPSACK
   ============================================================

   Each item can be selected AT MOST ONCE.

   State:

       dp[i][capacity]

   Meaning:

       Maximum value using first i items
       with capacity <= capacity.

   Choice:

       Don't take item i

       Take item i

   Transition:

       dp[i][c] =
           max(
               dp[i - 1][c],
               dp[i - 1][c - weight] + value
           )

   Important:

       0/1 Knapsack
       -> iterate capacity BACKWARD

       Unbounded Knapsack
       -> iterate capacity FORWARD
*/


function knapsack01(
    weights: number[],
    values: number[],
    capacity: number
): number {
    const dp = new Array<number>(capacity + 1).fill(0);

    for (let i = 0; i < weights.length; i++) {
        const weight = weights[i];
        const value = values[i];

        for (let c = capacity; c >= weight; c--) {
            dp[c] = Math.max(
                dp[c],
                dp[c - weight] + value
            );
        }
    }

    return dp[capacity];
}


/* ============================================================
   5. COIN CHANGE
   ============================================================

   Problem:

   coins = [1, 2, 5]
   amount = 11

   Answer:

       3

   because:

       5 + 5 + 1

   State:

       dp[amount]

   Meaning:

       Minimum number of coins required.

   Transition:

       dp[a] = min(
           dp[a],
           dp[a - coin] + 1
       )
*/


function coinChange(
    coins: number[],
    amount: number
): number {
    const INF = amount + 1;

    const dp = new Array<number>(amount + 1)
        .fill(INF);

    dp[0] = 0;

    for (let a = 1; a <= amount; a++) {
        for (const coin of coins) {
            if (a >= coin) {
                dp[a] = Math.min(
                    dp[a],
                    dp[a - coin] + 1
                );
            }
        }
    }

    return dp[amount] === INF
        ? -1
        : dp[amount];
}


/* ============================================================
   6. COIN CHANGE II
   ============================================================

   Difference:

       Coin Change:
           minimum number of coins

       Coin Change II:
           number of combinations

   Critical detail:

       Loop coins FIRST.

   This avoids counting:

       [1,2]
       [2,1]

   as different combinations.
*/


function coinChangeCombinations(
    coins: number[],
    amount: number
): number {
    const dp = new Array<number>(amount + 1)
        .fill(0);

    dp[0] = 1;

    for (const coin of coins) {
        for (let a = coin; a <= amount; a++) {
            dp[a] += dp[a - coin];
        }
    }

    return dp[amount];
}


/* ============================================================
   7. UNIQUE PATHS / GRID DP
   ============================================================

   Grid:

       Start -> End

   Can move:

       Right
       Down

   State:

       dp[row][col]

   Transition:

       dp[r][c] =
           dp[r - 1][c] +
           dp[r][c - 1]
*/


function uniquePaths(
    rows: number,
    cols: number
): number {
    const dp = new Array<number>(cols).fill(1);

    for (let r = 1; r < rows; r++) {
        for (let c = 1; c < cols; c++) {
            dp[c] += dp[c - 1];
        }
    }

    return dp[cols - 1];
}


/* ============================================================
   8. LONGEST INCREASING SUBSEQUENCE
   ============================================================

   Basic DP:

       dp[i] =
       length of LIS ending at i

   Transition:

       if nums[j] < nums[i]

           dp[i] = max(
               dp[i],
               dp[j] + 1
           )

   O(n²) solution.

   Senior follow-up:

       Can you do O(n log n)?

   Answer:

       Maintain tails[] and binary search.
*/


function lengthOfLIS(nums: number[]): number {
    const n = nums.length;

    if (n === 0) {
        return 0;
    }

    const dp = new Array<number>(n).fill(1);

    let answer = 1;

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < i; j++) {
            if (nums[j] < nums[i]) {
                dp[i] = Math.max(
                    dp[i],
                    dp[j] + 1
                );
            }
        }

        answer = Math.max(answer, dp[i]);
    }

    return answer;
}


/* ============================================================
   9. LIS — O(n log n)
   ============================================================ */

function lengthOfLISOptimized(nums: number[]): number {
    const tails: number[] = [];

    for (const num of nums) {
        let left = 0;
        let right = tails.length;

        while (left < right) {
            const mid = Math.floor(
                (left + right) / 2
            );

            if (tails[mid] < num) {
                left = mid + 1;
            } else {
                right = mid;
            }
        }

        tails[left] = num;
    }

    return tails.length;
}


/* ============================================================
   10. LONGEST COMMON SUBSEQUENCE
   ============================================================

   State:

       dp[i][j]

   Meaning:

       LCS of:

           text1[0..i)
           text2[0..j)

   Transition:

       if equal:

           dp[i][j] =
               dp[i - 1][j - 1] + 1

       else:

           max(
               dp[i - 1][j],
               dp[i][j - 1]
           )
*/


function longestCommonSubsequence(
    a: string,
    b: string
): number {
    const dp = Array.from(
        { length: a.length + 1 },
        () => new Array<number>(b.length + 1).fill(0)
    );

    for (let i = 1; i <= a.length; i++) {
        for (let j = 1; j <= b.length; j++) {
            if (a[i - 1] === b[j - 1]) {
                dp[i][j] =
                    dp[i - 1][j - 1] + 1;
            } else {
                dp[i][j] = Math.max(
                    dp[i - 1][j],
                    dp[i][j - 1]
                );
            }
        }
    }

    return dp[a.length][b.length];
}


/* ============================================================
   11. EDIT DISTANCE
   ============================================================

   Operations:

       Insert
       Delete
       Replace

   State:

       dp[i][j]

   Meaning:

       Minimum operations to transform
       first i characters into first j characters.

   If equal:

       dp[i][j] =
           dp[i - 1][j - 1]

   Otherwise:

       1 + min(
           insert,
           delete,
           replace
       )
*/


function editDistance(
    word1: string,
    word2: string
): number {
    const dp = Array.from(
        { length: word1.length + 1 },
        () => new Array<number>(
            word2.length + 1
        ).fill(0)
    );

    for (let i = 0; i <= word1.length; i++) {
        dp[i][0] = i;
    }

    for (let j = 0; j <= word2.length; j++) {
        dp[0][j] = j;
    }

    for (let i = 1; i <= word1.length; i++) {
        for (let j = 1; j <= word2.length; j++) {
            if (word1[i - 1] === word2[j - 1]) {
                dp[i][j] =
                    dp[i - 1][j - 1];
            } else {
                dp[i][j] = 1 + Math.min(
                    dp[i - 1][j],     // delete
                    dp[i][j - 1],     // insert
                    dp[i - 1][j - 1]  // replace
                );
            }
        }
    }

    return dp[word1.length][word2.length];
}


/* ============================================================
   12. PARTITION EQUAL SUBSET SUM
   ============================================================

   Transform:

       total sum must be even.

   Target:

       total / 2

   Now becomes:

       0/1 subset sum.

   State:

       dp[s] = whether sum s is achievable.

   IMPORTANT:

       Iterate backward.

       Why?

       Each number can only be used once.
*/


function canPartition(nums: number[]): boolean {
    const total = nums.reduce(
        (sum, num) => sum + num,
        0
    );

    if (total % 2 !== 0) {
        return false;
    }

    const target = total / 2;

    const dp = new Array<boolean>(
        target + 1
    ).fill(false);

    dp[0] = true;

    for (const num of nums) {
        for (let sum = target; sum >= num; sum--) {
            dp[sum] =
                dp[sum] ||
                dp[sum - num];
        }
    }

    return dp[target];
}


/* ============================================================
   13. INTERVAL DP
   ============================================================

   Typical problems:

       Matrix Chain Multiplication
       Burst Balloons
       Palindrome Partitioning
       Strange Printer

   General state:

       dp[left][right]

   Meaning:

       Best answer for interval [left, right]

   General pattern:

       for (length ...)
           for (left ...)
               right = ...

               for (split ...)
                   dp[left][right] =
                       best(...)
*/


function intervalDPSkeleton(
    n: number
): number {
    const dp = Array.from(
        { length: n },
        () => new Array<number>(n).fill(0)
    );

    for (let length = 2; length <= n; length++) {
        for (let left = 0;
             left + length - 1 < n;
             left++) {

            const right =
                left + length - 1;

            for (let split = left;
                 split < right;
                 split++) {

                // dp[left][right] =
                //     best(
                //         dp[left][split],
                //         dp[split + 1][right]
                //     );
            }
        }
    }

    return dp[0][n - 1];
}


/* ============================================================
   14. TREE DP
   ============================================================

   Typical idea:

       Solve children first,
       then combine their results.

   Example:

       House Robber III

   State:

       [robThis, skipThis]

   This is fundamentally:

       DFS + DP

   The DP state belongs to a TREE NODE.
*/


interface TreeNode {
    val: number;
    left: TreeNode | null;
    right: TreeNode | null;
}


function robTree(
    root: TreeNode | null
): number {
    function dfs(
        node: TreeNode | null
    ): [number, number] {

        if (node === null) {
            return [0, 0];
        }

        const [leftRob, leftSkip] =
            dfs(node.left);

        const [rightRob, rightSkip] =
            dfs(node.right);

        const rob =
            node.val +
            leftSkip +
            rightSkip;

        const skip =
            Math.max(leftRob, leftSkip) +
            Math.max(rightRob, rightSkip);

        return [rob, skip];
    }

    const [rob, skip] = dfs(root);

    return Math.max(rob, skip);
}


/* ============================================================
   15. DAG DP
   ============================================================

   Dynamic Programming does NOT require arrays.

   On a DAG:

       dp[node]

   can represent the best result reaching that node.

   Important connection:

       DAG
       +
       Topological Order
       =
       DP

   Example:

       Longest path in a DAG.
*/


function longestPathDAG(
    n: number,
    edges: Array<[number, number]>
): number {
    const graph: number[][] =
        Array.from(
            { length: n },
            () => []
        );

    const indegree =
        new Array<number>(n).fill(0);

    for (const [u, v] of edges) {
        graph[u].push(v);
        indegree[v]++;
    }

    const queue: number[] = [];

    for (let i = 0; i < n; i++) {
        if (indegree[i] === 0) {
            queue.push(i);
        }
    }

    const dp =
        new Array<number>(n).fill(0);

    let answer = 0;

    let head = 0;

    while (head < queue.length) {
        const node = queue[head++];

        answer = Math.max(
            answer,
            dp[node]
        );

        for (const next of graph[node]) {
            dp[next] = Math.max(
                dp[next],
                dp[node] + 1
            );

            indegree[next]--;

            if (indegree[next] === 0) {
                queue.push(next);
            }
        }
    }

    return answer;
}


/* ============================================================
   16. BITMASK DP
   ============================================================

   Used when:

       n is small

   and state depends on:

       which elements have been selected.

   State:

       dp[mask]

   Example:

       Traveling Salesman Problem

   State:

       dp[mask][i]

   Meaning:

       Minimum cost to visit
       all nodes in mask
       and finish at i.
*/


function bitmaskDPSkeleton(
    n: number
): number {
    const totalMasks = 1 << n;

    const dp = Array.from(
        { length: totalMasks },
        () => new Array<number>(n)
            .fill(Infinity)
    );

    // Starting from node 0
    dp[1][0] = 0;

    for (let mask = 0;
         mask < totalMasks;
         mask++) {

        for (let current = 0;
             current < n;
             current++) {

            if (dp[mask][current] === Infinity) {
                continue;
            }

            for (let next = 0;
                 next < n;
                 next++) {

                if (mask & (1 << next)) {
                    continue;
                }

                const nextMask =
                    mask | (1 << next);

                // dp[nextMask][next] =
                //     min(...);
            }
        }
    }

    return 0;
}


/* ============================================================
   17. DP WITH STATE MACHINE
   ============================================================

   Common in stock problems.

   Example states:

       hold
       sold
       cooldown

   General idea:

       dp[i][state]

   Transition between states.

   Senior interview insight:

       Many "complicated" DP problems
       are simply finite-state machines.
*/


function maxProfitCooldown(
    prices: number[]
): number {
    let hold = -Infinity;
    let sold = 0;
    let cooldown = 0;

    for (const price of prices) {
        const previousHold = hold;
        const previousSold = sold;
        const previousCooldown = cooldown;

        hold = Math.max(
            previousHold,
            previousCooldown - price
        );

        sold =
            previousHold + price;

        cooldown =
            Math.max(
                previousCooldown,
                previousSold
            );
    }

    return Math.max(
        sold,
        cooldown
    );
}


/* ============================================================
   18. DP PATTERN RECOGNITION
   ============================================================

   Question asks:

   "How many ways?"

       -> Counting DP

   "Minimum cost?"

       -> Min DP

   "Maximum profit/value?"

       -> Max DP

   "Is it possible?"

       -> Boolean DP

   "Longest / shortest?"

       -> Optimization DP


   Common signals:

       - choose / skip
       - take / don't take
       - minimum / maximum
       - number of ways
       - subsequence
       - substring
       - transform
       - partition
       - interval
       - grid
       - repeated subproblem
*/


/* ============================================================
   19. TOP-DOWN vs BOTTOM-UP
   ============================================================

   TOP-DOWN

       Problem
          |
          v
       DFS
          |
          v
       Memoization


   BOTTOM-UP

       Base cases
          |
          v
       Smaller states
          |
          v
       Larger states


   Top-Down advantages:

       + Natural to derive
       + Computes only reachable states
       + Good for complex state spaces

   Bottom-Up advantages:

       + No recursion stack
       + Often faster
       + Easier space optimization
       + Better cache locality
*/


/* ============================================================
   20. SENIOR INTERVIEW CHECKLIST
   ============================================================

   Before coding:

       [ ] What is the state?
       [ ] What does each state mean?
       [ ] What are the choices?
       [ ] What is the transition?
       [ ] What are the base cases?
       [ ] Are states independent?
       [ ] What is the dependency direction?
       [ ] Can I use rolling array?
       [ ] Can I reduce dimensions?
       [ ] Is there a greedy alternative?
       [ ] Can binary search optimize the DP?
       [ ] Is this actually a graph / DAG problem?


   After coding:

       [ ] Test smallest input
       [ ] Test empty input
       [ ] Test one element
       [ ] Test impossible case
       [ ] Test duplicate values
       [ ] Test maximum constraint
       [ ] Explain Time Complexity
       [ ] Explain Space Complexity
*/


/* ============================================================
   21. SENIOR-LEVEL DP OPTIMIZATION MAP
   ============================================================

   O(n²)
      |
      +-- Can we binary search?
      |       |
      |       +-- LIS -> O(n log n)
      |
      +-- Can we exploit monotonicity?
      |
      +-- Monotonic Queue
      |
      +-- Divide & Conquer DP
      |
      +-- Knuth Optimization
      |
      +-- Convex Hull Trick
      |
      +-- Bitset optimization
      |
      +-- State compression


   Interview expectation:

       Don't immediately jump to advanced optimization.

       First produce a correct DP.

       Then ask:

           "Can we optimize the transition?"
*/


/* ============================================================
   22. MASTER TEMPLATE
   ============================================================

   function solve(input): output {

       // 1. Define state

       // 2. Initialize base cases

       // 3. Iterate states in dependency order

       // 4. Apply transition

       // 5. Return final state
   }


   Interview explanation:

       "I define dp[...] as ..."

       "For every state, I have two choices..."

       "Therefore the transition is ..."

       "The base case is ..."

       "The states depend on ..., so I iterate ..."

       "This gives O(...) time and O(...) space."

       "We can reduce the space to O(...) because
        each state only depends on ..."


   THIS is the most important skill:

       Don't memorize the solution.

       Derive the solution from the state.
*/


/* ============================================================
   23. PRACTICE ORDER
   ============================================================

   LEVEL 1 — Linear DP

       Climbing Stairs
       Min Cost Climbing Stairs
       House Robber
       House Robber II
       Decode Ways


   LEVEL 2 — Knapsack

       0/1 Knapsack
       Partition Equal Subset Sum
       Target Sum
       Coin Change
       Coin Change II


   LEVEL 3 — Grid

       Unique Paths
       Minimum Path Sum
       Triangle
       Dungeon Game


   LEVEL 4 — Sequence DP

       LIS
       LCS
       Edit Distance
       Longest Palindromic Subsequence


   LEVEL 5 — Interval DP

       Matrix Chain Multiplication
       Burst Balloons
       Strange Printer


   LEVEL 6 — Advanced

       Stock State Machine
       Tree DP
       DAG DP
       Bitmask DP
       Digit DP


   LEVEL 7 — Optimization

       O(n²) -> O(n log n)
       Monotonic Queue
       Divide & Conquer DP
       Convex Hull Trick
       Knuth Optimization
*/


/* ============================================================
   END
   ============================================================ */

\`\`\``,x=`---
title: Two Sum
number: 1
source: LeetCode
category: Arrays & Hashing
difficulty: Easy
tags: Array, Hash Table
url: https://leetcode.com/problems/two-sum/
---

## Problem
Given an integer array \`nums\` and an integer \`target\`, return the indices of the two numbers in the array such that they add up to \`target\`.

You may assume that each input has exactly one solution, and you may not use the same element twice. You can return the answer in any order.

**Example 1:**
\`\`\`
Input: nums = [2, 7, 11, 15], target = 9
Output: [0, 1]
\`\`\`
Explanation: because \`nums[0] + nums[1] = 2 + 7 = 9\`.

**Example 2:**
\`\`\`
Input: nums = [3, 2, 4], target = 6
Output: [1, 2]
\`\`\`

**Example 3:**
\`\`\`
Input: nums = [3, 3], target = 6
Output: [0, 1]
\`\`\`

**Constraints:**
- \`2 <= nums.length <= 10^4\`
- \`-10^9 <= nums[i] <= 10^9\`
- \`-10^9 <= target <= 10^9\`
- Exactly one valid answer exists.

## Hints
- The simplest approach is to try every pair of elements (two nested loops) — O(n²).
- For each element \`nums[i]\`, the number you need to complete the pair is exactly \`target - nums[i]\`. The question becomes: "has this value appeared somewhere in the array, and at what index?"
- Using a Hash Map to store (value → index) for elements you've already visited lets you look up the missing complement in O(1), solving the problem in a single O(n) pass.

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function twoSum(nums: number[], target: number): number[] {
  // TODO
  return [];
}
\`\`\`

## Solution: Brute Force
- time: O(n²)
- space: O(1)

### Explanation
The most direct approach is to try every pair of indices \`(i, j)\` with \`i < j\`, checking whether \`nums[i] + nums[j]\` equals \`target\`. Since the problem guarantees exactly one solution, we can return as soon as we find a matching pair.

### Walkthrough
- Iterate \`i\` from \`0\` to \`n - 1\`.
- For each \`i\`, iterate \`j\` from \`i + 1\` to \`n - 1\`.
- If \`nums[i] + nums[j] === target\`, return \`[i, j]\`.

\`\`\`typescript
function twoSum(nums: number[], target: number): number[] {
  const n = nums.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }
  return [];
}
\`\`\`

## Solution: Two-Pass Hash Map
- time: O(n)
- space: O(n)

### Explanation
As a stepping stone toward the fully optimized one-pass version, we can first build a Hash Map of every value to its index, then do a second pass checking, for each element, whether its complement exists in the map (making sure it isn't the same index as itself). This is a bit less elegant than the one-pass version below, but it's a natural way to arrive at the idea.

### Walkthrough
- Build a Hash Map \`indexOf\` mapping every value in \`nums\` to its index (later duplicates overwrite earlier ones, which is fine since we guard against reusing the same index).
- For each index \`i\`, compute \`complement = target - nums[i]\`.
- If \`complement\` is in \`indexOf\` and \`indexOf[complement] !== i\`, return \`[i, indexOf[complement]]\`.

\`\`\`typescript
function twoSum(nums: number[], target: number): number[] {
  const indexOf = new Map<number, number>();
  for (let i = 0; i < nums.length; i++) {
    indexOf.set(nums[i], i);
  }

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    const j = indexOf.get(complement);
    if (j !== undefined && j !== i) {
      return [i, j];
    }
  }

  return [];
}
\`\`\`

## Solution: One-Pass Hash Map
- time: O(n)
- space: O(n)

### Explanation
Instead of searching for the missing element with a nested loop or building the map upfront, we can store the values we've already visited, along with their indices, in a Hash Map as we go. For each new element \`nums[i]\`, we compute the "complement" \`complement = target - nums[i]\` and check whether that value has already appeared in the Hash Map. If it has, we've immediately found the answer pair without needing a second pass at all.

### Walkthrough
- Initialize an empty Hash Map \`seen\` mapping value → index.
- Iterate through each element \`nums[i]\`:
  - Compute \`complement = target - nums[i]\`.
  - If \`complement\` is already in \`seen\`, return \`[seen[complement], i]\`.
  - Otherwise, store \`nums[i] → i\` in \`seen\` and continue.

\`\`\`typescript
function twoSum(nums: number[], target: number): number[] {
  const seen = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const complement = target - nums[i];
    if (seen.has(complement)) {
      return [seen.get(complement)!, i];
    }
    seen.set(nums[i], i);
  }

  return [];
}
\`\`\`

## Solution: Sort + Two Pointers (Index-Preserving)
- time: O(n log n)
- space: O(n)

### Explanation
If we didn't need to return original indices, sorting the array and using two pointers moving inward from both ends would solve "does a pair sum to target" in O(n log n). Since the original indices matter here, we pair each value with its original index before sorting, so we can still recover the answer positions afterward. This is slower than the Hash Map solutions but useful to know as a pattern that generalizes to problems like 3Sum.

### Walkthrough
- Build an array of \`[value, originalIndex]\` pairs from \`nums\`.
- Sort this array by value.
- Set \`left = 0\` and \`right = n - 1\`.
- While \`left < right\`:
  - Compute \`sum = sorted[left][0] + sorted[right][0]\`.
  - If \`sum === target\`, return the two original indices (order doesn't matter).
  - If \`sum < target\`, move \`left\` forward.
  - If \`sum > target\`, move \`right\` backward.

\`\`\`typescript
function twoSum(nums: number[], target: number): number[] {
  const indexed: [number, number][] = nums.map((value, index) => [value, index]);
  indexed.sort((a, b) => a[0] - b[0]);

  let left = 0;
  let right = indexed.length - 1;

  while (left < right) {
    const sum = indexed[left][0] + indexed[right][0];
    if (sum === target) {
      return [indexed[left][1], indexed[right][1]];
    } else if (sum < target) {
      left++;
    } else {
      right--;
    }
  }

  return [];
}
\`\`\`
`,ee=`---
title: Container With Most Water
number: 11
source: LeetCode
category: Two Pointers
difficulty: Medium
tags: Array, Two Pointers, Greedy
url: https://leetcode.com/problems/container-with-most-water/
---

## Problem
You are given an integer array \`height\` of length \`n\`. There are \`n\` vertical lines drawn such that the two endpoints of the \`i\`-th line are \`(i, 0)\` and \`(i, height[i])\`.

Find two lines that, together with the x-axis, form a container that holds the most water.

Return the maximum amount of water a container can store.

Notice that you may not slant the container.

**Example 1:**
\`\`\`
Input: height = [1,8,6,2,5,4,8,3,7]
Output: 49
\`\`\`
Explanation: the lines at index 1 (height 8) and index 8 (height 7) form a container with width \`8 - 1 = 7\` and height \`min(8, 7) = 7\`, giving area \`49\`, which is the maximum possible.

**Example 2:**
\`\`\`
Input: height = [1,1]
Output: 1
\`\`\`

**Constraints:**
- \`n == height.length\`
- \`2 <= n <= 10^5\`
- \`0 <= height[i] <= 10^4\`

## Hints
- The area between two lines at indices \`i\` and \`j\` is \`min(height[i], height[j]) * (j - i)\` — it's limited by the shorter of the two lines, not the taller one.
- Trying every pair of lines works but is O(n²), which is too slow for the input size.
- Start with two pointers at the widest possible container (both ends of the array). At each step, moving the pointer at the **shorter** line inward is the only move that could possibly increase the area — moving the taller line's pointer inward can never help, since the width shrinks while the limiting height can only stay the same or get worse.

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function maxArea(height: number[]): number {
  // TODO
  return 0;
}
\`\`\`

## Solution: Brute Force
- time: O(n²)
- space: O(1)

### Explanation
The most direct approach checks every possible pair of lines \`(i, j)\`, computing the area \`min(height[i], height[j]) * (j - i)\` for each pair, and keeping track of the maximum area seen.

### Walkthrough
- Initialize \`maxWater = 0\`.
- For each \`i\` from \`0\` to \`n - 1\`:
  - For each \`j\` from \`i + 1\` to \`n - 1\`:
    - Compute \`area = min(height[i], height[j]) * (j - i)\`.
    - Update \`maxWater = max(maxWater, area)\`.
- Return \`maxWater\`.

\`\`\`typescript
function maxArea(height: number[]): number {
  let maxWater = 0;
  const n = height.length;

  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const area = Math.min(height[i], height[j]) * (j - i);
      maxWater = Math.max(maxWater, area);
    }
  }

  return maxWater;
}
\`\`\`

## Solution: Two Pointers (Greedy)
- time: O(n)
- space: O(1)

### Explanation
Start with the widest possible container — pointers at the very first and very last line. At each step, the area is limited by the shorter of the two current lines. The key greedy insight is: if we move the pointer at the *taller* line inward, the width strictly decreases while the limiting height can only stay the same or decrease (since it's still bounded by the shorter line) — so that move can never produce a better area. Therefore, the only move worth making is to move the pointer at the *shorter* line inward, hoping to find a taller line that could increase the limiting height enough to offset the reduced width. Repeating this until the pointers meet is guaranteed to consider the optimal container, since every "wrong" move is provably never beneficial.

### Walkthrough
- Initialize \`left = 0\`, \`right = n - 1\`, and \`maxWater = 0\`.
- While \`left < right\`:
  - Compute \`area = min(height[left], height[right]) * (right - left)\`.
  - Update \`maxWater = max(maxWater, area)\`.
  - If \`height[left] < height[right]\`, move \`left\` forward (the left line is the limiting factor).
  - Otherwise, move \`right\` backward (the right line is the limiting factor, or they're equal).
- Return \`maxWater\`.

\`\`\`typescript
function maxArea(height: number[]): number {
  let left = 0;
  let right = height.length - 1;
  let maxWater = 0;

  while (left < right) {
    const area = Math.min(height[left], height[right]) * (right - left);
    maxWater = Math.max(maxWater, area);

    if (height[left] < height[right]) {
      left++;
    } else {
      right--;
    }
  }

  return maxWater;
}
\`\`\`
`,te=`---
title: Best Time to Buy and Sell Stock
number: 121
source: LeetCode
category: Sliding Window
difficulty: Easy
tags: Array, Dynamic Programming, Sliding Window
url: https://leetcode.com/problems/best-time-to-buy-and-sell-stock/
---

## Problem
You are given an array \`prices\` where \`prices[i]\` is the price of a given stock on the \`i\`-th day.

You want to maximize your profit by choosing a single day to buy one stock and choosing a different day in the future to sell that stock. Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return \`0\`.

**Example 1:**
\`\`\`
Input: prices = [7,1,5,3,6,4]
Output: 5
\`\`\`
Explanation: buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6 - 1 = 5. Note that buying on day 2 and selling on day 1 is not allowed because you must buy before you sell.

**Example 2:**
\`\`\`
Input: prices = [7,6,4,3,1]
Output: 0
\`\`\`
Explanation: prices are decreasing every day, so no transaction is done and the max profit is 0.

**Constraints:**
- \`1 <= prices.length <= 10^5\`
- \`0 <= prices[i] <= 10^4\`

## Hints
- The brute force approach tries every pair of buy/sell days, which is O(n²).
- To sell at a profit on day \`i\`, you'd want to have bought at the lowest price seen on any day before \`i\`. Try tracking the minimum price seen so far as you scan through the array.
- This is a "shrink-or-grow" Sliding Window in disguise: keep a \`left\` pointer at the lowest price seen so far, and a \`right\` pointer scanning forward computing potential profit, updating \`left\` whenever a new lower price is found.

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function maxProfit(prices: number[]): number {
  // TODO
  return 0;
}
\`\`\`

## Solution: Brute Force
- time: O(n²)
- space: O(1)

### Explanation
The most direct approach checks every possible pair of buy day \`i\` and sell day \`j\` (with \`j > i\`), computing the profit \`prices[j] - prices[i]\` for each pair and keeping track of the best one found.

### Walkthrough
- Initialize \`maxProfit = 0\`.
- For each \`i\` from \`0\` to \`n - 2\`:
  - For each \`j\` from \`i + 1\` to \`n - 1\`:
    - Compute \`profit = prices[j] - prices[i]\`.
    - Update \`maxProfit = max(maxProfit, profit)\`.
- Return \`maxProfit\`.

\`\`\`typescript
function maxProfit(prices: number[]): number {
  let maxProfit = 0;
  const n = prices.length;

  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      const profit = prices[j] - prices[i];
      maxProfit = Math.max(maxProfit, profit);
    }
  }

  return maxProfit;
}
\`\`\`

## Solution: Sliding Window (One Pass)
- time: O(n)
- space: O(1)

### Explanation
We can think of this as a Sliding Window with a \`left\` pointer marking the best day to buy so far and a \`right\` pointer scanning forward as the candidate sell day. At each \`right\` position, if \`prices[right] < prices[left]\`, the window's "buy point" should shift — since buying at this lower price is strictly better going forward, we move \`left\` to \`right\`. Otherwise, we compute the profit \`prices[right] - prices[left]\` and update the best profit seen. Because \`left\` only ever moves forward and \`right\` scans forward exactly once, this achieves O(n) time using just two tracked values.

### Walkthrough
- Initialize \`left = 0\`, \`right = 1\`, and \`maxProfit = 0\`.
- While \`right < n\`:
  - If \`prices[right] < prices[left]\`, move \`left\` to \`right\` (a new lower buy price has been found).
  - Otherwise, compute \`profit = prices[right] - prices[left]\` and update \`maxProfit = max(maxProfit, profit)\`.
  - Move \`right\` forward.
- Return \`maxProfit\`.

\`\`\`typescript
function maxProfit(prices: number[]): number {
  let left = 0;
  let right = 1;
  let maxProfit = 0;

  while (right < prices.length) {
    if (prices[right] < prices[left]) {
      left = right;
    } else {
      const profit = prices[right] - prices[left];
      maxProfit = Math.max(maxProfit, profit);
    }
    right++;
  }

  return maxProfit;
}
\`\`\`

## Solution: Dynamic Programming (Running Minimum)
- time: O(n)
- space: O(1)

### Explanation
This is functionally equivalent to the sliding window approach but framed explicitly as a Dynamic Programming state update: at each day, track \`minPriceSoFar\`, the lowest price seen up to and including the current day, and update the running best profit as \`max(bestProfit, currentPrice - minPriceSoFar)\`. This framing generalizes naturally to the harder "Buy and Sell Stock II/III/IV" variants that require explicit DP states.

### Walkthrough
- Initialize \`minPriceSoFar = prices[0]\` and \`bestProfit = 0\`.
- For each price starting from index \`1\`:
  - Update \`bestProfit = max(bestProfit, price - minPriceSoFar)\`.
  - Update \`minPriceSoFar = min(minPriceSoFar, price)\`.
- Return \`bestProfit\`.

\`\`\`typescript
function maxProfit(prices: number[]): number {
  let minPriceSoFar = prices[0];
  let bestProfit = 0;

  for (let i = 1; i < prices.length; i++) {
    bestProfit = Math.max(bestProfit, prices[i] - minPriceSoFar);
    minPriceSoFar = Math.min(minPriceSoFar, prices[i]);
  }

  return bestProfit;
}
\`\`\`
`,ne=`---
title: Valid Palindrome
number: 125
source: LeetCode
category: Two Pointers
difficulty: Easy
tags: Two Pointers, String
url: https://leetcode.com/problems/valid-palindrome/
---

## Problem
A phrase is a **palindrome** if, after converting all uppercase letters into lowercase letters and removing all non-alphanumeric characters, it reads the same forward and backward. Alphanumeric characters include letters and numbers.

Given a string \`s\`, return \`true\` if it is a palindrome, or \`false\` otherwise.

**Example 1:**
\`\`\`
Input: s = "A man, a plan, a canal: Panama"
Output: true
\`\`\`
Explanation: after cleaning, the string becomes "amanaplanacanalpanama", which is a palindrome.

**Example 2:**
\`\`\`
Input: s = "race a car"
Output: false
\`\`\`
Explanation: after cleaning, the string becomes "raceacar", which is not a palindrome.

**Example 3:**
\`\`\`
Input: s = " "
Output: true
\`\`\`
Explanation: after removing all non-alphanumeric characters, the string is empty, and an empty string is a palindrome.

**Constraints:**
- \`1 <= s.length <= 2 * 10^5\`
- \`s\` consists only of printable ASCII characters.

## Hints
- One approach is to build a cleaned string (lowercase, alphanumeric only) first, then check if it equals its own reverse.
- A more space-efficient approach avoids building a second string: use two pointers starting at both ends of the original string, skip over non-alphanumeric characters on either side, and compare the remaining characters (case-insensitively) as the pointers move toward each other.
- The two-pointer approach only needs O(1) extra space, since it never allocates a new cleaned string.

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function isPalindrome(s: string): boolean {
  // TODO
  return false;
}
\`\`\`

## Solution: Build-and-Compare (String Reversal)
- time: O(n)
- space: O(n)

### Explanation
The most direct approach follows the problem statement literally: build a cleaned version of the string containing only lowercase alphanumeric characters, then compare that cleaned string to its own reverse. If they match, the original string is a palindrome.

### Walkthrough
- Filter \`s\` to keep only alphanumeric characters, converting each to lowercase, producing \`cleaned\`.
- Reverse \`cleaned\` to get \`reversed\`.
- Return whether \`cleaned === reversed\`.

\`\`\`typescript
function isPalindrome(s: string): boolean {
  const cleaned = s
    .toLowerCase()
    .split("")
    .filter((ch) => /[a-z0-9]/.test(ch))
    .join("");

  const reversed = cleaned.split("").reverse().join("");
  return cleaned === reversed;
}
\`\`\`

## Solution: Two Pointers
- time: O(n)
- space: O(1)

### Explanation
Instead of building an entirely new string, we can compare characters directly within the original string using two pointers — one starting at the beginning (\`left\`) and one at the end (\`right\`). At each step, we skip over any non-alphanumeric characters on either side. Once both pointers land on alphanumeric characters, we compare them case-insensitively; if they differ, the string isn't a palindrome. We continue moving the pointers toward each other until they meet or cross.

### Walkthrough
- Initialize \`left = 0\` and \`right = s.length - 1\`.
- While \`left < right\`:
  - Advance \`left\` while \`s[left]\` is not alphanumeric.
  - Retreat \`right\` while \`s[right]\` is not alphanumeric.
  - If \`left >= right\`, stop (all remaining characters have been checked).
  - Compare \`s[left].toLowerCase()\` and \`s[right].toLowerCase()\`; if they differ, return \`false\`.
  - Move \`left\` forward and \`right\` backward.
- If the pointers cross without a mismatch, return \`true\`.

\`\`\`typescript
function isPalindrome(s: string): boolean {
  const isAlphanumeric = (ch: string): boolean => /[a-z0-9]/i.test(ch);

  let left = 0;
  let right = s.length - 1;

  while (left < right) {
    while (left < right && !isAlphanumeric(s[left])) {
      left++;
    }
    while (left < right && !isAlphanumeric(s[right])) {
      right--;
    }

    if (s[left].toLowerCase() !== s[right].toLowerCase()) {
      return false;
    }

    left++;
    right--;
  }

  return true;
}
\`\`\`
`,S=`---
title: Longest Consecutive Sequence
number: 128
source: LeetCode
category: Arrays & Hashing
difficulty: Medium
tags: Array, Hash Table, Union Find
url: https://leetcode.com/problems/longest-consecutive-sequence/
---

## Problem
Given an unsorted array of integers \`nums\`, return the length of the longest sequence of consecutive integers (numbers that follow each other with a difference of 1) that can be formed using elements from \`nums\`.

You must write an algorithm that runs in **O(n)** time.

**Example 1:**
\`\`\`
Input: nums = [100,4,200,1,3,2]
Output: 4
\`\`\`
Explanation: the longest consecutive sequence is \`[1, 2, 3, 4]\`, which has length 4.

**Example 2:**
\`\`\`
Input: nums = [0,3,7,2,5,8,4,6,0,1]
Output: 9
\`\`\`
Explanation: the longest consecutive sequence is \`[0, 1, 2, 3, 4, 5, 6, 7, 8]\`, which has length 9.

**Constraints:**
- \`0 <= nums.length <= 10^5\`
- \`-10^9 <= nums[i] <= 10^9\`

## Hints
- Sorting the array first would let you find consecutive runs easily, but sorting costs O(n log n), which doesn't meet the required O(n) time.
- Put all numbers into a Hash Set for O(1) lookups. For each number, check whether \`number - 1\` exists in the set — if it doesn't, this number is the **start** of a potential sequence.
- Only start counting a sequence's length from numbers that are confirmed sequence starts (i.e. \`number - 1\` is not in the set). This guarantees that each number is only ever the starting point of at most one sequence-counting walk, which is what keeps the overall algorithm at O(n) instead of degrading to O(n²).

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function longestConsecutive(nums: number[]): number {
  // TODO
  return 0;
}
\`\`\`

## Solution: Sorting
- time: O(n log n)
- space: O(n) (or O(1) extra if sorting in place and duplicates are handled without extra structures)

### Explanation
Even though it doesn't meet the strict O(n) requirement, sorting is the most natural first approach to understand. Once the array is sorted, consecutive integers become adjacent (aside from duplicates, which we skip). We can then scan once, tracking the length of the current consecutive run and resetting it whenever there's a gap greater than 1.

### Walkthrough
- If \`nums\` is empty, return 0.
- Sort \`nums\` in ascending order.
- Initialize \`longest = 1\` and \`current = 1\`.
- Iterate from index 1 to the end:
  - If \`nums[i] === nums[i - 1]\`, skip (duplicate, doesn't break or extend the run).
  - Else if \`nums[i] === nums[i - 1] + 1\`, increment \`current\` and update \`longest = max(longest, current)\`.
  - Otherwise, reset \`current = 1\` (the run is broken).
- Return \`longest\`.

\`\`\`typescript
function longestConsecutive(nums: number[]): number {
  if (nums.length === 0) return 0;

  const sorted = [...nums].sort((a, b) => a - b);
  let longest = 1;
  let current = 1;

  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === sorted[i - 1]) {
      continue;
    } else if (sorted[i] === sorted[i - 1] + 1) {
      current++;
      longest = Math.max(longest, current);
    } else {
      current = 1;
    }
  }

  return longest;
}
\`\`\`

## Solution: Hash Set with Sequence-Start Detection
- time: O(n)
- space: O(n)

### Explanation
First, we put every number into a Hash Set so we can check membership in O(1). Then, for each number in the set, we ask: "is this number the start of a sequence?" It's a start exactly when \`number - 1\` is **not** in the set — meaning there's nothing extending the sequence to the left. For each such start, we count forward (\`number + 1\`, \`number + 2\`, ...) as long as those values exist in the set, tracking how long the run is. Because we only ever start counting from true sequence starts, every number in the array gets visited by the inner counting loop at most once across the entire algorithm, keeping the total work at O(n).

### Walkthrough
- Put all numbers from \`nums\` into a Hash Set \`numSet\`.
- Initialize \`longest = 0\`.
- For each \`num\` in \`numSet\`:
  - If \`num - 1\` is in \`numSet\`, skip it — it's not a sequence start.
  - Otherwise, this is a sequence start. Set \`length = 1\` and \`current = num\`.
  - While \`current + 1\` is in \`numSet\`, increment \`current\` and increment \`length\`.
  - Update \`longest = max(longest, length)\`.
- Return \`longest\`.

\`\`\`typescript
function longestConsecutive(nums: number[]): number {
  const numSet = new Set(nums);
  let longest = 0;

  for (const num of numSet) {
    if (numSet.has(num - 1)) {
      continue;
    }

    let length = 1;
    let current = num;
    while (numSet.has(current + 1)) {
      current++;
      length++;
    }

    longest = Math.max(longest, length);
  }

  return longest;
}
\`\`\`

## Solution: Union-Find (Disjoint Set Union)
- time: O(n * α(n)), where α is the inverse Ackermann function — effectively O(n) in practice
- space: O(n)

### Explanation
We can model the problem as a graph-connectivity question: treat each number as its own node, and whenever two numbers \`x\` and \`x + 1\` both exist in the array, union their sets together. After processing every number this way, each connected component represents one consecutive run, and the size of the largest component is the answer. A Union-Find (Disjoint Set Union) structure with path compression and union by size/rank makes each union and find operation nearly O(1) amortized, so the overall algorithm is nearly linear.

### Walkthrough
- Deduplicate \`nums\` into a list of unique values, and map each value to an index for the Union-Find structure.
- Initialize \`parent[i] = i\` and \`size[i] = 1\` for every unique value's index.
- For each unique value \`x\`, if \`x + 1\` also exists in the map, union the set containing \`x\` with the set containing \`x + 1\`.
- After all unions, find the root of every element and track the maximum \`size[root]\` seen — this is the length of the longest consecutive sequence.
- If \`nums\` is empty, return 0 directly.

\`\`\`typescript
function longestConsecutive(nums: number[]): number {
  if (nums.length === 0) return 0;

  const uniqueValues = Array.from(new Set(nums));
  const indexOf = new Map<number, number>();
  uniqueValues.forEach((value, i) => indexOf.set(value, i));

  const parent = uniqueValues.map((_, i) => i);
  const size = new Array(uniqueValues.length).fill(1);

  function find(i: number): number {
    while (parent[i] !== i) {
      parent[i] = parent[parent[i]]; // path compression
      i = parent[i];
    }
    return i;
  }

  function union(i: number, j: number): void {
    const rootI = find(i);
    const rootJ = find(j);
    if (rootI === rootJ) return;

    if (size[rootI] < size[rootJ]) {
      parent[rootI] = rootJ;
      size[rootJ] += size[rootI];
    } else {
      parent[rootJ] = rootI;
      size[rootI] += size[rootJ];
    }
  }

  for (const value of uniqueValues) {
    const nextIndex = indexOf.get(value + 1);
    if (nextIndex !== undefined) {
      union(indexOf.get(value)!, nextIndex);
    }
  }

  let longest = 0;
  for (let i = 0; i < uniqueValues.length; i++) {
    longest = Math.max(longest, size[find(i)]);
  }

  return longest;
}
\`\`\`
`,re=`---
title: 3Sum
number: 15
source: LeetCode
category: Two Pointers
difficulty: Medium
tags: Array, Two Pointers, Sorting
url: https://leetcode.com/problems/3sum/
---

## Problem
Given an integer array \`nums\`, return all the triplets \`[nums[i], nums[j], nums[k]]\` such that \`i != j\`, \`i != k\`, and \`j != k\`, and \`nums[i] + nums[j] + nums[k] == 0\`.

Notice that the solution set must not contain duplicate triplets.

**Example 1:**
\`\`\`
Input: nums = [-1,0,1,2,-1,-4]
Output: [[-1,-1,2],[-1,0,1]]
\`\`\`
Explanation: \`nums[0] + nums[1] + nums[2] = (-1) + 0 + 1 = 0\`. \`nums[1] + nums[2] + nums[4] = 0 + 1 + (-1) = 0\`. \`nums[0] + nums[3] + nums[4] = (-1) + 2 + (-1) = 0\`. The distinct triplets are \`[-1,0,1]\` and \`[-1,-1,2]\`.

**Example 2:**
\`\`\`
Input: nums = [0,1,1]
Output: []
\`\`\`
Explanation: no triplet sums to 0.

**Example 3:**
\`\`\`
Input: nums = [0,0,0]
Output: [[0,0,0]]
\`\`\`

**Constraints:**
- \`3 <= nums.length <= 3000\`
- \`-10^5 <= nums[i] <= 10^5\`

## Hints
- The brute force approach tries all triplets directly, but that's O(n³) and also awkward to de-duplicate.
- Sorting the array first makes duplicate handling much easier (equal values become adjacent) and unlocks the Two Pointers technique: fix one number, then use two pointers to find pairs in the rest of the array that sum to the negative of that number, exactly like the Two Sum II problem.
- To avoid duplicate triplets in the output, skip over repeated values both for the fixed outer element and for the two inner pointers whenever you find or reject a triplet.

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function threeSum(nums: number[]): number[][] {
  // TODO
  return [];
}
\`\`\`

## Solution: Brute Force
- time: O(n³)
- space: O(1) extra (excluding the space used to store duplicate results before deduplication)

### Explanation
The most direct approach checks every possible triplet of indices \`(i, j, k)\` with \`i < j < k\`, testing whether they sum to zero. To avoid duplicate triplets in the output, we can sort the array first and skip over triplets that would repeat a previously found combination of values.

### Walkthrough
- Sort \`nums\` (this makes duplicate-skipping straightforward).
- For each \`i\` from \`0\` to \`n - 3\`, skip if \`nums[i] === nums[i - 1]\` (avoids duplicate first elements).
- For each \`j\` from \`i + 1\` to \`n - 2\`, skip if \`j > i + 1 && nums[j] === nums[j - 1]\`.
- For each \`k\` from \`j + 1\` to \`n - 1\`, skip if \`k > j + 1 && nums[k] === nums[k - 1]\`.
- If \`nums[i] + nums[j] + nums[k] === 0\`, add \`[nums[i], nums[j], nums[k]]\` to the result.

\`\`\`typescript
function threeSum(nums: number[]): number[][] {
  const sorted = [...nums].sort((a, b) => a - b);
  const n = sorted.length;
  const result: number[][] = [];

  for (let i = 0; i < n - 2; i++) {
    if (i > 0 && sorted[i] === sorted[i - 1]) continue;

    for (let j = i + 1; j < n - 1; j++) {
      if (j > i + 1 && sorted[j] === sorted[j - 1]) continue;

      for (let k = j + 1; k < n; k++) {
        if (k > j + 1 && sorted[k] === sorted[k - 1]) continue;

        if (sorted[i] + sorted[j] + sorted[k] === 0) {
          result.push([sorted[i], sorted[j], sorted[k]]);
        }
      }
    }
  }

  return result;
}
\`\`\`

## Solution: Sort + Two Pointers
- time: O(n²)
- space: O(1) extra (not counting the sort and output)

### Explanation
After sorting, we fix one element \`nums[i]\` as the smallest of the triplet, then use the Two Pointers technique (as in Two Sum II) to find two other numbers in the remainder of the array that sum to \`-nums[i]\`. Since the array is sorted, moving \`left\` rightward increases the sum and moving \`right\` leftward decreases it, letting us find all valid pairs for a fixed \`i\` in a single linear sweep. Doing this for every \`i\` gives O(n²) total. Careful skipping of duplicate values — for both the fixed element and the two pointers — avoids duplicate triplets in the output.

### Walkthrough
- Sort \`nums\`.
- For each index \`i\` from \`0\` to \`n - 3\`:
  - If \`nums[i] > 0\`, break early — since the array is sorted, no triplet starting here (or later) can sum to zero.
  - If \`i > 0 && nums[i] === nums[i - 1]\`, skip (avoids duplicate first elements).
  - Set \`left = i + 1\` and \`right = n - 1\`.
  - While \`left < right\`:
    - Compute \`sum = nums[i] + nums[left] + nums[right]\`.
    - If \`sum === 0\`, record the triplet, then advance \`left\` and retreat \`right\`, skipping over any duplicate values at the new positions.
    - If \`sum < 0\`, increment \`left\` (need a larger sum).
    - If \`sum > 0\`, decrement \`right\` (need a smaller sum).

\`\`\`typescript
function threeSum(nums: number[]): number[][] {
  const sorted = [...nums].sort((a, b) => a - b);
  const n = sorted.length;
  const result: number[][] = [];

  for (let i = 0; i < n - 2; i++) {
    if (sorted[i] > 0) break;
    if (i > 0 && sorted[i] === sorted[i - 1]) continue;

    let left = i + 1;
    let right = n - 1;

    while (left < right) {
      const sum = sorted[i] + sorted[left] + sorted[right];

      if (sum === 0) {
        result.push([sorted[i], sorted[left], sorted[right]]);
        left++;
        right--;
        while (left < right && sorted[left] === sorted[left - 1]) left++;
        while (left < right && sorted[right] === sorted[right + 1]) right--;
      } else if (sum < 0) {
        left++;
      } else {
        right--;
      }
    }
  }

  return result;
}
\`\`\`

## Solution: Hash Set (No Sorting Needed for the Core Logic)
- time: O(n²)
- space: O(n)

### Explanation
An alternative to two pointers: fix the first element \`nums[i]\`, then for the remaining sub-array, solve a "two sum equals \`-nums[i]\`" problem using a Hash Set, similar to the classic Two Sum approach. For each element \`nums[j]\` in the sub-array, check whether \`-nums[i] - nums[j]\` has already been seen; if so, we've found a valid triplet. A \`Set\` of stringified sorted triplets is used at the end to filter out duplicate results, since this approach doesn't naturally skip duplicates the way the two-pointer version does.

### Walkthrough
- Sort \`nums\` (still helpful for consistent duplicate-triplet formatting, though not strictly required for the two-sum-via-hash-set logic itself).
- Initialize an empty Set \`seenTriplets\` to track unique results (as serialized strings).
- For each index \`i\` from \`0\` to \`n - 3\`:
  - Initialize an empty Hash Set \`seen\` for this inner pass.
  - For each \`j\` from \`i + 1\` to \`n - 1\`:
    - Compute \`complement = -nums[i] - nums[j]\`.
    - If \`complement\` is in \`seen\`, form the triplet \`[nums[i], complement, nums[j]]\`, sort it, and add its serialized form to \`seenTriplets\` if not already present, pushing it to the result.
    - Add \`nums[j]\` to \`seen\`.
- Return the collected unique triplets.

\`\`\`typescript
function threeSum(nums: number[]): number[][] {
  const sorted = [...nums].sort((a, b) => a - b);
  const n = sorted.length;
  const result: number[][] = [];
  const seenTriplets = new Set<string>();

  for (let i = 0; i < n - 2; i++) {
    const seen = new Set<number>();

    for (let j = i + 1; j < n; j++) {
      const complement = -sorted[i] - sorted[j];

      if (seen.has(complement)) {
        const triplet = [sorted[i], complement, sorted[j]].sort((a, b) => a - b);
        const key = triplet.join(",");
        if (!seenTriplets.has(key)) {
          seenTriplets.add(key);
          result.push(triplet);
        }
      }

      seen.add(sorted[j]);
    }
  }

  return result;
}
\`\`\`
`,C=`---
title: Evaluate Reverse Polish Notation
number: 150
source: LeetCode
category: Stack
difficulty: Medium
tags: Array, Math, Stack
url: https://leetcode.com/problems/evaluate-reverse-polish-notation/
---

## Problem
You are given an array of strings \`tokens\` that represents an arithmetic expression in **Reverse Polish Notation** (postfix notation).

Evaluate the expression. Return an integer that represents the value of the expression.

**Note:**
- The valid operators are \`'+'\`, \`'-'\`, \`'*'\`, and \`'/'\`.
- Each operand may be an integer or another expression.
- The division between two integers always truncates toward zero.
- There will not be any division by zero.
- The input represents a valid arithmetic expression in a reverse polish notation.
- The answer and all intermediate calculations can be represented in a 32-bit integer.

**Example 1:**
\`\`\`
Input: tokens = ["2","1","+","3","*"]
Output: 9
\`\`\`
Explanation: \`((2 + 1) * 3) = 9\`.

**Example 2:**
\`\`\`
Input: tokens = ["4","13","5","/","+"]
Output: 6
\`\`\`
Explanation: \`(4 + (13 / 5)) = 6\`.

**Example 3:**
\`\`\`
Input: tokens = ["10","6","9","3","+","-11","*","/","*","17","+","5","+"]
Output: 22
\`\`\`

**Constraints:**
- \`1 <= tokens.length <= 10^4\`
- \`tokens[i]\` is either an operator: \`"+"\`, \`"-"\`, \`"*"\`, or \`"/"\`, or an integer in the range \`[-200, 200]\`.

## Hints
- In Reverse Polish Notation, an operator always applies to the two operands that came immediately before it — this "most recent operands first" structure is a natural fit for a Stack.
- Scan the tokens left to right: push numbers onto the stack, and whenever you see an operator, pop the top two numbers off, apply the operator, and push the result back onto the stack.
- Be careful with operand order for non-commutative operators (\`-\` and \`/\`): the second-popped number is the left-hand operand and the first-popped number is the right-hand operand, since the more recently pushed value came second in the original expression.

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function evalRPN(tokens: string[]): number {
  // TODO
  return 0;
}
\`\`\`

## Solution: Stack
- time: O(n)
- space: O(n)

### Explanation
We process the tokens from left to right using a Stack. Whenever we encounter a number, we push it onto the stack. Whenever we encounter an operator, we pop the two most recently pushed numbers off the stack — these are exactly the two operands the operator should apply to, per the rules of postfix notation — compute the result, and push it back onto the stack. By the end, the stack contains exactly one number: the final result of the whole expression.

### Walkthrough
- Initialize an empty stack.
- For each token in \`tokens\`:
  - If the token is a number, push it (as a number) onto the stack.
  - Otherwise (it's an operator):
    - Pop the top of the stack as \`b\` (the right-hand operand).
    - Pop the top of the stack as \`a\` (the left-hand operand).
    - Apply the operator to \`a\` and \`b\` (using \`Math.trunc\` for division, to truncate toward zero as required).
    - Push the result back onto the stack.
- Return the single remaining value on the stack.

\`\`\`typescript
function evalRPN(tokens: string[]): number {
  const stack: number[] = [];
  const operators = new Set(["+", "-", "*", "/"]);

  for (const token of tokens) {
    if (!operators.has(token)) {
      stack.push(Number(token));
      continue;
    }

    const b = stack.pop()!;
    const a = stack.pop()!;

    let result: number;
    switch (token) {
      case "+":
        result = a + b;
        break;
      case "-":
        result = a - b;
        break;
      case "*":
        result = a * b;
        break;
      case "/":
        result = Math.trunc(a / b);
        break;
      default:
        throw new Error(\`Unknown operator: \${token}\`);
    }

    stack.push(result);
  }

  return stack[stack.length - 1];
}
\`\`\`
`,ie="---\ntitle: Find Minimum in Rotated Sorted Array\nnumber: 153\nsource: LeetCode\ncategory: Binary Search\ndifficulty: Medium\ntags: Array, Binary Search\nurl: https://leetcode.com/problems/find-minimum-in-rotated-sorted-array/\n---\n\n## Problem\nSuppose an array of length `n` sorted in ascending order is rotated between `1` and `n` times. For example, the array `nums = [0,1,2,4,5,6,7]` might become `[4,5,6,7,0,1,2]` if it was rotated 4 times, or `[0,1,2,4,5,6,7]` if it was rotated 7 times.\n\nGiven the sorted rotated array `nums` of unique elements, return the minimum element of this array.\n\nYou must write an algorithm that runs in `O(log n)` time.\n\n**Example 1:**\n```\nInput: nums = [3,4,5,1,2]\nOutput: 1\n```\nExplanation: the original array was [1,2,3,4,5] rotated 3 times.\n\n**Example 2:**\n```\nInput: nums = [4,5,6,7,0,1,2]\nOutput: 0\n```\nExplanation: the original array was [0,1,2,4,5,6,7] and it was rotated 4 times.\n\n**Example 3:**\n```\nInput: nums = [11,13,15,17]\nOutput: 11\n```\nExplanation: the original array was [11,13,15,17] and it was rotated 4 times.\n\n**Constraints:**\n- `n == nums.length`\n- `1 <= n <= 5000`\n- `-5000 <= nums[i] <= 5000`\n- All the integers of `nums` are unique.\n- `nums` is sorted and rotated between `1` and `n` times.\n\n## Hints\n- Scanning the array to find the minimum works but is O(n), which doesn't meet the O(log n) requirement — we need to exploit the fact that the array is a rotation of a sorted array.\n- In a rotated sorted array, there's exactly one point where the order \"breaks\" (where an element is smaller than the one before it) — that break point is the minimum. Everything before the break is part of a sorted run starting at the original first element; everything from the break onward is part of a sorted run ending at the original last element.\n- Use Binary Search: compare `nums[mid]` to `nums[right]`. If `nums[mid] > nums[right]`, the minimum must be somewhere in the right half (the break point hasn't been reached yet), so move `left` past `mid`. If `nums[mid] < nums[right]`, the right half is fully sorted, so the minimum is at `mid` or somewhere in the left half, so move `right` to `mid`.\n\n## Template\n\n```typescript\n// just init the function name and paramaters. dont remove!.\n\nfunction findMin(nums: number[]): number {\n  // TODO\n  return 0;\n}\n```\n\n## Solution: Binary Search on the Rotation Point\n- time: O(log n)\n- space: O(1)\n\n### Explanation\nA rotated sorted array consists of two sorted runs: a segment from the original start up to the rotation point, and a segment from the rotation point to the original end, with the rotation point marking where the values \"wrap around\" and drop down to the smallest value. We can binary search for this rotation point by comparing the middle element to the rightmost element of the current search range. If `nums[mid] > nums[right]`, the array must \"wrap around\" somewhere between `mid` and `right`, meaning the minimum is in the right half, strictly after `mid` (so `mid` itself can be excluded, since we know it's not the minimum — something smaller lies ahead). If `nums[mid] <= nums[right]`, the segment from `mid` to `right` is entirely sorted with no wrap-around, meaning the minimum is either `mid` itself or somewhere in the left half, so we keep `mid` as a candidate and search `[left, mid]`.\n\n### Walkthrough\n- Initialize `left = 0` and `right = nums.length - 1`.\n- While `left < right`:\n  - Compute `mid = Math.floor((left + right) / 2)`.\n  - If `nums[mid] > nums[right]`, the minimum is strictly after `mid`, so set `left = mid + 1`.\n  - Otherwise, the minimum is at `mid` or before it, so set `right = mid`.\n- Once `left === right`, this index holds the minimum value. Return `nums[left]`.\n\n```typescript\nfunction findMin(nums: number[]): number {\n  let left = 0;\n  let right = nums.length - 1;\n\n  while (left < right) {\n    const mid = Math.floor((left + right) / 2);\n\n    if (nums[mid] > nums[right]) {\n      left = mid + 1;\n    } else {\n      right = mid;\n    }\n  }\n\n  return nums[left];\n}\n```\n\n## Solution: Binary Search Comparing to the Leftmost Element\n- time: O(log n)\n- space: O(1)\n\n### Explanation\nAn alternative framing of the same idea compares `nums[mid]` to `nums[0]` (the leftmost element of the whole array) instead of `nums[right]`. If `nums[mid] >= nums[0]`, then everything from the start up to `mid` is part of the same ascending run as the original array's beginning — meaning the rotation point (and thus the minimum) must be somewhere after `mid`. If `nums[mid] < nums[0]`, then the rotation point has already occurred somewhere at or before `mid`, so we search the left portion, keeping `mid` as a candidate. This version requires special care for arrays where no rotation occurred at all (already fully sorted), which the general logic below still handles correctly since it converges to index 0 in that case.\n\n### Walkthrough\n- If `nums[0] <= nums[nums.length - 1]`, the array isn't actually rotated (or was rotated a full `n` times, which is equivalent to no rotation) — return `nums[0]` immediately.\n- Initialize `left = 0` and `right = nums.length - 1`.\n- While `left < right`:\n  - Compute `mid = Math.floor((left + right) / 2)`.\n  - If `nums[mid] >= nums[0]`, the minimum is after `mid`, so set `left = mid + 1`.\n  - Otherwise, the minimum is at `mid` or before it, so set `right = mid`.\n- Return `nums[left]`.\n\n```typescript\nfunction findMin(nums: number[]): number {\n  const n = nums.length;\n\n  if (nums[0] <= nums[n - 1]) {\n    return nums[0];\n  }\n\n  let left = 0;\n  let right = n - 1;\n\n  while (left < right) {\n    const mid = Math.floor((left + right) / 2);\n\n    if (nums[mid] >= nums[0]) {\n      left = mid + 1;\n    } else {\n      right = mid;\n    }\n  }\n\n  return nums[left];\n}\n```\n",ae=`---
title: Min Stack
number: 155
source: LeetCode
category: Stack
difficulty: Medium
tags: Stack, Design
url: https://leetcode.com/problems/min-stack/
---

## Problem
Design a stack that supports push, pop, top, and retrieving the minimum element in constant time.

Implement the \`MinStack\` class:
- \`MinStack()\` initializes the stack object.
- \`void push(int val)\` pushes the element \`val\` onto the stack.
- \`void pop()\` removes the element on top of the stack.
- \`int top()\` gets the top element of the stack.
- \`int getMin()\` retrieves the minimum element in the stack.

You must implement a solution with \`O(1)\` time complexity for each function.

**Example 1:**
\`\`\`
Input:
["MinStack","push","push","push","getMin","pop","top","getMin"]
[[],[-2],[0],[-3],[],[],[],[]]

Output:
[null,null,null,null,-3,null,0,-2]
\`\`\`
Explanation:
\`\`\`
MinStack minStack = new MinStack();
minStack.push(-2);
minStack.push(0);
minStack.push(-3);
minStack.getMin(); // return -3
minStack.pop();
minStack.top();    // return 0
minStack.getMin(); // return -2
\`\`\`

**Constraints:**
- \`-2^31 <= val <= 2^31 - 1\`
- Methods \`pop\`, \`top\`, and \`getMin\` will always be called on a non-empty stack.
- At most \`3 * 10^4\` calls will be made to \`push\`, \`pop\`, \`top\`, and \`getMin\`.

## Hints
- Recomputing the minimum by scanning the whole stack on every \`getMin()\` call would be O(n) per call, which doesn't meet the O(1) requirement.
- Maintain a second, parallel stack that tracks the *minimum value so far* at each corresponding position in the main stack — this way, the top of the min-stack is always the current overall minimum.
- When pushing a new value, push \`min(newValue, currentMin)\` onto the min-stack; when popping, pop from both stacks together, keeping them in sync at all times.

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

class MinStack {
  constructor() {
    // TODO
  }

  push(val: number): void {
    // TODO
  }

  pop(): void {
    // TODO
  }

  top(): number {
    // TODO
    return 0;
  }

  getMin(): number {
    // TODO
    return 0;
  }
}
\`\`\`

## Solution: Two Stacks (Parallel Min-Tracking Stack)
- time: O(1) for every operation (push, pop, top, getMin)
- space: O(n)

### Explanation
We maintain two stacks in parallel: the regular \`stack\` holding all pushed values, and a \`minStack\` where \`minStack[i]\` always holds the minimum value among \`stack[0..i]\`. Whenever we push a new value \`val\`, we also push \`min(val, currentMin)\` onto \`minStack\` (where \`currentMin\` is the previous top of \`minStack\`, or \`val\` itself if \`minStack\` was empty). This way, the top of \`minStack\` is always the minimum of everything currently in \`stack\`. When we pop, we pop from both stacks together, which keeps them perfectly synchronized and ensures \`minStack\`'s top always reflects the correct minimum after the pop, all in O(1) per operation.

### Walkthrough
- Maintain two arrays acting as stacks: \`stack\` and \`minStack\`.
- \`push(val)\`: push \`val\` onto \`stack\`. Compute \`newMin = minStack.length === 0 ? val : min(val, minStack.top())\`, and push \`newMin\` onto \`minStack\`.
- \`pop()\`: pop from both \`stack\` and \`minStack\`.
- \`top()\`: return the last element of \`stack\`.
- \`getMin()\`: return the last element of \`minStack\`.

\`\`\`typescript
class MinStack {
  private stack: number[] = [];
  private minStack: number[] = [];

  push(val: number): void {
    this.stack.push(val);
    const currentMin =
      this.minStack.length === 0
        ? val
        : Math.min(val, this.minStack[this.minStack.length - 1]);
    this.minStack.push(currentMin);
  }

  pop(): void {
    this.stack.pop();
    this.minStack.pop();
  }

  top(): number {
    return this.stack[this.stack.length - 1];
  }

  getMin(): number {
    return this.minStack[this.minStack.length - 1];
  }
}
\`\`\`

## Solution: Single Stack Storing (value, minSoFar) Pairs
- time: O(1) for every operation
- space: O(n)

### Explanation
Instead of two separate arrays, we can use a single stack where each entry stores a pair: the pushed value and the minimum value at the time it was pushed. This achieves the same effect as the two-stack approach — every element "remembers" what the minimum was up through that point — but keeps everything in one data structure, which some find simpler to reason about and keep in sync.

### Walkthrough
- Maintain a single stack of \`[value, minSoFar]\` pairs.
- \`push(val)\`: compute \`newMin = stack.length === 0 ? val : min(val, stack.top()[1])\`, then push \`[val, newMin]\`.
- \`pop()\`: pop the top pair off the stack.
- \`top()\`: return \`stack.top()[0]\`.
- \`getMin()\`: return \`stack.top()[1]\`.

\`\`\`typescript
class MinStack {
  private stack: [number, number][] = [];

  push(val: number): void {
    const currentMin =
      this.stack.length === 0
        ? val
        : Math.min(val, this.stack[this.stack.length - 1][1]);
    this.stack.push([val, currentMin]);
  }

  pop(): void {
    this.stack.pop();
  }

  top(): number {
    return this.stack[this.stack.length - 1][0];
  }

  getMin(): number {
    return this.stack[this.stack.length - 1][1];
  }
}
\`\`\`
`,w=`---
title: Two Sum II - Input Array Is Sorted
number: 167
source: LeetCode
category: Two Pointers
difficulty: Medium
tags: Array, Two Pointers, Binary Search
url: https://leetcode.com/problems/two-sum-ii-input-array-is-sorted/
---

## Problem
Given a **1-indexed** array of integers \`numbers\` that is already sorted in non-decreasing order, find two numbers such that they add up to a specific \`target\` number. Return the indices of the two numbers, \`index1\` and \`index2\`, added by one as an integer array \`[index1, index2]\` of length 2, where \`1 <= index1 < index2 <= numbers.length\`.

You may assume that each input has exactly one solution, and you may not use the same element twice. Your solution must use only constant extra space.

**Example 1:**
\`\`\`
Input: numbers = [2,7,11,15], target = 9
Output: [1,2]
\`\`\`
Explanation: \`numbers[0] + numbers[1] = 2 + 7 = 9\`, so \`index1 = 1, index2 = 2\`.

**Example 2:**
\`\`\`
Input: numbers = [2,3,4], target = 6
Output: [1,3]
\`\`\`

**Example 3:**
\`\`\`
Input: numbers = [-1,0], target = -1
Output: [1,2]
\`\`\`

**Constraints:**
- \`2 <= numbers.length <= 3 * 10^4\`
- \`-1000 <= numbers[i] <= 1000\`
- \`numbers\` is sorted in non-decreasing order.
- \`-1000 <= target <= 1000\`
- Exactly one valid answer exists.

## Hints
- Since the array is sorted, a Hash Map still works but ignores the useful sorted-order structure of the input.
- The array being sorted means: if the current pair's sum is too small, moving the left pointer rightward strictly increases the sum; if the sum is too large, moving the right pointer leftward strictly decreases it.
- This "shrinking window" behavior is exactly what the Two Pointers technique exploits, letting you scan the array once from both ends, achieving O(n) time and O(1) extra space (better than a Hash Map's O(n) space).

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function twoSum(numbers: number[], target: number): number[] {
  // TODO
  return [];
}
\`\`\`

## Solution: Hash Map
- time: O(n)
- space: O(n)

### Explanation
This is the same approach as the original Two Sum problem, ignoring the fact that the array is sorted: store each visited value with its index in a Hash Map, and for each new element check whether its complement (\`target - value\`) has already been seen. It works correctly here too, but doesn't take advantage of the sorted property, and uses more memory than necessary.

### Walkthrough
- Initialize an empty Hash Map \`seen\` mapping value → 1-indexed position.
- For each index \`i\` (0-indexed) in \`numbers\`:
  - Compute \`complement = target - numbers[i]\`.
  - If \`complement\` is in \`seen\`, return \`[seen[complement], i + 1]\` (sorted ascending since \`seen[complement]\` was recorded earlier).
  - Otherwise, store \`numbers[i] → i + 1\` in \`seen\`.

\`\`\`typescript
function twoSum(numbers: number[], target: number): number[] {
  const seen = new Map<number, number>();

  for (let i = 0; i < numbers.length; i++) {
    const complement = target - numbers[i];
    if (seen.has(complement)) {
      return [seen.get(complement)!, i + 1];
    }
    seen.set(numbers[i], i + 1);
  }

  return [];
}
\`\`\`

## Solution: Two Pointers
- time: O(n)
- space: O(1)

### Explanation
Because \`numbers\` is sorted, we can use two pointers — \`left\` starting at the first element and \`right\` starting at the last. At each step, we look at \`numbers[left] + numbers[right]\`: if it's exactly \`target\`, we're done. If it's too small, the only way to increase the sum (given the array is sorted) is to move \`left\` rightward to a larger value. If it's too large, we move \`right\` leftward to a smaller value. Each step eliminates at least one candidate pair, so the pointers meet after at most O(n) steps, using no extra space beyond the two pointer variables.

### Walkthrough
- Initialize \`left = 0\` and \`right = numbers.length - 1\`.
- While \`left < right\`:
  - Compute \`sum = numbers[left] + numbers[right]\`.
  - If \`sum === target\`, return \`[left + 1, right + 1]\` (converting to 1-indexed).
  - If \`sum < target\`, increment \`left\`.
  - If \`sum > target\`, decrement \`right\`.

\`\`\`typescript
function twoSum(numbers: number[], target: number): number[] {
  let left = 0;
  let right = numbers.length - 1;

  while (left < right) {
    const sum = numbers[left] + numbers[right];
    if (sum === target) {
      return [left + 1, right + 1];
    } else if (sum < target) {
      left++;
    } else {
      right--;
    }
  }

  return [];
}
\`\`\`

## Solution: Binary Search per Element
- time: O(n log n)
- space: O(1)

### Explanation
Another way to exploit the sorted order is to fix each element \`numbers[i]\` in turn and binary search for its required complement \`target - numbers[i]\` within the remaining part of the array. This is slower than the two-pointer approach (O(n log n) instead of O(n)) since it repeats a search for every element, but it's a useful pattern to know since it generalizes to problems where a two-pointer sweep isn't directly applicable.

### Walkthrough
- For each index \`i\` from \`0\` to \`n - 2\`:
  - Compute \`complement = target - numbers[i]\`.
  - Binary search for \`complement\` within \`numbers[i + 1 .. n - 1]\`.
  - If found at position \`j\`, return \`[i + 1, j + 1]\`.
- (The problem guarantees a solution exists, so this loop will always find a match before finishing.)

\`\`\`typescript
function twoSum(numbers: number[], target: number): number[] {
  const n = numbers.length;

  const binarySearch = (start: number, end: number, value: number): number => {
    let lo = start;
    let hi = end;
    while (lo <= hi) {
      const mid = Math.floor((lo + hi) / 2);
      if (numbers[mid] === value) return mid;
      if (numbers[mid] < value) lo = mid + 1;
      else hi = mid - 1;
    }
    return -1;
  };

  for (let i = 0; i < n - 1; i++) {
    const complement = target - numbers[i];
    const j = binarySearch(i + 1, n - 1, complement);
    if (j !== -1) {
      return [i + 1, j + 1];
    }
  }

  return [];
}
\`\`\`
`,oe=`---
title: Valid Parentheses
number: 20
source: LeetCode
category: Stack
difficulty: Easy
tags: String, Stack
url: https://leetcode.com/problems/valid-parentheses/
---

## Problem
Given a string \`s\` containing just the characters \`'('\`, \`')'\`, \`'{'\`, \`'}'\`, \`'['\` and \`']'\`, determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.
3. Every close bracket has a corresponding open bracket of the same type.

**Example 1:**
\`\`\`
Input: s = "()"
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: s = "()[]{}"
Output: true
\`\`\`

**Example 3:**
\`\`\`
Input: s = "(]"
Output: false
\`\`\`

**Constraints:**
- \`1 <= s.length <= 10^4\`
- \`s\` consists of parentheses only \`'()[]{}'\`.

## Hints
- Every time you see a closing bracket, it must match the *most recently opened* unmatched bracket — this "most recent first" behavior is exactly what a Stack provides.
- Push opening brackets onto a stack. When you see a closing bracket, check whether it matches the bracket at the top of the stack; if it does, pop the stack, otherwise the string is invalid.
- At the end, the string is only valid if the stack is completely empty — a nonempty stack means there are unmatched opening brackets left over.

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function isValid(s: string): boolean {
  // TODO
  return false;
}
\`\`\`

## Solution: Stack
- time: O(n)
- space: O(n)

### Explanation
We use a Stack to keep track of opening brackets that haven't been closed yet. For each character in the string: if it's an opening bracket, push it onto the stack. If it's a closing bracket, it must match whatever is currently on top of the stack (the most recently opened, still-unmatched bracket) — if it doesn't match, or the stack is empty, the string is invalid. At the end, the stack must be empty for the string to be considered fully valid; if any opening brackets remain unmatched, it's invalid.

### Walkthrough
- Create a Hash Map \`pairs\` mapping each closing bracket to its matching opening bracket, e.g. \`')' → '('\`.
- Initialize an empty stack.
- For each character \`ch\` in \`s\`:
  - If \`ch\` is an opening bracket (\`(\`, \`{\`, \`[\`), push it onto the stack.
  - Otherwise (\`ch\` is a closing bracket):
    - If the stack is empty, or the top of the stack doesn't equal \`pairs[ch]\`, return \`false\`.
    - Otherwise, pop the stack.
- After processing the whole string, return \`true\` if the stack is empty, \`false\` otherwise.

\`\`\`typescript
function isValid(s: string): boolean {
  const pairs: Record<string, string> = {
    ")": "(",
    "]": "[",
    "}": "{",
  };

  const stack: string[] = [];

  for (const ch of s) {
    if (ch === "(" || ch === "[" || ch === "{") {
      stack.push(ch);
    } else {
      if (stack.length === 0 || stack[stack.length - 1] !== pairs[ch]) {
        return false;
      }
      stack.pop();
    }
  }

  return stack.length === 0;
}
\`\`\`
`,T=`---
title: Contains Duplicate
number: 217
source: LeetCode
category: Arrays & Hashing
difficulty: Easy
tags: Array, Hash Table
url: https://leetcode.com/problems/contains-duplicate/
---

## Problem
Given an integer array \`nums\`, return \`true\` if any value appears **at least twice** in the array, and return \`false\` if every element is distinct.

**Example 1:**
\`\`\`
Input: nums = [1, 2, 3, 1]
Output: true
\`\`\`
Explanation: the value 1 appears at index 0 and index 3.

**Example 2:**
\`\`\`
Input: nums = [1, 2, 3, 4]
Output: false
\`\`\`
Explanation: all elements are distinct.

**Example 3:**
\`\`\`
Input: nums = [1, 1, 1, 3, 3, 4, 3, 2, 4, 2]
Output: true
\`\`\`

**Constraints:**
- \`1 <= nums.length <= 10^5\`
- \`-10^9 <= nums[i] <= 10^9\`

## Hints
- The slowest approach is comparing every pair of elements (brute force) — O(n²), not great for large arrays.
- If you sort the array first, duplicate values end up next to each other, so a single pass can detect them.
- Using a data structure with O(1) average lookup (a Hash Set) to track values you've already seen is the fastest approach, needing only one pass through the array.

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function hasDuplicate(nums: number[]): boolean {
  // TODO
  return false;
}
\`\`\`

## Solution: Brute Force
- time: O(n²)
- space: O(1)

### Explanation
The most direct approach is to compare every element against every other element that comes after it. If any pair matches, a duplicate exists.

### Walkthrough
- For each index \`i\`, loop through every index \`j > i\`.
- If \`nums[i] === nums[j]\`, return \`true\`.
- If no match is found after checking all pairs, return \`false\`.

\`\`\`typescript
function hasDuplicate(nums: number[]): boolean {
  const n = nums.length;
  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (nums[i] === nums[j]) {
        return true;
      }
    }
  }
  return false;
}
\`\`\`

## Solution: Sorting
- time: O(n log n)
- space: O(1) (excluding space used by the sort algorithm itself)

### Explanation
If we sort the array in ascending order, two equal elements (if any) must end up adjacent to each other. So after sorting, we only need one pass, comparing each element to the one right before it.

### Walkthrough
- Sort \`nums\` in ascending order.
- Iterate from index 1 to the end.
- If \`nums[i] === nums[i - 1]\`, a duplicate exists, so return \`true\`.
- If the loop finishes without finding a match, return \`false\`.

\`\`\`typescript
function hasDuplicate(nums: number[]): boolean {
  const sorted = [...nums].sort((a, b) => a - b);
  for (let i = 1; i < sorted.length; i++) {
    if (sorted[i] === sorted[i - 1]) {
      return true;
    }
  }
  return false;
}
\`\`\`

## Solution: Hash Set
- time: O(n)
- space: O(n)

### Explanation
We use a Hash Set to keep track of values seen so far while scanning the array. For each new element, we check whether it's already in the set: if so, we've found a duplicate and return \`true\` immediately; otherwise we add it and continue. Since Hash Set lookups and insertions are O(1) on average, the whole algorithm only needs a single O(n) pass.

### Walkthrough
- Initialize an empty set \`seen\`.
- For each number \`n\` in \`nums\`:
  - If \`n\` is already in \`seen\`, return \`true\`.
  - Otherwise, add \`n\` to \`seen\`.
- If the loop finishes with no duplicate found, return \`false\`.

\`\`\`typescript
function hasDuplicate(nums: number[]): boolean {
  const seen = new Set<number>();
  for (const n of nums) {
    if (seen.has(n)) {
      return true;
    }
    seen.add(n);
  }
  return false;
}
\`\`\`

## Solution: Length Comparison Shortcut (Set Size Trick)
- time: O(n)
- space: O(n)

### Explanation
A Hash Set can never contain duplicate values by definition. So if we convert the whole array into a Set, the resulting Set will only be smaller than the original array if at least one duplicate was removed during the conversion. This gives a very short one-line-style check, at the cost of always building the full set even when a duplicate is found early (so it doesn't short-circuit like the previous solution).

### Walkthrough
- Build a \`Set\` from all elements in \`nums\`.
- Compare \`set.size\` to \`nums.length\`.
- If they differ, a duplicate existed, so return \`true\`; otherwise return \`false\`.

\`\`\`typescript
function hasDuplicate(nums: number[]): boolean {
  const uniqueValues = new Set(nums);
  return uniqueValues.size !== nums.length;
}
\`\`\`
`,se="---\ntitle: Generate Parentheses\nnumber: 22\nsource: LeetCode\ncategory: Stack\ndifficulty: Medium\ntags: String, Dynamic Programming, Backtracking\nurl: https://leetcode.com/problems/generate-parentheses/\n---\n\n## Problem\nGiven `n` pairs of parentheses, write a function to generate all combinations of well-formed (valid) parentheses.\n\n**Example 1:**\n```\nInput: n = 3\nOutput: [\"((()))\",\"(()())\",\"(())()\",\"()(())\",\"()()()\"]\n```\n\n**Example 2:**\n```\nInput: n = 1\nOutput: [\"()\"]\n```\n\n**Constraints:**\n- `1 <= n <= 8`\n\n## Hints\n- A string of parentheses is valid exactly when, at every prefix, the number of `'('` seen is at least the number of `')'` seen, and the total counts are equal by the end.\n- This naturally suggests a **Backtracking** approach: build the string character by character, choosing to add `'('` (as long as you haven't used all `n` yet) or `')'` (as long as it wouldn't exceed the number of `'('` used so far), and backtrack once a full-length string of `2n` characters has been built.\n- Track two counters as you build: how many open parens have been used (`openCount`) and how many close parens have been used (`closeCount`). You can add `'('` when `openCount < n`, and you can add `')'` when `closeCount < openCount`.\n\n## Template\n\n```typescript\n// just init the function name and paramaters. dont remove!.\n\nfunction generateParenthesis(n: number): string[] {\n  // TODO\n  return [];\n}\n```\n\n## Solution: Backtracking\n- time: O(4^n / sqrt(n)) (the n-th Catalan number, which bounds the number of valid combinations, times O(n) to build each string)\n- space: O(4^n / sqrt(n)) for the output, plus O(n) for the recursion depth\n\n### Explanation\nWe build the string one character at a time using Backtracking (a form of Depth-First Search over choices). At each step, we track how many open parentheses (`openCount`) and close parentheses (`closeCount`) have been placed so far. We're allowed to place another `'('` as long as we haven't used all `n` yet (`openCount < n`), and we're allowed to place a `')'` only if doing so wouldn't create more closing than opening parens so far (`closeCount < openCount`) — this constraint is exactly what guarantees every prefix stays valid. When the current string reaches length `2n`, it's a complete, valid combination, so we record it and backtrack to explore other branches.\n\n### Walkthrough\n- Initialize an empty result array and a mutable path (e.g. an array of characters or a string).\n- Define a recursive function `backtrack(openCount, closeCount)`:\n  - If the current path length equals `2n`, add a copy of the path (joined into a string) to the result and return.\n  - If `openCount < n`, append `'('`, recurse with `backtrack(openCount + 1, closeCount)`, then remove the last character (backtrack).\n  - If `closeCount < openCount`, append `')'`, recurse with `backtrack(openCount, closeCount + 1)`, then remove the last character (backtrack).\n- Call `backtrack(0, 0)` to start, then return the result array.\n\n```typescript\nfunction generateParenthesis(n: number): string[] {\n  const result: string[] = [];\n  const path: string[] = [];\n\n  function backtrack(openCount: number, closeCount: number): void {\n    if (path.length === 2 * n) {\n      result.push(path.join(\"\"));\n      return;\n    }\n\n    if (openCount < n) {\n      path.push(\"(\");\n      backtrack(openCount + 1, closeCount);\n      path.pop();\n    }\n\n    if (closeCount < openCount) {\n      path.push(\")\");\n      backtrack(openCount, closeCount + 1);\n      path.pop();\n    }\n  }\n\n  backtrack(0, 0);\n  return result;\n}\n```\n\n## Solution: Dynamic Programming (Build from Smaller n)\n- time: O(4^n / sqrt(n)) (same asymptotic bound as backtracking, since we still generate all valid combinations)\n- space: O(4^n / sqrt(n))\n\n### Explanation\nWe can build up the answer for `n` pairs using the answers for all smaller numbers of pairs, similar to how Catalan numbers are defined recursively. Every valid combination of `n` pairs can be decomposed as `\"(\" + A + \")\" + B`, where `A` is some valid combination using `i` pairs (fully enclosed within the first matched pair) and `B` is a valid combination using the remaining `n - 1 - i` pairs, for some `i` from `0` to `n - 1`. By computing and storing the valid combinations for every count from `0` up to `n`, we can construct each new count's combinations from the previously computed smaller ones.\n\n### Walkthrough\n- Create an array `dp` of length `n + 1`, where `dp[i]` will hold all valid combinations using `i` pairs. Initialize `dp[0] = [\"\"]` (the empty combination for 0 pairs).\n- For each `count` from `1` to `n`:\n  - Initialize `dp[count] = []`.\n  - For each `i` from `0` to `count - 1` (representing how many pairs go inside the first matched pair):\n    - Let `left = dp[i]` (combinations inside the parens) and `right = dp[count - 1 - i]` (combinations after the closing paren).\n    - For every combination `a` in `left` and every combination `b` in `right`, form `\"(\" + a + \")\" + b` and add it to `dp[count]`.\n- Return `dp[n]`.\n\n```typescript\nfunction generateParenthesis(n: number): string[] {\n  const dp: string[][] = [[\"\"]];\n\n  for (let count = 1; count <= n; count++) {\n    const current: string[] = [];\n\n    for (let i = 0; i < count; i++) {\n      const left = dp[i];\n      const right = dp[count - 1 - i];\n\n      for (const a of left) {\n        for (const b of right) {\n          current.push(`(${a})${b}`);\n        }\n      }\n    }\n\n    dp.push(current);\n  }\n\n  return dp[n];\n}\n```\n",E='---\ntitle: Product of Array Except Self\nnumber: 238\nsource: LeetCode\ncategory: Arrays & Hashing\ndifficulty: Medium\ntags: Array, Prefix Sum\nurl: https://leetcode.com/problems/product-of-array-except-self/\n---\n\n## Problem\nGiven an integer array `nums`, return an array `answer` such that `answer[i]` is equal to the product of all elements of `nums` except `nums[i]`.\n\nThe algorithm must run in O(n) time, and you must solve it **without using the division operator**.\n\n**Example 1:**\n```\nInput: nums = [1,2,3,4]\nOutput: [24,12,8,6]\n```\n\n**Example 2:**\n```\nInput: nums = [-1,1,0,-3,3]\nOutput: [0,0,9,0,0]\n```\n\n**Constraints:**\n- `2 <= nums.length <= 10^5`\n- `-30 <= nums[i] <= 30`\n- The product of any prefix or suffix of `nums` is guaranteed to fit in a 32-bit integer.\n\n## Hints\n- If division were allowed, you could compute the total product and divide by `nums[i]` for each position — but division is off the table here, and it also breaks when `nums` contains a zero.\n- For each index `i`, the answer is the product of everything to its left multiplied by the product of everything to its right. Try computing "prefix products" and "suffix products" separately.\n- You can avoid using extra arrays for prefix and suffix products by building the prefix products directly into the output array, then doing a second pass from the right, multiplying in the suffix product as you go — this keeps the algorithm at O(1) extra space (besides the output array).\n\n## Template\n\n```typescript\n// just init the function name and paramaters. dont remove!.\n\nfunction productExceptSelf(nums: number[]): number[] {\n  // TODO\n  return [];\n}\n```\n\n## Solution: Brute Force\n- time: O(n²)\n- space: O(1) extra space (not counting the output array)\n\n### Explanation\nThe simplest approach directly follows the problem statement: for each index `i`, multiply together every element except `nums[i]`. This means, for every index, doing an inner loop over the rest of the array, which is quadratic overall.\n\n### Walkthrough\n- For each index `i` in `nums`:\n  - Initialize `product = 1`.\n  - Loop over every index `j`; if `j !== i`, multiply `product` by `nums[j]`.\n  - Store `product` in `result[i]`.\n- Return `result`.\n\n```typescript\nfunction productExceptSelf(nums: number[]): number[] {\n  const n = nums.length;\n  const result = new Array(n).fill(1);\n\n  for (let i = 0; i < n; i++) {\n    let product = 1;\n    for (let j = 0; j < n; j++) {\n      if (j !== i) {\n        product *= nums[j];\n      }\n    }\n    result[i] = product;\n  }\n\n  return result;\n}\n```\n\n## Solution: Prefix and Suffix Arrays\n- time: O(n)\n- space: O(n)\n\n### Explanation\nFor each index `i`, the answer is `(product of everything before i) * (product of everything after i)`. We can precompute a `prefix` array where `prefix[i]` holds the product of all elements before index `i`, and a `suffix` array where `suffix[i]` holds the product of all elements after index `i`. The final answer at each index is simply `prefix[i] * suffix[i]`.\n\n### Walkthrough\n- Build `prefix`, where `prefix[0] = 1` and `prefix[i] = prefix[i - 1] * nums[i - 1]` for `i > 0`.\n- Build `suffix`, where `suffix[n - 1] = 1` and `suffix[i] = suffix[i + 1] * nums[i + 1]` for `i < n - 1`.\n- Return an array where each element is `prefix[i] * suffix[i]`.\n\n```typescript\nfunction productExceptSelf(nums: number[]): number[] {\n  const n = nums.length;\n  const prefix = new Array(n).fill(1);\n  const suffix = new Array(n).fill(1);\n\n  for (let i = 1; i < n; i++) {\n    prefix[i] = prefix[i - 1] * nums[i - 1];\n  }\n  for (let i = n - 2; i >= 0; i--) {\n    suffix[i] = suffix[i + 1] * nums[i + 1];\n  }\n\n  const result = new Array(n);\n  for (let i = 0; i < n; i++) {\n    result[i] = prefix[i] * suffix[i];\n  }\n  return result;\n}\n```\n\n## Solution: Single Output Array, O(1) Extra Space\n- time: O(n)\n- space: O(1) extra space (not counting the output array)\n\n### Explanation\nWe can eliminate the separate `prefix` and `suffix` arrays entirely. First, fill the output array with prefix products (everything to the left of each index) directly. Then, in a second pass moving from right to left, keep a running suffix product variable and multiply it into each output cell as we go. This gives the same result while only using a single extra variable rather than two extra arrays, meeting the space-optimal version of the O(n) time requirement.\n\n### Walkthrough\n- Initialize `result` where `result[0] = 1`, then for `i` from `1` to `n - 1`, set `result[i] = result[i - 1] * nums[i - 1]` (this fills in prefix products).\n- Initialize a running variable `suffix = 1`.\n- Iterate `i` from `n - 1` down to `0`: multiply `result[i]` by `suffix`, then update `suffix *= nums[i]`.\n- Return `result`.\n\n```typescript\nfunction productExceptSelf(nums: number[]): number[] {\n  const n = nums.length;\n  const result = new Array(n).fill(1);\n\n  for (let i = 1; i < n; i++) {\n    result[i] = result[i - 1] * nums[i - 1];\n  }\n\n  let suffix = 1;\n  for (let i = n - 1; i >= 0; i--) {\n    result[i] *= suffix;\n    suffix *= nums[i];\n  }\n\n  return result;\n}\n```\n',D=`---
title: Sliding Window Maximum
number: 239
source: LeetCode
category: Sliding Window
difficulty: Hard
tags: Array, Queue, Sliding Window, Heap (Priority Queue), Monotonic Queue
url: https://leetcode.com/problems/sliding-window-maximum/
---

## Problem
You are given an array of integers \`nums\`, and there is a sliding window of size \`k\` which is moving from the very left of the array to the very right. You can only see the \`k\` numbers in the window at any given time. The window slides one position to the right at each step.

Return the max sliding window, i.e. an array containing the maximum value in the window at each position.

**Example 1:**
\`\`\`
Input: nums = [1,3,-1,-3,5,3,6,7], k = 3
Output: [3,3,5,5,6,7]
\`\`\`
Explanation:
\`\`\`
Window position                Max
---------------               -----
[1  3  -1] -3  5  3  6  7       3
 1 [3  -1  -3] 5  3  6  7       3
 1  3 [-1  -3  5] 3  6  7       5
 1  3  -1 [-3  5  3] 6  7       5
 1  3  -1  -3 [5  3  6] 7       6
 1  3  -1  -3  5 [3  6  7]      7
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1], k = 1
Output: [1]
\`\`\`

**Constraints:**
- \`1 <= nums.length <= 10^5\`
- \`-10^4 <= nums[i] <= 10^4\`
- \`1 <= k <= nums.length\`

## Hints
- The brute force approach recomputes the maximum of each window from scratch by scanning all k elements, giving O(n * k) total time.
- A Max-Heap (Priority Queue) can track the current maximum, but needs "lazy deletion" of elements that have slid out of the window, since heaps don't support efficient removal of an arbitrary element.
- The optimal approach uses a **Monotonic Queue** (Deque) storing candidate indices in decreasing order of their values: whenever a new element enters, remove all smaller elements from the back of the deque (they can never be the max again while this new, larger element is in the window), then remove indices from the front that have slid out of the window's range. The front of the deque is always the index of the current window's maximum.

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function maxSlidingWindow(nums: number[], k: number): number[] {
  // TODO
  return [];
}
\`\`\`

## Solution: Brute Force
- time: O(n * k)
- space: O(1) extra (not counting the output array)

### Explanation
The most direct approach recomputes the maximum of the current window from scratch at every position by scanning all \`k\` elements within it.

### Walkthrough
- For each window starting index \`i\` from \`0\` to \`n - k\`:
  - Scan \`nums[i .. i + k - 1]\` to find its maximum.
  - Append that maximum to the result.
- Return the result.

\`\`\`typescript
function maxSlidingWindow(nums: number[], k: number): number[] {
  const result: number[] = [];
  const n = nums.length;

  for (let i = 0; i + k <= n; i++) {
    let windowMax = nums[i];
    for (let j = i + 1; j < i + k; j++) {
      windowMax = Math.max(windowMax, nums[j]);
    }
    result.push(windowMax);
  }

  return result;
}
\`\`\`

## Solution: Max-Heap with Lazy Deletion
- time: O(n log n)
- space: O(n)

### Explanation
We can maintain a Max-Heap of \`[value, index]\` pairs. As the window slides, we push each new element's \`[value, index]\` onto the heap. To get the current window's maximum, we look at the top of the heap — but the top might correspond to an index that has already slid out of the window. Rather than removing it immediately (which heaps don't support efficiently for arbitrary elements), we simply pop off any stale entries (whose index is less than the window's left boundary) whenever we check the top, an approach called "lazy deletion." This works correctly but costs O(log n) per push/pop, and in the worst case elements can be pushed and later lazily popped, giving O(n log n) overall.

### Walkthrough
- Initialize an empty Max-Heap (storing \`[value, index]\` pairs, ordered by value descending) and a result array.
- For each index \`i\` from \`0\` to \`n - 1\`:
  - Push \`[nums[i], i]\` onto the heap.
  - While the top of the heap has an index less than \`i - k + 1\` (outside the current window), pop it off.
  - Once \`i >= k - 1\` (the window is full), the top of the heap (after cleaning stale entries) is the window's maximum — append its value to the result.
- Return the result.

\`\`\`typescript
class MaxHeap {
  private heap: [number, number][] = []; // [value, index]

  push(item: [number, number]): void {
    this.heap.push(item);
    let i = this.heap.length - 1;
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (this.heap[parent][0] >= this.heap[i][0]) break;
      [this.heap[parent], this.heap[i]] = [this.heap[i], this.heap[parent]];
      i = parent;
    }
  }

  pop(): void {
    const last = this.heap.pop()!;
    if (this.heap.length > 0) {
      this.heap[0] = last;
      let i = 0;
      const n = this.heap.length;
      while (true) {
        let largest = i;
        const left = 2 * i + 1;
        const right = 2 * i + 2;
        if (left < n && this.heap[left][0] > this.heap[largest][0]) largest = left;
        if (right < n && this.heap[right][0] > this.heap[largest][0]) largest = right;
        if (largest === i) break;
        [this.heap[largest], this.heap[i]] = [this.heap[i], this.heap[largest]];
        i = largest;
      }
    }
  }

  top(): [number, number] {
    return this.heap[0];
  }
}

function maxSlidingWindow(nums: number[], k: number): number[] {
  const heap = new MaxHeap();
  const result: number[] = [];

  for (let i = 0; i < nums.length; i++) {
    heap.push([nums[i], i]);

    while (heap.top()[1] < i - k + 1) {
      heap.pop();
    }

    if (i >= k - 1) {
      result.push(heap.top()[0]);
    }
  }

  return result;
}
\`\`\`

## Solution: Monotonic Queue (Deque)
- time: O(n)
- space: O(k)

### Explanation
The optimal approach maintains a deque of indices, kept in an order such that their corresponding values are strictly decreasing from front to back. When a new element \`nums[i]\` arrives, any indices at the back of the deque whose values are less than or equal to \`nums[i]\` can be discarded — they can never be the maximum of any future window that also contains \`nums[i]\`, since \`nums[i]\` is both larger and more recent. We then push \`i\` onto the back. Separately, we check whether the index at the front of the deque has fallen outside the window (\`front <= i - k\`) and remove it if so. Because the front of the deque is always the largest remaining value's index, it's always the current window's maximum once the window is full. Each index is pushed and popped from the deque at most once, giving O(n) total time.

### Walkthrough
- Initialize an empty deque \`dq\` (storing indices) and a result array.
- For each index \`i\` from \`0\` to \`n - 1\`:
  - While \`dq\` is non-empty and \`nums[dq.back] <= nums[i]\`, pop from the back of \`dq\`.
  - Push \`i\` onto the back of \`dq\`.
  - If \`dq.front <= i - k\` (the front index has slid out of the window), pop from the front of \`dq\`.
  - Once \`i >= k - 1\` (the window is full), append \`nums[dq.front]\` to the result.
- Return the result.

\`\`\`typescript
function maxSlidingWindow(nums: number[], k: number): number[] {
  const deque: number[] = []; // stores indices, values decreasing front-to-back
  const result: number[] = [];

  for (let i = 0; i < nums.length; i++) {
    while (deque.length > 0 && nums[deque[deque.length - 1]] <= nums[i]) {
      deque.pop();
    }
    deque.push(i);

    if (deque[0] <= i - k) {
      deque.shift();
    }

    if (i >= k - 1) {
      result.push(nums[deque[0]]);
    }
  }

  return result;
}
\`\`\`
`,ce=`---
title: Valid Anagram
number: 242
source: LeetCode
category: Arrays & Hashing
difficulty: Easy
tags: Hash Table, String, Sorting
url: https://leetcode.com/problems/valid-anagram/
---

## Problem
Given two strings \`s\` and \`t\`, return \`true\` if \`t\` is an **anagram** of \`s\`, and \`false\` otherwise.

A string is an anagram of another string if it can be formed by rearranging all of the letters of the original string, using each letter exactly as many times as it appears.

**Example 1:**
\`\`\`
Input: s = "anagram", t = "nagaram"
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: s = "rat", t = "car"
Output: false
\`\`\`

**Constraints:**
- \`1 <= s.length, t.length <= 5 * 10^4\`
- \`s\` and \`t\` consist of lowercase English letters only.

## Hints
- If the two strings have different lengths, they can never be anagrams of each other — check this first to short-circuit the invalid case.
- A straightforward approach is to sort both strings and compare whether the sorted results are identical.
- A more efficient approach is to count the frequency of each character in both strings using a fixed-size array (since there are only 26 letters) or a Hash Map, then compare the two frequency tables.

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function isAnagram(s: string, t: string): boolean {
  // TODO
  return false;
}
\`\`\`

## Solution: Sorting
- time: O(n log n)
- space: O(n)

### Explanation
If two strings are anagrams of each other, sorting the characters of each string alphabetically must produce two identical strings. This is the simplest way to reason about the problem, even though it isn't the fastest.

### Walkthrough
- If the lengths of \`s\` and \`t\` differ, return \`false\` immediately.
- Sort the characters of \`s\` and of \`t\`.
- Compare the two sorted strings; return \`true\` if they're equal, \`false\` otherwise.

\`\`\`typescript
function isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) return false;
  const sortedS = s.split("").sort().join("");
  const sortedT = t.split("").sort().join("");
  return sortedS === sortedT;
}
\`\`\`

## Solution: Character Frequency Count (Fixed Array)
- time: O(n)
- space: O(1) (fixed-size 26-element table, independent of input size)

### Explanation
Instead of sorting, we can count how many times each character appears in \`s\`, then subtract the count of each character in \`t\`. If the strings are anagrams, every final count must be zero. Since the alphabet only has 26 lowercase letters, we can use a fixed array of size 26 instead of a Hash Map, making counting and comparing faster.

### Walkthrough
- If the lengths differ, return \`false\` immediately.
- Initialize a \`count\` array of 26 zeros, one per letter.
- Iterate through \`s\`, incrementing the corresponding counter for each character.
- Iterate through \`t\`, decrementing the corresponding counter for each character.
- After both passes, check whether every entry in \`count\` is zero. If any entry is nonzero, return \`false\`; otherwise return \`true\`.

\`\`\`typescript
function isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) return false;

  const count = new Array(26).fill(0);
  const aCode = "a".charCodeAt(0);

  for (let i = 0; i < s.length; i++) {
    count[s.charCodeAt(i) - aCode]++;
    count[t.charCodeAt(i) - aCode]--;
  }

  return count.every((c) => c === 0);
}
\`\`\`

## Solution: Hash Map Frequency Count (General Alphabet)
- time: O(n)
- space: O(k), where k is the number of distinct characters

### Explanation
The fixed-array approach only works because the alphabet is limited to 26 lowercase letters. A more general version — one that would still work for Unicode characters, digits, or symbols — uses a Hash Map instead of a fixed array. The logic is otherwise identical: increment counts for \`s\`, decrement for \`t\`, and check that everything cancels out to zero.

### Walkthrough
- If the lengths differ, return \`false\` immediately.
- Create an empty Hash Map \`count\`.
- For each character in \`s\`, increment its count in the map (defaulting to 0 if unseen).
- For each character in \`t\`, decrement its count in the map.
- Check every value in the map; if any is nonzero, return \`false\`. Otherwise return \`true\`.

\`\`\`typescript
function isAnagram(s: string, t: string): boolean {
  if (s.length !== t.length) return false;

  const count = new Map<string, number>();

  for (const ch of s) {
    count.set(ch, (count.get(ch) ?? 0) + 1);
  }
  for (const ch of t) {
    count.set(ch, (count.get(ch) ?? 0) - 1);
  }

  for (const value of count.values()) {
    if (value !== 0) return false;
  }
  return true;
}
\`\`\`
`,le=`---
title: Encode and Decode Strings
number: 271
source: LeetCode
category: Arrays & Hashing
difficulty: Medium
tags: Array, String, Design
url: https://leetcode.com/problems/encode-and-decode-strings/
---

## Problem
Design an algorithm to **encode** a list of strings into a single string, and then **decode** that single string back into the original list of strings.

The encoded string can use any characters and any encoding scheme you'd like, as long as the following holds:
- \`decode(encode(strs)) == strs\` for any list of strings \`strs\`, including strings that may contain any characters (including empty strings, spaces, or even the delimiter characters you choose to use internally).

Implement two functions:
- \`encode(strs)\`: takes a list of strings and returns a single encoded string.
- \`decode(s)\`: takes the encoded string and returns the original list of strings.

**Example 1:**
\`\`\`
Input: strs = ["neet","code","love","you"]
Output after encode -> decode: ["neet","code","love","you"]
\`\`\`

**Example 2:**
\`\`\`
Input: strs = [""]
Output after encode -> decode: [""]
\`\`\`

**Constraints:**
- \`0 <= strs.length <= 200\`
- \`0 <= strs[i].length <= 200\`
- \`strs[i]\` may contain any possible characters, including special characters and delimiters like commas.

## Hints
- A naive approach — joining strings with a delimiter such as a comma — breaks as soon as one of the strings itself contains that delimiter character.
- A robust scheme is **length-prefixing**: before each string, write its length followed by a special separator character (one that can never be confused with digits), then the string itself. When decoding, read the length first, then read exactly that many characters as the next string, regardless of what those characters are.
- Because the length is read first, the decoder always knows exactly how many characters to consume next, so it never needs to guess where one string ends and the next begins — this works correctly no matter what characters appear inside the strings.

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function encode(strs: string[]): string {
  // TODO
  return "";
}

function decode(s: string): string[] {
  // TODO
  return [];
}
\`\`\`

## Solution: Length-Prefixed Encoding
- time: O(n), where n is the total number of characters across all strings, for both encode and decode
- space: O(n) for the encoded string and the resulting list

### Explanation
Instead of relying on a delimiter character that might collide with the string content, we prefix each string with its length and a separator (here, \`#\`) that's guaranteed not to be part of a valid length number. For example, the string \`"code"\` becomes \`"4#code"\`. When decoding, we read digits until we hit \`#\` to determine the length of the next string, then read exactly that many characters as the string itself — no matter what those characters are, even if they include digits, \`#\`, or anything else.

### Walkthrough
**Encode:**
- For each string \`s\` in \`strs\`, append \`"\${s.length}#\${s}"\` to the result.
- Concatenate all these pieces and return the combined string.

**Decode:**
- Initialize an empty result list and a pointer \`i = 0\`.
- While \`i\` is within bounds:
  - Read characters from \`i\` until hitting \`#\` to build up the length as a number \`length\`, then move past the \`#\`.
  - Extract the next \`length\` characters starting right after the \`#\` as the next string.
  - Append that string to the result and advance \`i\` past it.
- Return the result list.

\`\`\`typescript
function encode(strs: string[]): string {
  let result = "";
  for (const s of strs) {
    result += \`\${s.length}#\${s}\`;
  }
  return result;
}

function decode(s: string): string[] {
  const result: string[] = [];
  let i = 0;

  while (i < s.length) {
    let j = i;
    while (s[j] !== "#") {
      j++;
    }
    const length = parseInt(s.slice(i, j), 10);
    const start = j + 1;
    const end = start + length;
    result.push(s.slice(start, end));
    i = end;
  }

  return result;
}
\`\`\`

## Solution: Escape-Character Encoding
- time: O(n) for encode, O(n) for decode
- space: O(n)

### Explanation
An alternative to length-prefixing is a classic escaping scheme, similar to how many text formats handle special characters. We pick a delimiter (say \`,\`) to separate strings, but before writing each original string, we "escape" any literal delimiter or escape character that appears inside it (for example, replacing \`\\\` with \`\\\\\` and \`,\` with \`\\,\`). During decoding, we scan character by character: when we see the escape character \`\\\`, we know the next character is a literal part of the string rather than a delimiter, and when we see an unescaped delimiter, we know a string has ended. This avoids needing to compute lengths up front, at the cost of a slightly trickier decode loop.

### Walkthrough
**Encode:**
- For each string \`s\`, replace every \`\\\` with \`\\\\\` and every \`,\` with \`\\,\` to escape it.
- Join all escaped strings with an unescaped \`,\` delimiter.

**Decode:**
- Initialize an empty result list, a buffer for the current string, and a pointer \`i = 0\`.
- While \`i\` is within bounds:
  - If the current character is \`\\\`, append the *next* character literally to the buffer and advance \`i\` by 2 (skipping both the escape character and the escaped character).
  - Else if the current character is the unescaped delimiter \`,\`, push the buffer to the result, reset the buffer, and advance \`i\` by 1.
  - Otherwise, append the current character to the buffer and advance \`i\` by 1.
- After the loop, push the final buffer (for the last string) to the result.
- Return the result list.

\`\`\`typescript
function encode(strs: string[]): string {
  const escaped = strs.map((s) => s.replace(/\\\\/g, "\\\\\\\\").replace(/,/g, "\\\\,"));
  return escaped.join(",");
}

function decode(s: string): string[] {
  const result: string[] = [];
  let buffer = "";
  let i = 0;

  while (i < s.length) {
    if (s[i] === "\\\\") {
      buffer += s[i + 1];
      i += 2;
    } else if (s[i] === ",") {
      result.push(buffer);
      buffer = "";
      i += 1;
    } else {
      buffer += s[i];
      i += 1;
    }
  }

  result.push(buffer);
  return result;
}
\`\`\`
`,ue=`---
title: Longest Substring Without Repeating Characters
number: 3
source: LeetCode
category: Sliding Window
difficulty: Medium
tags: Hash Table, String, Sliding Window
url: https://leetcode.com/problems/longest-substring-without-repeating-characters/
---

## Problem
Given a string \`s\`, find the length of the longest substring without duplicate characters.

**Example 1:**
\`\`\`
Input: s = "abcabcbb"
Output: 3
\`\`\`
Explanation: the answer is "abc", with length 3.

**Example 2:**
\`\`\`
Input: s = "bbbbb"
Output: 1
\`\`\`
Explanation: the answer is "b", with length 1.

**Example 3:**
\`\`\`
Input: s = "pwwkew"
Output: 3
\`\`\`
Explanation: the answer is "wke", with length 3. Notice that "pwke" is a subsequence, not a substring.

**Constraints:**
- \`0 <= s.length <= 5 * 10^4\`
- \`s\` consists of English letters, digits, symbols, and spaces.

## Hints
- The brute force approach checks every substring for duplicate characters, which is O(n³) or O(n²) with a smarter duplicate check.
- Since we're looking for a contiguous run of unique characters, this is a natural fit for the Sliding Window technique: maintain a window \`[left, right]\` that always contains only unique characters.
- Keep a Hash Set (or Hash Map of character → last seen index) of characters currently in the window. When you encounter a character already in the window, shrink the window from the left until the duplicate is removed, then continue expanding from the right.

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function lengthOfLongestSubstring(s: string): number {
  // TODO
  return 0;
}
\`\`\`

## Solution: Brute Force
- time: O(n³)
- space: O(min(n, m)), where m is the character set size (used for the duplicate check within each substring)

### Explanation
The most direct approach checks every possible substring \`s[i..j]\` and tests whether it contains any duplicate characters, keeping track of the longest one found without duplicates.

### Walkthrough
- For each starting index \`i\` from \`0\` to \`n - 1\`:
  - For each ending index \`j\` from \`i\` to \`n - 1\`:
    - Check whether \`s[i..j]\` has all unique characters (using a Set for this check).
    - If it does, update \`longest = max(longest, j - i + 1)\`.
- Return \`longest\`.

\`\`\`typescript
function lengthOfLongestSubstring(s: string): number {
  let longest = 0;

  for (let i = 0; i < s.length; i++) {
    const seen = new Set<string>();
    for (let j = i; j < s.length; j++) {
      if (seen.has(s[j])) break;
      seen.add(s[j]);
      longest = Math.max(longest, j - i + 1);
    }
  }

  return longest;
}
\`\`\`

## Solution: Sliding Window with Hash Set
- time: O(n)
- space: O(min(n, m)), where m is the character set size

### Explanation
We maintain a window \`[left, right]\` that always contains only unique characters, tracked using a Hash Set. As \`right\` expands one character at a time, if the new character is already in the set, we shrink the window from the left — removing characters from the set and advancing \`left\` — until the duplicate is gone. At every point, the window represents a valid substring with no duplicates, so we track its length as a candidate for the answer. Each character enters and leaves the window at most once, giving O(n) total work despite the nested-looking loop.

### Walkthrough
- Initialize an empty Set \`window\`, \`left = 0\`, and \`longest = 0\`.
- For each \`right\` from \`0\` to \`n - 1\`:
  - While \`s[right]\` is already in \`window\`, remove \`s[left]\` from \`window\` and increment \`left\`.
  - Add \`s[right]\` to \`window\`.
  - Update \`longest = max(longest, right - left + 1)\`.
- Return \`longest\`.

\`\`\`typescript
function lengthOfLongestSubstring(s: string): number {
  const window = new Set<string>();
  let left = 0;
  let longest = 0;

  for (let right = 0; right < s.length; right++) {
    while (window.has(s[right])) {
      window.delete(s[left]);
      left++;
    }
    window.add(s[right]);
    longest = Math.max(longest, right - left + 1);
  }

  return longest;
}
\`\`\`

## Solution: Sliding Window with Hash Map (Jump Left Pointer)
- time: O(n)
- space: O(min(n, m)), where m is the character set size

### Explanation
Instead of shrinking the window one character at a time when a duplicate is found, we can store the **last seen index** of each character in a Hash Map. When we encounter a character already in the window, we can jump \`left\` directly to just past its previous occurrence, rather than incrementing it repeatedly. This avoids the inner \`while\` loop entirely, making each character processed in strict O(1) amortized time with a single pass and no repeated shrinking steps.

### Walkthrough
- Initialize an empty Hash Map \`lastSeen\` (character → most recent index), \`left = 0\`, and \`longest = 0\`.
- For each \`right\` from \`0\` to \`n - 1\`:
  - If \`s[right]\` is in \`lastSeen\` and \`lastSeen[s[right]] >= left\`, move \`left\` to \`lastSeen[s[right]] + 1\` (jump past the duplicate).
  - Update \`lastSeen[s[right]] = right\`.
  - Update \`longest = max(longest, right - left + 1)\`.
- Return \`longest\`.

\`\`\`typescript
function lengthOfLongestSubstring(s: string): number {
  const lastSeen = new Map<string, number>();
  let left = 0;
  let longest = 0;

  for (let right = 0; right < s.length; right++) {
    const ch = s[right];
    if (lastSeen.has(ch) && lastSeen.get(ch)! >= left) {
      left = lastSeen.get(ch)! + 1;
    }
    lastSeen.set(ch, right);
    longest = Math.max(longest, right - left + 1);
  }

  return longest;
}
\`\`\`
`,de=`---
title: Search in Rotated Sorted Array
number: 33
source: LeetCode
category: Binary Search
difficulty: Medium
tags: Array, Binary Search
url: https://leetcode.com/problems/search-in-rotated-sorted-array/
---

## Problem
There is an integer array \`nums\` sorted in ascending order (with distinct values). Prior to being passed to your function, \`nums\` is possibly rotated at an unknown pivot index \`k\`.

Given the array \`nums\` after the possible rotation and an integer \`target\`, return the index of \`target\` if it is in \`nums\`, or \`-1\` if it is not in \`nums\`.

You must write an algorithm with \`O(log n)\` runtime complexity.

**Example 1:**
\`\`\`
Input: nums = [4,5,6,7,0,1,2], target = 0
Output: 4
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [4,5,6,7,0,1,2], target = 3
Output: -1
\`\`\`

**Example 3:**
\`\`\`
Input: nums = [1], target = 0
Output: -1
\`\`\`

**Constraints:**
- \`1 <= nums.length <= 5000\`
- \`-10^4 <= nums[i] <= 10^4\`
- All values of \`nums\` are unique.
- \`nums\` is an ascending array that is possibly rotated.
- \`-10^4 <= target <= 10^4\`

## Hints
- A linear scan works but is O(n), which doesn't meet the O(log n) requirement — the sorted-and-rotated structure of the array should be exploited instead.
- At any point during a binary search on this array, at least one of the two halves (\`[left, mid]\` or \`[mid, right]\`) is guaranteed to be normally sorted (no rotation break within it), even though the whole array isn't. Figuring out which half is sorted tells you whether the target could be in that half.
- Compare \`nums[left]\` to \`nums[mid]\` to determine which half is sorted. Then, check whether \`target\` falls within the range of the sorted half — if it does, search that half; otherwise, search the other half.

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function search(nums: number[], target: number): number {
  // TODO
  return -1;
}
\`\`\`

## Solution: Modified Binary Search
- time: O(log n)
- space: O(1)

### Explanation
Even though the array as a whole isn't sorted, at every step of the binary search, at least one of the two halves around \`mid\` must be fully sorted (with no rotation break inside it) — because there's only one rotation break point in the entire array. We determine which half is sorted by comparing \`nums[left]\` to \`nums[mid]\`: if \`nums[left] <= nums[mid]\`, the left half \`[left, mid]\` is sorted; otherwise, the right half \`[mid, right]\` is sorted. Once we know which half is sorted, we can check whether \`target\` falls within that sorted half's value range using simple comparisons. If it does, we search there; if not, the target (if present at all) must be in the other half, so we search that side instead. This still halves the search space each iteration, preserving O(log n) time.

### Walkthrough
- Initialize \`left = 0\` and \`right = nums.length - 1\`.
- While \`left <= right\`:
  - Compute \`mid = Math.floor((left + right) / 2)\`.
  - If \`nums[mid] === target\`, return \`mid\`.
  - If \`nums[left] <= nums[mid]\` (left half \`[left, mid]\` is sorted):
    - If \`nums[left] <= target < nums[mid]\`, the target is in the left half: set \`right = mid - 1\`.
    - Otherwise, search the right half: set \`left = mid + 1\`.
  - Otherwise (right half \`[mid, right]\` is sorted):
    - If \`nums[mid] < target <= nums[right]\`, the target is in the right half: set \`left = mid + 1\`.
    - Otherwise, search the left half: set \`right = mid - 1\`.
- If the loop ends without finding the target, return \`-1\`.

\`\`\`typescript
function search(nums: number[], target: number): number {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (nums[mid] === target) {
      return mid;
    }

    if (nums[left] <= nums[mid]) {
      // left half is sorted
      if (nums[left] <= target && target < nums[mid]) {
        right = mid - 1;
      } else {
        left = mid + 1;
      }
    } else {
      // right half is sorted
      if (nums[mid] < target && target <= nums[right]) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
  }

  return -1;
}
\`\`\`

## Solution: Find Rotation Point, Then Binary Search
- time: O(log n)
- space: O(1)

### Explanation
An alternative two-phase approach: first, binary search to find the index of the minimum element (the rotation point), exactly as in the "Find Minimum in Rotated Sorted Array" problem. This index effectively splits the array into two sorted segments. Then, determine which of the two segments could contain \`target\` by comparing it to the value at the rotation point and the value at the end of the array, and run a standard binary search restricted to that segment.

### Walkthrough
**Find the rotation point (index of the minimum element):**
- Use the same binary search as in Find Minimum in Rotated Sorted Array to find \`pivot\`, the index of the smallest element.

**Decide which segment to search:**
- If \`target >= nums[pivot]\` and \`target <= nums[nums.length - 1]\`, the target (if present) is in the segment \`[pivot, nums.length - 1]\`.
- Otherwise, the target (if present) is in the segment \`[0, pivot - 1]\`.

**Standard binary search within the chosen segment:**
- Run a normal binary search restricted to the chosen \`[start, end]\` range, returning the index if found, or \`-1\` otherwise.

\`\`\`typescript
function search(nums: number[], target: number): number {
  const n = nums.length;

  const findPivot = (): number => {
    let left = 0;
    let right = n - 1;
    while (left < right) {
      const mid = Math.floor((left + right) / 2);
      if (nums[mid] > nums[right]) {
        left = mid + 1;
      } else {
        right = mid;
      }
    }
    return left;
  };

  const binarySearch = (start: number, end: number): number => {
    let left = start;
    let right = end;
    while (left <= right) {
      const mid = Math.floor((left + right) / 2);
      if (nums[mid] === target) return mid;
      if (nums[mid] < target) {
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }
    return -1;
  };

  const pivot = findPivot();

  if (target >= nums[pivot] && target <= nums[n - 1]) {
    return binarySearch(pivot, n - 1);
  } else {
    return binarySearch(0, pivot - 1);
  }
}
\`\`\`
`,fe=`---
title: Top K Frequent Elements
number: 347
source: LeetCode
category: Arrays & Hashing
difficulty: Medium
tags: Array, Hash Table, Divide and Conquer, Sorting, Heap (Priority Queue), Bucket Sort, Counting, Quickselect
url: https://leetcode.com/problems/top-k-frequent-elements/
---

## Problem
Given an integer array \`nums\` and an integer \`k\`, return the \`k\` **most frequent** elements in the array. You can return the answer in any order.

**Example 1:**
\`\`\`
Input: nums = [1,1,1,2,2,3], k = 2
Output: [1,2]
\`\`\`

**Example 2:**
\`\`\`
Input: nums = [1], k = 1
Output: [1]
\`\`\`

**Constraints:**
- \`1 <= nums.length <= 10^5\`
- \`-10^4 <= nums[i] <= 10^4\`
- \`k\` is a positive integer, and \`k <= number of distinct elements in nums\`.
- The answer is guaranteed to be unique.

## Hints
- The first step is always to count how often each element appears — a Hash Map is enough for that.
- Once you have the frequency table, a simple approach is to sort the elements by frequency in descending order and take the first k — but this costs O(n log n).
- A more optimal approach is **Bucket Sort** — create buckets indexed by frequency (from 0 to n), place each element into the bucket matching how many times it appears, then walk from the highest-frequency bucket downward to collect k elements. This runs in O(n).
- Another option is a Min-Heap of size k to keep the k most frequent elements seen so far.

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function topKFrequent(nums: number[], k: number): number[] {
  // TODO
  return [];
}
\`\`\`

## Solution: Sort by Frequency
- time: O(n log n)
- space: O(n)

### Explanation
The most intuitive approach: count each element's frequency using a Hash Map, then take the list of (value, frequency) pairs and sort it in descending order by frequency. The first k pairs after sorting are the answer.

### Walkthrough
- Count the frequency of each element in \`nums\` into a Hash Map \`freq\`.
- Take the (value, frequency) pairs from \`freq\`, sort them in descending order by frequency.
- Take the values of the first k pairs and return them as the result.

\`\`\`typescript
function topKFrequent(nums: number[], k: number): number[] {
  const freq = new Map<number, number>();
  for (const n of nums) {
    freq.set(n, (freq.get(n) ?? 0) + 1);
  }

  const sorted = Array.from(freq.entries()).sort((a, b) => b[1] - a[1]);
  return sorted.slice(0, k).map((entry) => entry[0]);
}
\`\`\`

## Solution: Min-Heap of Size K
- time: O(n log k)
- space: O(n + k)

### Explanation
Instead of sorting every distinct element, we can maintain a Min-Heap that holds at most \`k\` (value, frequency) pairs — always keeping the \`k\` most frequent elements seen so far. For each distinct element, if the heap has fewer than \`k\` items, we push it in; otherwise, we compare it to the smallest-frequency item currently in the heap (the root) and replace the root if the new element is more frequent. Since heap operations cost O(log k), and we do this for each of the (at most n) distinct elements, the total cost is O(n log k), which beats O(n log n) sorting whenever k is much smaller than n.

### Walkthrough
- Count frequencies into a Hash Map \`freq\`.
- Initialize an empty Min-Heap keyed by frequency.
- For each (value, count) in \`freq\`:
  - Push \`(count, value)\` onto the heap.
  - If the heap size exceeds \`k\`, pop the smallest element off.
- After processing all elements, the heap contains exactly the k most frequent values; extract them into the result array.

\`\`\`typescript
class MinHeap {
  private heap: [number, number][] = []; // [count, value]

  get size(): number {
    return this.heap.length;
  }

  push(item: [number, number]): void {
    this.heap.push(item);
    this.bubbleUp(this.heap.length - 1);
  }

  pop(): [number, number] {
    const top = this.heap[0];
    const last = this.heap.pop()!;
    if (this.heap.length > 0) {
      this.heap[0] = last;
      this.bubbleDown(0);
    }
    return top;
  }

  private bubbleUp(i: number): void {
    while (i > 0) {
      const parent = Math.floor((i - 1) / 2);
      if (this.heap[parent][0] <= this.heap[i][0]) break;
      [this.heap[parent], this.heap[i]] = [this.heap[i], this.heap[parent]];
      i = parent;
    }
  }

  private bubbleDown(i: number): void {
    const n = this.heap.length;
    while (true) {
      let smallest = i;
      const left = 2 * i + 1;
      const right = 2 * i + 2;
      if (left < n && this.heap[left][0] < this.heap[smallest][0]) smallest = left;
      if (right < n && this.heap[right][0] < this.heap[smallest][0]) smallest = right;
      if (smallest === i) break;
      [this.heap[smallest], this.heap[i]] = [this.heap[i], this.heap[smallest]];
      i = smallest;
    }
  }

  toArray(): [number, number][] {
    return this.heap;
  }
}

function topKFrequent(nums: number[], k: number): number[] {
  const freq = new Map<number, number>();
  for (const n of nums) {
    freq.set(n, (freq.get(n) ?? 0) + 1);
  }

  const minHeap = new MinHeap();
  for (const [value, count] of freq.entries()) {
    minHeap.push([count, value]);
    if (minHeap.size > k) {
      minHeap.pop();
    }
  }

  return minHeap.toArray().map(([, value]) => value);
}
\`\`\`

## Solution: Bucket Sort
- time: O(n)
- space: O(n)

### Explanation
Since an element's frequency can never exceed the array length \`n\`, we can create an array \`buckets\` with \`n + 1\` buckets, where \`buckets[i]\` holds the list of values that appear exactly \`i\` times. After counting frequencies and placing elements into buckets, we just walk \`buckets\` from the highest index (\`n\`) down to \`0\`, collecting elements until we have \`k\` of them. Because the number of buckets and the total number of elements across all buckets are both linear in \`n\`, the whole algorithm runs in O(n), faster than both sorting and the heap-based approach.

### Walkthrough
- Count each element's frequency into a Hash Map \`freq\`.
- Create an array \`buckets\` with \`n + 1\` entries, each an empty list.
- For each (value, count) in \`freq\`, push that value into \`buckets[count]\`.
- Walk \`buckets\` from index \`n\` down to \`0\`; for each non-empty bucket, add its values to the result until you have \`k\` elements.

\`\`\`typescript
function topKFrequent(nums: number[], k: number): number[] {
  const n = nums.length;
  const freq = new Map<number, number>();
  for (const num of nums) {
    freq.set(num, (freq.get(num) ?? 0) + 1);
  }

  const buckets: number[][] = Array.from({ length: n + 1 }, () => []);
  for (const [value, count] of freq.entries()) {
    buckets[count].push(value);
  }

  const result: number[] = [];
  for (let count = n; count >= 0 && result.length < k; count--) {
    for (const value of buckets[count]) {
      if (result.length < k) {
        result.push(value);
      }
    }
  }

  return result;
}
\`\`\`
`,pe=`---
title: Valid Sudoku
number: 36
source: LeetCode
category: Arrays & Hashing
difficulty: Medium
tags: Array, Hash Table, Matrix
url: https://leetcode.com/problems/valid-sudoku/
---

## Problem
Determine if a \`9 x 9\` Sudoku board is valid. Only the filled cells need to be validated **according to the following rules**:

1. Each row must contain the digits \`1-9\` without repetition.
2. Each column must contain the digits \`1-9\` without repetition.
3. Each of the nine \`3 x 3\` sub-boxes of the grid must contain the digits \`1-9\` without repetition.

**Note:**
- A Sudoku board (partially filled) could be valid according to these rules without necessarily being solvable.
- Only the filled cells (not \`'.'\`) need to be validated.

**Example 1:**
\`\`\`
Input: board = 
[["5","3",".",".","7",".",".",".","."]
,["6",".",".","1","9","5",".",".","."]
,[".","9","8",".",".",".",".","6","."]
,["8",".",".",".","6",".",".",".","3"]
,["4",".",".","8",".","3",".",".","1"]
,["7",".",".",".","2",".",".",".","6"]
,[".","6",".",".",".",".","2","8","."]
,[".",".",".","4","1","9",".",".","5"]
,[".",".",".",".","8",".",".","7","9"]]
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: board = 
[["8","3",".",".","7",".",".",".","."]
,["6",".",".","1","9","5",".",".","."]
,[".","9","8",".",".",".",".","6","."]
,["8",".",".",".","6",".",".",".","3"]
,["4",".",".","8",".","3",".",".","1"]
,["7",".",".",".","2",".",".",".","6"]
,[".","6",".",".",".",".","2","8","."]
,[".",".",".","4","1","9",".",".","5"]
,[".",".",".",".","8",".",".","7","9"]]
Output: false
\`\`\`
Explanation: same board as example 1, except there are two 8's in the top-left 3x3 sub-box, which makes it invalid.

**Constraints:**
- \`board.length == 9\`
- \`board[i].length == 9\`
- \`board[i][j]\` is a digit \`1-9\` or \`'.'\`.

## Hints
- The board is only ever \`9x9\`, so brute-force checking (re-scanning the relevant row, column, and sub-box for every filled cell) is small enough to be fast in practice, even though it's not the most elegant approach.
- A cleaner approach is to track, for every row, column, and 3x3 sub-box, which digits have already been seen — using a Hash Set (or a small fixed-size array) per row/column/box.
- Every cell \`(r, c)\` belongs to exactly one row \`r\`, one column \`c\`, and one sub-box, whose index can be computed as \`(r // 3) * 3 + (c // 3)\`. A single pass over the board can update all three tracking structures at once.

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function isValidSudoku(board: string[][]): boolean {
  // TODO
  return false;
}
\`\`\`

## Solution: Brute Force Re-Scan
- time: O(1) in practice since the board is fixed at 9x9, but conceptually O(n²) work per cell for an n x n board, giving O(n⁴) overall
- space: O(1)

### Explanation
For every filled cell, we can directly re-scan its entire row, its entire column, and its 3x3 sub-box to check for duplicates of that digit, exactly as a human solving Sudoku might double-check. It's the most literal translation of the rules into code, though it repeats a lot of work compared to a single tracked pass.

### Walkthrough
- For each filled cell \`(r, c)\` with digit \`d\`:
  - Scan the rest of row \`r\` for another occurrence of \`d\`.
  - Scan the rest of column \`c\` for another occurrence of \`d\`.
  - Scan the rest of the 3x3 box containing \`(r, c)\` for another occurrence of \`d\`.
  - If any scan finds a duplicate, return \`false\`.
- If every cell passes all three checks, return \`true\`.

\`\`\`typescript
function isValidSudoku(board: string[][]): boolean {
  const isDigitUniqueInRow = (r: number, c: number, digit: string): boolean => {
    for (let col = 0; col < 9; col++) {
      if (col !== c && board[r][col] === digit) return false;
    }
    return true;
  };

  const isDigitUniqueInCol = (r: number, c: number, digit: string): boolean => {
    for (let row = 0; row < 9; row++) {
      if (row !== r && board[row][c] === digit) return false;
    }
    return true;
  };

  const isDigitUniqueInBox = (r: number, c: number, digit: string): boolean => {
    const boxRow = Math.floor(r / 3) * 3;
    const boxCol = Math.floor(c / 3) * 3;
    for (let row = boxRow; row < boxRow + 3; row++) {
      for (let col = boxCol; col < boxCol + 3; col++) {
        if ((row !== r || col !== c) && board[row][col] === digit) return false;
      }
    }
    return true;
  };

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const digit = board[r][c];
      if (digit === ".") continue;
      if (
        !isDigitUniqueInRow(r, c, digit) ||
        !isDigitUniqueInCol(r, c, digit) ||
        !isDigitUniqueInBox(r, c, digit)
      ) {
        return false;
      }
    }
  }

  return true;
}
\`\`\`

## Solution: Hash Sets per Row, Column, and Box
- time: O(1), since the board size is fixed at 9x9 (equivalently O(n²) in terms of board dimension n, done once)
- space: O(1), since at most 9 rows, 9 columns, and 9 boxes are tracked, each holding at most 9 digits

### Explanation
We only need a single pass over the board. For each filled cell, we check whether its digit has already been seen in the same row, the same column, or the same 3x3 sub-box. If so, the board is invalid. Otherwise, we record the digit as seen in all three of those tracking structures and continue. Using one Hash Set per row, per column, and per box lets us check and update in O(1) per cell, avoiding all the repeated re-scanning of the brute force approach.

### Walkthrough
- Create three arrays of 9 Hash Sets each: \`rows\`, \`cols\`, and \`boxes\`.
- Iterate over every cell \`(r, c)\` in the board.
- If the cell is \`'.'\`, skip it.
- Otherwise, let \`digit\` be the cell's value and \`boxIndex = Math.floor(r / 3) * 3 + Math.floor(c / 3)\`.
  - If \`digit\` is already in \`rows[r]\`, \`cols[c]\`, or \`boxes[boxIndex]\`, return \`false\`.
  - Otherwise, add \`digit\` to all three sets.
- If the full board is scanned without conflicts, return \`true\`.

\`\`\`typescript
function isValidSudoku(board: string[][]): boolean {
  const rows: Set<string>[] = Array.from({ length: 9 }, () => new Set());
  const cols: Set<string>[] = Array.from({ length: 9 }, () => new Set());
  const boxes: Set<string>[] = Array.from({ length: 9 }, () => new Set());

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const digit = board[r][c];
      if (digit === ".") continue;

      const boxIndex = Math.floor(r / 3) * 3 + Math.floor(c / 3);

      if (rows[r].has(digit) || cols[c].has(digit) || boxes[boxIndex].has(digit)) {
        return false;
      }

      rows[r].add(digit);
      cols[c].add(digit);
      boxes[boxIndex].add(digit);
    }
  }

  return true;
}
\`\`\`

## Solution: Bitmask Tracking
- time: O(1) (fixed 9x9 board, single pass)
- space: O(1), just 27 integers used as bitmasks

### Explanation
Instead of Hash Sets, we can represent "which digits have been seen" for each row, column, and box as a single integer bitmask, where bit \`d\` (for digit \`d\` from 1 to 9) is set if that digit has already appeared. Checking membership becomes a bitwise AND, and marking a digit as seen becomes a bitwise OR — both O(1) primitive operations, and typically faster in practice than Hash Set operations since there's no hashing overhead.

### Walkthrough
- Create three arrays of 9 integers each, \`rowMask\`, \`colMask\`, \`boxMask\`, all initialized to 0.
- For each filled cell \`(r, c)\` with digit \`d\` (1-9):
  - Compute \`bit = 1 << d\` and \`boxIndex = Math.floor(r / 3) * 3 + Math.floor(c / 3)\`.
  - If \`(rowMask[r] & bit)\`, \`(colMask[c] & bit)\`, or \`(boxMask[boxIndex] & bit)\` is nonzero, the digit was already seen there, so return \`false\`.
  - Otherwise, OR \`bit\` into all three masks.
- If the whole board is processed without conflicts, return \`true\`.

\`\`\`typescript
function isValidSudoku(board: string[][]): boolean {
  const rowMask = new Array(9).fill(0);
  const colMask = new Array(9).fill(0);
  const boxMask = new Array(9).fill(0);

  for (let r = 0; r < 9; r++) {
    for (let c = 0; c < 9; c++) {
      const cell = board[r][c];
      if (cell === ".") continue;

      const digit = Number(cell);
      const bit = 1 << digit;
      const boxIndex = Math.floor(r / 3) * 3 + Math.floor(c / 3);

      if (
        (rowMask[r] & bit) !== 0 ||
        (colMask[c] & bit) !== 0 ||
        (boxMask[boxIndex] & bit) !== 0
      ) {
        return false;
      }

      rowMask[r] |= bit;
      colMask[c] |= bit;
      boxMask[boxIndex] |= bit;
    }
  }

  return true;
}
\`\`\`
`,me=`---
title: Median of Two Sorted Arrays
number: 4
source: LeetCode
category: Binary Search
difficulty: Hard
tags: Array, Binary Search, Divide and Conquer
url: https://leetcode.com/problems/median-of-two-sorted-arrays/
---

## Problem
Given two sorted arrays \`nums1\` and \`nums2\` of size \`m\` and \`n\` respectively, return the median of the two sorted arrays.

The overall run time complexity should be \`O(log (m+n))\`.

**Example 1:**
\`\`\`
Input: nums1 = [1,3], nums2 = [2]
Output: 2.00000
\`\`\`
Explanation: merged array = [1,2,3] and median is 2.

**Example 2:**
\`\`\`
Input: nums1 = [1,2], nums2 = [3,4]
Output: 2.50000
\`\`\`
Explanation: merged array = [1,2,3,4] and median is (2 + 3) / 2 = 2.5.

**Constraints:**
- \`nums1.length == m\`
- \`nums2.length == n\`
- \`0 <= m <= 1000\`
- \`0 <= n <= 1000\`
- \`1 <= m + n <= 2000\`
- \`-10^6 <= nums1[i], nums2[i] <= 10^6\`

## Hints
- Merging the two arrays and finding the middle element(s) works and is easy to reason about, but takes O(m + n) time, which doesn't meet the required O(log(m+n)).
- The median splits a sorted sequence into a left half and a right half of (nearly) equal size, where every element in the left half is \`<=\` every element in the right half. The goal is to find a "partition" of both arrays combined that achieves this property, without actually merging them.
- Binary search on the **partition point** within the smaller of the two arrays: for a candidate partition index in \`nums1\`, there's exactly one corresponding partition index in \`nums2\` that keeps the total left-half size correct. Check whether the four boundary elements around this combined partition satisfy the "everything on the left \`<=\` everything on the right" property; if not, shift the partition in \`nums1\` left or right using binary search.

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function findMedianSortedArrays(nums1: number[], nums2: number[]): number {
  // TODO
  return 0;
}
\`\`\`

## Solution: Merge and Find Middle (Baseline)
- time: O(m + n)
- space: O(m + n)

### Explanation
The most straightforward approach merges both sorted arrays into one sorted array (using the standard merge step from merge sort), then directly reads off the median from the middle of the merged result — the single middle element if the combined length is odd, or the average of the two middle elements if it's even. This is easy to reason about but doesn't meet the problem's required O(log(m+n)) time complexity, so it's presented as a baseline before the optimal solution.

### Walkthrough
- Merge \`nums1\` and \`nums2\` into a single sorted array \`merged\`, using two pointers that advance through each array, always taking the smaller of the two current elements.
- Let \`total = merged.length\`.
- If \`total\` is odd, return \`merged[Math.floor(total / 2)]\`.
- If \`total\` is even, return the average of \`merged[total / 2 - 1]\` and \`merged[total / 2]\`.

\`\`\`typescript
function findMedianSortedArrays(nums1: number[], nums2: number[]): number {
  const merged: number[] = [];
  let i = 0;
  let j = 0;

  while (i < nums1.length && j < nums2.length) {
    if (nums1[i] <= nums2[j]) {
      merged.push(nums1[i++]);
    } else {
      merged.push(nums2[j++]);
    }
  }
  while (i < nums1.length) merged.push(nums1[i++]);
  while (j < nums2.length) merged.push(nums2[j++]);

  const total = merged.length;
  if (total % 2 === 1) {
    return merged[Math.floor(total / 2)];
  }
  return (merged[total / 2 - 1] + merged[total / 2]) / 2;
}
\`\`\`

## Solution: Binary Search on Partition
- time: O(log(min(m, n)))
- space: O(1)

### Explanation
We binary search over how to "partition" the smaller array (call it \`nums1\`, swapping if needed so it's the smaller one) into a left portion and a right portion. For any chosen partition size \`i\` in \`nums1\`, there's exactly one corresponding partition size \`j\` in \`nums2\` that makes the combined left portion contain exactly half (or half, rounded up, if the total is odd) of all elements: \`j = Math.floor((m + n + 1) / 2) - i\`. A valid partition is one where every element just left of the partition (in either array) is \`<=\` every element just right of the partition (in either array) — checked via four boundary comparisons. If the partition is invalid because \`nums1\`'s left boundary is too large, we need a smaller \`i\` (search left); if \`nums2\`'s left boundary is too large, we need a larger \`i\` (search right). Once a valid partition is found, the median can be read directly off the four boundary values.

### Walkthrough
- Ensure \`nums1\` is the smaller array (swap with \`nums2\` if not), with lengths \`m <= n\`.
- Initialize \`left = 0\` and \`right = m\` (the number of elements from \`nums1\` in the left partition can range from 0 to m).
- While \`left <= right\`:
  - Compute \`i = Math.floor((left + right) / 2)\` (partition size in \`nums1\`).
  - Compute \`j = Math.floor((m + n + 1) / 2) - i\` (partition size in \`nums2\`).
  - Define the four boundary values, using \`-Infinity\`/\`+Infinity\` as sentinels when a partition falls at an array's edge:
    - \`left1 = i === 0 ? -Infinity : nums1[i - 1]\`
    - \`right1 = i === m ? Infinity : nums1[i]\`
    - \`left2 = j === 0 ? -Infinity : nums2[j - 1]\`
    - \`right2 = j === n ? Infinity : nums2[j]\`
  - If \`left1 <= right2 && left2 <= right1\`, this partition is valid:
    - If \`(m + n)\` is odd, return \`max(left1, left2)\`.
    - Otherwise, return \`(max(left1, left2) + min(right1, right2)) / 2\`.
  - Else if \`left1 > right2\`, the partition in \`nums1\` is too far right: set \`right = i - 1\`.
  - Else, the partition in \`nums1\` is too far left: set \`left = i + 1\`.

\`\`\`typescript
function findMedianSortedArrays(nums1: number[], nums2: number[]): number {
  let a = nums1;
  let b = nums2;
  if (a.length > b.length) {
    [a, b] = [b, a];
  }

  const m = a.length;
  const n = b.length;
  let left = 0;
  let right = m;

  while (left <= right) {
    const i = Math.floor((left + right) / 2);
    const j = Math.floor((m + n + 1) / 2) - i;

    const left1 = i === 0 ? -Infinity : a[i - 1];
    const right1 = i === m ? Infinity : a[i];
    const left2 = j === 0 ? -Infinity : b[j - 1];
    const right2 = j === n ? Infinity : b[j];

    if (left1 <= right2 && left2 <= right1) {
      if ((m + n) % 2 === 1) {
        return Math.max(left1, left2);
      }
      return (Math.max(left1, left2) + Math.min(right1, right2)) / 2;
    } else if (left1 > right2) {
      right = i - 1;
    } else {
      left = i + 1;
    }
  }

  throw new Error("Input arrays are not sorted correctly");
}
\`\`\`
`,he=`---
title: Trapping Rain Water
number: 42
source: LeetCode
category: Two Pointers
difficulty: Hard
tags: Array, Two Pointers, Dynamic Programming, Stack, Monotonic Stack
url: https://leetcode.com/problems/trapping-rain-water/
---

## Problem
Given \`n\` non-negative integers representing an elevation map where the width of each bar is 1, compute how much water it can trap after raining.

**Example 1:**
\`\`\`
Input: height = [0,1,0,2,1,0,1,3,2,1,2,1]
Output: 6
\`\`\`
Explanation: the elevation map traps 6 units of rain water between the bars.

**Example 2:**
\`\`\`
Input: height = [4,2,0,3,2,5]
Output: 9
\`\`\`

**Constraints:**
- \`n == height.length\`
- \`1 <= n <= 2 * 10^5\`
- \`0 <= height[i] <= 10^5\`

## Hints
- The amount of water trapped above any single bar at index \`i\` is determined by \`min(tallest bar to its left, tallest bar to its right) - height[i]\` (and never less than 0).
- A direct way to compute this is to precompute, for every index, the maximum height to its left and the maximum height to its right, then apply the formula above at each position.
- A more space-efficient approach uses two pointers moving inward from both ends, along with two running "max so far" values (one from the left, one from the right) — at each step, you can always safely resolve the side with the smaller running max, since that side's water level is fully determined regardless of what's further away on the other side.
- A Monotonic Stack approach is also possible: process bars left to right, using a decreasing stack of indices, and whenever a taller bar is found, "pop and fill" the trapped water for the dip that was just closed off.

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function trap(height: number[]): number {
  // TODO
  return 0;
}
\`\`\`

## Solution: Prefix and Suffix Max Arrays (Dynamic Programming)
- time: O(n)
- space: O(n)

### Explanation
For every index \`i\`, the water level above it is capped by the shorter of the tallest wall to its left and the tallest wall to its right — water would simply overflow past whichever side is lower. We can precompute \`leftMax[i]\` (the tallest bar from the start up to and including \`i\`) and \`rightMax[i]\` (the tallest bar from \`i\` to the end) in two linear passes, then compute the trapped water at each index as \`min(leftMax[i], rightMax[i]) - height[i]\`, summing these up (never letting an individual amount go below 0, though it naturally won't given how \`leftMax\`/\`rightMax\` are built).

### Walkthrough
- Build \`leftMax\`, where \`leftMax[i] = max(leftMax[i - 1], height[i])\`, starting with \`leftMax[0] = height[0]\`.
- Build \`rightMax\`, where \`rightMax[i] = max(rightMax[i + 1], height[i])\`, starting with \`rightMax[n - 1] = height[n - 1]\`.
- Sum up \`min(leftMax[i], rightMax[i]) - height[i]\` for every index \`i\`.
- Return the total sum.

\`\`\`typescript
function trap(height: number[]): number {
  const n = height.length;
  if (n === 0) return 0;

  const leftMax = new Array(n).fill(0);
  const rightMax = new Array(n).fill(0);

  leftMax[0] = height[0];
  for (let i = 1; i < n; i++) {
    leftMax[i] = Math.max(leftMax[i - 1], height[i]);
  }

  rightMax[n - 1] = height[n - 1];
  for (let i = n - 2; i >= 0; i--) {
    rightMax[i] = Math.max(rightMax[i + 1], height[i]);
  }

  let total = 0;
  for (let i = 0; i < n; i++) {
    total += Math.min(leftMax[i], rightMax[i]) - height[i];
  }

  return total;
}
\`\`\`

## Solution: Two Pointers
- time: O(n)
- space: O(1)

### Explanation
We can avoid the extra arrays by using two pointers, \`left\` and \`right\`, moving inward from both ends, along with two running maximums, \`leftMax\` and \`rightMax\`. At each step, we compare \`leftMax\` and \`rightMax\`: whichever is smaller determines which side we can safely resolve, because that side's trapped water is only limited by its own running max — the far side is guaranteed to have an equal or taller wall somewhere, so it can't be the bottleneck. This lets us compute and add trapped water one bar at a time while only tracking a couple of extra variables, achieving O(1) extra space.

### Walkthrough
- Initialize \`left = 0\`, \`right = n - 1\`, \`leftMax = 0\`, \`rightMax = 0\`, and \`total = 0\`.
- While \`left < right\`:
  - If \`height[left] < height[right]\`:
    - Update \`leftMax = max(leftMax, height[left])\`.
    - Add \`leftMax - height[left]\` to \`total\`.
    - Move \`left\` forward.
  - Otherwise:
    - Update \`rightMax = max(rightMax, height[right])\`.
    - Add \`rightMax - height[right]\` to \`total\`.
    - Move \`right\` backward.
- Return \`total\`.

\`\`\`typescript
function trap(height: number[]): number {
  let left = 0;
  let right = height.length - 1;
  let leftMax = 0;
  let rightMax = 0;
  let total = 0;

  while (left < right) {
    if (height[left] < height[right]) {
      leftMax = Math.max(leftMax, height[left]);
      total += leftMax - height[left];
      left++;
    } else {
      rightMax = Math.max(rightMax, height[right]);
      total += rightMax - height[right];
      right--;
    }
  }

  return total;
}
\`\`\`

## Solution: Monotonic Stack
- time: O(n)
- space: O(n)

### Explanation
We can also solve this with a decreasing Monotonic Stack of indices as we scan left to right. The stack holds indices whose bar heights are decreasing from bottom to top. When we encounter a bar taller than the one at the top of the stack, it means a "dip" has just been closed off on both sides — we pop the dip's bottom off the stack and compute how much water it held, bounded above by the shorter of the new bar and the bar now exposed underneath the popped one, and bounded below by the popped bar's own height. This is repeated as long as the current bar keeps closing off dips, and then the current index is pushed onto the stack.

### Walkthrough
- Initialize an empty stack of indices and \`total = 0\`.
- For each index \`i\` in \`height\`:
  - While the stack isn't empty and \`height[i] > height[stack.top]\`:
    - Pop the top index as \`bottom\`.
    - If the stack is now empty, break (no left wall to trap water against).
    - Let \`left = stack.top\` (the new top after popping \`bottom\`).
    - Compute \`boundedHeight = min(height[left], height[i]) - height[bottom]\`.
    - Compute \`width = i - left - 1\`.
    - Add \`boundedHeight * width\` to \`total\`.
  - Push \`i\` onto the stack.
- Return \`total\`.

\`\`\`typescript
function trap(height: number[]): number {
  const stack: number[] = [];
  let total = 0;

  for (let i = 0; i < height.length; i++) {
    while (stack.length > 0 && height[i] > height[stack[stack.length - 1]]) {
      const bottom = stack.pop()!;

      if (stack.length === 0) break;

      const left = stack[stack.length - 1];
      const boundedHeight = Math.min(height[left], height[i]) - height[bottom];
      const width = i - left - 1;
      total += boundedHeight * width;
    }

    stack.push(i);
  }

  return total;
}
\`\`\`
`,ge=`---
title: Longest Repeating Character Replacement
number: 424
source: LeetCode
category: Sliding Window
difficulty: Medium
tags: Hash Table, String, Sliding Window
url: https://leetcode.com/problems/longest-repeating-character-replacement/
---

## Problem
You are given a string \`s\` and an integer \`k\`. You can choose any character of the string and change it to any other uppercase English character, and you can perform this operation at most \`k\` times.

Return the length of the longest substring containing the same letter you can get after performing the above operations.

**Example 1:**
\`\`\`
Input: s = "ABAB", k = 2
Output: 4
\`\`\`
Explanation: replace the two 'A's with two 'B's or vice versa.

**Example 2:**
\`\`\`
Input: s = "AABABBA", k = 1
Output: 4
\`\`\`
Explanation: replace the one 'A' in the middle with 'B' and form "AABBBBA". The substring "BBBB" has the longest repeating letters, which is 4.

**Constraints:**
- \`1 <= s.length <= 10^5\`
- \`s\` consists of only uppercase English letters.
- \`0 <= k <= s.length\`

## Hints
- For a window to be "achievable" with at most k replacements, the number of characters in the window that are *not* the most frequent character must be at most k. In other words: \`windowLength - maxFrequencyInWindow <= k\`.
- This is a Sliding Window problem: expand the window from the right, tracking character frequencies within it. Whenever the window becomes invalid (too many characters would need replacing), shrink it from the left.
- A useful trick: once you've found a window of a certain valid size, you don't need to shrink it below that size again — you only need to check if a *larger* valid window exists, so the window can simply slide (both pointers move together) rather than shrink, which simplifies the loop and keeps the algorithm at O(n) or O(26n).

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function characterReplacement(s: string, k: number): number {
  // TODO
  return 0;
}
\`\`\`

## Solution: Sliding Window (Shrinking)
- time: O(n) amortized (O(26n) accounting for the frequency scan, since the alphabet is fixed size)
- space: O(1) (fixed 26-character frequency table)

### Explanation
We maintain a window \`[left, right]\` and a frequency count of characters within it. A window is valid if, after replacing the least-frequent characters in it (up to k replacements), all characters could become the same — which happens exactly when \`windowLength - maxFrequencyInWindow <= k\`. As we expand \`right\`, if the window becomes invalid, we shrink it from the left (decrementing the frequency of \`s[left]\` and incrementing \`left\`) until it's valid again. We track the maximum valid window length seen throughout.

### Walkthrough
- Initialize a frequency array \`count\` of size 26 (or a Hash Map), \`left = 0\`, \`maxFreq = 0\`, and \`longest = 0\`.
- For each \`right\` from \`0\` to \`n - 1\`:
  - Increment \`count[s[right]]\` and update \`maxFreq = max(maxFreq, count[s[right]])\`.
  - While \`(right - left + 1) - maxFreq > k\`: decrement \`count[s[left]]\` and increment \`left\` (shrink the window; note \`maxFreq\` is allowed to become stale here — see explanation below).
  - Update \`longest = max(longest, right - left + 1)\`.
- Return \`longest\`.

\`\`\`typescript
function characterReplacement(s: string, k: number): number {
  const count = new Array(26).fill(0);
  const aCode = "A".charCodeAt(0);
  let left = 0;
  let maxFreq = 0;
  let longest = 0;

  for (let right = 0; right < s.length; right++) {
    const rightIndex = s.charCodeAt(right) - aCode;
    count[rightIndex]++;
    maxFreq = Math.max(maxFreq, count[rightIndex]);

    while (right - left + 1 - maxFreq > k) {
      const leftIndex = s.charCodeAt(left) - aCode;
      count[leftIndex]--;
      left++;
    }

    longest = Math.max(longest, right - left + 1);
  }

  return longest;
}
\`\`\`

## Solution: Sliding Window (Non-Shrinking, Slide Only)
- time: O(n)
- space: O(1) (fixed 26-character frequency table)

### Explanation
A subtle but important optimization: we don't actually need the window to ever shrink smaller than the best length found so far. If the window ever becomes invalid, we can just slide both \`left\` and \`right\` forward together (keeping the window size the same) instead of shrinking it — because we're only interested in whether a **larger** valid window exists, not in tracking the exact valid boundaries at every step. This means \`maxFreq\` never needs to decrease even as characters leave the window on the left (it may become temporarily "stale," i.e. larger than the current window's true max frequency, but that's fine — it can only cause us to keep a window the same size for one extra step, never to report an incorrect answer, since the final answer is always \`right - left + 1\` at the end).

### Walkthrough
- Initialize a frequency array \`count\` of size 26, \`left = 0\`, and \`maxFreq = 0\`.
- For each \`right\` from \`0\` to \`n - 1\`:
  - Increment \`count[s[right]]\` and update \`maxFreq = max(maxFreq, count[s[right]])\`.
  - If \`(right - left + 1) - maxFreq > k\`, decrement \`count[s[left]]\` and increment \`left\` (slide the window forward by exactly one on the left, no loop needed).
- Return \`s.length - left\` (the final window size, which equals the longest valid window found).

\`\`\`typescript
function characterReplacement(s: string, k: number): number {
  const count = new Array(26).fill(0);
  const aCode = "A".charCodeAt(0);
  let left = 0;
  let maxFreq = 0;

  for (let right = 0; right < s.length; right++) {
    const rightIndex = s.charCodeAt(right) - aCode;
    count[rightIndex]++;
    maxFreq = Math.max(maxFreq, count[rightIndex]);

    if (right - left + 1 - maxFreq > k) {
      const leftIndex = s.charCodeAt(left) - aCode;
      count[leftIndex]--;
      left++;
    }
  }

  return s.length - left;
}
\`\`\`
`,_e=`---
title: Group Anagrams
number: 49
source: LeetCode
category: Arrays & Hashing
difficulty: Medium
tags: Array, Hash Table, String, Sorting
url: https://leetcode.com/problems/group-anagrams/
---

## Problem
Given an array of strings \`strs\`, group the **anagrams** together. You can return the answer in any order.

An anagram is a word or phrase formed by rearranging the letters of another word or phrase, using all the original letters exactly once each.

**Example 1:**
\`\`\`
Input: strs = ["eat","tea","tan","ate","nat","bat"]
Output: [["bat"],["nat","tan"],["ate","eat","tea"]]
\`\`\`

**Example 2:**
\`\`\`
Input: strs = [""]
Output: [[""]]
\`\`\`

**Example 3:**
\`\`\`
Input: strs = ["a"]
Output: [["a"]]
\`\`\`

**Constraints:**
- \`1 <= strs.length <= 10^4\`
- \`0 <= strs[i].length <= 100\`
- \`strs[i]\` consists of lowercase English letters only.

## Hints
- Two strings are anagrams of each other exactly when they share the same set of characters with the same frequencies.
- The core idea: come up with a "key" that's shared by all anagrams of each other, then use a Hash Map to group strings that share the same key.
- Two common ways to build the key: (1) sort the characters of the string and use the sorted string as the key, or (2) count the frequency of the 26 letters and use that count as the key (faster since it avoids sorting).

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function groupAnagrams(strs: string[]): string[][] {
  // TODO
  return [];
}
\`\`\`

## Solution: Brute Force Pairwise Comparison
- time: O(n² * k log k), where n is the number of strings and k is the max string length
- space: O(n * k)

### Explanation
The most naive approach checks every string against every group formed so far, using a "is this string an anagram of the group's representative" test (comparing sorted versions of the strings). This avoids any clever key design but is quadratic in the number of strings, which is too slow for large inputs — it's mainly useful for building intuition before moving to a hashing-based key.

### Walkthrough
- Initialize an empty list of groups, where each group stores a representative sorted string and its members.
- For each string \`s\`, sort its characters to get \`sortedS\`.
- Scan existing groups for one whose representative equals \`sortedS\`; if found, add \`s\` to that group.
- If no matching group is found, start a new group with \`s\`.
- Return the members of every group.

\`\`\`typescript
function groupAnagrams(strs: string[]): string[][] {
  const groups: { key: string; members: string[] }[] = [];

  for (const s of strs) {
    const key = s.split("").sort().join("");
    const existing = groups.find((g) => g.key === key);
    if (existing) {
      existing.members.push(s);
    } else {
      groups.push({ key, members: [s] });
    }
  }

  return groups.map((g) => g.members);
}
\`\`\`

## Solution: Sorted String as Key
- time: O(n * k log k), where n is the number of strings and k is the length of the longest string
- space: O(n * k)

### Explanation
If two strings are anagrams of each other, sorting their characters produces two identical strings. So we can use the "sorted string" as a key to group anagrams together in a Hash Map, where the value is the list of original strings that share that key. This avoids the pairwise scanning of the brute force approach by using O(1) average Hash Map lookups instead.

### Walkthrough
- Initialize an empty Hash Map \`groups\`, mapping a key (sorted string) to a list of original strings.
- For each string \`s\` in \`strs\`:
  - Sort the characters of \`s\` to build the key \`key\`.
  - If \`key\` isn't in \`groups\` yet, initialize an empty list for it.
  - Push \`s\` onto the list for \`key\`.
- Return all the lists (values) in \`groups\`.

\`\`\`typescript
function groupAnagrams(strs: string[]): string[][] {
  const groups = new Map<string, string[]>();

  for (const s of strs) {
    const key = s.split("").sort().join("");
    if (!groups.has(key)) {
      groups.set(key, []);
    }
    groups.get(key)!.push(s);
  }

  return Array.from(groups.values());
}
\`\`\`

## Solution: Character Count as Key
- time: O(n * k), where n is the number of strings and k is the length of the longest string
- space: O(n * k)

### Explanation
Sorting a string to build the key costs O(k log k) per string. We can do better by counting the frequency of the 26 letters in each string (only O(k)), then using that count (converted into an immutable key such as a joined string) as the key. Two strings are anagrams exactly when their 26-letter frequency counts are identical.

### Walkthrough
- Initialize an empty Hash Map \`groups\`.
- For each string \`s\`:
  - Build a \`count\` array of 26 zeros.
  - Iterate through each character in \`s\`, incrementing the matching counter.
  - Convert \`count\` into a key (join the numbers with commas) usable as a Hash Map key.
  - Push \`s\` onto the list for that key.
- Return all the lists in \`groups\`.

\`\`\`typescript
function groupAnagrams(strs: string[]): string[][] {
  const groups = new Map<string, string[]>();
  const aCode = "a".charCodeAt(0);

  for (const s of strs) {
    const count = new Array(26).fill(0);
    for (const ch of s) {
      count[ch.charCodeAt(0) - aCode]++;
    }
    const key = count.join(",");

    if (!groups.has(key)) {
      groups.set(key, []);
    }
    groups.get(key)!.push(s);
  }

  return Array.from(groups.values());
}
\`\`\`

## Solution: Prime Number Product as Key
- time: O(n * k), where n is the number of strings and k is the length of the longest string
- space: O(n * k)

### Explanation
A more mathematical trick: assign each of the 26 letters a distinct prime number. Multiply the primes corresponding to each character of a string together to get a single numeric key. Because of the fundamental theorem of arithmetic (every integer has a unique prime factorization), two strings produce the same product if and only if they contain exactly the same multiset of characters — meaning they're anagrams. This avoids building an array-based key entirely, though for very long strings the product can grow large and would need BigInt in a real implementation.

### Walkthrough
- Define an array \`primes\` of 26 distinct prime numbers, one per letter.
- For each string \`s\`, compute the product of \`primes[charIndex]\` for every character (using BigInt to avoid overflow).
- Use the resulting BigInt (converted to a string) as the Hash Map key.
- Group strings sharing the same key, and return all groups.

\`\`\`typescript
function groupAnagrams(strs: string[]): string[][] {
  const primes = [
    2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37, 41, 43, 47, 53, 59, 61, 67,
    71, 73, 79, 83, 89, 97, 101,
  ];
  const aCode = "a".charCodeAt(0);
  const groups = new Map<string, string[]>();

  for (const s of strs) {
    let product = 1n;
    for (const ch of s) {
      product *= BigInt(primes[ch.charCodeAt(0) - aCode]);
    }
    const key = product.toString();

    if (!groups.has(key)) {
      groups.set(key, []);
    }
    groups.get(key)!.push(s);
  }

  return Array.from(groups.values());
}
\`\`\`
`,ve='---\ntitle: Permutation in String\nnumber: 567\nsource: LeetCode\ncategory: Sliding Window\ndifficulty: Medium\ntags: Hash Table, Two Pointers, String, Sliding Window\nurl: https://leetcode.com/problems/permutation-in-string/\n---\n\n## Problem\nGiven two strings `s1` and `s2`, return `true` if `s2` contains a permutation of `s1`, or `false` otherwise.\n\nIn other words, return `true` if one of `s1`\'s permutations is a substring of `s2`.\n\n**Example 1:**\n```\nInput: s1 = "ab", s2 = "eidbaooo"\nOutput: true\n```\nExplanation: `s2` contains one permutation of `s1` ("ba").\n\n**Example 2:**\n```\nInput: s1 = "ab", s2 = "eidboaoo"\nOutput: false\n```\n\n**Constraints:**\n- `1 <= s1.length, s2.length <= 10^4`\n- `s1` and `s2` consist of lowercase English letters.\n\n## Hints\n- A permutation of `s1` occurring in `s2` means there\'s some window in `s2`, of the same length as `s1`, whose character frequency count exactly matches the character frequency count of `s1`.\n- This is a **fixed-size Sliding Window** problem: since we only care about windows of exactly `s1.length`, slide a window of that fixed size across `s2`, comparing character frequency counts.\n- Instead of recomputing the frequency count from scratch for every window position (which would be too slow), update it incrementally: when the window slides forward by one, remove the character that just left the window and add the character that just entered.\n\n## Template\n\n```typescript\n// just init the function name and paramaters. dont remove!.\n\nfunction checkInclusion(s1: string, s2: string): boolean {\n  // TODO\n  return false;\n}\n```\n\n## Solution: Brute Force (Sort and Compare Every Window)\n- time: O(n * m log m), where n is the length of s2 and m is the length of s1\n- space: O(m)\n\n### Explanation\nThe most direct approach checks every substring of `s2` with length equal to `s1.length`, sorting both it and `s1` to compare whether they\'re anagrams of each other (a permutation of `s1` is exactly a string with the same multiset of characters).\n\n### Walkthrough\n- Sort `s1`\'s characters to get `sortedS1`.\n- For each starting index `i` in `s2` such that `i + s1.length <= s2.length`:\n  - Extract the substring `s2[i .. i + s1.length - 1]`, sort its characters.\n  - If it equals `sortedS1`, return `true`.\n- If no window matches, return `false`.\n\n```typescript\nfunction checkInclusion(s1: string, s2: string): boolean {\n  const m = s1.length;\n  const n = s2.length;\n  if (m > n) return false;\n\n  const sortedS1 = s1.split("").sort().join("");\n\n  for (let i = 0; i + m <= n; i++) {\n    const window = s2.slice(i, i + m).split("").sort().join("");\n    if (window === sortedS1) return true;\n  }\n\n  return false;\n}\n```\n\n## Solution: Fixed-Size Sliding Window with Frequency Arrays\n- time: O(n), where n is the length of s2 (each window comparison is O(26), a constant)\n- space: O(1) (two fixed 26-element frequency arrays)\n\n### Explanation\nWe build a frequency array for `s1` once, then maintain a frequency array for a sliding window of the same length in `s2`, updating it incrementally as the window moves one position at a time: adding the newly entered character and removing the character that just left. At every position, we compare the two frequency arrays — if they match, the current window is a permutation of `s1`. This avoids re-sorting or rebuilding the window\'s frequency count from scratch each time.\n\n### Walkthrough\n- If `s1.length > s2.length`, return `false` immediately.\n- Build `s1Count`, a 26-element frequency array for `s1`.\n- Build `windowCount`, a 26-element frequency array for the first `s1.length` characters of `s2`.\n- Compare `s1Count` and `windowCount`; if equal, return `true`.\n- For each subsequent window start `i` from `1` to `s2.length - s1.length`:\n  - Increment the count for the character entering the window (`s2[i + s1.length - 1]`).\n  - Decrement the count for the character leaving the window (`s2[i - 1]`).\n  - Compare `s1Count` and `windowCount`; if equal, return `true`.\n- If no window matches, return `false`.\n\n```typescript\nfunction checkInclusion(s1: string, s2: string): boolean {\n  const m = s1.length;\n  const n = s2.length;\n  if (m > n) return false;\n\n  const aCode = "a".charCodeAt(0);\n  const s1Count = new Array(26).fill(0);\n  const windowCount = new Array(26).fill(0);\n\n  for (let i = 0; i < m; i++) {\n    s1Count[s1.charCodeAt(i) - aCode]++;\n    windowCount[s2.charCodeAt(i) - aCode]++;\n  }\n\n  const arraysMatch = (a: number[], b: number[]): boolean => {\n    for (let i = 0; i < 26; i++) {\n      if (a[i] !== b[i]) return false;\n    }\n    return true;\n  };\n\n  if (arraysMatch(s1Count, windowCount)) return true;\n\n  for (let i = m; i < n; i++) {\n    windowCount[s2.charCodeAt(i) - aCode]++;\n    windowCount[s2.charCodeAt(i - m) - aCode]--;\n\n    if (arraysMatch(s1Count, windowCount)) return true;\n  }\n\n  return false;\n}\n```\n\n## Solution: Sliding Window with a Running Match Counter\n- time: O(n)\n- space: O(1)\n\n### Explanation\nComparing the full 26-element frequency arrays at every window position (as in the previous solution) adds a constant factor of 26 to every step. We can avoid this by tracking a single integer, `matches`, representing how many of the 26 letters currently have *equal* counts between `s1Count` and `windowCount`. Whenever an increment or decrement causes a letter\'s counts to become equal, we increase `matches`; whenever it causes them to become unequal, we decrease `matches`. The window is a valid permutation exactly when `matches === 26`, which is an O(1) check instead of an O(26) array comparison.\n\n### Walkthrough\n- If `s1.length > s2.length`, return `false` immediately.\n- Build `s1Count` and `windowCount` frequency arrays for `s1` and the first window of `s2`, as before.\n- Compute the initial `matches` by counting how many of the 26 indices already have `s1Count[i] === windowCount[i]`.\n- If `matches === 26`, return `true`.\n- For each subsequent window position, when adding a character `c` to the window:\n  - If `windowCount[c] === s1Count[c]` before incrementing, decrement `matches` (they were equal, about to become unequal).\n  - Increment `windowCount[c]`.\n  - If `windowCount[c] === s1Count[c]` after incrementing, increment `matches` (they just became equal).\n  - Do the same symmetric update when removing the character leaving the window.\n  - If `matches === 26`, return `true`.\n- If no window matches, return `false`.\n\n```typescript\nfunction checkInclusion(s1: string, s2: string): boolean {\n  const m = s1.length;\n  const n = s2.length;\n  if (m > n) return false;\n\n  const aCode = "a".charCodeAt(0);\n  const s1Count = new Array(26).fill(0);\n  const windowCount = new Array(26).fill(0);\n\n  for (let i = 0; i < m; i++) {\n    s1Count[s1.charCodeAt(i) - aCode]++;\n    windowCount[s2.charCodeAt(i) - aCode]++;\n  }\n\n  let matches = 0;\n  for (let i = 0; i < 26; i++) {\n    if (s1Count[i] === windowCount[i]) matches++;\n  }\n\n  const adjust = (index: number, delta: number): void => {\n    if (windowCount[index] === s1Count[index]) matches--;\n    windowCount[index] += delta;\n    if (windowCount[index] === s1Count[index]) matches++;\n  };\n\n  if (matches === 26) return true;\n\n  for (let i = m; i < n; i++) {\n    adjust(s2.charCodeAt(i) - aCode, 1);\n    adjust(s2.charCodeAt(i - m) - aCode, -1);\n\n    if (matches === 26) return true;\n  }\n\n  return false;\n}\n```\n',ye=`---
title: Binary Search
number: 704
source: LeetCode
category: Binary Search
difficulty: Easy
tags: Array, Binary Search
url: https://leetcode.com/problems/binary-search/
---

## Problem
Given an array of integers \`nums\` which is sorted in ascending order, and an integer \`target\`, write a function to search \`target\` in \`nums\`. If \`target\` exists, then return its index. Otherwise, return \`-1\`.

You must write an algorithm with \`O(log n)\` runtime complexity.

**Example 1:**
\`\`\`
Input: nums = [-1,0,3,5,9,12], target = 9
Output: 4
\`\`\`
Explanation: 9 exists in nums and its index is 4.

**Example 2:**
\`\`\`
Input: nums = [-1,0,3,5,9,12], target = 2
Output: -1
\`\`\`
Explanation: 2 does not exist in nums so return -1.

**Constraints:**
- \`1 <= nums.length <= 10^4\`
- \`-10^4 < nums[i], target < 10^4\`
- All the integers in \`nums\` are unique.
- \`nums\` is sorted in ascending order.

## Hints
- Scanning the array one element at a time works but is O(n), which doesn't meet the required O(log n) time.
- Since the array is sorted, you can repeatedly check the middle element and eliminate half of the remaining search space each time — this is the classic **Binary Search** pattern.
- Maintain \`left\` and \`right\` boundaries; compare \`nums[mid]\` to \`target\` to decide whether to search the left half or the right half next, and stop when the target is found or the search space is empty.

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function search(nums: number[], target: number): number {
  // TODO
  return -1;
}
\`\`\`

## Solution: Binary Search
- time: O(log n)
- space: O(1)

### Explanation
Since \`nums\` is sorted, we can repeatedly narrow down the search range by checking the middle element. If the middle element equals the target, we're done. If the middle element is smaller than the target, the target (if present) must be in the right half, so we discard the left half. If the middle element is larger, we discard the right half. Each step halves the remaining search space, giving O(log n) total comparisons.

### Walkthrough
- Initialize \`left = 0\` and \`right = nums.length - 1\`.
- While \`left <= right\`:
  - Compute \`mid = Math.floor((left + right) / 2)\`.
  - If \`nums[mid] === target\`, return \`mid\`.
  - If \`nums[mid] < target\`, set \`left = mid + 1\` (search the right half).
  - Otherwise, set \`right = mid - 1\` (search the left half).
- If the loop ends without finding the target, return \`-1\`.

\`\`\`typescript
function search(nums: number[], target: number): number {
  let left = 0;
  let right = nums.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);

    if (nums[mid] === target) {
      return mid;
    } else if (nums[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return -1;
}
\`\`\`

## Solution: Recursive Binary Search
- time: O(log n)
- space: O(log n) due to the recursion call stack

### Explanation
The same halving logic can be expressed recursively instead of with an explicit loop: at each call, we check the middle element of the current \`[left, right]\` range and recurse into either the left or right half depending on the comparison, until the target is found or the range becomes empty. This is equivalent in behavior to the iterative version, trading O(1) space for a more directly "divide and conquer"-style structure, at the cost of O(log n) stack space.

### Walkthrough
- Define a recursive helper \`binarySearch(left, right)\`:
  - If \`left > right\`, return \`-1\` (search space exhausted).
  - Compute \`mid = Math.floor((left + right) / 2)\`.
  - If \`nums[mid] === target\`, return \`mid\`.
  - If \`nums[mid] < target\`, recurse on \`binarySearch(mid + 1, right)\`.
  - Otherwise, recurse on \`binarySearch(left, mid - 1)\`.
- Call \`binarySearch(0, nums.length - 1)\` and return its result.

\`\`\`typescript
function search(nums: number[], target: number): number {
  function binarySearch(left: number, right: number): number {
    if (left > right) return -1;

    const mid = Math.floor((left + right) / 2);

    if (nums[mid] === target) {
      return mid;
    } else if (nums[mid] < target) {
      return binarySearch(mid + 1, right);
    } else {
      return binarySearch(left, mid - 1);
    }
  }

  return binarySearch(0, nums.length - 1);
}
\`\`\`
`,be=`---
title: Daily Temperatures
number: 739
source: LeetCode
category: Stack
difficulty: Medium
tags: Array, Stack, Monotonic Stack
url: https://leetcode.com/problems/daily-temperatures/
---

## Problem
Given an array of integers \`temperatures\` representing daily temperatures, return an array \`answer\` such that \`answer[i]\` is the number of days you have to wait after day \`i\` to get a warmer temperature. If there is no future day for which this is possible, keep \`answer[i] == 0\` instead.

**Example 1:**
\`\`\`
Input: temperatures = [73,74,75,71,69,72,76,73]
Output: [1,1,4,2,1,1,0,0]
\`\`\`

**Example 2:**
\`\`\`
Input: temperatures = [30,40,50,60]
Output: [1,1,1,0]
\`\`\`

**Example 3:**
\`\`\`
Input: temperatures = [30,60,90]
Output: [1,1,0]
\`\`\`

**Constraints:**
- \`1 <= temperatures.length <= 10^5\`
- \`30 <= temperatures[i] <= 100\`

## Hints
- The brute force approach scans forward from every day until a warmer day is found, which is O(n²) in the worst case (e.g. strictly decreasing temperatures).
- Think about it from the perspective of a **Monotonic Stack** of *unresolved* days — days that are still waiting for a warmer day to appear. As you scan left to right, whenever the current temperature is warmer than the temperature at the top of the stack, that top day's "wait" is now resolved.
- Maintain a stack of indices with strictly decreasing temperatures. When the current day's temperature is higher than the temperature at the index on top of the stack, pop that index, compute the day difference, and repeat until the stack's top temperature is higher (or the stack is empty), then push the current index.

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function dailyTemperatures(temperatures: number[]): number[] {
  // TODO
  return [];
}
\`\`\`

## Solution: Brute Force
- time: O(n²)
- space: O(1) extra (not counting the output array)

### Explanation
The most direct approach, for each day, scans forward through all future days until it finds one with a strictly warmer temperature, recording the distance. If no warmer day is found, the answer for that day stays 0.

### Walkthrough
- Initialize \`answer\` as an array of zeros, same length as \`temperatures\`.
- For each index \`i\` from \`0\` to \`n - 1\`:
  - For each index \`j\` from \`i + 1\` to \`n - 1\`:
    - If \`temperatures[j] > temperatures[i]\`, set \`answer[i] = j - i\` and break out of the inner loop.
- Return \`answer\`.

\`\`\`typescript
function dailyTemperatures(temperatures: number[]): number[] {
  const n = temperatures.length;
  const answer = new Array(n).fill(0);

  for (let i = 0; i < n; i++) {
    for (let j = i + 1; j < n; j++) {
      if (temperatures[j] > temperatures[i]) {
        answer[i] = j - i;
        break;
      }
    }
  }

  return answer;
}
\`\`\`

## Solution: Monotonic Stack
- time: O(n)
- space: O(n)

### Explanation
We maintain a stack of indices representing days whose "warmer day" hasn't been found yet, kept in an order where the corresponding temperatures are strictly decreasing from bottom to top. As we scan through each day, we compare the current temperature to the temperature at the index on top of the stack. If the current day is warmer, it resolves that stacked day's wait — we pop it and record the day difference as the answer for that popped index. We keep popping and resolving as long as the current temperature keeps being warmer than what's now on top. Finally, we push the current day's index onto the stack (it becomes a new unresolved day, waiting for something warmer). Each index is pushed and popped from the stack at most once, giving O(n) total time.

### Walkthrough
- Initialize \`answer\` as an array of zeros, same length as \`temperatures\`, and an empty stack of indices.
- For each index \`i\` from \`0\` to \`n - 1\`:
  - While the stack isn't empty and \`temperatures[i] > temperatures[stack.top]\`:
    - Pop the top index as \`prevIndex\`.
    - Set \`answer[prevIndex] = i - prevIndex\`.
  - Push \`i\` onto the stack.
- Return \`answer\`.

\`\`\`typescript
function dailyTemperatures(temperatures: number[]): number[] {
  const n = temperatures.length;
  const answer = new Array(n).fill(0);
  const stack: number[] = []; // indices with decreasing temperatures

  for (let i = 0; i < n; i++) {
    while (stack.length > 0 && temperatures[i] > temperatures[stack[stack.length - 1]]) {
      const prevIndex = stack.pop()!;
      answer[prevIndex] = i - prevIndex;
    }
    stack.push(i);
  }

  return answer;
}
\`\`\`
`,xe=`---
title: Search a 2D Matrix
number: 74
source: LeetCode
category: Binary Search
difficulty: Medium
tags: Array, Binary Search, Matrix
url: https://leetcode.com/problems/search-a-2d-matrix/
---

## Problem
You are given an \`m x n\` integer matrix \`matrix\` with the following two properties:
- Each row is sorted in non-decreasing order.
- The first integer of each row is greater than the last integer of the previous row.

Given an integer \`target\`, return \`true\` if \`target\` is in \`matrix\`, or \`false\` otherwise.

You must write a solution in \`O(log(m * n))\` time complexity.

**Example 1:**
\`\`\`
Input: matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 3
Output: true
\`\`\`

**Example 2:**
\`\`\`
Input: matrix = [[1,3,5,7],[10,11,16,20],[23,30,34,60]], target = 13
Output: false
\`\`\`

**Constraints:**
- \`m == matrix.length\`
- \`n == matrix[i].length\`
- \`1 <= m, n <= 100\`
- \`-10^4 <= matrix[i][j], target <= 10^4\`

## Hints
- Because each row is sorted and every row's values are all greater than the previous row's, the entire matrix can be treated as one big sorted array of length \`m * n\` if you flatten it conceptually.
- A two-step Binary Search — first search for the correct row using each row's first element, then binary search within that row — also works, but a single binary search over the flattened index space is simpler.
- To convert a flattened index \`idx\` (from \`0\` to \`m*n - 1\`) back into 2D coordinates, use \`row = Math.floor(idx / n)\` and \`col = idx % n\`, where \`n\` is the number of columns.

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function searchMatrix(matrix: number[][], target: number): boolean {
  // TODO
  return false;
}
\`\`\`

## Solution: Binary Search on Flattened Index
- time: O(log(m * n))
- space: O(1)

### Explanation
Since every row is sorted and each row's values are entirely greater than the previous row's, the matrix behaves exactly like one long sorted array if you read it row by row, left to right. We can binary search directly over this conceptual flattened array of length \`m * n\`, without physically flattening it — instead converting each candidate flattened index into its corresponding \`(row, col)\` position on the fly using integer division and modulo by the row width \`n\`.

### Walkthrough
- Let \`m\` be the number of rows and \`n\` be the number of columns; if the matrix is empty, return \`false\`.
- Initialize \`left = 0\` and \`right = m * n - 1\`.
- While \`left <= right\`:
  - Compute \`mid = Math.floor((left + right) / 2)\`.
  - Convert \`mid\` to matrix coordinates: \`row = Math.floor(mid / n)\`, \`col = mid % n\`.
  - Let \`value = matrix[row][col]\`.
  - If \`value === target\`, return \`true\`.
  - If \`value < target\`, set \`left = mid + 1\`.
  - Otherwise, set \`right = mid - 1\`.
- If the loop ends without finding the target, return \`false\`.

\`\`\`typescript
function searchMatrix(matrix: number[][], target: number): boolean {
  const m = matrix.length;
  if (m === 0) return false;
  const n = matrix[0].length;
  if (n === 0) return false;

  let left = 0;
  let right = m * n - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    const row = Math.floor(mid / n);
    const col = mid % n;
    const value = matrix[row][col];

    if (value === target) {
      return true;
    } else if (value < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return false;
}
\`\`\`

## Solution: Two-Step Binary Search (Row, Then Column)
- time: O(log m + log n)
- space: O(1)

### Explanation
Instead of treating the matrix as one flattened array, we can search in two explicit stages, which mirrors how the problem's structure is described. First, binary search over the rows using each row's first element to find the one row that could possibly contain \`target\` (the last row whose first element is \`<= target\`). Then, binary search within that specific row for \`target\`. This is conceptually the same total work as the flattened approach (both are O(log(mn)) since \`log m + log n = log(mn)\`), but keeps the row-finding and column-finding steps separate, which some find easier to reason about or adapt to variants (like when only some matrix properties hold).

### Walkthrough
**Find the candidate row:**
- Initialize \`top = 0\` and \`bottom = m - 1\`.
- While \`top <= bottom\`:
  - Compute \`midRow = Math.floor((top + bottom) / 2)\`.
  - If \`matrix[midRow][0] === target\`, return \`true\` immediately.
  - If \`matrix[midRow][0] < target\`, set \`top = midRow + 1\`.
  - Otherwise, set \`bottom = midRow - 1\`.
- After the loop, \`bottom\` is the index of the last row whose first element is less than \`target\` — this is the only row that could contain \`target\` (if \`bottom < 0\`, no row qualifies, so return \`false\`).

**Binary search within that row:**
- Let \`targetRow = matrix[bottom]\`.
- Initialize \`left = 0\` and \`right = targetRow.length - 1\`.
- Standard binary search for \`target\` within \`targetRow\`; return \`true\` if found, \`false\` otherwise.

\`\`\`typescript
function searchMatrix(matrix: number[][], target: number): boolean {
  const m = matrix.length;
  if (m === 0) return false;

  let top = 0;
  let bottom = m - 1;

  while (top <= bottom) {
    const midRow = Math.floor((top + bottom) / 2);
    if (matrix[midRow][0] === target) return true;
    if (matrix[midRow][0] < target) {
      top = midRow + 1;
    } else {
      bottom = midRow - 1;
    }
  }

  if (bottom < 0) return false;

  const row = matrix[bottom];
  let left = 0;
  let right = row.length - 1;

  while (left <= right) {
    const mid = Math.floor((left + right) / 2);
    if (row[mid] === target) {
      return true;
    } else if (row[mid] < target) {
      left = mid + 1;
    } else {
      right = mid - 1;
    }
  }

  return false;
}
\`\`\`
`,Se='---\ntitle: Minimum Window Substring\nnumber: 76\nsource: LeetCode\ncategory: Sliding Window\ndifficulty: Hard\ntags: Hash Table, String, Sliding Window\nurl: https://leetcode.com/problems/minimum-window-substring/\n---\n\n## Problem\nGiven two strings `s` and `t` of lengths `m` and `n` respectively, return the minimum window substring of `s` such that every character in `t` (including duplicates) is included in the window. If there is no such substring, return the empty string `""`.\n\n**Example 1:**\n```\nInput: s = "ADOBECODEBANC", t = "ABC"\nOutput: "BANC"\n```\nExplanation: the minimum window substring "BANC" includes \'A\', \'B\', and \'C\' from string t.\n\n**Example 2:**\n```\nInput: s = "a", t = "a"\nOutput: "a"\n```\nExplanation: the entire string s is the minimum window.\n\n**Example 3:**\n```\nInput: s = "a", t = "aa"\nOutput: ""\n```\nExplanation: both \'a\'s from t must be included in the window. Since the largest window of s only has one \'a\', return the empty string.\n\n**Constraints:**\n- `m == s.length`\n- `n == t.length`\n- `1 <= m, n <= 10^5`\n- `s` and `t` consist of uppercase and lowercase English letters.\n\n## Hints\n- The brute force approach checks every possible substring of `s` for whether it contains all characters of `t`, which is very slow (O(m² * n) or worse).\n- This is a **variable-size Sliding Window** problem: grow the window from the right until it satisfies the requirement (contains all of `t`\'s characters with the right frequencies), then shrink it from the left as much as possible while still satisfying the requirement, recording the smallest valid window found along the way.\n- Track a frequency count of `t`\'s characters, and a running counter of how many *distinct* required characters currently have their frequency requirement fully met within the window. When this counter equals the number of distinct characters in `t`, the window is valid.\n\n## Template\n\n```typescript\n// just init the function name and paramaters. dont remove!.\n\nfunction minWindow(s: string, t: string): string {\n  // TODO\n  return "";\n}\n```\n\n## Solution: Brute Force\n- time: O(m² * n), where m is the length of s and n is the length of t\n- space: O(n)\n\n### Explanation\nThe most direct approach checks every possible substring of `s`, testing whether it contains all the characters of `t` (with the correct multiplicities) by building a frequency count for the substring and comparing it against the required frequency count of `t`. Among all substrings that qualify, we keep the shortest one.\n\n### Walkthrough\n- Build a frequency map `need` for `t`.\n- For each starting index `i` in `s`:\n  - For each ending index `j >= i` in `s`:\n    - Build a frequency map for `s[i..j]` and check whether it satisfies `need` (contains at least as many of each required character).\n    - If it does, compare its length to the best window found so far, update if shorter, then break out of the inner loop (extending further can\'t make this particular `i` any better).\n- Return the shortest valid window found, or `""` if none exists.\n\n```typescript\nfunction minWindow(s: string, t: string): string {\n  if (t.length === 0 || s.length < t.length) return "";\n\n  const need = new Map<string, number>();\n  for (const ch of t) {\n    need.set(ch, (need.get(ch) ?? 0) + 1);\n  }\n\n  const satisfies = (count: Map<string, number>): boolean => {\n    for (const [ch, requiredCount] of need.entries()) {\n      if ((count.get(ch) ?? 0) < requiredCount) return false;\n    }\n    return true;\n  };\n\n  let bestStart = -1;\n  let bestLength = Infinity;\n\n  for (let i = 0; i < s.length; i++) {\n    const windowCount = new Map<string, number>();\n    for (let j = i; j < s.length; j++) {\n      windowCount.set(s[j], (windowCount.get(s[j]) ?? 0) + 1);\n      if (satisfies(windowCount)) {\n        if (j - i + 1 < bestLength) {\n          bestLength = j - i + 1;\n          bestStart = i;\n        }\n        break;\n      }\n    }\n  }\n\n  return bestStart === -1 ? "" : s.slice(bestStart, bestStart + bestLength);\n}\n```\n\n## Solution: Sliding Window with Frequency Map and Match Counter\n- time: O(m + n), where m is the length of s and n is the length of t\n- space: O(n)\n\n### Explanation\nWe maintain a Sliding Window `[left, right]` over `s`, along with a frequency count of characters currently inside the window and a running counter `have` tracking how many distinct required characters currently meet or exceed their needed frequency. We expand `right` one character at a time; whenever a character\'s window count reaches exactly its required count, we increment `have`. Once `have` equals the total number of distinct characters in `t` (`need.size`), the window is valid, so we try to shrink it from the left as much as possible while it remains valid, recording the smallest valid window seen. Shrinking decrements the window count of the character leaving and, if that drops it below the required count, decrements `have` too, signaling the window is no longer valid.\n\n### Walkthrough\n- If `t` is empty or longer than `s`, return `""`.\n- Build a frequency map `need` for `t`, and note `required = need.size` (number of distinct characters needed).\n- Initialize an empty frequency map `windowCount`, `have = 0`, `left = 0`, and variables to track the best window found (`bestLength = Infinity`, `bestStart = -1`).\n- For each `right` from `0` to `s.length - 1`:\n  - Add `s[right]` to `windowCount`.\n  - If `s[right]` is in `need` and `windowCount[s[right]] === need[s[right]]`, increment `have`.\n  - While `have === required` (the window is currently valid):\n    - If `right - left + 1` is smaller than `bestLength`, update `bestLength` and `bestStart`.\n    - Remove `s[left]` from `windowCount`; if `s[left]` is in `need` and this removal drops `windowCount[s[left]]` below `need[s[left]]`, decrement `have`.\n    - Increment `left`.\n- Return the substring starting at `bestStart` with length `bestLength`, or `""` if `bestStart` is still `-1`.\n\n```typescript\nfunction minWindow(s: string, t: string): string {\n  if (t.length === 0 || s.length < t.length) return "";\n\n  const need = new Map<string, number>();\n  for (const ch of t) {\n    need.set(ch, (need.get(ch) ?? 0) + 1);\n  }\n  const required = need.size;\n\n  const windowCount = new Map<string, number>();\n  let have = 0;\n  let left = 0;\n  let bestLength = Infinity;\n  let bestStart = -1;\n\n  for (let right = 0; right < s.length; right++) {\n    const ch = s[right];\n    windowCount.set(ch, (windowCount.get(ch) ?? 0) + 1);\n\n    if (need.has(ch) && windowCount.get(ch) === need.get(ch)) {\n      have++;\n    }\n\n    while (have === required) {\n      if (right - left + 1 < bestLength) {\n        bestLength = right - left + 1;\n        bestStart = left;\n      }\n\n      const leftCh = s[left];\n      windowCount.set(leftCh, windowCount.get(leftCh)! - 1);\n      if (need.has(leftCh) && windowCount.get(leftCh)! < need.get(leftCh)!) {\n        have--;\n      }\n      left++;\n    }\n  }\n\n  return bestStart === -1 ? "" : s.slice(bestStart, bestStart + bestLength);\n}\n```\n\n## Solution: Sliding Window with Fixed-Size Frequency Arrays\n- time: O(m + n)\n- space: O(1) (two fixed 128-element arrays covering the ASCII range, since s and t may contain both uppercase and lowercase letters)\n\n### Explanation\nSince the problem states `s` and `t` only contain English letters (upper and lowercase), we can replace the Hash Maps with fixed-size arrays indexed by ASCII character code, avoiding Hash Map overhead entirely. The sliding window logic is otherwise identical to the previous solution: expand `right`, track how many distinct required characters are satisfied via a `have` counter, and shrink from `left` whenever the window is valid, recording the smallest valid window.\n\n### Walkthrough\n- If `t` is empty or longer than `s`, return `""`.\n- Build a fixed-size array `need` (indexed by character code) counting each character in `t`, and count `required` as the number of distinct characters with a nonzero requirement.\n- Initialize a fixed-size array `windowCount` (same size), `have = 0`, `left = 0`, and best-window tracking variables.\n- For each `right` from `0` to `s.length - 1`:\n  - Increment `windowCount` at the index for `s[right]`.\n  - If `need` at that index is nonzero and `windowCount` now exactly equals `need` there, increment `have`.\n  - While `have === required`: update the best window if shorter, then decrement `windowCount` at the index for `s[left]` (decrementing `have` first if this removal breaks the match), and increment `left`.\n- Return the best window substring found, or `""` if none was found.\n\n```typescript\nfunction minWindow(s: string, t: string): string {\n  if (t.length === 0 || s.length < t.length) return "";\n\n  const need = new Array(128).fill(0);\n  for (const ch of t) {\n    need[ch.charCodeAt(0)]++;\n  }\n\n  let required = 0;\n  for (const count of need) {\n    if (count > 0) required++;\n  }\n\n  const windowCount = new Array(128).fill(0);\n  let have = 0;\n  let left = 0;\n  let bestLength = Infinity;\n  let bestStart = -1;\n\n  for (let right = 0; right < s.length; right++) {\n    const rightCode = s.charCodeAt(right);\n    windowCount[rightCode]++;\n\n    if (need[rightCode] > 0 && windowCount[rightCode] === need[rightCode]) {\n      have++;\n    }\n\n    while (have === required) {\n      if (right - left + 1 < bestLength) {\n        bestLength = right - left + 1;\n        bestStart = left;\n      }\n\n      const leftCode = s.charCodeAt(left);\n      windowCount[leftCode]--;\n      if (need[leftCode] > 0 && windowCount[leftCode] < need[leftCode]) {\n        have--;\n      }\n      left++;\n    }\n  }\n\n  return bestStart === -1 ? "" : s.slice(bestStart, bestStart + bestLength);\n}\n```\n',O=`---
title: Largest Rectangle in Histogram
number: 84
source: LeetCode
category: Stack
difficulty: Hard
tags: Array, Stack, Monotonic Stack
url: https://leetcode.com/problems/largest-rectangle-in-histogram/
---

## Problem
Given an array of integers \`heights\` representing the histogram's bar heights where the width of each bar is 1, return the area of the largest rectangle in the histogram.

**Example 1:**
\`\`\`
Input: heights = [2,1,5,6,2,3]
Output: 10
\`\`\`
Explanation: the largest rectangle has area 10, formed by the bars of height 5 and 6 (indices 2 and 3), using height 5 and width 2.

**Example 2:**
\`\`\`
Input: heights = [2,4]
Output: 4
\`\`\`

**Constraints:**
- \`1 <= heights.length <= 10^5\`
- \`0 <= heights[i] <= 10^4\`

## Hints
- For any bar \`i\`, imagine it as the shortest bar in some rectangle — that rectangle can extend left and right until it hits a bar shorter than \`heights[i]\`. The brute force approach checks this directly for every bar, giving O(n²).
- A **Monotonic Stack** approach processes bars left to right, maintaining a stack of indices with increasing heights. When a shorter bar is encountered, it means the bars on top of the stack can't extend any further right, so we "resolve" them one by one, computing the max rectangle achievable with each as the shortest bar.
- When resolving a bar popped from the stack, its rectangle's width spans from just after the new stack top (its nearest shorter bar to the left) to just before the current index (its nearest shorter bar to the right, exclusive).

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function largestRectangleArea(heights: number[]): number {
  // TODO
  return 0;
}
\`\`\`

## Solution: Brute Force
- time: O(n²)
- space: O(1)

### Explanation
For every bar, treat it as the shortest bar of a candidate rectangle, then expand left and right as far as possible while every bar in that range is at least as tall. The area of that rectangle is \`heights[i] * width\`, and we track the maximum area found across all bars.

### Walkthrough
- Initialize \`maxArea = 0\`.
- For each index \`i\` from \`0\` to \`n - 1\`:
  - Expand \`left\` from \`i\` leftward while \`heights[left - 1] >= heights[i]\`.
  - Expand \`right\` from \`i\` rightward while \`heights[right + 1] >= heights[i]\`.
  - Compute \`width = right - left + 1\` and \`area = heights[i] * width\`.
  - Update \`maxArea = max(maxArea, area)\`.
- Return \`maxArea\`.

\`\`\`typescript
function largestRectangleArea(heights: number[]): number {
  const n = heights.length;
  let maxArea = 0;

  for (let i = 0; i < n; i++) {
    let left = i;
    while (left > 0 && heights[left - 1] >= heights[i]) {
      left--;
    }

    let right = i;
    while (right < n - 1 && heights[right + 1] >= heights[i]) {
      right++;
    }

    const width = right - left + 1;
    maxArea = Math.max(maxArea, heights[i] * width);
  }

  return maxArea;
}
\`\`\`

## Solution: Monotonic Stack
- time: O(n)
- space: O(n)

### Explanation
We process bars left to right while maintaining a stack of \`[index, height]\` pairs with heights in strictly increasing order from bottom to top. When we reach a bar shorter than the height at the top of the stack, it means the bar on top of the stack can never extend further right than the current position — so we "resolve" it: pop it off and compute the maximum rectangle achievable using that height, where the width spans from the index now exposed at the new top of the stack (exclusive) to the current index (exclusive). We keep popping and resolving as long as the current bar is shorter than the stack's top. After resolving, we push the current bar — but using the index of the last bar we popped as its effective left boundary, so it "absorbs" the width of the shorter bars that came before it. Any bars still on the stack after the full scan are resolved against the end of the array.

### Walkthrough
- Initialize an empty stack of \`[index, height]\` pairs and \`maxArea = 0\`.
- For each index \`i\` from \`0\` to \`n - 1\`:
  - Let \`start = i\`.
  - While the stack is non-empty and \`stack.top().height > heights[i]\`:
    - Pop \`[poppedIndex, poppedHeight]\` from the stack.
    - Compute \`area = poppedHeight * (i - poppedIndex)\`, update \`maxArea = max(maxArea, area)\`.
    - Set \`start = poppedIndex\` (this bar's rectangle can extend back to where the popped bar started).
  - Push \`[start, heights[i]]\` onto the stack.
- After the loop, resolve any bars remaining on the stack against the end of the array (\`n\`):
  - For each \`[index, height]\` remaining on the stack, compute \`area = height * (n - index)\`, update \`maxArea\`.
- Return \`maxArea\`.

\`\`\`typescript
function largestRectangleArea(heights: number[]): number {
  const n = heights.length;
  const stack: [number, number][] = []; // [startIndex, height]
  let maxArea = 0;

  for (let i = 0; i < n; i++) {
    let start = i;

    while (stack.length > 0 && stack[stack.length - 1][1] > heights[i]) {
      const [poppedIndex, poppedHeight] = stack.pop()!;
      const area = poppedHeight * (i - poppedIndex);
      maxArea = Math.max(maxArea, area);
      start = poppedIndex;
    }

    stack.push([start, heights[i]]);
  }

  for (const [index, height] of stack) {
    const area = height * (n - index);
    maxArea = Math.max(maxArea, area);
  }

  return maxArea;
}
\`\`\`
`,k=`---
title: Car Fleet
number: 853
source: LeetCode
category: Stack
difficulty: Medium
tags: Array, Stack, Sorting, Monotonic Stack
url: https://leetcode.com/problems/car-fleet/
---

## Problem
There are \`n\` cars going to the same destination along a one-lane road. The destination is \`target\` miles away.

You are given two integer arrays \`position\` and \`speed\`, both of length \`n\`, where \`position[i]\` is the position of the \`i\`-th car and \`speed[i]\` is the speed of the \`i\`-th car (in miles per hour).

A car can never pass another car ahead of it, but it can catch up to it and drive bumper to bumper at the same speed. The faster car will slow down to match the slower car's speed. A **car fleet** is a car or cars driving bumper to bumper. The car fleet will have the same speed as the slowest car in the fleet.

If a car catches up to a car fleet right at the destination point, it will still be considered as one car fleet.

Return the number of car fleets that will arrive at the destination.

**Example 1:**
\`\`\`
Input: target = 12, position = [10,8,0,5,3], speed = [2,4,1,1,3]
Output: 3
\`\`\`
Explanation: the cars starting at 10 and 8 become a fleet, meeting each other at 12. The car starting at 0 doesn't catch up to any other car, so it's a fleet by itself. The cars starting at 5 and 3 become a fleet, meeting each other at 6.

**Example 2:**
\`\`\`
Input: target = 10, position = [3], speed = [3]
Output: 1
\`\`\`
Explanation: there is only one car, hence there is only one fleet.

**Example 3:**
\`\`\`
Input: target = 100, position = [0,2,4], speed = [4,2,1]
Output: 1
\`\`\`
Explanation: the cars starting at 0 (speed 4) and 2 (speed 2) become a fleet, meeting each other at 4. The fleet moves at speed 2. Then the fleet (speed 2) and the car starting at 4 (speed 1) never catch up to each other, wait — the car starting at 4 is slowest and ahead, so the faster cars behind it must slow down to its speed once they catch up, forming one large fleet.

**Constraints:**
- \`n == position.length == speed.length\`
- \`1 <= n <= 10^5\`
- \`0 <= target <= 10^6\`
- \`0 <= speed[i] <= 10^6\`
- \`0 <= position[i] < target\`
- Each value of \`position[i]\` is unique.

## Hints
- Since cars can never pass each other, it helps to process them in order from the car **closest to the target** to the car **farthest away**, because a car can only ever be blocked by (and merge into a fleet with) a car ahead of it, never behind it.
- For each car, compute the time it would take to reach the target if driving alone: \`(target - position[i]) / speed[i]\`.
- This becomes a **Monotonic Stack** problem in disguise: process cars from closest-to-target to farthest, keeping a stack of "arrival times" representing distinct fleets found so far. If the current car's arrival time is less than or equal to the time of the fleet immediately ahead of it (the top of the stack), it catches up and merges into that fleet (don't push a new entry). Otherwise, it forms its own new fleet (push its time).

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

function carFleet(target: number, position: number[], speed: number[]): number {
  // TODO
  return 0;
}
\`\`\`

## Solution: Sorting + Monotonic Stack
- time: O(n log n), dominated by sorting the cars by position
- space: O(n)

### Explanation
We first pair up each car's position and speed, then sort these pairs by position in *descending* order — so we process the car closest to the target first, then work backward toward the car farthest away. For each car, we compute how long it would take to reach the target driving alone: \`(target - position) / speed\`. We maintain a stack representing the arrival times of the distinct fleets identified so far, ordered from closest-to-target to farthest. As we process each car (in closest-to-farthest order), if this car's solo arrival time is less than or equal to the time on top of the stack, it means this car will catch up to the fleet ahead of it before (or exactly at) the target, so it merges into that fleet — we don't push a new time. Otherwise, this car will still be behind the fleet ahead when it reaches the target (it's slower or too far back to catch up), so it forms a brand new fleet — we push its own arrival time onto the stack. The final size of the stack is the number of distinct fleets.

### Walkthrough
- Pair each car's \`position[i]\` and \`speed[i]\` together, and sort the pairs by position in descending order (closest to target first).
- Initialize an empty stack representing arrival times of fleets identified so far, from closest to farthest.
- For each car (in sorted order):
  - Compute \`time = (target - position) / speed\`.
  - If the stack is empty, or \`time > stack.top()\` (this car is strictly slower than the fleet ahead and won't catch up), push \`time\` onto the stack — it's a new fleet.
  - Otherwise (\`time <= stack.top()\`), this car catches up to the fleet ahead and merges with it — do nothing (don't push).
- Return the size of the stack.

\`\`\`typescript
function carFleet(target: number, position: number[], speed: number[]): number {
  const n = position.length;
  const cars: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    cars.push([position[i], speed[i]]);
  }

  cars.sort((a, b) => b[0] - a[0]); // descending by position (closest to target first)

  const stack: number[] = [];

  for (const [pos, spd] of cars) {
    const time = (target - pos) / spd;

    if (stack.length === 0 || time > stack[stack.length - 1]) {
      stack.push(time);
    }
    // otherwise, this car merges into the fleet ahead (top of stack) — do nothing
  }

  return stack.length;
}
\`\`\`

## Solution: Sorting + Running Maximum (No Explicit Stack)
- time: O(n log n)
- space: O(n) for sorting (O(1) extra beyond that, not counting the output)

### Explanation
We can achieve the same result without maintaining an actual stack data structure, since we only ever need to compare against the *most recent* fleet's arrival time (the top of the stack) — we never need to look further back or pop multiple entries. So instead of a stack, we can just track a single running variable, \`lastFleetTime\`, representing the arrival time of the most recently formed fleet (the one closest to the target processed so far). Each car either merges into it (if its own solo time is less than or equal to \`lastFleetTime\`) or starts a new fleet and updates \`lastFleetTime\` to its own time.

### Walkthrough
- Pair and sort cars by position in descending order, same as before.
- Initialize \`fleetCount = 0\` and \`lastFleetTime = -Infinity\` (or use a sentinel indicating "no fleet yet").
- For each car (in sorted order):
  - Compute \`time = (target - position) / speed\`.
  - If \`time > lastFleetTime\`, this car forms a new fleet: increment \`fleetCount\` and update \`lastFleetTime = time\`.
  - Otherwise, it merges into the existing most-recent fleet — do nothing.
- Return \`fleetCount\`.

\`\`\`typescript
function carFleet(target: number, position: number[], speed: number[]): number {
  const n = position.length;
  const cars: [number, number][] = [];
  for (let i = 0; i < n; i++) {
    cars.push([position[i], speed[i]]);
  }

  cars.sort((a, b) => b[0] - a[0]);

  let fleetCount = 0;
  let lastFleetTime = -Infinity;

  for (const [pos, spd] of cars) {
    const time = (target - pos) / spd;

    if (time > lastFleetTime) {
      fleetCount++;
      lastFleetTime = time;
    }
  }

  return fleetCount;
}
\`\`\`
`,Ce='---\ntitle: Koko Eating Bananas\nnumber: 875\nsource: LeetCode\ncategory: Binary Search\ndifficulty: Medium\ntags: Array, Binary Search\nurl: https://leetcode.com/problems/koko-eating-bananas/\n---\n\n## Problem\nKoko loves to eat bananas. There are `n` piles of bananas, the `i`-th pile has `piles[i]` bananas. The guards have gone and will come back in `h` hours.\n\nKoko can decide her bananas-per-hour eating speed of `k`. Each hour, she chooses some pile of bananas and eats `k` bananas from that pile. If the pile has less than `k` bananas, she eats all of them instead and will not eat any more bananas during this hour.\n\nKoko likes to eat slowly but still wants to finish eating all the bananas before the guards return.\n\nReturn the minimum integer `k` such that she can eat all the bananas within `h` hours.\n\n**Example 1:**\n```\nInput: piles = [3,6,7,11], h = 8\nOutput: 4\n```\n\n**Example 2:**\n```\nInput: piles = [30,11,23,4,20], h = 5\nOutput: 30\n```\n\n**Example 3:**\n```\nInput: piles = [30,11,23,4,20], h = 6\nOutput: 23\n```\n\n**Constraints:**\n- `1 <= piles.length <= 10^4`\n- `piles.length <= h <= 10^9`\n- `1 <= piles[i] <= 10^9`\n\n## Hints\n- For a fixed eating speed `k`, you can directly compute how many hours it would take to finish all piles: for each pile, it takes `ceil(pile / k)` hours, and you sum these up across all piles.\n- As `k` increases, the total hours needed can only decrease or stay the same — this "monotonic" relationship between speed and time is exactly what allows **Binary Search on the answer** (searching over possible values of `k`, not over the array itself).\n- Binary search `k` between `1` and `max(piles)` (eating faster than the largest pile is never necessary — a single hour is always enough for any pile once `k >= max(piles)`). For each candidate `k`, check whether the total hours needed is `<= h`; shrink the search range accordingly.\n\n## Template\n\n```typescript\n// just init the function name and paramaters. dont remove!.\n\nfunction minEatingSpeed(piles: number[], h: number): number {\n  // TODO\n  return 1;\n}\n```\n\n## Solution: Binary Search on the Answer\n- time: O(n log m), where n is the number of piles and m is the maximum pile size\n- space: O(1)\n\n### Explanation\nRather than searching through the array `piles` directly, we binary search over the space of possible *eating speeds* `k`, from `1` up to `max(piles)`. For any candidate speed `k`, we can compute in O(n) time exactly how many hours Koko would need: summing `ceil(pile / k)` for every pile. This "hours needed" function is monotonically non-increasing as `k` increases (a faster speed never takes more hours), which means we can binary search for the *smallest* `k` such that the hours needed is `<= h`. If a candidate `k` works (hours needed `<= h`), we try to find an even smaller (slower) speed that still works by moving `right` down; if `k` doesn\'t work, we need to increase the speed by moving `left` up.\n\n### Walkthrough\n- Initialize `left = 1` and `right = max(piles)`.\n- While `left < right`:\n  - Compute `mid = Math.floor((left + right) / 2)` as the candidate speed.\n  - Compute `hoursNeeded` as the sum of `Math.ceil(pile / mid)` across all piles.\n  - If `hoursNeeded <= h`, this speed works; try a smaller speed by setting `right = mid`.\n  - Otherwise, this speed is too slow; increase it by setting `left = mid + 1`.\n- Once `left === right`, this is the minimum working speed. Return `left`.\n\n```typescript\nfunction minEatingSpeed(piles: number[], h: number): number {\n  const hoursNeededAt = (speed: number): number => {\n    let hours = 0;\n    for (const pile of piles) {\n      hours += Math.ceil(pile / speed);\n    }\n    return hours;\n  };\n\n  let left = 1;\n  let right = Math.max(...piles);\n\n  while (left < right) {\n    const mid = Math.floor((left + right) / 2);\n\n    if (hoursNeededAt(mid) <= h) {\n      right = mid;\n    } else {\n      left = mid + 1;\n    }\n  }\n\n  return left;\n}\n```\n\n## Solution: Linear Search on Speed (Baseline)\n- time: O(n * m), where n is the number of piles and m is the maximum pile size\n- space: O(1)\n\n### Explanation\nAs a baseline to understand why binary search is needed, we could simply try every possible speed starting from `1` upward, checking each one\'s total hours needed, and returning the first speed that works. This is correct but far too slow for large pile sizes since `m` can be up to `10^9` — it\'s included here mainly to contrast with the binary search approach and make clear why exploiting the monotonic relationship between speed and hours is essential.\n\n### Walkthrough\n- Define a helper function computing hours needed for a given speed, as before.\n- For each candidate speed `k` starting from `1` and increasing by 1:\n  - If `hoursNeededAt(k) <= h`, return `k` immediately (the first working speed found is the minimum, since hours needed only decreases as speed increases).\n\n```typescript\nfunction minEatingSpeed(piles: number[], h: number): number {\n  const hoursNeededAt = (speed: number): number => {\n    let hours = 0;\n    for (const pile of piles) {\n      hours += Math.ceil(pile / speed);\n    }\n    return hours;\n  };\n\n  const maxPile = Math.max(...piles);\n\n  for (let speed = 1; speed <= maxPile; speed++) {\n    if (hoursNeededAt(speed) <= h) {\n      return speed;\n    }\n  }\n\n  return maxPile;\n}\n```\n',we=`---
title: Time Based Key-Value Store
number: 981
source: LeetCode
category: Binary Search
difficulty: Medium
tags: Hash Table, String, Binary Search, Design
url: https://leetcode.com/problems/time-based-key-value-store/
---

## Problem
Design a time-based key-value data structure that can store multiple values for the same key at different time stamps and retrieve the key's value at a certain timestamp.

Implement the \`TimeMap\` class:
- \`TimeMap()\` initializes the object.
- \`void set(String key, String value, int timestamp)\` stores the key \`key\` with the value \`value\` at the given time \`timestamp\`.
- \`String get(String key, int timestamp)\` returns a value such that \`set\` was called previously, with \`timestamp_prev <= timestamp\`. If there are multiple such values, it returns the value associated with the largest \`timestamp_prev\`. If there are no values, it returns \`""\`.

**Example 1:**
\`\`\`
Input:
["TimeMap", "set", "get", "get", "set", "get", "get"]
[[], ["foo", "bar", 1], ["foo", 1], ["foo", 3], ["foo", "bar2", 4], ["foo", 4], ["foo", 5]]

Output:
[null, null, "bar", "bar", null, "bar2", "bar2"]
\`\`\`
Explanation:
\`\`\`
TimeMap timeMap = new TimeMap();
timeMap.set("foo", "bar", 1);  // store the key "foo" and value "bar" along with timestamp = 1.
timeMap.get("foo", 1);         // return "bar"
timeMap.get("foo", 3);         // return "bar", since there is no value corresponding to foo at timestamp 3 and timestamp 2, then the only value is at timestamp 1 is "bar".
timeMap.set("foo", "bar2", 4); // store the key "foo" and value "bar2" along with timestamp = 4.
timeMap.get("foo", 4);         // return "bar2"
timeMap.get("foo", 5);         // return "bar2"
\`\`\`

**Constraints:**
- \`1 <= key.length, value.length <= 100\`
- \`key\` and \`value\` consist of lowercase English letters and digits.
- \`1 <= timestamp <= 10^7\`
- All the timestamps \`timestamp\` of \`set\` are strictly increasing.
- At most \`2 * 10^5\` calls will be made to \`set\` and \`get\`.

## Hints
- Since \`set\` calls for the same key always come with strictly increasing timestamps, the list of \`(timestamp, value)\` pairs stored for each key is naturally already sorted by timestamp — no extra sorting needed.
- \`get(key, timestamp)\` is asking: "among all stored timestamps for this key that are \`<= timestamp\`, what's the value at the largest one?" This is a classic **Binary Search** for "the rightmost value less than or equal to a target."
- Store each key's history as an array of \`[timestamp, value]\` pairs (appended in order since timestamps only increase), and binary search that array for the given \`timestamp\` on every \`get\` call.

## Template

\`\`\`typescript
// just init the function name and paramaters. dont remove!.

class TimeMap {
  constructor() {
    // TODO
  }

  set(key: string, value: string, timestamp: number): void {
    // TODO
  }

  get(key: string, timestamp: number): string {
    // TODO
    return "";
  }
}
\`\`\`

## Solution: Hash Map of Arrays + Binary Search
- time: O(1) for \`set\`; O(log n) for \`get\`, where n is the number of values stored for that key
- space: O(n) total, where n is the total number of \`set\` calls

### Explanation
We store a Hash Map from key to an array of \`[timestamp, value]\` pairs. Since the problem guarantees that timestamps for \`set\` calls on the same key strictly increase over time, each key's array is automatically sorted by timestamp as we append to it — no sorting step is needed for \`set\`. For \`get(key, timestamp)\`, we need to find the value associated with the largest stored timestamp that is \`<= timestamp\`. Since the array is sorted by timestamp, we can binary search for this — specifically, find the rightmost timestamp in the array that doesn't exceed the query timestamp, which is a standard "find the last element \`<=\` target" binary search pattern.

### Walkthrough
**\`set(key, value, timestamp)\`:**
- If \`key\` isn't in the map yet, initialize an empty array for it.
- Append \`[timestamp, value]\` to that key's array.

**\`get(key, timestamp)\`:**
- If \`key\` isn't in the map, return \`""\`.
- Let \`entries\` be the array of \`[timestamp, value]\` pairs for \`key\`.
- Binary search \`entries\` for the rightmost entry whose timestamp is \`<= timestamp\`:
  - Initialize \`left = 0\`, \`right = entries.length - 1\`, and \`result = ""\`.
  - While \`left <= right\`:
    - Compute \`mid = Math.floor((left + right) / 2)\`.
    - If \`entries[mid][0] <= timestamp\`, this is a valid candidate — record its value as \`result\` and try to find a later (larger-timestamp) one by setting \`left = mid + 1\`.
    - Otherwise, this entry's timestamp is too large, so set \`right = mid - 1\`.
  - Return \`result\`.

\`\`\`typescript
class TimeMap {
  private store: Map<string, [number, string][]> = new Map();

  set(key: string, value: string, timestamp: number): void {
    if (!this.store.has(key)) {
      this.store.set(key, []);
    }
    this.store.get(key)!.push([timestamp, value]);
  }

  get(key: string, timestamp: number): string {
    const entries = this.store.get(key);
    if (!entries || entries.length === 0) return "";

    let left = 0;
    let right = entries.length - 1;
    let result = "";

    while (left <= right) {
      const mid = Math.floor((left + right) / 2);

      if (entries[mid][0] <= timestamp) {
        result = entries[mid][1];
        left = mid + 1;
      } else {
        right = mid - 1;
      }
    }

    return result;
  }
}
\`\`\`

## Solution: Hash Map of Arrays + Linear Scan (Baseline)
- time: O(1) for \`set\`; O(n) for \`get\`, where n is the number of values stored for that key
- space: O(n) total

### Explanation
As a simpler but slower baseline, \`get\` could scan the stored entries for the key from the most recent backward (or from the oldest forward), stopping at the first entry whose timestamp is \`<= timestamp\`. This avoids implementing binary search but degrades to O(n) per \`get\` call in the worst case, which can be too slow given the problem's constraint of up to \`2 * 10^5\` calls — it's included here mainly to highlight why the binary search version is preferable at scale.

### Walkthrough
**\`set(key, value, timestamp)\`:** same as before — append \`[timestamp, value]\` to the key's array.

**\`get(key, timestamp)\`:**
- If \`key\` isn't in the map, return \`""\`.
- Scan \`entries\` for \`key\` from the end (most recent) backward.
- Return the value of the first entry found whose timestamp is \`<= timestamp\`.
- If no such entry exists, return \`""\`.

\`\`\`typescript
class TimeMap {
  private store: Map<string, [number, string][]> = new Map();

  set(key: string, value: string, timestamp: number): void {
    if (!this.store.has(key)) {
      this.store.set(key, []);
    }
    this.store.get(key)!.push([timestamp, value]);
  }

  get(key: string, timestamp: number): string {
    const entries = this.store.get(key);
    if (!entries) return "";

    for (let i = entries.length - 1; i >= 0; i--) {
      if (entries[i][0] <= timestamp) {
        return entries[i][1];
      }
    }

    return "";
  }
}
\`\`\`
`,Te=`# Problem 1 — Two Sum

---
title: Two Sum
number: 1
source: LeetCode
category: Arrays & Hashing
difficulty: Easy
tags: Array, Hash Table, Two Pointers, Sorting
url: https://leetcode.com/problems/two-sum/description/
---

## Problem

You are given an integer array \`nums\` and an integer \`target\`. Find the indices of two different elements whose values add up to \`target\`.

The problem guarantees that exactly one valid pair exists, and the same array element cannot be used twice. The two returned indices may be in either order.

### Examples

**Example 1**

\`\`\`text
Input:
nums = [2, 7, 11, 15]
target = 9

Output:
[0, 1]

Explanation:
nums[0] + nums[1] = 2 + 7 = 9.
\`\`\`

**Example 2**

\`\`\`text
Input:
nums = [3, 2, 4]
target = 6

Output:
[1, 2]
\`\`\`

**Example 3**

\`\`\`text
Input:
nums = [3, 3]
target = 6

Output:
[0, 1]
\`\`\`

### Constraints

- \`2 <= nums.length <= 10^4\`
- \`-10^9 <= nums[i] <= 10^9\`
- \`-10^9 <= target <= 10^9\`
- Exactly one valid answer exists.

### Core Insight

For a value \`x\`, its required partner is:

\`\`\`text
needed = target - x
\`\`\`

The main question is therefore not "which pair should I try?", but:

> How quickly can I determine whether \`needed\` exists, and where it occurs?

This leads naturally from brute force to sorting/two-pointers and finally to hash-table solutions.

## Hints

- **Hint 1:** Start with the simplest solution: try every pair of indices.
- **Hint 2:** If you fix \`nums[i]\`, you only need to search for \`target - nums[i]\`.
- **Hint 3:** Searching the entire array for the partner repeatedly is expensive. Consider a data structure that gives near-constant-time lookup.
- **Hint 4:** A \`Map\` can store a value together with the index where you saw it.
- **Hint 5:** You can also sort the values and use two pointers, but remember that sorting destroys the original index positions unless you store them.

## Template

\`\`\`typescript
function solve(nums: number[], target: number): number[] {
  // TODO
  return [];
}
\`\`\`

## Solution: Brute Force

- time: \`O(n^2)\`
- space: \`O(1)\` auxiliary space

### Explanation

Check every pair \`(i, j)\` where \`i < j\`.

For each pair, calculate:

\`\`\`text
nums[i] + nums[j]
\`\`\`

If the sum equals \`target\`, return the two original indices.

This is the most direct solution. It is also an important baseline because it makes the optimization target obvious: we want to avoid repeatedly checking all remaining elements.

### Walkthrough

For:

\`\`\`text
nums = [2, 7, 11, 15]
target = 9
\`\`\`

1. Check \`2 + 7\`.
2. The result is \`9\`.
3. Return \`[0, 1]\`.

### TypeScript

\`\`\`typescript
function twoSumBruteForce(nums: number[], target: number): number[] {
  for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        return [i, j];
      }
    }
  }

  return [];
}
\`\`\`

---

## Solution: Sorting + Two Pointers

- time: \`O(n log n)\`
- space: \`O(n)\` because we preserve original indices

### Explanation

Create pairs containing both the value and its original index:

\`\`\`text
[value, originalIndex]
\`\`\`

Sort these pairs by value.

Then use two pointers:

- \`left\` starts at the smallest value.
- \`right\` starts at the largest value.

If their sum is too small, increase \`left\`.

If their sum is too large, decrease \`right\`.

If their sum equals \`target\`, return the stored original indices.

### Walkthrough

For:

\`\`\`text
nums = [3, 2, 4]
target = 6
\`\`\`

Create:

\`\`\`text
[(3, 0), (2, 1), (4, 2)]
\`\`\`

After sorting:

\`\`\`text
[(2, 1), (3, 0), (4, 2)]
\`\`\`

1. \`2 + 4 = 6\`.
2. The stored indices are \`1\` and \`2\`.
3. Return \`[1, 2]\`.

### TypeScript

\`\`\`typescript
function twoSumTwoPointers(
  nums: number[],
  target: number
): number[] {
  const items = nums.map((value, index) => ({
    value,
    index,
  }));

  items.sort((a, b) => a.value - b.value);

  let left = 0;
  let right = items.length - 1;

  while (left < right) {
    const sum = items[left].value + items[right].value;

    if (sum === target) {
      return [items[left].index, items[right].index];
    }

    if (sum < target) {
      left++;
    } else {
      right--;
    }
  }

  return [];
}
\`\`\`

---

## Solution: Two-Pass Hash Map

- time: \`O(n)\` average
- space: \`O(n)\`

### Explanation

First store every value and its index in a \`Map\`.

Then scan the array again. For each value \`x\`, calculate:

\`\`\`text
target - x
\`\`\`

If that required value is already in the map, we have found the answer.

The two-pass version separates:

1. building the lookup table;
2. performing the lookup.

This makes the logic easy to reason about.

### Walkthrough

For:

\`\`\`text
nums = [2, 7, 11, 15]
target = 9
\`\`\`

The map becomes:

\`\`\`text
2  -> 0
7  -> 1
11 -> 2
15 -> 3
\`\`\`

For \`2\`:

\`\`\`text
needed = 9 - 2 = 7
\`\`\`

\`7\` exists at index \`1\`, so return \`[0, 1]\`.

### TypeScript

\`\`\`typescript
function twoSumTwoPassMap(
  nums: number[],
  target: number
): number[] {
  const indexByValue = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    indexByValue.set(nums[i], i);
  }

  for (let i = 0; i < nums.length; i++) {
    const needed = target - nums[i];
    const partnerIndex = indexByValue.get(needed);

    if (
      partnerIndex !== undefined &&
      partnerIndex !== i
    ) {
      return [i, partnerIndex];
    }
  }

  return [];
}
\`\`\`

---

## Solution: One-Pass Hash Map

- time: \`O(n)\` average
- space: \`O(n)\`

### Explanation

We can improve the two-pass solution by combining the lookup and insertion into one scan.

At index \`i\`:

1. Compute \`needed = target - nums[i]\`.
2. Check whether \`needed\` has already appeared.
3. If yes, return the previous index and \`i\`.
4. Otherwise store \`nums[i] -> i\`.

The crucial detail is that we check before inserting the current element. This guarantees that we never use the same array position twice.

### Walkthrough

For:

\`\`\`text
nums = [3, 3]
target = 6
\`\`\`

- At index \`0\`, needed is \`3\`. It is not in the map. Store \`3 -> 0\`.
- At index \`1\`, needed is \`3\`. It is already in the map at index \`0\`.
- Return \`[0, 1]\`.

### TypeScript

\`\`\`typescript
function twoSumOnePassMap(
  nums: number[],
  target: number
): number[] {
  const indexByValue = new Map<number, number>();

  for (let i = 0; i < nums.length; i++) {
    const needed = target - nums[i];

    if (indexByValue.has(needed)) {
      return [indexByValue.get(needed)!, i];
    }

    indexByValue.set(nums[i], i);
  }

  return [];
}
\`\`\`

### Approach Comparison

| Approach | Time | Space | Main Idea |
|---|---:|---:|---|
| Brute Force | \`O(n^2)\` | \`O(1)\` | Try every pair |
| Sorting + Two Pointers | \`O(n log n)\` | \`O(n)\` | Sort values while preserving indices |
| Two-Pass Map | \`O(n)\` avg. | \`O(n)\` | Build lookup, then search |
| One-Pass Map | \`O(n)\` avg. | \`O(n)\` | Lookup and insert in one scan |

---
`;function Ee(e){let t=e.match(/^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/);if(!t)return{meta:{},body:e};let[,n,r]=t,i={},a=n.split(`
`),o=null;for(let e of a){let t=e.match(/^\s*-\s+(.*)$/);if(t&&o){let e=i[o],n=Array.isArray(e)?e:[];n.push(t[1].trim()),i[o]=n;continue}let n=e.match(/^([A-Za-z0-9_]+):\s*(.*)$/);if(n){let[,e,t]=n;o=e,i[e]=t.trim()===``?[]:t.includes(`,`)?t.split(`,`).map(e=>e.trim()).filter(Boolean):t.trim()}}return{meta:i,body:r}}function A(e){let t=e.trim();return t.startsWith(`## `)||t.startsWith(`### `)||/^```/.test(t)}function j(e){let t=e.split(`
`),n=[],r=null;for(let e of t){let t=e.match(/^##\s+(.*)$/);t?(r&&n.push(r),r={title:t[1].trim(),lines:[]}):r&&r.lines.push(e)}return r&&n.push(r),n}function De(e,t){let n={approach:e.replace(/^Solution:\s*/i,``).trim(),time:``,space:``,explanation:``,walkthrough:[],code:{}},r=0;for(;r<t.length;){let e=t[r].match(/^\s*-\s*(time|space)\s*:\s*(.*)$/i);if(e){let t=e[1].toLowerCase();n[t]=e[2].trim(),r++}else break}for(;r<t.length;){let e=t[r].match(/^###\s+(.*)$/),i=t[r].match(/^```(\w+)/);if(e){let i=e[1].trim().toLowerCase();r++;let a=[];for(;r<t.length&&!A(t[r]);)a.push(t[r]),r++;i===`explanation`?n.explanation=a.join(`
`).trim():i===`walkthrough`&&(n.walkthrough=a.map(e=>e.trim()).filter(e=>e.startsWith(`- `)).map(e=>e.slice(2).trim()))}else if(i){let e=i[1];r++;let a=[];for(;r<t.length&&!/^```/.test(t[r].trim());)a.push(t[r]),r++;r++,n.code[e]=a.join(`
`)}else r++}return n}function Oe(e){let t={},n=0;for(;n<e.length;){let r=e[n].match(/^```(\w+)/);if(r){let i=r[1];n++;let a=[];for(;n<e.length&&!/^```/.test(e[n].trim());)a.push(e[n]),n++;n++,t[i]=a.join(`
`)}else n++}return t}function ke(e){let t=new Map;for(let n of e){let e=String(n).trim();if(!e)continue;let r=e.toLowerCase();t.has(r)||t.set(r,e)}return Array.from(t.values()).sort((e,t)=>e.localeCompare(t))}function Ae(e,t){let n=e[t];return Array.isArray(n)?n[0]:n}function je(e,t){let n=e[t];return Array.isArray(n)?n:typeof n==`string`?[n]:[]}function Me(e,t){let{meta:n,body:r}=Ee(e),i=j(r),a=je(n,`tags`),o=Ae(n,`difficulty`)||`Easy`,s={id:Ae(n,`slug`)||t,number:parseInt(Ae(n,`number`)||``,10)||0,title:Ae(n,`title`)||`Untitled`,source:(Ae(n,`source`)||`Custom`).trim(),difficulty:[`Easy`,`Medium`,`Hard`].includes(o)?o:`Easy`,tags:ke(a),category:(Ae(n,`category`)||a[0]||`Other`).trim(),url:Ae(n,`url`)||`#`,description:``,hints:[],template:{},solutions:[]};for(let e of i)/^problem$/i.test(e.title)?s.description=e.lines.join(`
`).trim():/^hints$/i.test(e.title)?s.hints=e.lines.map(e=>e.trim()).filter(e=>e.startsWith(`- `)).map(e=>e.slice(2).trim()):/^template$/i.test(e.title)?s.template=Oe(e.lines):/^solution:/i.test(e.title)&&s.solutions.push(De(e.title,e.lines));return s}var Ne=Object.assign({"../content/problems/_template.md":y,"../content/problems/hackerrank/DFS-BFS..md":b,"../content/problems/leetcode/1-two-sum.md":x,"../content/problems/leetcode/11-container-with-most-water.md":ee,"../content/problems/leetcode/121-best-time-to-buy-and-sell-stock.md":te,"../content/problems/leetcode/125-valid-palindrome.md":ne,"../content/problems/leetcode/128-longest-consecutive-sequence.md":S,"../content/problems/leetcode/15-3sum.md":re,"../content/problems/leetcode/150-evaluate-reverse-polish-notation.md":C,"../content/problems/leetcode/153-find-minimum-in-rotated-sorted-array.md":ie,"../content/problems/leetcode/155-min-stack.md":ae,"../content/problems/leetcode/167-two-sum-ii-input-array-is-sorted.md":w,"../content/problems/leetcode/20-valid-parentheses.md":oe,"../content/problems/leetcode/217-contains-duplicate.md":T,"../content/problems/leetcode/22-generate-parentheses.md":se,"../content/problems/leetcode/238-product-of-array-except-self.md":E,"../content/problems/leetcode/239-sliding-window-maximum.md":D,"../content/problems/leetcode/242-valid-anagram.md":ce,"../content/problems/leetcode/271-encode-and-decode-strings.md":le,"../content/problems/leetcode/3-longest-substring-without-repeating-characters.md":ue,"../content/problems/leetcode/33-search-in-rotated-sorted-array.md":de,"../content/problems/leetcode/347-top-k-frequent-elements.md":fe,"../content/problems/leetcode/36-valid-sudoku.md":pe,"../content/problems/leetcode/4-median-of-two-sorted-arrays.md":me,"../content/problems/leetcode/42-trapping-rain-water.md":he,"../content/problems/leetcode/424-longest-repeating-character-replacement.md":ge,"../content/problems/leetcode/49-group-anagrams.md":_e,"../content/problems/leetcode/567-permutation-in-string.md":ve,"../content/problems/leetcode/704-binary-search.md":ye,"../content/problems/leetcode/739-daily-temperatures.md":be,"../content/problems/leetcode/74-search-a-2d-matrix.md":xe,"../content/problems/leetcode/76-minimum-window-substring.md":Se,"../content/problems/leetcode/84-largest-rectangle-in-histogram.md":O,"../content/problems/leetcode/853-car-fleet.md":k,"../content/problems/leetcode/875-koko-eating-bananas.md":Ce,"../content/problems/leetcode/981-time-based-key-value-store.md":we,"../content/problems/neetcode/fizzbuzz.md":Te});function Pe(){let e=[];for(let t in Ne){let n=t.split(`/content/problems/`)[1].split(`/`),r=n[n.length-1];if(r.startsWith(`_`))continue;let i=r.replace(/\.md$/,``),a=(n.length>1?n.slice(0,-1).join(`-`)+`-`:``)+i,o=Ne[t];e.push(Me(o,a))}return e.sort((e,t)=>(e.source+e.category+String(e.number)).localeCompare(t.source+t.category+String(t.number))),e}var Fe=o((e=>{var t=Symbol.for(`react.transitional.element`),n=Symbol.for(`react.fragment`);function r(e,n,r){var i=null;if(r!==void 0&&(i=``+r),n.key!==void 0&&(i=``+n.key),`key`in n)for(var a in r={},n)a!==`key`&&(r[a]=n[a]);else r=n;return n=r.ref,{$$typeof:t,type:e,key:i,ref:n===void 0?null:n,props:r}}e.Fragment=n,e.jsx=r,e.jsxs=r})),M=o(((e,t)=>{t.exports=Fe()}))();function Ie({size:e=16,className:t,...n}){return(0,M.jsxs)(`svg`,{width:e,height:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:t,...n,children:[(0,M.jsx)(`path`,{d:`M4 19.5v-15A2.5 2.5 0 0 1 6.5 2H20v20H6.5a2.5 2.5 0 0 1-2.5-2.5Z`}),(0,M.jsx)(`path`,{d:`M6 6h10`}),(0,M.jsx)(`path`,{d:`M6 10h10`}),(0,M.jsx)(`path`,{d:`M6 14h6`})]})}function Le({size:e=15,className:t,...n}){return(0,M.jsxs)(`svg`,{width:e,height:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:t,...n,children:[(0,M.jsx)(`circle`,{cx:`12`,cy:`12`,r:`4`}),(0,M.jsx)(`path`,{d:`M12 2v2`}),(0,M.jsx)(`path`,{d:`M12 20v2`}),(0,M.jsx)(`path`,{d:`m4.93 4.93 1.41 1.41`}),(0,M.jsx)(`path`,{d:`m17.66 17.66 1.41 1.41`}),(0,M.jsx)(`path`,{d:`M2 12h2`}),(0,M.jsx)(`path`,{d:`M20 12h2`}),(0,M.jsx)(`path`,{d:`m6.34 17.66-1.41 1.41`}),(0,M.jsx)(`path`,{d:`m19.07 4.93-1.41 1.41`})]})}function Re({size:e=15,className:t,...n}){return(0,M.jsx)(`svg`,{width:e,height:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:t,...n,children:(0,M.jsx)(`path`,{d:`M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z`})})}function ze({size:e=18,className:t,...n}){return(0,M.jsxs)(`svg`,{width:e,height:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:t,...n,children:[(0,M.jsx)(`line`,{x1:`4`,x2:`20`,y1:`12`,y2:`12`}),(0,M.jsx)(`line`,{x1:`4`,x2:`20`,y1:`6`,y2:`6`}),(0,M.jsx)(`line`,{x1:`4`,x2:`20`,y1:`18`,y2:`18`})]})}function Be({size:e=15,className:t,...n}){return(0,M.jsxs)(`svg`,{width:e,height:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:t,...n,children:[(0,M.jsx)(`path`,{d:`M18 6 6 18`}),(0,M.jsx)(`path`,{d:`m6 6 12 12`})]})}function Ve({size:e=13,className:t,...n}){return(0,M.jsx)(`svg`,{width:e,height:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:t,...n,children:(0,M.jsx)(`path`,{d:`m6 9 6 6 6-6`})})}function He({size:e=13,className:t,...n}){return(0,M.jsx)(`svg`,{width:e,height:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:t,...n,children:(0,M.jsx)(`path`,{d:`m9 18 6-6-6-6`})})}function Ue({size:e=12,className:t,...n}){return(0,M.jsxs)(`svg`,{width:e,height:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:t,...n,children:[(0,M.jsx)(`path`,{d:`M15 3h6v6`}),(0,M.jsx)(`path`,{d:`M10 14 21 3`}),(0,M.jsx)(`path`,{d:`M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`})]})}function We({size:e=12,className:t,...n}){return(0,M.jsxs)(`svg`,{width:e,height:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:t,...n,children:[(0,M.jsx)(`path`,{d:`M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z`}),(0,M.jsx)(`circle`,{cx:`7.5`,cy:`7.5`,r:`.5`,fill:`currentColor`})]})}function Ge({size:e=15,className:t,...n}){return(0,M.jsxs)(`svg`,{width:e,height:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:t,...n,children:[(0,M.jsx)(`path`,{d:`M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5`}),(0,M.jsx)(`path`,{d:`M9 18h6`}),(0,M.jsx)(`path`,{d:`M10 22h4`})]})}function Ke({size:e=15,className:t,...n}){return(0,M.jsxs)(`svg`,{width:e,height:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:t,...n,children:[(0,M.jsx)(`polyline`,{points:`4 17 10 11 4 5`}),(0,M.jsx)(`line`,{x1:`12`,x2:`20`,y1:`19`,y2:`19`})]})}function qe({size:e=13,className:t,...n}){return(0,M.jsxs)(`svg`,{width:e,height:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:t,...n,children:[(0,M.jsx)(`path`,{d:`M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`}),(0,M.jsx)(`path`,{d:`M3 3v5h5`})]})}function Je({size:e=13,className:t,...n}){return(0,M.jsxs)(`svg`,{width:e,height:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:t,...n,children:[(0,M.jsx)(`circle`,{cx:`12`,cy:`12`,r:`10`}),(0,M.jsx)(`path`,{d:`M12 16v-4`}),(0,M.jsx)(`path`,{d:`M12 8h.01`})]})}function Ye({size:e=13,className:t,...n}){return(0,M.jsxs)(`svg`,{width:e,height:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:t,...n,children:[(0,M.jsx)(`circle`,{cx:`12`,cy:`12`,r:`10`}),(0,M.jsx)(`polyline`,{points:`12 6 12 12 16 14`})]})}function Xe({size:e=13,className:t,...n}){return(0,M.jsxs)(`svg`,{width:e,height:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:t,...n,children:[(0,M.jsx)(`rect`,{width:`16`,height:`16`,x:`4`,y:`4`,rx:`2`}),(0,M.jsx)(`rect`,{width:`6`,height:`6`,x:`9`,y:`9`,rx:`1`}),(0,M.jsx)(`path`,{d:`M9 1v3`}),(0,M.jsx)(`path`,{d:`M15 1v3`}),(0,M.jsx)(`path`,{d:`M9 20v3`}),(0,M.jsx)(`path`,{d:`M15 20v3`}),(0,M.jsx)(`path`,{d:`M20 9h3`}),(0,M.jsx)(`path`,{d:`M20 14h3`}),(0,M.jsx)(`path`,{d:`M1 9h3`}),(0,M.jsx)(`path`,{d:`M1 14h3`})]})}function Ze({size:e=14,className:t,...n}){return(0,M.jsxs)(`svg`,{width:e,height:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:t,...n,children:[(0,M.jsx)(`rect`,{width:`18`,height:`11`,x:`3`,y:`11`,rx:`2`,ry:`2`}),(0,M.jsx)(`path`,{d:`M7 11V7a5 5 0 0 1 9.9-1`})]})}function Qe({size:e=14,className:t,...n}){return(0,M.jsxs)(`svg`,{width:e,height:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:t,...n,children:[(0,M.jsx)(`path`,{d:`M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z`}),(0,M.jsx)(`path`,{d:`M20 3v4`}),(0,M.jsx)(`path`,{d:`M22 5h-4`})]})}function $e({size:e=13,className:t,...n}){return(0,M.jsxs)(`svg`,{width:e,height:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:t,...n,children:[(0,M.jsx)(`rect`,{width:`14`,height:`14`,x:`8`,y:`8`,rx:`2`,ry:`2`}),(0,M.jsx)(`path`,{d:`M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2`})]})}function et({size:e=13,className:t,...n}){return(0,M.jsx)(`svg`,{width:e,height:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2.5`,strokeLinecap:`round`,strokeLinejoin:`round`,className:t,...n,children:(0,M.jsx)(`polyline`,{points:`20 6 9 17 4 12`})})}function tt({size:e=13,className:t,...n}){return(0,M.jsx)(`svg`,{width:e,height:e,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,strokeLinejoin:`round`,className:t,...n,children:(0,M.jsx)(`path`,{d:`M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z`})})}var nt=[`Easy`,`Medium`,`Hard`];function rt(e){let t={};return e.forEach(e=>{let n=e.source.toLowerCase();t[n]||(t[n]={label:e.source,categories:{}});let r=e.category.toLowerCase(),i=t[n];i.categories[r]||(i.categories[r]={label:e.category,items:[]}),i.categories[r].items.push(e)}),t}function it({problems:e,activeDifficulties:t,onToggleDifficulty:n,currentProblem:r,onSelectProblem:i,collapsedGroups:a,onToggleGroup:o,theme:s,onToggleTheme:c,mobileOpen:l,onCloseMobile:u}){let d=rt(e),f=Object.keys(d).sort((e,t)=>d[e].label.localeCompare(d[t].label));return(0,M.jsxs)(`div`,{className:`sidebar`+(l?` mobile-open`:``),children:[(0,M.jsxs)(`div`,{className:`brand`,children:[(0,M.jsxs)(`span`,{className:`brand-title`,children:[(0,M.jsx)(Ie,{size:16,className:`brand-icon`}),(0,M.jsx)(`b`,{children:`code-notebook`}),(0,M.jsx)(`span`,{className:`brand-subtitle`,children:`/ problems`})]}),(0,M.jsxs)(`span`,{className:`brand-actions`,children:[(0,M.jsx)(`button`,{className:`theme-btn`,onClick:c,title:s===`dark`?`Switch to light mode`:`Switch to dark mode`,"aria-label":s===`dark`?`Switch to light mode`:`Switch to dark mode`,children:s===`dark`?(0,M.jsx)(Le,{size:15}):(0,M.jsx)(Re,{size:15})}),(0,M.jsx)(`button`,{className:`theme-btn mobile-close-btn`,onClick:u,title:`Close menu`,"aria-label":`Close menu`,children:(0,M.jsx)(Be,{size:15})})]})]}),(0,M.jsx)(`div`,{className:`filters`,children:nt.map(e=>(0,M.jsx)(`button`,{type:`button`,className:`chip`+(t.has(e)?` active`:``),"data-d":e,onClick:()=>n(e),children:e},e))}),(0,M.jsx)(`div`,{className:`toc`,children:f.map(e=>{let{label:t,categories:n}=d[e],s=a.has(e),c=Object.keys(n).sort((e,t)=>n[e].label.localeCompare(n[t].label)),l=c.reduce((e,t)=>e+n[t].items.length,0);return(0,M.jsxs)(`div`,{className:`group`+(s?` collapsed`:``),children:[(0,M.jsxs)(`div`,{className:`group-head`,onClick:()=>o(e),children:[(0,M.jsx)(`span`,{className:`group-title`,children:t}),(0,M.jsxs)(`span`,{className:`group-meta`,children:[(0,M.jsx)(`span`,{className:`group-count`,children:l}),(0,M.jsx)(`span`,{className:`chevron`,children:(0,M.jsx)(Ve,{size:12})})]})]}),!s&&(0,M.jsx)(`div`,{className:`group-items`,children:c.map(t=>{let{label:s,items:c}=n[t],l=e+`::`+t,u=a.has(l);return(0,M.jsxs)(`div`,{className:`subgroup`+(u?` collapsed`:``),children:[(0,M.jsxs)(`div`,{className:`subgroup-head`,onClick:()=>o(l),children:[(0,M.jsxs)(`span`,{className:`subgroup-title`,children:[(0,M.jsx)(tt,{size:12,className:`cat-icon`}),s]}),(0,M.jsxs)(`span`,{className:`subgroup-meta`,children:[(0,M.jsx)(`span`,{className:`group-count`,children:c.length}),(0,M.jsx)(`span`,{className:`chevron`,children:(0,M.jsx)(Ve,{size:11})})]})]}),!u&&(0,M.jsx)(`div`,{className:`subgroup-items`,children:c.map(e=>(0,M.jsxs)(`div`,{className:`item`+(e.id===r?.id?` active`:``),onClick:()=>i(e),children:[(0,M.jsx)(`span`,{className:`dot `+e.difficulty}),(0,M.jsx)(`span`,{className:`num`,children:String(e.number).padStart(2,`0`)}),(0,M.jsx)(`span`,{children:e.title})]},e.id))})]},l)})})]},e)})})]})}function at(){return{async:!1,breaks:!1,extensions:null,gfm:!0,hooks:null,pedantic:!1,renderer:null,silent:!1,tokenizer:null,walkTokens:null}}var ot=at();function st(e){ot=e}var ct={exec:()=>null};function lt(e){let t=[];return n=>{let r=Math.max(0,Math.min(3,n-1)),i=t[r];return i||(i=e(r),t[r]=i),i}}function N(e,t=``){let n=typeof e==`string`?e:e.source,r={replace:(e,t)=>{let i=typeof t==`string`?t:t.source;return i=i.replace(P.caret,`$1`),n=n.replace(e,i),r},getRegex:()=>new RegExp(n,t)};return r}var ut=((e=``)=>{try{return!!RegExp(`(?<=1)(?<!1)`+e)}catch{return!1}})(),dt=`^ *([^\\n ].*)\\n {0,3}((?:\\| *)?:?-+:? *(?:\\| *:?-+:? *)*(?:\\| *)?)`,P={codeRemoveIndent:/^(?: {0,3}\t| {1,4})/gm,listInterruptsParagraph:/^ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/,outputLinkReplace:/\\([\[\]])/g,indentCodeCompensation:/^(\s+)(?:```)/,beginningSpace:/^\s+/,endingHash:/#$/,startingSpaceChar:/^ /,endingSpaceChar:/ $/,endingSpaceTabChar:/[ \t]$/,nonSpaceChar:/[^ ]/,newLineCharGlobal:/\n/g,tabCharGlobal:/\t/g,leadingSpaceTab:/^[ \t]+/,multipleSpaceGlobal:/\s+/g,blankLine:/^[ \t]*$/,doubleBlankLine:/\n[ \t]*\n[ \t]*$/,textIndentedContinuation:/^(?:\n(?: {4}| {0,3}\t)[ \t]*[^ \t\n][^\n]*)+/,blockquoteStart:/^ {0,3}>/,blockquoteSetextReplace:/\n {0,3}((?:=+|-+)[ \t]*)(?=\n|$)/g,blockquoteSetextReplace2:/^ {0,3}>[ \t]?/gm,blockquoteMarkerWhitespace:/^( {0,3}>)(\t[ \t]*)/gm,blockquoteFenceOpen:/^ {0,3}(`{3,}(?=[^`]*$)|~{3,})/,blockquoteFenceClose:/^ {0,3}(`{3,}|~{3,})[ \t]*$/,blockquoteListItemStart:/^ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|$)/,nestedBlockMarker:/^ {0,3}(?:(?:[*+-]|\d{1,9}[.)])(?: |$)|> ?)/,listReplaceNesting:/^ {1,4}(?=( {4})*[^ ])/g,listIsTask:/^\[[ xX]\][ \t]+\S/,listReplaceTask:/^\[[ xX]\][ \t]+/,listTaskCheckbox:/\[[ xX]\]/,anyLine:/\n.*\n/,hrefBrackets:/^<(.*)>$/,tableHeader:RegExp(dt+`(?:\\n|$)`),tableDelimiter:/[:|]/,tableAlignChars:/^\||\| *$/g,tableRowBlankLine:/\n[ \t]*$/,tableAlignRight:/^ *-+: *$/,tableAlignCenter:/^ *:-+: *$/,tableAlignLeft:/^ *:-+ *$/,startATag:/^<a /i,endATag:/^<\/a>/i,startPreScriptTag:/^<(pre|code|kbd|script)(\s|>)/i,endPreScriptTag:/^<\/(pre|code|kbd|script)(\s|>)/i,startAngleBracket:/^</,endAngleBracket:/>$/,pedanticHrefTitle:/^([^'"]*[^\s])\s+(['"])(.*)\2/,unicodeAlphaNumeric:/[\p{L}\p{N}]/u,numericCharacterReference:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));/,numericCharacterReferenceOrAmpersand:/&#(?:(\d{1,7})|[Xx]([A-Fa-f0-9]{1,6}));|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,escapeTest:/[&<>"']/,escapeReplace:/[&<>"']/g,escapeTestNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/,escapeReplaceNoEncode:/[<>"']|&(?!(#\d{1,7}|#[Xx][a-fA-F0-9]{1,6}|\w+);)/g,caret:/(^|[^\[])\^/g,percentDecode:/%25/g,findPipe:/\|/g,splitPipe:/ \|/,slashPipe:/\\\|/g,carriageReturn:/\r\n|\r/g,spaceLine:/^ +$/gm,notSpaceStart:/^\S*/,endingNewline:/\n$/,listItemRegex:e=>RegExp(`^( {0,3}${e})((?:[	 ][^\\n]*)?(?:\\n|$))`),nextBulletRegex:lt(e=>RegExp(`^ {0,${e}}(?:[*+-]|\\d{1,9}[.)])((?:[ 	][^\\n]*)?(?:\\n|$))`)),hrRegex:lt(e=>RegExp(`^ {0,${e}}((?:-[ 	]*){3,}|(?:_[ 	]*){3,}|(?:\\*[ 	]*){3,})(?:\\n+|$)`)),fencesBeginRegex:lt(e=>RegExp(`^ {0,${e}}(?:\`\`\`|~~~)`)),headingBeginRegex:lt(e=>RegExp(`^ {0,${e}}#{1,6}(?:\\s|$)`)),pedanticHeadingBeginRegex:lt(e=>RegExp(`^ {0,${e}}#`)),htmlBeginRegex:lt(e=>RegExp(`^ {0,${e}}(?:</?(?:${vt})(?:[ \\t]+|$|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`,`i`)),blockquoteBeginRegex:lt(e=>RegExp(`^ {0,${e}}>`)),nestedContainerMarkers:/^(?: {0,3}(?:(?:[*+-]|\d{1,9}[.)])[ \t]+|>[ \t]?))+/},ft=/^(?:[ \t]*(?:\n|$))+/,pt=/^((?: {4}| {0,3}\t)[^\n]+(?:\n(?:[ \t]*(?:\n|$))*)?)+/,mt=/^ {0,3}(`{3,}(?=[^`\n]*(?:\n|$))|~{3,})([^\n]*)(?:\n|$)(?:|([\s\S]*?)(?:\n|$))(?: {0,3}(?:(?=`)\1`*|(?=~)\1~*)[ \t]*(?=\n|$)|$)/,ht=/^ {0,3}((?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/,gt=/^ {0,3}(#{1,6})(?=\s|$)(.*)(?:\n+|$)/,_t=/ {0,3}(?:[*+-]|\d{1,9}[.)])/,vt=`address|article|aside|base|basefont|blockquote|body|caption|center|col|colgroup|dd|details|dialog|dir|div|dl|dt|fieldset|figcaption|figure|footer|form|frame|frameset|h[1-6]|head|header|hr|html|iframe|legend|li|link|main|menu|menuitem|meta|nav|noframes|ol|optgroup|option|p|param|search|section|summary|table|tbody|td|tfoot|th|thead|title|tr|track|ul`,yt=N(` {0,3}(?:</?(?:tag)(?:[ \\t]+|\\n|/?>)|<(?:(?:script|pre|style|textarea)(?:[\\s>]|$)|!--)|<\\?|<![A-Za-z]|<!\\[CDATA\\[)`).replace(`tag`,vt).getRegex(),bt=/^(?!bull |blockCode|fences|blockquote|heading|html|table)((?:.|\n(?!\s*?\n|bull |fences|blockquote|heading|hr|html|table))+?)\n {0,3}(=+|-+)[ \t]*(?:\n+|$)/,xt=N(bt).replace(/bull/g,_t).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/\|table/g,``).replace(/html/g,yt).getRegex(),St=N(bt).replace(/bull/g,_t).replace(/blockCode/g,/(?: {4}| {0,3}\t)/).replace(/fences/g,/ {0,3}(?:`{3,}|~{3,})/).replace(/blockquote/g,/ {0,3}>/).replace(/heading/g,/ {0,3}#{1,6}(?:\s|$)/).replace(/hr/g,/ {0,3}(?:(?:-[\t ]*){3,}|(?:_[ \t]*){3,}|(?:\*[ \t]*){3,})(?:\n+|$)/).replace(/table/g,/ {0,3}\|?(?:[:\- ]*\|)+[\:\- ]*\n/).replace(/html/g,yt).getRegex(),Ct=/^([^\n]+(?:\n(?!hr|heading|lheading|blockquote|fences|list|html|table|[ \t]+\n)[^\n]+)*)/,wt=/^[^\n]+/,Tt=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\\n]|\n(?![ \t]*\n))+/,Et=N(/^ {0,3}\[(label)\]: *(?:\n[ \t]*)?([^<\s][^\s]*|<(?:\\.|[^\n<>\\])*>)(?:(?: +(?:\n[ \t]*)?| *\n[ \t]*)(title))? *(?:\n+|$)/).replace(`label`,Tt).replace(`title`,/(?:"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\\n]|\n(?!\n))*'|\((?:\\[\s\S]|[^()\\])*\))/).getRegex(),Dt=N(/^(bull)([ \t][^\n]*?)?(?:\n|$)/).replace(/bull/g,_t).getRegex(),Ot=/<!--(?:-?>|[\s\S]*?(?:-->|$))/,kt=N(`^ {0,3}(?:<(script|pre|style|textarea)[\\s>][\\s\\S]*?(?:</\\1>[^\\n]*\\n*|$)|comment[^\\n]*(\\n+|$)|<\\?[\\s\\S]*?(?:\\?>[^\\n]*\\n*|$)|<![A-Z][\\s\\S]*?(?:>[^\\n]*\\n*|$)|<!\\[CDATA\\[[\\s\\S]*?(?:\\]\\]>[^\\n]*\\n*|$)|</?(tag)(?:[ \\t]+|\\n|/?>|$)[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|<(?!(?:script|pre|style|textarea)(?![a-z0-9-]))([a-z][a-z0-9-]*)(?:attribute)*?[ \\t]*/?>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$)|</[a-z][a-z0-9-]*\\s*>(?=[ \\t]*(?:\\n|$))[\\s\\S]*?(?:(?:\\n[ 	]*)+\\n|$))`,`i`).replace(`comment`,Ot).replace(`tag`,vt).replace(`attribute`,/[ \t]+[a-zA-Z:_][\w.:-]*(?:[ \t]*=[ \t]*"[^"\n]*"|[ \t]*=[ \t]*'[^'\n]*'|[ \t]*=[ \t]*[^\s"'=<>`]+)?/).getRegex(),At=e=>N(Ct).replace(`hr`,ht).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`|lheading`,``).replace(`|table`,``).replace(`blockquote`,` {0,3}>`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,e).replace(`html`,yt).getRegex(),jt=At(/ {0,3}(?:[*+-]|1[.)])[ \t]+[^ \t\n]/),Mt=At(/ {0,3}(?:[*+-]|\d{1,9}[.)])(?:[ \t]|\n|$)/),Nt=/ {0,3}> ?(?:(?!blank)(paragraph)|[^\n]*)(?:\n|$)/,Pt={blockquote:N(/^(first)(?:next)*/).replace(`first`,N(Nt).replace(`blank`,/[ \t]*(?:\n|$)| {4}/).getRegex()).replace(`next`,N(Nt).replace(`blank`,/[ \t]*(?:\n|$)/).getRegex()).replace(/paragraph/g,Mt).getRegex(),code:pt,def:Et,fences:mt,heading:gt,hr:ht,html:kt,lheading:xt,list:Dt,newline:ft,paragraph:jt,table:ct,text:wt},Ft=N(dt+`(?:\\n((?:(?! *\\n|hr|heading|blockquote|code|fences|list|html).*(?:\\n|$))*)\\n*|$)`).replace(`hr`,ht).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`blockquote`,` {0,3}>`).replace(`code`,`(?: {4}| {0,3}	)[^\\n]`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,` {0,3}(?:[*+-]|1[.)])[ \\t]`).replace(`html`,yt).getRegex(),It={...Pt,lheading:St,table:Ft,paragraph:N(Ct).replace(`hr`,ht).replace(`heading`,` {0,3}#{1,6}(?:\\s|$)`).replace(`|lheading`,``).replace(`table`,P.tableHeader).replace(`blockquote`,` {0,3}>`).replace(`fences`," {0,3}(?:`{3,}(?=[^`\\n]*(?:\\n|$))|~~~)[^\\n]*(?:\\n|$)").replace(`list`,` {0,3}(?:[*+-]|1[.)])[ \\t]+[^ \\t\\n]`).replace(`html`,yt).getRegex()},Lt={...Pt,html:N(`^ *(?:comment(?: *\\n|\\s*$)|<(tag)[\\s\\S]+?</\\1>(?: *\\n{2,}|\\s*$)|<tag(?:"[^"]*"|'[^']*'|\\s[^'"/>\\s]*)*?/?>(?: *\\n{2,}|\\s*$))`).replace(`comment`,Ot).replace(/tag/g,`(?!(?:a|em|strong|small|s|cite|q|dfn|abbr|data|time|code|var|samp|kbd|sub|sup|i|b|u|mark|ruby|rt|rp|bdi|bdo|span|br|wbr|ins|del|img)\\b)\\w+(?!:|[^\\w\\s@]*@)\\b`).getRegex(),def:/^ *\[([^\]]+)\]: *<?([^\s>]+)>?(?: +(["(][^\n]+[")]))? *(?:\n+|$)/,heading:/^(#{1,6})(.*)(?:\n+|$)/,fences:ct,lheading:/^(.+?)\n {0,3}(=+|-+) *(?:\n+|$)/,paragraph:N(Ct).replace(`hr`,ht).replace(`heading`,` *#{1,6} *[^
]`).replace(`|table`,``).replace(`blockquote`,` {0,3}>`).replace(`|fences`,``).replace(`|list`,``).replace(`|html`,``).replace(`|tag`,``).replace(`lheading`,xt).getRegex()},Rt=/^\\([!"#$%&'()*+,\-./:;<=>?@\[\]\\^_`{|}~])/,zt=/^(`+)([^`]|[^`][\s\S]*?[^`])\1(?!`)/,Bt=/^( {2,}|\\)\n(?!\s*$)[ \t]*/,Vt=/^(`+|[^`])(?:(?= {2,}\n)|[\s\S]*?(?:(?=[\\<!\[`*_]|\b_|$)|[^ ](?= {2,}\n)))/,Ht=/[\p{P}\p{S}]/u,Ut=/[\s\p{P}\p{S}]/u,Wt=/[^\s\p{P}\p{S}]/u,Gt=N(/^((?![*_])punctSpace)/,`u`).replace(/punctSpace/g,Ut).getRegex(),Kt=/[\p{Pi}\p{Ps}"']/u,qt=/(?!~)[\p{P}\p{S}]/u,Jt=/(?!~)[\s\p{P}\p{S}]/u,Yt=/(?:[^\s\p{P}\p{S}]|~)/u,F=N(/link|precode-code|html/,`g`).replace(`link`,/\[(?:[^\[\]`]|(?<a>`+)[^`]+\k<a>(?!`))*?\]\((?:\\[\s\S]|[^\\\(\)]|\((?:\\[\s\S]|[^\\\(\)])*\))*\)/).replace(`precode-`,ut?"(?<!`)()":"(^^|[^`])").replace(`code`,/(?<b>`+)[^`]+\k<b>(?!`)/).replace(`html`,/<(?! )[^<>]*?>/).getRegex(),Xt=/^(?:\*+(?:((?!\*)punct)|([^\s*]))?)|^_+(?:((?!_)punct)|([^\s_]))?/,Zt=N(Xt,`u`).replace(/punct/g,Ht).getRegex(),Qt=N(Xt,`u`).replace(/punct/g,qt).getRegex(),$t=N(/^(?:\*+(?:((?!\*)(?!openQuote)punct)|([^\s*]))?)|^_+(?:((?!_)(?!openQuote)punct)|([^\s_]))?/,`u`).replace(/openQuote/g,Kt).replace(/punct/g,Ht).getRegex(),en=`^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)punctSpace(\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|notPunctSpace(\\*+)(?=notPunctSpace)`,tn=N(en,`gu`).replace(/notPunctSpace/g,Wt).replace(/punctSpace/g,Ut).replace(/punct/g,Ht).getRegex(),nn=N(en,`gu`).replace(/notPunctSpace/g,Yt).replace(/punctSpace/g,Jt).replace(/punct/g,qt).getRegex(),rn=N(`^[^_*]*?__[^_*]*?\\*[^_*]*?(?=__)|[^*]+(?=[^*])|(?!\\*)punct(\\*+)(?=[\\s]|$)|notPunctSpace(\\*+)(?!\\*)(?=punctSpace|$)|(?!\\*)[\\s](\\*+)(?=notPunctSpace)|[\\s](\\*+)(?!\\*)(?=punct)|(?!\\*)punct(\\*+)(?!\\*)(?=punct)|(?:(?!\\*)punct|notPunctSpace)(\\*+)(?!\\*)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,Wt).replace(/punctSpace/g,Ut).replace(/punct/g,Ht).getRegex(),an=N(`^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)punctSpace(_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)`,`gu`).replace(/notPunctSpace/g,Wt).replace(/punctSpace/g,Ut).replace(/punct/g,Ht).getRegex(),on=N(`^[^_*]*?\\*\\*[^_*]*?_[^_*]*?(?=\\*\\*)|[^_]+(?=[^_])|(?!_)punct(_+)(?=[\\s]|$)|notPunctSpace(_+)(?!_)(?=punctSpace|$)|(?!_)[\\s](_+)(?=notPunctSpace)|[\\s](_+)(?!_)(?=punct)|(?!_)punct(_+)(?!_)(?=punct)|(?:(?!_)punct|notPunctSpace)(_+)(?!_)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,Wt).replace(/punctSpace/g,Ut).replace(/punct/g,Ht).getRegex(),sn=N(/^~~?(?:((?!~)punct)|[^\s~])/,`u`).replace(/punct/g,Ht).getRegex(),cn=N(`^[^~]+(?=[^~])|(?!~)punct(~~?)(?=[\\s]|$)|notPunctSpace(~~?)(?!~)(?=punctSpace|$)|(?!~)punctSpace(~~?)(?=notPunctSpace)|[\\s](~~?)(?!~)(?=punct)|(?!~)punct(~~?)(?!~)(?=punct)|notPunctSpace(~~?)(?=notPunctSpace)`,`gu`).replace(/notPunctSpace/g,Wt).replace(/punctSpace/g,Ut).replace(/punct/g,Ht).getRegex(),ln=N(/\\(punct)/,`gu`).replace(/punct/g,Ht).getRegex(),un=N(/(`+)(?:[^`]|[^`][\s\S]*?[^`])\1(?!`)|`+|\\(punct)/,`gu`).replace(/punct/g,Ht).getRegex(),dn=N(/^<(scheme:[^\s\x00-\x1f<>]*|email)>/).replace(`scheme`,/[a-zA-Z][a-zA-Z0-9+.-]{1,31}/).replace(`email`,/[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+(@)[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+(?![-_])/).getRegex(),fn=N(Ot).replace(`(?:-->|$)`,`-->`).getRegex(),pn=N(`^comment|^</[a-zA-Z][a-zA-Z0-9-]*\\s*>|^<[a-zA-Z][a-zA-Z0-9-]*(?:attribute)*?\\s*/?>|^<\\?[\\s\\S]*?\\?>|^<![a-zA-Z]+\\s[\\s\\S]*?>|^<!\\[CDATA\\[[\\s\\S]*?\\]\\]>`).replace(`comment`,fn).replace(`attribute`,/\s+[a-zA-Z:_][\w.:-]*(?:\s*=\s*"[^"]*"|\s*=\s*'[^']*'|\s*=\s*[^\s"'=<>`]+)?/).getRegex(),mn=/\[(?:\\[\s\S]|[^\[\]\\])*\]/,hn=N(/(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\])|[^\[\]\\`])*?/).replace(`brackets`,mn).getRegex(),gn=/\\[^ \t\n\x00-\x1f]|\\(?=[ \t\n])|[^ \t\n\x00-\x1f\\()]/,_n=N(/\((?:char)*\)/).replace(`char`,gn).getRegex(),vn=N(/\((?:char|p1)*\)/).replace(`char`,gn).replace(`p1`,_n).getRegex(),yn=N(/\((?:char|p2)*\)/).replace(`char`,gn).replace(`p2`,vn).getRegex(),bn=N(/(?!<)(?:char|p3)+/).replace(`char`,gn).replace(`p3`,yn).getRegex(),xn=N(/^!?\[(label)\]\([ \t\n]*(href)(?:(?:[ \t]+(?:\n[ \t]*)?|\n[ \t]*)(title))?[ \t\n]*\)/).replace(`label`,hn).replace(`href`,N(/<(?:\\.|[^\n<>\\])*>|bareHref|(?=\))/).replace(`bareHref`,bn).getRegex()).replace(`title`,/"(?:\\[\s\S]|[^"\\])*"|'(?:\\[\s\S]|[^'\\])*'|\((?:\\[\s\S]|[^)\\])*\)/).getRegex(),Sn=N(/^!?\[(label)\]\[(ref)\]/).replace(`label`,hn).replace(`ref`,Tt).getRegex(),Cn=N(/^!?\[(ref)\](?:\[\])?/).replace(`ref`,Tt).getRegex(),wn=/(?!\s*\])(?:\\[\s\S]|[^\[\]\\]){1,999}/,Tn=N(/(?:[^\[\]\\`]*(?:\[(?:brackets|\\[\s\S]|[^\[\]\\])*\]|\\[\s\S]|`+(?!`)[^`]*?`+(?!`)|``+(?=\]))){0,999}?[^\[\]\\`]*?/).replace(`brackets`,mn).getRegex(),En=N(`reflink|nolink(?!\\()`,`g`).replace(`reflink`,N(/^!?\[(label)\]\[(ref)\]/).replace(`label`,Tn).replace(`ref`,wn).getRegex()).replace(`nolink`,N(/^!?\[(ref)\](?:\[\])?/).replace(`ref`,wn).getRegex()).getRegex(),Dn=/[hH][tT][tT][pP][sS]?|[fF][tT][pP]/,On=N(/(?:mailto:email|xmpp:email(?:\/[A-Za-z0-9@.]+)?)/).replace(/email/g,/[A-Za-z0-9._+-]+@[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),kn={_backpedal:ct,anyPunctuation:ln,anyPunctuationOutsideCode:un,autolink:dn,blockSkip:F,br:Bt,code:zt,del:ct,delLDelim:ct,delRDelim:ct,emStrongLDelim:Zt,emStrongRDelimAst:tn,emStrongRDelimUnd:an,escape:Rt,link:xn,nolink:Cn,punctuation:Gt,reflink:Sn,reflinkSearch:En,tag:pn,text:Vt,url:ct},An={...kn,emStrongLDelim:$t,emStrongRDelimAst:rn,emStrongRDelimUnd:on,link:N(/^!?\[(label)\]\((.*?)\)/).replace(`label`,hn).getRegex(),reflink:N(/^!?\[(label)\]\s*\[([^\]]*)\]/).replace(`label`,hn).getRegex()},jn={...kn,emStrongRDelimAst:nn,emStrongLDelim:Qt,delLDelim:sn,delRDelim:cn,url:N(/^emailProtocol|^((?:protocol):\/\/|www\.)(?:[a-zA-Z0-9\-]+\.?)+[^\s<]*|^email/).replace(`emailProtocol`,On).replace(`protocol`,Dn).replace(`email`,/[A-Za-z0-9._+-]+(@)[a-zA-Z0-9-_]+(?:\.[a-zA-Z0-9-_]*[a-zA-Z0-9])+(?![\w-])/).getRegex(),_backpedal:/(?:[^?!.,:;*_'"~()&]+|\([^)]*\)|&(?![a-zA-Z0-9]+;$)|[?!.,:;*_'"~)]+(?!$))+/,del:/^(~~?)(?=[^\s~])((?:\\[\s\S]|[^\\])*?(?:\\[\s\S]|[^\s~\\]))\1(?=[^~]|$)/,text:N(/^(?:[A-Za-z0-9.+-]+(?=@)|[^a-zA-Z0-9](?=emailProtocol)|(`+|~+|[^`~])(?:(?=[`~])|(?= {2,}\n)|(?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@)|[\s\S]*?(?:(?=[\\<!\[`*~_]|\b_|protocol:\/\/|wwwStart|$)|[^ ](?= {2,}\n)|[^a-zA-Z0-9](?=emailProtocol)|[^a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-](?=[a-zA-Z0-9.!#$%&'*+\/=?_`{\|}~-]+@))))/).replace(`protocol`,Dn).replace(/emailProtocol/g,/(?:mailto|xmpp):/).replace(`wwwStart`,ut?`(?<![^\\s*_~(])www\\.`:`www\\.`).getRegex()},Mn={...jn,br:N(Bt).replace(`{2,}`,`*`).getRegex(),text:N(jn.text).replace(`\\b_`,`\\b_| {2,}\\n`).replace(/\{2,\}/g,`*`).getRegex()},Nn={normal:Pt,gfm:It,pedantic:Lt},Pn={normal:kn,gfm:jn,breaks:Mn,pedantic:An},Fn={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},In=e=>Fn[e];function Ln(e,t){if(t){if(P.escapeTest.test(e))return e.replace(P.escapeReplace,In)}else if(P.escapeTestNoEncode.test(e))return e.replace(P.escapeReplaceNoEncode,In);return e}function Rn(e){return P.numericCharacterReference.test(e)?e.replace(P.numericCharacterReferenceOrAmpersand,(e,t,n)=>{if(t===void 0&&n===void 0)return`&amp;`;let r=t===void 0?Number.parseInt(n,16):Number.parseInt(t,10);return r===0||r>1114111||r>=55296&&r<=57343?`�`:r===38?`&amp;`:String.fromCodePoint(r)}):e}function zn(e){try{e=encodeURI(e).replace(P.percentDecode,`%`)}catch{return null}return e}function Bn(e,t){let n=e.replace(P.findPipe,(e,t,n)=>{let r=!1,i=t;for(;--i>=0&&n[i]===`\\`;)r=!r;return r?`|`:` |`}).split(P.splitPipe),r=0;if(n[0].trim()||n.shift(),n.length>0&&!n.at(-1)?.trim()&&n.pop(),t){if(n.length>t)n.splice(t);else for(;n.length<t;)n.push(``)}for(;r<n.length;r++)n[r]=n[r].trim().replace(P.slashPipe,`|`);return n}function I(e,t,n){let r=e.length;if(r===0)return``;let i=0;for(;i<r;){let a=e.charAt(r-i-1);if(a===t&&!n)i++;else if(a!==t&&n)i++;else break}return e.slice(0,r-i)}function Vn(e){let t=e.split(`
`),n=t.length-1;for(;n>=0&&P.blankLine.test(t[n]);)n--;return t.length-n<=2?e:t.slice(0,n+1).join(`
`)}function Hn(e){return e.trim().replace(P.multipleSpaceGlobal,` `).toLowerCase().toUpperCase().toLowerCase()}function Un(e,t){if(e.indexOf(t[0])===-1&&e.indexOf(t[1])===-1)return-1;let n=0;for(let r=0;r<e.length;r++)if(e[r]===`\\`)r++;else if(e[r]===t[0])n++;else if(e[r]===t[1]&&(n--,n<0))return r;return n>0?-2:-1}var Wn=new WeakMap;function Gn(e){let t={"*":-1,_:-1},n=-1,r=e.length;for(let i=0;i<r;i++){let a=e[i];if(a!==`*`&&a!==`_`&&a!==`~`)continue;let o=i===0?`
`:e[i-1],s=i+1;for(;s<r&&e[s]===a;)s++;o!==` `&&o!==`	`&&o!==`
`&&o!==`\r`&&o!==`\f`&&(a===`~`?n=i:t[a]=i),i=s-1}return{maskedSrc:e,lastPossibleEmStrongCloserIndex:t,lastPossibleDelCloserIndex:n}}function Kn(e,t){let n=Gn(t),r=Wn.get(e);r?r.push(n):Wn.set(e,[n])}function qn(e){let t=Wn.get(e);t&&(t.pop(),t.length===0&&Wn.delete(e))}function Jn(e,t,n){let r=Wn.get(e)?.at(-1);return r&&r.maskedSrc===t?r.lastPossibleEmStrongCloserIndex[n]:Gn(t).lastPossibleEmStrongCloserIndex[n]}function Yn(e,t){let n=Wn.get(e)?.at(-1);return n&&n.maskedSrc===t?n.lastPossibleDelCloserIndex:Gn(t).lastPossibleDelCloserIndex}function Xn(e,t=0){let n=t,r=``;for(let t of e)if(t===`	`){let e=4-n%4;r+=` `.repeat(e),n+=e}else r+=t,n++;return r}function Zn(e){let t,n=!1;return e.map(e=>{if(n)return e;let{depth:r,expanded:i,keptIndent:a,content:o}=Qn(e,t?.depth??1/0);if(t?.depth!==r&&(t=void 0),t){let e=P.blockquoteFenceClose.exec(o)?.[1];return!e||e[0]!==t.marker[0]||e.length<t.marker.length?a:(t=void 0,i)}if(n=P.blockquoteListItemStart.test(o),n)return e;let s=P.blockquoteFenceOpen.exec(o)?.[1];return s&&(t={marker:s,depth:r}),i}).join(`
`)}function Qn(e,t){let n=0,r=0,i=0,a=0,o=``;for(;i<t;){let t=n,s=r;for(;e[t]===` `||e[t]===`	`;)s+=$n(e[t],s),t++;if(e[t]!==`>`||s-a>3)break;o+=` `.repeat(s-r)+`>`,i++,n=t+1,r=s+1,a=e[n]===` `||e[n]===`	`?r+1:r}if(i===0)return{depth:i,expanded:e,keptIndent:e,content:e};let s=``,c=``;for(;(e[n]===` `||e[n]===`	`)&&r<a+4;){let t=$n(e[n],r);s+=` `.repeat(t),c+=r<a&&t>1?` `.repeat(t):e[n],r+=t,n++}let l=e.slice(n);return{depth:i,expanded:o+s+l,keptIndent:o+c+l,content:` `.repeat(Math.max(0,r-a))+l}}function $n(e,t){return e===`	`?4-t%4:1}function er(e,t){let n=``;for(let r=0;r<e.length;r++){if(e[r]==="`"){let i=t.inline.code.exec(e.slice(r));if(i){n+=i[0],r+=i[0].length-1;continue}}e[r]===`\\`&&(e[r+1]===`[`||e[r+1]===`]`)?(n+=e[r+1],r++):n+=e[r]}return n}function tr(e,t,n,r,i){let a=t.href,o=t.title||null,s=er(e[1],i),c=e[0].charAt(0)===`!`,l=r.state.inLink,u=r.state.linkEmitted,d=r.state.inRawBlock;r.state.inLink=!0,r.state.linkEmitted=!1;let f=r.inlineTokens(s),p=r.state.linkEmitted;if(r.state.linkEmitted=u,r.state.inLink=l,!c){if(p){r.state.inRawBlock=d;return}r.state.linkEmitted=!0}return{type:c?`image`:`link`,raw:n,href:a,title:o,text:s,tokens:f}}function nr(e,t,n){let r=e.match(n.other.indentCodeCompensation);if(r===null)return t;let i=r[1];return t.split(`
`).map(e=>{let t=e.match(n.other.beginningSpace);if(t===null)return e;let[r]=t;return e.slice(Math.min(r.length,i.length))}).join(`
`)}function rr(e,t,n,r){if(!t.includes(`<`))return!1;for(let i=0;i<t.length;i++){if(t[i]===`\\`){i++;continue}if(t[i]==="`"){let e=r.inline.code.exec(t.slice(i));if(e){i+=e[0].length-1;continue}}if(t[i]!==`<`)continue;let a=e.slice(n+i),o=r.inline.tag.exec(a)||r.inline.autolink.exec(a);if(o){if(o[0].length>t.length-i)return!0;i+=o[0].length-1}}return!1}var ir=class{options;rules;lexer;constructor(e){this.options=e||ot}space(e){let t=this.rules.block.newline.exec(e);if(t&&t[0].length>0)return{type:`space`,raw:t[0]}}code(e){let t=this.rules.block.code.exec(e);if(t){let e=this.options.pedantic?t[0]:Vn(t[0]);return{type:`code`,raw:e,codeBlockStyle:`indented`,text:e.replace(this.rules.other.codeRemoveIndent,``)}}}fences(e){let t=this.rules.block.fences.exec(e);if(t){let e=t[0],n=nr(e,t[3]||``,this.rules);return t[3]!==void 0&&(n===``||n.endsWith(`
`))&&(n+=`
`),{type:`code`,raw:e,lang:t[2]?t[2].trim().replace(this.rules.inline.anyPunctuation,`$1`):t[2],text:n}}}heading(e){let t=this.rules.block.heading.exec(e);if(t){let e=t[2].trim();if(this.rules.other.endingHash.test(e)){let t=I(e,`#`);(this.options.pedantic||!t||this.rules.other.endingSpaceTabChar.test(t))&&(e=t.trim())}return{type:`heading`,raw:I(t[0],`
`),depth:t[1].length,text:e,tokens:this.lexer.inline(e)}}}hr(e){let t=this.rules.block.hr.exec(e);if(t)return{type:`hr`,raw:I(t[0],`
`)}}blockquote(e){let t=this.rules.block.blockquote.exec(e);if(t){let e=I(t[0],`
`).split(`
`),n=``,r=``,i=[];for(;e.length>0;){let t=!1,a=[],o=0;for(;o<e.length;o++)if(this.rules.other.blockquoteStart.test(e[o]))a.push(e[o]),t=!0;else if(!t)a.push(e[o]);else break;e=e.slice(o);let s=a.join(`
`),c=(this.lexer.state.top&&!this.lexer.state.inBlockquote&&s.includes(`	`)?Zn(a):s).replace(this.rules.other.blockquoteMarkerWhitespace,(e,t,n)=>n.startsWith(` `)?t+` `+n.slice(1):t+Xn(n,t.length)).replace(this.rules.other.blockquoteSetextReplace,`
    $1`).replace(this.rules.other.blockquoteSetextReplace2,``);n=n?`${n}
${s}`:s,r=r?`${r}
${c}`:c;let l=this.lexer.state.top,u=this.lexer.state.inBlockquote;if(this.lexer.state.top=!0,this.lexer.state.inBlockquote=!0,this.lexer.blockTokens(c,i,!0),this.lexer.state.top=l,this.lexer.state.inBlockquote=u,e.length===0)break;let d=i.at(-1);if(d?.type===`code`||d?.type===`heading`||d?.type===`hr`||d?.type===`html`||d?.type===`table`)break;if(d?.type===`blockquote`){let t=d,a=e.join(`
`),o=t.raw+`
`+a.replace(this.rules.other.blockquoteSetextReplace2,``);this.lexer.state.inBlockquote=!0;let s=this.blockquote(o);this.lexer.state.inBlockquote=u,i[i.length-1]=s;let c=o.substring(s.raw.length).replace(/^\n/,``),l=c?c.split(`
`).length:0,f=l?e.slice(0,-l):e;if(f.length>0&&(n=`${n}
${f.join(`
`)}`),r=r.substring(0,r.length-t.text.length)+s.text,e=e.slice(f.length),e.length>0&&this.rules.other.blockquoteStart.test(e[0]))continue;break}if(d?.type===`list`){let t=d,a=t.raw+`
`+e.join(`
`),o=this.list(a);i[i.length-1]=o;let s=o.raw.length>t.raw.length?a.slice(t.raw.length+1,o.raw.length).split(`
`).length:0;if(s>0){let t=e.slice(0,s).join(`
`);n=`${n}
${t}`,r=`${r}
${t}`}if(e=e.slice(s),e.length>0&&!this.rules.other.blockquoteStart.test(e[0]))break}}return{type:`blockquote`,raw:n,tokens:i,text:r}}}list(e){let t=this.rules.block.list.exec(e);if(t){if(!this.options.pedantic&&this.lexer.state.lastToken?.type===`text`&&!this.rules.other.listInterruptsParagraph.test(e))return;let n=e,r=()=>n.length-e.length,i=t[1].trim(),a=i.length>1,o={type:`list`,raw:``,ordered:a,start:a?+i.slice(0,-1):``,loose:!1,items:[]};i=a?`\\d{1,9}\\${i.slice(-1)}`:`\\${i}`,this.options.pedantic&&(i=a?i:`[*+-]`);let s=this.rules.other.listItemRegex(i),c=!1;for(;e;){let i=!1,a=``;if(!(t=s.exec(e))||this.rules.block.hr.test(e))break;let l=r();e=e.substring(t[0].length);let u=t[2].split(`
`,1)[0],d=t[1].length,f=this.options.pedantic?Xn(u,d):u.replace(this.rules.other.leadingSpaceTab,e=>Xn(e,d)),p=e.split(`
`,1)[0],m=!f.trim(),h=0;if(this.options.pedantic?(h=2,a=f.trimStart()):m?h=d+1:(h=f.search(this.rules.other.nonSpaceChar),h=h>4?1:h,a=f.slice(h),h+=d),m&&this.rules.other.blankLine.test(p)&&(e=e.substring(p.length+1),i=!0),!i){let t=this.rules.other.nextBulletRegex(h),n=this.rules.other.hrRegex(h),r=this.rules.other.fencesBeginRegex(h),i=this.options.pedantic?this.rules.other.pedanticHeadingBeginRegex(h):this.rules.other.headingBeginRegex(h),o=this.rules.other.htmlBeginRegex(h),s=this.rules.other.blockquoteBeginRegex(h),c=!1;for(;e;){let l=e.split(`
`,1)[0],u;if(p=l,this.options.pedantic?(p=p.replace(this.rules.other.listReplaceNesting,`  `),u=p):u=p.replace(this.rules.other.leadingSpaceTab,e=>Xn(e)),r.test(p)||i.test(p)||o.test(p)||s.test(p)||t.test(p)||n.test(p))break;if(u.search(this.rules.other.nonSpaceChar)>=h||!p.trim())a+=`
`+u.slice(h),c=!1;else{if(m)break;let e=f;if(!this.options.pedantic&&!a.includes(`
`)&&!f.includes(`	`)){let t;for(;!n.test(e)&&(t=this.rules.other.nestedBlockMarker.exec(e));)e=e.slice(t[0].length);if(!e.trim())break}if(e.replace(this.rules.other.tabCharGlobal,`    `).search(this.rules.other.nonSpaceChar)>=4||r.test(e)||i.test(e)||o.test(e)||n.test(e))break;if(!this.options.pedantic&&!c){let e=f.replace(this.rules.other.nestedContainerMarkers,``);if(this.rules.block.fences.test(e)||this.rules.block.heading.test(e)||this.rules.block.hr.test(e))break}let t=!this.options.pedantic&&/^ {0,3}(?:=+|-+) *$/.test(p)&&this.rules.block.lheading.test(`${f}
${p}`)?`    ${u.replace(/^ {0,3}/,``)}`:p;a+=`
`+t,c=!0}m=!p.trim(),e=e.substring(l.length+1),f=u.slice(h)}}let g=n.slice(l,r());o.loose||(c?o.loose=!0:this.rules.other.doubleBlankLine.test(g)&&(c=!0)),o.items.push({type:`list_item`,raw:g,task:!!this.options.gfm&&this.rules.other.listIsTask.test(a),loose:!1,text:a,tokens:[]})}let l=o.items.at(-1);if(l)l.raw=l.raw.trimEnd(),l.text=l.text.trimEnd();else return;o.raw=n.slice(0,r()).trimEnd();let u=[];for(let e of o.items)if(this.lexer.state.top=!1,u.push(this.lexer.inlineQueue.length),e.tokens=this.lexer.blockTokens(e.text,[]),!o.loose){let t=e.tokens.filter(e=>e.type===`space`);o.loose=t.length>0&&t.some(e=>this.rules.other.anyLine.test(e.raw))}for(let e=0;e<o.items.length;e++){let t=o.items[e],n=t.tokens[0];if(t.task&&(n?.type===`text`||n?.type===`paragraph`)){t.text=t.text.replace(this.rules.other.listReplaceTask,``),n.raw=n.raw.replace(this.rules.other.listReplaceTask,``),n.text=n.text.replace(this.rules.other.listReplaceTask,``);let r=this.lexer.inlineQueue;for(let t=u[e];t<r.length;t++)if(r[t].tokens===n.tokens){r[t].src=r[t].src.replace(this.rules.other.listReplaceTask,``);break}let i=this.rules.other.listTaskCheckbox.exec(t.raw);if(i){let e={type:`checkbox`,raw:i[0]+` `,checked:i[0]!==`[ ]`};t.checked=e.checked,o.loose?t.tokens[0]&&[`paragraph`,`text`].includes(t.tokens[0].type)&&`tokens`in t.tokens[0]&&t.tokens[0].tokens?(t.tokens[0].raw=e.raw+t.tokens[0].raw,t.tokens[0].text=e.raw+t.tokens[0].text,t.tokens[0].tokens.unshift(e)):t.tokens.unshift({type:`paragraph`,raw:e.raw,text:e.raw,tokens:[e]}):t.tokens.unshift(e)}}else t.task&&=!1}if(o.loose)for(let e of o.items){e.loose=!0;for(let t of e.tokens)t.type===`text`&&(t.type=`paragraph`)}return o}}html(e){let t=this.rules.block.html.exec(e);if(t){if(this.lexer.state.lastToken?.type===`paragraph`&&!this.rules.other.htmlBeginRegex(4).test(e))return;let n=Vn(t[0]);return{type:`html`,block:!0,raw:n,pre:t[1]===`pre`||t[1]===`script`||t[1]===`style`,text:n}}}def(e){let t=this.rules.block.def.exec(e);if(t){if(!this.rules.other.startAngleBracket.test(t[2])&&Un(t[2],`()`)!==-1)return;let e=Hn(t[1]),n=t[2]?t[2].replace(this.rules.other.hrefBrackets,`$1`).replace(this.rules.inline.anyPunctuation,`$1`):``,r=t[3]?t[3].substring(1,t[3].length-1).replace(this.rules.inline.anyPunctuation,`$1`):t[3];return{type:`def`,tag:e,raw:I(t[0],`
`),href:n,title:r}}}table(e){let t,n;if(this.options.gfm&&!this.options.pedantic){let r=this.rules.other.tableHeader.exec(e);if(!r||!this.rules.other.tableDelimiter.test(r[2])||(t=Bn(r[1]),n=r[2].replace(this.rules.other.tableAlignChars,``).split(`|`),t.length!==n.length))return}let r=this.rules.block.table.exec(e);if(!r||!this.rules.other.tableDelimiter.test(r[2]))return;t??=Bn(r[1]),n??=r[2].replace(this.rules.other.tableAlignChars,``).split(`|`);let i=r[3]?.trim()?r[3].replace(this.rules.other.tableRowBlankLine,``).split(`
`):[],a={type:`table`,raw:I(r[0],`
`),header:[],align:[],rows:[]};if(t.length===n.length){for(let e of n)this.rules.other.tableAlignRight.test(e)?a.align.push(`right`):this.rules.other.tableAlignCenter.test(e)?a.align.push(`center`):this.rules.other.tableAlignLeft.test(e)?a.align.push(`left`):a.align.push(null);for(let e=0;e<t.length;e++)a.header.push({text:t[e],tokens:this.lexer.inline(t[e]),header:!0,align:a.align[e]});for(let e of i)a.rows.push(Bn(e,a.header.length).map((e,t)=>({text:e,tokens:this.lexer.inline(e),header:!1,align:a.align[t]})));return a}}lheading(e){let t=this.rules.block.lheading.exec(e);if(t){let e=t[1].trim();return{type:`heading`,raw:I(t[0],`
`),depth:t[2].charAt(0)===`=`?1:2,text:e,tokens:this.lexer.inline(e)}}}paragraph(e){let t=this.rules.block.paragraph.exec(e);if(t){let e=t[1].charAt(t[1].length-1)===`
`?t[1].slice(0,-1):t[1];return{type:`paragraph`,raw:t[0],text:e,tokens:this.lexer.inline(e)}}}text(e){let t=this.rules.block.text.exec(e);if(t){let n=t[0],r=t[0],i=this.rules.other.textIndentedContinuation.exec(e.slice(n.length));return i&&(n+=i[0],r+=i[0].replace(this.rules.other.codeRemoveIndent,``)),{type:`text`,raw:n,text:r,tokens:this.lexer.inline(r)}}}escape(e){if(e.charCodeAt(0)!==92)return;let t=this.rules.inline.escape.exec(e);if(t)return{type:`escape`,raw:t[0],text:t[1]}}tag(e){if(e.charCodeAt(0)!==60)return;let t=this.rules.inline.tag.exec(e);if(t)return!this.lexer.state.inLink&&this.rules.other.startATag.test(t[0])?this.lexer.state.inLink=!0:this.lexer.state.inLink&&this.rules.other.endATag.test(t[0])&&(this.lexer.state.inLink=!1),!this.lexer.state.inRawBlock&&this.rules.other.startPreScriptTag.test(t[0])?this.lexer.state.inRawBlock=!0:this.lexer.state.inRawBlock&&this.rules.other.endPreScriptTag.test(t[0])&&(this.lexer.state.inRawBlock=!1),{type:`html`,raw:t[0],inLink:this.lexer.state.inLink,inRawBlock:this.lexer.state.inRawBlock,block:!1,text:t[0]}}link(e){if(this.lexer.state.linkParenPossible===!1)return;let t=e.charCodeAt(0);if(t!==91&&t!==33)return;let n=this.rules.inline.link.exec(e);if(n){let t=n[0].charAt(0)===`!`?2:1;if(!this.options.pedantic&&rr(e,n[1],t,this.rules))return;let r=n[2].trim();if(!this.options.pedantic&&this.rules.other.startAngleBracket.test(r)){if(!this.rules.other.endAngleBracket.test(r))return;let e=I(r.slice(0,-1),`\\`);if((r.length-e.length)%2==0)return}else{let e=Un(n[2],`()`);if(e===-2)return;if(e>-1){let t=(n[0].indexOf(`!`)===0?5:4)+n[1].length+e;n[2]=n[2].substring(0,e),n[0]=n[0].substring(0,t).trim(),n[3]=``}}let i=I(n[0].slice(0,-1),`\\`);if((n[0].length-i.length)%2==0)return;let a=n[2],o=``;if(this.options.pedantic){let e=this.rules.other.pedanticHrefTitle.exec(a);e&&(a=e[1],o=e[3])}else o=n[3]?n[3].slice(1,-1):``;return a=a.trim(),this.rules.other.startAngleBracket.test(a)&&(a=this.options.pedantic&&!this.rules.other.endAngleBracket.test(r)?a.slice(1):a.slice(1,-1)),tr(n,{href:a&&a.replace(this.rules.inline.anyPunctuation,`$1`),title:o&&o.replace(this.rules.inline.anyPunctuation,`$1`)},n[0],this.lexer,this.rules)}}reflink(e,t){let n=e.charCodeAt(0);if(n!==91&&n!==33)return;let r;if((r=this.rules.inline.reflink.exec(e))||(r=this.rules.inline.nolink.exec(e))){let n=r[0].charAt(0)===`!`?2:1;if(!this.options.pedantic&&rr(e,r[1],n,this.rules))return;let i=t[Hn(r[2]||r[1])];if(!i){let e=r[0].charAt(0);return{type:`text`,raw:e,text:e}}return tr(r,i,r[0],this.lexer,this.rules)}}emStrong(e,t,n=``){let r=this.rules.inline.emStrongLDelim.exec(e);if(!r||!r[1]&&!r[2]&&!r[3]&&!r[4])return;let i=r[0][0],a=n===i,o=t.length-e.length,s=o;for(;!this.options.pedantic&&s>0&&t[s-1]===i;)s--;let c=[...t.slice(Math.max(0,s-2),s)].at(-1)??``,l=c===`*`||c===`_`||!!this.rules.inline.punctuation.exec(c);s<o&&(n=c);let u=s<o?l:n===`*`||n===`_`||!!this.rules.inline.punctuation.exec(n);if(r[4]&&n.match(this.rules.other.unicodeAlphaNumeric))return;let d=r[1]||r[3]||``;if(!d||!n||u){let n=[...r[0]].length-1,u,f,p=n,m=0,h=o-s+n,g=!this.options.pedantic&&!!c.trim()&&(!!d||i===`*`&&!l);if(i!==`*`&&i!==`_`)return;let _=i===`*`?this.rules.inline.emStrongRDelimAst:this.rules.inline.emStrongRDelimUnd,v=Jn(this,t,i),y=t.length-e.length+n;if(v<y)return;t=t.slice(-1*e.length+n);let b=v-y;for(_.lastIndex=0;(r=_.exec(t))!==null&&!(r.index>b);){if(u=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!u)continue;if(f=[...u].length,r[3]||r[4]){p+=f;continue}if((r[5]||r[6]||g)&&h%3&&!((h+f)%3)){if(a&&(r[5]||r[6]))break;m+=f;continue}if(p-=f,p>0)continue;f=Math.min(f,f+p+m);let t=[...r[0]][0].length,i=e.slice(0,n+r.index+t+f);if(Math.min(n,f)%2){let e=i.slice(1,-1);return{type:`em`,raw:i,text:e,tokens:this.lexer.inlineTokens(e)}}let o=i.slice(2,-2);return{type:`strong`,raw:i,text:o,tokens:this.lexer.inlineTokens(o)}}}}codespan(e){if(e.charCodeAt(0)!==96)return;let t=this.rules.inline.code.exec(e);if(t){let e=t[2].replace(this.rules.other.newLineCharGlobal,` `),n=this.rules.other.nonSpaceChar.test(e),r=this.rules.other.startingSpaceChar.test(e)&&this.rules.other.endingSpaceChar.test(e);return n&&r&&(e=e.substring(1,e.length-1)),{type:`codespan`,raw:t[0],text:e}}}br(e){let t=e.charCodeAt(0);if(t!==32&&t!==92&&t!==10)return;let n=this.rules.inline.br.exec(e);if(n)return{type:`br`,raw:n[0]}}del(e,t,n=``){if(e.charCodeAt(0)!==126)return;let r=this.rules.inline.delLDelim.exec(e);if(r&&(!r[1]||!n||this.rules.inline.punctuation.exec(n))){let n=[...r[0]].length-1,i,a,o=n,s=this.rules.inline.delRDelim,c=Yn(this,t),l=t.length-e.length+n;if(c<l)return;t=t.slice(-1*e.length+n);let u=c-l;for(s.lastIndex=0;(r=s.exec(t))!==null&&!(r.index>u);){if(i=r[1]||r[2]||r[3]||r[4]||r[5]||r[6],!i||(a=[...i].length,a!==n))continue;if(r[3]||r[4]){o+=a;continue}if(o-=a,o>0)continue;a=Math.min(a,a+o);let t=[...r[0]][0].length,s=e.slice(0,n+r.index+t+a),c=s.slice(n,-n);return{type:`del`,raw:s,text:c,tokens:this.lexer.inlineTokens(c)}}}}autolink(e){if(e.charCodeAt(0)!==60)return;let t=this.rules.inline.autolink.exec(e);if(t){let e,n;return t[2]===`@`?(e=t[1],n=`mailto:`+e):(e=t[1],n=e),{type:`link`,raw:t[0],text:e,href:n,autolink:!0,tokens:[{type:`text`,raw:e,text:e}]}}}url(e){let t;if(t=this.rules.inline.url.exec(e)){let e,n;if(t[2]===`@`)e=t[0],n=`mailto:`+e;else{let r;do r=t[0],t[0]=this.rules.inline._backpedal.exec(t[0])?.[0]??``;while(r!==t[0]);e=t[0],n=t[1]===`www.`?`http://`+t[0]:t[0]}return{type:`link`,raw:t[0],text:e,href:n,autolink:!0,tokens:[{type:`text`,raw:e,text:e}]}}}inlineText(e){let t=this.rules.inline.text.exec(e);if(t){let e=this.lexer.state.inRawBlock;return{type:`text`,raw:t[0],text:e?t[0]:Rn(t[0]),escaped:e}}}},ar=class e{tokens;options;state;inlineQueue;tokenizer;constructor(e){this.tokens=[],this.tokens.links=Object.create(null),this.options=e||ot,this.options.tokenizer=this.options.tokenizer||new ir,this.tokenizer=this.options.tokenizer,this.tokenizer.options=this.options,this.tokenizer.lexer=this,this.inlineQueue=[],this.state={inLink:!1,inRawBlock:!1,linkEmitted:!1,linkParenPossible:!0,top:!0,inBlockquote:!1};let t={other:P,block:Nn.normal,inline:Pn.normal};this.options.pedantic?(t.block=Nn.pedantic,t.inline=Pn.pedantic):this.options.gfm&&(t.block=Nn.gfm,t.inline=this.options.breaks?Pn.breaks:Pn.gfm),this.tokenizer.rules=t}static get rules(){return{block:Nn,inline:Pn}}static lex(t,n){return new e(n).lex(t)}static lexInline(t,n){return new e(n).inlineTokens(t)}lex(e){e=e.replace(P.carriageReturn,`
`),this.blockTokens(e,this.tokens);for(let e=0;e<this.inlineQueue.length;e++){let t=this.inlineQueue[e];this.state.inRawBlock=!1,this.inlineTokens(t.src,t.tokens)}return this.inlineQueue=[],this.tokens}blockTokens(e,t=[],n=!1){this.tokenizer.lexer=this;let r=this.state.lastToken;this.options.pedantic&&(e=e.replace(P.tabCharGlobal,`    `).replace(P.spaceLine,``));let i=1/0,a,o=this.options.gfm&&!this.options.pedantic&&this.tokenizer.paragraph===ir.prototype.paragraph;for(;e;){if(e.length<i)i=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}this.state.lastToken=t.at(-1);let r;if(this.options.extensions?.block?.some(n=>(r=n.call({lexer:this},e,t))?(e=e.substring(r.raw.length),t.push(r),!0):!1))continue;if(r=this.tokenizer.space(e)){e=e.substring(r.raw.length);let n=t.at(-1);r.raw.length===1&&n!==void 0?n.raw+=`
`:t.push(r);continue}if(r=this.tokenizer.code(e)){e=e.substring(r.raw.length);let n=t.at(-1);n?.type===`paragraph`||n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+r.raw,n.text+=`
`+r.text,this.inlineQueue.at(-1).src=n.text):t.push(r);continue}if((r=this.tokenizer.fences(e))||(r=this.tokenizer.heading(e))||(r=this.tokenizer.hr(e))||(r=this.tokenizer.blockquote(e))||(r=this.tokenizer.list(e))||(r=this.tokenizer.html(e))){e=e.substring(r.raw.length),t.push(r);continue}if(r=this.tokenizer.def(e)){e=e.substring(r.raw.length);let n=t.at(-1);n?.type===`paragraph`||n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+r.raw,n.text+=`
`+r.raw,this.inlineQueue.at(-1).src=n.text):(this.tokens.links[r.tag]||(this.tokens.links[r.tag]={href:r.href,title:r.title}),t.push(r));continue}if((r=this.tokenizer.table(e))||(r=this.tokenizer.lheading(e))){e=e.substring(r.raw.length),t.push(r);continue}let s=e;if(this.options.extensions?.startBlock){let t=1/0,n=e.slice(1),r;this.options.extensions.startBlock.forEach(e=>{r=e.call({lexer:this},n),typeof r==`number`&&r>=0&&(t=Math.min(t,r))}),t<1/0&&t>=0&&(s=e.substring(0,t+1))}if(this.state.top&&(r=this.tokenizer.paragraph(s))){let i=t.at(-1);(n||i===a&&o)&&i?.type===`paragraph`?(i.raw+=(i.raw.endsWith(`
`)?``:`
`)+r.raw,i.text+=`
`+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=i.text,a=i):(t.push(r),a=r),n=s.length!==e.length,e=e.substring(r.raw.length)}else if(r=this.tokenizer.text(e)){e=e.substring(r.raw.length);let n=t.at(-1);n?.type===`text`?(n.raw+=(n.raw.endsWith(`
`)?``:`
`)+r.raw,n.text+=`
`+r.text,this.inlineQueue.pop(),this.inlineQueue.at(-1).src=n.text):t.push(r)}else if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return this.state.top=!0,this.state.lastToken=r,t}inline(e,t=[]){return this.inlineQueue.push({src:e,tokens:t}),t}linkInText(e){if(!e.includes(`[`))return!1;let t=this.tokenizer.rules.inline.link;for(let n of e.matchAll(this.tokenizer.rules.inline.blockSkip))if(t.test(n[0])&&e.charAt(n.index-1)!==`!`)return!0;for(let t of e.matchAll(this.tokenizer.rules.inline.reflinkSearch)){let e=t[0],n=e.lastIndexOf(`[`);if(e.charAt(0)!==`!`&&Object.hasOwn(this.tokens.links,Hn(e.slice(n+1,-1)))&&!(n>1&&this.linkInText(e.slice(1,n-1))))return!0}return!1}inlineTokens(e,t=[]){this.tokenizer.lexer=this;let n=this.state.linkParenPossible;this.state.linkParenPossible=e.includes(`)`);try{return this.#e(e,t)}finally{this.state.linkParenPossible=n}}#e(e,t){let n=e.includes(`*`)||e.includes(`_`)||e.includes(`~`),r=n||this.options.hooks?.emStrongMask||this.tokenizer.emStrong!==ir.prototype.emStrong||this.tokenizer.del!==ir.prototype.del?this.#r(e):e;if(!n)return this.#t(e,r,t);Kn(this.tokenizer,r);try{return this.#t(e,r,t)}finally{qn(this.tokenizer)}}#t(e,t,n){let r=!1,i=``,a=1/0;for(;e;){if(e.length<a)a=e.length;else{this.infiniteLoopError(e.charCodeAt(0));break}r||(i=``),r=!1;let o;if(this.options.extensions?.inline?.some(t=>(o=t.call({lexer:this},e,n))?(e=e.substring(o.raw.length),n.push(o),!0):!1))continue;if((o=this.tokenizer.escape(e))||(o=this.tokenizer.tag(e))||(o=this.tokenizer.link(e))){e=e.substring(o.raw.length),n.push(o);continue}if(o=this.tokenizer.reflink(e,this.tokens.links)){e=e.substring(o.raw.length);let t=n.at(-1);o.type===`text`&&t?.type===`text`?(t.raw+=o.raw,t.text+=o.text):n.push(o);continue}let s=e[0];if(s===`*`||s===`_`){let a=t.length-e.length;if(Jn(this.tokenizer,t,s)<=a){let t=1;for(;t<e.length&&e.charCodeAt(t)===s.charCodeAt(0);)t++;let a=e.substring(0,t),o=n.at(-1);o?.type===`text`&&!o.escaped?(o.raw+=a,o.text+=a):n.push({type:`text`,raw:a,text:a,escaped:!1}),e=e.substring(t),i=s,r=!0;continue}}else if(s===`~`){let a=t.length-e.length;if(Yn(this.tokenizer,t)<=a){let t=1;for(;t<e.length&&e.charCodeAt(t)===126;)t++;let a=e.substring(0,t),o=n.at(-1);o?.type===`text`&&!o.escaped?(o.raw+=a,o.text+=a):n.push({type:`text`,raw:a,text:a,escaped:!1}),e=e.substring(t),i=s,r=!0;continue}}if((o=this.tokenizer.emStrong(e,t,i))||(o=this.tokenizer.codespan(e))||(o=this.tokenizer.br(e))||(o=this.tokenizer.del(e,t,i))||(o=this.tokenizer.autolink(e))||!this.state.inLink&&(o=this.tokenizer.url(e))){e=e.substring(o.raw.length),n.push(o);continue}let c=e;if(this.options.extensions?.startInline){let t=1/0,n=e.slice(1),r;this.options.extensions.startInline.forEach(e=>{r=e.call({lexer:this},n),typeof r==`number`&&r>=0&&(t=Math.min(t,r))}),t<1/0&&t>=0&&(c=e.substring(0,t+1))}if(o=this.tokenizer.inlineText(c)){e=e.substring(o.raw.length),o.raw.slice(-1)!==`_`&&(i=o.raw.slice(-1)),r=!0;let t=n.at(-1);t?.type===`text`?(t.raw+=o.raw,t.text+=o.text):n.push(o)}else if(e){this.infiniteLoopError(e.charCodeAt(0));break}}return n}#n(e){let{blockSkip:t,tag:n,autolink:r}=this.tokenizer.rules.inline,i=``,a=0,o;for(t.lastIndex=0;o=t.exec(e);){let s=o.index+(o[2]?o[2].length:0),c=o.index+o[0].length;if(e.charAt(s)===`<`){let i=e.slice(s),a=n.exec(i)||r.exec(i);if(!a){t.lastIndex=s+1;continue}c=s+a[0].length,t.lastIndex=c}i+=e.slice(a,s)+`[`+`a`.repeat(c-s-2)+`]`,a=c}return i+e.slice(a)}#r(e){let t=e;if(this.tokens.links&&e.includes(`[`)){let e=this.tokenizer.rules.inline.reflinkSearch,n=t=>{let r=t.lastIndexOf(`[`);if(!Object.hasOwn(this.tokens.links,Hn(t.slice(r+1,-1))))return t;if(r>1&&t.charAt(0)!==`!`){let i=t.slice(1,r-1);if(this.linkInText(i))return`[`+i.replace(e,n)+`][`+`a`.repeat(t.length-r-2)+`]`}return`[`+`a`.repeat(t.length-2)+`]`};t=t.replace(e,n)}return t=t.replace(this.tokenizer.rules.inline.anyPunctuationOutsideCode,(e,t,n)=>n?`+`.repeat(e.length):t?t+e.slice(t.length,-t.length).replace(/`/g,`+`)+t:e),t=this.#n(t),t=this.options.hooks?.emStrongMask?.call({lexer:this},t)??t,t}infiniteLoopError(e){let t=`Infinite loop on byte: `+e;if(this.options.silent)console.error(t);else throw Error(t)}};function or(e){return e.map(e=>e.type===`codespan`||e.type===`escape`?{...e,text:Ln(e.text,!0)}:`tokens`in e&&e.tokens?{...e,tokens:or(e.tokens)}:e)}var sr=class{options;parser;constructor(e){this.options=e||ot}space(e){return``}code({text:e,lang:t,escaped:n}){let r=(t||``).match(P.notSpaceStart)?.[0],i=e?e.replace(P.endingNewline,``)+`
`:``;return r?`<pre><code class="language-`+Ln(r)+`">`+(n?i:Ln(i,!0))+`</code></pre>
`:`<pre><code>`+(n?i:Ln(i,!0))+`</code></pre>
`}blockquote({tokens:e}){return`<blockquote>
${this.parser.parse(e)}</blockquote>
`}html({text:e}){return e}def(e){return``}heading({tokens:e,depth:t}){return`<h${t}>${this.parser.parseInline(e)}</h${t}>
`}hr(e){return`<hr>
`}list(e){let t=e.ordered,n=e.start,r=``;for(let t=0;t<e.items.length;t++){let n=e.items[t];r+=this.listitem(n)}let i=t?`ol`:`ul`,a=t&&n!==1?` start="`+n+`"`:``;return`<`+i+a+`>
`+r+`</`+i+`>
`}listitem(e){return`<li>${this.parser.parse(e.tokens)}</li>
`}checkbox({checked:e}){return`<input `+(e?`checked="" `:``)+`disabled="" type="checkbox"> `}paragraph({tokens:e}){return`<p>${this.parser.parseInline(e)}</p>
`}table(e){let t=``,n=``;for(let t=0;t<e.header.length;t++)n+=this.tablecell(e.header[t]);t+=this.tablerow({text:n});let r=``;for(let t=0;t<e.rows.length;t++){let i=e.rows[t];n=``;for(let e=0;e<i.length;e++)n+=this.tablecell(i[e]);r+=this.tablerow({text:n})}return r&&=`<tbody>${r}</tbody>`,`<table>
<thead>
`+t+`</thead>
`+r+`</table>
`}tablerow({text:e}){return`<tr>
${e}</tr>
`}tablecell(e){let t=this.parser.parseInline(e.tokens),n=e.header?`th`:`td`;return(e.align?`<${n} align="${e.align}">`:`<${n}>`)+t+`</${n}>
`}strong({tokens:e}){return`<strong>${this.parser.parseInline(e)}</strong>`}em({tokens:e}){return`<em>${this.parser.parseInline(e)}</em>`}codespan({text:e}){return`<code>${Ln(e,!0)}</code>`}br(e){return`<br>`}del({tokens:e}){return`<del>${this.parser.parseInline(e)}</del>`}link({href:e,title:t,text:n,tokens:r,autolink:i}){let a=i?Ln(n,!0):this.parser.parseInline(r),o=zn(e);if(o===null)return a;e=Ln(o,i);let s=`<a href="`+e+`"`;return t&&(s+=` title="`+Ln(t)+`"`),s+=`>`+a+`</a>`,s}image({href:e,title:t,text:n,tokens:r}){r&&(n=this.parser.parseInline(or(r),this.parser.textRenderer));let i=zn(e);if(i===null)return Ln(n);e=i;let a=`<img src="${Ln(e)}" alt="${Ln(n)}"`;return t&&(a+=` title="${Ln(t)}"`),a+=`>`,a}text(e){return`tokens`in e&&e.tokens?this.parser.parseInline(e.tokens):`escaped`in e&&e.escaped?e.text:Ln(e.text)}},cr=class{parser;strong({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}em({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}codespan({text:e}){return e}del({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}html({text:e}){return e}text({text:e}){return e}link({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}image({text:e,tokens:t}){return t?this.parser.parseInline(t,this):e}br(){return`
`}checkbox({raw:e}){return e}},lr=class e{options;renderer;textRenderer;constructor(e){this.options=e||ot,this.options.renderer=this.options.renderer||new sr,this.renderer=this.options.renderer,this.renderer.options=this.options,this.renderer.parser=this,this.textRenderer=new cr,this.textRenderer.parser=this}static parse(t,n){return new e(n).parse(t)}static parseInline(t,n){return new e(n).parseInline(t)}parse(e){this.renderer.parser=this;let t=``;for(let n=0;n<e.length;n++){let r=e[n],i=this.options.extensions?.renderers;if(i&&Object.hasOwn(i,r.type)&&i[r.type]){let e=r,n=i[e.type].call({parser:this},e);if(n!==!1||![`space`,`hr`,`heading`,`code`,`table`,`blockquote`,`list`,`checkbox`,`html`,`def`,`paragraph`,`text`].includes(e.type)){t+=n===!1?``:n??``;continue}}let a=r;switch(a.type){case`space`:t+=this.renderer.space(a);break;case`hr`:t+=this.renderer.hr(a);break;case`heading`:t+=this.renderer.heading(a);break;case`code`:t+=this.renderer.code(a);break;case`table`:t+=this.renderer.table(a);break;case`blockquote`:t+=this.renderer.blockquote(a);break;case`list`:t+=this.renderer.list(a);break;case`checkbox`:t+=this.renderer.checkbox(a);break;case`html`:t+=this.renderer.html(a);break;case`def`:t+=this.renderer.def(a);break;case`paragraph`:t+=this.renderer.paragraph(a);break;case`text`:t+=this.renderer.text(a);break;default:{let e=`Token with "`+a.type+`" type was not found.`;if(this.options.silent)return console.error(e),``;throw Error(e)}}}return t}parseInline(e,t=this.renderer){this.renderer.parser=this;let n=``;for(let r=0;r<e.length;r++){let i=e[r],a=this.options.extensions?.renderers;if(a&&Object.hasOwn(a,i.type)&&a[i.type]){let e=a[i.type].call({parser:this},i);if(e!==!1||![`escape`,`html`,`link`,`image`,`checkbox`,`strong`,`em`,`codespan`,`br`,`del`,`text`].includes(i.type)){n+=e===!1?``:e??``;continue}}let o=i;switch(o.type){case`escape`:n+=t.text(o);break;case`html`:n+=t.html(o);break;case`link`:n+=t.link(o);break;case`image`:n+=t.image(o);break;case`checkbox`:n+=t.checkbox(o);break;case`strong`:n+=t.strong(o);break;case`em`:n+=t.em(o);break;case`codespan`:n+=t.codespan(o);break;case`br`:n+=t.br(o);break;case`del`:n+=t.del(o);break;case`text`:n+=t.text(o);break;default:{let e=`Token with "`+o.type+`" type was not found.`;if(this.options.silent)return console.error(e),``;throw Error(e)}}}return n}},ur=class{options;block;constructor(e){this.options=e||ot}static passThroughHooks=new Set([`preprocess`,`postprocess`,`processAllTokens`,`emStrongMask`]);static passThroughHooksRespectAsync=new Set([`preprocess`,`postprocess`,`processAllTokens`]);preprocess(e){return e}postprocess(e){return e}processAllTokens(e){return e}emStrongMask(e){return e}provideLexer(e=this.block){return e?ar.lex:ar.lexInline}provideParser(e=this.block){return e?lr.parse:lr.parseInline}};function dr(e,t){if(Array.isArray(t))for(let n=0;n<t.length;n++)e.push(t[n]);else e.push(t)}var fr=new class{defaults=at();options=this.setOptions;parse=this.parseMarkdown(!0);parseInline=this.parseMarkdown(!1);Parser=lr;Renderer=sr;TextRenderer=cr;Lexer=ar;Tokenizer=ir;Hooks=ur;constructor(...e){this.use(...e)}walkTokens(e,t){let n=[];for(let r of e)switch(dr(n,t.call(this,r)),r.type){case`table`:{let e=r;for(let r of e.header)dr(n,this.walkTokens(r.tokens,t));for(let r of e.rows)for(let e of r)dr(n,this.walkTokens(e.tokens,t));break}case`list`:{let e=r;dr(n,this.walkTokens(e.items,t));break}default:{let e=r;this.defaults.extensions?.childTokens?.[e.type]?this.defaults.extensions.childTokens[e.type].forEach(r=>{if(e[r]){let i=e[r].flat(1/0);dr(n,this.walkTokens(i,t))}}):e.tokens&&dr(n,this.walkTokens(e.tokens,t))}}return n}use(...e){let t=this.defaults.extensions||{renderers:Object.create(null),childTokens:Object.create(null)};return e.forEach(e=>{let n={...e};if(n.async=this.defaults.async||n.async||!1,e.extensions&&(e.extensions.forEach(e=>{if(!e.name)throw Error(`extension name required`);if(`renderer`in e){let n=t.renderers[e.name];n?t.renderers[e.name]=function(...t){let r=e.renderer.apply(this,t);return r===!1&&(r=n.apply(this,t)),r}:t.renderers[e.name]=e.renderer}if(`tokenizer`in e){if(!e.level||e.level!==`block`&&e.level!==`inline`)throw Error(`extension level must be 'block' or 'inline'`);let n=t[e.level];n?n.unshift(e.tokenizer):t[e.level]=[e.tokenizer],e.start&&(e.level===`block`?t.startBlock?t.startBlock.push(e.start):t.startBlock=[e.start]:e.level===`inline`&&(t.startInline?t.startInline.push(e.start):t.startInline=[e.start]))}`childTokens`in e&&e.childTokens&&(t.childTokens[e.name]=e.childTokens)}),n.extensions=t),e.renderer){let t=this.defaults.renderer||new sr(this.defaults);for(let n in e.renderer){if(!(n in t))throw Error(`renderer '${n}' does not exist`);if([`options`,`parser`].includes(n))continue;let r=n,i=e.renderer[r],a=t[r];t[r]=(...e)=>{let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n===!1?``:n??``}}n.renderer=t}if(e.tokenizer){let t=this.defaults.tokenizer||new ir(this.defaults);for(let n in e.tokenizer){if(!(n in t))throw Error(`tokenizer '${n}' does not exist`);if([`options`,`rules`,`lexer`].includes(n))continue;let r=n,i=e.tokenizer[r],a=t[r];t[r]=(...e)=>{let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n}}n.tokenizer=t}if(e.hooks){let t=this.defaults.hooks||new ur;for(let n in e.hooks){if(!(n in t))throw Error(`hook '${n}' does not exist`);if([`options`,`block`].includes(n))continue;let r=n,i=e.hooks[r],a=t[r];t[r]=ur.passThroughHooks.has(n)?e=>{if(t.options.async&&ur.passThroughHooksRespectAsync.has(n))return(async()=>{let n=await i.call(t,e);return a.call(t,n)})();let r=i.call(t,e);return a.call(t,r)}:(...e)=>{if(t.options.async)return(async()=>{let n=await i.apply(t,e);return n===!1&&(n=await a.apply(t,e)),n})();let n=i.apply(t,e);return n===!1&&(n=a.apply(t,e)),n}}n.hooks=t}if(e.walkTokens){let t=this.defaults.walkTokens,r=e.walkTokens;n.walkTokens=function(e){let n=[];return dr(n,r.call(this,e)),t&&dr(n,t.call(this,e)),n}}this.defaults={...this.defaults,...n}}),this}setOptions(e){return this.defaults={...this.defaults,...e},this}lexer(e,t){return ar.lex(e,t??this.defaults)}parser(e,t){return lr.parse(e,t??this.defaults)}parseMarkdown(e){return(t,n)=>{let r={...n},i={...this.defaults,...r},a=this.onError(!!i.silent,!!i.async);if(this.defaults.async===!0&&r.async===!1)return a(Error(`marked(): The async option was set to true by an extension. Remove async: false from the parse options object to return a Promise.`));if(typeof t>`u`||t===null)return a(Error(`marked(): input parameter is undefined or null`));if(typeof t!=`string`)return a(Error(`marked(): input parameter is of type `+Object.prototype.toString.call(t)+`, string expected`));if(i.hooks&&(i.hooks.options=i,i.hooks.block=e),i.async)return(async()=>{let n=i.hooks?await i.hooks.preprocess(t):t,r=await(i.hooks?await i.hooks.provideLexer(e):e?ar.lex:ar.lexInline)(n,i),a=i.hooks?await i.hooks.processAllTokens(r):r;i.walkTokens&&await Promise.all(this.walkTokens(a,i.walkTokens));let o=await(i.hooks?await i.hooks.provideParser(e):e?lr.parse:lr.parseInline)(a,i);return i.hooks?await i.hooks.postprocess(o):o})().catch(a);try{i.hooks&&(t=i.hooks.preprocess(t));let n=(i.hooks?i.hooks.provideLexer(e):e?ar.lex:ar.lexInline)(t,i);i.hooks&&(n=i.hooks.processAllTokens(n)),i.walkTokens&&this.walkTokens(n,i.walkTokens);let r=(i.hooks?i.hooks.provideParser(e):e?lr.parse:lr.parseInline)(n,i);return i.hooks&&(r=i.hooks.postprocess(r)),r}catch(e){return a(e)}}}onError(e,t){return n=>{if(n.message+=`
Please report this to https://github.com/markedjs/marked.`,e){let e=`<p>An error occurred:</p><pre>`+Ln(n.message+``,!0)+`</pre>`;return t?Promise.resolve(e):e}if(t)return Promise.reject(n);throw n}}};function L(e,t){return fr.parse(e,t)}L.options=L.setOptions=function(e){return fr.setOptions(e),L.defaults=fr.defaults,st(L.defaults),L},L.getDefaults=at,L.defaults=ot,L.use=function(...e){return fr.use(...e),L.defaults=fr.defaults,st(L.defaults),L},L.walkTokens=function(e,t){return fr.walkTokens(e,t)},L.parseInline=fr.parseInline,L.Parser=lr,L.parser=lr.parse,L.Renderer=sr,L.TextRenderer=cr,L.Lexer=ar,L.lexer=ar.lex,L.Tokenizer=ir,L.Hooks=ur,L.parse=L,L.options,L.setOptions,L.walkTokens,L.parseInline,lr.parse,ar.lex,L.setOptions({breaks:!0});function pr({text:e,className:t=`prose`,style:n}){return(0,M.jsx)(`div`,{className:t,style:n,dangerouslySetInnerHTML:{__html:L.parse(e||``)}})}var mr=c(o(((e,t)=>{function n(e){return e instanceof Map?e.clear=e.delete=e.set=function(){throw Error(`map is read-only`)}:e instanceof Set&&(e.add=e.clear=e.delete=function(){throw Error(`set is read-only`)}),Object.freeze(e),Object.getOwnPropertyNames(e).forEach(t=>{let r=e[t],i=typeof r;i!==`object`&&i!==`function`||Object.isFrozen(r)||n(r)}),e}var r=class{constructor(e){e.data===void 0&&(e.data={}),this.data=e.data,this.isMatchIgnored=!1}ignoreMatch(){this.isMatchIgnored=!0}};function i(e){return e.replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#x27;`)}function a(e,...t){let n=Object.create(null);for(let t in e)n[t]=e[t];return t.forEach(function(e){for(let t in e)n[t]=e[t]}),n}var o=`</span>`,s=e=>!!e.scope,c=(e,{prefix:t})=>{if(e.startsWith(`language:`))return e.replace(`language:`,`language-`);if(e.includes(`.`)){let n=e.split(`.`);return[`${t}${n.shift()}`,...n.map((e,t)=>`${e}${`_`.repeat(t+1)}`)].join(` `)}return`${t}${e}`},l=class{constructor(e,t){this.buffer=``,this.classPrefix=t.classPrefix,e.walk(this)}addText(e){this.buffer+=i(e)}openNode(e){if(!s(e))return;let t=c(e.scope,{prefix:this.classPrefix});this.span(t)}closeNode(e){s(e)&&(this.buffer+=o)}value(){return this.buffer}span(e){this.buffer+=`<span class="${e}">`}},u=(e={})=>{let t={children:[]};return Object.assign(t,e),t},d=class e{constructor(){this.rootNode=u(),this.stack=[this.rootNode]}get top(){return this.stack[this.stack.length-1]}get root(){return this.rootNode}add(e){this.top.children.push(e)}openNode(e){let t=u({scope:e});this.add(t),this.stack.push(t)}closeNode(){if(this.stack.length>1)return this.stack.pop()}closeAllNodes(){for(;this.closeNode(););}toJSON(){return JSON.stringify(this.rootNode,null,4)}walk(e){return this.constructor._walk(e,this.rootNode)}static _walk(e,t){return typeof t==`string`?e.addText(t):t.children&&(e.openNode(t),t.children.forEach(t=>this._walk(e,t)),e.closeNode(t)),e}static _collapse(t){typeof t!=`string`&&t.children&&(t.children.every(e=>typeof e==`string`)?t.children=[t.children.join(``)]:t.children.forEach(t=>{e._collapse(t)}))}},f=class extends d{constructor(e){super(),this.options=e}addText(e){e!==``&&this.add(e)}startScope(e){this.openNode(e)}endScope(){this.closeNode()}__addSublanguage(e,t){let n=e.root;t&&(n.scope=`language:${t}`),this.add(n)}toHTML(){return new l(this,this.options).value()}finalize(){return this.closeAllNodes(),!0}};function p(e){return e?typeof e==`string`?e:e.source:null}function m(e){return _(`(?=`,e,`)`)}function h(e){return _(`(?:`,e,`)*`)}function g(e){return _(`(?:`,e,`)?`)}function _(...e){return e.map(e=>p(e)).join(``)}function v(e){let t=e[e.length-1];return typeof t==`object`&&t.constructor===Object?(e.splice(e.length-1,1),t):{}}function y(...e){return`(`+(v(e).capture?``:`?:`)+e.map(e=>p(e)).join(`|`)+`)`}function b(e){return RegExp(e.toString()+`|`).exec(``).length-1}function x(e,t){let n=e&&e.exec(t);return n&&n.index===0}var ee=new RegExp(y(/\[(?:[^\\\]]|\\.)*\]/,/\(\?<(?![=!])[^>]+>/,/\(\?'[^']+'/,/\(\??/,/\\([1-9][0-9]*)/,/\\./));function te(e,{joinWith:t}){let n=0;return e.map(e=>{n+=1;let t=n,r=p(e),i=``;for(;r.length>0;){let e=ee.exec(r);if(!e){i+=r;break}i+=r.substring(0,e.index),r=r.substring(e.index+e[0].length),e[0][0]===`\\`&&e[1]?i+=`\\`+String(Number(e[1])+t):(i+=e[0],(e[0]===`(`||/^\(\?[<']/.test(e[0]))&&n++)}return i}).map(e=>`(${e})`).join(t)}var ne=/\b\B/,S=`[a-zA-Z]\\w*`,re=`[a-zA-Z_]\\w*`,C=`\\b\\d+(\\.\\d+)?`,ie=`(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)`,ae=`\\b(0b[01]+)`,w=`!|!=|!==|%|%=|&|&&|&=|\\*|\\*=|\\+|\\+=|,|-|-=|/=|/|:|;|<<|<<=|<=|<|===|==|=|>>>=|>>=|>=|>>>|>>|>|\\?|\\[|\\{|\\(|\\^|\\^=|\\||\\|=|\\|\\||~`,oe=(e={})=>{let t=/^#![ ]*\//;return e.binary&&(e.begin=_(t,/.*\b/,e.binary,/\b.*/)),a({scope:`meta`,begin:t,end:/$/,relevance:0,"on:begin":(e,t)=>{e.index!==0&&t.ignoreMatch()}},e)},T={begin:`\\\\[\\s\\S]`,relevance:0},se={scope:`string`,begin:`'`,end:`'`,illegal:`\\n`,contains:[T]},E={scope:`string`,begin:`"`,end:`"`,illegal:`\\n`,contains:[T]},D={begin:/\b(a|an|the|are|I'm|isn't|don't|doesn't|won't|but|just|should|pretty|simply|enough|gonna|going|wtf|so|such|will|you|your|they|like|more)\b/},ce=function(e,t,n={}){let r=a({scope:`comment`,begin:e,end:t,contains:[]},n);r.contains.push({scope:`doctag`,begin:`[ ]*(?=(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):)`,end:/(TODO|FIXME|NOTE|BUG|OPTIMIZE|HACK|XXX):/,excludeBegin:!0,relevance:0});let i=y(`I`,`a`,`is`,`so`,`us`,`to`,`at`,`if`,`in`,`it`,`on`,/[A-Za-z]+['](d|ve|re|ll|t|s|n)/,/[A-Za-z]+[-][a-z]+/,/[A-Za-z][a-z]{2,}/);return r.contains.push({begin:_(/[ ]+/,`(`,i,/[.]?[:]?([.][ ]|[ ])/,`){3}`)}),r},le=ce(`//`,`$`),ue=ce(`/\\*`,`\\*/`),de=ce(`#`,`$`),fe=Object.freeze({__proto__:null,APOS_STRING_MODE:se,BACKSLASH_ESCAPE:T,BINARY_NUMBER_MODE:{scope:`number`,begin:ae,relevance:0},BINARY_NUMBER_RE:ae,COMMENT:ce,C_BLOCK_COMMENT_MODE:ue,C_LINE_COMMENT_MODE:le,C_NUMBER_MODE:{scope:`number`,begin:ie,relevance:0},C_NUMBER_RE:ie,END_SAME_AS_BEGIN:function(e){return Object.assign(e,{"on:begin":(e,t)=>{t.data._beginMatch=e[1]},"on:end":(e,t)=>{t.data._beginMatch!==e[1]&&t.ignoreMatch()}})},HASH_COMMENT_MODE:de,IDENT_RE:S,MATCH_NOTHING_RE:ne,METHOD_GUARD:{begin:`\\.\\s*[a-zA-Z_]\\w*`,relevance:0},NUMBER_MODE:{scope:`number`,begin:C,relevance:0},NUMBER_RE:C,PHRASAL_WORDS_MODE:D,QUOTE_STRING_MODE:E,REGEXP_MODE:{scope:`regexp`,begin:/\/(?=[^/\n]*\/)/,end:/\/[gimuy]*/,contains:[T,{begin:/\[/,end:/\]/,relevance:0,contains:[T]}]},RE_STARTERS_RE:w,SHEBANG:oe,TITLE_MODE:{scope:`title`,begin:S,relevance:0},UNDERSCORE_IDENT_RE:re,UNDERSCORE_TITLE_MODE:{scope:`title`,begin:re,relevance:0}});function pe(e,t){e.input[e.index-1]===`.`&&t.ignoreMatch()}function me(e,t){e.className!==void 0&&(e.scope=e.className,delete e.className)}function he(e,t){t&&e.beginKeywords&&(e.begin=`\\b(`+e.beginKeywords.split(` `).join(`|`)+`)(?!\\.)(?=\\b|\\s)`,e.__beforeBegin=pe,e.keywords=e.keywords||e.beginKeywords,delete e.beginKeywords,e.relevance===void 0&&(e.relevance=0))}function ge(e,t){Array.isArray(e.illegal)&&(e.illegal=y(...e.illegal))}function _e(e,t){if(e.match){if(e.begin||e.end)throw Error(`begin & end are not supported with match`);e.begin=e.match,delete e.match}}function ve(e,t){e.relevance===void 0&&(e.relevance=1)}var ye=(e,t)=>{if(!e.beforeMatch)return;if(e.starts)throw Error(`beforeMatch cannot be used with starts`);let n=Object.assign({},e);Object.keys(e).forEach(t=>{delete e[t]}),e.keywords=n.keywords,e.begin=_(n.beforeMatch,m(n.begin)),e.starts={relevance:0,contains:[Object.assign(n,{endsParent:!0})]},e.relevance=0,delete n.beforeMatch},be=[`of`,`and`,`for`,`in`,`not`,`or`,`if`,`then`,`parent`,`list`,`value`],xe=`keyword`;function Se(e,t,n=xe){let r=Object.create(null);return typeof e==`string`?i(n,e.split(` `)):Array.isArray(e)?i(n,e):Object.keys(e).forEach(function(n){Object.assign(r,Se(e[n],t,n))}),r;function i(e,n){t&&(n=n.map(e=>e.toLowerCase())),n.forEach(function(t){let n=t.split(`|`);r[n[0]]=[e,O(n[0],n[1])]})}}function O(e,t){return t?Number(t):+!k(e)}function k(e){return be.includes(e.toLowerCase())}var Ce={},we=e=>{console.error(e)},Te=(e,...t)=>{console.log(`WARN: ${e}`,...t)},Ee=(e,t)=>{Ce[`${e}/${t}`]||(console.log(`Deprecated as of ${e}. ${t}`),Ce[`${e}/${t}`]=!0)},A=Error();function j(e,t,{key:n}){let r=0,i=e[n],a={},o={};for(let e=1;e<=t.length;e++)o[e+r]=i[e],a[e+r]=!0,r+=b(t[e-1]);e[n]=o,e[n]._emit=a,e[n]._multi=!0}function De(e){if(Array.isArray(e.begin)){if(e.skip||e.excludeBegin||e.returnBegin)throw we(`skip, excludeBegin, returnBegin not compatible with beginScope: {}`),A;if(typeof e.beginScope!=`object`||e.beginScope===null)throw we(`beginScope must be object`),A;j(e,e.begin,{key:`beginScope`}),e.begin=te(e.begin,{joinWith:``})}}function Oe(e){if(Array.isArray(e.end)){if(e.skip||e.excludeEnd||e.returnEnd)throw we(`skip, excludeEnd, returnEnd not compatible with endScope: {}`),A;if(typeof e.endScope!=`object`||e.endScope===null)throw we(`endScope must be object`),A;j(e,e.end,{key:`endScope`}),e.end=te(e.end,{joinWith:``})}}function ke(e){e.scope&&typeof e.scope==`object`&&e.scope!==null&&(e.beginScope=e.scope,delete e.scope)}function Ae(e){ke(e),typeof e.beginScope==`string`&&(e.beginScope={_wrap:e.beginScope}),typeof e.endScope==`string`&&(e.endScope={_wrap:e.endScope}),De(e),Oe(e)}function je(e){function t(t,n){return new RegExp(p(t),`m`+(e.case_insensitive?`i`:``)+(e.unicodeRegex?`u`:``)+(n?`g`:``))}class n{constructor(){this.matchIndexes={},this.regexes=[],this.matchAt=1,this.position=0}addRule(e,t){t.position=this.position++,this.matchIndexes[this.matchAt]=t,this.regexes.push([t,e]),this.matchAt+=b(e)+1}compile(){this.regexes.length===0&&(this.exec=()=>null);let e=this.regexes.map(e=>e[1]);this.matcherRe=t(te(e,{joinWith:`|`}),!0),this.lastIndex=0}exec(e){this.matcherRe.lastIndex=this.lastIndex;let t=this.matcherRe.exec(e);if(!t)return null;let n=t.findIndex((e,t)=>t>0&&e!==void 0),r=this.matchIndexes[n];return t.splice(0,n),Object.assign(t,r)}}class r{constructor(){this.rules=[],this.multiRegexes=[],this.count=0,this.lastIndex=0,this.regexIndex=0}getMatcher(e){if(this.multiRegexes[e])return this.multiRegexes[e];let t=new n;return this.rules.slice(e).forEach(([e,n])=>t.addRule(e,n)),t.compile(),this.multiRegexes[e]=t,t}resumingScanAtSamePosition(){return this.regexIndex!==0}considerAll(){this.regexIndex=0}addRule(e,t){this.rules.push([e,t]),t.type===`begin`&&this.count++}exec(e){let t=this.getMatcher(this.regexIndex);t.lastIndex=this.lastIndex;let n=t.exec(e);if(this.resumingScanAtSamePosition()&&!(n&&n.index===this.lastIndex)){let t=this.getMatcher(0);t.lastIndex=this.lastIndex+1,n=t.exec(e)}return n&&(this.regexIndex+=n.position+1,this.regexIndex===this.count&&this.considerAll()),n}}function i(e){let t=new r;return e.contains.forEach(e=>t.addRule(e.begin,{rule:e,type:`begin`})),e.terminatorEnd&&t.addRule(e.terminatorEnd,{type:`end`}),e.illegal&&t.addRule(e.illegal,{type:`illegal`}),t}function o(n,r){let a=n;if(n.isCompiled)return a;[me,_e,Ae,ye].forEach(e=>e(n,r)),e.compilerExtensions.forEach(e=>e(n,r)),n.__beforeBegin=null,[he,ge,ve].forEach(e=>e(n,r)),n.isCompiled=!0;let s=null;return typeof n.keywords==`object`&&n.keywords.$pattern&&(n.keywords=Object.assign({},n.keywords),s=n.keywords.$pattern,delete n.keywords.$pattern),s||=/\w+/,n.keywords&&=Se(n.keywords,e.case_insensitive),a.keywordPatternRe=t(s,!0),r&&(n.begin||=/\B|\b/,a.beginRe=t(a.begin),!n.end&&!n.endsWithParent&&(n.end=/\B|\b/),n.end&&(a.endRe=t(a.end)),a.terminatorEnd=p(a.end)||``,n.endsWithParent&&r.terminatorEnd&&(a.terminatorEnd+=(n.end?`|`:``)+r.terminatorEnd)),n.illegal&&(a.illegalRe=t(n.illegal)),n.contains||=[],n.contains=[].concat(...n.contains.map(function(e){return Ne(e===`self`?n:e)})),n.contains.forEach(function(e){o(e,a)}),n.starts&&o(n.starts,r),a.matcher=i(a),a}if(e.compilerExtensions||=[],e.contains&&e.contains.includes(`self`))throw Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");return e.classNameAliases=a(e.classNameAliases||{}),o(e)}function Me(e){return e?e.endsWithParent||Me(e.starts):!1}function Ne(e){return e.variants&&!e.cachedVariants&&(e.cachedVariants=e.variants.map(function(t){return a(e,{variants:null},t)})),e.cachedVariants?e.cachedVariants:Me(e)?a(e,{starts:e.starts?a(e.starts):null}):Object.isFrozen(e)?a(e):e}var Pe=`11.12.0`,Fe=class extends Error{constructor(e,t){super(e),this.name=`HTMLInjectionError`,this.html=t}},M=i,Ie=a,Le=Symbol(`nomatch`),Re=7,ze=function(e){let t=Object.create(null),i=Object.create(null),a=[],o=!0,s=`Could not find the language '{}', did you forget to load/include a language module?`,c={disableAutodetect:!0,name:`Plain text`,contains:[]},l={ignoreUnescapedHTML:!1,throwUnescapedHTML:!1,noHighlightRe:/^(no-?highlight)$/i,languageDetectRe:/\blang(?:uage)?-([\w-]+)\b/i,classPrefix:`hljs-`,cssSelector:`pre code`,languages:null,__emitter:f};function u(e){return l.noHighlightRe.test(e)}function d(e){let t=e.className+` `;t+=e.parentNode?e.parentNode.className:``;let n=l.languageDetectRe.exec(t);if(n){let t=se(n[1]);return t||(Te(s.replace(`{}`,n[1])),Te(`Falling back to no-highlight mode for this block.`,e)),t?n[1]:`no-highlight`}return t.split(/\s+/).find(e=>u(e)||se(e))}function p(e,t,n){let r=``,i=``;typeof t==`object`?(r=e,n=t.ignoreIllegals,i=t.language):(Ee(`10.7.0`,`highlight(lang, code, ...args) has been deprecated.`),Ee(`10.7.0`,`Please use highlight(code, options) instead.
https://github.com/highlightjs/highlight.js/issues/2277`),i=e,r=t),n===void 0&&(n=!0);let a={code:r,language:i};de(`before:highlight`,a);let o=a.result?a.result:v(a.language,a.code,n);return o.code=a.code,de(`after:highlight`,o),o}function v(e,n,i,a){let c=Object.create(null);function u(e,t){return e.keywords[t]}function d(){if(!w.keywords){T.addText(E);return}let e=0;w.keywordPatternRe.lastIndex=0;let t=w.keywordPatternRe.exec(E),n=``;for(;t;){n+=E.substring(e,t.index);let r=C.case_insensitive?t[0].toLowerCase():t[0],i=u(w,r);if(i){let[e,a]=i;if(T.addText(n),n=``,c[r]=(c[r]||0)+1,c[r]<=Re&&(D+=a),e.startsWith(`_`))n+=t[0];else{let n=C.classNameAliases[e]||e;m(t[0],n)}}else n+=t[0];e=w.keywordPatternRe.lastIndex,t=w.keywordPatternRe.exec(E)}n+=E.substring(e),T.addText(n)}function f(){if(E===``)return;let e=null;if(typeof w.subLanguage==`string`){if(!t[w.subLanguage]){T.addText(E);return}e=v(w.subLanguage,E,!0,oe[w.subLanguage]),oe[w.subLanguage]=e._top}else e=ee(E,w.subLanguage.length?w.subLanguage:null);w.relevance>0&&(D+=e.relevance),T.__addSublanguage(e._emitter,e.language)}function p(){w.subLanguage==null?d():f(),E=``}function m(e,t){e!==``&&(T.startScope(t),T.addText(e),T.endScope())}function h(e,t){let n=1,r=t.length-1;for(;n<=r;){if(!e._emit[n]){n++;continue}let r=C.classNameAliases[e[n]]||e[n],i=t[n];r?m(i,r):(E=i,d(),E=``),n++}}function g(e,t){return e.scope&&typeof e.scope==`string`&&T.openNode(C.classNameAliases[e.scope]||e.scope),e.beginScope&&(e.beginScope._wrap?(m(E,C.classNameAliases[e.beginScope._wrap]||e.beginScope._wrap),E=``):e.beginScope._multi&&(h(e.beginScope,t),E=``)),w=Object.create(e,{parent:{value:w}}),w}function _(e,t,n){let i=x(e.endRe,n);if(i){if(e[`on:end`]){let n=new r(e);e[`on:end`](t,n),n.isMatchIgnored&&(i=!1)}if(i){for(;e.endsParent&&e.parent;)e=e.parent;return e}}if(e.endsWithParent)return _(e.parent,t,n)}function y(e){return w.matcher.regexIndex===0?(E+=e[0],1):(ue=!0,0)}function b(e){let t=e[0],n=e.rule,i=new r(n),a=[n.__beforeBegin,n[`on:begin`]];for(let n of a)if(n&&(n(e,i),i.isMatchIgnored))return y(t);return n.skip?E+=t:(n.excludeBegin&&(E+=t),p(),!n.returnBegin&&!n.excludeBegin&&(E=t)),g(n,e),n.returnBegin?0:t.length}function te(e){let t=e[0],r=n.substring(e.index),i=_(w,e,r);if(!i)return Le;let a=w;w.endScope&&w.endScope._wrap?(p(),m(t,w.endScope._wrap)):w.endScope&&w.endScope._multi?(p(),h(w.endScope,e)):a.skip?E+=t:(a.returnEnd||a.excludeEnd||(E+=t),p(),a.excludeEnd&&(E=t));do w.scope&&T.closeNode(),!w.skip&&!w.subLanguage&&(D+=w.relevance),w=w.parent;while(w!==i.parent);return i.starts&&g(i.starts,e),a.returnEnd?0:t.length}function ne(){let e=[];for(let t=w;t!==C;t=t.parent)t.scope&&e.unshift(t.scope);e.forEach(e=>T.openNode(e))}let S={};function re(t,r){let a=r&&r[0];if(E+=t,a==null)return p(),0;if(S.type===`begin`&&r.type===`end`&&S.index===r.index&&a===``){if(E+=n.slice(r.index,r.index+1),!o){let t=Error(`0 width match regex (${e})`);throw t.languageName=e,t.badRule=S.rule,t}return 1}if(S=r,r.type===`begin`)return b(r);if(r.type===`illegal`&&!i){let e=Error(`Illegal lexeme "`+a+`" for mode "`+(w.scope||`<unnamed>`)+`"`);throw e.mode=w,e}if(r.type===`end`){let e=te(r);if(e!==Le)return e}if(r.type===`illegal`&&a===``)return r.index===n.length||(E+=`
`),1;if(le>1e5&&le>r.index*3)throw Error(`potential infinite loop, way more iterations than matches`);return E+=a,a.length}let C=se(e);if(!C)throw we(s.replace(`{}`,e)),Error(`Unknown language: "`+e+`"`);let ie=je(C),ae=``,w=a||ie,oe={},T=new l.__emitter(l);ne();let E=``,D=0,ce=0,le=0,ue=!1;try{if(C.__emitTokens)C.__emitTokens(n,T);else{for(w.matcher.considerAll();;){le++,ue?ue=!1:w.matcher.considerAll(),w.matcher.lastIndex=ce;let e=w.matcher.exec(n);if(!e)break;let t=re(n.substring(ce,e.index),e);ce=e.index+t}re(n.substring(ce))}return T.finalize(),ae=T.toHTML(),{language:e,value:ae,relevance:D,illegal:!1,_emitter:T,_top:w}}catch(t){if(t.message&&t.message.includes(`Illegal`))return{language:e,value:M(n),illegal:!0,relevance:0,_illegalBy:{message:t.message,index:ce,context:n.slice(ce-100,ce+100),mode:t.mode,resultSoFar:ae},_emitter:T};if(o)return{language:e,value:M(n),illegal:!1,relevance:0,errorRaised:t,_emitter:T,_top:w};throw t}}function b(e){let t={value:M(e),illegal:!1,relevance:0,_top:c,_emitter:new l.__emitter(l)};return t._emitter.addText(e),t}function ee(e,n){n=n||l.languages||Object.keys(t);let r=b(e),i=n.filter(se).filter(D).map(t=>v(t,e,!1));i.unshift(r);let[a,o]=i.sort((e,t)=>{if(e.relevance!==t.relevance)return t.relevance-e.relevance;if(e.language&&t.language){if(se(e.language).supersetOf===t.language)return 1;if(se(t.language).supersetOf===e.language)return-1}return 0}),s=a;return s.secondBest=o,s}function te(e,t,n){let r=t&&i[t]||n;e.classList.add(`hljs`),e.classList.add(`language-${r}`)}function ne(e){let t=null,n=d(e);if(u(n))return;if(de(`before:highlightElement`,{el:e,language:n}),e.dataset.highlighted){console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.",e);return}if(e.children.length>0&&(l.ignoreUnescapedHTML||(console.warn(`One of your code blocks includes unescaped HTML. This is a potentially serious security risk.`),console.warn(`https://github.com/highlightjs/highlight.js/wiki/security`),console.warn(`The element with unescaped HTML:`),console.warn(e)),l.throwUnescapedHTML))throw new Fe(`One of your code blocks includes unescaped HTML.`,e.innerHTML);t=e;let r=t.textContent,i=n?p(r,{language:n,ignoreIllegals:!0}):ee(r);e.innerHTML=i.value,e.dataset.highlighted=`yes`,te(e,n,i.language),e.result={language:i.language,re:i.relevance,relevance:i.relevance},i.secondBest&&(e.secondBest={language:i.secondBest.language,relevance:i.secondBest.relevance}),de(`after:highlightElement`,{el:e,result:i,text:r})}function S(e){l=Ie(l,e)}let re=()=>{ae(),Ee(`10.6.0`,`initHighlighting() deprecated.  Use highlightAll() now.`)};function C(){ae(),Ee(`10.6.0`,`initHighlightingOnLoad() deprecated.  Use highlightAll() now.`)}let ie=!1;function ae(){function e(){ae()}document.readyState===`loading`?(ie||window.addEventListener(`DOMContentLoaded`,e,!1),ie=!0):document.querySelectorAll(l.cssSelector).forEach(ne)}function w(n,r){let i=null;try{i=r(e)}catch(e){if(we(`Language definition for '{}' could not be registered.`.replace(`{}`,n)),o)we(e);else throw e;i=c}i.name||(i.name=n),t[n]=i,i.rawDefinition=r.bind(null,e),i.aliases&&E(i.aliases,{languageName:n})}function oe(e){delete t[e];for(let t of Object.keys(i))i[t]===e&&delete i[t]}function T(){return Object.keys(t)}function se(e){return e=(e||``).toLowerCase(),t[e]||t[i[e]]}function E(e,{languageName:t}){typeof e==`string`&&(e=[e]),e.forEach(e=>{i[e.toLowerCase()]=t})}function D(e){let t=se(e);return t&&!t.disableAutodetect}function ce(e){e[`before:highlightBlock`]&&!e[`before:highlightElement`]&&(e[`before:highlightElement`]=t=>{e[`before:highlightBlock`](Object.assign({block:t.el},t))}),e[`after:highlightBlock`]&&!e[`after:highlightElement`]&&(e[`after:highlightElement`]=t=>{e[`after:highlightBlock`](Object.assign({block:t.el},t))})}function le(e){ce(e),a.push(e)}function ue(e){let t=a.indexOf(e);t!==-1&&a.splice(t,1)}function de(e,t){let n=e;a.forEach(function(e){e[n]&&e[n](t)})}function pe(e){return Ee(`10.7.0`,`highlightBlock will be removed entirely in v12.0`),Ee(`10.7.0`,`Please use highlightElement now.`),ne(e)}Object.assign(e,{highlight:p,highlightAuto:ee,highlightAll:ae,highlightElement:ne,highlightBlock:pe,configure:S,initHighlighting:re,initHighlightingOnLoad:C,registerLanguage:w,unregisterLanguage:oe,listLanguages:T,getLanguage:se,registerAliases:E,autoDetection:D,inherit:Ie,addPlugin:le,removePlugin:ue}),e.debugMode=function(){o=!1},e.safeMode=function(){o=!0},e.versionString=Pe,e.regex={concat:_,lookahead:m,either:y,optional:g,anyNumberOfTimes:h};for(let e in fe)typeof fe[e]==`object`&&n(fe[e]);return Object.assign(e,fe),e},Be=ze({});Be.newInstance=()=>ze({}),t.exports=Be,Be.HighlightJS=Be,Be.default=Be}))()).default,hr=`[A-Za-z$_][0-9A-Za-z$_]*`,gr=`as.in.of.if.for.while.finally.var.new.function.do.return.void.else.break.catch.instanceof.with.throw.case.default.try.switch.continue.typeof.delete.let.yield.const.class.debugger.async.await.static.import.from.export.extends.using`.split(`.`),_r=[`true`,`false`,`null`,`undefined`,`NaN`,`Infinity`],vr=`Object.Function.Boolean.Symbol.Math.Date.Number.BigInt.String.RegExp.Array.Float32Array.Float64Array.Int8Array.Uint8Array.Uint8ClampedArray.Int16Array.Int32Array.Uint16Array.Uint32Array.BigInt64Array.BigUint64Array.Set.Map.WeakSet.WeakMap.ArrayBuffer.SharedArrayBuffer.Atomics.DataView.JSON.Promise.Generator.GeneratorFunction.AsyncFunction.Reflect.Proxy.Intl.WebAssembly`.split(`.`),yr=[`Error`,`EvalError`,`InternalError`,`RangeError`,`ReferenceError`,`SyntaxError`,`TypeError`,`URIError`],br=[`setInterval`,`setTimeout`,`clearInterval`,`clearTimeout`,`require`,`exports`,`eval`,`isFinite`,`isNaN`,`parseFloat`,`parseInt`,`decodeURI`,`decodeURIComponent`,`encodeURI`,`encodeURIComponent`,`escape`,`unescape`],xr=[`arguments`,`this`,`super`,`console`,`window`,`document`,`localStorage`,`sessionStorage`,`module`,`self`,`global`],Sr=[].concat(br,vr,yr);function Cr(e){let t=e.regex,n=(e,{after:t})=>{let n=`</`+e[0].slice(1);return e.input.indexOf(n,t)!==-1},r=hr,i={begin:`<>`,end:`</>`},a=/<[A-Za-z0-9\\._:-]+\s*\/>/,o={begin:/<[A-Za-z0-9\\._:-]+/,end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(e,t)=>{let r=e[0].length+e.index,i=e.input[r];if(i===`<`||i===`,`){t.ignoreMatch();return}i===`>`&&(n(e,{after:r})||t.ignoreMatch());let a,o=e.input.substring(r);((a=o.match(/^\s*=/))||(a=o.match(/^\s+extends\s+/))&&a.index===0)&&t.ignoreMatch()}},s={$pattern:hr,keyword:gr,literal:_r,built_in:Sr,"variable.language":xr},c=`[0-9](_?[0-9])*`,l=`\\.(${c})`,u=`0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*`,d={className:`number`,variants:[{begin:`(\\b(${u})((${l})|\\.)?|(${l}))[eE][+-]?(${c})\\b`},{begin:`\\b(${u})\\b((${l})\\b|\\.)?|(${l})\\b`},{begin:`\\b(0|[1-9](_?[0-9])*)n\\b`},{begin:`\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b`},{begin:`\\b0[bB][0-1](_?[0-1])*n?\\b`},{begin:`\\b0[oO][0-7](_?[0-7])*n?\\b`},{begin:`\\b0[0-7]+n?\\b`}],relevance:0},f={className:`subst`,begin:`\\$\\{`,end:`\\}`,keywords:s,contains:[]},p={begin:".?html`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`xml`}},m={begin:".?css`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`css`}},h={begin:".?gql`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`graphql`}},g={className:`string`,begin:"`",end:"`",contains:[e.BACKSLASH_ESCAPE,f]},_={className:`comment`,variants:[e.COMMENT(/\/\*\*(?!\/)/,`\\*/`,{relevance:0,contains:[{begin:`(?=@[A-Za-z]+)`,relevance:0,contains:[{className:`doctag`,begin:`@[A-Za-z]+`},{className:`type`,begin:`\\{`,end:`\\}`,excludeEnd:!0,excludeBegin:!0,relevance:0},{className:`variable`,begin:r+`(?=\\s*(-)|$)`,endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]}),e.C_BLOCK_COMMENT_MODE,e.C_LINE_COMMENT_MODE]},v=[e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,p,m,h,g,{match:/\$\d+/},d];f.contains=v.concat({begin:/\{/,end:/\}/,keywords:s,contains:[`self`].concat(v)});let y=[].concat(_,f.contains),b=y.concat([{begin:/(\s*)\(/,end:/\)/,keywords:s,contains:[`self`].concat(y)}]),x={className:`params`,begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:s,contains:b},ee={variants:[{match:[/class/,/\s+/,r,/\s+/,/extends/,/\s+/,t.concat(r,`(`,t.concat(/\./,r),`)*`)],scope:{1:`keyword`,3:`title.class`,5:`keyword`,7:`title.class.inherited`}},{match:[/class/,/\s+/,r],scope:{1:`keyword`,3:`title.class`}}]},te={relevance:0,match:t.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),className:`title.class`,keywords:{_:[...vr,...yr]}},ne={label:`use_strict`,className:`meta`,relevance:10,begin:/^\s*['"]use (strict|asm)['"]/},S={variants:[{match:[/function/,/\s+/,r,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],className:{1:`keyword`,3:`title.function`},label:`func.def`,contains:[x],illegal:/%/},re={relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,className:`variable.constant`};function C(e){return t.concat(`(?!`,e.join(`|`),`)`)}let ie={match:t.concat(/\b/,C([...br,`super`,`import`,`await`].map(e=>`${e}\\s*\\(`)),r,t.lookahead(/\s*\(/)),className:`title.function`,relevance:0},ae={begin:t.concat(/\./,t.lookahead(t.concat(r,/(?![0-9A-Za-z$_(])/))),end:r,excludeBegin:!0,keywords:`prototype`,className:`property`,relevance:0},w={match:[/get|set/,/\s+/,r,/(?=\()/],className:{1:`keyword`,3:`title.function`},contains:[{begin:/\(\)/},x]},oe=`(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|`+e.UNDERSCORE_IDENT_RE+`)\\s*=>`,T={match:[/const|var|let/,/\s+/,r,/\s*/,/=\s*/,/(async\s*)?/,t.lookahead(oe)],keywords:`async`,className:{1:`keyword`,3:`title.function`},contains:[x]};return{name:`JavaScript`,aliases:[`js`,`jsx`,`mjs`,`cjs`],keywords:s,exports:{PARAMS_CONTAINS:b,CLASS_REFERENCE:te},illegal:/#(?![$_A-Za-z])/,contains:[e.SHEBANG({label:`shebang`,binary:`node`,relevance:5}),ne,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,p,m,h,g,_,{match:/\$\d+/},d,te,{scope:`attr`,match:r+t.lookahead(`:`),relevance:0},T,{begin:`(`+e.RE_STARTERS_RE+`|\\b(case|return|throw)\\b)\\s*`,keywords:`return throw case`,relevance:0,contains:[_,e.REGEXP_MODE,{className:`function`,begin:oe,returnBegin:!0,end:`\\s*=>`,contains:[{className:`params`,variants:[{begin:e.UNDERSCORE_IDENT_RE,relevance:0},{className:null,begin:/\(\s*\)/,skip:!0},{begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:s,contains:b}]}]},{begin:/,/,relevance:0},{match:/\s+/,relevance:0},{variants:[{begin:i.begin,end:i.end},{match:a},{begin:o.begin,"on:begin":o.isTrulyOpeningTag,end:o.end}],subLanguage:`xml`,contains:[{begin:o.begin,end:o.end,skip:!0,contains:[`self`]}]}]},S,{beginKeywords:`while if switch catch for`},{begin:`\\b(?!function)`+e.UNDERSCORE_IDENT_RE+`\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{`,returnBegin:!0,label:`func.def`,contains:[x,e.inherit(e.TITLE_MODE,{begin:r,className:`title.function`})]},{match:/\.\.\./,relevance:0},ae,{match:`\\$`+r,relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:`title.function`},contains:[x]},ie,re,ee,w,{match:/\$[(.]/}]}}function wr(e){let t=e.regex,n=Cr(e),r=hr,i=[`any`,`void`,`number`,`boolean`,`string`,`object`,`never`,`symbol`,`bigint`,`unknown`],a={begin:[/namespace/,/\s+/,e.IDENT_RE],beginScope:{1:`keyword`,3:`title.class`}},o={beginKeywords:`interface`,end:/\{/,excludeEnd:!0,keywords:{keyword:`interface extends`,built_in:i},contains:[n.exports.CLASS_REFERENCE]},s={className:`meta`,relevance:10,begin:/^\s*['"]use strict['"]/},c={$pattern:hr,keyword:gr.concat([`type`,`interface`,`public`,`private`,`protected`,`implements`,`declare`,`abstract`,`readonly`,`enum`,`override`,`satisfies`]),literal:_r,built_in:Sr.concat(i),"variable.language":xr},l={className:`meta`,begin:`@`+r},u=(e,t,n)=>{let r=e.contains.findIndex(e=>e.label===t);if(r===-1)throw Error(`can not find mode to replace`);e.contains.splice(r,1,n)};Object.assign(n.keywords,c),n.exports.PARAMS_CONTAINS.push(l);let d=n.contains.find(e=>e.scope===`attr`),f=Object.assign({},d,{match:t.concat(r,t.lookahead(/\s*\?:/))});n.exports.PARAMS_CONTAINS.push([n.exports.CLASS_REFERENCE,d,f]),n.contains=n.contains.concat([l,a,o,f]),u(n,`shebang`,e.SHEBANG()),u(n,`use_strict`,s);let p=n.contains.find(e=>e.label===`func.def`);return p.relevance=0,Object.assign(n,{name:`TypeScript`,aliases:[`ts`,`tsx`,`mts`,`cts`]}),n}var Tr=`[A-Za-z$_][0-9A-Za-z$_]*`,Er=`as.in.of.if.for.while.finally.var.new.function.do.return.void.else.break.catch.instanceof.with.throw.case.default.try.switch.continue.typeof.delete.let.yield.const.class.debugger.async.await.static.import.from.export.extends.using`.split(`.`),Dr=[`true`,`false`,`null`,`undefined`,`NaN`,`Infinity`],Or=`Object.Function.Boolean.Symbol.Math.Date.Number.BigInt.String.RegExp.Array.Float32Array.Float64Array.Int8Array.Uint8Array.Uint8ClampedArray.Int16Array.Int32Array.Uint16Array.Uint32Array.BigInt64Array.BigUint64Array.Set.Map.WeakSet.WeakMap.ArrayBuffer.SharedArrayBuffer.Atomics.DataView.JSON.Promise.Generator.GeneratorFunction.AsyncFunction.Reflect.Proxy.Intl.WebAssembly`.split(`.`),kr=[`Error`,`EvalError`,`InternalError`,`RangeError`,`ReferenceError`,`SyntaxError`,`TypeError`,`URIError`],Ar=[`setInterval`,`setTimeout`,`clearInterval`,`clearTimeout`,`require`,`exports`,`eval`,`isFinite`,`isNaN`,`parseFloat`,`parseInt`,`decodeURI`,`decodeURIComponent`,`encodeURI`,`encodeURIComponent`,`escape`,`unescape`],jr=[`arguments`,`this`,`super`,`console`,`window`,`document`,`localStorage`,`sessionStorage`,`module`,`self`,`global`],Mr=[].concat(Ar,Or,kr);function Nr(e){let t=e.regex,n=(e,{after:t})=>{let n=`</`+e[0].slice(1);return e.input.indexOf(n,t)!==-1},r=Tr,i={begin:`<>`,end:`</>`},a=/<[A-Za-z0-9\\._:-]+\s*\/>/,o={begin:/<[A-Za-z0-9\\._:-]+/,end:/\/[A-Za-z0-9\\._:-]+>|\/>/,isTrulyOpeningTag:(e,t)=>{let r=e[0].length+e.index,i=e.input[r];if(i===`<`||i===`,`){t.ignoreMatch();return}i===`>`&&(n(e,{after:r})||t.ignoreMatch());let a,o=e.input.substring(r);((a=o.match(/^\s*=/))||(a=o.match(/^\s+extends\s+/))&&a.index===0)&&t.ignoreMatch()}},s={$pattern:Tr,keyword:Er,literal:Dr,built_in:Mr,"variable.language":jr},c=`[0-9](_?[0-9])*`,l=`\\.(${c})`,u=`0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*`,d={className:`number`,variants:[{begin:`(\\b(${u})((${l})|\\.)?|(${l}))[eE][+-]?(${c})\\b`},{begin:`\\b(${u})\\b((${l})\\b|\\.)?|(${l})\\b`},{begin:`\\b(0|[1-9](_?[0-9])*)n\\b`},{begin:`\\b0[xX][0-9a-fA-F](_?[0-9a-fA-F])*n?\\b`},{begin:`\\b0[bB][0-1](_?[0-1])*n?\\b`},{begin:`\\b0[oO][0-7](_?[0-7])*n?\\b`},{begin:`\\b0[0-7]+n?\\b`}],relevance:0},f={className:`subst`,begin:`\\$\\{`,end:`\\}`,keywords:s,contains:[]},p={begin:".?html`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`xml`}},m={begin:".?css`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`css`}},h={begin:".?gql`",end:``,starts:{end:"`",returnEnd:!1,contains:[e.BACKSLASH_ESCAPE,f],subLanguage:`graphql`}},g={className:`string`,begin:"`",end:"`",contains:[e.BACKSLASH_ESCAPE,f]},_={className:`comment`,variants:[e.COMMENT(/\/\*\*(?!\/)/,`\\*/`,{relevance:0,contains:[{begin:`(?=@[A-Za-z]+)`,relevance:0,contains:[{className:`doctag`,begin:`@[A-Za-z]+`},{className:`type`,begin:`\\{`,end:`\\}`,excludeEnd:!0,excludeBegin:!0,relevance:0},{className:`variable`,begin:r+`(?=\\s*(-)|$)`,endsParent:!0,relevance:0},{begin:/(?=[^\n])\s/,relevance:0}]}]}),e.C_BLOCK_COMMENT_MODE,e.C_LINE_COMMENT_MODE]},v=[e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,p,m,h,g,{match:/\$\d+/},d];f.contains=v.concat({begin:/\{/,end:/\}/,keywords:s,contains:[`self`].concat(v)});let y=[].concat(_,f.contains),b=y.concat([{begin:/(\s*)\(/,end:/\)/,keywords:s,contains:[`self`].concat(y)}]),x={className:`params`,begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:s,contains:b},ee={variants:[{match:[/class/,/\s+/,r,/\s+/,/extends/,/\s+/,t.concat(r,`(`,t.concat(/\./,r),`)*`)],scope:{1:`keyword`,3:`title.class`,5:`keyword`,7:`title.class.inherited`}},{match:[/class/,/\s+/,r],scope:{1:`keyword`,3:`title.class`}}]},te={relevance:0,match:t.either(/\bJSON/,/\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/,/\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/,/\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),className:`title.class`,keywords:{_:[...Or,...kr]}},ne={label:`use_strict`,className:`meta`,relevance:10,begin:/^\s*['"]use (strict|asm)['"]/},S={variants:[{match:[/function/,/\s+/,r,/(?=\s*\()/]},{match:[/function/,/\s*(?=\()/]}],className:{1:`keyword`,3:`title.function`},label:`func.def`,contains:[x],illegal:/%/},re={relevance:0,match:/\b[A-Z][A-Z_0-9]+\b/,className:`variable.constant`};function C(e){return t.concat(`(?!`,e.join(`|`),`)`)}let ie={match:t.concat(/\b/,C([...Ar,`super`,`import`,`await`].map(e=>`${e}\\s*\\(`)),r,t.lookahead(/\s*\(/)),className:`title.function`,relevance:0},ae={begin:t.concat(/\./,t.lookahead(t.concat(r,/(?![0-9A-Za-z$_(])/))),end:r,excludeBegin:!0,keywords:`prototype`,className:`property`,relevance:0},w={match:[/get|set/,/\s+/,r,/(?=\()/],className:{1:`keyword`,3:`title.function`},contains:[{begin:/\(\)/},x]},oe=`(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|`+e.UNDERSCORE_IDENT_RE+`)\\s*=>`,T={match:[/const|var|let/,/\s+/,r,/\s*/,/=\s*/,/(async\s*)?/,t.lookahead(oe)],keywords:`async`,className:{1:`keyword`,3:`title.function`},contains:[x]};return{name:`JavaScript`,aliases:[`js`,`jsx`,`mjs`,`cjs`],keywords:s,exports:{PARAMS_CONTAINS:b,CLASS_REFERENCE:te},illegal:/#(?![$_A-Za-z])/,contains:[e.SHEBANG({label:`shebang`,binary:`node`,relevance:5}),ne,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,p,m,h,g,_,{match:/\$\d+/},d,te,{scope:`attr`,match:r+t.lookahead(`:`),relevance:0},T,{begin:`(`+e.RE_STARTERS_RE+`|\\b(case|return|throw)\\b)\\s*`,keywords:`return throw case`,relevance:0,contains:[_,e.REGEXP_MODE,{className:`function`,begin:oe,returnBegin:!0,end:`\\s*=>`,contains:[{className:`params`,variants:[{begin:e.UNDERSCORE_IDENT_RE,relevance:0},{className:null,begin:/\(\s*\)/,skip:!0},{begin:/(\s*)\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:s,contains:b}]}]},{begin:/,/,relevance:0},{match:/\s+/,relevance:0},{variants:[{begin:i.begin,end:i.end},{match:a},{begin:o.begin,"on:begin":o.isTrulyOpeningTag,end:o.end}],subLanguage:`xml`,contains:[{begin:o.begin,end:o.end,skip:!0,contains:[`self`]}]}]},S,{beginKeywords:`while if switch catch for`},{begin:`\\b(?!function)`+e.UNDERSCORE_IDENT_RE+`\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)\\s*\\{`,returnBegin:!0,label:`func.def`,contains:[x,e.inherit(e.TITLE_MODE,{begin:r,className:`title.function`})]},{match:/\.\.\./,relevance:0},ae,{match:`\\$`+r,relevance:0},{match:[/\bconstructor(?=\s*\()/],className:{1:`title.function`},contains:[x]},ie,re,ee,w,{match:/\$[(.]/}]}}function Pr(e){let t=e.regex,n=/[\p{XID_Start}_]\p{XID_Continue}*/u,r=`and.as.assert.async.await.break.case.class.continue.def.del.elif.else.except.finally.for.from.global.if.import.in.is.lambda.lazy.match.nonlocal|10.not.or.pass.raise.return.try.while.with.yield`.split(`.`),i={$pattern:/[A-Za-z]\w+|__\w+__/,keyword:r,built_in:`__import__.abs.aiter.all.anext.any.ascii.bin.bool.breakpoint.bytearray.bytes.callable.chr.classmethod.compile.complex.delattr.dict.dir.divmod.enumerate.eval.exec.filter.float.format.frozendict.frozenset.getattr.globals.hasattr.hash.help.hex.id.input.int.isinstance.issubclass.iter.len.list.locals.map.max.memoryview.min.next.object.oct.open.ord.pow.print.property.range.repr.reversed.round.sentinel.set.setattr.slice.sorted.staticmethod.str.sum.super.tuple.type.vars.zip`.split(`.`),literal:[`__debug__`,`Ellipsis`,`False`,`None`,`NotImplemented`,`True`],type:[`Any`,`Callable`,`Coroutine`,`Dict`,`List`,`Literal`,`Generic`,`Optional`,`Sequence`,`Set`,`Tuple`,`Type`,`Union`]},a={className:`meta`,begin:/^(>>>|\.\.\.) /},o={className:`subst`,begin:/\{/,end:/\}/,keywords:i,illegal:/#/},s={begin:/\{\{/,relevance:0},c={className:`string`,contains:[e.BACKSLASH_ESCAPE],variants:[{begin:/([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?'''/,end:/'''/,contains:[e.BACKSLASH_ESCAPE,a],relevance:10},{begin:/([uU]|[bB]|[rR]|[bB][rR]|[rR][bB])?"""/,end:/"""/,contains:[e.BACKSLASH_ESCAPE,a],relevance:10},{begin:/([fFtT][rR]|[rR][fFtT]|[fFtT])'''/,end:/'''/,contains:[e.BACKSLASH_ESCAPE,a,s,o]},{begin:/([fFtT][rR]|[rR][fFtT]|[fFtT])"""/,end:/"""/,contains:[e.BACKSLASH_ESCAPE,a,s,o]},{begin:/([uU]|[rR])'/,end:/'/,relevance:10},{begin:/([uU]|[rR])"/,end:/"/,relevance:10},{begin:/([bB]|[bB][rR]|[rR][bB])'/,end:/'/},{begin:/([bB]|[bB][rR]|[rR][bB])"/,end:/"/},{begin:/([fFtT][rR]|[rR][fFtT]|[fFtT])'/,end:/'/,contains:[e.BACKSLASH_ESCAPE,s,o]},{begin:/([fFtT][rR]|[rR][fFtT]|[fFtT])"/,end:/"/,contains:[e.BACKSLASH_ESCAPE,s,o]},e.APOS_STRING_MODE,e.QUOTE_STRING_MODE]},l=`[0-9](_?[0-9])*`,u=`(\\b(${l}))?\\.(${l})|\\b(${l})\\.`,d=`\\b|${r.join(`|`)}`,f={className:`number`,relevance:0,variants:[{begin:`(\\b(${l})|(${u}))[eE][+-]?(${l})[jJ]?(?=${d})`},{begin:`(${u})[jJ]?`},{begin:`\\b([1-9](_?[0-9])*|0+(_?0)*)[lLjJ]?(?=${d})`},{begin:`\\b0[bB](_?[01])+[lL]?(?=${d})`},{begin:`\\b0[oO](_?[0-7])+[lL]?(?=${d})`},{begin:`\\b0[xX](_?[0-9a-fA-F])+[lL]?(?=${d})`},{begin:`\\b(${l})[jJ](?=${d})`}]},p={className:`comment`,begin:t.lookahead(/# type:/),end:/$/,keywords:i,contains:[{begin:/# type:/},{begin:/#/,end:/\b\B/,endsWithParent:!0}]},m={className:`params`,variants:[{className:``,begin:/\(\s*\)/,skip:!0},{begin:/\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:i,contains:[`self`,a,f,c,e.HASH_COMMENT_MODE]}]};return o.contains=[c,f,a],{name:`Python`,aliases:[`py`,`gyp`,`ipython`],unicodeRegex:!0,keywords:i,illegal:/(<\/|\?)|=>/,contains:[a,f,{scope:`variable.language`,match:/\bself\b/},{beginKeywords:`if`,relevance:0},{match:/\bor\b/,scope:`keyword`},c,p,e.HASH_COMMENT_MODE,{match:[/\bdef/,/\s+/,n],scope:{1:`keyword`,3:`title.function`},contains:[m]},{variants:[{match:[/\bclass/,/\s+/,n,/\s*/,/\(\s*/,n,/\s*\)/]},{match:[/\bclass/,/\s+/,n]}],scope:{1:`keyword`,3:`title.class`,6:`title.class.inherited`}},{className:`meta`,begin:/^[\t ]*@/,end:/(?=#)|$/,contains:[f,m,c]}]}}var Fr=`[0-9](_*[0-9])*`,Ir=`\\.(${Fr})`,Lr=`[0-9a-fA-F](_*[0-9a-fA-F])*`,Rr={className:`number`,variants:[{begin:`(\\b(${Fr})((${Ir})|\\.)?|(${Ir}))[eE][+-]?(${Fr})[fFdD]?\\b`},{begin:`\\b(${Fr})((${Ir})[fFdD]?\\b|\\.([fFdD]\\b)?)`},{begin:`(${Ir})[fFdD]?\\b`},{begin:`\\b(${Fr})[fFdD]\\b`},{begin:`\\b0[xX]((${Lr})\\.?|(${Lr})?\\.(${Lr}))[pP][+-]?(${Fr})[fFdD]?\\b`},{begin:`\\b(0|[1-9](_*[0-9])*)[lL]?\\b`},{begin:`\\b0[xX](${Lr})[lL]?\\b`},{begin:`\\b0(_*[0-7])*[lL]?\\b`},{begin:`\\b0[bB][01](_*[01])*[lL]?\\b`}],relevance:0};function zr(e,t,n){return n===-1?``:e.replace(t,r=>zr(e,t,n-1))}function Br(e){let t=e.regex,n=`[À-ʸa-zA-Z_$][À-ʸa-zA-Z_$0-9]*`,r=`(?:(?:\\s*\\[\\s*])+)?`,i=`(?:\\?(?:\\s+(?:extends|super)\\s+[À-ʸa-zA-Z_$][À-ʸa-zA-Z_$0-9]*<@@@>(?:(?:\\s*\\[\\s*])+)?)?|[À-ʸa-zA-Z_$][À-ʸa-zA-Z_$0-9]*<@@@>(?:(?:\\s*\\[\\s*])+)?)`,a=zr(`(?:\\s*<\\s*`+i+`(?:\\s*,\\s*`+i+`)*\\s*>)?`,/<@@@>/g,2),o={keyword:`synchronized.abstract.private.var.static.if.const .for.while.strictfp.finally.protected.import.native.final.void.enum.else.break.transient.catch.instanceof.volatile.case.assert.package.default.public.try.switch.continue.throws.protected.public.private.module.requires.exports.do.sealed.yield.permits.goto.when`.split(`.`),literal:[`false`,`true`,`null`],type:[`char`,`boolean`,`long`,`float`,`int`,`byte`,`short`,`double`],built_in:[`super`,`this`]},s={className:`meta`,begin:`@`+n,contains:[{begin:/\(/,end:/\)/,contains:[`self`]}]},c={className:`params`,begin:/\(/,end:/\)/,keywords:o,relevance:0,contains:[e.C_BLOCK_COMMENT_MODE],endsParent:!0};return{name:`Java`,aliases:[`jsp`],keywords:o,illegal:/<\/|#/,contains:[e.COMMENT(`/\\*\\*`,`\\*/`,{relevance:0,contains:[{begin:/\w+@/,relevance:0},{className:`doctag`,begin:`@[A-Za-z]+`}]}),{begin:/import java\.[a-z]+\./,keywords:`import`,relevance:2},e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE,{begin:/"""/,end:/"""/,className:`string`,contains:[e.BACKSLASH_ESCAPE]},e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,{match:[/\b(?:class|interface|enum|extends|implements|new)/,/\s+/,n],className:{1:`keyword`,3:`title.class`}},{match:/non-sealed/,scope:`keyword`},{beginKeywords:`new throw return else yield assert`,relevance:0},{begin:[n,t.concat(a,r,/\s+/),n,r,/\s*/,/=(?!=)/],className:{1:`type`,3:`variable`,6:`operator`}},{begin:[/record/,/\s+/,n],className:{1:`keyword`,3:`title.class`},contains:[c,e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]},{begin:[n,t.concat(a,r,/\s+/),n,/\s*(?=\()/],className:{1:`type`,3:`title.function`},keywords:o,contains:[{className:`params`,begin:/\(/,end:/\)/,keywords:o,relevance:0,contains:[s,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,Rr,e.C_BLOCK_COMMENT_MODE]},e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]},Rr,s]}}function Vr(e){let t=e.regex,n=e.COMMENT(`//`,`$`,{contains:[{begin:/\\\n/}]}),r=`[a-zA-Z_]\\w*::`,i=`(?!struct)(decltype\\(auto\\)|`+t.optional(r)+`[a-zA-Z_]\\w*`+t.optional(`<[^<>]+>`)+`)`,a={className:`type`,begin:`\\b[a-z\\d_]*_t\\b`},o={className:`string`,variants:[{begin:`(u8?|U|L)?"`,end:`"`,illegal:`\\n`,contains:[e.BACKSLASH_ESCAPE]},{begin:`(u8?|U|L)?'(\\\\(x[0-9A-Fa-f]{2}|u[0-9A-Fa-f]{4,8}|[0-7]{3}|\\S)|.)`,end:`'`,illegal:`.`},e.END_SAME_AS_BEGIN({begin:/(?:u8?|U|L)?R"([^()\\\s"]{0,16})\(/,end:/\)([^()\\\s"]{0,16})"/})]},s={className:`number`,variants:[{begin:`[+-]?(?:(?:\\b[0-9](?:'?[0-9])*\\.(?:[0-9](?:'?[0-9])*)?|\\.[0-9](?:'?[0-9])*)(?:[Ee][+-]?[0-9](?:'?[0-9])*)?|\\b[0-9](?:'?[0-9])*[Ee][+-]?[0-9](?:'?[0-9])*|\\b0[Xx](?:[0-9A-Fa-f](?:'?[0-9A-Fa-f])*(?:\\.(?:[0-9A-Fa-f](?:'?[0-9A-Fa-f])*)?)?|\\.[0-9A-Fa-f](?:'?[0-9A-Fa-f])*)[Pp][+-]?[0-9](?:'?[0-9])*)(?:[Ff](?:16|32|64|128)?|(BF|bf)16|[Ll]|)`},{begin:`[+-]?\\b(?:0[Bb][01](?:'?[01])*|0[Xx][0-9A-Fa-f](?:'?[0-9A-Fa-f])*|0(?:'?[0-7])*|[1-9](?:'?[0-9])*)(?:[Uu](?:LL?|ll?)|[Uu][Zz]?|(?:LL?|ll?)[Uu]?|[Zz][Uu]|)`}],relevance:0},c=[{scope:`meta`,begin:/#\s*include\b/,end:/$/,keywords:{keyword:`include`},contains:[{begin:/\\\n/},o,{scope:`string`,begin:/<.*?>/},n,e.C_BLOCK_COMMENT_MODE]},{className:`meta`,begin:/#\s*[a-z]+\b/,end:/$/,keywords:{keyword:`if else elif endif define undef warning error line pragma _Pragma ifdef ifndef include`},contains:[{begin:/\\\n/,relevance:0},e.inherit(o,{className:`string`}),n,e.C_BLOCK_COMMENT_MODE]}],l={className:`title`,begin:t.optional(r)+e.IDENT_RE,relevance:0},u=t.optional(r)+e.IDENT_RE+`\\s*\\(`,d=`alignas.alignof.and.and_eq.asm.atomic_cancel.atomic_commit.atomic_noexcept.auto.bitand.bitor.break.case.catch.class.co_await.co_return.co_yield.compl.concept.const_cast|10.consteval.constexpr.constinit.continue.decltype.default.delete.do.dynamic_cast|10.else.enum.explicit.export.extern.false.final.for.friend.goto.if.import.inline.module.mutable.namespace.new.noexcept.not.not_eq.nullptr.operator.or.or_eq.override.private.protected.public.reflexpr.register.reinterpret_cast|10.requires.return.sizeof.static_assert.static_cast|10.struct.switch.synchronized.template.this.thread_local.throw.transaction_safe.transaction_safe_dynamic.true.try.typedef.typeid.typename.union.using.virtual.volatile.while.xor.xor_eq`.split(`.`),f=[`bool`,`char`,`char16_t`,`char32_t`,`char8_t`,`double`,`float`,`int`,`long`,`short`,`void`,`wchar_t`,`unsigned`,`signed`,`const`,`static`],p=`any.auto_ptr.barrier.binary_semaphore.bitset.complex.condition_variable.condition_variable_any.counting_semaphore.deque.false_type.flat_map.flat_set.future.imaginary.initializer_list.istringstream.jthread.latch.lock_guard.multimap.multiset.mutex.optional.ostringstream.packaged_task.pair.promise.priority_queue.queue.recursive_mutex.recursive_timed_mutex.scoped_lock.set.shared_future.shared_lock.shared_mutex.shared_timed_mutex.shared_ptr.stack.string_view.stringstream.timed_mutex.thread.true_type.tuple.unique_lock.unique_ptr.unordered_map.unordered_multimap.unordered_multiset.unordered_set.variant.vector.weak_ptr.wstring.wstring_view`.split(`.`),m=`abort.abs.acos.apply.as_const.asin.atan.atan2.calloc.ceil.cerr.cin.clog.cos.cosh.cout.declval.endl.exchange.exit.exp.fabs.floor.fmod.forward.fprintf.fputs.free.frexp.fscanf.future.invoke.isalnum.isalpha.iscntrl.isdigit.isgraph.islower.isprint.ispunct.isspace.isupper.isxdigit.labs.launder.ldexp.log.log10.make_pair.make_shared.make_shared_for_overwrite.make_tuple.make_unique.malloc.memchr.memcmp.memcpy.memset.modf.move.pow.printf.putchar.puts.realloc.scanf.sin.sinh.snprintf.sprintf.sqrt.sscanf.std.stderr.stdin.stdout.strcat.strchr.strcmp.strcpy.strcspn.strlen.strncat.strncmp.strncpy.strpbrk.strrchr.strspn.strstr.swap.tan.tanh.terminate.to_underlying.tolower.toupper.vfprintf.visit.vprintf.vsprintf`.split(`.`),h={type:f,keyword:d,literal:[`NULL`,`false`,`nullopt`,`nullptr`,`true`],built_in:[`_Pragma`],_type_hints:p},g={className:`function.dispatch`,relevance:0,keywords:{_hint:m},begin:t.concat(/\b/,`(?!${d.join(`|`)})`,e.IDENT_RE,t.lookahead(/(<[^<>]+>|)\s*\(/))},_=[g,...c,a,n,e.C_BLOCK_COMMENT_MODE,s,o],v={variants:[{begin:/=/,end:/;/},{begin:/\(/,end:/\)/},{beginKeywords:`new throw return else`,end:/;/}],keywords:h,contains:_.concat([{begin:/\(/,end:/\)/,keywords:h,contains:_.concat([`self`]),relevance:0}]),relevance:0},y={className:`function`,begin:`(`+i+`[\\*&\\s]+){1,12}`+u,returnBegin:!0,end:/[{;=]/,excludeEnd:!0,keywords:h,illegal:/[^\w\s\*&:<>.]/,contains:[{begin:`decltype\\(auto\\)`,keywords:h,relevance:0},{begin:u,returnBegin:!0,contains:[l],relevance:0},{begin:/::/,relevance:0},{begin:/:/,endsWithParent:!0,contains:[o,s]},{relevance:0,match:/,/},{className:`params`,begin:/\(/,end:/\)/,keywords:h,relevance:0,contains:[n,e.C_BLOCK_COMMENT_MODE,o,s,a,{begin:/\(/,end:/\)/,keywords:h,relevance:0,contains:[`self`,n,e.C_BLOCK_COMMENT_MODE,o,s,a]}]},a,n,e.C_BLOCK_COMMENT_MODE,...c]};return{name:`C++`,aliases:[`cc`,`c++`,`h++`,`hpp`,`hh`,`hxx`,`cxx`],keywords:h,illegal:`</`,classNameAliases:{"function.dispatch":`built_in`},contains:[].concat(v,y,g,_,[...c,{begin:`\\b(deque|list|queue|priority_queue|pair|stack|vector|map|set|bitset|multiset|multimap|unordered_map|unordered_set|unordered_multiset|unordered_multimap|array|tuple|optional|variant|function|flat_map|flat_set)\\s*<(?!<)`,end:`>`,keywords:h,contains:[`self`,a]},{begin:e.IDENT_RE+`::`,keywords:h},{match:[/\b(?:enum(?:\s+(?:class|struct))?|class|struct|union)/,/\s+/,/\w+/],className:{1:`keyword`,3:`title.class`}}])}}function Hr(e){let t=[`bool`,`byte`,`char`,`decimal`,`delegate`,`double`,`dynamic`,`enum`,`float`,`int`,`long`,`nint`,`nuint`,`object`,`sbyte`,`short`,`string`,`ulong`,`uint`,`ushort`],n=[`public`,`private`,`protected`,`static`,`internal`,`protected`,`abstract`,`async`,`extern`,`override`,`unsafe`,`virtual`,`new`,`sealed`,`partial`],r={keyword:`abstract.as.base.break.case.catch.class.const.continue.do.else.event.explicit.extern.finally.fixed.for.foreach.goto.if.implicit.in.interface.internal.is.lock.namespace.new.operator.out.override.params.private.protected.public.readonly.record.ref.return.scoped.sealed.sizeof.stackalloc.static.struct.switch.this.throw.try.typeof.unchecked.unsafe.using.virtual.void.volatile.while`.split(`.`).concat(`add.alias.and.ascending.args.async.await.by.descending.dynamic.equals.file.from.get.global.group.init.into.join.let.nameof.not.notnull.on.or.orderby.partial.record.remove.required.scoped.select.set.unmanaged.value|0.var.when.where.with.yield`.split(`.`)),built_in:t,literal:[`default`,`false`,`null`,`true`]},i=e.inherit(e.TITLE_MODE,{begin:`[a-zA-Z](\\.?\\w)*`}),a=`([uU][lL]?|[lL][uU]?)?`,o={className:`number`,variants:[{begin:`\\b0[bB]_*[01](_*[01])*`+a},{begin:`(-?)\\b0[xX]_*[a-fA-F0-9](_*[a-fA-F0-9])*`+a},{begin:`(-?)(\\b\\d(_*\\d)*(\\.(\\d(_*\\d)*)?)?|\\.\\d(_*\\d)*)([eE][-+]?\\d(_*\\d)*)?([fFdDmM]|[uU][lL]?|[lL][uU]?)?`}],relevance:0},s={className:`string`,begin:/"""("*)(?!")(.|\n)*?"""\1/,relevance:1},c={className:`string`,begin:`@"`,end:`"`,contains:[{begin:`""`}]},l=e.inherit(c,{illegal:/\n/}),u={className:`subst`,begin:/\{/,end:/\}/,keywords:r},d=e.inherit(u,{illegal:/\n/}),f={className:`string`,begin:/\$"/,end:`"`,illegal:/\n/,contains:[{begin:/\{\{/},{begin:/\}\}/},e.BACKSLASH_ESCAPE,d]},p={className:`string`,begin:/\$@"/,end:`"`,contains:[{begin:/\{\{/},{begin:/\}\}/},{begin:`""`},u]},m=e.inherit(p,{illegal:/\n/,contains:[{begin:/\{\{/},{begin:/\}\}/},{begin:`""`},d]});u.contains=[p,f,c,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,o,e.C_BLOCK_COMMENT_MODE],d.contains=[m,f,l,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE,o,e.inherit(e.C_BLOCK_COMMENT_MODE,{illegal:/\n/})];let h={variants:[s,p,f,c,e.APOS_STRING_MODE,e.QUOTE_STRING_MODE]},g={begin:`<`,end:`>`,contains:[{beginKeywords:`in out`},i]},_=e.IDENT_RE+`(<`+e.IDENT_RE+`(\\s*,\\s*`+e.IDENT_RE+`)*>)?(\\[\\])?`,v={begin:`@`+e.IDENT_RE,relevance:0};return{name:`C#`,aliases:[`cs`,`c#`],keywords:r,illegal:/::/,contains:[e.COMMENT(`///`,`$`,{returnBegin:!0,contains:[{className:`doctag`,variants:[{begin:`///`,relevance:0},{begin:`<!--|-->`},{begin:`</?`,end:`>`}]}]}),e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE,{className:`meta`,begin:`#`,end:`$`,keywords:{keyword:`if else elif endif define undef warning error line region endregion pragma checksum`}},h,o,{beginKeywords:`class interface`,relevance:0,end:/[{;=]/,illegal:/[^\s:,]/,contains:[{beginKeywords:`where class`},i,g,e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]},{beginKeywords:`namespace`,relevance:0,end:/[{;=]/,illegal:/[^\s:]/,contains:[i,e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]},{beginKeywords:`record`,relevance:0,end:/[{;=]/,illegal:/[^\s:]/,contains:[i,g,e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]},{className:`meta`,begin:`^\\s*\\[(?=[\\w])`,excludeBegin:!0,end:`\\]`,excludeEnd:!0,contains:[{className:`string`,begin:/"/,end:/"/}]},{beginKeywords:`new return throw await else`,relevance:0},{className:`function`,begin:`(`+_+`\\s+)+`+e.IDENT_RE+`\\s*(<[^=]+>\\s*)?\\(`,returnBegin:!0,end:/\s*[{;=]/,excludeEnd:!0,keywords:r,contains:[{beginKeywords:n.join(` `),relevance:0},{begin:e.IDENT_RE+`\\s*(<[^=]+>\\s*)?\\(`,returnBegin:!0,contains:[e.TITLE_MODE,g],relevance:0},{match:/\(\)/},{className:`params`,begin:/\(/,end:/\)/,excludeBegin:!0,excludeEnd:!0,keywords:r,relevance:0,contains:[h,o,e.C_BLOCK_COMMENT_MODE]},e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE]},v]}}function Ur(e){let t={keyword:[`break`,`case`,`chan`,`const`,`continue`,`default`,`defer`,`else`,`fallthrough`,`for`,`func`,`go`,`goto`,`if`,`import`,`interface`,`map`,`package`,`range`,`return`,`select`,`struct`,`switch`,`type`,`var`],type:[`bool`,`byte`,`complex64`,`complex128`,`error`,`float32`,`float64`,`int8`,`int16`,`int32`,`int64`,`string`,`uint8`,`uint16`,`uint32`,`uint64`,`int`,`uint`,`uintptr`,`rune`],literal:[`true`,`false`,`iota`,`nil`],built_in:[`append`,`cap`,`close`,`complex`,`copy`,`imag`,`len`,`make`,`new`,`panic`,`print`,`println`,`real`,`recover`,`delete`]};return{name:`Go`,aliases:[`golang`],keywords:t,illegal:`</`,contains:[e.C_LINE_COMMENT_MODE,e.C_BLOCK_COMMENT_MODE,{className:`string`,variants:[e.QUOTE_STRING_MODE,e.APOS_STRING_MODE,{begin:"`",end:"`"}]},{className:`number`,variants:[{match:/-?\b0[xX]\.[a-fA-F0-9](_?[a-fA-F0-9])*[pP][+-]?\d(_?\d)*i?/,relevance:0},{match:/-?\b0[xX](_?[a-fA-F0-9])+((\.([a-fA-F0-9](_?[a-fA-F0-9])*)?)?[pP][+-]?\d(_?\d)*)?i?/,relevance:0},{match:/-?\b0[oO](_?[0-7])*i?/,relevance:0},{match:/-?\b0[bB](_?[01])*i?/,relevance:0},{match:/-?\.\d(_?\d)*([eE][+-]?\d(_?\d)*)?i?/,relevance:0},{match:/-?\b\d(_?\d)*(\.(\d(_?\d)*)?)?([eE][+-]?\d(_?\d)*)?i?/,relevance:0}]},{begin:/:=/},{className:`function`,beginKeywords:`func`,end:`\\s*(\\{|$)`,excludeEnd:!0,contains:[e.TITLE_MODE,{className:`params`,begin:/\(/,end:/\)/,endsParent:!0,keywords:t,illegal:/["']/}]}]}}function Wr(e){let t=e.regex,n=/(r#)?/,r=t.concat(n,e.UNDERSCORE_IDENT_RE),i=t.concat(n,e.IDENT_RE),a={scope:`title.function.invoke`,relevance:0,begin:t.concat(/\b/,/(?!(?:let|for|while|if|else|match)\b)/,i,t.lookahead(/\s*\(/))},o=`([ui](8|16|32|64|128|size)|f(16|32|64|128))?`,s=`abstract.as.async.await.become.box.break.const.continue.crate.do.dyn.else.enum.extern.false.final.fn.for.if.impl.in.let.loop.macro.match.mod.move.mut.override.priv.pub.raw.ref.return.self.Self.static.struct.super.trait.true.try.type.typeof.union.unsafe.unsized.use.virtual.where.while.yield`.split(`.`),c=[`true`,`false`,`Some`,`None`,`Ok`,`Err`],l=`drop .Copy.Send.Sized.Sync.Drop.Fn.FnMut.FnOnce.ToOwned.Clone.Debug.PartialEq.PartialOrd.Eq.Ord.AsRef.AsMut.Into.From.Default.Iterator.Extend.IntoIterator.DoubleEndedIterator.ExactSizeIterator.SliceConcatExt.ToString.assert!.assert_eq!.bitflags!.bytes!.cfg!.col!.concat!.concat_idents!.debug_assert!.debug_assert_eq!.env!.eprintln!.panic!.file!.format!.format_args!.include_bytes!.include_str!.line!.local_data_key!.module_path!.option_env!.print!.println!.select!.stringify!.try!.unimplemented!.unreachable!.vec!.write!.writeln!.macro_rules!.assert_ne!.debug_assert_ne!`.split(`.`),u=[`i8`,`i16`,`i32`,`i64`,`i128`,`isize`,`u8`,`u16`,`u32`,`u64`,`u128`,`usize`,`f16`,`f32`,`f64`,`f128`,`str`,`char`,`bool`,`Box`,`Option`,`Result`,`String`,`Vec`];return{name:`Rust`,aliases:[`rs`],keywords:{$pattern:e.IDENT_RE+`!?`,type:u,keyword:s,literal:c,built_in:l},illegal:`</`,contains:[e.C_LINE_COMMENT_MODE,e.COMMENT(`/\\*`,`\\*/`,{contains:[`self`]}),e.inherit(e.QUOTE_STRING_MODE,{begin:/b?"/,illegal:null}),{scope:`symbol`,begin:/'[a-zA-Z_][a-zA-Z0-9_]*(?!')/},{scope:`string`,variants:[{begin:/b?r(#*)"(.|\n)*?"\1(?!#)/},{begin:/b?'/,end:/'/,contains:[{scope:`char.escape`,match:/\\('|"|\\|\w|x\w{2}|u\w{4}|U\w{8})/}]}]},{scope:`number`,variants:[{begin:`\\b0b([01_]+)`+o},{begin:`\\b0o([0-7_]+)`+o},{begin:`\\b0x([A-Fa-f0-9_]+)`+o},{begin:`\\b(\\d[\\d_]*(\\.[0-9_]+)?([eE][+-]?[0-9_]+)?)`+o}],relevance:0},{begin:[/\bsafe/,/\s+/,/extern/],scope:{1:`keyword`,3:`keyword`}},{begin:[/fn/,/\s+/,r],scope:{1:`keyword`,3:`title.function`}},{scope:`meta`,begin:`#!?\\[`,end:`\\]`,contains:[{scope:`string`,begin:/"/,end:/"/,contains:[e.BACKSLASH_ESCAPE]}]},{begin:[/let/,/\s+/,/(?:mut\s+)?/,r],scope:{1:`keyword`,3:`keyword`,4:`variable`}},{begin:[/for/,/\s+/,r,/\s+/,/in/],scope:{1:`keyword`,3:`variable`,5:`keyword`}},{begin:[/type/,/\s+/,r],scope:{1:`keyword`,3:`title.class`}},{begin:[/(?:trait|enum|struct|union|impl|for)/,/\s+/,r],scope:{1:`keyword`,3:`title.class`}},{begin:e.IDENT_RE+`::`,keywords:{keyword:`Self`,built_in:l,type:u}},{scope:`punctuation`,begin:`->`},a]}}mr.registerLanguage(`typescript`,wr),mr.registerLanguage(`javascript`,Nr),mr.registerLanguage(`python`,Pr),mr.registerLanguage(`java`,Br),mr.registerLanguage(`cpp`,Vr),mr.registerLanguage(`csharp`,Hr),mr.registerLanguage(`go`,Ur),mr.registerLanguage(`rust`,Wr);var Gr=mr;function Kr({code:e,language:t}){let n=(0,_.useRef)(null),[r,i]=(0,_.useState)(!1);(0,_.useEffect)(()=>{n.current&&(n.current.removeAttribute(`data-highlighted`),Gr.highlightElement(n.current))},[e,t]);let a=()=>{navigator.clipboard.writeText(e),i(!0),setTimeout(()=>i(!1),1400)},o=e.split(`
`).length,s=Array.from({length:o},(e,t)=>t+1);return(0,M.jsxs)(`div`,{className:`code-wrap`,children:[(0,M.jsx)(`button`,{type:`button`,className:`copy-btn`+(r?` copied`:``),onClick:a,title:r?`Copied to clipboard`:`Copy code`,"aria-label":r?`Copied to clipboard`:`Copy code`,children:r?(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(et,{size:12,className:`copy-icon`}),(0,M.jsx)(`span`,{children:`Copied!`})]}):(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)($e,{size:12,className:`copy-icon`}),(0,M.jsx)(`span`,{children:`Copy`})]})}),(0,M.jsx)(`div`,{className:`code-gutter`,"aria-hidden":`true`,children:s.map(e=>(0,M.jsx)(`div`,{children:e},e))}),(0,M.jsx)(`pre`,{children:(0,M.jsx)(`code`,{ref:n,className:`hljs language-`+t,children:e})})]})}function qr({title:e,icon:t,badge:n,size:r=`lg`,defaultOpen:i=!1,children:a}){let[o,s]=(0,_.useState)(i);return(0,M.jsxs)(`div`,{className:`disclosure disclosure-${r}${o?` open`:``}`,children:[(0,M.jsxs)(`button`,{type:`button`,className:`disclosure-head`,onClick:()=>s(e=>!e),children:[(0,M.jsx)(`span`,{className:`arrow`,children:(0,M.jsx)(He,{size:r===`sm`?11:13})}),t&&(0,M.jsx)(`span`,{className:`dh-icon`,children:t}),(0,M.jsx)(`span`,{className:`dh-title`,children:e}),n!=null&&(0,M.jsx)(`span`,{className:`dh-badge`,children:n})]}),o&&(0,M.jsx)(`div`,{className:`disclosure-body`,children:a})]})}function Jr({templates:e}){let t=Object.keys(e||{}),[n,r]=(0,_.useState)(t[0]),[i,a]=(0,_.useState)(()=>({...e})),o=(0,_.useRef)(null),s=(0,_.useRef)(null),c=(0,_.useRef)(null),l=i[n]??``;return(0,_.useEffect)(()=>{s.current&&(s.current.removeAttribute(`data-highlighted`),Gr.highlightElement(s.current))},[l,n]),t.length===0?null:(0,M.jsxs)(`div`,{children:[(0,M.jsx)(`div`,{className:`lang-row`,children:t.map(e=>(0,M.jsx)(`button`,{type:`button`,className:`lang-pill`+(e===n?` active`:``),onClick:()=>r(e),children:e},e))}),(0,M.jsxs)(`div`,{className:`code-editor-wrap`,children:[(0,M.jsx)(`pre`,{className:`code-editor-highlight`,ref:c,"aria-hidden":`true`,children:(0,M.jsx)(`code`,{ref:s,className:`hljs language-`+n,children:l+`
`})}),(0,M.jsx)(`textarea`,{ref:o,className:`code-editor-input`,spellCheck:!1,wrap:`off`,value:l,onChange:e=>{let t=e.target.value;a(e=>({...e,[n]:t}))},onScroll:()=>{c.current&&o.current&&(c.current.scrollTop=o.current.scrollTop,c.current.scrollLeft=o.current.scrollLeft)},onKeyDown:e=>{if(e.key!==`Tab`)return;e.preventDefault();let t=e.currentTarget,r=t.selectionStart,i=t.selectionEnd,o=l.slice(0,r)+`  `+l.slice(i);a(e=>({...e,[n]:o})),requestAnimationFrame(()=>{t.selectionStart=t.selectionEnd=r+2})}})]}),(0,M.jsxs)(`div`,{className:`editor-actions`,children:[(0,M.jsxs)(`button`,{type:`button`,className:`ghost-btn`,onClick:()=>a(t=>({...t,[n]:e[n]})),children:[(0,M.jsx)(qe,{size:12}),(0,M.jsx)(`span`,{children:`Reset to template`})]}),(0,M.jsxs)(`span`,{className:`editor-hint`,children:[(0,M.jsx)(Je,{size:12,className:`info-icon`}),(0,M.jsx)(`span`,{children:`Scratchpad only — code execution isn't supported yet.`})]})]})]})}function Yr({solution:e}){let t=Object.keys(e.code),[n,r]=(0,_.useState)(t[0]);return(0,M.jsxs)(M.Fragment,{children:[(0,M.jsxs)(`div`,{className:`solution-meta`,children:[(0,M.jsxs)(`span`,{className:`solution-meta-item`,children:[(0,M.jsx)(Ye,{size:13,className:`meta-icon`}),(0,M.jsxs)(`span`,{children:[`Time: `,(0,M.jsx)(`b`,{children:e.time||`—`})]})]}),(0,M.jsxs)(`span`,{className:`solution-meta-item`,children:[(0,M.jsx)(Xe,{size:13,className:`meta-icon`}),(0,M.jsxs)(`span`,{children:[`Space: `,(0,M.jsx)(`b`,{children:e.space||`—`})]})]})]}),(0,M.jsxs)(qr,{size:`lg`,title:`View Solution`,icon:(0,M.jsx)(Ze,{size:14}),children:[e.explanation&&(0,M.jsx)(pr,{text:e.explanation,className:`prose`,style:{padding:0,marginBottom:18}}),(0,M.jsx)(`div`,{className:`lang-row`,children:t.map(e=>(0,M.jsx)(`button`,{type:`button`,className:`lang-pill`+(e===n?` active`:``),onClick:()=>r(e),children:e},e))}),(0,M.jsx)(Kr,{code:e.code[n]||``,language:n}),e.walkthrough.length>0&&(0,M.jsx)(qr,{size:`lg`,title:`Step-by-step Walkthrough`,icon:(0,M.jsx)(Qe,{size:14}),badge:e.walkthrough.length,children:(0,M.jsx)(`div`,{className:`disclosure-stack`,children:e.walkthrough.map((e,t)=>(0,M.jsx)(qr,{size:`sm`,title:`Step ${t+1}`,children:(0,M.jsx)(`div`,{className:`prose-sm`,children:e})},t))})})]})]})}function Xr({problem:e}){let[t,n]=(0,_.useState)(0),r=e.solutions[t],i=Object.keys(e.template||{}).length>0;return(0,M.jsxs)(`div`,{className:`content-inner`,children:[(0,M.jsxs)(`div`,{className:`ptitle`,children:[(0,M.jsxs)(`h1`,{children:[e.number,`. `,e.title]}),(0,M.jsx)(`span`,{className:`badge `+e.difficulty,children:e.difficulty})]}),(0,M.jsxs)(`div`,{className:`meta-row`,children:[(0,M.jsxs)(`a`,{href:e.url,target:`_blank`,rel:`noreferrer`,className:`source-link`,children:[(0,M.jsx)(`span`,{children:e.source}),(0,M.jsx)(Ue,{size:11,className:`ext-icon`})]}),e.tags.map(e=>(0,M.jsxs)(`span`,{className:`tag`,children:[(0,M.jsx)(We,{size:10,className:`tag-icon`}),(0,M.jsx)(`span`,{children:e})]},e))]}),(0,M.jsx)(pr,{text:e.description}),e.hints.length>0&&(0,M.jsx)(qr,{size:`lg`,title:`Hints`,icon:(0,M.jsx)(Ge,{size:14}),badge:e.hints.length,children:(0,M.jsx)(`div`,{className:`disclosure-stack`,children:e.hints.map((e,t)=>(0,M.jsx)(qr,{size:`sm`,title:`Hint ${t+1}`,children:(0,M.jsx)(`div`,{className:`prose-sm`,children:e})},t))})}),i&&(0,M.jsx)(qr,{size:`lg`,title:`Try it yourself (practice before viewing solution)`,icon:(0,M.jsx)(Ke,{size:14}),children:(0,M.jsx)(Jr,{templates:e.template})}),r&&(0,M.jsxs)(M.Fragment,{children:[(0,M.jsx)(`div`,{className:`section-label`,children:`Solutions`}),(0,M.jsx)(`div`,{className:`toggle-group`,children:e.solutions.map((e,r)=>(0,M.jsx)(`button`,{type:`button`,className:`toggle-btn`+(r===t?` active`:``),onClick:()=>n(r),children:e.approach},e.approach))}),(0,M.jsx)(Yr,{solution:r},t)]})]})}function Zr(){let e=(0,_.useMemo)(()=>Pe(),[]),[t,n]=(0,_.useState)(e[0]?.id),[r,i]=(0,_.useState)(new Set([`Easy`,`Medium`,`Hard`])),[a,o]=(0,_.useState)(new Set),[s,c]=(0,_.useState)(()=>localStorage.getItem(`cn-theme`)||`dark`),[l,u]=(0,_.useState)(!1);(0,_.useEffect)(()=>{localStorage.setItem(`cn-theme`,s)},[s]);let d=e.find(e=>e.id===t)||e[0],f=e.filter(e=>r.has(e.difficulty));return d?(0,M.jsxs)(`div`,{className:`app`,"data-theme":s,children:[(0,M.jsx)(it,{problems:f,activeDifficulties:r,onToggleDifficulty:e=>{i(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})},currentProblem:d,onSelectProblem:e=>{n(e.id),u(!1)},collapsedGroups:a,onToggleGroup:e=>{o(t=>{let n=new Set(t);return n.has(e)?n.delete(e):n.add(e),n})},theme:s,onToggleTheme:()=>c(e=>e===`dark`?`light`:`dark`),mobileOpen:l,onCloseMobile:()=>u(!1)}),l&&(0,M.jsx)(`div`,{className:`scrim`,onClick:()=>u(!1)}),(0,M.jsxs)(`div`,{className:`main`,children:[(0,M.jsxs)(`div`,{className:`mobile-topbar`,children:[(0,M.jsx)(`button`,{type:`button`,className:`hamburger-btn`,onClick:()=>u(!0),title:`Open menu`,"aria-label":`Open menu`,children:(0,M.jsx)(ze,{size:18})}),(0,M.jsxs)(`span`,{className:`mobile-topbar-title`,children:[d.number,`. `,d.title]})]}),(0,M.jsx)(`div`,{className:`content`,children:(0,M.jsx)(Xr,{problem:d},d.id)})]})]}):(0,M.jsx)(`div`,{style:{padding:40,fontFamily:`monospace`,color:`var(--text-muted)`},children:`No problems found in src/content/problems/. Add a .md file to get started.`})}var Qr=document.getElementById(`root`);if(!Qr)throw Error(`Root element #root not found in index.html`);(0,v.createRoot)(Qr).render((0,M.jsx)(_.StrictMode,{children:(0,M.jsx)(Zr,{})}));