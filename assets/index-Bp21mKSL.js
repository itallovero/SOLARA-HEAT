var e=Object.defineProperty,t=(t,n)=>{let r=Object.setPrototypeOf({},null);for(var i in t)e(r,i,{get:t[i],enumerable:!0});return n&1||e(r,Symbol.toStringTag,{value:`Module`}),n&2?r:Object.preventExtensions(r)};(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n,r,i,a,o,s,c,l,u,d=1e3,f=1001,p=1002,m=1003,h=1004,g=1005,_=1006,v=1007,y=1008,b=1009,x=1010,S=1011,C=1012,w=1013,T=1014,E=1015,D=1016,O=1017,k=1018,A=1020,j=35902,ee=35899,M=1021,te=1022,N=1023,ne=1026,P=1027,re=1028,ie=1029,ae=1030,oe=1031,se=1033,ce=33776,F=33777,le=33778,ue=33779,de=35840,fe=35841,pe=35842,me=35843,he=36196,ge=37492,_e=37496,ve=37488,ye=37489,be=37490,xe=37491,Se=37808,Ce=37809,we=37810,Te=37811,Ee=37812,De=37813,Oe=37814,ke=37815,Ae=37816,je=37817,Me=37818,Ne=37819,I=37820,Pe=37821,Fe=36492,Ie=36494,L=36495,Le=36283,R=36284,Re=36285,ze=36286,Be=2300,Ve=2301,He=2302,Ue=2303,We=2400,Ge=2401,Ke=2402,qe=3200,Je=`srgb`,Ye=`srgb-linear`,Xe=`linear`,Ze=`srgb`,Qe=7680,$e=35044,et=35048,tt=2e3;function nt(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function rt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function it(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function at(){let e=it(`canvas`);return e.style.display=`block`,e}var ot={};function st(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function ct(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=ct(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function lt(...e){let t=e.join(` `);t in ot||(ot[t]=!0,z(...e))}function ut(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var dt={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},ft=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},pt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),mt=Math.PI/180,ht=180/Math.PI;function gt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(pt[e&255]+pt[e>>8&255]+pt[e>>16&255]+pt[e>>24&255]+`-`+pt[t&255]+pt[t>>8&255]+`-`+pt[t>>16&15|64]+pt[t>>24&255]+`-`+pt[n&63|128]+pt[n>>8&255]+`-`+pt[n>>16&255]+pt[n>>24&255]+pt[r&255]+pt[r>>8&255]+pt[r>>16&255]+pt[r>>24&255]).toLowerCase()}function _t(e,t,n){return Math.max(t,Math.min(n,e))}function vt(e,t){return(e%t+t)%t}function yt(e,t,n){return(1-n)*e+n*t}function bt(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function xt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function St(e,t){if(t.constructor===Float32Array)return e;let n=xt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Ct(e,t){if(t.constructor===Float32Array)return e;let n=xt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}c=Symbol.iterator;var V=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[c](){yield this.x,yield this.y}};n=V,n.prototype.isVector2=!0;var wt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(_t(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};l=Symbol.iterator;var H=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Et.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Et.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Tt.copy(this).projectOnVector(e),this.sub(Tt)}reflect(e){return this.sub(Tt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(_t(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[l](){yield this.x,yield this.y,yield this.z}};r=H,r.prototype.isVector3=!0;var Tt=new H,Et=new wt,U=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return lt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Dt.makeScale(e,t)),this}rotate(e){return lt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Dt.makeRotation(-e)),this}translate(e,t){return lt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Dt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};i=U,i.prototype.isMatrix3=!0;var Dt=new U,Ot=new U().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kt=new U().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function At(){let e={enabled:!0,workingColorSpace:Ye,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=Mt(e.r),e.g=Mt(e.g),e.b=Mt(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Nt(e.r),e.g=Nt(e.g),e.b=Nt(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?Xe:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[Ye]:{primaries:t,whitePoint:r,transfer:Xe,toXYZ:Ot,fromXYZ:kt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:Je},outputColorSpaceConfig:{drawingBufferColorSpace:Je}},[Je]:{primaries:t,whitePoint:r,transfer:Ze,toXYZ:Ot,fromXYZ:kt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:Je}}}),e}var jt=At();function Mt(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Nt(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Pt,Ft=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Pt===void 0&&(Pt=it(`canvas`)),Pt.width=e.width,Pt.height=e.height;let t=Pt.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Pt}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=it(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=Mt(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(Mt(t[e]/255)*255):t[e]=Mt(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},It=0,Lt=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:It++}),this.uuid=gt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(Rt(r[t].image)):e.push(Rt(r[t]))}else e=Rt(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function Rt(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?Ft.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var zt=0,Bt=new H,Vt=class e extends ft{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=f,i=f,a=_,o=y,s=N,c=b,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zt++}),this.uuid=gt(),this.name=``,this.source=new Lt(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new V(0,0),this.repeat=new V(1,1),this.center=new V(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new U,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Bt).x}get height(){return this.source.getSize(Bt).y}get depth(){return this.source.getSize(Bt).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case d:e.x-=Math.floor(e.x);break;case f:e.x=e.x<0?0:1;break;case p:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case d:e.y-=Math.floor(e.y);break;case f:e.y=e.y<0?0:1;break;case p:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Vt.DEFAULT_IMAGE=null,Vt.DEFAULT_MAPPING=300,Vt.DEFAULT_ANISOTROPY=1,u=Symbol.iterator;var Ht=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=_t(this.x,e.x,t.x),this.y=_t(this.y,e.y,t.y),this.z=_t(this.z,e.z,t.z),this.w=_t(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=_t(this.x,e,t),this.y=_t(this.y,e,t),this.z=_t(this.z,e,t),this.w=_t(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(_t(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[u](){yield this.x,yield this.y,yield this.z,yield this.w}};a=Ht,a.prototype.isVector4=!0;var Ut=class extends ft{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:_,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Ht(0,0,e,t),this.scissorTest=!1,this.viewport=new Ht(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new Vt({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:_,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Lt(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},Wt=class extends Ut{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Gt=class extends Vt{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=m,this.minFilter=m,this.wrapR=f,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},Kt=class extends Vt{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=m,this.minFilter=m,this.wrapR=f,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},W=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/qt.setFromMatrixColumn(e,0).length(),i=1/qt.setFromMatrixColumn(e,1).length(),a=1/qt.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Yt,e,Xt)}lookAt(e,t,n){let r=this.elements;return $t.subVectors(e,t),$t.lengthSq()===0&&($t.z=1),$t.normalize(),Zt.crossVectors(n,$t),Zt.lengthSq()===0&&(Math.abs(n.z)===1?$t.x+=1e-4:$t.z+=1e-4,$t.normalize(),Zt.crossVectors(n,$t)),Zt.normalize(),Qt.crossVectors($t,Zt),r[0]=Zt.x,r[4]=Qt.x,r[8]=$t.x,r[1]=Zt.y,r[5]=Qt.y,r[9]=$t.y,r[2]=Zt.z,r[6]=Qt.z,r[10]=$t.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],N=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*N,i[12]=a*w+o*O+s*ee+c*ne,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*N,i[13]=l*w+u*O+d*ee+f*ne,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*N,i[14]=p*w+m*O+h*ee+g*ne,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*N,i[15]=_*w+v*O+y*ee+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=qt.set(r[0],r[1],r[2]).length(),o=qt.set(r[4],r[5],r[6]).length(),s=qt.set(r[8],r[9],r[10]).length();i<0&&(a=-a),Jt.copy(this);let c=1/a,l=1/o,u=1/s;return Jt.elements[0]*=c,Jt.elements[1]*=c,Jt.elements[2]*=c,Jt.elements[4]*=l,Jt.elements[5]*=l,Jt.elements[6]*=l,Jt.elements[8]*=u,Jt.elements[9]*=u,Jt.elements[10]*=u,t.setFromRotationMatrix(Jt),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=tt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=tt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};o=W,o.prototype.isMatrix4=!0;var qt=new H,Jt=new W,Yt=new H(0,0,0),Xt=new H(1,1,1),Zt=new H,Qt=new H,$t=new H,en=new W,tn=new wt,nn=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(_t(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-_t(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(_t(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-_t(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(_t(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-_t(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return en.makeRotationFromQuaternion(e),this.setFromRotationMatrix(en,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return tn.setFromEuler(this),this.setFromQuaternion(tn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};nn.DEFAULT_ORDER=`XYZ`;var rn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},an=0,on=new H,sn=new wt,cn=new W,ln=new H,un=new H,dn=new H,fn=new wt,pn=new H(1,0,0),mn=new H(0,1,0),hn=new H(0,0,1),gn={type:`added`},_n={type:`removed`},vn={type:`childadded`,child:null},yn={type:`childremoved`,child:null},bn=class e extends ft{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:an++}),this.uuid=gt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new H,n=new nn,r=new wt,i=new H(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new W},normalMatrix:{value:new U}}),this.matrix=new W,this.matrixWorld=new W,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new rn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return sn.setFromAxisAngle(e,t),this.quaternion.multiply(sn),this}rotateOnWorldAxis(e,t){return sn.setFromAxisAngle(e,t),this.quaternion.premultiply(sn),this}rotateX(e){return this.rotateOnAxis(pn,e)}rotateY(e){return this.rotateOnAxis(mn,e)}rotateZ(e){return this.rotateOnAxis(hn,e)}translateOnAxis(e,t){return on.copy(e).applyQuaternion(this.quaternion),this.position.add(on.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(pn,e)}translateY(e){return this.translateOnAxis(mn,e)}translateZ(e){return this.translateOnAxis(hn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(cn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ln.copy(e):ln.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),un.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?cn.lookAt(un,ln,this.up):cn.lookAt(ln,un,this.up),this.quaternion.setFromRotationMatrix(cn),r&&(cn.extractRotation(r.matrixWorld),sn.setFromRotationMatrix(cn),this.quaternion.premultiply(sn.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(B(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(gn),vn.child=e,this.dispatchEvent(vn),vn.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(_n),yn.child=e,this.dispatchEvent(yn),yn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),cn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),cn.multiply(e.parent.matrixWorld)),e.applyMatrix4(cn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(gn),vn.child=e,this.dispatchEvent(vn),vn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(un,e,dn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(un,fn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};bn.DEFAULT_UP=new H(0,1,0),bn.DEFAULT_MATRIX_AUTO_UPDATE=!0,bn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var xn=class extends bn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},Sn={type:`move`},Cn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new xn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Tn={h:0,s:0,l:0},En={h:0,s:0,l:0};function Dn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var G=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Je){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,jt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=jt.workingColorSpace){return this.r=e,this.g=t,this.b=n,jt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=jt.workingColorSpace){if(e=vt(e,1),t=_t(t,0,1),n=_t(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Dn(i,r,e+1/3),this.g=Dn(i,r,e),this.b=Dn(i,r,e-1/3)}return jt.colorSpaceToWorking(this,r),this}setStyle(e,t=Je){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Je){let n=wn[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mt(e.r),this.g=Mt(e.g),this.b=Mt(e.b),this}copyLinearToSRGB(e){return this.r=Nt(e.r),this.g=Nt(e.g),this.b=Nt(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Je){return jt.workingToColorSpace(On.copy(this),e),Math.round(_t(On.r*255,0,255))*65536+Math.round(_t(On.g*255,0,255))*256+Math.round(_t(On.b*255,0,255))}getHexString(e=Je){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=jt.workingColorSpace){jt.workingToColorSpace(On.copy(this),t);let n=On.r,r=On.g,i=On.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=jt.workingColorSpace){return jt.workingToColorSpace(On.copy(this),t),e.r=On.r,e.g=On.g,e.b=On.b,e}getStyle(e=Je){jt.workingToColorSpace(On.copy(this),e);let t=On.r,n=On.g,r=On.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Tn),this.setHSL(Tn.h+e,Tn.s+t,Tn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Tn),e.getHSL(En);let n=yt(Tn.h,En.h,t),r=yt(Tn.s,En.s,t),i=yt(Tn.l,En.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},On=new G;G.NAMES=wn;var kn=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new G(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},An=class extends bn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new nn,this.environmentIntensity=1,this.environmentRotation=new nn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},jn=new H,Mn=new H,Nn=new H,Pn=new H,Fn=new H,In=new H,Ln=new H,Rn=new H,zn=new H,Bn=new H,Vn=new Ht,Hn=new Ht,Un=new Ht,Wn=class e{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),jn.subVectors(e,t),r.cross(jn);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){jn.subVectors(r,t),Mn.subVectors(n,t),Nn.subVectors(e,t);let a=jn.dot(jn),o=jn.dot(Mn),s=jn.dot(Nn),c=Mn.dot(Mn),l=Mn.dot(Nn),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Pn)!==null&&Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Pn)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Pn.x),s.addScaledVector(a,Pn.y),s.addScaledVector(o,Pn.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Vn.setScalar(0),Hn.setScalar(0),Un.setScalar(0),Vn.fromBufferAttribute(e,t),Hn.fromBufferAttribute(e,n),Un.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Vn,i.x),a.addScaledVector(Hn,i.y),a.addScaledVector(Un,i.z),a}static isFrontFacing(e,t,n,r){return jn.subVectors(n,t),Mn.subVectors(e,t),jn.cross(Mn).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),Mn.subVectors(this.a,this.b),jn.cross(Mn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Fn.subVectors(r,n),In.subVectors(i,n),Rn.subVectors(e,n);let s=Fn.dot(Rn),c=In.dot(Rn);if(s<=0&&c<=0)return t.copy(n);zn.subVectors(e,r);let l=Fn.dot(zn),u=In.dot(zn);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Fn,a);Bn.subVectors(e,i);let f=Fn.dot(Bn),p=In.dot(Bn);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(In,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ln.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ln,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Fn,a).addScaledVector(In,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gn=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(qn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(qn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=qn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,qn):qn.fromBufferAttribute(r,t),qn.applyMatrix4(e.matrixWorld),this.expandByPoint(qn);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),Jn.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),Jn.copy(e.boundingBox)),Jn.applyMatrix4(e.matrixWorld),this.union(Jn)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,qn),qn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(tr),nr.subVectors(this.max,tr),Yn.subVectors(e.a,tr),Xn.subVectors(e.b,tr),Zn.subVectors(e.c,tr),Qn.subVectors(Xn,Yn),$n.subVectors(Zn,Xn),er.subVectors(Yn,Zn);let t=[0,-Qn.z,Qn.y,0,-$n.z,$n.y,0,-er.z,er.y,Qn.z,0,-Qn.x,$n.z,0,-$n.x,er.z,0,-er.x,-Qn.y,Qn.x,0,-$n.y,$n.x,0,-er.y,er.x,0];return!ar(t,Yn,Xn,Zn,nr)||(t=[1,0,0,0,1,0,0,0,1],!ar(t,Yn,Xn,Zn,nr))?!1:(rr.crossVectors(Qn,$n),t=[rr.x,rr.y,rr.z],ar(t,Yn,Xn,Zn,nr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,qn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(qn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(Kn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Kn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Kn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Kn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Kn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Kn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Kn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Kn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Kn)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Kn=[new H,new H,new H,new H,new H,new H,new H,new H],qn=new H,Jn=new Gn,Yn=new H,Xn=new H,Zn=new H,Qn=new H,$n=new H,er=new H,tr=new H,nr=new H,rr=new H,ir=new H;function ar(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){ir.fromArray(e,a);let o=i.x*Math.abs(ir.x)+i.y*Math.abs(ir.y)+i.z*Math.abs(ir.z),s=t.dot(ir),c=n.dot(ir),l=r.dot(ir);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var or=new H,sr=new V,cr=0,lr=class extends ft{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:cr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=$e,this.updateRanges=[],this.gpuType=E,this.version=0,this._normalizationScale=e===void 0?void 0:xt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)sr.fromBufferAttribute(this,t),sr.applyMatrix3(e),this.setXY(t,sr.x,sr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)or.fromBufferAttribute(this,t),or.applyMatrix3(e),this.setXYZ(t,or.x,or.y,or.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)or.fromBufferAttribute(this,t),or.applyMatrix4(e),this.setXYZ(t,or.x,or.y,or.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)or.fromBufferAttribute(this,t),or.applyNormalMatrix(e),this.setXYZ(t,or.x,or.y,or.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)or.fromBufferAttribute(this,t),or.transformDirection(e),this.setXYZ(t,or.x,or.y,or.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?St(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Ct(e,this.array):Math.round(e*t)}},ur=class extends lr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},dr=class extends lr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},K=class extends lr{constructor(e,t,n){super(new Float32Array(e),t,n)}},fr=new Gn,pr=new H,mr=new H,hr=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?fr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;pr.subVectors(e,this.center);let t=pr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(pr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(mr.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(pr.copy(e.center).add(mr)),this.expandByPoint(pr.copy(e.center).sub(mr))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},gr=0,_r=new W,vr=new bn,yr=new H,br=new Gn,xr=new Gn,Sr=new H,Cr=class e extends ft{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gr++}),this.uuid=gt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(nt(e)?dr:ur)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new U().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return _r.makeRotationFromQuaternion(e),this.applyMatrix4(_r),this}rotateX(e){return _r.makeRotationX(e),this.applyMatrix4(_r),this}rotateY(e){return _r.makeRotationY(e),this.applyMatrix4(_r),this}rotateZ(e){return _r.makeRotationZ(e),this.applyMatrix4(_r),this}translate(e,t,n){return _r.makeTranslation(e,t,n),this.applyMatrix4(_r),this}scale(e,t,n){return _r.makeScale(e,t,n),this.applyMatrix4(_r),this}lookAt(e){return vr.lookAt(e),vr.updateMatrix(),this.applyMatrix4(vr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(yr).negate(),this.translate(yr.x,yr.y,yr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new K(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];br.setFromBufferAttribute(n),this.morphTargetsRelative?(Sr.addVectors(this.boundingBox.min,br.min),this.boundingBox.expandByPoint(Sr),Sr.addVectors(this.boundingBox.max,br.max),this.boundingBox.expandByPoint(Sr)):(this.boundingBox.expandByPoint(br.min),this.boundingBox.expandByPoint(br.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new H,1/0);else if(e){let n=this.boundingSphere.center;if(br.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];xr.setFromBufferAttribute(n),this.morphTargetsRelative?(Sr.addVectors(br.min,xr.min),br.expandByPoint(Sr),Sr.addVectors(br.max,xr.max),br.expandByPoint(Sr)):(br.expandByPoint(xr.min),br.expandByPoint(xr.max))}br.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Sr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Sr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Sr.fromBufferAttribute(a,t),o&&(yr.fromBufferAttribute(e,t),Sr.add(yr)),r=Math.max(r,n.distanceToSquared(Sr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new lr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new H,s[e]=new H;let l=new H,u=new H,d=new H,f=new V,p=new V,m=new V,h=new H,g=new H;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new H,b=new H,x=new H,S=new H;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new lr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new H,i=new H,a=new H,o=new H,s=new H,c=new H,l=new H,u=new H;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Sr.fromBufferAttribute(e,t),Sr.normalize(),e.setXYZ(t,Sr.x,Sr.y,Sr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new lr(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},wr=new H,Tr=new H,Er=new U,Dr=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=wr.subVectors(n,t).cross(Tr.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(wr),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Er.getNormalMatrix(e),r=this.coplanarPoint(wr).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Or=0,kr=class extends ft{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Or++}),this.uuid=gt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new G(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Qe,this.stencilZFail=Qe,this.stencilZPass=Qe,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new G().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new Dr().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new V().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new V().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},Ar=new H,jr=new H,Mr=new H,Nr=new H,Pr=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ar)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=Ar.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ar.copy(this.origin).addScaledVector(this.direction,t),Ar.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){jr.copy(e).add(t).multiplyScalar(.5),Mr.copy(t).sub(e).normalize(),Nr.copy(this.origin).sub(jr);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Mr),o=Nr.dot(this.direction),s=-Nr.dot(Mr),c=Nr.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(jr).addScaledVector(Mr,d),f}intersectSphere(e,t){if(e.radius<0)return null;Ar.subVectors(e.center,this.origin);let n=Ar.dot(this.direction),r=Ar.dot(Ar)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,Ar)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,N=C/w,ne=1/w,P=T-te*D,re=E-N*D,ie=O-te*A,ae=k-N*A,oe=j-te*M,se=ee-N*M,ce=oe*ae-se*ie,F=P*se-re*oe,le=ie*re-ae*P;if(r){if(ce<0||F<0||le<0)return null}else if((ce<0||F<0||le<0)&&(ce>0||F>0||le>0))return null;let ue=ce+F+le;if(ue===0)return null;let de=ne*(ce*D+F*A+le*M);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Fr=class extends kr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ir=new W,Lr=new Pr,Rr=new hr,zr=new H,Br=new H,Vr=new H,Hr=new H,Ur=new H,Wr=new H,Gr=new H,Kr=new H,qr=class extends bn{constructor(e=new Cr,t=new Fr){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){Wr.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(Ur.fromBufferAttribute(s,e),a?Wr.addScaledVector(Ur,r):Wr.addScaledVector(Ur.sub(t),r))}t.add(Wr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Rr.copy(n.boundingSphere),Rr.applyMatrix4(i),Lr.copy(e.ray).recast(e.near),Rr.containsPoint(Lr.origin)===!1&&(Lr.intersectSphere(Rr,zr)===null||Lr.origin.distanceToSquared(zr)>(e.far-e.near)**2)||(Ir.copy(i).invert(),Lr.copy(e.ray).applyMatrix4(Ir),(n.boundingBox===null||Lr.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Lr)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Yr(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Yr(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Yr(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Yr(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Jr(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Kr.copy(s),Kr.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Kr);return l<n.near||l>n.far?null:{distance:l,point:Kr.clone(),object:e}}function Yr(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,Br),e.getVertexPosition(c,Vr),e.getVertexPosition(l,Hr);let u=Jr(e,t,n,r,Br,Vr,Hr,Gr);if(u){let e=new H;Wn.getBarycoord(Gr,Br,Vr,Hr,e),i&&(u.uv=Wn.getInterpolatedAttribute(i,s,c,l,e,new V)),a&&(u.uv1=Wn.getInterpolatedAttribute(a,s,c,l,e,new V)),o&&(u.normal=Wn.getInterpolatedAttribute(o,s,c,l,e,new H),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new H,materialIndex:0};Wn.getNormal(Br,Vr,Hr,t.normal),u.face=t,u.barycoord=e}return u}var Xr=class extends Vt{constructor(e=null,t=1,n=1,r,i,a,o,s,c=m,l=m,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zr=class extends lr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qr=new W,$r=new W,ei=[],ti=new Gn,ni=new W,ri=new qr,ii=new hr,ai=class extends qr{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,ni)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qr),ti.copy(e.boundingBox).applyMatrix4(Qr),this.boundingBox.union(ti)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new hr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qr),ii.copy(e.boundingSphere).applyMatrix4(Qr),this.boundingSphere.union(ii)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ri.geometry=this.geometry,ri.material=this.material,ri.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ii.copy(this.boundingSphere),ii.applyMatrix4(n),e.ray.intersectsSphere(ii)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Qr),$r.multiplyMatrices(n,Qr),ri.matrixWorld=$r,ri.raycast(e,ei);for(let e=0,n=ei.length;e<n;e++){let n=ei[e];n.instanceId=i,n.object=this,t.push(n)}ei.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Zr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xr(new Float32Array(r*this.count),r,this.count,re,E));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},oi=new hr,si=new V(.5,.5),ci=new H,li=class{constructor(e=new Dr,t=new Dr,n=new Dr,r=new Dr,i=new Dr,a=new Dr){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=tt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oi)}intersectsSprite(e){return oi.center.set(0,0,0),oi.radius=.7071067811865476+si.distanceTo(e.center),oi.applyMatrix4(e.matrixWorld),this.intersectsSphere(oi)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ci.x=r.normal.x>0?e.max.x:e.min.x,ci.y=r.normal.y>0?e.max.y:e.min.y,ci.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ci)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ui=new W,di=class e{constructor(){this.coordinateSystem=tt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ui.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new li),n[e].setFromProjectionMatrix(ui,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new li),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},fi=class extends kr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new G(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},pi=new H,mi=new H,hi=new W,gi=new Pr,_i=new hr,vi=new H,yi=new H,bi=class extends bn{constructor(e=new Cr,t=new fi){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)pi.fromBufferAttribute(t,e-1),mi.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=pi.distanceTo(mi);e.setAttribute(`lineDistance`,new K(n,1))}else z(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),_i.copy(n.boundingSphere),_i.applyMatrix4(r),_i.radius+=i,e.ray.intersectsSphere(_i)===!1)return;hi.copy(r).invert(),gi.copy(e.ray).applyMatrix4(hi);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=xi(this,e,gi,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=xi(this,e,gi,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=xi(this,e,gi,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=xi(this,e,gi,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function xi(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(pi.fromBufferAttribute(s,i),mi.fromBufferAttribute(s,a),n.distanceSqToSegment(pi,mi,vi,yi)>r)return;vi.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(vi);if(!(c<t.near||c>t.far))return{distance:c,point:yi.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var Si=new H,Ci=new H,wi=class extends bi{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)Si.fromBufferAttribute(t,e),Ci.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+Si.distanceTo(Ci);e.setAttribute(`lineDistance`,new K(n,1))}else z(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Ti=class extends kr{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new G(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ei=new W,Di=new Pr,Oi=new hr,ki=new H,Ai=class extends bn{constructor(e=new Cr,t=new Ti){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Oi.copy(n.boundingSphere),Oi.applyMatrix4(r),Oi.radius+=i,e.ray.intersectsSphere(Oi)===!1)return;Ei.copy(r).invert(),Di.copy(e.ray).applyMatrix4(Ei);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ki.fromBufferAttribute(l,n),ji(ki,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ki.fromBufferAttribute(l,a),ji(ki,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function ji(e,t,n,r,i,a,o){let s=Di.distanceSqToPoint(e);if(s<n){let n=new H;Di.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Mi=class extends Vt{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ni=class extends Vt{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},Pi=class extends Vt{constructor(e,t,n=T,r,i,a,o=m,s=m,c,l=ne,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Lt(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Fi=class extends Pi{constructor(e,t=T,n=301,r,i,a=m,o=m,s,c=ne){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ii=class extends Vt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},q=class e extends Cr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new H;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Li=class e extends Cr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new H,l=new V;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new K(a,3)),this.setAttribute(`normal`,new K(o,3)),this.setAttribute(`uv`,new K(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Ri=class e extends Cr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function _(){let a=new H,_=new H,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new V,m=new H,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},zi=class e extends Ri{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Bi=class e extends Cr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new K(i,3)),this.setAttribute(`normal`,new K(i.slice(),3)),this.setAttribute(`uv`,new K(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new H,r=new H,i=new H;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new H;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new H;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new H,t=new H,n=new H,r=new H,o=new V,s=new V,c=new V;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Vi=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new V:new H);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],i=[],a=[],o=new H,s=new W;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new H)}i[0]=new H,a[0]=new H;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(_t(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(_t(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},Hi=class extends Vi{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new V){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ui=class extends Hi{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Wi(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Gi=new H,Ki=new H,qi=new Wi,Ji=new Wi,Yi=new Wi,Xi=class extends Vi{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Ki.subVectors(r[0],r[1]).add(r[0]),c=Ki);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Gi.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Gi),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),qi.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),Ji.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Yi.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(qi.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),Ji.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Yi.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(qi.calc(s),Ji.calc(s),Yi.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zi(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Qi(e,t){let n=1-e;return n*n*t}function $i(e,t){return 2*(1-e)*e*t}function ea(e,t){return e*e*t}function ta(e,t,n,r){return Qi(e,t)+$i(e,n)+ea(e,r)}function na(e,t){let n=1-e;return n*n*n*t}function ra(e,t){let n=1-e;return 3*n*n*e*t}function ia(e,t){return 3*(1-e)*e*e*t}function aa(e,t){return e*e*e*t}function oa(e,t,n,r,i){return na(e,t)+ra(e,n)+ia(e,r)+aa(e,i)}var sa=class extends Vi{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(oa(e,r.x,i.x,a.x,o.x),oa(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ca=class extends Vi{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(oa(e,r.x,i.x,a.x,o.x),oa(e,r.y,i.y,a.y,o.y),oa(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},la=class extends Vi{constructor(e=new V,t=new V){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ua=class extends Vi{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},da=class extends Vi{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ta(e,r.x,i.x,a.x),ta(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},fa=class extends Vi{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(ta(e,r.x,i.x,a.x),ta(e,r.y,i.y,a.y),ta(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},pa=class extends Vi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new V){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Zi(o,s.x,c.x,l.x,u.x),Zi(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new V().fromArray(n))}return this}},ma=Object.freeze({__proto__:null,ArcCurve:Ui,CatmullRomCurve3:Xi,CubicBezierCurve:sa,CubicBezierCurve3:ca,EllipseCurve:Hi,LineCurve:la,LineCurve3:ua,QuadraticBezierCurve:da,QuadraticBezierCurve3:fa,SplineCurve:pa}),ha=class extends Vi{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ma[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ma[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ga=class extends ha{constructor(e){super(),this.type=`Path`,this.currentPoint=new V,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new la(this.currentPoint.clone(),new V(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new da(this.currentPoint.clone(),new V(e,t),new V(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new sa(this.currentPoint.clone(),new V(e,t),new V(n,r),new V(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new pa([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new Hi(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},_a=class extends ga{constructor(e){super(e),this.uuid=gt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ga().fromJSON(n))}return this}};function va(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ya(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=Ea(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return xa(a,o,n,s,c,l,0),o}function ya(e,t,n,r,i){let a;if(i===Xa(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=qa(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=qa(i/r|0,e[i],e[i+1],a);return a&&za(a,a.next)&&(Ja(a),a=a.next),a}function ba(e,t){if(!e)return e;t||(t=e);let n=e,r;do if(r=!1,!n.steiner&&(za(n,n.next)||Ra(n.prev,n,n.next)===0)){if(Ja(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function xa(e,t,n,r,i,a,o){if(!e)return;!o&&a&&ja(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?Ca(e,r,i,a):Sa(e))t.push(c.i,e.i,l.i),Ja(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=wa(ba(e),t),xa(e,t,n,r,i,a,2)):o===2&&Ta(e,t,n,r,i,a):xa(ba(e),t,n,r,i,a,1);break}}}function Sa(e){let t=e.prev,n=e,r=e.next;if(Ra(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Ia(i,s,a,c,o,l,m.x,m.y)&&Ra(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Ca(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Ra(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Na(p,m,t,n,r),v=Na(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ia(s,u,c,d,l,f,y.x,y.y)&&Ra(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ia(s,u,c,d,l,f,b.x,b.y)&&Ra(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Ia(s,u,c,d,l,f,y.x,y.y)&&Ra(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Ia(s,u,c,d,l,f,b.x,b.y)&&Ra(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function wa(e,t){let n=e;do{let r=n.prev,i=n.next.next;!za(r,i)&&Ba(r,n,n.next,i)&&Wa(r,i)&&Wa(i,r)&&(t.push(r.i,n.i,i.i),Ja(n),Ja(n.next),n=e=i),n=n.next}while(n!==e);return ba(n)}function Ta(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&La(o,e)){let s=Ka(o,e);o=ba(o,o.next),s=ba(s,s.next),xa(o,t,n,r,i,a,0),xa(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Ea(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ya(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(Pa(o))}i.sort(Da);for(let e=0;e<i.length;e++)n=Oa(i[e],n);return n}function Da(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function Oa(e,t){let n=ka(e,t);if(!n)return t;let r=Ka(n,e);return ba(r,r.next),ba(n,n.next)}function ka(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(za(e,n))return n;do{if(za(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Fa(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Wa(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Aa(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function Aa(e,t){return Ra(e.prev,e,t.prev)<0&&Ra(t.next,e,e.next)<0}function ja(e,t,n,r){let i=e;do i.z===0&&(i.z=Na(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,Ma(i)}function Ma(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Na(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function Pa(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Fa(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Ia(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Fa(e,t,n,r,i,a,o,s)}function La(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!Ua(e,t)&&(Wa(e,t)&&Wa(t,e)&&Ga(e,t)&&(Ra(e.prev,e,t.prev)||Ra(e,t.prev,t))||za(e,t)&&Ra(e.prev,e,e.next)>0&&Ra(t.prev,t,t.next)>0)}function Ra(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function za(e,t){return e.x===t.x&&e.y===t.y}function Ba(e,t,n,r){let i=Ha(Ra(e,t,n)),a=Ha(Ra(e,t,r)),o=Ha(Ra(n,r,e)),s=Ha(Ra(n,r,t));return!!(i!==a&&o!==s||i===0&&Va(e,n,t)||a===0&&Va(e,r,t)||o===0&&Va(n,e,r)||s===0&&Va(n,t,r))}function Va(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Ha(e){return e>0?1:e<0?-1:0}function Ua(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ba(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Wa(e,t){return Ra(e.prev,e,e.next)<0?Ra(e,t,e.next)>=0&&Ra(e,e.prev,t)>=0:Ra(e,t,e.prev)<0||Ra(e,e.next,t)<0}function Ga(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Ka(e,t){let n=Ya(e.i,e.x,e.y),r=Ya(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function qa(e,t,n,r){let i=Ya(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Ja(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function Ya(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xa(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Za=class{static triangulate(e,t,n=2){return va(e,t,n)}},Qa=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];$a(e),eo(n,e);let a=e.length;t.forEach($a);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,eo(n,t[e]);let o=Za.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function $a(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function eo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var to=class e extends Cr{constructor(e=new _a([new V(.5,.5),new V(-.5,.5),new V(-.5,-.5),new V(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new K(r,3)),this.setAttribute(`uv`,new K(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?no:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new H,b=new H,x=new H}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!Qa.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];Qa.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||B(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new V(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new V(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,te=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),te=te.concat(M)}let N;if(p===0)N=Qa.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}N=Qa.triangulateShape(e,t)}let ne=N.length,P=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],P):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],P):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}re(),ie();function re(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ne;e++){let n=N[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ne;e++){let n=N[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ne;e++){let t=N[e];se(t[2],t[1],t[0])}for(let e=0;e<ne;e++){let t=N[e];se(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ie(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){F(e),F(t),F(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);le(o[0]),le(o[1]),le(o[2])}function ce(e,t,i,a){F(e),F(t),F(a),F(t),F(i),F(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);le(s[0]),le(s[1]),le(s[3]),le(s[1]),le(s[2]),le(s[3])}function F(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function le(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return ro(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ma[i.type]().fromJSON(i)),new e(r,t.options)}},no={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new V(a,o),new V(s,c),new V(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new V(o,1-c),new V(l,1-d),new V(f,1-m),new V(h,1-_)]:[new V(s,1-c),new V(u,1-d),new V(p,1-m),new V(g,1-_)]}};function ro(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var io=class e extends Bi{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},ao=class e extends Cr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},oo=class e extends Cr{constructor(e=.5,t=1,n=32,r=1,i=0,a=Math.PI*2){super(),this.type=`RingGeometry`,this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:i,thetaLength:a},n=Math.max(3,n),r=Math.max(1,r);let o=[],s=[],c=[],l=[],u=e,d=(t-e)/r,f=new H,p=new V;for(let e=0;e<=r;e++){for(let e=0;e<=n;e++){let r=i+e/n*a;f.x=u*Math.cos(r),f.y=u*Math.sin(r),s.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/t+1)/2,p.y=(f.y/t+1)/2,l.push(p.x,p.y)}u+=d}for(let e=0;e<r;e++){let t=e*(n+1);for(let e=0;e<n;e++){let r=e+t,i=r,a=r+n+1,s=r+n+2,c=r+1;o.push(i,a,c),o.push(a,s,c)}}this.setIndex(o),this.setAttribute(`position`,new K(s,3)),this.setAttribute(`normal`,new K(c,3)),this.setAttribute(`uv`,new K(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}},so=class e extends Cr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new H,d=new H,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new K(p,3)),this.setAttribute(`normal`,new K(m,3)),this.setAttribute(`uv`,new K(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},co=class e extends Cr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new H,f=new H,p=new H;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new K(c,3)),this.setAttribute(`normal`,new K(l,3)),this.setAttribute(`uv`,new K(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},lo=class e extends Cr{constructor(e=new fa(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new H,s=new H,c=new V,l=new H,u=[],d=[],f=[],p=[];m(),this.setIndex(p),this.setAttribute(`position`,new K(u,3)),this.setAttribute(`normal`,new K(d,3)),this.setAttribute(`uv`,new K(f,2));function m(){for(let e=0;e<t;e++)h(e);h(i===!1?t:0),_(),g()}function h(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function g(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}function _(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new ma[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function uo(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(po(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(po(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function fo(e){let t={};for(let n=0;n<e.length;n++){let r=uo(e[n]);for(let e in r)t[e]=r[e]}return t}function po(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function mo(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function ho(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:jt.workingColorSpace}var go={clone:uo,merge:fo},_o=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vo=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,yo=class extends kr{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_o,this.fragmentShader=vo,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=uo(e.uniforms),this.uniformsGroups=mo(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new G().setHex(r.value);break;case`v2`:this.uniforms[n].value=new V().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Ht().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new W().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},bo=class extends yo{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},xo=class extends kr{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new G(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new G(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new V(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new nn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},So=class extends kr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=qe,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Co=class extends kr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function wo(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function To(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var Eo=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},Do=class extends Eo{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:We,endingEnd:We}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ge:i=e,o=2*t-n;break;case Ke:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case Ge:a=e,s=2*n-t;break;case Ke:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},Oo=class extends Eo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},ko=class extends Eo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Ao=class extends Eo{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=No(n,t,g,y,r);i[p]=jo(x,o,_,b,m)}return i}};function jo(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Mo(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function No(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=jo(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Mo(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Po=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=wo(t,this.TimeBufferType),this.values=wo(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:wo(e.times,Array),values:wo(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),To(e.settings)&&(n.settings={inTangents:wo(e.settings.inTangents,Array),outTangents:wo(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new ko(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Oo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Do(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new Ao(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Be:t=this.InterpolantFactoryMethodDiscrete;break;case Ve:t=this.InterpolantFactoryMethodLinear;break;case He:t=this.InterpolantFactoryMethodSmooth;break;case Ue:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Be;case this.InterpolantFactoryMethodLinear:return Ve;case this.InterpolantFactoryMethodSmooth:return He;case this.InterpolantFactoryMethodBezier:return Ue}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;To(this.settings)&&(Fo(this.settings.inTangents,e),Fo(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;To(this.settings)&&(Io(this.settings.inTangents,e),Io(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&rt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===He,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,To(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Fo(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Io(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Po.prototype.ValueTypeName=``,Po.prototype.TimeBufferType=Float32Array,Po.prototype.ValueBufferType=Float32Array,Po.prototype.DefaultInterpolation=Ve;var Lo=class extends Po{constructor(e,t,n){super(e,t,n)}};Lo.prototype.ValueTypeName=`bool`,Lo.prototype.ValueBufferType=Array,Lo.prototype.DefaultInterpolation=Be,Lo.prototype.InterpolantFactoryMethodLinear=void 0,Lo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends Po{constructor(e,t,n,r){super(e,t,n,r)}};Ro.prototype.ValueTypeName=`color`;var zo=class extends Po{constructor(e,t,n,r){super(e,t,n,r)}};zo.prototype.ValueTypeName=`number`;var Bo=class extends Eo{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)wt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Vo=class extends Po{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Bo(this.times,this.values,this.getValueSize(),e)}};Vo.prototype.ValueTypeName=`quaternion`,Vo.prototype.InterpolantFactoryMethodSmooth=void 0;var Ho=class extends Po{constructor(e,t,n){super(e,t,n)}};Ho.prototype.ValueTypeName=`string`,Ho.prototype.ValueBufferType=Array,Ho.prototype.DefaultInterpolation=Be,Ho.prototype.InterpolantFactoryMethodLinear=void 0,Ho.prototype.InterpolantFactoryMethodSmooth=void 0;var Uo=class extends Po{constructor(e,t,n,r){super(e,t,n,r)}};Uo.prototype.ValueTypeName=`vector`;var Wo=class extends bn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new G(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Go=class extends Wo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new G(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ko=new W,qo=new H,Jo=new H,Yo=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new V(512,512),this.mapType=b,this.map=null,this.mapPass=null,this.matrix=new W,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new li,this._frameExtents=new V(1,1),this._viewportCount=1,this._viewports=[new Ht(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;qo.setFromMatrixPosition(e.matrixWorld),t.position.copy(qo),Jo.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jo),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ko.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ko,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ko)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Xo=new H,Zo=new wt,Qo=new H,$o=class extends bn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new W,this.projectionMatrix=new W,this.projectionMatrixInverse=new W,this.coordinateSystem=tt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Xo,Zo,Qo),Qo.x===1&&Qo.y===1&&Qo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,Zo,Qo.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(Xo,Zo,Qo),Qo.x===1&&Qo.y===1&&Qo.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Xo,Zo,Qo.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},es=new H,ts=new V,ns=new V,rs=class extends $o{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=ht*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(mt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return ht*2*Math.atan(Math.tan(mt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){es.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(es.x,es.y).multiplyScalar(-e/es.z),es.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(es.x,es.y).multiplyScalar(-e/es.z)}getViewSize(e,t){return this.getViewBounds(e,ts,ns),t.subVectors(ns,ts)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(mt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},is=class extends Yo{constructor(){super(new rs(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=ht*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},as=class extends Wo{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new is}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},os=class extends Yo{constructor(){super(new rs(90,1,.5,500)),this.isPointLightShadow=!0}},ss=class extends Wo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new os}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},cs=class extends $o{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},ls=class extends Yo{constructor(){super(new cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},us=class extends Wo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(bn.DEFAULT_UP),this.updateMatrix(),this.target=new bn,this.shadow=new ls}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ds=-90,fs=1,ps=class extends bn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new rs(ds,fs,e,t);r.layers=this.layers,this.add(r);let i=new rs(ds,fs,e,t);i.layers=this.layers,this.add(i);let a=new rs(ds,fs,e,t);a.layers=this.layers,this.add(a);let o=new rs(ds,fs,e,t);o.layers=this.layers,this.add(o);let s=new rs(ds,fs,e,t);s.layers=this.layers,this.add(s);let c=new rs(ds,fs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ms=class extends rs{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},hs=class{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=gs.bind(this),e.addEventListener(`visibilitychange`,this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener(`visibilitychange`,this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e===void 0?performance.now():e)-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}};function gs(){this._document.hidden===!1&&this.reset()}var _s=`\\[\\]\\.:\\/`,vs=RegExp(`[\\[\\]\\.:\\/]`,`g`),ys=`[^\\[\\]\\.:\\/]`,bs=`[^`+_s.replace(`\\.`,``)+`]`,xs=`((?:WC+[\\/:])*)`.replace(`WC`,ys),Ss=`(WCOD+)?`.replace(`WCOD`,bs),Cs=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,ys),ws=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,ys),Ts=RegExp(`^`+xs+Ss+Cs+ws+`$`),Es=[`material`,`materials`,`bones`,`map`],Ds=class{constructor(e,t,n){let r=n||Os.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Os=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(vs,``)}static parseTrackName(e){let t=Ts.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);Es.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Os.Composite=Ds,Os.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},Os.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},Os.prototype.GetterByBindingType=[Os.prototype._getValue_direct,Os.prototype._getValue_array,Os.prototype._getValue_arrayElement,Os.prototype._getValue_toArray],Os.prototype.SetterByBindingTypeAndVersioning=[[Os.prototype._setValue_direct,Os.prototype._setValue_direct_setNeedsUpdate,Os.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Os.prototype._setValue_array,Os.prototype._setValue_array_setNeedsUpdate,Os.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Os.prototype._setValue_arrayElement,Os.prototype._setValue_arrayElement_setNeedsUpdate,Os.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Os.prototype._setValue_fromArray,Os.prototype._setValue_fromArray_setNeedsUpdate,Os.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],s=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},s.prototype.isMatrix2=!0;function ks(e,t,n,r){let i=As(r);switch(n){case M:return e*t;case re:case ie:return e*t/i.components*i.byteLength;case ae:case oe:return e*t*2/i.components*i.byteLength;case te:return e*t*3/i.components*i.byteLength;case N:case se:return e*t*4/i.components*i.byteLength;case ce:case F:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case le:case ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case fe:case me:return Math.max(e,16)*Math.max(t,8)/4;case de:case pe:return Math.max(e,8)*Math.max(t,8)/2;case he:case ge:case ve:case ye:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case _e:case be:case xe:case Se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ce:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case we:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ee:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case De:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Oe:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case ke:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ae:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case je:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case Me:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case Ne:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case I:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case Pe:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Fe:case Ie:case L:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Le:case R:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Re:case ze:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function As(e){switch(e){case b:case x:return{byteLength:1,components:1};case C:case S:case D:return{byteLength:2,components:1};case O:case k:return{byteLength:2,components:4};case T:case w:case E:return{byteLength:4,components:1};case j:case ee:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function js(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Ms(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function a(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function o(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:i,remove:a,update:o}}var Ns={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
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
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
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
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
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
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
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
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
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
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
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
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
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
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,common:`#define PI 3.141592653589793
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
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
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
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
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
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
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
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
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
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
}`,lights_fragment_begin:`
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
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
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
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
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
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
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
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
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
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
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
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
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
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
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
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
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
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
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
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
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
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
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
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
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
}`,depth_frag:`#if DEPTH_PACKING == 3200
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
}`,distance_vert:`#define DISTANCE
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
}`,distance_frag:`#define DISTANCE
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
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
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
}`,linedashed_frag:`uniform vec3 diffuse;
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
}`,meshbasic_vert:`#include <common>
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
}`,meshbasic_frag:`uniform vec3 diffuse;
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
}`,meshlambert_vert:`#define LAMBERT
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
}`,meshlambert_frag:`#define LAMBERT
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
}`,meshmatcap_vert:`#define MATCAP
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
}`,meshmatcap_frag:`#define MATCAP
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
}`,meshnormal_vert:`#define NORMAL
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
}`,meshnormal_frag:`#define NORMAL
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
}`,meshphong_vert:`#define PHONG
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
}`,meshphong_frag:`#define PHONG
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
}`,meshphysical_vert:`#define STANDARD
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
}`,meshphysical_frag:`#define STANDARD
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
}`,meshtoon_vert:`#define TOON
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
}`,meshtoon_frag:`#define TOON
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
}`,points_vert:`uniform float size;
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
}`,points_frag:`uniform vec3 diffuse;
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
}`,shadow_vert:`#include <common>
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
}`,shadow_frag:`uniform vec3 color;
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
}`,sprite_vert:`uniform float rotation;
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
}`,sprite_frag:`uniform vec3 diffuse;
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
}`},J={common:{diffuse:{value:new G(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new U}},envmap:{envMap:{value:null},envMapRotation:{value:new U},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new U}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new U}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new U},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new U},normalScale:{value:new V(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new U},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new U}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new U}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new U}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new G(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new G(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0},uvTransform:{value:new U}},sprite:{diffuse:{value:new G(0xffffff)},opacity:{value:1},center:{value:new V(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new U},alphaMap:{value:null},alphaMapTransform:{value:new U},alphaTest:{value:0}}},Ps={basic:{uniforms:fo([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:Ns.meshbasic_vert,fragmentShader:Ns.meshbasic_frag},lambert:{uniforms:fo([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new G(0)},envMapIntensity:{value:1}}]),vertexShader:Ns.meshlambert_vert,fragmentShader:Ns.meshlambert_frag},phong:{uniforms:fo([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new G(0)},specular:{value:new G(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Ns.meshphong_vert,fragmentShader:Ns.meshphong_frag},standard:{uniforms:fo([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new G(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ns.meshphysical_vert,fragmentShader:Ns.meshphysical_frag},toon:{uniforms:fo([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new G(0)}}]),vertexShader:Ns.meshtoon_vert,fragmentShader:Ns.meshtoon_frag},matcap:{uniforms:fo([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:Ns.meshmatcap_vert,fragmentShader:Ns.meshmatcap_frag},points:{uniforms:fo([J.points,J.fog]),vertexShader:Ns.points_vert,fragmentShader:Ns.points_frag},dashed:{uniforms:fo([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ns.linedashed_vert,fragmentShader:Ns.linedashed_frag},depth:{uniforms:fo([J.common,J.displacementmap]),vertexShader:Ns.depth_vert,fragmentShader:Ns.depth_frag},normal:{uniforms:fo([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:Ns.meshnormal_vert,fragmentShader:Ns.meshnormal_frag},sprite:{uniforms:fo([J.sprite,J.fog]),vertexShader:Ns.sprite_vert,fragmentShader:Ns.sprite_frag},background:{uniforms:{uvTransform:{value:new U},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ns.background_vert,fragmentShader:Ns.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new U}},vertexShader:Ns.backgroundCube_vert,fragmentShader:Ns.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ns.cube_vert,fragmentShader:Ns.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ns.equirect_vert,fragmentShader:Ns.equirect_frag},distance:{uniforms:fo([J.common,J.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ns.distance_vert,fragmentShader:Ns.distance_frag},shadow:{uniforms:fo([J.lights,J.fog,{color:{value:new G(0)},opacity:{value:1}}]),vertexShader:Ns.shadow_vert,fragmentShader:Ns.shadow_frag}};Ps.physical={uniforms:fo([Ps.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new U},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new U},clearcoatNormalScale:{value:new V(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new U},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new U},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new U},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new U},sheen:{value:0},sheenColor:{value:new G(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new U},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new U},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new U},transmissionSamplerSize:{value:new V},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new U},attenuationDistance:{value:0},attenuationColor:{value:new G(0)},specularColor:{value:new G(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new U},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new U},anisotropyVector:{value:new V},anisotropyMap:{value:null},anisotropyMapTransform:{value:new U}}]),vertexShader:Ns.meshphysical_vert,fragmentShader:Ns.meshphysical_frag};var Fs={r:0,b:0,g:0},Is=new W,Ls=new U;Ls.set(-1,0,0,0,1,0,0,0,1);function Rs(e,t,n,r,i,a){let o=new G(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t){let r=!1,i=p(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function h(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new qr(new q(1,1,1),new yo({name:`BackgroundCubeMaterial`,uniforms:uo(Ps.backgroundCube.uniforms),vertexShader:Ps.backgroundCube.vertexShader,fragmentShader:Ps.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Is.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Ls),l.material.toneMapped=jt.getTransfer(i.colorSpace)!==Ze,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new qr(new ao(2,2),new yo({name:`BackgroundMaterial`,uniforms:uo(Ps.background.uniforms),vertexShader:Ps.background.vertexShader,fragmentShader:Ps.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=jt.getTransfer(i.colorSpace)!==Ze,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function g(t,r){t.getRGB(Fs,ho(e)),n.buffers.color.setClear(Fs.r,Fs.g,Fs.b,r,a)}function _(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:m,addToRenderList:h,dispose:_}}function zs(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Bs(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Vs(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(z(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Hs(e){let t=this,n=null,r=0,i=!1,a=!1,o=new Dr,s=new U,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var Us=class extends Wt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Mi(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new q(5,5,5),i=new yo({name:`CubemapFromEquirect`,uniforms:uo(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new qr(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=_),new ps(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Ws=256,Gs=3,Ks=20,qs=256,Js=16,Ys=3,Xs=new H,Zs=new G,Qs=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new ps(1,10,null),this._boxMesh=new qr(new q(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=Xs}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(Zs));let h=new ps(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ac(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ic(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ws,bt(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?Ws:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=$s(e,!1,!1),n=Math.log2(e)-Gs;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=$s(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=ac()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=ic()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=tc(),this._integrationMaterial=nc());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/Js);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-Ys)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(qs*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=rc());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function $s(e,t,n){return new Us(e,{minFilter:y,generateMipmaps:t,type:D,colorSpace:Ye,depthBuffer:n})}function ec(e,t,n){return new yo({name:e,uniforms:t,vertexShader:Ns.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function tc(){return ec(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${qs}u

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
	`)}function nc(){return ec(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Js}},`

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
	`)}function rc(){return ec(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Ks}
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
	`)}function ic(){return ec(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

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
	`)}function ac(){return ec(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function oc(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Us(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new Qs(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new Qs(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function sc(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&lt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function cc(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?dr:ur)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function lc(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function uc(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function dc(e,t,n){let r=new WeakMap,i=new Ht;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Gt(h,p,m,u);g.type=E,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new V(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function fc(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var pc={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function mc(e,t,n,r,i,a){let o=new Wt(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Cr;u.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new K([0,2,0,0,2,0],2));let d=new bo({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new qr(u,d),p=new cs(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new Wt(t,n,{type:D,depthBuffer:!1,stencilBuffer:!1}),c=new Wt(t,n,{type:D,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new Pi(t,n),a===!0&&(l.format=P,l.type=A)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},jt.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=pc[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var hc=new Vt,gc=new Pi(1,1),_c=new Fi(1),vc=new Gt,yc=new Kt,bc=new Mi,xc=[],Sc=[],Cc=new Float32Array(16),wc=new Float32Array(9),Tc=new Float32Array(4);function Ec(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=xc[i];if(a===void 0&&(a=new Float32Array(i),xc[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Dc(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Oc(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function kc(e,t){let n=Sc[t];n===void 0&&(n=new Int32Array(t),Sc[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Ac(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function jc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Dc(n,t))return;e.uniform2fv(this.addr,t),Oc(n,t)}}function Mc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Dc(n,t))return;e.uniform3fv(this.addr,t),Oc(n,t)}}function Nc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Dc(n,t))return;e.uniform4fv(this.addr,t),Oc(n,t)}}function Pc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Dc(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Oc(n,t)}else{if(Dc(n,r))return;Tc.set(r),e.uniformMatrix2fv(this.addr,!1,Tc),Oc(n,r)}}function Fc(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Dc(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Oc(n,t)}else{if(Dc(n,r))return;wc.set(r),e.uniformMatrix3fv(this.addr,!1,wc),Oc(n,r)}}function Ic(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Dc(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Oc(n,t)}else{if(Dc(n,r))return;Cc.set(r),e.uniformMatrix4fv(this.addr,!1,Cc),Oc(n,r)}}function Lc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Rc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Dc(n,t))return;e.uniform2iv(this.addr,t),Oc(n,t)}}function zc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Dc(n,t))return;e.uniform3iv(this.addr,t),Oc(n,t)}}function Bc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Dc(n,t))return;e.uniform4iv(this.addr,t),Oc(n,t)}}function Vc(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function Hc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Dc(n,t))return;e.uniform2uiv(this.addr,t),Oc(n,t)}}function Uc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Dc(n,t))return;e.uniform3uiv(this.addr,t),Oc(n,t)}}function Wc(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Dc(n,t))return;e.uniform4uiv(this.addr,t),Oc(n,t)}}function Gc(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Kc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Gc(gc):hc,n.setTexture2D(t||a,i)}function qc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||yc,i)}function Jc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Gc(_c):bc,n.setTextureCube(t||a,i)}function Yc(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||vc,i)}function Xc(e){switch(e){case 5126:return Ac;case 35664:return jc;case 35665:return Mc;case 35666:return Nc;case 35674:return Pc;case 35675:return Fc;case 35676:return Ic;case 5124:case 35670:return Lc;case 35667:case 35671:return Rc;case 35668:case 35672:return zc;case 35669:case 35673:return Bc;case 5125:return Vc;case 36294:return Hc;case 36295:return Uc;case 36296:return Wc;case 35678:case 36198:case 36298:case 36306:case 35682:return Kc;case 35679:case 36299:case 36307:return qc;case 35680:case 36300:case 36308:case 36293:return Jc;case 36289:case 36303:case 36311:case 36292:return Yc}}function Zc(e,t){e.uniform1fv(this.addr,t)}function Qc(e,t){let n=Ec(t,this.size,2);e.uniform2fv(this.addr,n)}function $c(e,t){let n=Ec(t,this.size,3);e.uniform3fv(this.addr,n)}function el(e,t){let n=Ec(t,this.size,4);e.uniform4fv(this.addr,n)}function tl(e,t){let n=Ec(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function nl(e,t){let n=Ec(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function rl(e,t){let n=Ec(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function il(e,t){e.uniform1iv(this.addr,t)}function al(e,t){e.uniform2iv(this.addr,t)}function ol(e,t){e.uniform3iv(this.addr,t)}function sl(e,t){e.uniform4iv(this.addr,t)}function cl(e,t){e.uniform1uiv(this.addr,t)}function ll(e,t){e.uniform2uiv(this.addr,t)}function ul(e,t){e.uniform3uiv(this.addr,t)}function dl(e,t){e.uniform4uiv(this.addr,t)}function fl(e,t,n){let r=this.cache,i=t.length,a=kc(n,i);Dc(r,a)||(e.uniform1iv(this.addr,a),Oc(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Gc(gc):hc;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function pl(e,t,n){let r=this.cache,i=t.length,a=kc(n,i);Dc(r,a)||(e.uniform1iv(this.addr,a),Oc(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||yc,a[e])}function ml(e,t,n){let r=this.cache,i=t.length,a=kc(n,i);Dc(r,a)||(e.uniform1iv(this.addr,a),Oc(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Gc(_c):bc;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function hl(e,t,n){let r=this.cache,i=t.length,a=kc(n,i);Dc(r,a)||(e.uniform1iv(this.addr,a),Oc(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||vc,a[e])}function gl(e){switch(e){case 5126:return Zc;case 35664:return Qc;case 35665:return $c;case 35666:return el;case 35674:return tl;case 35675:return nl;case 35676:return rl;case 5124:case 35670:return il;case 35667:case 35671:return al;case 35668:case 35672:return ol;case 35669:case 35673:return sl;case 5125:return cl;case 36294:return ll;case 36295:return ul;case 36296:return dl;case 35678:case 36198:case 36298:case 36306:case 35682:return fl;case 35679:case 36299:case 36307:return pl;case 35680:case 36300:case 36308:case 36293:return ml;case 36289:case 36303:case 36311:case 36292:return hl}}var _l=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Xc(t.type)}},vl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gl(t.type)}},yl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},bl=/(\w+)(\])?(\[|\.)?/g;function xl(e,t){e.seq.push(t),e.map[t.id]=t}function Sl(e,t,n){let r=e.name,i=r.length;for(bl.lastIndex=0;;){let a=bl.exec(r),o=bl.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){xl(n,l===void 0?new _l(s,e,t):new vl(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new yl(s),xl(n,e)),n=e}}}var Cl=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Sl(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function wl(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Tl=37297,El=0;function Dl(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Ol=new U;function kl(e){jt._getMatrix(Ol,jt.workingColorSpace,e);let t=`mat3( ${Ol.elements.map(e=>e.toFixed(4))} )`;switch(jt.getTransfer(e)){case Xe:return[t,`LinearTransferOETF`];case Ze:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Al(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Dl(e.getShaderSource(t),r)}return i}function jl(e,t){let n=kl(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Ml={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Nl(e,t){let n=Ml[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var Pl=new H;function Fl(){return jt.getLuminanceCoefficients(Pl),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${Pl.x.toFixed(4)}, ${Pl.y.toFixed(4)}, ${Pl.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Il(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(zl).join(`
`)}function Ll(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Rl(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function zl(e){return e!==``}function Bl(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vl(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Hl=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ul(e){return e.replace(Hl,Wl)}function Wl(e,t){let n=Ns[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Ul(n)}var Gl=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kl(e){return e.replace(Gl,ql)}function ql(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function Jl(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var Yl={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function Xl(e){return Yl[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var Zl={302:`ENVMAP_MODE_REFRACTION`};function Ql(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:Zl[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var $l={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function eu(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:$l[e.combine]||`ENVMAP_BLENDING_NONE`}function tu(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=Xl(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=Ql(n),d=eu(n),f=Il(n),p=Ll(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(zl).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(zl).join(`
`),g.length>0&&(g+=`
`)):(h=[Jl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(zl).join(`
`),g=[Jl(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Ns.tonemapping_pars_fragment,n.toneMapping===0?``:Nl(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Ns.colorspace_pars_fragment,jl(`linearToOutputTexel`,n.outputColorSpace),Fl(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(zl).join(`
`)),o=Ul(o),o=Bl(o,n),o=Vl(o,n),s=Ul(s),s=Bl(s,n),s=Vl(s,n),o=Kl(o),s=Kl(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=wl(i,i.VERTEX_SHADER,v),x=wl(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Al(i,b,`vertex`),n=Al(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Cl(i,m),w=Rl(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Tl)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=El++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var nu=0,ru=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new iu(e),t.set(e,n)),n}},iu=class{constructor(e){this.id=nu++,this.code=e,this.usedTimes=0}};function au(e){return e===1030||e===37490||e===36285}function ou(e,t,n,r,i,a){let o=new rn,s=new ru,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Ps[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,te=!!i.map,N=!!i.matcap,ne=!!b,P=ne&&b.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,F=!!i.metalnessMap,le=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,De=!!i.specularMap,Oe=!!i.specularColorMap,ke=!!i.specularIntensityMap,Ae=_e&&!!i.transmissionMap,je=_e&&!!i.thicknessMap,Me=!!i.gradientMap,Ne=!!i.alphaMap,I=i.alphaTest>0,Pe=!!i.alphaHash,Fe=!!i.extensions,Ie=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let L=P?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Le={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:jt.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:N,envMap:ne,envMapMode:ne&&b.mapping,envMapPMREM:P,envMapMaxLod:P?L.length-1:null,envMapSize:P?L[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&au(i.normalMap.format),metalnessMap:F,roughnessMap:le,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:Oe,specularIntensityMap:ke,transmission:_e,transmissionMap:Ae,thicknessMap:je,gradientMap:Me,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ne,alphaTest:I,alphaHash:Pe,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:F&&p(i.metalnessMap.channel),roughnessMapUv:le&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:De&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:ke&&p(i.specularIntensityMap.channel),transmissionMapUv:Ae&&p(i.transmissionMap.channel),thicknessMapUv:je&&p(i.thicknessMap.channel),alphaMapUv:Ne&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(oe||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||Ne),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&jt.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&jt.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Fe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Fe&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function h(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(g(n,t),_(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Ps[t];n=go.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new tu(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function su(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function cu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function lu(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function uu(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||cu),r.length>1&&r.sort(t||lu),i.length>1&&i.sort(t||lu)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function du(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new uu,e.set(t,[i])):n>=r.length?(i=new uu,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function fu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new H,color:new G};break;case`SpotLight`:n={position:new H,direction:new H,color:new G,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new H,color:new G,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new H,skyColor:new G,groundColor:new G};break;case`RectAreaLight`:n={color:new G,position:new H,halfWidth:new H,halfHeight:new H}}return e[t.id]=n,n}}}function pu(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new V,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var mu=0;function hu(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function gu(e){let t=new fu,n=pu(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new H);let i=new H,a=new W,o=new W;function s(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(hu);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=mu++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function _u(e){let t=new gu(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function vu(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new _u(e),t.set(n,[a])):r>=i.length?(a=new _u(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var yu=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bu=`uniform sampler2D shadow_pass;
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
}`,xu=[new H(1,0,0),new H(-1,0,0),new H(0,1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1)],Su=[new H(0,-1,0),new H(0,-1,0),new H(0,0,1),new H(0,0,-1),new H(0,-1,0),new H(0,-1,0)],Cu=new W,wu=new H,Tu=new H;function Eu(e,t,n){let r=new li,i=new V,a=new V,o=new Ht,s=new So,c=new Co,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new yo({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new V},radius:{value:4}},vertexShader:yu,fragmentShader:bu}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let h=new Cr;h.setAttribute(`position`,new lr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let g=new qr(h,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=y!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y));let g=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=g,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new Wt(i.x,i.y,{format:ae,type:D,minFilter:_,magFilter:_,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new Pi(i.x,i.y,E),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ne,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=m,d.map.depthTexture.magFilter=m}else l.isPointLight?(d.map=new Us(i.x),d.map.depthTexture=new Fi(i.x,T)):(d.map=new Wt(i.x,i.y),d.map.depthTexture=new Pi(i.x,i.y,T)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ne,this.type===1?(d.map.depthTexture.compareFunction=g?518:515,d.map.depthTexture.minFilter=_,d.map.depthTexture.magFilter=_):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=m,d.map.depthTexture.magFilter=m);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let y=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),wu.setFromMatrixPosition(l.matrixWorld),e.position.copy(wu),Tu.copy(e.position),Tu.add(xu[t]),e.up.copy(Su[t]),e.lookAt(Tu),e.updateMatrixWorld(),n.makeTranslation(-wu.x,-wu.y,-wu.z),Cu.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Cu,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,y,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(g);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new Wt(i.x,i.y,{format:ae,type:D}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,g,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,g,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=x(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)S(l[e],i,a,o,s,c)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Du(e,t){function n(){let t=!1,n=new Ht,r=null,i=new Ht(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?F(e.DEPTH_TEST):le(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=dt[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?F(e.STENCIL_TEST):le(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,te=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),M=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(N)[1]),M=te>=1);let ne=null,P={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new Ht().fromArray(re),oe=new Ht().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),F(e.DEPTH_TEST),o.setFunc(3),_e(!1),ve(1),F(e.CULL_FACE),he(0);function F(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function le(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,t===e.DRAW_FRAMEBUFFER&&(f[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(f[e.DRAW_FRAMEBUFFER]=n),!0)}function de(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function fe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let pe={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};pe[103]=e.MIN,pe[104]=e.MAX;let me={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function he(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(le(e.BLEND),g=!1);else if(g===!1&&(F(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a=a||n,o=o||r,s=s||i,(n!==v||a!==x)&&(e.blendEquationSeparate(pe[n],pe[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(me[r],me[i],me[o],me[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function ge(t,n){t.side===2?le(e.CULL_FACE):F(e.CULL_FACE);let r=t.side===1;n&&(r=!r),_e(r),t.blending===1&&t.transparent===!1?he(0):he(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),be(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?F(e.SAMPLE_ALPHA_TO_COVERAGE):le(e.SAMPLE_ALPHA_TO_COVERAGE)}function _e(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ve(t){t===0?le(e.CULL_FACE):(F(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function ye(t){t!==k&&(M&&e.lineWidth(t),k=t)}function be(t,n,r){t?(F(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):le(e.POLYGON_OFFSET_FILL)}function xe(t){t?F(e.SCISSOR_TEST):le(e.SCISSOR_TEST)}function Se(t){t===void 0&&(t=e.TEXTURE0+ee-1),ne!==t&&(e.activeTexture(t),ne=t)}function Ce(t,n,r){r===void 0&&(r=ne===null?e.TEXTURE0+ee-1:ne);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(ne!==r&&(e.activeTexture(r),ne=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function we(){let t=P[ne];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Te(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ee(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function De(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Oe(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function ke(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function je(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Me(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Ne(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}}function I(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}}function Pe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Fe(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function Ie(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function L(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function Le(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function R(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},ne=null,P={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new G(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:F,disable:le,bindFramebuffer:ue,drawBuffers:de,useProgram:fe,setBlending:he,setMaterial:ge,setFlipSided:_e,setCullFace:ve,setLineWidth:ye,setPolygonOffset:be,setScissorTest:xe,activeTexture:Se,bindTexture:Ce,unbindTexture:we,compressedTexImage2D:Te,compressedTexImage3D:Ee,texImage2D:Ne,texImage3D:I,pixelStorei:Fe,getParameter:Pe,updateUBOMapping:Le,uniformBlockBinding:R,texStorage2D:je,texStorage3D:Me,texSubImage2D:De,texSubImage3D:Oe,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ae,scissor:Ie,viewport:L,reset:Re}}function Ou(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new V,u=new WeakMap,b=new Set,x,S=new WeakMap,C=new Set,w=new FinalizationRegistry(e=>C.delete(e)),T=!1;try{T=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function E(e,t){return T?new OffscreenCanvas(e,t):it(`canvas`)}function D(e,t,n){let r=1,i=Ae(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=E(n,a));let o=t?E(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function O(e){return e.generateMipmaps}function k(t){e.generateMipmap(t)}function A(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function j(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?Xe:jt.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function ee(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function M(e,t){return O(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function te(e){let t=new WeakRef(e);r.get(e).__ref=t,C.add(t),w.register(e,t,t)}function N(e){let t=r.get(e).__ref;t!==void 0&&(C.delete(t),w.unregister(t))}function ne(e){ie(e.target)}function re(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,ne),N(e),oe(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&b.delete(e)}function ae(e){e.removeEventListener(`dispose`,re),N(e),ce(e)}function oe(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&se(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}function se(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}function ce(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let F=0;function le(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function ue(t,i){let a=r.get(t);if(t.isVideoTexture&&Oe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ye(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function de(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?be(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let fe={[d]:e.REPEAT,[f]:e.CLAMP_TO_EDGE,[p]:e.MIRRORED_REPEAT},pe={[m]:e.NEAREST,[h]:e.NEAREST_MIPMAP_NEAREST,[g]:e.NEAREST_MIPMAP_LINEAR,[_]:e.LINEAR,[v]:e.LINEAR_MIPMAP_NEAREST,[y]:e.LINEAR_MIPMAP_LINEAR},me={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function he(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&z(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,fe[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,fe[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,fe[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,pe[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,pe[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,me[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function ge(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),te(n));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=le(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&se(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function _e(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ve(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=_e(n.start,r.width,4),c=_e(t.start,r.width,4);n.start<=i+1&&a===c&&_e(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ye(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=ge(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=jt.getPrimaries(jt.workingColorSpace),r=o.colorSpace===``?null:jt.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=D(o.image,!1,i.maxTextureSize);t=ke(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);he(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=M(o,t);if(o.isDepthTexture)p=ee(o.format===P,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&ve(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023){if(r!==null){if(g){if(v){if(o.layerUpdates.size>0){let t=ks(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v){if(o.layerUpdates.size>0){let i=ks(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=Ae(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=Ae(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);O(o)&&o.mipmapsAutoUpdate===!0&&k(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function be(t,o,s){if(o.image.length!==6)return;let c=ge(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=jt.getPrimaries(jt.workingColorSpace),r=o.colorSpace===``?null:jt.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=D(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ke(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=j(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=M(o,h);he(e.TEXTURE_CUBE_MAP,o);let C;if(o.isDepthTexture){if(v=ee(o.format===P,o.type),b){if(y)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,v,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,h.width,h.height,0,g,_,null)}}else if(f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=Ae(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}O(o)&&o.mipmapsAutoUpdate===!0&&k(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function xe(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=j(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),De(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Ee(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function Se(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=ee(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;De(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=j(o.internalFormat,c,l,o.normalized,o.colorSpace);De(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Ee(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Ee(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Ce(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?de(i.depthTexture,0):ue(i.depthTexture,0);let u=c.__webglTexture,d=Ee(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)De(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)De(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function we(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Ce(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Ce(i.__webglFramebuffer[0],t,0):Ce(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),Se(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),Se(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Te=[];function Ee(e){return Math.min(i.maxSamples,e.samples)}function De(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Oe(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function ke(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(jt.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ae(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=F;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),F+=1,e},this.resetTextureUnits=function(){F=0},this.getTextureUnits=function(){return F},this.setTextureUnits=function(e){F=e},this.setTexture2D=ue,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ye(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ye(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=de,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&xe(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&we(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,re),te(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&De(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=j(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Ee(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),Se(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),he(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)xe(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else xe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);O(i)?k(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),he(c,a),xe(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),O(a)&&k(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),he(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)xe(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else xe(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);O(i)?k(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&we(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(O(a)&&a.mipmapsAutoUpdate===!0){let t=A(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),k(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(De(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Te.length=0,Te.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Te.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Te))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=De,this.dispose=function(){for(let e of C){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}C.clear(),b.clear()}}function ku(e,t){function n(n,r=``){let i,a=jt.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Au=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ju=`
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

}`,Mu=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ii(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new yo({vertexShader:Au,fragmentShader:ju,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qr(new ao(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nu=class extends ft{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Mu,g={},_=t.getContextAttributes(),v=null,y=null,x=[],S=[],C=new V,w=null,E=null,D=new rs;D.viewport=new Ht;let O=new rs;O.viewport=new Ht;let k=[D,O],j=new ms,ee=null,M=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new Cn,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new Cn,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new Cn,x[e]=t),t.getHandSpace()};function te(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function re(){r.removeEventListener(`select`,te),r.removeEventListener(`selectstart`,te),r.removeEventListener(`selectend`,te),r.removeEventListener(`squeeze`,te),r.removeEventListener(`squeezestart`,te),r.removeEventListener(`squeezeend`,te),r.removeEventListener(`end`,re),r.removeEventListener(`inputsourceschange`,ie);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}ee=null,M=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,F.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(C.width,C.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,te),r.addEventListener(`selectstart`,te),r.addEventListener(`selectend`,te),r.addEventListener(`squeeze`,te),r.addEventListener(`squeezestart`,te),r.addEventListener(`squeezeend`,te),r.addEventListener(`end`,re),r.addEventListener(`inputsourceschange`,ie),_.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?P:ne,a=_.stencil?A:T);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new Wt(d.textureWidth,d.textureHeight,{format:N,type:b,depthTexture:new Pi(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Wt(f.framebufferWidth,f.framebufferHeight,{format:N,type:b,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),F.setContext(r),F.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ie(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}function ae(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=O.near=D.near=t,j.far=O.far=D.far=n,(ee!==j.near||M!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),ee=j.near,M=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,O.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;ae(j,i);for(let e=0;e<a.length;e++)ae(a[e],i);j.projectionMatrix.copy(D.projectionMatrix),j.projectionMatrixInverse.copy(D.projectionMatrixInverse),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),oe(e,j,i)};function oe(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=ht*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let se=null;function ce(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=k[n];o===void 0&&(o=new rs,o.layers.enable(n),o.viewport=new Ht,k[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Ii,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}se&&se(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let F=new js;F.setAnimationLoop(ce),this.setAnimationLoop=function(e){se=e},this.dispose=function(){}}},Pu=new W,Fu=new U;Fu.set(-1,0,0,0,1,0,0,0,1);function Iu(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,ho(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Pu.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Fu),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Lu(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Ru=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),zu=null;function Bu(){return zu===null&&(zu=new Xr(Ru,16,16,ae,D),zu.name=`DFG_LUT`,zu.minFilter=_,zu.magFilter=_,zu.wrapS=f,zu.wrapT=f,zu.generateMipmaps=!1,zu.needsUpdate=!0),zu}var Vu=class{constructor(e={}){let{canvas:t=at(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=b}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([se,oe,ie]),g=new Set([b,T,C,A,O,k]),_=new Uint32Array(4),v=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]},S=null,w=null,E=[],j=[],ee=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,te=!1,N=null,ne=null,P=null,re=null;this._outputColorSpace=Je;let ae=0,ce=0,F=null,le=-1,ue=null,de=new Ht,fe=new Ht,pe=null,me=new G(0),he=0,ge=t.width,_e=t.height,ve=1,ye=null,be=null,xe=new Ht(0,0,ge,_e),Se=new Ht(0,0,ge,_e),Ce=!1,we=new li,Te=new di,Ee=!1,De=!1,Oe=new W,ke=new H,Ae=new Ht,je={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ne(){return F===null?ve:1}let I=n;function Pe(e,n){return t.getContext(e,n)}let Fe,Ie,L,Le,R,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Ye,Xe,Ze,Qe,$e,et,nt,rt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,ct,!1),t.addEventListener(`webglcontextrestored`,lt,!1),t.addEventListener(`webglcontextcreationerror`,dt,!1),I===null){let t=`webgl2`;if(I=Pe(t,e),I===null)throw Pe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}it()}catch(e){throw t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),B(`WebGLRenderer: `+e.message),e}function it(){Fe=new sc(I),Fe.init(),et=new ku(I,Fe),Ie=new Vs(I,Fe,e,et),L=new Du(I,Fe),Ie.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),ne=I.createFramebuffer(),P=I.createFramebuffer(),re=I.createFramebuffer(),Le=new uc(I),R=new su,Re=new Ou(I,Fe,L,R,Ie,et,Le),ze=new oc(M),Be=new Ms(I),nt=new zs(I,Be),Ve=new cc(I,Be,Le,nt),He=new fc(I,Ve,Be,nt,Le),Ze=new dc(I,Ie,Re),qe=new Hs(R),Ue=new ou(M,ze,Fe,Ie,nt,qe),We=new Iu(M,R),Ge=new du,Ke=new vu(Fe),Xe=new Rs(M,ze,L,He,p,s),Ye=new Eu(M,He,Ie),rt=new Lu(I,Le,Ie,L),Qe=new Bs(I,Fe,Le),$e=new lc(I,Fe,Le),Le.programs=Ue.programs,M.capabilities=Ie,M.extensions=Fe,M.properties=R,M.renderLists=Ge,M.shadowMap=Ye,M.state=L,M.info=Le}m!==1009&&(ee=new mc(m,t.width,t.height,o,r,i));let ot=new Nu(M,I);this.xr=ot,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ve},this.setPixelRatio=function(e){e!==void 0&&(ve=e,this.setSize(ge,_e,!1))},this.getSize=function(e){return e.set(ge,_e)},this.setSize=function(e,n,r=!0){ot.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(ge=e,_e=n,t.width=Math.floor(e*ve),t.height=Math.floor(n*ve),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),ee!==null&&ee.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(ge*ve,_e*ve).floor()},this.setDrawingBufferSize=function(e,n,r){ge=e,_e=n,ve=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}ee.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(xe)},this.setViewport=function(e,t,n,r){e.isVector4?xe.set(e.x,e.y,e.z,e.w):xe.set(e,t,n,r),L.viewport(de.copy(xe).multiplyScalar(Ne()).round())},this.getScissor=function(e){return e.copy(Se)},this.setScissor=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),L.scissor(fe.copy(Se).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(e){L.setScissorTest(Ce=e)},this.setOpaqueSort=function(e){ye=e},this.setTransparentSort=function(e){be=e},this.getClearColor=function(e){return e.copy(Xe.getClearColor())},this.setClearColor=function(){Xe.setClearColor(...arguments)},this.getClearAlpha=function(){return Xe.getClearAlpha()},this.setClearAlpha=function(){Xe.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(F!==null){let t=F.texture.format;e=h.has(t)}if(e){let e=F.texture.type,t=g.has(e),n=Xe.getClearColor(),r=Xe.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),N=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ct,!1),t.removeEventListener(`webglcontextrestored`,lt,!1),t.removeEventListener(`webglcontextcreationerror`,dt,!1),Xe.dispose(),Ge.dispose(),Ke.dispose(),Re.dispose(),R.dispose(),ze.dispose(),He.dispose(),Ve.dispose(),nt.dispose(),rt.dispose(),Ue.dispose(),ot.dispose(),ot.removeEventListener(`sessionstart`,vt),ot.removeEventListener(`sessionend`,yt),bt.stop()};function ct(e){e.preventDefault(),st(`WebGLRenderer: Context Lost.`),te=!0}function lt(){st(`WebGLRenderer: Context Restored.`),te=!1;let e=Le.autoReset,t=Ye.enabled,n=Ye.autoUpdate,r=Ye.needsUpdate,i=Ye.type;it(),Le.autoReset=e,Ye.enabled=t,Ye.autoUpdate=n,Ye.needsUpdate=r,Ye.type=i}function dt(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ft(e){let t=e.target;t.removeEventListener(`dispose`,ft),pt(t)}function pt(e){mt(e),R.remove(e)}function mt(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){Ue.releaseProgram(e)}),e.isShaderMaterial&&Ue.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=je);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=kt(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Ve.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;nt.setup(i,r,s,n,c);let h,g=Qe;if(c!==null&&(h=Be.get(c),g=$e,g.setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Ne()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Ne()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(Fe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?Be.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function ht(e,t,n,r){N!==null&&e.isNodeMaterial&&N.setObject(r,e),Ee===!0&&qe.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Et(e,t,r),e.side=0,e.needsUpdate=!0,Et(e,t,r),e.side=2):Et(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),N!==null&&N.renderStart(e,t,n),w=Ke.get(n),w.init(t),j.push(w),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(w.pushLight(e),e.castShadow&&w.pushShadow(e))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),De=this.localClippingEnabled,Ee=qe.init(this.clippingPlanes,De),Ee===!0&&qe.setGlobalState(this.clippingPlanes,t),N!==null&&Ye.render(w.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];ht(o,n,t,e),r.add(o)}else ht(i,n,t,e),r.add(i)}}),w=j.pop(),N!==null&&N.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Fe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let gt=null;function _t(e){gt&&gt(e)}function vt(){bt.stop()}function yt(){bt.start()}let bt=new js;bt.setAnimationLoop(_t),typeof self<`u`&&bt.setContext(self),this.setAnimationLoop=function(e){gt=e,ot.setAnimationLoop(e),e===null?bt.stop():bt.start()},ot.addEventListener(`sessionstart`,vt),ot.addEventListener(`sessionend`,yt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(te===!0)return;N!==null&&N.renderStart(e,t);let n=ot.enabled===!0&&ot.isPresenting===!0,r=ee!==null&&(F===null||n)&&ee.begin(M,F);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(ee===null||ee.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(t),t=ot.getCamera()),e.isScene===!0&&e.onBeforeRender(M,e,t,F),w=Ke.get(e,j.length),w.init(t),w.state.textureUnits=Re.getTextureUnits(),j.push(w),Oe.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Te.setFromArrayCamera(t):we.setFromProjectionMatrix(Oe,tt,t.reversedDepth),De=this.localClippingEnabled,Ee=qe.init(this.clippingPlanes,De),S=Ge.get(e,E.length),S.init(),E.push(S),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let e=M.xr.getDepthSensingMesh();e!==null&&xt(e,t,-1/0,M.sortObjects)}xt(e,t,0,M.sortObjects),S.finish(),N!==null&&N.updateLights(w.state.lightsArray),M.sortObjects===!0&&S.sort(ye,be),Me=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,Me&&Xe.addToRenderList(S,e),this.info.autoReset===!0&&this.info.reset(),Ee===!0&&qe.beginShadows();let i=w.state.shadowsArray;if(Ye.render(i,e,t),Ee===!0&&qe.endShadows(),(r&&ee.hasRenderPass())===!1){let n=S.opaque,r=S.transmissive;if(w.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Ct(n,r,e,i[t]);Me&&Xe.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];St(S,e,n,n.viewport)}}else r.length>0&&Ct(n,r,e,t),Me&&Xe.render(e),St(S,e,t)}F!==null&&ce===0&&(Re.updateMultisampleRenderTarget(F),Re.updateRenderTargetMipmap(F)),r&&ee.end(M),e.isScene===!0&&e.onAfterRender(M,e,t),nt.resetDefaultState(),le=-1,ue=null,j.pop(),j.length>0?(w=j[j.length-1],Re.setTextureUnits(w.state.textureUnits),Ee===!0&&qe.setGlobalState(M.clippingPlanes,w.state.camera)):w=null,E.pop(),S=E.length>0?E[E.length-1]:null,N!==null&&N.renderEnd()};function xt(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)w.pushLight(e),e.castShadow&&w.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&Ae.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Oe);let i=He.update(e),a=e.material;a.visible&&S.push(e,i,a,n,Ae.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Te:we;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=He.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),Ae.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),Ae.copy(e.boundingSphere.center)),Ae.applyMatrix4(e.matrixWorld).applyMatrix4(Oe)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&S.push(e,i,c,n,Ae.z,s,t)}}else a.visible&&S.push(e,i,a,n,Ae.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xt(i[e],t,n,r)}function St(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;w.setupLightsView(n),Ee===!0&&qe.setGlobalState(M.clippingPlanes,n),r&&L.viewport(de.copy(r)),i.length>0&&V(i,t,n),a.length>0&&V(a,t,n),o.length>0&&V(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function Ct(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[r.id]===void 0){let e=Fe.has(`EXT_color_buffer_half_float`)||Fe.has(`EXT_color_buffer_float`);w.state.transmissionRenderTarget[r.id]=new Wt(1,1,{generateMipmaps:!0,type:e?D:b,minFilter:y,samples:Math.max(4,Ie.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:jt.workingColorSpace})}let a=w.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*M.transmissionResolutionScale,o.w*M.transmissionResolutionScale);let s=M.getRenderTarget(),c=M.getActiveCubeFace(),l=M.getActiveMipmapLevel();M.setRenderTarget(a),M.getClearColor(me),he=M.getClearAlpha(),he<1&&M.setClearColor(0xffffff,.5),M.clear(),Me&&Xe.render(n);let u=M.toneMapping;M.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),w.setupLightsView(r),Ee===!0&&qe.setGlobalState(M.clippingPlanes,r),V(e,n,r),Re.updateMultisampleRenderTarget(a),Re.updateRenderTargetMipmap(a),Fe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,wt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(Re.updateMultisampleRenderTarget(a),Re.updateRenderTargetMipmap(a))}M.setRenderTarget(s,c,l),M.setClearColor(me,he),d!==void 0&&(r.viewport=d),M.toneMapping=u}function V(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&wt(o,t,n,s,l,c)}}function wt(e,t,n,r,i,a){N!==null&&i.isNodeMaterial&&N.setObject(e,i),e.onBeforeRender(M,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(M,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,M.renderBufferDirect(n,t,r,i,e,a),i.side=2):M.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(M,t,n,r,i,a)}function Tt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function Et(e,t,n){t.isScene!==!0&&(t=je);let r=R.get(e),i=w.state.lights,a=w.state.shadowsArray,o=i.state.version,s=Ue.getParameters(e,i.state,a,t,n,w.state.lightProbeGridArray),c=Ue.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ze.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ft),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Ot(e,s),d}else s.uniforms=Ue.getUniforms(e),N!==null&&e.isNodeMaterial&&N.build(e,n,s),e.onBeforeCompile(s,M),d=Ue.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=qe.uniform),Ot(e,s),r.needsLights=Mt(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=Tt(w.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function U(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=Et(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function Dt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Cl.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Ot(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function kt(e,t,n,r,i){t.isScene!==!0&&(t=je),Re.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=F===null?M.outputColorSpace:F.isXRRenderTarget===!0?F.texture.colorSpace:jt.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ze.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(F===null||F.isXRRenderTarget===!0)&&(h=M.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),y=w.state.lights;if(Ee===!0&&(De===!0||e!==ue)){let t=e===ue&&r.id===le;qe.setState(r,e,t)}let b=!1,S=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==y.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?b=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==qe.numPlanes||v.numIntersection!==qe.numIntersection)?b=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===Tt(w.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(S=!0):b=!0:b=!0:(b=!0,v.__version=r.version);let C=v.currentProgram;(b===!0||S===!0)&&(C=S===!0?U(r,t,i,s,h):Et(r,t,i),N&&r.isNodeMaterial&&N.onUpdateProgram(r,C,v));let T=!1,E=!1,D=!1,O=C.getUniforms(),k=v.uniforms;if(L.useProgram(C.program)&&(T=!0,E=!0,D=!0),r.id!==le&&(le=r.id,E=!0),T||ue!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),O.setValue(I,`projectionMatrix`,e.projectionMatrix),O.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=O.map.cameraPosition;t!==void 0&&t.setValue(I,ke.setFromMatrixPosition(e.matrixWorld)),Ie.logarithmicDepthBuffer&&O.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&O.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,E=!0,D=!0)}if(v.needsLights&&(y.state.sunShadowMap.length>0&&O.setValue(I,`sunShadowMap`,y.state.sunShadowMap,Re),y.state.directionalShadowMap.length>0&&O.setValue(I,`directionalShadowMap`,y.state.directionalShadowMap,Re),y.state.spotShadowMap.length>0&&O.setValue(I,`spotShadowMap`,y.state.spotShadowMap,Re),y.state.pointShadowMap.length>0&&O.setValue(I,`pointShadowMap`,y.state.pointShadowMap,Re)),i.isSkinnedMesh){O.setOptional(I,i,`bindMatrix`),O.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),O.setValue(I,`boneTexture`,e.boneTexture,Re))}i.isBatchedMesh&&(O.setOptional(I,i,`batchingTexture`),O.setValue(I,`batchingTexture`,i._matricesTexture,Re),O.setOptional(I,i,`batchingIdTexture`),O.setValue(I,`batchingIdTexture`,i._indirectTexture,Re),O.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&O.setValue(I,`batchingColorTexture`,i._colorsTexture,Re));let A=n.morphAttributes;if((A.position!==void 0||A.normal!==void 0||A.color!==void 0)&&Ze.update(i,n,C),(E||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,O.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(k.envMapIntensity.value=t.environmentIntensity),k.dfgLUT!==void 0&&(k.dfgLUT.value=Bu()),E){if(O.setValue(I,`toneMappingExposure`,M.toneMappingExposure),v.needsLights&&At(k,D),a&&r.fog===!0&&We.refreshFogUniforms(k,a),We.refreshMaterialUniforms(k,r,ve,_e,w.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=x,t=0;for(let n of w.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;k.probesSH.value=e.textures,k.probesMin.value=e.min,k.probesMax.value=e.max,k.probesResolution.value=e.resolution}Cl.upload(I,Dt(v),k,Re)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Cl.upload(I,Dt(v),k,Re),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&O.setValue(I,`center`,i.center),O.setValue(I,`modelViewMatrix`,i.modelViewMatrix),O.setValue(I,`normalMatrix`,i.normalMatrix),O.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];rt.update(n,C),rt.bind(n,C)}}return C}function At(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function Mt(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return ae},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return F},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){F=e,ae=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,L.viewport(de),L.scissor(fe),L.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)Re.setupRenderTarget(e);else if(o.__hasExternalTextures)Re.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);Re.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&Re.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(xe).multiplyScalar(ve).floor(),fe.copy(Se).multiplyScalar(ve).floor(),pe=Ce;if(n!==0&&(r=ne),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(de),L.scissor(fe),L.setScissorTest(pe),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}le=-1};function Nt(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ie.textureFormatReadable(e.format),t.__typeReadable=Ie.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){L.bindFramebuffer(I.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=Nt(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,et.convert(c),et.convert(l),a)}finally{let e=F===null?null:R.get(F).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){L.bindFramebuffer(I.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let d=Nt(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,et.convert(l),et.convert(u),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null);let p=F===null?null:R.get(F).__webglFramebuffer;L.bindFramebuffer(I.FRAMEBUFFER,p);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await ut(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,f),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(f),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;Re.setTexture2D(e,0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=et.convert(t.format),_=et.convert(t.type),v;t.isData3DTexture?(Re.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(Re.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(Re.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,P),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,re);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&Re.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?Re.setTextureCube(e,0):e.isData3DTexture?Re.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?Re.setTexture2DArray(e,0):Re.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){ae=0,ce=0,F=null,L.reset(),nt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return tt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=jt._getDrawingBufferColorSpace(e),t.unpackColorSpace=jt._getUnpackColorSpace()}},Hu={name:`CopyShader`,uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`},Uu=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error(`THREE.Pass: .render() must be implemented in derived pass.`)}dispose(){}},Wu=new cs(-1,1,1,-1,0,1),Gu=new class extends Cr{constructor(){super(),this.setAttribute(`position`,new K([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute(`uv`,new K([0,2,0,0,2,0],2))}},Ku=class{constructor(e){this._mesh=new qr(Gu,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Wu)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}},qu=class extends Uu{constructor(e,t=`tDiffuse`){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof yo?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=go.clone(e.uniforms),this.material=new yo({name:e.name===void 0?`unspecified`:e.name,defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Ku(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},Ju=class extends Uu{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let r=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(r.REPLACE,r.REPLACE,r.REPLACE),i.buffers.stencil.setFunc(r.ALWAYS,a,0xffffffff),i.buffers.stencil.setClear(o),i.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(r.EQUAL,1,0xffffffff),i.buffers.stencil.setOp(r.KEEP,r.KEEP,r.KEEP),i.buffers.stencil.setLocked(!0)}},Yu=class extends Uu{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}},Xu=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new V);this._width=n.width,this._height=n.height,t=new Wt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:D}),t.texture.name=`EffectComposer.rt1`}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name=`EffectComposer.rt2`,this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new qu(Hu),this.copyPass.material.blending=0,this.timer=new hs}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let t=0,r=this.passes.length;t<r;t++){let r=this.passes[t];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(t),r.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),r.needsSwap){if(n){let t=this.renderer.getContext(),n=this.renderer.state.buffers.stencil;n.setFunc(t.NOTEQUAL,1,0xffffffff),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),n.setFunc(t.EQUAL,1,0xffffffff)}this.swapBuffers()}Ju!==void 0&&(r instanceof Ju?n=!0:r instanceof Yu&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new V);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,r=this._height*this._pixelRatio;this.renderTarget1.setSize(n,r),this.renderTarget2.setSize(n,r);for(let e=0;e<this.passes.length;e++)this.passes[e].setSize(n,r)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}},Zu=class extends Uu{constructor(e,t,n=null,r=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=r,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new G}render(e,t,n){let r=e.autoClear;e.autoClear=!1;let i,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==1&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=r}},Qu={name:`LuminosityHighPassShader`,uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new G(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`},$u=class e extends Uu{constructor(e,t=1,n,r){super(),this.strength=t,this.radius=n,this.threshold=r,this.resolution=e===void 0?new V(256,256):new V(e.x,e.y),this.clearColor=new G(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Wt(i,a,{type:D,depthBuffer:!1}),this.renderTargetBright.texture.name=`UnrealBloomPass.bright`,this.renderTargetBright.texture.generateMipmaps=!1;for(let e=0;e<this.nMips;e++){let t=new Wt(i,a,{type:D,depthBuffer:!1});t.texture.name=`UnrealBloomPass.h`+e,t.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(t);let n=new Wt(i,a,{type:D,depthBuffer:!1});n.texture.name=`UnrealBloomPass.v`+e,n.texture.generateMipmaps=!1,this.renderTargetsVertical.push(n),i=Math.round(i/2),a=Math.round(a/2)}let o=Qu;this.highPassUniforms=go.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=r,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new yo({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];let s=[6,10,14,18,22];i=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let e=0;e<this.nMips;e++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(s[e])),this.separableBlurMaterials[e].uniforms.invSize.value=new V(1/i,1/a),i=Math.round(i/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1),new H(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=go.clone(Hu.uniforms),this.blendMaterial=new yo({uniforms:this.copyUniforms,vertexShader:Hu.vertexShader,fragmentShader:Hu.fragmentShader,premultipliedAlpha:!0,blending:2,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new G,this._oldClearAlpha=1,this._basic=new Fr,this._fsQuad=new Ku(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),r=Math.round(t/2);this.renderTargetBright.setSize(n,r);for(let e=0;e<this.nMips;e++)this.renderTargetsHorizontal[e].setSize(n,r),this.renderTargetsVertical[e].setSize(n,r),this.separableBlurMaterials[e].uniforms.invSize.value=new V(1/n,1/r),n=Math.round(n/2),r=Math.round(r/2)}render(t,n,r,i,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();let o=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=r.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=r.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let s=this.renderTargetBright;for(let n=0;n<this.nMips;n++)this._fsQuad.material=this.separableBlurMaterials[n],this.separableBlurMaterials[n].uniforms.colorTexture.value=s.texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[n]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[n].uniforms.colorTexture.value=this.renderTargetsHorizontal[n].texture,this.separableBlurMaterials[n].uniforms.direction.value=e.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[n]),t.clear(),this._fsQuad.render(t),s=this.renderTargetsVertical[n];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(r),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=o}_getSeparableBlurMaterial(e){let t=[],n=e/3;for(let r=0;r<e;r++)t.push(.39894*Math.exp(-.5*r*r/(n*n))/n);let r=[],i=[];for(let n=1;n<e;n+=2){let a=t[n],o=n+1<e?t[n+1]:0,s=a+o;r.push((n*a+(n+1)*o)/s),i.push(s)}return new yo({defines:{KERNEL_PAIRS:r.length},uniforms:{colorTexture:{value:null},invSize:{value:new V(.5,.5)},direction:{value:new V(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:r},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new yo({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};$u.BlurDirectionX=new V(1,0),$u.BlurDirectionY=new V(0,1);var ed={name:`OutputShader`,uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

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

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`},td=class extends Uu{constructor(){super(),this.isOutputPass=!0,this.uniforms=go.clone(ed.uniforms),this.material=new bo({name:ed.name,uniforms:this.uniforms,vertexShader:ed.vertexShader,fragmentShader:ed.fragmentShader}),this._fsQuad=new Ku(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},jt.getTransfer(this._outputColorSpace)===`srgb`&&(this.material.defines.SRGB_TRANSFER=``),this._toneMapping===1?this.material.defines.LINEAR_TONE_MAPPING=``:this._toneMapping===2?this.material.defines.REINHARD_TONE_MAPPING=``:this._toneMapping===3?this.material.defines.CINEON_TONE_MAPPING=``:this._toneMapping===4?this.material.defines.ACES_FILMIC_TONE_MAPPING=``:this._toneMapping===6?this.material.defines.AGX_TONE_MAPPING=``:this._toneMapping===7?this.material.defines.NEUTRAL_TONE_MAPPING=``:this._toneMapping===5&&(this.material.defines.CUSTOM_TONE_MAPPING=``),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}},nd=class{constructor(e){this.canvas=e,this.keys=new Set,this.pressed=new Set,this.mouse={dx:0,dy:0,wheel:0,left:!1,right:!1,leftPressed:!1,rightPressed:!1},this.locked=!1,this.enabled=!0,this.sensitivity=1,this.invertY=!1,window.addEventListener(`keydown`,e=>{e.repeat?this.enabled&&[`Space`,`Tab`].includes(e.code)&&e.preventDefault():(this.keys.add(e.code),this.pressed.add(e.code),this.enabled&&[`Space`,`Tab`,`ArrowUp`,`ArrowDown`,`ArrowLeft`,`ArrowRight`,`F1`,`F5`].includes(e.code)&&e.preventDefault())}),window.addEventListener(`keyup`,e=>this.keys.delete(e.code)),window.addEventListener(`blur`,()=>{this.keys.clear(),this.mouse.left=this.mouse.right=!1}),e.addEventListener(`mousedown`,e=>{!this.locked&&this.enabled&&this.requestLock(),e.button===0&&(this.mouse.left=!0,this.mouse.leftPressed=!0),e.button===2&&(this.mouse.right=!0,this.mouse.rightPressed=!0)}),window.addEventListener(`mouseup`,e=>{e.button===0&&(this.mouse.left=!1),e.button===2&&(this.mouse.right=!1)}),e.addEventListener(`contextmenu`,e=>e.preventDefault()),window.addEventListener(`mousemove`,e=>{this.locked&&(this.mouse.dx+=e.movementX,this.mouse.dy+=e.movementY)}),window.addEventListener(`wheel`,e=>{this.mouse.wheel+=Math.sign(e.deltaY)},{passive:!0}),document.addEventListener(`pointerlockchange`,()=>{this.locked=document.pointerLockElement===this.canvas,this.onLockChange&&this.onLockChange(this.locked)})}requestLock(){try{let e=this.canvas.requestPointerLock();e&&e.catch&&e.catch(()=>{})}catch{}}exitLock(){document.pointerLockElement&&document.exitPointerLock()}down(e){return this.enabled&&this.keys.has(e)}hit(e){return this.enabled&&this.pressed.has(e)}any(...e){return e.some(e=>this.down(e))}anyHit(...e){return e.some(e=>this.hit(e))}consumeMouse(){let e={dx:this.mouse.dx*this.sensitivity,dy:this.mouse.dy*this.sensitivity*(this.invertY?-1:1),wheel:this.mouse.wheel};return this.mouse.dx=0,this.mouse.dy=0,this.mouse.wheel=0,e}endFrame(){this.pressed.clear(),this.mouse.leftPressed=!1,this.mouse.rightPressed=!1}},rd=`solara-heat-settings-v1`,id=`solara-heat-save-v1`,ad={low:{quality:`low`,renderScale:.75,shadows:0,bloom:!1,density:.6,drawDistance:650,post:!1},medium:{quality:`medium`,renderScale:1,shadows:1,bloom:!0,density:.85,drawDistance:900,post:!0},high:{quality:`high`,renderScale:1,shadows:2,bloom:!0,density:1,drawDistance:1300,post:!0},ultra:{quality:`ultra`,renderScale:1.25,shadows:3,bloom:!0,density:1.2,drawDistance:1600,post:!0}},od={...ad.high,master:.85,sfx:.85,music:.5,ambient:.6,djVoice:!0,sensitivity:1,invertY:!1,autoRes:!0,fov:70,showFps:!1,minimapRotate:!0,subtitles:!0},sd=class{constructor(){this.data={...od};try{Object.assign(this.data,JSON.parse(localStorage.getItem(rd)||`{}`))}catch{}}save(){try{localStorage.setItem(rd,JSON.stringify(this.data))}catch{}}applyPreset(e){Object.assign(this.data,ad[e]),this.save()}},cd={exists(){try{return!!localStorage.getItem(id)}catch{return!1}},load(){try{return JSON.parse(localStorage.getItem(id))}catch{return null}},write(e){try{return localStorage.setItem(id,JSON.stringify(e)),!0}catch{return!1}},clear(){try{localStorage.removeItem(id)}catch{}}},Y=(e,t,n)=>e<t?t:e>n?n:e,ld=(e,t,n)=>e+(t-e)*n,ud=e=>e*e*(3-2*e),dd=(e,t,n,r)=>ld(e,t,1-Math.exp(-n*r)),fd=Math.PI*2;function pd(e){for(;e>Math.PI;)e-=fd;for(;e<-Math.PI;)e+=fd;return e}function md(e,t,n,r){return e+pd(t-e)*(1-Math.exp(-n*r))}function hd(e){let t=e>>>0,n=()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296};return n.range=(e,t)=>e+(t-e)*n(),n.int=(e,t)=>Math.floor(e+(t-e+1)*n()),n.pick=e=>e[Math.floor(n()*e.length)],n.chance=e=>n()<e,n}hd(1337);var gd=e=>e[Math.floor(Math.random()*e.length)];function _d(e){return`$`+Math.floor(e).toLocaleString(`pt-BR`)}function vd(e,t=e){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}function yd(e,{repeat:t=!0,srgb:n=!0,aniso:r=8}={}){let i=new Ni(e);return t&&(i.wrapS=i.wrapT=d),i.colorSpace=n?Je:``,i.anisotropy=r,i.generateMipmaps=!0,i.minFilter=y,i}function bd(e,t,n,r,i,a,o=1){e.fillStyle=r,e.fillRect(0,0,t,n);for(let r=0;r<t*n/(o*o)/2;r++){let r=(a()-.5)*i;e.fillStyle=r>0?`rgba(255,255,255,${r})`:`rgba(0,0,0,${-r})`,e.fillRect(Math.floor(a()*t),Math.floor(a()*n),o,o)}}function xd(e,t=2){let n=e.width,r=e.height,i=e.getContext(`2d`).getImageData(0,0,n,r).data,[a,o]=vd(n,r),s=o.createImageData(n,r),c=(e,t)=>i[((t+r)%r*n+(e+n)%n)*4]/255;for(let e=0;e<r;e++)for(let r=0;r<n;r++){let i=(c(r+1,e)-c(r-1,e))*t,a=(c(r,e+1)-c(r,e-1))*t,o=-i,l=-a,u=Math.hypot(o,l,1),d=(e*n+r)*4;s.data[d]=(o/u*.5+.5)*255,s.data[d+1]=(l/u*.5+.5)*255,s.data[d+2]=(1/u*.5+.5)*255,s.data[d+3]=255}return o.putImageData(s,0,0),yd(a,{srgb:!1})}function Sd(){let e=hd(42),t={};{let[n,r]=vd(256),[i,a]=vd(256);bd(r,256,256,`#a9a39a`,.12,e,2),a.fillStyle=`#fff`,a.fillRect(0,0,256,256);for(let t=0;t<4;t++)for(let n=0;n<4;n++){let i=.9+e()*.15;r.fillStyle=`rgba(${170*i|0},${163*i|0},${152*i|0},0.5)`,r.fillRect(n*64+2,t*64+2,60,60)}r.strokeStyle=`rgba(60,55,50,0.7)`,r.lineWidth=2,a.strokeStyle=`#555`,a.lineWidth=3;for(let e=0;e<=4;e++)r.beginPath(),r.moveTo(e*64,0),r.lineTo(e*64,256),r.stroke(),r.beginPath(),r.moveTo(0,e*64),r.lineTo(256,e*64),r.stroke(),a.beginPath(),a.moveTo(e*64,0),a.lineTo(e*64,256),a.stroke(),a.beginPath(),a.moveTo(0,e*64),a.lineTo(256,e*64),a.stroke();for(let t=0;t<30;t++)r.fillStyle=`rgba(40,35,30,${e()*.12})`,r.beginPath(),r.arc(e()*256,e()*256,4+e()*18,0,7),r.fill();t.sidewalk=yd(n),t.sidewalkN=xd(i,3)}{let[n,r]=vd(256);r.fillStyle=`#cfc8b8`,r.fillRect(0,0,256,256),r.fillStyle=`#2b2b2b`;for(let e=-1;e<3;e++){r.beginPath();for(let t=0;t<=256;t+=4){let n=e*128+64+Math.sin(t/256*Math.PI*2)*40;t===0?r.moveTo(t,n):r.lineTo(t,n)}for(let t=256;t>=0;t-=4){let n=e*128+64+34+Math.sin(t/256*Math.PI*2)*40;r.lineTo(t,n)}r.fill()}for(let t=0;t<3e3;t++)r.fillStyle=`rgba(0,0,0,${e()*.15})`,r.fillRect(e()*256,e()*256,3,3);t.calcadao=yd(n)}{let[n,r]=vd(256);bd(r,256,256,`#4d7a35`,.18,e,2);for(let t=0;t<2500;t++){let t=90+e()*70;r.strokeStyle=`rgba(${t*.55|0},${t|0},${t*.35|0},0.6)`;let n=e()*256,i=e()*256;r.beginPath(),r.moveTo(n,i),r.lineTo(n+(e()-.5)*3,i-3-e()*4),r.stroke()}for(let t=0;t<20;t++)r.fillStyle=`rgba(120,110,40,${e()*.15})`,r.beginPath(),r.arc(e()*256,e()*256,8+e()*30,0,7),r.fill();t.grass=yd(n)}{let[n,r]=vd(256),[i,a]=vd(256);bd(r,256,256,`#e6cf9c`,.12,e,1),bd(a,256,256,`#808080`,.5,e,2);for(let t=0;t<12;t++){a.strokeStyle=`rgba(255,255,255,0.25)`,a.lineWidth=3,a.beginPath();let n=e()*256;for(let e=0;e<=256;e+=8)a.lineTo(e,n+Math.sin(e*.05+t)*6);a.stroke()}t.sand=yd(n),t.sandN=xd(i,1.5)}{let[n,r]=vd(256);bd(r,256,256,`#8f8d88`,.14,e,2),r.strokeStyle=`rgba(50,50,50,0.35)`,r.lineWidth=1.5;for(let e=0;e<=2;e++)r.beginPath(),r.moveTo(e*128,0),r.lineTo(e*128,256),r.stroke(),r.beginPath(),r.moveTo(0,e*128),r.lineTo(256,e*128),r.stroke();for(let t=0;t<25;t++)r.fillStyle=`rgba(30,30,30,${e()*.1})`,r.beginPath(),r.arc(e()*256,e()*256,5+e()*25,0,7),r.fill();t.concrete=yd(n)}{let[n,r]=vd(256);for(let t=0;t<8;t++){let n=.8+e()*.3;r.fillStyle=`rgb(${130*n|0},${92*n|0},${60*n|0})`,r.fillRect(0,t*32,256,30);for(let n=0;n<40;n++)r.fillStyle=`rgba(60,35,20,${e()*.3})`,r.fillRect(e()*256,t*32+e()*30,20+e()*50,1);r.fillStyle=`#2a1c12`,r.fillRect(0,t*32+30,256,2)}t.wood=yd(n)}{let[n,r]=vd(256),i=r.createImageData(256,256),a=[];for(let t=0;t<14;t++)a.push([e()*6.28,1+Math.floor(e()*6),Math.floor(e()*6)-3,e()*6.28,.3+e()*.7]);for(let e=0;e<256;e++)for(let t=0;t<256;t++){let n=0;for(let[,r,i,o,s]of a)n+=Math.sin(t/256*6.283*r+e/256*6.283*i+o)*s;let r=128+n*14,o=(e*256+t)*4;i.data[o]=i.data[o+1]=i.data[o+2]=r,i.data[o+3]=255}r.putImageData(i,0,0),t.waterN=xd(n,4)}{let[e,n]=vd(128),r=n.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,`rgba(255,255,255,1)`),r.addColorStop(.35,`rgba(255,255,255,0.45)`),r.addColorStop(1,`rgba(255,255,255,0)`),n.fillStyle=r,n.fillRect(0,0,128,128),t.glow=yd(e,{repeat:!1})}{let[n,r]=vd(128);for(let t=0;t<18;t++){let t=64+(e()-.5)*50,n=64+(e()-.5)*50,i=18+e()*26,a=r.createRadialGradient(t,n,0,t,n,i);a.addColorStop(0,`rgba(255,255,255,0.35)`),a.addColorStop(1,`rgba(255,255,255,0)`),r.fillStyle=a,r.fillRect(0,0,128,128)}t.smoke=yd(n,{repeat:!1})}{let[e,n]=vd(64);n.fillStyle=`#1b1b1b`,n.fillRect(0,0,64,64),n.fillStyle=`#2a2a2a`;for(let e=0;e<8;e++)n.fillRect(0,e*8,64,3);t.tyre=yd(e)}{let[n,r]=vd(128);r.clearRect(0,0,128,128);for(let t=0;t<260;t++){let t=e()*6.28,n=Math.sqrt(e())*56,i=64+Math.cos(t)*n,a=64+Math.sin(t)*n,o=.6+e()*.5;r.fillStyle=`rgb(${255*o|0},${255*o|0},${255*o|0})`,r.beginPath(),r.ellipse(i,a,5+e()*4,2.5+e()*2,e()*3,0,7),r.fill()}t.leaves=yd(n,{repeat:!1})}return t}function Cd(e,{fg:t=`#ff4fd8`,bg:n=`rgba(0,0,0,0)`,font:r=`900 88px "Trebuchet MS", sans-serif`,glow:i=!0,h:a=128,pad:o=30}={}){let[s,c]=vd(16,16);c.font=r;let l=Math.min(2048,Math.ceil(c.measureText(e).width+o*2)),[u,d]=vd(l,a);d.fillStyle=n,d.fillRect(0,0,l,a),d.font=r,d.textAlign=`center`,d.textBaseline=`middle`,i&&(d.shadowColor=t,d.shadowBlur=18),d.fillStyle=t,d.fillText(e,l/2,a/2+4),d.shadowBlur=0,d.fillStyle=`rgba(255,255,255,0.85)`,d.font=r.replace(/(\d+)px/,(e,t)=>`${Math.round(t*.98)}px`),d.globalCompositeOperation=`source-atop`,d.fillStyle=`rgba(255,255,255,0.35)`,d.fillText(e,l/2,a/2+2);let f=yd(u,{repeat:!1});return f.userData={aspect:l/a},f}function wd(e){let t=hd(e*977+3),[n,r]=vd(512,256),i=[{t:`COCO BRAVO`,s:`o refri da maré`,c1:`#ff7a18`,c2:`#af002d`,fg:`#fff7d6`},{t:`NEON MOTORS`,s:`acelere a noite`,c1:`#0f0c29`,c2:`#ff00cc`,fg:`#00f7ff`},{t:`AÇAÍ SUPREMO`,s:`roxo é o novo ouro`,c1:`#41295a`,c2:`#2f0743`,fg:`#f9d423`},{t:`SOLARA BANK`,s:`seu dinheiro ao sol`,c1:`#11998e`,c2:`#38ef7d`,fg:`#ffffff`},{t:`PULSO 101.3`,s:`a batida da cidade`,c1:`#1a2a6c`,c2:`#b21f1f`,fg:`#fdbb2d`},{t:`HAVAÍ-NÃO`,s:`chinelos que não fogem`,c1:`#f7971e`,c2:`#ffd200`,fg:`#1d1d1d`},{t:`TORRE SOLARA`,s:`alugue o céu`,c1:`#232526`,c2:`#414345`,fg:`#ffcf70`},{t:`PASTEL DO ZÉ`,s:`desde 1987 na orla`,c1:`#e52d27`,c2:`#b31217`,fg:`#fff3b0`}],a=i[e%i.length],o=r.createLinearGradient(0,0,512,256);o.addColorStop(0,a.c1),o.addColorStop(1,a.c2),r.fillStyle=o,r.fillRect(0,0,512,256),r.globalAlpha=.25,r.fillStyle=a.fg,r.beginPath(),r.arc(419.84,128,90,0,7),r.fill();for(let e=0;e<6;e++)r.fillRect(317.44,128+e*14-10,204.8,6);r.globalAlpha=1,r.fillStyle=a.fg,r.font=`900 64px "Trebuchet MS", Arial, sans-serif`,r.textBaseline=`middle`,r.fillText(a.t,28,107.52),r.font=`italic 600 30px Georgia, serif`,r.fillText(a.s,32,184.32),r.strokeStyle=a.fg,r.lineWidth=8,r.strokeRect(6,6,500,244);for(let e=0;e<4e3;e++)r.fillStyle=`rgba(0,0,0,${t()*.08})`,r.fillRect(t()*512,t()*256,2,2);return yd(n,{repeat:!1})}var Td=new G,Ed=new H,Dd=new H,Od=new U,kd=class{constructor(){this.pos=[],this.nor=[],this.col=[],this.fac=[],this.fuv=[]}get count(){return this.pos.length/3}_vert(e,t,n,r,i,a,o,s,c,l,u,d){this.pos.push(e,t,n),this.nor.push(r,i,a),this.col.push(o,s,c),this.fac.push(l[0],l[1],l[2],l[3]),this.fuv.push(u,d)}quad(e,t,n,r,i,a,o,s,c,l,u){Td.set(a);let{r:d,g:f,b:p}=Td,m=(e,t)=>this._vert(e[0],e[1],e[2],i[0],i[1],i[2],d,f,p,o,t[0],t[1]);m(e,s),m(t,c),m(n,l),m(e,s),m(n,l),m(r,u)}tri(e,t,n,r,i=[-1,3,3,0]){Td.set(r);let a=[t[0]-e[0],t[1]-e[1],t[2]-e[2]],o=[n[0]-e[0],n[1]-e[1],n[2]-e[2]];Dd.set(a[1]*o[2]-a[2]*o[1],a[2]*o[0]-a[0]*o[2],a[0]*o[1]-a[1]*o[0]).normalize();for(let r of[e,t,n])this._vert(r[0],r[1],r[2],Dd.x,Dd.y,Dd.z,Td.r,Td.g,Td.b,i,r[0]+r[2],r[1])}box(e,t,n,r,i,a,o,s=[-1,3,3,0],{roofColor:c=null,bottom:l=!1,top:u=!0,sideFacade:d=null}={}){let f=s;this.quad([e,t,a],[r,t,a],[r,i,a],[e,i,a],[0,0,1],o,f,[e,t],[r,t],[r,i],[e,i]),this.quad([r,t,n],[e,t,n],[e,i,n],[r,i,n],[0,0,-1],o,f,[-r,t],[-e,t],[-e,i],[-r,i]);let p=d||f;this.quad([r,t,a],[r,t,n],[r,i,n],[r,i,a],[1,0,0],o,p,[-a,t],[-n,t],[-n,i],[-a,i]),this.quad([e,t,n],[e,t,a],[e,i,a],[e,i,n],[-1,0,0],o,p,[n,t],[a,t],[a,i],[n,i]),u&&this.quad([e,i,a],[r,i,a],[r,i,n],[e,i,n],[0,1,0],c??o,[-1,3,3,0],[e,a],[r,a],[r,n],[e,n]),l&&this.quad([e,t,n],[r,t,n],[r,t,a],[e,t,a],[0,-1,0],o,[-1,3,3,0],[0,0],[1,0],[1,1],[0,1])}cbox(e,t,n,r,i,a,o,s,c){this.box(e-r/2,t,n-a/2,e+r/2,t+i,n+a/2,o,s,c)}gable(e,t,n,r,i,a,o,s=!0,c=null){let l=[-1,3,3,0],u=c??o;if(s){let s=(t+r)/2;this.tri([e,i,r],[n,i,r],[n,i+a,s],o,l),this.tri([e,i,r],[n,i+a,s],[e,i+a,s],o,l),this.tri([n,i,t],[e,i,t],[e,i+a,s],o,l),this.tri([n,i,t],[e,i+a,s],[n,i+a,s],o,l),this.tri([e,i,t],[e,i,r],[e,i+a,s],u,l),this.tri([n,i,r],[n,i,t],[n,i+a,s],u,l)}else{let s=(e+n)/2;this.tri([n,i,r],[n,i,t],[s,i+a,t],o,l),this.tri([n,i,r],[s,i+a,t],[s,i+a,r],o,l),this.tri([e,i,t],[e,i,r],[s,i+a,r],o,l),this.tri([e,i,t],[s,i+a,r],[s,i+a,t],o,l),this.tri([e,i,r],[n,i,r],[s,i+a,r],u,l),this.tri([n,i,t],[e,i,t],[s,i+a,t],u,l)}}cylinder(e,t,n,r,i,a,o=10,s=[-1,3,3,0],c=!0,l=r){Td.set(a);for(let u=0;u<o;u++){let d=u/o*Math.PI*2,f=(u+1)/o*Math.PI*2,p=Math.cos(d),m=Math.sin(d),h=Math.cos(f),g=Math.sin(f),_=d*r,v=f*r,y=(t,r,i,a)=>[e+t*i,a,n+r*i],b=y(p,m,r,t),x=y(h,g,r,t),S=y(h,g,l,t+i),C=y(p,m,l,t+i),w=[(p+h)/2,0,(m+g)/2];this.quad(b,C,S,x,w,a,s,[_,t],[_,t+i],[v,t+i],[v,t]),c&&this.tri([e,t+i,n],S,C,a)}}geometry(e,t,n,r=[-1,3,3,0]){let i=e.index?e.toNonIndexed():e,a=i.attributes.position,o=i.attributes.normal;Od.getNormalMatrix(t),Td.set(n);for(let e=0;e<a.count;e++)Ed.fromBufferAttribute(a,e).applyMatrix4(t),Dd.fromBufferAttribute(o,e).applyMatrix3(Od).normalize(),this._vert(Ed.x,Ed.y,Ed.z,Dd.x,Dd.y,Dd.z,Td.r,Td.g,Td.b,r,Ed.x+Ed.z,Ed.y)}build(){let e=new Cr;return e.setAttribute(`position`,new K(this.pos,3)),e.setAttribute(`normal`,new K(this.nor,3)),e.setAttribute(`color`,new K(this.col,3)),e.setAttribute(`aFacade`,new K(this.fac,4)),e.setAttribute(`aFuv`,new K(this.fuv,2)),e.computeBoundingSphere(),e.computeBoundingBox(),e}},Ad=t({CITY_MAX:()=>500,CITY_MIN:()=>Pd,COLLECTIBLES:()=>Zd,DISTRICT_AREA:()=>Bd,DISTRICT_NAMES:()=>zd,HALF_ROAD:()=>8,LANE_OFF:()=>3,MISSION_SPOTS:()=>$d,N:()=>10,ORIGIN:()=>jd,P:()=>100,PARK_OFF:()=>Nd,PIER:()=>Jd,POI:()=>Yd,PROPERTIES:()=>Xd,QUAY_X1:()=>qd,QUAY_Z:()=>540,RAMPS:()=>Qd,ROAD_W:()=>16,SIDEWALK:()=>Md,WATER_Y:()=>Fd,WORLD_LIMIT:()=>760,areaTypeAt:()=>Wd,blockCenter:()=>Id,blockInner:()=>Ld,blockOf:()=>Hd,districtAt:()=>Vd,districtNameAt:()=>Ud,nearestRoadIndex:()=>Kd,onRoad:()=>Gd,roadCoord:()=>X}),jd=-500,Md=3.5,Nd=6.4,Pd=jd,Fd=-.55,X=e=>jd+e*100,Id=e=>jd+e*100+50,Ld=e=>[jd+e*100+8+Md,jd+(e+1)*100-8-Md],Rd=[`RRRRPRRRRR`,`RRRCCCRRPR`,`IRCCCCCRRR`,`IICDDDCCRR`,`IICDLDDCRC`,`IICDDDDCCC`,`IICCDDCCPC`,`KKCCCCCCCH`,`KKKCPCHHHH`,`KKKHHHHHHH`],zd={R:`Jardim Aurora`,C:`Centro Velho`,D:`Distrito Solar`,I:`Vila Ferrugem`,K:`Porto Ferro`,P:`Parque das Palmas`,H:`Orla Dourada`,L:`Praça do Sol`},Bd={R:`residential`,C:`commercial`,D:`downtown`,I:`industrial`,K:`industrial`,P:`park`,H:`beach`,L:`downtown`};function Vd(e,t){return e<0||t<0||e>=10||t>=10?null:Rd[t][e]}function Hd(e,t){return[Math.floor((e-jd)/100),Math.floor((t-jd)/100)]}function Ud(e,t){if(t>506)return e<-200?`Cais do Porto Ferro`:`Praia Dourada`;if(e>506)return`Costa do Farol`;if(e<-506||t<-506)return`Serra Verde`;let[n,r]=Hd(e,t);return zd[Vd(Math.min(9,Math.max(0,n)),Math.min(9,Math.max(0,r)))]||`Porto Solara`}function Wd(e,t){if(t>506||e>506)return`beach`;if(e<-506||t<-506)return`park`;let[n,r]=Hd(e,t);return Bd[Vd(Math.min(9,Math.max(0,n)),Math.min(9,Math.max(0,r)))]||`commercial`}function Gd(e,t){let n=((e-jd)%100+100)%100,r=((t-jd)%100+100)%100;return e>-508&&e<508&&t>-508&&t<508&&(n<8||n>92||r<8||r>92)}function Kd(e){return Math.max(0,Math.min(10,Math.round((e-jd)/100)))}var qd=-200,Jd={x:150,z0:506,z1:660,w:10,h:1.6},Yd={safehouse:{name:`Esconderijo — Jardim Aurora`,x:-262,z:-310,blip:`house`,color:`#4ade80`},garage:{name:`Garagem do Esconderijo`,x:-232,z:-310,blip:`garage`,color:`#4ade80`},bar:{name:`Bar Maré Alta`,x:130,z:490,blip:`M`,color:`#f472b6`},oficina:{name:`Oficina Neon`,x:-150,z:210,blip:`spray`,color:`#22d3ee`},hospital:{name:`Hospital Santa Luz`,x:250,z:-190,blip:`H`,color:`#f87171`},police:{name:`Delegacia 9ª DP`,x:-250,z:10,blip:`P`,color:`#60a5fa`},arsenal:{name:`Arsenal Tropical`,x:350,z:10,blip:`gun`,color:`#fb923c`},courier:{name:`Solara Express (Entregas)`,x:50,z:-290,blip:`$`,color:`#facc15`},raceStart:{name:`Corrida da Orla`,x:300,z:500,blip:`flag`,color:`#a78bfa`}},Xd=[{id:`lanchonete`,name:`Lanchonete Coco Bravo`,x:-50,z:210,price:9e3,income:450},{id:`lavajato`,name:`Lava-Jato Espuma`,x:-350,z:-210,price:16e3,income:800},{id:`boate`,name:`Boate Eclipse`,x:250,z:110,price:32e3,income:1700},{id:`hotel`,name:`Hotel Flamingo Rosa`,x:450,z:390,price:6e4,income:3200}],Zd=[[-480,-480],[-150,-462],[52,-412],[338,-488],[478,-338],[-462,-250],[-50,-150],[150,-40],[262,-262],[-338,38],[450,50],[-150,150],[62,262],[338,238],[-450,450],[-262,530],[150,652],[420,560],[585,300],[-580,-100],[-50,40],[262,150],[-250,-50],[560,560]].map(([e,t],n)=>({id:n,x:e,z:t})),Qd=[{x:200,z:530,rot:Math.PI/2,len:10,w:6,h:2.8},{x:-300,z:522,rot:-Math.PI/2,len:10,w:6,h:2.8},{x:-50,z:350,rot:Math.PI,len:9,w:5,h:2.4},{x:350,z:-350,rot:Math.PI/2,len:10,w:5,h:2.6},{x:-450,z:50,rot:0,len:9,w:5,h:2.3},{x:-580,z:200,rot:Math.PI,len:10,w:6,h:3}],$d=[{x:-350,z:-55,r:22},{x:-430,z:516,r:14},{x:150,z:560,r:6},{x:-150,z:202,r:8}],ef={uTime:{value:0},uNight:{value:0},uWet:{value:0}},tf=`
float h21(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float a=0.5, s=0.0; for(int i=0;i<4;i++){ s+=a*vnoise(p); p*=2.03; a*=0.5;} return s; }
`;function nf(){let e=new xo({vertexColors:!0,roughness:.85,metalness:0});return e.onBeforeCompile=e=>{e.uniforms.uTime=ef.uTime,e.uniforms.uNight=ef.uNight,e.uniforms.uWet=ef.uWet,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        attribute vec4 aFacade; attribute vec2 aFuv;
        varying vec4 vFacade; varying vec2 vFuv; varying vec3 vWPos;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vFacade = aFacade; vFuv = aFuv; vWPos = (modelMatrix * vec4(position,1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform float uTime; uniform float uNight; uniform float uWet;
        varying vec4 vFacade; varying vec2 vFuv; varying vec3 vWPos;
        ${tf}
        // facade evaluation results
        float fWin; float fLit; vec3 fLitCol; float fGlass; float fFrame;
        void evalFacade(){
          fWin=0.0; fLit=0.0; fGlass=0.0; fFrame=0.0; fLitCol=vec3(1.0,0.8,0.5);
          float style = vFacade.x;
          if(style < -0.5 || style > 5.5) return;
          float floorH = floor(vFacade.y * 100.0 + 0.5) / 100.0; float bayW = floor(vFacade.z * 100.0 + 0.5) / 100.0; float seed = floor(vFacade.w * 997.0 + 0.5);
          vec2 cell = floor(vec2(vFuv.x / bayW, vFuv.y / floorH));
          vec2 lc = vec2(fract(vFuv.x / bayW), fract(vFuv.y / floorH));
          float ww = 0.6, wh = 0.55, wy = 0.25;
          if(style < 0.5){ ww = 0.9; wh = 0.82; wy = 0.09; }          // glass tower
          else if(style < 1.5){ ww = 0.62; wh = 0.55; wy = 0.22; }    // office
          else if(style < 2.5){ ww = 0.42; wh = 0.52; wy = 0.26; }    // shops/apartments
          else if(style < 3.5){ ww = 0.34; wh = 0.42; wy = 0.3; }     // house
          else if(style < 4.5){ ww = 0.8; wh = 0.18; wy = 0.72; }     // warehouse clerestory
          else { ww = 0.5; wh = 0.58; wy = 0.22; }                    // art deco hotel
          bool ground = vFuv.y < floorH * 1.25 && (style > 1.5 && style < 2.5 || style > 4.5);
          if(ground){ ww = 0.86; wh = 0.62; wy = 0.08; }
          if(style > 3.5 && style < 4.5 && cell.y > 0.5 && vFuv.y < floorH * 2.0){ ww = 0.0; }
          float mx = (1.0 - ww) * 0.5;
          float inX = step(mx, lc.x) * step(lc.x, 1.0 - mx);
          float inY = step(wy, lc.y) * step(lc.y, wy + wh);
          fWin = inX * inY;
          // frame outline just outside the opening
          float fx = step(mx - 0.035, lc.x) * step(lc.x, 1.0 - mx + 0.035);
          float fy = step(wy - 0.03 * (bayW/floorH), lc.y) * step(lc.y, wy + wh + 0.03 * (bayW/floorH));
          fFrame = fx * fy * (1.0 - fWin);
          // lit windows at night
          float r = h21(cell * 0.731 + vec2(seed * 0.1713, seed * 0.037));
          float r2 = h21(cell.yx * 0.519 + vec2(seed * 0.051, 9.2));
          float occupancy = mix(0.12, 0.42, uNight);
          if(ground) { occupancy = 0.7; }
          fLit = step(r, occupancy) * fWin;
          fLitCol = mix(vec3(1.0,0.72,0.42), vec3(0.75,0.88,1.0), step(0.7, r2));
          if(r2 > 0.93) fLitCol = vec3(1.0, 0.45, 0.75);
          if(ground) fLitCol = mix(vec3(0.75,0.55,0.35), vec3(0.35,0.6,0.62), step(0.6, r2));
          // inner variation: blinds / curtains / shop shelves
          fLitCol *= 0.65 + 0.35 * smoothstep(0.0, 0.6, lc.y - wy);
          if(ground){
            float shelf = step(0.75, fract((lc.y - wy) / wh * 4.0));
            float post = step(0.92, fract((lc.x - mx) / ww * 3.0));
            fLitCol *= (0.45 + 0.3 * r2) * (1.0 - 0.5 * max(shelf, post));
          }
          fGlass = fWin;
        }`).replace(`#include <color_fragment>`,`#include <color_fragment>
        evalFacade();
        {
          float grime = fbm(vWPos.xz * 0.15 + vWPos.y * 0.05);
          float streak = fbm(vec2(vFuv.x * 0.8, vFuv.y * 0.04));
          if(vFacade.x > -1.5) diffuseColor.rgb *= 0.86 + 0.22 * grime - 0.1 * smoothstep(0.55, 0.9, streak);
          // corrugated metal ribs (containers, warehouses)
          if(vFacade.x > 5.5 || (vFacade.x > 3.5 && vFacade.x < 4.5)) diffuseColor.rgb *= 0.82 + 0.18 * smoothstep(0.3, 0.5, abs(fract(vFuv.x * 2.2) - 0.5) * 2.0);
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.55, fFrame);
          vec3 glassCol = vFacade.x < 0.5 ? vec3(0.08, 0.16, 0.2) : vec3(0.05, 0.07, 0.09);
          diffuseColor.rgb = mix(diffuseColor.rgb, glassCol, fGlass);
        }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.08, fGlass);
        roughnessFactor *= 1.0 - 0.45 * uWet;`).replace(`#include <metalnessmap_fragment>`,`#include <metalnessmap_fragment>
        metalnessFactor = mix(metalnessFactor, (vFacade.x < 0.5 ? 0.8 : 0.45) * (1.0 - fLit), fGlass);`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        if(vFacade.x < -1.5) {
          // neon / self-lit element: vertex colour is the light colour
          float flick = 0.92 + 0.08 * sin(uTime * 7.0 + vWPos.x * 0.3);
          totalEmissiveRadiance += vColor.rgb * mix(0.55, 2.6, uNight) * flick;
        } else {
          totalEmissiveRadiance += fLit * fLitCol * (0.03 + 0.85 * uNight);
        }`)},e.customProgramCacheKey=()=>`building-v1`,e}function rf(e){let t=new xo({color:4934995,roughness:.92,metalness:0});return t.onBeforeCompile=e=>{e.uniforms.uWet=ef.uWet,e.uniforms.uTime=ef.uTime,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
        attribute vec2 aRoad; attribute vec2 aRuv; varying vec2 vRoad; varying vec2 vRuv; varying vec3 vWPos2;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        vRoad = aRoad; vRuv = aRuv; vWPos2 = (modelMatrix * vec4(position,1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
        uniform float uWet; uniform float uTime; varying vec2 vRoad; varying vec2 vRuv; varying vec3 vWPos2;
        ${tf}
        float paint; vec3 paintCol; float puddle;`).replace(`#include <color_fragment>`,`#include <color_fragment>
        {
          paint = 0.0; paintCol = vec3(0.92);
          float u = vRuv.x, v = vRuv.y, len = vRoad.y;
          float n = fbm(vWPos2.xz * 0.35);
          float patches = smoothstep(0.55, 0.62, fbm(vWPos2.xz * 0.04 + 7.0));
          diffuseColor.rgb *= 0.78 + 0.35 * n;
          diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * 0.7, patches * 0.6);
          // tyre tracks darker along lanes
          float track = exp(-pow((abs(u - 8.0) - 3.0) / 0.9, 2.0));
          diffuseColor.rgb *= 1.0 - 0.12 * track;
          if(vRoad.x < 0.5) {
            // centre double yellow
            float dy = abs(u - 8.0);
            float yl = step(0.1, dy) * step(dy, 0.28);
            if(yl > 0.0) { paint = 1.0; paintCol = vec3(0.95, 0.72, 0.12); }
            // parking lane dividers (dashed)
            float d1 = abs(abs(u - 8.0) - 4.6);
            float dash = step(fract(v / 9.0), 0.4);
            if(d1 < 0.1 && dash > 0.5 && v > 6.0 && v < len - 6.0) { paint = 1.0; paintCol = vec3(0.9); }
            // edge lines
            if(abs(u - 0.45) < 0.1 || abs(u - 15.55) < 0.1) { paint = 1.0; paintCol = vec3(0.85); }
            // zebra crossings at ends
            float zc = (v < 4.2) ? 1.0 : ((v > len - 4.2) ? 1.0 : 0.0);
            if(zc > 0.5 && step(0.5, fract(u / 1.2)) > 0.5 && u > 0.8 && u < 15.2) { paint = 1.0; paintCol = vec3(0.93); }
            // stop lines
            if((abs(v - 4.8) < 0.22 && u > 8.0) || (abs(v - (len - 4.8)) < 0.22 && u < 8.0)) { paint = 1.0; paintCol = vec3(0.93); }
          }
          float wear = smoothstep(0.35, 0.75, fbm(vWPos2.xz * 1.7));
          diffuseColor.rgb = mix(diffuseColor.rgb, paintCol, paint * (0.95 - 0.55 * wear));
          puddle = smoothstep(0.5, 0.62, fbm(vWPos2.xz * 0.12 + 3.0)) * uWet;
          diffuseColor.rgb *= 1.0 - 0.35 * uWet;
        }`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.55, paint);
        roughnessFactor = mix(roughnessFactor, 0.28, uWet);
        roughnessFactor = mix(roughnessFactor, 0.02, puddle);`)},t.customProgramCacheKey=()=>`road-v1`,t}function af(e,{scale:t=4,color:n=0xffffff,normalMap:r=null,roughness:i=.95,wetFactor:a=1}={}){let o=new xo({map:e,color:n,roughness:i,normalMap:r});return r&&(o.normalScale=new V(.6,.6)),o.onBeforeCompile=e=>{e.uniforms.uWet=ef.uWet,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uWet;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.3, uWet * ${a.toFixed(2)});`).replace(`#include <color_fragment>`,`#include <color_fragment>
        diffuseColor.rgb *= 1.0 - 0.3 * uWet * ${a.toFixed(2)};`)},o.customProgramCacheKey=()=>`ground-`+a,o.userData.uvScale=t,o}function of(e,t=0xffffff){let n=new xo({color:t,roughness:.8,alphaMap:e||null,alphaTest:e?.4:0,side:e?2:0});return n.onBeforeCompile=e=>{e.uniforms.uTime=ef.uTime,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
uniform float uTime;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
        {
          vec3 ip = vec3(0.0);
          #ifdef USE_INSTANCING
            ip = instanceMatrix[3].xyz;
          #endif
          float sway = sin(uTime * 1.3 + ip.x * 0.21 + ip.z * 0.17) * 0.5 + sin(uTime * 2.7 + ip.x) * 0.15;
          float k = max(0.0, position.y) * 0.035;
          transformed.x += sway * k;
          transformed.z += sway * k * 0.6;
        }`)},n.customProgramCacheKey=()=>`foliage-`+!!e,n}var{N:sf,P:cf,ORIGIN:lf,HALF_ROAD:Z,SIDEWALK:uf}=Ad,df=100,ff=[`#f4b6c2`,`#f7d9a8`,`#a8e6cf`,`#dcedc1`,`#ffd3b6`,`#ffaaa5`,`#b5d8f7`,`#f9f3c9`,`#e0c3fc`,`#ffe5b4`,`#c9e4de`,`#fcd5ce`],pf=[`#bdb7ad`,`#a7a49c`,`#cfc8bb`,`#9aa0a6`,`#c2b8a3`,`#8f8a80`,`#d8d2c4`],mf=[`#6b7d8c`,`#2f3e4a`,`#9fb4c2`,`#3c4c3e`,`#8a7b6a`,`#c9c9c9`],hf=[`#f2e8cf`,`#e9c46a`,`#f4a261`,`#e76f51`,`#a3c4bc`,`#bfd7ea`,`#ffcad4`,`#f6bd60`,`#84a59d`,`#f5cac3`,`#d8e2dc`],gf=[`#7f3b2a`,`#8c4a32`,`#5b3a29`,`#4a4e57`,`#9c5b3b`,`#6d2e1f`],_f=[`#ff2fd1`,`#22e6ff`,`#ffe14d`,`#7dff5a`,`#ff6a2f`,`#b16cff`,`#ff3b5c`],vf=[`FARMÁCIA LUZ`,`PADARIA SOL`,`BAR DO MANÉ`,`AÇAÍ 24H`,`PIZZARIA NONNA`,`CAFÉ PRAIA`,`TATTOO`,`KARAOKÊ`,`CINE ESTRELA`,`SALÃO GLAMOUR`,`ÓTICA VISTA`,`MERCADINHO`,`SORVETES`,`LOTERIA`,`PASTELARIA`,`SUSHI MAR`,`ACADEMIA`,`LAN HOUSE`,`BOTECO`,`CHURRASCO`,`DISCOS`,`BRECHÓ`],yf=class{constructor(e,t){this.scene=e,this.T=t,this.r=hd(2026),this.colliders=[],this.chunks=new Map,this.trees=[],this.lamps=[],this.parking=[],this.signs=[],this.dynamic=[],this.blinkers=[],this.reserved=[];for(let e in Yd)this.reserved.push([Yd[e].x,Yd[e].z,6]);for(let e of Xd)this.reserved.push([e.x,e.z,6]);for(let e of Zd)this.reserved.push([e.x,e.z,4]);for(let e of Qd)this.reserved.push([e.x,e.z,14]);for(let e of $d)this.reserved.push([e.x,e.z,e.r]);this.buildingMat=nf()}chunk(e,t){let n=Math.floor((e+1e3)/df),r=Math.floor((t+1e3)/df),i=n+`,`+r,a=this.chunks.get(i);return a||(a=new kd,this.chunks.set(i,a)),a}isReserved(e,t,n,r,i=2){for(let[a,o,s]of this.reserved)if(a>e-s-i&&a<n+s+i&&o>t-s-i&&o<r+s+i)return!0;return!1}addCollider(e,t,n,r,i,a,o=`building`){this.colliders.push({minX:Math.min(e,r),maxX:Math.max(e,r),minY:t,maxY:i,minZ:Math.min(n,a),maxZ:Math.max(n,a),type:o})}build(e=()=>{}){this.buildGround(),e(.15),this.buildRoads(),e(.25);for(let e=0;e<sf;e++)for(let t=0;t<sf;t++)this.buildBlock(t,e);e(.55),this.buildStreetFurniture(),this.buildCoast(),this.buildLandmarks(),this.buildHills(),e(.7),this.buildTrees(),this.buildLampPools(),this.buildRamps();for(let[,e]of this.chunks){if(e.count===0)continue;let t=new qr(e.build(),this.buildingMat);t.castShadow=!0,t.receiveShadow=!0,t.matrixAutoUpdate=!1,this.scene.add(t)}e(.8)}buildGround(){let e=this.T,t=af(e.sidewalk,{normalMap:e.sidewalkN,roughness:.9,wetFactor:1}),n=af(e.grass,{roughness:1,wetFactor:.4}),r=af(e.concrete,{roughness:.92}),i=af(e.calcadao,{roughness:.85});this.mats={sideMat:t,grassMat:n,concMat:r,calcMat:i};let a=[],o=[],s=[],c=[];for(let e=0;e<sf;e++)for(let t=0;t<sf;t++){let n=lf+t*cf+Z,r=lf+(t+1)*cf-Z,i=lf+e*cf+Z,l=lf+(e+1)*cf-Z;a.push(Cf(n,i,r,l,.15,4));let u=Vd(t,e),d=n+uf,f=r-uf,p=wf(d,i+uf,f,l-uf,.162,u===`L`?6:5);u===`R`||u===`P`?o.push(p):u===`L`||u===`H`?c.push(p):s.push(p)}c.push(wf(qd,500+Z,518,500+Z+8,.15,6)),c.push(wf(500+Z,Pd-Z,500+Z+8,500+Z,.15,6)),a.push(Cf(qd,500+Z,518,500+Z+8,.149,4)),a.push(Cf(500+Z,Pd-Z-8,500+Z+8,500+Z,.149,4));for(let e of[n,r,i])e.polygonOffset=!0,e.polygonOffsetFactor=-2,e.polygonOffsetUnits=-4;let l=(e,t)=>{let n=new qr(Tf(e),t);n.receiveShadow=!0,n.matrixAutoUpdate=!1,this.scene.add(n)};l(a,t),l(o,n),l(s,r),l(c,i)}buildRoads(){let e=[],t=[],n=[],r=[],i=[],a=(a,o,s,c,l,u,d)=>{let f=[[a,o],[s,o],[s,c],[a,c]],p=d?[[0,0],[16,0],[16,u],[0,u]]:[[0,0],[0,u],[16,u],[16,0]].map(([e,t])=>[16-e,t]).map(([e,t],n)=>[[16,0],[16,u],[0,u],[0,0]][n]);for(let a of[0,2,1,0,3,2])e.push(f[a][0],0,f[a][1]),t.push(0,1,0),n.push(f[a][0]/8,f[a][1]/8),i.push(p[a][0],p[a][1]),r.push(l,u)};for(let e=0;e<=sf;e++){let t=X(e);for(let e=0;e<sf;e++){let n=X(e)+Z,r=X(e+1)-Z;a(t-Z,n,t+Z,r,0,r-n,!0),a(n,t-Z,r,t+Z,0,r-n,!1)}for(let e=0;e<=sf;e++){let n=X(e);a(t-Z,n-Z,t+Z,n+Z,1,16,!0)}}let o=new Cr;o.setAttribute(`position`,new K(e,3)),o.setAttribute(`normal`,new K(t,3)),o.setAttribute(`uv`,new K(n,2)),o.setAttribute(`aRuv`,new K(i,2)),o.setAttribute(`aRoad`,new K(r,2));let s=new qr(o,rf());s.receiveShadow=!0,s.matrixAutoUpdate=!1,this.scene.add(s)}buildBlock(e,t){let n=Vd(e,t),[r,i]=Ld(e),[a,o]=Ld(t),s=hd(e*131+t*977+7);switch(n){case`D`:this.downtownBlock(r,a,i,o,s,e,t);break;case`C`:this.commercialBlock(r,a,i,o,s);break;case`R`:this.residentialBlock(r,a,i,o,s);break;case`I`:this.industrialBlock(r,a,i,o,s);break;case`K`:this.docksBlock(r,a,i,o,s,t);break;case`P`:this.parkBlock(r,a,i,o,s);break;case`H`:this.hotelBlock(r,a,i,o,s);break;case`L`:this.plazaBlock(r,a,i,o,s)}}building(e,t,n,r,i,a,o,s,{floorH:c=3.5,bay:l=3.2,tiers:u=1,crown:d=!1,parapet:f=!0,base:p=.15}={}){if(this.isReserved(e,t,n,r))return!1;let m=this.chunk((e+n)/2,(t+r)/2),h=[a,c,l,s()],g=e,_=t,v=n,y=r,b=p,x=i/u;for(let e=0;e<u;e++){let t=e===u-1?p+i:b+x*(e===0?1.15:.95);if(m.box(g,b,_,v,t,y,o,h,{roofColor:`#4b4b50`}),f){let e=.35;m.box(g,t,_,v,t+.9,_+e,o,[-1,3,3,0]),m.box(g,t,y-e,v,t+.9,y,o,[-1,3,3,0]),m.box(g,t,_,g+e,t+.9,y,o,[-1,3,3,0]),m.box(v-e,t,_,v,t+.9,y,o,[-1,3,3,0])}b=t;let n=(v-g)*(.1+s()*.1),r=(y-_)*(.1+s()*.1);g+=n,v-=n,_+=r,y-=r}let S=g,C=v,w=_,T=y,E=1+Math.floor(s()*4);for(let e=0;e<E;e++){let e=S+1.5+s()*Math.max(.1,C-S-4),t=w+1.5+s()*Math.max(.1,T-w-4);m.box(e,b,t,e+1.6+s(),b+1.2+s()*.6,t+1.4,`#9aa0a3`)}if(s()<.45&&i>12){let e=(S+C)/2+(s()-.5)*(C-S)*.4,t=(w+T)/2;m.cylinder(e,b,t,1.5,3.2,`#7a5c45`,10),m.box(e-1.4,b-.01,t-1.4,e+1.4,b+.3,t+1.4,`#555`)}if(d){let e=(S+C)/2,t=(w+T)/2,n=_f[Math.floor(s()*_f.length)];m.box(S+1,b,w+1,C-1,b+.35,T-1,n,[-2,3,3,0],{top:!0});let r=8+s()*20;m.cylinder(e,b,t,.4,r,`#c8c8c8`,6),this.blinkers.push(new H(e,b+r+.4,t))}return this.addCollider(e,0,t,n,p+i+1,r),!0}shop(e,t,n,r,i,a,o,s){if(!this.building(e,t,n,r,i,2,s,o,{floorH:3.4,bay:3.4+o()*.8}))return;let c=this.chunk((e+n)/2,(t+r)/2),l=ff[Math.floor(o()*ff.length)],u=o()<.5?l:[`#c0392b`,`#16a085`,`#2c3e50`,`#d35400`,`#8e44ad`][Math.floor(o()*5)],d=3.7,f=1.8;a===`S`&&c.box(e+.5,d,r,n-.5,3.95,r+f,u),a===`N`&&c.box(e+.5,d,t-f,n-.5,3.95,t,u),a===`E`&&c.box(n,d,t+.5,n+f,3.95,r-.5,u),a===`W`&&c.box(e-f,d,t+.5,e,3.95,r-.5,u);let p=_f[Math.floor(o()*_f.length)];if(o()<.55){let i=4.3;a===`S`&&c.box(e+1.5,i,r,n-1.5,4.4399999999999995,r+.12,p,[-2,3,3,0]),a===`N`&&c.box(e+1.5,i,t-.12,n-1.5,4.4399999999999995,t,p,[-2,3,3,0]),a===`E`&&c.box(n,i,t+1.5,n+.12,4.4399999999999995,r-1.5,p,[-2,3,3,0]),a===`W`&&c.box(e-.12,i,t+1.5,e,4.4399999999999995,r-1.5,p,[-2,3,3,0])}if(o()<.35){let i=vf[Math.floor(o()*vf.length)];this.textSign(i,e,t,n,r,a,5,p,Math.min(n-e,r-t,9))}}textSign(e,t,n,r,i,a,o,s,c=8,l=1.3){let u=Cd(e,{fg:s}),d=Math.min(c,l*u.userData.aspect),f=d/u.userData.aspect,p=new Fr({map:u,transparent:!0,depthWrite:!1,toneMapped:!1,side:2});p.userData.base=1;let m=new qr(new ao(d,f),p),h=(t+r)/2,g=(n+i)/2;return a===`S`&&m.position.set(h,o,i+.25),a===`N`&&(m.position.set(h,o,n-.25),m.rotation.y=Math.PI),a===`E`&&(m.position.set(r+.25,o,g),m.rotation.y=Math.PI/2),a===`W`&&(m.position.set(t-.25,o,g),m.rotation.y=-Math.PI/2),m.renderOrder=2,this.scene.add(m),this.signs.push(p),m}downtownBlock(e,t,n,r,i,a,o){if(a===5&&o===4)return this.torreSolara(e,t,n,r,i);let s=(e+n)/2,c=(t+r)/2,l=[[e,t,s-3,c-3],[s+3,t,n,c-3],[e,c+3,s-3,r],[s+3,c+3,n,r]];i()<.4&&(l.length=0,l.push([e+4,t+4,n-4,r-4]));for(let[e,t,n,r]of l){n-e,r-t;let a=1+i()*3,o=i()<.6?0:1,s=o===0?mf[Math.floor(i()*mf.length)]:pf[Math.floor(i()*pf.length)],c=(l.length===1?90:45)+i()*(l.length===1?80:95);this.building(e+a,t+a,n-a,r-a,c,o,s,i,{floorH:3.6+i()*.6,bay:2.6+i()*1.4,tiers:1+Math.floor(i()*3),crown:i()<.6})}let u=this.chunk(s,c);for(let r=0;r<4;r++){let r=e+3+i()*(n-e-6),a=t+2;this.isReserved(r-2,a-2,r+2,a+2,0)||(u.box(r-1.2,.15,a-1.2,r+1.2,.8,a+1.2,`#8d8577`),this.trees.push({x:r,z:a,s:.7,type:`round`}))}}torreSolara(e,t,n,r,i){let a=this.chunk((e+n)/2,(t+r)/2),o=(e+n)/2,s=(t+r)/2;a.box(e+6,.15,t+6,n-6,14,r-6,`#d9cfbf`,[1,4.6,4,.3],{roofColor:`#5d6b5a`}),this.addCollider(e+6,0,t+6,n-6,14,r-6);for(let[e,t,n]of[[34,14,120],[28,120,175],[21,175,215],[13,215,238]])a.box(o-e/2,t,s-e/2,o+e/2,n,s+e/2,`#1d3a4a`,[0,3.8,2.4,.71],{roofColor:`#333`}),a.box(o-e/2-.4,n-.6,s-e/2-.4,o+e/2+.4,n,s+e/2+.4,`#ffb347`,[-2,3,3,0]);this.addCollider(o-17,0,s-17,o+17,240,s+17),a.cylinder(o,238,s,1.2,30,`#d0d0d0`,8,[-1,3,3,0],!0,.25),this.blinkers.push(new H(o,268.5,s));let c=new Li(9,32),l=new W().makeTranslation(o,196,s+14.05);a.geometry(c,l,`#ffb84a`,[-2,3,3,0]);let u=new W().makeRotationY(Math.PI).premultiply(new W().makeTranslation(o,196,s-14.05));a.geometry(c,u,`#ffb84a`,[-2,3,3,0]),this.textSign(`TORRE SOLARA`,e+6,t+6,n-6,r-6,`S`,11,`#ffd27a`,40,4)}commercialBlock(e,t,n,r,i){let a=14+i()*6,o=(e,t,n,r,a,o)=>{let s=e;for(;s<t-6;){let e=Math.min(t-s,9+i()*12),c=7+i()*(i()<.2?30:14),l=i()<.65?ff[Math.floor(i()*ff.length)]:pf[Math.floor(i()*pf.length)];o?this.shop(s,n,s+e-.3,r,c,a,i,l):this.shop(n,s,r,s+e-.3,c,a,i,l),s+=e}};o(e,n,t,t+a,`N`,!0),o(e,n,r-a,r,`S`,!0),o(t+a+1,r-a-1,e,e+a,`W`,!1),o(t+a+1,r-a-1,n-a,n,`E`,!1);let s=e+a+3,c=n-a-3,l=t+a+3;r-a-3;let u=this.chunk((e+n)/2,(t+r)/2);for(let e=s+2;e<c-2;e+=3.2)u.box(e,.18,l+2,e+.15,.2,l+7,`#e8e8e8`),i()<.45&&this.parking.push({x:e+1.6,z:l+4.5,rot:0});i()<.35&&this.billboard((e+n)/2,t+a/2,26+i()*12,i()<.5?0:Math.PI,Math.floor(i()*1e3))}residentialBlock(e,t,n,r,i){if(i()<.25){let a=ff[Math.floor(i()*ff.length)];this.building(e+6,t+6,e+34,r-6,14+i()*12,2,a,i,{floorH:3,bay:3.2}),this.building(n-30,t+8,n-6,t+36,12+i()*10,2,ff[Math.floor(i()*ff.length)],i,{floorH:3,bay:3});for(let e=0;e<8;e++)this.trees.push({x:n-30+i()*24,z:r-30+i()*24,s:.8+i()*.5,type:`round`});for(let e=0;e<4;e++)this.parking.push({x:n-26+e*3.4,z:t+42,rot:0});return}let a=(n-e)/3,o=(r-t)/3;for(let n=0;n<3;n++)for(let r=0;r<3;r++){if(n===1&&r===1){let n=e+a*1.5,r=t+o*1.5,s=this.chunk(n,r);i()<.5&&(s.box(n-6,.15,r-4,n+6,.3,r+4,`#e7e2d6`),s.box(n-5,.3,r-3,n+5,.31,r+3,`#38c6e8`,[-2,3,3,0]));for(let e=0;e<3;e++)this.trees.push({x:n+(i()-.5)*20,z:r+(i()-.5)*20,s:.9+i()*.6,type:`round`});continue}let s=e+n*a,c=t+r*o,l=8+i()*4,u=7+i()*3,d=s+a/2+(i()-.5)*2,f=c+o/2+(i()-.5)*2,p=d-l/2,m=f-u/2,h=d+l/2,g=f+u/2;if(this.isReserved(p,m,h,g))continue;let _=(i()<.35?2:1)*3,v=this.chunk(d,f),y=hf[Math.floor(i()*hf.length)];v.box(p,.15,m,h,.15+_,g,y,[3,3,3.6,i()],{top:!1}),v.box(p-.3,.15+_,m-.3,h+.3,.35+_,g+.3,`#f5f5f5`),v.gable(p-.5,m-.5,h+.5,g+.5,.35+_,2.2+i(),gf[Math.floor(i()*gf.length)],l>u,y);let b=r===2,x=r===0;b?v.box(d-.6,.15,g,d+.6,2.3,g+.08,`#5b3a29`):x&&v.box(d-.6,.15,m-.08,d+.6,2.3,m,`#5b3a29`),this.addCollider(p,0,m,h,_+3,g);let S=i()<.5?`#f0f0f0`:`#7a6a58`;b&&v.box(s+.5,.15,c+o-.6,s+a-4,1.1,c+o-.45,S),x&&v.box(s+.5,.15,c+.45,s+a-4,1.1,c+.6,S),i()<.8&&this.trees.push({x:s+2+i()*(a-4),z:c+(b?2.5:o-2.5),s:.8+i()*.6,type:i()<.2?`palm`:`round`}),b&&i()<.5&&this.parking.push({x:s+a-2.5,z:g+4.5,rot:0}),x&&i()<.5&&this.parking.push({x:s+a-2.5,z:m-4.5,rot:Math.PI})}}industrialBlock(e,t,n,r,i){let a=this.chunk((e+n)/2,(t+r)/2),o=i()<.5,s=o?[[e+3,t+4,n-3,(t+r)/2-4],[e+3,(t+r)/2+4,n-3,r-4]]:[[e+6,t+8,n-6,r-20]];for(let[e,t,n,r]of s){if(this.isReserved(e,t,n,r))continue;let o=[`#8d99ae`,`#a68a64`,`#6c757d`,`#b08968`,`#7f8c8d`,`#9c6644`][Math.floor(i()*6)],s=9+i()*6;a.box(e,.15,t,n,s,r,o,[4,4.5,6,i()],{top:!1});let c=n-e>r-t;a.gable(e-.4,t-.4,n+.4,r+.4,s,2.5,`#5c6770`,c,o);for(let t=e+4;t<n-6;t+=9)a.box(t,.15,r,t+5,5.2,r+.12,`#c9a227`);this.addCollider(e,0,t,n,s+2.5,r),i()<.6&&(a.cylinder(e+3,s,t+3,1,12,`#8b3a3a`,10),this.smokeStacks=this.smokeStacks||[],this.smokeStacks.push(new H(e+3,s+12.5,t+3)))}if(!o){for(let t=0;t<3;t++){let n=e+10+t*9,i=r-10;this.isReserved(n-4,i-4,n+4,i+4)||(a.cylinder(n,.15,i,3.5,8,`#d9d9d9`,14),this.addCollider(n-3.5,0,i-3.5,n+3.5,8,i+3.5,`prop`))}for(let e=0;e<3;e++)this.parking.push({x:n-20+e*4,z:r-10,rot:0})}a.box(e,.15,t,n,2,t+.1,`#7d8a8f`)}docksBlock(e,t,n,r,i,a){let o=this.chunk((e+n)/2,(t+r)/2);if(i()<.5||a<8){let r=e+5,a=t+5,s=n-5,c=t+35;if(!this.isReserved(r,a,s,c)){let e=[`#5c677d`,`#7d8597`,`#8b5e34`][Math.floor(i()*3)];o.box(r,.15,a,s,12,c,e,[4,4.5,6,i()],{top:!1}),o.gable(r-.4,a-.4,s+.4,c+.4,12,2.5,`#4a5560`,!0,e);for(let e=r+4;e<s-6;e+=10)o.box(e,.15,c,e+6,6,c+.12,`#b5651d`);this.addCollider(r,0,a,s,14.5,c)}}this.containerYard(e+5,t+45,n-5,r-5,i)}containerYard(e,t,n,r,i){let a=this.chunk((e+n)/2,(t+r)/2),o=[`#c0392b`,`#2471a3`,`#1e8449`,`#d68910`,`#7d3c98`,`#5d6d7e`,`#a04000`,`#117a65`];for(let s=e;s<n-12;s+=14)for(let e=t;e<r-3;e+=7.5){if(i()<.3||this.isReserved(s,e,s+12.2,e+2.6))continue;let t=1+Math.floor(i()*3);for(let n=0;n<t;n++){let t=.15+n*2.6;a.box(s,t,e,s+12.2,t+2.55,e+2.45,o[Math.floor(i()*o.length)],[6,2.6,.6,i()])}this.addCollider(s,0,e,s+12.2,.15+t*2.6,e+2.45,`prop`)}}parkBlock(e,t,n,r,i){let a=this.chunk((e+n)/2,(t+r)/2),o=(e+n)/2,s=(t+r)/2;if(a.box(o-2,.16,t,o+2,.19,r,`#d8c8a8`),a.box(e,.16,s-2,n,.19,s+2,`#d8c8a8`),!this.isReserved(o+8,s+8,o+30,s+30)){let e=new Li(10,28).rotateX(-Math.PI/2);a.geometry(e,new W().makeTranslation(o+19,.2,s+19),`#2a7f9e`),a.cylinder(o+19,.15,s+19,10.6,.25,`#9e9e9e`,28,[-1,3,3,0],!1)}a.cylinder(o-18,.15,s-18,5,.4,`#e8e2d0`,8);for(let e=0;e<6;e++){let t=e/6*Math.PI*2;a.cylinder(o-18+Math.cos(t)*4.4,.5,s-18+Math.sin(t)*4.4,.18,3,`#f5f5f5`,6,void 0,!1)}a.cylinder(o-18,3.5,s-18,5.4,2.2,`#9b4d3a`,8,[-1,3,3,0],!0,.3),this.addCollider(o-22,0,s-22,o-14,5,s-14,`prop`);for(let e=0;e<6;e++){let n=o+(e<3?-3.8:3.8),r=t+10+e%3*25;this.bench(a,n,r,e<3?Math.PI/2:-Math.PI/2)}for(let a=0;a<26;a++){let a=e+3+i()*(n-e-6),c=t+3+i()*(r-t-6);Math.abs(a-o)<4||Math.abs(c-s)<4||Math.hypot(a-o-19,c-s-19)<12||Math.hypot(a-o+18,c-s+18)<7||this.trees.push({x:a,z:c,s:.9+i()*.8,type:i()<.3?`palm`:i()<.5?`pine`:`round`})}}hotelBlock(e,t,n,r,i){let a=e;for(;a<n-10;){let e=Math.min(n-a,18+i()*14),t=18+i()*10,o=14+i()*26,s=ff[Math.floor(i()*ff.length)],c=a+1,l=a+e-1,u=r-t,d=r-1;if(this.building(c,u,l,d,o,5,s,i,{floorH:3.2,bay:3,tiers:i()<.5?2:1,parapet:!0})){let e=this.chunk((c+l)/2,(u+d)/2),t=_f[Math.floor(i()*_f.length)];if(e.box((c+l)/2-.6,.15,d,(c+l)/2+.6,o+2.5,d+.6,s),e.box((c+l)/2-.15,4,d+.6,(c+l)/2+.15,o+2,d+.72,t,[-2,3,3,0]),e.box(c,3.6,d,l,3.75,d+.12,t,[-2,3,3,0]),i()<.6){let e=[`HOTEL FLAMINGO`,`PALACE MAR`,`HOTEL CORAL`,`BRISA INN`,`SOLAR DA ORLA`,`HOTEL ATLÂNTIDA`,`POUSADA LUA`];this.textSign(e[Math.floor(i()*e.length)],c,u,l,d,`S`,Math.min(o-1.5,12+i()*6),t,(l-c)*.8,2.2)}for(let e=0;e<2;e++)this.trees.push({x:c+3+e*(l-c-6),z:d+4,s:1+i()*.3,type:`palm`})}a+=e}let o=e;for(;o<n-8;){let e=10+i()*10;this.shop(o,t,Math.min(n,o+e-.4),t+14,7+i()*8,`N`,i,ff[Math.floor(i()*ff.length)]),o+=e}}plazaBlock(e,t,n,r,i){let a=this.chunk((e+n)/2,(t+r)/2),o=(e+n)/2,s=(t+r)/2;a.cylinder(o,.15,s,9,.8,`#d6cfc2`,32),a.cylinder(o,.95,s,8.3,.02,`#3fa7c9`,32,[-2,3,3,0]),a.cylinder(o,.15,s,2,3,`#cfc6b8`,16),this.addCollider(o-8.5,0,s-8.5,o+8.5,1,s+8.5,`prop`),a.cylinder(o,3,s,.6,6,`#b8860b`,10);let c=new io(2.6,2);a.geometry(c,new W().makeTranslation(o,11,s),`#ffb000`,[-2,3,3,0]);let l=new co(4.6,.35,8,40);a.geometry(l,new W().makeTranslation(o,11,s),`#d4a017`);for(let e=0;e<12;e++){let t=e/12*Math.PI*2,n=new zi(.45,2.2,6),r=new W().makeRotationZ(-t+Math.PI/2);r.setPosition(o+Math.cos(t)*6.2,11+Math.sin(t)*6.2,s),a.geometry(n,r,`#e6a400`)}for(let e=0;e<12;e++){let t=e/12*Math.PI*2;this.trees.push({x:o+Math.cos(t)*26,z:s+Math.sin(t)*26,s:1.1,type:e%2?`palm`:`round`}),this.bench(a,o+Math.cos(t+.26)*20,s+Math.sin(t+.26)*20,-t+Math.PI/2)}this.textSign(`PRAÇA DO SOL`,e,t,n,r,`S`,.9,`#ffd27a`,9,.9)}bench(e,t,n,r){let i=new W().makeRotationY(r);i.setPosition(t,.15,n);let a=new q(2,.1,.55).translate(0,.45,0),o=new q(2,.5,.08).translate(0,.75,-.25),s=new q(.08,.45,.5).translate(-.85,.22,0),c=new q(.08,.45,.5).translate(.85,.22,0);e.geometry(a,i,`#8b5a2b`),e.geometry(o,i,`#8b5a2b`),e.geometry(s,i,`#333`),e.geometry(c,i,`#333`),this.addCollider(t-1,0,n-1,t+1,1,n+1,`prop`)}billboard(e,t,n,r,i){let a=this.chunk(e,t);a.cylinder(e-4,0,t,.35,n,`#666`,8),a.cylinder(e+4,0,t,.35,n,`#666`,8),a.box(e-7.2,n-.2,t-.4,e+7.2,n+7.4,t+.4,`#2b2b2b`);let o=new xo({map:wd(i),roughness:.6,emissive:0xffffff,emissiveIntensity:0});o.emissiveMap=o.map;let s=new qr(new ao(14,7),o);s.position.set(e,n+3.6,t+(r===0?.42:-.42)),s.rotation.y=r,this.scene.add(s);let c=s.clone();c.rotation.y=r+Math.PI,c.position.z=t+(r===0?-.42:.42),this.scene.add(c),this.billboards=this.billboards||[],this.billboards.push(o)}buildStreetFurniture(){let e=hd(99);for(let t=0;t<sf;t++)for(let n=0;n<sf;n++){let r=lf+n*cf+Z+.7,i=lf+(n+1)*cf-Z-.7,a=lf+t*cf+Z+.7,o=lf+(t+1)*cf-Z-.7;for(let e=14;e<cf-2*Z-10;e+=28)this.lamp(r+e,a,Math.PI),this.lamp(r+e+14,o,0),this.lamp(r,a+e+14,-Math.PI/2),this.lamp(i,a+e,Math.PI/2);let s=Vd(n,t);if(s===`R`||s===`C`||s===`H`)for(let e=24;e<80;e+=28){let t=s===`H`?`palm`:`round`;this.trees.push({x:r+e,z:a+1.6,s:.7,type:t}),this.trees.push({x:r+e-10,z:o-1.6,s:.7,type:t})}let c=this.chunk((r+i)/2,(a+o)/2);if(c.cylinder(r+8,.15,a+.4,.18,.75,`#d62828`,8),c.cylinder(i-6,.15,o-.4,.3,.95,`#2a9d8f`,8),e()<.25&&s!==`P`){let e=(r+i)/2;c.box(e-2.5,.15,o-1.8,e+2.5,2.6,o-1.7,`#9db4c0`),c.box(e-2.6,2.6,o-2.2,e+2.6,2.75,o+.2,`#264653`),c.box(e-2,.15,o-1.6,e+2,.6,o-1.1,`#555`),c.box(e+2,.8,o-1.69,e+2.4,2.4,o-1.62,`#ffd166`,[-2,3,3,0]),this.addCollider(e-2.6,0,o-2.2,e+2.6,2.8,o-1,`prop`)}}this.trafficLightPoles=[];for(let e=0;e<=sf;e++)for(let t=0;t<=sf;t++){let n=X(e),r=X(t),i=Z+.6,a=[[n+i,r+i,`NS`],[n-i,r-i,`NS`],[n-i,r+i,`EW`],[n+i,r-i,`EW`]];for(let[n,r,i]of a){if(Math.abs(n)>505||Math.abs(r)>505)continue;let a=this.chunk(n,r);a.cylinder(n,0,r,.12,4.2,`#2d3436`,6),a.box(n-.25,3.2,r-.25,n+.25,4.4,r+.25,`#1e272e`),this.trafficLightPoles.push({x:n,z:r,axis:i,i:e,j:t}),this.addCollider(n-.2,0,r-.2,n+.2,4.5,r+.2,`prop`)}}}lamp(e,t,n){let r=this.chunk(e,t);r.cylinder(e,.15,t,.11,7.2,`#3d4448`,6,[-1,3,3,0],!1,.08);let i=Math.sin(n)*1.2,a=Math.cos(n)*1.2,o=e+i,s=t+a;r.box(Math.min(e,e+i)-.06,7.15,Math.min(t,t+a)-.06,Math.max(e,e+i)+.06,7.3,Math.max(t,t+a)+.06,`#3d4448`),r.box(o-.35,6.95,s-.22,o+.35,7.2,s+.22,`#2d3436`),r.box(o-.28,6.9,s-.16,o+.28,6.95,s+.16,`#ffe6a8`,[-2,3,3,0]),this.lamps.push({x:o,z:s}),this.addCollider(e-.15,0,t-.15,e+.15,7.3,t+.15,`prop`)}buildLampPools(){let e=new ao(9,9).rotateX(-Math.PI/2),t=new Fr({map:this.T.glow,color:0xffc97a,transparent:!0,opacity:0,blending:2,depthWrite:!1}),n=new ai(e,t,this.lamps.length),r=new W;this.lamps.forEach((e,t)=>{r.makeTranslation(e.x,.2,e.z),n.setMatrixAt(t,r)}),n.renderOrder=1,this.scene.add(n),this.lampPoolMat=t}buildCoast(){let e=this.T,t=af(e.sand,{normalMap:e.sandN,roughness:1,wetFactor:.3}),n=new ao(1600,1600,170,170).rotateX(-Math.PI/2),r=n.attributes.position,i=n.attributes.uv;for(let e=0;e<r.count;e++){let t=r.getX(e),n=r.getZ(e),a=t>-500-Z-1&&t<500+Z+1&&n>-500-Z-1&&n<500+Z+1;r.setY(e,a?-.6:bf(t,n)-.03),i.setXY(e,t/6,n/6)}n.computeVertexNormals();let a=[],o=new G;for(let e=0;e<r.count;e++){let t=r.getX(e),n=r.getZ(e),i=r.getY(e);n>508||t>508?o.set(i<-.55+.2?`#b89c6a`:`#fff`):o.set(i>25?`#6d8a4e`:`#7ea35a`),a.push(o.r,o.g,o.b)}n.setAttribute(`color`,new K(a,3)),t.vertexColors=!0;let s=new qr(n,t);s.receiveShadow=!0,s.matrixAutoUpdate=!1,this.scene.add(s);let c=this.chunk(-350,530);c.box(Pd-60,-6,500+Z,qd,.15,540,`#8a8780`,[-1,3,3,0]);for(let e=Pd-50;e<qd;e+=12)c.box(e,.15,539.2,e+.8,.8,539.9,`#f1c40f`);for(let e=0;e<3;e++)this.crane(-470+e*95,532,e);this.containerYard(-540,512,-250,526,hd(7));let l=Jd,u=this.chunk(l.x,600),d=af(e.wood,{roughness:.8}),f=new qr(new q(l.w,.4,l.z1-l.z0),d);f.position.set(l.x,l.h-.2,(l.z0+l.z1)/2),f.geometry.attributes.uv.array.forEach((e,t,n)=>{n[t]=e*(t%2?1:10)}),f.receiveShadow=!0,f.castShadow=!0,this.scene.add(f);for(let e=l.z0+10;e<l.z1;e+=6)u.cylinder(l.x-l.w/2+.4,-6,e,.3,l.h+5.6,`#5a4632`,6,void 0,!1),u.cylinder(l.x+l.w/2-.4,-6,e,.3,l.h+5.6,`#5a4632`,6,void 0,!1);u.box(l.x-l.w/2,l.h,l.z0+12,l.x-l.w/2+.12,l.h+1,l.z1,`#e8e8e8`),u.box(l.x+l.w/2-.12,l.h,l.z0+12,l.x+l.w/2,l.h+1,l.z1,`#e8e8e8`),this.addCollider(l.x-l.w/2-.2,l.h,l.z0+12,l.x-l.w/2+.12,l.h+1.1,l.z1,`prop`),this.addCollider(l.x+l.w/2-.12,l.h,l.z0+12,l.x+l.w/2+.2,l.h+1.1,l.z1,`prop`);for(let e=l.z0+14;e<l.z1;e+=12)u.cylinder(l.x-l.w/2+.3,l.h,e,.08,3.4,`#333`,6),u.box(l.x-l.w/2+.1,l.h+3.3,e-.15,l.x-l.w/2+.6,l.h+3.45,e+.15,`#ff7ad9`,[-2,3,3,0]);let p=hd(55);for(let e=-150;e<480;e+=85){let t=this.chunk(e,540);for(let[n,r]of[[-1,-1],[1,-1],[-1,1],[1,1]])t.cylinder(e+n*1.1,bf(e,540),540+r*1.1,.1,2.6,`#fff`,5,void 0,!1);t.box(e-1.5,2.4,538.5,e+1.5,4.2,541.5,p()<.5?`#ff6b35`:`#f7c59f`),t.gable(e-1.8,538.2,e+1.8,541.8,4.2,1,`#e63946`,!0),this.addCollider(e-1.4,-1,538.6,e+1.4,4.5,541.4,`prop`);for(let n=0;n<4;n++){let n=e+15+p()*40,r=520+p()*22,i=bf(n,r);t.cylinder(n,i,r,.05,2.3,`#eee`,4,void 0,!1);let a=new zi(1.6,.6,10,1,!0);t.geometry(a,new W().makeTranslation(n,i+2.45,r),ff[Math.floor(p()*ff.length)])}}for(let e=-100;e<480;e+=60)this.trees.push({x:e+10,z:520,s:1.1,type:`palm`});for(let e=-480;e<480;e+=55)this.trees.push({x:522,z:e,s:1.1,type:`palm`})}crane(e,t,n){let r=this.chunk(e,t),i=n%2?`#e67e22`:`#c0392b`;for(let n of[-6,6])for(let a of[-5,5])r.box(e+n-.5,.15,t+a-.5,e+n+.5,32,t+a+.5,i);r.box(e-7,30,t-6,e+7,32.5,t+6,i),r.box(e-1,31,t-40,e+1,33.5,t+28,i),r.box(e-2,32.5,t-3,e+2,36,t+3,`#ecf0f1`),r.box(e-.05,18,t+20,e+.05,31,t+20.1,`#222`),r.box(e-1.5,16.5,t+18.5,e+1.5,18,t+21.5,`#f1c40f`);for(let n of[-6,6])this.addCollider(e+n-.6,0,t-5.6,e+n+.6,32,t+5.6,`prop`);this.blinkers.push(new H(e,36.5,t))}buildHills(){let e=-660,t=-640,n=bf(e,t),r=this.chunk(e,t);for(let i=0;i<4;i++){let a=n+i*18,o=4-i*.9;r.cylinder(e,a,t,o,18,`#d35400`,4,[-1,3,3,0],!1,o-.9)}this.blinkers.push(new H(e,n+73,t));let i=hd(31);for(let e=0;e<520;e++){i()*Math.PI*2;let e=(i()-.5)*1500,t=(i()-.5)*1500;(e<-520||t<-520)&&(t>505||this.isReserved(e-2,t-2,e+2,t+2)||this.trees.push({x:e,z:t,s:1+i()*1.2,type:i()<.6?`pine`:`round`,y:bf(e,t)}))}let a=Math.max(bf(640,640),0),o=this.chunk(640,640);o.cylinder(640,-3,640,9,3.6,`#7f8c8d`,16);for(let e=0;e<6;e++)o.cylinder(640,a+.6+e*4.5,640,3.4-e*.25,4.5,e%2?`#c0392b`:`#f5f5f5`,14,[-1,3,3,0],!1,3.4-(e+1)*.25);o.cylinder(640,a+27.6,640,2.2,3,`#ffeaa7`,12,[-2,3,3,0]),o.cylinder(640,a+30.6,640,2.6,1.6,`#2d3436`,12,[-1,3,3,0],!0,.4),this.addCollider(636.5,-5,636.5,643.5,a+32,643.5);let s=new qr(new zi(6,90,24,1,!0).translate(0,-45,0).rotateZ(Math.PI/2),new Fr({color:0xfff1b8,transparent:!0,opacity:0,blending:2,depthWrite:!1,side:2}));s.position.set(640,a+29,640),this.scene.add(s),this.lighthouseBeam=s}buildLandmarks(){let e=Jd,t=e.x,n=e.z1-16,r=new xn;r.position.set(t,e.h+22+4,n);let i=new xo({color:0xf5f5f5,roughness:.4,metalness:.6}),a=new xo({color:1118481,emissive:0xff4fd8,emissiveIntensity:2}),o=new xo({color:1118481,emissive:3073791,emissiveIntensity:2}),s=new xn;for(let e of[-1.4,1.4]){let t=new qr(new co(22,.35,8,64),i);t.position.z=e,s.add(t);let n=new qr(new co(22.4,.12,6,96),e>0?a:o);n.position.z=e,s.add(n)}let c=[],l=[0xff6b6b,0xfeca57,4774907,1954209,0xff9ff3,6236109];for(let e=0;e<16;e++){let t=e/16*Math.PI*2,n=new qr(new q(.25,22,.25),i);n.position.set(Math.cos(t)*22/2,Math.sin(t)*22/2,0),n.rotation.z=t-Math.PI/2,s.add(n);let r=new qr(new Ri(1.1,1.3,2,8),new xo({color:l[e%l.length],roughness:.5}));r.position.set(Math.cos(t)*22,Math.sin(t)*22-1.5,0),r.castShadow=!0,s.add(r),c.push(r)}let u=new qr(new Ri(1.6,1.6,3.6,16).rotateX(Math.PI/2),i);s.add(u),r.add(s);for(let e of[-3.5,3.5])for(let t of[-1,1]){let n=new qr(new q(.6,28,.6),i);n.position.set(t*7,-13,e),n.rotation.z=t*.3,r.add(n)}this.scene.add(r),this.addCollider(t-9,e.h,n-4,t+9,e.h+3,n+4),this.dynamic.push(e=>{s.rotation.z+=e*.05;for(let e of c)e.rotation.z=-s.rotation.z;let t=.6+ef.uNight.value*2.4;a.emissiveIntensity=t,o.emissiveIntensity=t}),this.textSign(`RODA SOLAR`,t-5,e.z0,t+5,e.z0+10,`S`,6.5,`#ff7ad9`,10,1.6);let d=this.chunk(t,e.z0);d.box(t-5.5,.15,e.z0+9,t-4.6,8,e.z0+10,`#f8f1e5`),d.box(t+4.6,.15,e.z0+9,t+5.5,8,e.z0+10,`#f8f1e5`),d.box(t-5.5,7.4,e.z0+9,t+5.5,8.4,e.z0+10,`#f8f1e5`)}buildTrees(){this.T;let e={round:[],palm:[],pine:[]};for(let t of this.trees)this.insideCollider(t.x,t.z)||e[t.type].push(t);let t=new xo({color:7032634,roughness:.95}),n=of(null,0xffffff);n.vertexColors=!0;let r=(e,t,n,r)=>{if(!n.length)return null;let i=new ai(e,t,n.length),a=new W,o=new wt,s=new H,c=new H;return n.forEach((e,t)=>{o.setFromAxisAngle(new H(0,1,0),(e.x*13.1+e.z*7.7)%6.28),s.setScalar(e.s),c.set(e.x,e.y??(Gd(e.x,e.z)?0:xf(e.x,e.z)),e.z),a.compose(c,o,s),i.setMatrixAt(t,a),r&&r(i,t,e)}),i.castShadow=!0,i.receiveShadow=!0,this.scene.add(i),i},i=new Ri(.18,.3,3.2,6).translate(0,1.6,0),a=Df(2.4,1,5212730,8172354).translate(0,4.4,0);r(i,t,e.round);let o=r(a,n,e.round);if(o){let t=new G;e.round.forEach((e,n)=>{t.setHSL(.22+e.x*7%1*.08,.45,.42+e.z*3%1*.12),o.setColorAt(n,t)})}let s=new Ri(.15,.25,2.5,6).translate(0,1.25,0),c=Tf([Of(2.6,4,3038778).translate(0,4,0),Of(2,3.4,3500865).translate(0,5.8,0),Of(1.3,2.8,4029002).translate(0,7.4,0)]);r(s,t,e.pine),r(c,n,e.pine);let l=kf(),u=Af();r(l,new xo({color:9268819,roughness:.9}),e.palm);let d=of(null,0xffffff);d.vertexColors=!0,d.side=2,r(u,d,e.palm);for(let t of[...e.round,...e.palm,...e.pine]){let e=.35*t.s;this.addCollider(t.x-e,(t.y??0)-1,t.z-e,t.x+e,(t.y??0)+6,t.z+e,`tree`)}}insideCollider(e,t){for(let n of this.colliders)if(e>n.minX-.5&&e<n.maxX+.5&&t>n.minZ-.5&&t<n.maxZ+.5&&n.type!==`tree`)return!0;return!1}buildRamps(){for(let e of Qd){let t=this.chunk(e.x,e.z),n=xf(e.x-Math.sin(e.rot)*e.len/2,e.z-Math.cos(e.rot)*e.len/2),r=e.w/2,i=e.len/2,a=e.h,o=new Cr;-r,-i,-i,-r,-i,-r,-r,-r,-r;let s=new _a;s.moveTo(-i,0),s.lineTo(i,0),s.lineTo(i,a),s.lineTo(-i,0);let c=new to(s,{depth:e.w,bevelEnabled:!1});c.translate(0,0,-r),c.rotateY(-Math.PI/2);let l=new W().makeRotationY(e.rot);l.setPosition(e.x,n,e.z),t.geometry(c,l,`#e0a526`);let u=new q(e.w*.9,.05,.35);for(let n=0;n<3;n++){let r=-i+(n+1)*e.len/4,o=new W().makeRotationX(-Math.atan2(a,e.len));o.setPosition(0,(r+i)/e.len*a+.04,r),o.premultiply(l),t.geometry(u,o,`#222`)}o.dispose()}}update(e,t){for(let t of this.dynamic)t(e);let n=.75+t*2.2;for(let e of this.signs)e.color.setScalar(n);if(this.billboards)for(let e of this.billboards)e.emissiveIntensity=t*.9;this.lampPoolMat&&(this.lampPoolMat.opacity=t*.55),this.lighthouseBeam&&(this.lighthouseBeam.rotation.y+=e*.9,this.lighthouseBeam.material.opacity=t*.18)}};function bf(e,t){let n=t-(500+Z+8),r=e-(500+Z+8),i=0;if(n>0||r>0){if(e<-200&&t>500)i=t<540?.15:-6;else{let e=Math.max(n,r);i=e<4?.12:.12-(e-4)*.028,i=Math.max(i,-7)}return i}let a=Pd-Z-10-e,o=Pd-Z-10-t,s=Math.max(a,o);if(s>0){let n=Math.sin(e*.011)*Math.cos(t*.013)*.5+Math.sin(e*.027+t*.019)*.3+.6;i=Y(s/140,0,1)**1.6*(30+n*45)}return i}function xf(e,t){let n=Jd;if(Math.abs(e-n.x)<n.w/2&&t>n.z0&&t<n.z1){let r=Y((t-n.z0)/10,0,1);return Math.max(bf(e,t),.15+(n.h-.15)*r)}let r;e>-500-Z&&e<500+Z&&t>-500-Z&&t<500+Z?r=Gd(e,t)?0:.15:(r=bf(e,t),(t>500+Z&&t<500+Z+8&&e<518||e>500+Z&&e<500+Z+8&&t<500+Z)&&(r=.15));for(let n of Qd){let i=e-n.x,a=t-n.z,o=Math.sin(n.rot),s=Math.cos(n.rot),c=i*o+a*s,l=i*s-a*o;if(Math.abs(l)<n.w/2&&Math.abs(c)<n.len/2){let e=Sf(n);r=Math.max(r,e+(c+n.len/2)/n.len*n.h)}}return r}function Sf(e){let t=e.x-Math.sin(e.rot)*e.len/2,n=e.z-Math.cos(e.rot)*e.len/2;return t>-500-Z&&t<500+Z&&n>-500-Z&&n<500+Z?Gd(t,n)?0:.15:bf(t,n)}function Cf(e,t,n,r,i,a){let o=new q(n-e,i,r-t);o.translate((e+n)/2,i/2,(t+r)/2);let s=o.attributes.position,c=o.attributes.uv,l=o.attributes.normal;for(let e=0;e<s.count;e++){let t=l.getY(e);Math.abs(t)>.5?c.setXY(e,s.getX(e)/a,s.getZ(e)/a):c.setXY(e,(s.getX(e)+s.getZ(e))/a,s.getY(e)/a)}return o}function wf(e,t,n,r,i,a){let o=new ao(n-e,r-t).rotateX(-Math.PI/2);o.translate((e+n)/2,i,(t+r)/2);let s=o.attributes.position,c=o.attributes.uv;for(let e=0;e<s.count;e++)c.setXY(e,s.getX(e)/a,s.getZ(e)/a);return o}function Tf(e){let t={position:[],normal:[],uv:[],color:[]},n=e.every(e=>e.attributes.color),r=(e,t)=>{for(let n=0;n<t.length;n++)e.push(t[n])};for(let i of e){i.index&&(i=i.toNonIndexed());let e=i.attributes;if(r(t.position,e.position.array),r(t.normal,e.normal.array),e.uv)r(t.uv,e.uv.array);else for(let n=0;n<e.position.count*2;n++)t.uv.push(0);n&&r(t.color,e.color.array)}let i=new Cr;return i.setAttribute(`position`,new K(t.position,3)),i.setAttribute(`normal`,new K(t.normal,3)),i.setAttribute(`uv`,new K(t.uv,2)),n&&i.setAttribute(`color`,new K(t.color,3)),i.computeBoundingSphere(),i}function Ef(e,t,n=t){let r=e.attributes.position,i=new G(t),a=new G(n),o=new G,s=[];for(let e=0;e<r.count;e++){let t=(Math.sin(r.getX(e)*3.1+r.getY(e)*2.3+r.getZ(e)*4.7)+1)/2;o.copy(i).lerp(a,t),s.push(o.r,o.g,o.b)}return e.setAttribute(`color`,new K(s,3)),e}function Df(e,t,n,r){let i=new io(e,t),a=i.attributes.position;for(let e=0;e<a.count;e++){let t=a.getX(e),n=a.getY(e),r=a.getZ(e),i=1+.18*Math.sin(t*2.1+n*1.3)*Math.cos(r*1.7);a.setXYZ(e,t*i*1.1,n*i*.85,r*i*1.1)}return i.computeVertexNormals(),Tf([Ef(i,n,r),Ef(new io(e*.7,0).translate(e*.6,-.3,e*.2),n,r),Ef(new io(e*.65,0).translate(-e*.55,-.2,-e*.35),n,r)])}function Of(e,t,n){return Ef(new zi(e,t,8),n,new G(n).multiplyScalar(1.2).getHex())}function kf(){let e=[];for(let t=0;t<=8;t++){let n=t/8;e.push(new H(Math.sin(n*1.2)*1.2,n*8,0))}return new lo(new Xi(e),10,.22,6,!1)}function Af(){let e=[],t=new H(Math.sin(1.2)*1.2,8,0);for(let n=0;n<9;n++){let r=n/9*Math.PI*2,i=new ao(.9,4.2,1,6),a=i.attributes.position;for(let e=0;e<a.count;e++){let t=a.getY(e)+2.1,n=t/4.2;a.setXYZ(e,a.getX(e)*(1-n*.7),-n*n*1.8,t)}i.rotateY(r),i.translate(t.x,t.y,t.z),e.push(Ef(i,4165434,7323466))}let n=Tf(e);return n.computeVertexNormals(),n}var jf=16,Mf=class{constructor(e){this.list=e,this.grid=new Map,this.stamp=0;for(let t=0;t<e.length;t++){let n=e[t];n._s=0;let r=Math.floor(n.minX/jf),i=Math.floor(n.maxX/jf),a=Math.floor(n.minZ/jf),o=Math.floor(n.maxZ/jf);for(let e=r;e<=i;e++)for(let t=a;t<=o;t++){let r=e*73856093^t*19349663,i=this.grid.get(r);i||(i=[],this.grid.set(r,i)),i.push(n)}}}_cell(e,t){return this.grid.get(e*73856093^t*19349663)}query(e,t,n,r,i){let a=++this.stamp,o=Math.floor(e/jf),s=Math.floor(n/jf),c=Math.floor(t/jf),l=Math.floor(r/jf);for(let u=o;u<=s;u++)for(let o=c;o<=l;o++){let s=this._cell(u,o);if(s){for(let o of s)if(o._s!==a&&(o._s=a,!(o.maxX<e||o.minX>n||o.maxZ<t||o.minZ>r)&&i(o)===!1))return}}}resolveCircle(e,t,n,r,i,a={}){let o=!1,s=0,c=0;for(let a=0;a<2;a++)this.query(e-n,t-n,e+n,t+n,a=>{if(a.maxY<r+.35||a.minY>i)return;let l=Math.max(a.minX,Math.min(e,a.maxX)),u=Math.max(a.minZ,Math.min(t,a.maxZ)),d=e-l,f=t-u,p=d*d+f*f;if(!(p>=n*n)){if(o=!0,p>1e-8){let r=Math.sqrt(p),i=n-r;d/=r,f/=r,e+=d*i,t+=f*i,s+=d,c+=f}else{let r=e-a.minX,i=a.maxX-e,o=t-a.minZ,l=a.maxZ-t,u=Math.min(r,i,o,l);u===r?(e=a.minX-n,--s):u===i?(e=a.maxX+n,s+=1):u===o?(t=a.minZ-n,--c):(t=a.maxZ+n,c+=1)}}});let l=Math.hypot(s,c)||1;return a.x=e,a.z=t,a.hit=o,a.nx=s/l,a.nz=c/l,a}supportHeight(e,t,n,r,i=.6){let a=-1/0;return this.query(e-n,t-n,e+n,t+n,o=>{o.maxY<=r+i&&o.maxY>a&&e>o.minX-n*.5&&e<o.maxX+n*.5&&t>o.minZ-n*.5&&t<o.maxZ+n*.5&&(a=o.maxY)}),a}raycast(e,t,n,r,i,a,o,s=null){let c=o,l=null,u=jf*.5,d=++this.stamp;for(let f=0;f<=o+u&&!(f>c);f+=u){let o=e+r*f,u=n+a*f,p=Math.floor(o/jf),m=Math.floor(u/jf);for(let o=p-1;o<=p+1;o++)for(let u=m-1;u<=m+1;u++){let f=this._cell(o,u);if(f)for(let o of f){if(o._s===d||(o._s=d,s&&!s(o)))continue;let u=Nf(e,t,n,r,i,a,o);u>=0&&u<c&&(c=u,l=o)}}}return this.lastHit=l,l?c:1/0}lineOfSight(e,t,n,r,i,a){let o=r-e,s=i-t,c=a-n,l=Math.hypot(o,s,c);return l<.01||this.raycast(e,t,n,o/l,s/l,c/l,l,e=>e.type===`building`)===1/0}};function Nf(e,t,n,r,i,a,o){let s=-1/0,c=1/0,l=[[e,r,o.minX,o.maxX],[t,i,o.minY,o.maxY],[n,a,o.minZ,o.maxZ]];for(let[e,t,n,r]of l){if(Math.abs(t)<1e-9){if(e<n||e>r)return-1;continue}let i=(n-e)/t,a=(r-e)/t;if(i>a){let e=i;i=a,a=e}if(i>s&&(s=i),a<c&&(c=a),s>c)return-1}return c<0?-1:s>=0?s:0}var Pf=`
varying vec3 vDir;
void main(){ vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.0); gl_Position = p.xyww; }`,Ff=`
uniform vec3 uSunDir; uniform vec3 uMoonDir; uniform vec3 uTop; uniform vec3 uHorizon; uniform vec3 uGround;
uniform vec3 uSunCol; uniform float uNightK; uniform float uCloud; uniform float uTime; uniform float uFlash; uniform float uEnv;
varying vec3 vDir;
float h21(vec2 p){ p = fract(p*vec2(123.34,456.21)); p += dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float a=0.5,s=0.0; for(int i=0;i<5;i++){ s+=a*vn(p); p*=2.07; a*=0.5; } return s; }
void main(){
  vec3 d = normalize(vDir);
  float e = d.y;
  vec3 col = mix(uHorizon, uTop, pow(clamp(e,0.0,1.0), 0.55));
  col = mix(col, uGround, smoothstep(0.0, -0.12, e));
  // sun
  float sd = max(dot(d, uSunDir), 0.0);
  col += uSunCol * (pow(sd, 900.0) * 30.0 + pow(sd, 18.0) * 0.45 + pow(sd, 3.0) * 0.12) * (1.0 - uCloud * 0.7);
  // moon
  float md = max(dot(d, uMoonDir), 0.0);
  col += vec3(0.85,0.9,1.0) * (smoothstep(0.9993, 0.9996, md) * 1.6 + pow(md, 60.0) * 0.15) * uNightK;
  // stars (3D hashed cells -> round dots)
  if(e > 0.02 && uEnv < 0.5){
    vec3 sp = d * 420.0;
    vec3 c = floor(sp);
    float r = fract(sin(dot(c, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
    if(r > 0.9975){
      float s = smoothstep(0.42, 0.0, length(fract(sp) - 0.5));
      float tw = 0.65 + 0.35 * sin(uTime * 2.0 + r * 900.0);
      col += vec3(s * tw * (0.6 + 2.0 * (r - 0.9975) / 0.0025)) * uNightK * uNightK * smoothstep(0.02, 0.3, e) * (1.0 - uCloud);
    }
  }
  // clouds (planar projection)
  if(e > 0.01){
    vec2 uv = d.xz / (e + 0.12) * 1.4 + vec2(uTime * 0.004, uTime * 0.0015);
    float n = uEnv > 0.5 ? vn(uv * 0.9) * 0.6 + 0.25 : fbm(uv);
    float cover = mix(0.62, 0.28, uCloud);
    float c = smoothstep(cover, cover + 0.25, n) * smoothstep(0.03, 0.22, e);
    vec3 cloudLit = mix(uHorizon * 1.1 + uSunCol * 0.25, vec3(0.95), 0.4) * (1.0 - 0.55 * uCloud);
    cloudLit = mix(cloudLit, vec3(0.05,0.06,0.1), uNightK * 0.85);
    cloudLit += uSunCol * pow(sd, 6.0) * 0.6 * (1.0 - uNightK);
    col = mix(col, cloudLit, c * 0.92);
  }
  col += vec3(0.7,0.75,1.0) * uFlash;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,If=[[0,`#030614`,`#0b1430`,`#6f86c8`,0,`#2a3a6a`,`#0b0b14`,.2,`#0a1124`],[5,`#0a1030`,`#2a2a55`,`#ff9a5a`,0,`#3a4a7a`,`#151520`,.24,`#1c2142`],[6.3,`#3b5ba5`,`#ff9e6b`,`#ffb070`,1.2,`#8aa0d0`,`#5a4a40`,.6,`#e8a088`],[8,`#3f7fd6`,`#a9d4f5`,`#fff0d8`,2.3,`#bcd8ff`,`#6b6048`,.85,`#bcd3ea`],[12,`#2c6fd4`,`#a6d2f7`,`#fffaf0`,2.6,`#c8e0ff`,`#70664e`,.95,`#bfd7ee`],[16,`#3576cf`,`#b5d6f2`,`#fff0d0`,2.4,`#c0d8f8`,`#6e624a`,.9,`#c4d6e8`],[18,`#4a5fa8`,`#ff8a5c`,`#ff8a48`,1.6,`#c09cb8`,`#5b4434`,.7,`#f0a080`],[19.2,`#1d2050`,`#c0507a`,`#ff5a3a`,.25,`#6a5a90`,`#2a2030`,.5,`#7a4a6a`],[20.5,`#060a22`,`#1b1d48`,`#7f8fd0`,0,`#2e3c70`,`#0c0c16`,.22,`#141838`],[24,`#030614`,`#0b1430`,`#6f86c8`,0,`#2a3a6a`,`#0b0b14`,.2,`#0a1124`]],Lf=new G,Rf=new G;function zf(e){let t=0;for(;t<If.length-2&&If[t+1][0]<=e;)t++;let n=If[t],r=If[t+1],i=ud(Y((e-n[0])/(r[0]-n[0]),0,1)),a=e=>Lf.set(n[e]).lerp(Rf.set(r[e]),i).clone();return{top:a(1),horizon:a(2),sun:a(3),sunI:ld(n[4],r[4],i),hemiSky:a(5),hemiGround:a(6),hemiI:ld(n[7],r[7],i),fog:a(8)}}var Bf=[`clear`,`clear`,`cloudy`,`clear`,`rain`,`cloudy`,`storm`,`fog`],Vf={clear:{cloud:.05,rain:0,fog:0,dark:0},cloudy:{cloud:.6,rain:0,fog:.15,dark:.25},rain:{cloud:.85,rain:.7,fog:.4,dark:.45},storm:{cloud:1,rain:1,fog:.5,dark:.6},fog:{cloud:.5,rain:0,fog:1,dark:.3}},Hf=class{constructor(e,t,n){this.renderer=e,this.scene=t,this.camera=n,this.hour=17.2,this.daySpeed=1/60,this.weather=`clear`,this.nextWeatherIn=240,this.cur={cloud:.05,rain:0,fog:0,dark:0},this.wet=0,this.flash=0,this.nextFlash=5,this.onThunder=null,this.skyUniforms={uSunDir:{value:new H(0,1,0)},uMoonDir:{value:new H(0,1,0)},uTop:{value:new G},uHorizon:{value:new G},uGround:{value:new G(`#2a2a2a`)},uSunCol:{value:new G},uNightK:{value:0},uCloud:{value:0},uTime:ef.uTime,uFlash:{value:0},uEnv:{value:0}};let r=new yo({vertexShader:Pf,fragmentShader:Ff,uniforms:this.skyUniforms,side:1,depthWrite:!1,fog:!1});this.sky=new qr(new so(2e3,32,16),r),this.sky.renderOrder=-10,this.sky.frustumCulled=!1,t.add(this.sky),this.envScene=new An;let i=r.clone();i.uniforms={...this.skyUniforms,uEnv:{value:1}},this.envSky=new qr(new so(100,32,16),i),this.envScene.add(this.envSky),this.pmrem=new Qs(e),this.envTimer=0,this.sun=new us(0xffffff,2.5),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(2048,2048);let a=this.sun.shadow.camera;a.left=-70,a.right=70,a.top=70,a.bottom=-70,a.near=1,a.far=500,this.sun.shadow.bias=-4e-4,this.sun.shadow.normalBias=.04,t.add(this.sun),t.add(this.sun.target),this.hemi=new Go(0xbcd8ff,7037e3,.8),t.add(this.hemi),t.fog=new kn(0xbfd7ee,120,1100),this.buildRain(),this.update(0,new H),this.updateEnvMap()}setShadowQuality(e){let t=e===0?0:e===1?1024:e===2?2048:4096;this.sun.castShadow=t>0,t&&(this.sun.shadow.mapSize.set(t,t),this.sun.shadow.map&&(this.sun.shadow.map.dispose(),this.sun.shadow.map=null))}buildRain(){let e=9e3,t=new Float32Array(e*2*3),n=new Float32Array(e*2);for(let r=0;r<e;r++){let e=(Math.random()-.5)*70,i=Math.random()*40,a=(Math.random()-.5)*70;for(let o=0;o<2;o++)t.set([e,i,a],(r*2+o)*3),n[r*2+o]=o}let r=new Cr;r.setAttribute(`position`,new lr(t,3)),r.setAttribute(`aEnd`,new lr(n,1)),this.rainU={uTime:ef.uTime,uCam:{value:new H},uAmt:{value:0},uWind:{value:new V(2,1)},uCol:{value:new G(.7,.75,.85)}};let i=new yo({uniforms:this.rainU,transparent:!0,depthWrite:!1,vertexShader:`attribute float aEnd; uniform float uTime; uniform vec3 uCam; uniform vec2 uWind; uniform float uAmt; varying float vA;
        void main(){
          vec3 p = position;
          float sp = 28.0;
          p.y = mod(p.y - uTime * sp, 40.0);
          p.x += uWind.x * (40.0 - p.y) * 0.05; p.z += uWind.y * (40.0 - p.y) * 0.05;
          vec3 w = vec3(uCam.x + mod(p.x - uCam.x + 35.0, 70.0) - 35.0, uCam.y - 14.0 + p.y, uCam.z + mod(p.z - uCam.z + 35.0, 70.0) - 35.0);
          w += aEnd * vec3(uWind.x, sp, uWind.y) * 0.035;
          float keep = step(fract(position.x * 13.37 + position.z * 7.1), uAmt);
          vA = keep * (0.25 + 0.35 * aEnd);
          gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
        }`,fragmentShader:`uniform vec3 uCol; varying float vA; void main(){ if(vA < 0.01) discard; gl_FragColor = vec4(uCol, vA); }`});this.rain=new wi(r,i),this.rain.frustumCulled=!1,this.rain.visible=!1,this.scene.add(this.rain)}setWeather(e){Vf[e]&&(this.weather=e,this.nextWeatherIn=300+Math.random()*400)}get night(){return ef.uNight.value}get isNight(){return ef.uNight.value>.5}timeString(){let e=Math.floor(this.hour),t=Math.floor((this.hour-e)*60);return String(e).padStart(2,`0`)+`:`+String(t).padStart(2,`0`)}update(e,t){this.hour=(this.hour+e*this.daySpeed)%24,this.nextWeatherIn-=e,this.nextWeatherIn<0&&this.setWeather(Bf[Math.floor(Math.random()*Bf.length)]);let n=Vf[this.weather],r=1-Math.exp(-e*.15);for(let e in this.cur)this.cur[e]+=(n[e]-this.cur[e])*r;this.wet=Y(this.wet+(this.cur.rain>.2?e*.03:-e*.008),0,1),ef.uWet.value=this.wet;let i=(this.hour-6)/12*Math.PI,a=new H(Math.cos(i)*.85,Math.sin(i),.35-Math.cos(i)*.1).normalize(),o=a.clone().multiplyScalar(-1);o.y=Math.abs(o.y)*.8+.2,o.normalize();let s=zf(this.hour),c=this.cur.dark,l=ud(Y((-a.y+.08)/.25,0,1));ef.uNight.value=Y(l+c*.35,0,1);let u=this.skyUniforms;u.uSunDir.value.copy(a),u.uMoonDir.value.copy(o);let d=new G(.45,.48,.52).multiplyScalar(1-l*.85);u.uTop.value.copy(s.top).lerp(d,c*.8),u.uHorizon.value.copy(s.horizon).lerp(d.clone().multiplyScalar(1.15),c*.8),u.uSunCol.value.copy(s.sun),u.uNightK.value=l,u.uCloud.value=this.cur.cloud,u.uGround.value.copy(s.fog).multiplyScalar(.5),this.flash=Math.max(0,this.flash-e*4),this.weather===`storm`&&(this.nextFlash-=e,this.nextFlash<0&&(this.flash=1,this.nextFlash=4+Math.random()*12,this.onThunder&&setTimeout(()=>this.onThunder(),300+Math.random()*1500))),u.uFlash.value=this.flash*.6;let f=a.y<.02,p=f?o:a,m=f?.28*l:s.sunI*(1-c*.75);this.sun.intensity=m+this.flash*2,this.sun.color.copy(f?new G(`#9fb2ff`):s.sun),this.hemi.color.copy(s.hemiSky).lerp(d,c*.5),this.hemi.groundColor.copy(s.hemiGround),this.hemi.intensity=s.hemiI*(1-c*.3)+this.flash;let h=Math.round(t.x/2)*2,g=Math.round(t.z/2)*2;this.sun.target.position.set(h,0,g),this.sun.position.set(h+p.x*200,Math.max(p.y,.15)*200,g+p.z*200);let _=s.fog.clone().lerp(d.clone().multiplyScalar(1.1),c*.7);this.scene.fog.color.copy(_);let v=this.cur.fog;this.scene.fog.near=ld(140,15,v),this.scene.fog.far=ld(1300,220,v),this.renderer.toneMappingExposure=ld(.95,1.15,l),this.rain.visible=this.cur.rain>.02,this.rainU.uAmt.value=this.cur.rain,this.rainU.uCam.value.copy(this.camera.position),this.rainU.uCol.value.setScalar(ld(.75,.35,l)),this.sky.position.copy(this.camera.position),this.envTimer-=e,this.envTimer<0&&(this.envTimer=4,this.updateEnvMap())}updateEnvMap(){let e=this.envRT;this.envRT=this.pmrem.fromScene(this.envScene,0,.1,200),this.scene.environment=this.envRT.texture,this.scene.environmentIntensity=ld(.9,.22,ef.uNight.value),e&&e.dispose()}},Uf=[`#f1c27d`,`#e0ac69`,`#c68642`,`#8d5524`,`#ffdbac`,`#a66b3c`,`#5c3a21`,`#d9a066`],Wf=[`#e63946`,`#f1faee`,`#457b9d`,`#1d3557`,`#2a9d8f`,`#e9c46a`,`#f4a261`,`#ffffff`,`#222222`,`#9b5de5`,`#f15bb5`,`#00bbf9`,`#00f5d4`,`#fee440`,`#6a994e`,`#bc4749`,`#ff8fab`],Gf=[`#264653`,`#1d3557`,`#3d405b`,`#222`,`#6b705c`,`#a5a58d`,`#e9edc9`,`#283618`,`#4a4e69`,`#c9ada7`],Kf=[`#1b1b1b`,`#3b2416`,`#6b4226`,`#a0522d`,`#d4a373`,`#2b2b2b`,`#e5e5e5`,`#7a1f1f`];function qf(e,t=`#ffffff`){let n=new G(t),r=e.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)i[e*3]=n.r,i[e*3+1]=n.g,i[e*3+2]=n.b;return e.setAttribute(`color`,new lr(i,3)),e}function Jf(e){let t=e.map(e=>e.index?e.toNonIndexed():e),n=0;for(let e of t)n+=e.attributes.position.count;let r=new Float32Array(n*3),i=new Float32Array(n*3),a=new Float32Array(n*3),o=0;for(let e of t)r.set(e.attributes.position.array,o*3),i.set(e.attributes.normal.array,o*3),e.attributes.color?a.set(e.attributes.color.array,o*3):a.fill(1,o*3,(o+e.attributes.position.count)*3),o+=e.attributes.position.count;let s=new Cr;return s.setAttribute(`position`,new lr(r,3)),s.setAttribute(`normal`,new lr(i,3)),s.setAttribute(`color`,new lr(a,3)),s}function Yf(e,t,n){let r=new Ri(e,t,n,7,1,!0).translate(0,-n/2,0),i=new so(t,7,4).translate(0,-n,0),a=new so(e,7,4);return Jf([qf(r),qf(i),qf(a)])}function Xf(){let e={};{let t=new q(1,1,1,3,4,2),n=t.attributes.position;for(let e=0;e<n.count;e++){let t=n.getX(e),r=n.getY(e)+.5,i=n.getZ(e),a=ld(.33,.44,r**.8)-(r>.9?(r-.9)*.6:0),o=ld(.2,.24,r),s=t*a,c=i*o,l=1-.18*Math.abs(t*i*4);n.setXYZ(e,s*l,r*.56,c*l+(r>.5?.012:0))}t.computeVertexNormals();let r=new Ri(.07,.09,.06,8).translate(0,.56,0);e.torso=Jf([qf(t),qf(r,`#dddddd`)])}e.pelvis=Jf([qf(new q(.33,.18,.21).translate(0,.02,0))]);{let t=new Ri(.05,.055,.09,8).translate(0,.04,0),n=new so(.115,14,10),r=n.attributes.position;for(let e=0;e<r.count;e++){let t=r.getY(e);r.setXYZ(e,r.getX(e)*(t<0?.88:1),t*1.12,r.getZ(e)*(t<-.03?.95:1.02))}n.computeVertexNormals(),n.translate(0,.2,0);let i=new so(.018,6,4).translate(-.042,.215,.1),a=new so(.018,6,4).translate(.042,.215,.1),o=new zi(.018,.04,5).rotateX(Math.PI/2).translate(0,.19,.12),s=new q(.05,.008,.01).translate(0,.152,.106),c=new so(.025,6,4).scale(.5,1,.8).translate(-.112,.2,0),l=new so(.025,6,4).scale(.5,1,.8).translate(.112,.2,0);e.head=Jf([qf(t),qf(n),qf(i,`#111111`),qf(a,`#111111`),qf(o,`#f0f0f0`),qf(s,`#7a3b3b`),qf(c),qf(l)])}{let t=new so(.124,12,8,0,Math.PI*2,0,Math.PI*.42).scale(1.02,1,1.06).translate(0,.228,-.012),n=new so(.126,10,6,Math.PI*1.1,Math.PI*.8,Math.PI*.25,Math.PI*.45).translate(0,.21,-.012);e.hairShort=Jf([qf(t),qf(n)]);let r=t.clone(),i=new Ri(.11,.09,.26,10,1,!0,Math.PI*.6,Math.PI*1.8).translate(0,.12,-.02),a=new so(.05,6,6).scale(1,2.2,1).translate(0,.08,-.12);e.hairLong=Jf([qf(r),qf(n.clone()),qf(i),qf(a)]);let o=new Ri(.13,.125,.08,12).translate(0,.3,0),s=new q(.2,.015,.12).translate(0,.27,.12),c=new q(.04,.035,.01).translate(0,.31,.127);e.hat=Jf([qf(o),qf(s,`#111111`),qf(c,`#ffd700`)])}return e.upperArm=Yf(.058,.05,.28),e.foreArm=Yf(.048,.04,.25),e.hand=Jf([qf(new q(.07,.1,.04).translate(0,-.05,0)),qf(new q(.025,.05,.03).translate(.04,-.03,.015))]),e.thigh=Yf(.085,.065,.43),e.shin=Yf(.062,.05,.42),e.shoe=Jf([qf(new q(.1,.07,.24).translate(0,-.035,.05))]),e.gun=Jf([qf(new q(.04,.06,.2).translate(0,-.08,.08),`#2b2b2b`),qf(new q(.035,.1,.04).translate(0,-.12,0),`#1a1a1a`)]),e.bag=Jf([qf(new q(.28,.32,.12).translate(0,.3,-.18))]),e}new W,new W;var Zf=new W,Qf=new wt,$f=new nn,ep=new H(1,1,1),tp=new H,np=new W().makeScale(0,0,0);function rp(e,t,n,r,i,a,o=new W){return $f.set(r,i,a,`YXZ`),Qf.setFromEuler($f),tp.set(e,t,n),o.compose(tp,Qf,ep)}var ip=class e{constructor(t={}){this.pos=new H,this.yaw=0,this.visible=!0,this.mode=`idle`,this.speed=0,this.phase=Math.random()*10,this.aim=0,this.aimPitch=0,this.punch=0,this.downT=0,this.downDir=1,this.lean=0,this.wave=0,this.hasGun=!1,this.hasBag=!1,this.steer=0,this.look=Object.assign(e.randomLook(),t),this.dirty=!0,this.mats={}}static randomLook(){let e=e=>e[Math.floor(Math.random()*e.length)];return{skin:e(Uf),shirt:e(Wf),pants:e(Gf),shoes:e([`#111`,`#f5f5f5`,`#6b4226`,`#333`,`#c0392b`]),hair:e(Kf),hairStyle:Math.random()<.45?`long`:Math.random()<.85?`short`:`none`,hat:!1,sleeves:Math.random()<.4,height:.94+Math.random()*.12,girth:.92+Math.random()*.2}}},ap=class{constructor(e,t=160){this.cap=t,this.humans=[];let n=Xf(),r=new xo({vertexColors:!0,roughness:.75,metalness:0}),i=(t,n)=>{let i=new ai(t,r,n);i.instanceMatrix.setUsage(et),i.castShadow=!0,i.receiveShadow=!0,i.frustumCulled=!1;for(let e=0;e<n;e++)i.setMatrixAt(e,np),i.setColorAt(e,new G(1,1,1));return i.count=0,e.add(i),i};this.parts={torso:i(n.torso,t),pelvis:i(n.pelvis,t),head:i(n.head,t),hairShort:i(n.hairShort,t),hairLong:i(n.hairLong,t),hat:i(n.hat,t),upperArm:i(n.upperArm,t*2),foreArm:i(n.foreArm,t*2),hand:i(n.hand,t*2),thigh:i(n.thigh,t*2),shin:i(n.shin,t*2),shoe:i(n.shoe,t*2),gun:i(n.gun,t),bag:i(n.bag,t)},this.free=[];for(let e=t-1;e>=0;e--)this.free.push(e);this.col=new G,this.mats=Array.from({length:16},()=>new W)}add(e){if(!this.free.length)return null;let t=0;for(let e=1;e<this.free.length;e++)this.free[e]<this.free[t]&&(t=e);return e.slot=this.free.splice(t,1)[0],this.humans.push(e),this.applyColors(e),e}remove(e){if(e.slot==null)return;let t=this.humans.indexOf(e);t>=0&&this.humans.splice(t,1),this.hide(e.slot),this.free.push(e.slot),e.slot=null}hide(e){for(let t of[`torso`,`pelvis`,`head`,`hairShort`,`hairLong`,`hat`,`gun`,`bag`])this.parts[t].setMatrixAt(e,np);for(let t of[`upperArm`,`foreArm`,`hand`,`thigh`,`shin`,`shoe`])this.parts[t].setMatrixAt(e*2,np),this.parts[t].setMatrixAt(e*2+1,np)}applyColors(e){let t=e.slot,n=e.look,r=this.parts,i=this.col;r.torso.setColorAt(t,i.set(n.shirt)),r.pelvis.setColorAt(t,i.set(n.pants)),r.head.setColorAt(t,i.set(n.skin)),r.hairShort.setColorAt(t,i.set(n.hair)),r.hairLong.setColorAt(t,i.set(n.hair)),r.hat.setColorAt(t,i.set(n.hatColor||`#1d3557`)),r.gun.setColorAt(t,i.set(`#ffffff`)),r.bag.setColorAt(t,i.set(n.bagColor||`#6b4226`));for(let e=0;e<2;e++)r.upperArm.setColorAt(t*2+e,i.set(n.shirt)),r.foreArm.setColorAt(t*2+e,i.set(n.sleeves?n.shirt:n.skin)),r.hand.setColorAt(t*2+e,i.set(n.skin)),r.thigh.setColorAt(t*2+e,i.set(n.pants)),r.shin.setColorAt(t*2+e,i.set(n.shorts?n.skin:n.pants)),r.shoe.setColorAt(t*2+e,i.set(n.shoes));for(let e in r)r[e].instanceColor&&(r[e].instanceColor.needsUpdate=!0)}update(e,t){let n=this.parts;for(let n of this.humans){let r=n.slot;!n.visible||t&&n.pos.distanceToSquared(t)>48400?this.hide(r):this.pose(n,e)}let r=-1;for(let e of this.humans)e.slot>r&&(r=e.slot);let i=r+1;for(let e in n){let t=n[e];t.count=t.instanceMatrix.count>this.cap?i*2:i,t.instanceMatrix.needsUpdate=!0}}pose(e,t){let n=this.parts,r=e.slot,i=e.look,a=i.height,o=e.speed,s=(e.mode===`walk`||e.mode===`run`)&&o>.15,c=Y((o-2.2)/3.5,0,1);s?e.phase+=t*(o*(c>.5?1.55:2.1)/a+1):e.phase+=t*1.2;let l=e.phase,u=s?ld(.45,.95,c):0,d=Math.sin(l),f=Math.sin(l+Math.PI),p=Math.sin(e.phase*1.1)*.012,m=.92,h=0,g=0,_=0,v=0,y=0,b=.05,x=.05,S=0,C=0,w=0,T=.05,E=.05,D=-.15,O=-.15,k=.12,A=.12,j=0,ee=0,M=0,te=0,N=0,ne=0;if(s?(v=d*u,y=f*u,b=.1+Math.max(0,-Math.cos(l))*u*1.6,x=.1+Math.max(0,Math.cos(l))*u*1.6,S=-v*.3,C=-y*.3,T=f*u*.9,E=d*u*.9,D=-.2-c*1.2,O=-.2-c*1.2,_=Math.abs(Math.cos(l))*.05*u,h=.05+c*.22+e.lean,g=d*.12*u):e.mode===`idle`&&(T=.04+p,E=.04-p,h=p,e.wave>0&&(E=.6+Math.sin(e.phase*6)*.25*e.wave,O=-1.2,A=.3,M=.05)),(e.mode===`jump`||e.mode===`fall`)&&(v=.6,y=-.1,b=1.1,x=.4,T=-.4,E=.5,k=.7,A=.6,D=-.6,O=-.6),(e.mode===`drive`||e.mode===`sit`)&&(m=.5,v=y=1.45,b=x=1.45,w=.08,e.mode===`drive`?(T=E=1,D=O=-.5,k=A=-.05,j=e.steer*.3,ee=e.steer*.3,T+=e.steer*.25,E-=e.steer*.25):(T=E=.25,D=O=-.9),h=-.12),e.mode===`swim`&&(te=1.3,ne=-.75,T=Math.sin(l*1.5)*2.4,E=Math.sin(l*1.5+Math.PI)*2.4,D=O=-.3,v=Math.sin(l*3)*.3,y=-v,e.phase+=t*1.2),e.aim>.01){let t=e.aim;E=ld(E,1.45+e.aimPitch,t),O=ld(O,-.05,t),A=ld(A,.05,t),ee=ld(ee,-.12,t),e.hasGun&&(T=ld(T,1.3+e.aimPitch,t),D=ld(D,-.45,t),k=ld(k,-.35,t),j=ld(j,.45,t)),g=ld(g,.15,t)}if(e.punch>0){let t=Math.sin(e.punch*Math.PI);E=ld(E,1.55,t),O=ld(-1.6,0,t),g-=t*.45,ee=-.2,T=.9,D=-1.9}if(e.downT>0){let t=e.downT;te=ld(te,-Math.PI/2*e.downDir,t),ne=ld(ne,.12,t),T=ld(T,2.2,t),E=ld(E,1,t),k=ld(k,.9,t),A=ld(A,.5,t),v=ld(v,.1,t),y=ld(y,.35,t),b=ld(b,.2,t),x=ld(x,.6,t),M=ld(M,-.3,t),N=t*.2}let P=this.mats;$f.set(te,e.yaw,N,`YXZ`),Qf.setFromEuler($f),tp.set(e.pos.x,e.pos.y+ne,e.pos.z);let re=i.girth;P[0].compose(tp,Qf,ep.set(a*re,a,a*re)),ep.set(1,1,1);let ie=P[0];rp(0,m+_,0,0,g*-.4,0,Zf),P[1].multiplyMatrices(ie,Zf),n.pelvis.setMatrixAt(r,P[1]),rp(0,.08,0,h,g,0,Zf),P[2].multiplyMatrices(P[1],Zf),n.torso.setMatrixAt(r,P[2]),rp(0,.56,0,M-h*.5,-g*.6,0,Zf),P[3].multiplyMatrices(P[2],Zf),n.head.setMatrixAt(r,P[3]),n.hairShort.setMatrixAt(r,!i.hat&&i.hairStyle===`short`?P[3]:np),n.hairLong.setMatrixAt(r,!i.hat&&i.hairStyle===`long`?P[3]:np),n.hat.setMatrixAt(r,i.hat?P[3]:np),n.bag.setMatrixAt(r,e.hasBag?P[2]:np);for(let t=0;t<2;t++){let i=t===0?1:-1,a=t===0?T:E,o=t===0?D:O,s=t===0?k:A,c=t===0?j:ee;rp(i*.215,.5,0,-a,c*i,i*s,Zf),P[4].multiplyMatrices(P[2],Zf),n.upperArm.setMatrixAt(r*2+t,P[4]),rp(0,-.28,0,o,0,0,Zf),P[5].multiplyMatrices(P[4],Zf),n.foreArm.setMatrixAt(r*2+t,P[5]),rp(0,-.25,0,0,0,0,Zf),P[6].multiplyMatrices(P[5],Zf),n.hand.setMatrixAt(r*2+t,P[6]),t===1&&n.gun.setMatrixAt(r,e.hasGun&&e.mode!==`drive`&&e.downT<.1?P[6]:np)}for(let e=0;e<2;e++){let t=e===0?1:-1,i=e===0?v:y,a=e===0?b:x,o=e===0?S:C;rp(t*(.095+w),0,0,-i,0,t*.03,Zf),P[7].multiplyMatrices(P[1],Zf),n.thigh.setMatrixAt(r*2+e,P[7]),rp(0,-.43,0,a,0,0,Zf),P[8].multiplyMatrices(P[7],Zf),n.shin.setMatrixAt(r*2+e,P[8]),rp(0,-.43,0,o,0,0,Zf),P[9].multiplyMatrices(P[8],Zf),n.shoe.setMatrixAt(r*2+e,P[9])}}},op={fists:{name:`Punhos`,slot:0,dmg:14,rate:.45,range:1.7,melee:!0,icon:`✊`},pistol:{name:`Pistola P9`,slot:1,dmg:30,rate:.26,mag:12,spread:.012,range:140,icon:`🔫`,sound:`gunshot_pistol`,price:60},smg:{name:`SMG Vespa`,slot:2,dmg:17,rate:.085,mag:30,spread:.035,range:110,icon:`🔫`,sound:`gunshot_smg`,auto:!0,price:120},shotgun:{name:`Escopeta Trovão`,slot:3,dmg:13,pellets:8,rate:.85,mag:6,spread:.09,range:45,icon:`🔫`,sound:`gunshot_shotgun`,price:150}},sp=[`fists`,`pistol`,`smg`,`shotgun`],cp=new H,lp=new H,up=class{constructor(e){this.game=e,this.human=new ip({skin:`#b5774a`,shirt:`#ff6b35`,pants:`#1d3557`,shoes:`#f5f5f5`,hair:`#111111`,hairStyle:`short`,sleeves:!1,height:1,girth:1}),e.humans.add(this.human),this.vel=new H,this.onGround=!0,this.health=100,this.maxHealth=100,this.armor=0,this.stamina=1,this.state=`foot`,this.vehicle=null,this.lastVehicle=null,this.weapons={fists:{ammo:1/0,clip:1/0}},this.weapon=`fists`,this.fireT=0,this.reloadT=0,this.aiming=!1,this.swimming=!1,this.enterT=0,this.deadT=0,this.invuln=0,this.lastDamageFrom=null,this.cam=new pp(e.camera,e)}get position(){return this.vehicle?this.vehicle.pos:this.human.pos}get inVehicle(){return!!this.vehicle}spawn(e,t,n=0){this.human.pos.set(e,xf(e,t),t),this.human.yaw=n,this.human.visible=!0,this.human.downT=0,this.vel.set(0,0,0),this.state=`foot`,this.vehicle=null,this.health=this.maxHealth,this.cam.yaw=n+Math.PI,this.cam.pitch=.25,this.cam.snap=!0}giveWeapon(e,t){let n=op[e];this.weapons[e]||(this.weapons[e]={ammo:0,clip:0});let r=this.weapons[e];if(r.ammo+=t,r.clip===0){let e=Math.min(n.mag,r.ammo);r.clip=e,r.ammo-=e}}cycleWeapon(e){let t=sp.filter(e=>this.weapons[e]),n=t.indexOf(this.weapon);n=(n+e+t.length)%t.length,this.weapon=t[n],this.game.audio.playUI(`click`)}damage(e,t=null){if(!(this.state===`dead`||this.invuln>0||this.game.cheats?.god)){if(this.vehicle&&(e*=.35),this.armor>0){let t=Math.min(this.armor,e*.7);this.armor-=t,e-=t}this.health-=e,this.lastDamageFrom=t,this.game.hud.flashDamage(e),this.cam.shake=Math.max(this.cam.shake,Math.min(.6,e/40)),this.health<=0&&(this.health=0,this.game.onPlayerDeath())}}update(e){let t=this.game.input;if(this.invuln=Math.max(0,this.invuln-e),this.state===`dead`||this.state===`busted`){this.deadT+=e,this.human.downT=Math.min(1,this.human.downT+e*2.5),this.human.speed=0,this.vehicle&&this.exitVehicle(!0),this.cam.update(e,this,t.consumeMouse());return}let n=t.consumeMouse();this.vehicle?this.updateDriving(e,t):this.state===`entering`?this.updateEntering(e):this.updateFoot(e,t,n),this.cam.update(e,this,n)}updateFoot(e,t,n){let r=this.game,i=this.human,a=0,o=0;t.any(`KeyW`,`ArrowUp`)&&(o+=1),t.any(`KeyS`,`ArrowDown`)&&--o,t.any(`KeyA`,`ArrowLeft`)&&(a+=1),t.any(`KeyD`,`ArrowRight`)&&--a;let s=Math.hypot(a,o),c=this.cam.yaw+Math.PI,l=Math.sin(c),u=Math.cos(c),d=-u,f=l,p=0,m=0;s>0&&(p=(l*o-d*a)/s,m=(u*o-f*a)/s),this.aiming=t.mouse.right&&!this.swimming;let h=t.down(`ShiftLeft`)&&s>0&&!this.aiming&&this.stamina>.05,g=t.down(`AltLeft`)||t.down(`KeyC`),_=this.swimming?2.2:this.aiming?2.4:h?7.4:g?1.7:4.6;this.stamina=h?Math.max(0,this.stamina-e*.12):Math.min(1,this.stamina+e*.2);let v=this.onGround||this.swimming?12:2.5;this.vel.x=dd(this.vel.x,p*_,v,e),this.vel.z=dd(this.vel.z,m*_,v,e),this.aiming||this.weapon!==`fists`&&t.mouse.left?i.yaw=md(i.yaw,c,20,e):s>0&&(i.yaw=md(i.yaw,Math.atan2(p,m),12,e)),t.hit(`Space`)&&this.onGround&&!this.swimming&&(this.vel.y=6.2,this.onGround=!1,r.audio.playAt(`whoosh`,i.pos,{volume:.2})),this.vel.y-=18*e,i.pos.x+=this.vel.x*e,i.pos.z+=this.vel.z*e,i.pos.y+=this.vel.y*e,i.pos.x=Y(i.pos.x,-760,760),i.pos.z=Y(i.pos.z,-760,760);let y=r.world.resolveCircle(i.pos.x,i.pos.z,.35,i.pos.y,i.pos.y+1.7,{});i.pos.x=y.x,i.pos.z=y.z,r.vehicles.list.forEach(e=>dp(i.pos,.35,e));let b=xf(i.pos.x,i.pos.z),x=r.world.supportHeight(i.pos.x,i.pos.z,.3,i.pos.y,.55);x>b&&(b=x);for(let e of r.vehicles.list){let t=fp(e,i.pos.x,i.pos.z);t!==null&&t<=i.pos.y+.5&&t>b&&(b=t)}let S=!this.onGround;i.pos.y<=b?(S&&this.vel.y<-14&&this.damage((-this.vel.y-14)*6,`fall`),S&&this.vel.y<-4&&r.audio.playAt(`jump_land`,i.pos,{volume:.4}),i.pos.y=b,this.vel.y=0,this.onGround=!0):i.pos.y>b+.3?this.onGround=!1:this.vel.y<=0&&(i.pos.y=b,this.vel.y=0,this.onGround=!0);let C=b<Fd-1.2;C&&i.pos.y<-1.15?(this.swimming||(r.fx.burst(`splash`,i.pos,20,4),r.audio.playAt(`splash`,i.pos)),this.swimming=!0,i.pos.y=Fd-.65,this.vel.y=0,this.onGround=!1):C||(this.swimming=!1);let w=Math.hypot(this.vel.x,this.vel.z);i.speed=w,i.mode=this.swimming?`swim`:this.onGround?w>.3?w>5.6?`run`:`walk`:`idle`:this.vel.y>0?`jump`:`fall`,i.aim=dd(i.aim,this.aiming&&this.weapon!==`fists`?1:0,14,e),i.aimPitch=Y(-(this.cam.pitch-.15),-.8,.8),i.hasGun=this.weapon!==`fists`,i.punch>0&&(i.punch=Math.max(0,i.punch+e*3.2>1?0:i.punch+e*3.2)),this.onGround&&w>1&&!this.swimming&&(this.stepT=(this.stepT||0)-e*w,this.stepT<0&&(this.stepT=2.2,r.audio.playAt(`footstep`,i.pos,{volume:.25+w*.03}))),n.wheel&&this.cycleWeapon(n.wheel>0?1:-1);for(let e=0;e<4;e++)t.hit(`Digit`+(e+1))&&this.weapons[sp[e]]&&(this.weapon=sp[e],r.audio.playUI(`click`));this.fireT-=e;let T=op[this.weapon],E=this.weapons[this.weapon];if(this.reloadT>0){if(this.reloadT-=e,this.reloadT<=0){let e=Math.min(T.mag-E.clip,E.ammo);E.clip+=e,E.ammo-=e}}else t.hit(`KeyR`)&&!T.melee&&E.clip<T.mag&&E.ammo>0&&(this.reloadT=1.2,r.audio.playAt(`reload`,i.pos));if((T.auto?t.mouse.left:t.mouse.leftPressed)&&this.fireT<=0&&this.reloadT<=0&&!this.swimming&&r.input.locked&&(T.melee?(this.fireT=T.rate,i.punch=.01,r.combat.melee(this,i)):E.clip>0?(this.fireT=T.rate,E.clip--,r.combat.playerShoot(this,T),E.clip===0&&E.ammo>0&&(this.reloadT=1.2,r.audio.playAt(`reload`,i.pos))):(this.fireT=.3,r.audio.playAt(`empty_click`,i.pos),E.ammo>0&&(this.reloadT=1.2))),this.aiming&&this.weapon!==`fists`&&(this.aimScareT=(this.aimScareT||0)-e,this.aimScareT<0)){this.aimScareT=.3;let e=new H;r.camera.getWorldDirection(e),r.peds.aimedAt(i.pos,e)}if(t.hit(`KeyE`)&&!r.missions.active&&!r.hud._prompt&&r.peds.talk(this),t.hit(`KeyF`)||t.hit(`Enter`)){let e=r.vehicles.nearestEnterable(i.pos,3.2);e&&!e.locked?this.beginEnter(e):e&&e.locked&&r.hud.notify(`Veículo trancado.`)}}beginEnter(e){this.state=`entering`,this.enterT=0,this.enterTarget=e,this.enterFrom=this.human.pos.clone();let t=e.localToWorld(e.W/2+.6,0,.1);this.enterDoor=t,this.game.audio.playAt(`door`,e.pos,{volume:.6})}updateEntering(e){let t=this.human,n=this.enterTarget;this.enterT+=e;let r=Y(this.enterT/.45,0,1),i=n.localToWorld(n.W/2+.6,0,.1);if(t.pos.lerpVectors(this.enterFrom,i,r),t.pos.y=xf(t.pos.x,t.pos.z),t.yaw=md(t.yaw,n.yaw-Math.PI/2,10,e),t.mode=`walk`,t.speed=2,r>=1||n.state===`wreck`){if(n.state===`wreck`){this.state=`foot`;return}this.enterVehicle(n)}}enterVehicle(e){let t=this.game;if(e.driver&&e.driver!==this.human){let n=e.driver;e.driver=null,t.peds.ejectDriver(n,e),t.police.reportCrime(e.isPolice?`stealCop`:`carjack`,e.pos)}else e.state===`parked`&&!e.owned&&!e.mission&&Math.random()<.35&&!e.alarmDone&&(e.alarmDone=!0,t.police.reportCrime(`stealCar`,e.pos),t.hud.notify(`Alarme disparado!`),t.audio.playAt(`horn`,e.pos,{volume:.7}));e.state===`ai`&&t.vehicles.disturb(e),e.state=`physics`,e.ai=null,e.isPlayer=!0,e.driver=this.human,e.parkedSpawn=!1,this.vehicle=e,this.lastVehicle=e,this.state=`vehicle`,this.human.mode=`drive`,this.cam.yaw=e.yaw+Math.PI,this.cam.idleT=9,t.audio.setRadioOn(!0),t.hud.notify(e.spec.name,1.6),t.audio.stationName&&t.hud.radio(t.audio.stationName),t.onEnterVehicle(e)}exitVehicle(e=!1){let t=this.vehicle;if(!t)return;let n=this.game,r=this.human,i=t.speed>9&&!e;t.isPlayer=!1,t.driver=null,t.input.throttle=0,t.input.steer=0,t.input.handbrake=!i,this.vehicle=null,this.state=e&&(this.state===`dead`||this.state===`busted`)?this.state:`foot`;let a=t.localToWorld(t.W/2+.7,0,0);n.world.resolveCircle(a.x,a.z,.4,a.y,a.y+1.6,{}).hit&&(a=t.localToWorld(-t.W/2-.7,0,0)),r.pos.set(a.x,xf(a.x,a.z),a.z),r.yaw=t.yaw,r.mode=`idle`,this.vel.set(t.vel.x*(i?.6:0),0,t.vel.z*(i?.6:0)),i&&(this.damage(Math.min(40,t.speed*1.5),`bail`),r.downT=.8,this.recoverT=1.2),n.audio.setRadioOn(!1),n.audio.playAt(`door`,t.pos,{volume:.5}),this.cam.yaw=r.yaw+Math.PI,n.onExitVehicle(t)}updateDriving(e,t){let n=this.vehicle,r=this.game,i=0,a=0;if(t.any(`KeyW`,`ArrowUp`)&&(i+=1),t.any(`KeyS`,`ArrowDown`)&&--i,t.any(`KeyA`,`ArrowLeft`)&&(a+=1),t.any(`KeyD`,`ArrowRight`)&&--a,n.input.throttle=i,n.input.steer=a,n.input.handbrake=t.down(`Space`),n.input.nitro=t.down(`ShiftLeft`),t.hit(`KeyH`)&&r.audio.playAt(`horn`,n.pos,{volume:.8}),n.isPolice&&t.hit(`KeyG`)&&(n.sirenOn=!n.sirenOn),t.hit(`KeyR`)){let e=r.audio.nextStation();r.hud.radio(e)}if(t.hit(`KeyQ`)){let e=r.audio.prevStation();r.hud.radio(e)}(t.hit(`KeyF`)||t.hit(`Enter`))&&this.state===`vehicle`?this.exitVehicle():(this.human.steer=n.steerAngle*2,n.landed&&(n.landed.air>.6&&r.onStuntLanding(n,n.landed.air),n.landed.impact>7&&(this.cam.shake=Math.min(.5,n.landed.impact/30)),n.landed=null),n.lastImpact&&(this.cam.shake=Math.max(this.cam.shake,Math.min(.7,n.lastImpact.speed/25)),n.lastImpact.speed>6&&r.audio.playAt(n.lastImpact.speed>12?`impact_car`:`impact_light`,n.lastImpact,{volume:Y(n.lastImpact.speed/25,.2,1)}),n.lastImpact=null),n.state===`wreck`&&n.justExploded&&(n.justExploded=!1),n.inWater>1.5&&(this.exitVehicle(!0),this.state=`foot`))}};function dp(e,t,n){let r=e.x-n.pos.x,i=e.z-n.pos.z;if(r*r+i*i>(n.radius+t+.5)**2||e.y>n.pos.y+n.roofY+.2)return!1;let a=Math.sin(n.yaw),o=Math.cos(n.yaw),s=r*o-i*a,c=r*a+i*o,l=n.W/2+t,u=n.L/2+t;if(Math.abs(s)>=l||Math.abs(c)>=u)return!1;let d=l-Math.abs(s),f=u-Math.abs(c),p=0,m=0;return d<f?p=Math.sign(s)*d:m=Math.sign(c)*f,e.x+=p*o+m*a,e.z+=-p*a+m*o,!0}function fp(e,t,n){let r=t-e.pos.x,i=n-e.pos.z,a=Math.sin(e.yaw),o=Math.cos(e.yaw),s=r*o-i*a,c=r*a+i*o;return Math.abs(s)<e.W/2&&Math.abs(c)<e.L/2?e.pos.y+e.roofY+.05:null}var pp=class{constructor(e,t){this.camera=e,this.game=t,this.yaw=Math.PI,this.pitch=.25,this.dist=4.5,this.pos=new H,this.target=new H,this.shake=0,this.idleT=0,this.snap=!0,this.fov=70,this.lookBack=!1,this.mode=`normal`}update(e,t,n){let r=this.camera,i=t.vehicle,a=.0024;this.yaw-=n.dx*a,this.pitch=Y(this.pitch+n.dy*a,-.6,1.25),Math.abs(n.dx)+Math.abs(n.dy)>.5?this.idleT=0:this.idleT+=e;let o,s,c,l=68;if(i){o=cp.set(i.pos.x,i.bodyY+1.3+i.spec.L*.05,i.pos.z),s=4.6+i.spec.L*.75;let t=i.speed,n=i.yaw+Math.PI+(this.game.input.down(`KeyC`)?Math.PI:0);if(this.idleT>1.2&&t>2){let r=t>3?Math.atan2(i.vel.x,i.vel.z)+Math.PI:n;i.forwardSpeed<-2||r*.35+0+n*.65+pd(r-n)*0,this.yaw=md(this.yaw,i.forwardSpeed<-2?n:n+pd(r-n)*.45,3.2,e),this.pitch=dd(this.pitch,.2,2,e)}this.game.input.hit(`KeyC`)&&(this.yaw=n),l=68+Y(t/50,0,1)*16,c=0}else{let n=t.human,r=t.aiming;if(o=cp.set(n.pos.x,n.pos.y+(n.mode===`swim`?.6:1.55),n.pos.z),s=r?2.1:4.4,r){let e=this.yaw+Math.PI;o.x+=-Math.cos(e)*.55,o.z+=Math.sin(e)*.55,l=52}(t.state===`dead`||t.state===`busted`)&&(s=6,this.yaw+=e*.3,this.pitch=dd(this.pitch,.6,1,e)),c=0}this.fov=dd(this.fov,l,5,e),Math.abs(r.fov-this.fov)>.05&&(r.fov=this.fov,r.updateProjectionMatrix()),this.target.copy(o);let u=Math.cos(this.pitch),d=Math.sin(this.pitch),f=lp.set(o.x+Math.sin(this.yaw)*u*s,o.y+d*s+c,o.z+Math.cos(this.yaw)*u*s),p=f.x-o.x,m=f.y-o.y,h=f.z-o.z,g=Math.hypot(p,m,h),_=this.game.world.raycast(o.x,o.y,o.z,p/g,m/g,h/g,g,e=>e.type===`building`||e.type===`prop`),v=g;_<g&&(v=Math.max(.6,_-.35)),this.curDist=this.snap||v<(this.curDist||v)?v:dd(this.curDist||v,v,4,e);let y=this.curDist/g;f.set(o.x+p*y,o.y+m*y,o.z+h*y);let b=xf(f.x,f.z)+.3;if(f.y<b&&(f.y=b),this.snap?(this.pos.copy(f),this.snap=!1):this.pos.lerp(f,1-Math.exp(-(i?14:22)*e)),r.position.copy(this.pos),this.shake>0){this.shake=Math.max(0,this.shake-e*1.6);let t=this.shake*this.shake*.6;r.position.x+=(Math.random()-.5)*t,r.position.y+=(Math.random()-.5)*t,r.position.z+=(Math.random()-.5)*t}r.lookAt(o)}},mp=9.7;new H;var hp=class{constructor(e,t=`civ`){this.h=e,this.kind=t,this.state=`walk`,this.health=t===`cop`?90:t===`gang`?80:50,this.speed=1.2+Math.random()*.5,this.timer=0,this.vel=new H,this.onRoad=!1,this.aggro=Math.random()<.12,this.fireT=Math.random(),this.lostT=0}},gp=class{constructor(e){this.game=e,this.list=[],this.target=64,this.spawnT=0}corner(e,t,n){let r=X(e)+mp,i=X(e+1)-mp,a=X(t)+mp,o=X(t+1)-mp;return[[r,a],[i,a],[i,o],[r,o]][n]}spawnCiv(e,t,n=32,r=115){for(let i=0;i<8;i++){let i=Math.floor(Math.random()*10),a=Math.floor(Math.random()*10),o=Math.floor(Math.random()*4),s=this.corner(i,a,o),c=this.corner(i,a,(o+1)%4),l=Math.random(),u=s[0]+(c[0]-s[0])*l,d=s[1]+(c[1]-s[1])*l,f=Math.hypot(u-e,d-t);if(f<n||f>r||n>10&&this.game.vehicles.isVisible(u,d)&&f<70)continue;let p=Wd(u,d),m={};p===`beach`&&Math.random()<.5&&(m.shorts=!0,m.sleeves=!1),p===`downtown`&&Math.random()<.5&&(m.shirt=gd([`#222`,`#2b2d42`,`#f1faee`,`#457b9d`]),m.pants=gd([`#222`,`#2b2d42`]),m.sleeves=!0);let h=new ip(m);if(!this.game.humans.add(h))return null;h.pos.set(u,xf(u,d),d);let g=new hp(h,`civ`);return g.bx=i,g.bz=a,g.k=(o+1)%4,g.dir=1,Math.random()<.5&&(g.dir=-1,g.k=o),this.list.push(g),g}return null}spawnHostile(e,t,n,r={}){let i=new ip(e===`cop`?{shirt:`#1d3557`,pants:`#14213d`,shoes:`#111`,hat:!0,hatColor:`#14213d`,sleeves:!0}:{shirt:r.shirt||`#6a040f`,pants:`#111`,shoes:`#111`,hairStyle:`short`,sleeves:Math.random()<.5,hair:`#111`});if(!this.game.humans.add(i))return null;i.pos.set(t,xf(t,n),n),i.hasGun=!0;let a=new hp(i,e);return a.state=r.state||`combat`,a.weapon=r.weapon||`pistol`,a.accuracy=r.accuracy??(e===`cop`?.33:.25),a.guard=r.guard||null,a.mission=r.mission||!1,r.health&&(a.health=r.health),this.list.push(a),a}remove(e){let t=this.list.indexOf(e);t>=0&&this.list.splice(t,1),this.game.humans.remove(e.h)}ejectDriver(e,t){let n=new hp(e,`civ`),r=t.localToWorld(t.W/2+.9,0,0);e.pos.set(r.x,xf(r.x,r.z),r.z),e.mode=`idle`,e.vehicle=null,n.state=`down`,n.timer=1.2,e.downT=1,e.downDir=1,n.after=`flee`,n.threat=t.pos.clone(),this.list.push(n)}panic(e,t,n=1){for(let r of this.list){if(r.kind!==`civ`||r.state===`down`||r.state===`dead`)continue;let i=r.h.pos.distanceTo(e);if(i<t){if(r.aggro&&n<2&&i<8){r.state=`fight`;continue}r.state=`flee`,r.threat=e.clone(),r.timer=7+Math.random()*6,Math.random()<.3&&(r.h.wave=1)}}}witnesses(e,t){let n=0;for(let r of this.list)r.kind===`civ`&&r.state!==`dead`&&r.h.pos.distanceTo(e)<t&&n++;return n}damage(e,t,n,r){e.state!==`dead`&&(e.health-=t,n===`player`&&(e.hitByPlayer=!0,e.kind===`civ`&&this.game.police.reportCrime(e.health<=0?`kill`:`assault`,e.h.pos),e.kind===`cop`&&this.game.police.reportCrime(e.health<=0?`killCop`:`assaultCop`,e.h.pos),(e.kind===`gang`||e.kind===`cop`)&&(e.state=e.state===`down`?`down`:`combat`)),e.health<=0?(e.state=`down`,e.dead=!0,e.timer=25,e.h.downDir=1,r&&e.vel.set(r.x*3,0,r.z*3),n===`player`&&this.game.onPedKilled(e)):e.kind===`civ`&&(e.aggro&&n===`player`?e.state=`fight`:(e.state=`flee`,e.threat=this.game.player.position.clone(),e.timer=10)))}knockDown(e,t,n,r){e.state!==`dead`&&(e.state=`down`,e.timer=2.5+Math.random(),e.vel.set(t.x*.7,Math.min(6,2+Math.hypot(t.x,t.z)*.25),t.z*.7),e.h.downDir=1,e.h.yaw=Math.atan2(-t.x,-t.z),e.after=e.kind===`civ`?`flee`:`combat`,e.threat=e.h.pos.clone().sub(t),this.damage(e,n,r,t.clone().normalize()),this.game.audio.playAt(`punch`,e.h.pos,{volume:.8}))}update(e){let t=this.game,n=t.player.position;if(this.spawnT-=e,this.spawnT<0){this.spawnT=.3;let e=this.list.filter(e=>e.kind===`civ`).length,r=t.env.night,i=this.target*t.settings.data.density*(r>.6?.6:1);e<i&&(this.spawnCiv(n.x,n.z),e<i*.5&&this.spawnCiv(n.x,n.z));for(let e of[...this.list]){let t=e.h.pos.distanceTo(n);(t>150&&!e.mission||e.dead&&e.timer<=0&&t>30)&&this.remove(e)}}let r=t.vehicles.list;for(let n of this.list){let i=n.h;if(i.vehicle)continue;if(n.state!==`dead`)for(let e of r){let r=e.speed,a=i.pos.x-e.pos.x,o=i.pos.z-e.pos.z;if(a*a+o*o>(e.radius+1)**2)continue;let s=dp(i.pos,.35,e);s&&r>3.5&&n.state!==`down`?(this.knockDown(n,e.vel,r*6,e.isPlayer?`player`:null),e.isPlayer&&t.onPlayerHitPed(n,r)):s&&n.state===`walk`&&e.isPlayer&&r<1&&Math.random()<.02&&(n.state=`flee`,n.threat=e.pos.clone(),n.timer=3)}if(this.brain(n,e),!t.player.vehicle&&n.state!==`down`){let e=t.player.human.pos,n=i.pos.x-e.x,r=i.pos.z-e.z,a=Math.hypot(n,r);a<.65&&a>.001&&(i.pos.x+=n/a*(.65-a),i.pos.z+=r/a*(.65-a))}if(n.state!==`dead`){let e=t.world.resolveCircle(i.pos.x,i.pos.z,.3,i.pos.y,i.pos.y+1.7,{});i.pos.x=e.x,i.pos.z=e.z,e.hit&&(n.state===`flee`||n.state===`wander`)&&(n.fleeYaw=(n.fleeYaw||0)+(Math.random()<.5?1.4:-1.4))}let a=xf(i.pos.x,i.pos.z);n.state===`down`&&n.vel.y!==0?(n.vel.y-=18*e,i.pos.y+=n.vel.y*e,i.pos.y<=a&&(i.pos.y=a,n.vel.y=0)):i.pos.y=a,n.onRoad=Gd(i.pos.x,i.pos.z)}}brain(e,t){let n=e.h,r=this.game;switch(e.timer-=t,e.state){case`walk`:this.walk(e,t);break;case`idle`:n.mode=`idle`,n.speed=0,e.timer<0&&(e.state=`walk`,n.wave=0);break;case`flee`:{let i=e.threat||r.player.position,a=Math.atan2(n.pos.x-i.x,n.pos.z-i.z)+(e.fleeYaw||0);n.yaw=md(n.yaw,a,6,t);let o=5.6;n.pos.x+=Math.sin(n.yaw)*o*t,n.pos.z+=Math.cos(n.yaw)*o*t,n.mode=`run`,n.speed=o,e.timer<0&&(e.state=`wander`,e.timer=20,e.fleeYaw=0,n.wave=0);break}case`wander`:{let t=Y(Math.floor((n.pos.x-X(0))/100),0,9),r=Y(Math.floor((n.pos.z-X(0))/100),0,9),i=0,a=1/0;for(let e=0;e<4;e++){let o=this.corner(t,r,e),s=Math.hypot(o[0]-n.pos.x,o[1]-n.pos.z);s<a&&(a=s,i=e)}e.bx=t,e.bz=r,e.k=i,e.dir=Math.random()<.5?1:-1,e.state=`walk`;break}case`down`:if(n.downT=Math.min(1,n.downT+t*4),n.mode=`idle`,n.speed=0,e.vel.x*=Math.exp(-4*t),e.vel.z*=Math.exp(-4*t),n.pos.x+=e.vel.x*t,n.pos.z+=e.vel.z*t,e.dead){e.timer<0&&(n.visible=!1);break}e.timer<0&&(n.downT=Math.max(0,n.downT-t*3),n.downT<=0&&(e.state=e.after||`walk`,e.timer=8,e.state===`flee`&&(e.threat=e.threat||r.player.position.clone())));break;case`fight`:this.fight(e,t);break;case`combat`:this.combat(e,t);break;case`guard`:this.guard(e,t)}e.state!==`down`&&(n.downT=Math.max(0,n.downT-t*3)),n.punch>0&&(n.punch=n.punch+t*3>1?0:n.punch+t*3)}walk(e,t){let n=e.h,r=this.corner(e.bx,e.bz,e.k),i=r[0]-n.pos.x,a=r[1]-n.pos.z;if(Math.hypot(i,a)<.8){if(Math.random()<.35){let t=e.k,n=[],r=[[-1,0],[1,0],[1,0],[-1,0]][t],i=[[0,-1],[0,-1],[0,1],[0,1]][t];if(e.bx+r[0]>=0&&e.bx+r[0]<10&&n.push([r[0],0]),e.bz+i[1]>=0&&e.bz+i[1]<10&&n.push([0,i[1]]),n.length){let[r,i]=n[Math.floor(Math.random()*n.length)],a=r?[1,0,3,2]:[3,2,1,0];e.bx+=r,e.bz+=i,e.k=a[t],e.state=`walk`;return}}e.k=(e.k+(e.dir>0?1:3))%4,Math.random()<.12&&(e.state=`idle`,e.timer=2+Math.random()*5,Math.random()<.5&&(e.h.wave=1));return}let o=Math.atan2(i,a);n.yaw=md(n.yaw,o,8,t);let s=e.onRoad?e.speed*1.6:e.speed;n.pos.x+=Math.sin(n.yaw)*s*t,n.pos.z+=Math.cos(n.yaw)*s*t,n.mode=`walk`,n.speed=s}fight(e,t){let n=e.h,r=this.game,i=r.player;if(i.vehicle||i.state===`dead`){e.state=`walk`;return}let a=i.human.pos,o=n.pos.distanceTo(a);if(n.yaw=md(n.yaw,Math.atan2(a.x-n.pos.x,a.z-n.pos.z),8,t),o>1.3){let e=4.5;n.pos.x+=Math.sin(n.yaw)*e*t,n.pos.z+=Math.cos(n.yaw)*e*t,n.mode=`run`,n.speed=e}else n.mode=`idle`,n.speed=0,e.fireT-=t,e.fireT<0&&(e.fireT=.9+Math.random()*.5,n.punch=.01,setTimeout(()=>{n.pos.distanceTo(i.human.pos)<1.6&&e.state===`fight`&&(i.damage(6,`ped`),r.audio.playAt(`punch`,n.pos))},150));o>30&&(e.state=`walk`)}guard(e,t){let n=e.h,r=this.game.player.position;if(n.mode=`idle`,n.speed=0,n.aim=Math.max(0,n.aim-t*3),e.guard){let r=e.guard.x-n.pos.x,i=e.guard.z-n.pos.z;Math.hypot(r,i)>1&&(n.yaw=md(n.yaw,Math.atan2(r,i),6,t),n.pos.x+=Math.sin(n.yaw)*1.4*t,n.pos.z+=Math.cos(n.yaw)*1.4*t,n.mode=`walk`,n.speed=1.4)}(n.pos.distanceTo(r)<(e.alertRadius||22)||e.hitByPlayer)&&(e.state=`combat`)}combat(e,t){let n=e.h,r=this.game,i=r.player;if(e.kind===`cop`&&r.police.wanted===0){e.state=`walk`,n.hasGun=!1,n.aim=0,this.toWalk(e);return}if(i.state===`dead`){n.aim=Math.max(0,n.aim-t*3),n.mode=`idle`,n.speed=0;return}let a=i.position,o=a.x-n.pos.x,s=a.z-n.pos.z,c=Math.hypot(o,s),l=Math.atan2(o,s);n.yaw=md(n.yaw,l,8,t);let u=c<70&&r.world.lineOfSight(n.pos.x,n.pos.y+1.5,n.pos.z,a.x,a.y+1.2,a.z),d=e.kind===`cop`&&!i.vehicle&&r.police.wanted<=1?2.2:14;if(!u||c>d){let e=c>25?5.8:3.6;n.pos.x+=Math.sin(n.yaw)*e*t,n.pos.z+=Math.cos(n.yaw)*e*t,n.mode=`run`,n.speed=e,n.aim=Math.max(0,n.aim-t*4)}else n.mode=`idle`,n.speed=0,n.aim=Math.min(1,n.aim+t*4),n.aimPitch=Y(Math.atan2(a.y-n.pos.y,c)*.5,-.5,.5);let f=e.kind!==`cop`||r.police.wanted>=2||i.vehicle;e.fireT-=t,f&&u&&c<55&&n.aim>.8&&e.fireT<0&&(e.fireT=.45+Math.random()*.8,r.combat.npcShoot(e,a,c)),n.hasGun=!(e.kind===`cop`&&!f)}toWalk(e){let t=e.h;e.bx=Y(Math.floor((t.pos.x-X(0))/100),0,9),e.bz=Y(Math.floor((t.pos.z-X(0))/100),0,9),e.k=0,e.dir=1,e.state=`wander`}raycast(e,t,n,r,i,a,o){let s=null,c=o;for(let o of this.list){if(o.state===`dead`||o.h.vehicle||!o.h.visible)continue;let l=o.h.downT>.5,u=_p(e,t,n,r,i,a,o.h.pos,l?.4:1.75,l?.55:.38);u>=0&&u<c&&(c=u,s=o)}return s?{ped:s,t:c}:null}};function _p(e,t,n,r,i,a,o,s,c){let l=o.x-e,u=o.z-n,d=l*r+u*a,f=Math.hypot(r,a)||1e-6,p=d/(f*f);if(p<0)return-1;let m=e+r*p,h=n+a*p,g=t+i*p;return Math.hypot(m-o.x,h-o.z)>c||g<o.y-.1||g>o.y+s+.1?-1:p}gp.prototype.populate=function(e,t,n){for(let r=0;r<n;r++)this.spawnCiv(e,t,8,110)};var vp={day:[`E aí, tudo certo?`,`Dia lindo pra praia, né?`,`Viu o preço do açaí? Absurdo!`,`Cuidado com os Corvos por aqui.`,`Tô atrasado pro trabalho!`,`Bom dia, meu rei!`,`Já ouviu a Pulso 101.3? Só pedrada.`],night:[`Tá tarde pra andar sozinho…`,`Bora pra Boate Eclipse?`,`Essa cidade não dorme.`,`Boa noite, vizinho.`,`Viu as luzes da Roda Solar?`],wanted:[`Sai de perto de mim!`,`Não quero confusão!`,`A polícia tá te procurando, hein?`]};gp.prototype.talk=function(e){let t=e.human.pos,n=null,r=2.6;for(let e of this.list){if(e.kind!==`civ`||e.state!==`walk`&&e.state!==`idle`)continue;let i=e.h.pos.distanceTo(t);i<r&&(r=i,n=e)}if(!n)return!1;let i=this.game;n.state=`idle`,n.timer=4,n.h.yaw=Math.atan2(t.x-n.h.pos.x,t.z-n.h.pos.z),n.h.wave=1;let a=i.police.wanted>0?vp.wanted:i.env.isNight?vp.night:vp.day;return i.hud.notify(`<b>Pedestre:</b> “${a[Math.floor(Math.random()*a.length)]}”`,3),i.police.wanted>0&&(n.state=`flee`,n.threat=t.clone(),n.timer=6),!0},gp.prototype.aimedAt=function(e,t){for(let n of this.list){if(n.kind!==`civ`||n.state===`down`||n.state===`flee`||n.dead)continue;let r=n.h.pos.x-e.x,i=n.h.pos.z-e.z,a=Math.hypot(r,i);a>25||a<.5||(r*t.x+i*t.z)/a>.97&&(n.state=`flee`,n.threat=e.clone(),n.timer=8,n.h.wave=1)}};var yp={compact:{name:`Fusca Turbo`,L:3.9,W:1.75,wb:2.4,track:1.5,wheelR:.32,mass:1e3,power:8.5,maxSpeed:44,grip:8.5,steer:.62,price:0,body:[[-1.95,.35],[-1.95,.85],[-1.7,.95],[1.5,.92],[1.95,.78],[1.95,.35]],cabin:[[-1.6,.93],[-1.35,1.42],[.55,1.45],[1.1,.93]]},sedan:{name:`Corvo Sedan`,L:4.7,W:1.85,wb:2.8,track:1.58,wheelR:.34,mass:1400,power:9,maxSpeed:50,grip:8,steer:.56,body:[[-2.35,.36],[-2.35,.9],[-2.1,1],[1.3,.98],[2.3,.82],[2.35,.36]],cabin:[[-1.85,1],[-1.25,1.45],[.45,1.47],[1.2,.99]]},sports:{name:`Raio GT`,L:4.5,W:1.98,wb:2.65,track:1.68,wheelR:.35,mass:1250,power:14,maxSpeed:68,grip:10,steer:.55,body:[[-2.25,.3],[-2.25,.82],[-2,.88],[.6,.84],[2.15,.66],[2.25,.3]],cabin:[[-1.55,.86],[-.65,1.18],[.25,1.2],[1.05,.8]]},muscle:{name:`Bravo V8`,L:4.9,W:1.98,wb:2.9,track:1.65,wheelR:.36,mass:1550,power:12.5,maxSpeed:60,grip:7.2,steer:.55,body:[[-2.45,.36],[-2.45,.95],[-2.2,1],[.3,.98],[2.35,.9],[2.45,.36]],cabin:[[-1.95,.99],[-1.15,1.36],[.05,1.38],[.75,.98]]},van:{name:`Kombi Maré`,L:4.9,W:2,wb:2.9,track:1.7,wheelR:.36,mass:2e3,power:6.5,maxSpeed:38,grip:7,steer:.55,body:[[-2.45,.38],[-2.45,1.2],[2.2,1.2],[2.45,.95],[2.45,.38]],cabin:[[-2.4,1.2],[-2.4,2.05],[1.7,2.05],[2.4,1.2]]},pickup:{name:`Tatu 4x4`,L:5.2,W:2,wb:3.1,track:1.72,wheelR:.42,mass:1900,power:9,maxSpeed:46,grip:7.6,steer:.55,body:[[-2.6,.48],[-2.6,1.1],[1.6,1.1],[2.55,.98],[2.6,.48]],cabin:[[-.55,1.1],[-.4,1.8],[.85,1.82],[1.5,1.1]]},taxi:{name:`Táxi Solara`,L:4.7,W:1.85,wb:2.8,track:1.58,wheelR:.34,mass:1400,power:9,maxSpeed:50,grip:8,steer:.56,base:`sedan`},police:{name:`Viatura 9ªDP`,L:4.7,W:1.9,wb:2.8,track:1.6,wheelR:.35,mass:1500,power:13,maxSpeed:60,grip:9,steer:.56,base:`sedan`}},bp=[`compact`,`compact`,`sedan`,`sedan`,`sedan`,`taxi`,`van`,`pickup`,`muscle`,`sports`],xp=[`#c0392b`,`#2980b9`,`#ecf0f1`,`#2c3e50`,`#16a085`,`#f39c12`,`#8e44ad`,`#7f8c8d`,`#d35400`,`#1abc9c`,`#e84393`,`#111111`,`#f1c40f`,`#6c5ce7`,`#b2bec3`,`#00cec9`],Sp={},Cp={glass:new xo({color:726560,roughness:.05,metalness:.9,envMapIntensity:1.6}),trim:new xo({vertexColors:!0,roughness:.45,metalness:.6,side:2})};function wp(e,t,n=.07,r=null){let i=new _a;if(e.forEach(([e,t],n)=>n?i.lineTo(e,t):i.moveTo(e,t)),r){let t=e[0][1],{wb:n,r:a}=r;for(let e of[n/2,-n/2])i.lineTo(e+a,t),i.lineTo(e+a,r.cy),i.absarc(e,r.cy,a,0,Math.PI,!1),i.lineTo(e-a,t)}i.closePath();let a=Math.max(.05,t-n*2),o=new to(i,{depth:a,bevelEnabled:!0,bevelThickness:n,bevelSize:n,bevelSegments:3,curveSegments:4});return o.translate(0,0,-a/2),o.rotateY(-Math.PI/2),o}function Tp(e,t){let n=new G(t),r=e.attributes.position.count,i=new Float32Array(r*3);for(let e=0;e<r;e++)i.set([n.r,n.g,n.b],e*3);return e.setAttribute(`color`,new lr(i,3)),e.attributes.uv&&e.deleteAttribute(`uv`),e}function Ep(e){let t=e.map(e=>e.index?e.toNonIndexed():e);for(let e of t)e.attributes.uv&&e.deleteAttribute(`uv`),e.attributes.color||Tp(e,`#ffffff`);let n=0;for(let e of t)n+=e.attributes.position.count;let r=new Float32Array(n*3),i=new Float32Array(n*3),a=new Float32Array(n*3),o=0;for(let e of t)r.set(e.attributes.position.array,o*3),i.set(e.attributes.normal.array,o*3),a.set(e.attributes.color.array,o*3),o+=e.attributes.position.count;let s=new Cr;return s.setAttribute(`position`,new lr(r,3)),s.setAttribute(`normal`,new lr(i,3)),s.setAttribute(`color`,new lr(a,3)),s}function Dp(e){let t=yp[e],n=yp[t.base||e],r=t.W,i=t.L,a=wp(n.body,r,.06,{wb:t.wb,r:t.wheelR+.07,cy:t.wheelR}),o=wp(n.cabin,r*.86,.06),s=Math.max(...n.cabin.map(e=>e[1])),c=n.cabin.filter(e=>e[1]>s-.05).map(e=>e[0]),l=Math.max(.3,Math.max(...c)-Math.min(...c)),u=Ep([a,new q(r*.84,.06,l+.1).translate(0,s+.02,(Math.max(...c)+Math.min(...c))/2)]),d=[],f=i/2,p=-i/2,m=n.body[0][1];d.push(Tp(new q(r*.98,.18,.16).translate(0,m+.08,f-.02),`#2b2b2b`)),d.push(Tp(new q(r*.98,.18,.16).translate(0,m+.08,p+.02),`#2b2b2b`)),d.push(Tp(new q(r*.5,.16,.05).translate(0,m+.3,f+.03),`#151515`)),d.push(Tp(new q(r+.02,.1,Math.max(.4,t.wb-t.wheelR*2-.3)).translate(0,m+.03,0),`#222`));for(let e of[t.wb/2,-t.wb/2]){let n=new Ri(t.wheelR+.06,t.wheelR+.06,r-.1,14,1,!0,0,Math.PI).rotateZ(Math.PI/2);d.push(Tp(n.translate(0,t.wheelR,e),`#0a0a0a`))}let h=n.cabin[n.cabin.length-1][0];for(let e of[-1,1])d.push(Tp(new q(.18,.1,.12).translate(e*(r/2+.06),n.cabin[0][1]+.12,h-.1),`#222`)),d.push(Tp(new q(.02,.03,.14).translate(e*(r/2+.01),n.cabin[0][1]-.12,.1),`#bbb`));d.push(Tp(new q(.5,.12,.02).translate(0,m+.32,p-.05),`#f5f5dc`)),e===`pickup`&&d.push(Tp(new q(r*.9,.05,2).translate(0,1.08,-1.5),`#1a1a1a`)),e===`taxi`&&d.push(Tp(new q(.55,.2,.25).translate(0,s+.15,0),`#ffd000`)),e===`police`&&(d.push(Tp(new q(r*.86,.04,l+.06).translate(0,s+.055,(Math.max(...c)+Math.min(...c))/2),`#f5f5f5`)),d.push(Tp(new q(1.2,.1,.3).translate(0,s+.12,0),`#222`)),d.push(Tp(new q(r+.01,.22,1.6).translate(0,.72,.1),`#f5f5f5`)));let g=Ep(d),_=n.body[0][1]+(n.body[1][1]-n.body[0][1])*.7,v=Ep([Tp(new q(.34,.13,.06).translate(r/2-.3,_,f+.02),`#fff6d8`),Tp(new q(.34,.13,.06).translate(-r/2+.3,_,f+.02),`#fff6d8`)]),y=Ep([Tp(new q(.4,.12,.06).translate(r/2-.3,_,p-.02),`#ff1a1a`),Tp(new q(.4,.12,.06).translate(-r/2+.3,_,p-.02),`#ff1a1a`)]),b=null;e===`police`&&(b=Ep([Tp(new q(.5,.1,.26).translate(-.3,s+.2,0),`#ff2020`),Tp(new q(.5,.1,.26).translate(.3,s+.2,0),`#2050ff`)]));let x={paint:u,cabin:o,trim:g,head:v,tail:y,siren:b,roofY:s};for(let e in x)x[e]&&x[e].computeBoundingSphere&&x[e].computeBoundingSphere();return x}function Op(e){return Sp[e]||(Sp[e]=Dp(e)),Sp[e]}function kp(e,t){let n=Op(e),r=yp[e],i=new xn,a=new xo({color:t,roughness:.28,metalness:.55,envMapIntensity:1.2});e===`police`&&a.color.set(`#14213d`),e===`taxi`&&a.color.set(`#f6c90e`);let o=new xn,s=new qr(n.paint,a),c=new qr(n.cabin,Cp.glass),l=new qr(n.trim,Cp.trim),u=new Fr({vertexColors:!0,toneMapped:!1}),d=new Fr({vertexColors:!0,toneMapped:!1}),f=new qr(n.head,u),p=new qr(n.tail,d);for(let e of[s,c,l])e.castShadow=!0,e.receiveShadow=!0;o.add(s,c,l,f,p);let m=null,h=null;return n.siren&&(h=new Fr({vertexColors:!0,toneMapped:!1}),m=new qr(n.siren,h),o.add(m)),i.add(o),{group:i,body:o,paintMat:a,headMat:u,tailMat:d,siren:m,sirenMat:h,spec:r,roofY:n.roofY}}var Ap=class{constructor(e,t=400){let n=Ep([Tp(new Ri(1,1,1,18,1).rotateZ(Math.PI/2),`#1c1c1c`),Tp(new Ri(.62,.62,1.04,12).rotateZ(Math.PI/2),`#c9ccd1`),Tp(new q(1.08,.18,1.1),`#8a8d91`),Tp(new q(1.08,1.1,.18),`#8a8d91`)]);this.mesh=new ai(n,new xo({vertexColors:!0,roughness:.6,metalness:.4}),t),this.mesh.instanceMatrix.setUsage(et),this.mesh.castShadow=!0,this.mesh.frustumCulled=!1,this.mesh.count=0,this.n=0,e.add(this.mesh)}begin(){this.n=0}push(e){this.n<this.mesh.instanceMatrix.count&&this.mesh.setMatrixAt(this.n++,e)}end(){this.mesh.count=this.n,this.mesh.instanceMatrix.needsUpdate=!0}},jp=20,Mp=1,Np=new W,Pp=new wt,Fp=new nn,Ip=new H,Lp=new H(1,1,1),Rp={},zp=class{constructor(e,t,n,r=null){this.id=Mp++,this.type=t,this.spec=yp[t],this.color=n,this.scene=e;let i=kp(t,n);Object.assign(this,{group:i.group,body:i.body,paintMat:i.paintMat,headMat:i.headMat,tailMat:i.tailMat,sirenMesh:i.siren,sirenMat:i.sirenMat,roofY:i.roofY}),e.add(this.group),this.pos=new H,this.vel=new H,this.yaw=0,this.yawRate=0,this.pitch=0,this.roll=0,this.bodyY=0,this.steerAngle=0,this.wheelSpin=0,this.onGround=!0,this.prevG=0,this.airTime=0,this.input={throttle:0,steer:0,handbrake:!1},this.health=1e3,this.maxHealth=1e3,this.state=`parked`,this.driver=null,this.isPlayer=!1,this.isPolice=t===`police`,this.sirenOn=!1,this.lightsOn=!1,this.braking=!1,this.slip=0,this.rpm=0,this.gear=1,this.fireT=0,this.inWater=0,this.locked=!1,this.mass=this.spec.mass,this.upg=Object.assign({engine:0,handling:0,armor:0,nitro:0},r||{}),this.nitro=1,this.lastHitBy=null,this.radius=Math.hypot(this.spec.L,this.spec.W)/2}get L(){return this.spec.L}get W(){return this.spec.W}get speed(){return Math.hypot(this.vel.x,this.vel.z)}get forwardSpeed(){return this.vel.x*Math.sin(this.yaw)+this.vel.z*Math.cos(this.yaw)}forward(e=new H){return e.set(Math.sin(this.yaw),0,Math.cos(this.yaw))}place(e,t,n){this.pos.set(e,xf(e,t),t),this.prevG=this.pos.y,this.yaw=n,this.vel.set(0,0,0),this.yawRate=0,this.syncMesh()}setKinematic(e,t,n,r,i){let a=xf(e,t),o=(e-this.pos.x)/Math.max(i,.001),s=(t-this.pos.z)/Math.max(i,.001);this.vel.set(o,0,s);let c=pd(n-this.yaw);this.yawRate=c/Math.max(i,.001),this.pos.set(e,a,t),this.yaw=n,this.steerAngle=dd(this.steerAngle,Y(this.yawRate*.4,-.5,.5),8,i),this.wheelSpin+=r*i/this.spec.wheelR,this.roll=dd(this.roll,-this.yawRate*r*.004,5,i)}stats(){let e=this.upg;return{power:this.spec.power*(1+e.engine*.14),maxSpeed:this.spec.maxSpeed*(1+e.engine*.07),grip:this.spec.grip*(1+e.handling*.12),steer:this.spec.steer,armor:1+e.armor*.35}}updatePhysics(e,t,n){let r=this.stats(),i=this.input,a=Math.sin(this.yaw),o=Math.cos(this.yaw),s=a,c=o,l=-o,u=a,d=this.vel.x*s+this.vel.z*c,f=this.vel.x*l+this.vel.z*u,p=this.state===`wreck`||this.health<=0||this.inWater>.5?0:i.throttle,m=i.handbrake;if(this.braking=!1,this.onGround){let t=0;if(p>0?d<-.5?(t=16*p,this.braking=!0):t=r.power*p*Math.max(.06,1-(Math.max(0,d)/r.maxSpeed)**2):p<0&&(d>.5?(t=18*p,this.braking=!0):t=d>-12?r.power*.55*p:0),i.nitro&&this.upg.nitro>0&&this.nitro>0&&p>0){if(t+=14,this.nitro=Math.max(0,this.nitro-e*.35),n&&Math.random()<.6){let e=this.localToWorld(0,.45,-this.L/2-.2);n.emit(`fire`,e.x,e.y,e.z,1,.1,[-a*6,.2,-o*6])}}else this.nitro=Math.min(1,this.nitro+e*.05);d+=t*e,m&&(d-=Math.sign(d)*Math.min(Math.abs(d),9*e),this.braking=!0),d-=d*(.06+.001*Math.abs(d))*e*(p===0?3:1),Math.abs(d)<.05&&p===0&&(d=0);let s=1/(1+Math.abs(d)*.018),c=r.steer*s;this.steerAngle=dd(this.steerAngle,i.steer*c,10,e);let l=this.spec.wb,u=d*Math.tan(this.steerAngle)/l,h=m?1.1:r.grip*(1-.3*Y((Math.abs(f)-4)/8,0,1)),g=r.grip*(m?3:2)/Math.max(4,Math.abs(d));u=Y(u,-g,g),m&&(u*=1.45),this.yawRate=dd(this.yawRate,u,m?4:9,e),f*=Math.exp(-h*e),Math.abs(f)>2&&(d-=Math.sign(d)*Math.abs(f)*.15*e)}else this.yawRate*=Math.exp(-.4*e),this.steerAngle=dd(this.steerAngle,i.steer*.3,5,e);this.inWater>0&&(d*=Math.exp(-2.5*e),f*=Math.exp(-2.5*e),this.yawRate*=Math.exp(-2*e)),this.vel.x=s*d+l*f,this.vel.z=c*d+u*f,this.yaw=pd(this.yaw+this.yawRate*e),this.slip=this.onGround?Y((Math.abs(f)-1.5)/6,0,1):0,this.onGround&&this.braking&&Math.abs(d)>8&&p!==0&&(this.slip=Math.max(this.slip,.5)),this.pos.x+=this.vel.x*e,this.pos.z+=this.vel.z*e;let h=xf(this.pos.x,this.pos.z),g=xf(this.pos.x+s*this.L*.4,this.pos.z+c*this.L*.4),_=xf(this.pos.x-s*this.L*.4,this.pos.z-c*this.L*.4);if(this.onGround){if(h<this.pos.y-.25&&this.vel.y>2)this.onGround=!1,this.airTime=0;else{let t=(h-this.prevG)/Math.max(e,.001);this.vel.y=h>this.prevG+.2?0:Y(t,-10,14),this.pos.y=h,this.pitch=dd(this.pitch,-Math.atan2(g-_,this.L*.8)+(p>0&&d<r.maxSpeed*.6?-.025:this.braking?.04:0),8,e)}}if(!this.onGround&&(this.airTime+=e,this.vel.y-=jp*e,this.pos.y+=this.vel.y*e,this.pitch=dd(this.pitch,.15,.8,e),this.pos.y<=h)){let e=-this.vel.y;this.pos.y=h,this.onGround=!0,this.landed={impact:e,air:this.airTime},e>9&&this.damage((e-9)*12,null),this.vel.y=0}this.prevG=this.onGround?this.pos.y:h,h<-1.15&&this.pos.y<-.55+.3&&(this.inWater===0&&n&&n.burst(`splash`,this.pos,30,6),this.inWater+=e,this.pos.y=Math.max(h,Fd-.4-Math.min(this.inWater,3)*.6),this.vel.y=0,this.onGround=!0,this.inWater>3&&this.state!==`wreck`&&(this.state=`wreck`,this.health=0,this.fireT=0,this.paintMat.color.multiplyScalar(.4)));let v=this.yawRate*d;this.roll=dd(this.roll,Y(-v*.012,-.12,.12),6,e),this.wheelSpin+=d*e/this.spec.wheelR,this.collideStatic(t,n);let y=Math.abs(d),b=[0,9,17,26,36,48,99],x=1;for(;x<6&&y>b[x];)x++;let S=b[x-1],C=b[x],w=Y(.2+.8*(y-S)/(C-S),.15,1)*(p!==0||y>1?1:.25);x!==this.gear&&(this.gear=x),this.rpm=dd(this.rpm,Math.max(w,Math.abs(p)*.3),6,e)}collideStatic(e,t){let n=this.W*.5,r=Math.sin(this.yaw),i=Math.cos(this.yaw),a=[-(this.L/2-n),0,this.L/2-n],o=0,s=0,c=0,l=0;for(let t of a){let a=this.pos.x+r*t,u=this.pos.z+i*t;if(e.resolveCircle(a,u,n,this.pos.y,this.pos.y+1.4,Rp),Rp.hit){let e=Rp.x-a,n=Rp.z-u;o+=e,s+=n,c++,l+=(r*n-i*e)*t}}if(!c)return!1;this.pos.x+=o/c*1.02,this.pos.z+=s/c*1.02;let u=Math.hypot(o,s)||1,d=o/u,f=s/u,p=this.vel.x*d+this.vel.z*f;if(p<0){this.vel.x-=1.25*p*d,this.vel.z-=1.25*p*f,this.vel.x*=.92,this.vel.z*=.92;let e=-p;this.yawRate+=l*.08*Math.min(e,20)/10,e>3.5&&(this.damage(e*e*.8,null),this.lastImpact={speed:e,x:this.pos.x-d*n,y:this.pos.y+.6,z:this.pos.z-f*n},t&&e>6&&t.burst(`spark`,this.lastImpact,Math.min(30,e*2)|0,5))}return!0}damage(e,t){if(this.state===`wreck`)return;let n=this.stats();this.health-=e/n.armor,t&&(this.lastHitBy=t);let r=Y(this.health/this.maxHealth,0,1);this.paintMat.color.set(this.isPolice?`#14213d`:this.type===`taxi`?`#f6c90e`:this.color).multiplyScalar(.35+.65*r),this.health<=0&&this.fireT===0&&(this.fireT=.001)}localToWorld(e,t,n,r=new H){let i=Math.sin(this.yaw),a=Math.cos(this.yaw);return r.set(this.pos.x+a*e+i*n,this.pos.y+t,this.pos.z-i*e+a*n)}updateEffects(e,t,n){let r=!1;if(t){let n=this.health/this.maxHealth;if(n<.4&&this.state!==`wreck`&&Math.random()<e*(n<.2?18:8)){let e=this.localToWorld(0,1,this.L/2-.8);t.emit(n<.2?`dark`:`smoke`,e.x,e.y,e.z,1,.4,[this.vel.x*.3,1.5,this.vel.z*.3])}if(this.fireT>0&&this.state!==`wreck`){if(this.fireT+=e,Math.random()<e*30){let e=this.localToWorld((Math.random()-.5)*this.W,1,this.L/2-.9);t.emit(`fire`,e.x,e.y,e.z,1,.5,[0,2.5,0])}this.fireT>3.5&&(this.explode(t),r=!0)}if(this.state===`wreck`&&Math.random()<e*6){let e=this.localToWorld(0,1.1,0);t.emit(`dark`,e.x,e.y,e.z,1,.5,[0,2,0])}if(this.slip>.25&&this.onGround&&Math.random()<e*40*this.slip){let e=this.localToWorld((Math.random()<.5?-1:1)*this.W*.45,.2,-this.spec.wb/2);t.emit(`tire`,e.x,e.y,e.z,1,.4,[0,.6,0])}}let i=this.lightsOn||n>.5?2.6:.6;if(this.headMat.color.setScalar(this.state===`wreck`?.05:i),this.tailMat.color.setScalar(this.state===`wreck`?.05:this.braking?3.5:n>.5?1.4:.6),this.sirenMat){if(this.sirenOn){let e=performance.now()*.012,t=+(Math.sin(e)>0);this.sirenMesh.material.color.setRGB(t?4:.3,.3,t?.3:4)}else this.sirenMat.color.setScalar(.5)}return r}explode(e){if(this.state=`wreck`,this.health=0,this.fireT=0,this.paintMat.color.set(`#1a1a1a`),this.paintMat.roughness=.95,this.paintMat.metalness=.1,this.vel.y=7,this.onGround=!1,this.yawRate+=(Math.random()-.5)*3,this.justExploded=!0,e){let t=this.localToWorld(0,1,0);e.burst(`fire`,t,60,9),e.burst(`dark`,t,30,4),e.burst(`spark`,t,50,14)}}syncMesh(e=0,t=null){if(this.bodyY=e?dd(this.bodyY,this.pos.y,18,e):this.pos.y,Math.abs(this.bodyY-this.pos.y)>1&&(this.bodyY=this.pos.y),this.group.position.set(this.pos.x,this.bodyY,this.pos.z),this.group.rotation.set(0,this.yaw,0),this.body.rotation.set(this.pitch,0,this.roll),t){let e=this.spec,n=e.wheelR;for(let r=0;r<4;r++){let i=r<2,a=r%2?1:-1,o=(i?1:-1)*e.wb/2,s=a*(this.W/2-.15),c=n,l=this.localToWorld(s,0,o,Ip);l.y=this.bodyY+c+(this.state===`wreck`?-.12:0),Fp.set(this.wheelSpin,this.yaw+(i?this.steerAngle:0),0,`YXZ`),Pp.setFromEuler(Fp),Lp.set(.27,n,n),Np.compose(l,Pp,Lp),t.push(Np)}}}dispose(){this.scene.remove(this.group),this.paintMat.dispose(),this.headMat.dispose(),this.tailMat.dispose(),this.sirenMat&&this.sirenMat.dispose()}},Bp=[[1,0],[0,1],[-1,0],[0,-1]],Vp=12.8,Hp=class{constructor(){this.time=0,this.offsets=[];let e=hd(5);for(let t=0;t<=10;t++){this.offsets[t]=[];for(let n=0;n<=10;n++)this.offsets[t][n]=e()*32}this.parkSpots=[];for(let t=0;t<=10;t++)for(let n=0;n<10;n++)for(let r=X(n)+20;r<X(n+1)-20;r+=7)e()<.22&&this.parkSpots.push({x:X(t)+Nd,z:r,yaw:0}),e()<.22&&this.parkSpots.push({x:X(t)-Nd,z:r,yaw:Math.PI}),e()<.22&&this.parkSpots.push({x:r,z:X(t)-Nd,yaw:Math.PI/2}),e()<.22&&this.parkSpots.push({x:r,z:X(t)+Nd,yaw:-Math.PI/2})}valid(e,t){return e>=0&&t>=0&&e<=10&&t<=10}node(e,t){return new V(X(e),X(t))}light(e,t,n){let r=(this.time+this.offsets[e][t])%32;return n===1?r<13?`G`:r<16?`Y`:`R`:r<16?`R`:r<29?`G`:r<32?`Y`:`R`}update(e){this.time+=e}laneStart(e,t,n){let[r,i]=Bp[n],a=-i,o=r;return new V(X(e)+r*Vp+a*3,X(t)+i*Vp+o*3)}laneEnd(e,t,n){let[r,i]=Bp[n],a=-i,o=r,s=e+r,c=t+i;return new V(X(s)-r*Vp+a*3,X(c)-i*Vp+o*3)}nextDir(e,t,n,r=Math.random){let i=[];for(let r=0;r<4;r++){if(r===(n+2)%4)continue;let[a,o]=Bp[r];this.valid(e+a,t+o)&&(i.push(r),r===n&&i.push(r,r))}return i.length?i[Math.floor(r()*i.length)]:(n+2)%4}buildPath(e,t,n,r){let i=[],a=this.laneStart(e,t,n),o=this.laneEnd(e,t,n);i.push({x:a.x,z:a.y,kind:`lane`}),i.push({x:o.x,z:o.y,kind:`stop`});let[s,c]=Bp[n],l=e+s,u=t+c,d=this.laneStart(l,u,r),f,p;if(r===n)f=(o.x+d.x)/2,p=(o.y+d.y)/2;else{let[e,t]=Bp[r],n=-c,i=s,a=-t,o=e;f=X(l)+(n+a)*3,p=X(u)+(i+o)*3}let m=r===n?2:7;for(let e=1;e<=m;e++){let t=e/m,n=(1-t)*(1-t),r=2*(1-t)*t,a=t*t;i.push({x:n*o.x+r*f+a*d.x,z:n*o.y+r*p+a*d.y,kind:`turn`})}return{pts:i,i:e,j:t,d:n,nd:r,bi:l,bj:u,axis:n%2==0?0:1}}nearestLane(e,t){let n=null,r=1/0;for(let i=0;i<=10;i++)for(let a=0;a<=10;a++)for(let o=0;o<4;o++){let[s,c]=Bp[o];if(!this.valid(i+s,a+c))continue;let l=this.laneStart(i,a,o),u=this.laneEnd(i,a,o),d=u.x-l.x,f=u.y-l.y,p=d*d+f*f,m=Math.max(0,Math.min(1,((e-l.x)*d+(t-l.y)*f)/p)),h=l.x+d*m,g=l.y+f*m,_=(h-e)**2+(g-t)**2;_<r&&(r=_,n={i,j:a,d:o,t:m,x:h,z:g,dist:Math.sqrt(_)})}return n}nearestNode(e,t){return[Math.max(0,Math.min(10,Math.round((e-X(0))/100))),Math.max(0,Math.min(10,Math.round((t-X(0))/100)))]}routeNodes(e,t){let[n,r]=e,[i,a]=t,o=[[n,r]],s=n,c=r,l=0;for(;(s!==i||c!==a)&&l++<40;){let e=Math.sign(i-s),t=Math.sign(a-c);e&&(Math.abs(i-s)>=Math.abs(a-c)||!t)?s+=e:c+=t,o.push([s,c])}return o}},Up=new H,Wp=class{constructor(e){this.game=e,this.scene=e.scene,this.roads=new Hp,this.list=[],this.wheels=new Ap(this.scene,520),this.trafficTarget=26,this.parkedTarget=22,this.spawnTimer=0,this.lightTimer=0,this.buildTrafficLights()}buildTrafficLights(){let e=this.game.city.trafficLightPoles,t=new q(.26,.26,.26),n=new Fr({toneMapped:!1});this.tl=new ai(t,n,e.length*2);let r=new W;e.forEach((e,t)=>{r.makeTranslation(e.x,3.9,e.z),this.tl.setMatrixAt(t*2,r),r.makeTranslation(e.x,3.6,e.z),this.tl.setMatrixAt(t*2+1,r),this.tl.setColorAt(t*2,new G(1,0,0)),this.tl.setColorAt(t*2+1,new G(0,1,0))}),this.scene.add(this.tl)}updateLights(){let e=this.game.city.trafficLightPoles,t=new G;e.forEach((e,n)=>{if(e.i<0||e.j<0||e.i>10||e.j>10)return;let r=this.roads.light(e.i,e.j,+(e.axis===`NS`));this.tl.setColorAt(n*2,t.setRGB(r===`R`||r===`Y`?4:.08,r===`Y`?2.6:.03,.02)),this.tl.setColorAt(n*2+1,t.setRGB(.02,r===`G`?4:.08,r===`G`?1.6:.04))}),this.tl.instanceColor.needsUpdate=!0}create(e,t,n,r,i,a=`parked`){let o=new zp(this.scene,e,t||gd(xp));return o.place(n,r,i),o.state=a,this.game.renderer&&!this.shadowCars&&o.group.traverse(e=>{e.isMesh&&(e.castShadow=this.game.settings.data.shadows>1)}),this.list.push(o),o}remove(e){let t=this.list.indexOf(e);t>=0&&this.list.splice(t,1),e.driver&&e.driver!==this.game.player.human&&(this.game.humans.remove(e.driver),e.driver=null);for(let t of e.passengers||[])this.game.humans.remove(t);e.dispose()}populate(e,t){for(let n=0;n<this.trafficTarget*this.game.settings.data.density;n++)this.spawnTraffic(e,t,25);for(let n=0;n<this.parkedTarget*this.game.settings.data.density;n++)this.spawnParked(e,t,10)}spawnTraffic(e,t,n=70){let r=this.roads;for(let i=0;i<6;i++){let i=Math.floor(Math.random()*11),a=Math.floor(Math.random()*11),o=Math.floor(Math.random()*4),[s,c]=Bp[o];if(!r.valid(i+s,a+c))continue;let l=r.nextDir(i+s,a+c,o),u=r.buildPath(i,a,o,l),d=Math.random()*.8,f=u.pts[0],p=u.pts[1],m=f.x+(p.x-f.x)*d,h=f.z+(p.z-f.z)*d,g=Math.hypot(m-e,h-t);if(g<n||g>230||n>30&&this.isVisible(m,h)&&g<140||this.list.some(e=>Math.abs(e.pos.x-m)<9&&Math.abs(e.pos.z-h)<9))continue;let _=gd(bp),v=this.create(_,null,m,h,Math.atan2(s,c),`ai`);return v.path=u,v.pi=1,v.cruise=10+Math.random()*5,v.aiSpeed=v.cruise*.7,this.addDriver(v),v}return null}addDriver(e,t={}){let n=new ip(t);return n.mode=`drive`,this.game.humans.add(n)&&(e.driver=n,n.vehicle=e),n}spawnParked(e,t,n=40){let r=this.game.city.parking.concat(this.roads.parkSpots);for(let i=0;i<8;i++){let i=r[Math.floor(Math.random()*r.length)],a=Math.hypot(i.x-e,i.z-t);if(a<n||a>170||n>20&&this.isVisible(i.x,i.z)&&a<110||this.list.some(e=>Math.abs(e.pos.x-i.x)<5&&Math.abs(e.pos.z-i.z)<5))continue;let o=this.create(gd(bp.filter(e=>e!==`taxi`)),null,i.x,i.z,i.yaw??i.rot??0,`parked`);return o.parkedSpawn=!0,o}return null}isVisible(e,t){let n=this.game.camera;Up.set(e-n.position.x,0,t-n.position.z).normalize();let r=new H;return n.getWorldDirection(r),r.y=0,r.normalize(),Up.dot(r)>.45}update(e){let t=this.game,n=t.player.position;if(this.roads.update(e),this.lightTimer-=e,this.lightTimer<0&&(this.lightTimer=.25,this.updateLights()),this.spawnTimer-=e,this.spawnTimer<0){this.spawnTimer=.4;let e=this.list.filter(e=>e.state===`ai`&&!e.mission).length,r=this.list.filter(e=>e.parkedSpawn).length,i=t.settings.data.density;e<this.trafficTarget*i&&this.spawnTraffic(n.x,n.z),r<this.parkedTarget*i&&this.spawnParked(n.x,n.z);for(let e of[...this.list]){if(e.isPlayer||e.mission||e===t.player.lastVehicle||e.persistent)continue;let r=Math.hypot(e.pos.x-n.x,e.pos.z-n.z);(r>280||e.state===`wreck`&&r>120)&&this.remove(e)}}let r=t.fx,i=t.world,a=t.env.night;for(let n of this.list)n.state===`ai`?this.updateTraffic(n,e):n.state===`physics`||n.state===`wreck`?(n.ai?n.ai(n,e):n.isPlayer||(n.input.throttle=0,n.input.steer=0,n.input.handbrake=n.speed<4),n.state===`wreck`&&(n.input.throttle=0,n.input.handbrake=!0),n.updatePhysics(e,i,r)):n.state===`parked`&&n.vel.set(0,0,0),n.updateEffects(e,r,a)&&t.onVehicleExploded(n);this.collideVehicles(e),this.wheels.begin();for(let n of this.list)n.syncMesh(e,this.wheels),n.driver&&this.seat(n,n.driver,0),n.passengers&&n.passengers.forEach((e,t)=>this.seat(n,e,t+1)),n.isPolice&&t.audio.setSiren(n.id,n.sirenOn&&n.state!==`wreck`?n.pos:null);this.wheels.end()}seat(e,t,n){let r=n===0?.38:-.38,i=n<2?-.15:-1;e.localToWorld(r,0,i,t.pos),t.pos.y=e.bodyY+(e.spec.wheelR-.1),t.yaw=e.yaw,t.mode=`drive`,t.speed=0,t.steer=e.steerAngle*2,t.visible=!0}updateTraffic(e,t){let n=this.roads,r=this.game,i=e.path;if(!i){e.state=`parked`;return}let a=e.cruise,o=i.pts[e.pi];if(i.pts[e.pi-1],o.kind===`turn`&&i.nd!==i.d&&(a=Math.min(a,7)),o.kind===`stop`){let t=Math.hypot(o.x-e.pos.x,o.z-e.pos.z),r=n.light(i.bi,i.bj,i.axis);r!==`G`&&!(r===`Y`&&t<9)?(a=Math.min(a,Math.max(0,Math.sqrt(Math.max(0,t-1.5)*2*5))),t<1.8&&(a=0)):i.nd!==i.d&&(a=Math.min(a,4+t*.35))}let s=Math.sin(e.yaw),c=Math.cos(e.yaw),l=null,u=99,d=(t,n,r,i)=>{let a=t-e.pos.x,o=n-e.pos.z,d=a*s+o*c;d<0||d>26||Math.abs(a*c-o*s)>r||d<u&&(u=d,l=i)};for(let t of this.list)t!==e&&d(t.pos.x,t.pos.z,2.2,t);let f=r.player;!f.vehicle&&f.human.downT<.5&&d(f.position.x,f.position.z,1.8,`player`);for(let e of r.peds.list)e.onRoad&&d(e.h.pos.x,e.h.pos.z,1.6,`ped`);if(l){let n=Math.max(0,(u-e.L*.5-4.5)*1.1);a=Math.min(a,n),(l===`player`||l.isPlayer)&&u<14&&e.speedNow<1&&(e.honkT=(e.honkT||0)+t,e.honkT>1.8&&(e.honkT=-2-Math.random()*4,r.audio.playAt(`horn`,e.pos,{volume:.6})))}e.speedNow=e.speedNow??e.aiSpeed;let p=a>e.speedNow?3:9;e.speedNow+=Y(a-e.speedNow,-p*t,p*t),e.braking=a<e.speedNow-.5||e.speedNow<.3;let m=e.speedNow*t,h=e.pos.x,g=e.pos.z,_=0;for(;m>0&&_++<10;){let t=i.pts[e.pi],r=t.x-h,a=t.z-g,o=Math.hypot(r,a);if(o<=m){if(h=t.x,g=t.z,m-=o,e.pi++,e.pi>=i.pts.length){let t=i.bi,r=i.bj,a=i.nd,[o,s]=Bp[a];e.path=n.buildPath(t,r,a,n.valid(t+o,r+s)?n.nextDir(t+o,r+s,a):(a+2)%4),e.pi=1;break}}else h+=r/o*m,g+=a/o*m,m=0}let v=e.path.pts[Math.min(e.pi,e.path.pts.length-1)],y=Math.atan2(v.x-h,v.z-g),b=Math.abs(pd(y-e.yaw))>1e-4&&e.speedNow>.05?e.yaw+pd(y-e.yaw)*Math.min(1,t*8):e.yaw;e.setKinematic(h,g,b,e.speedNow,t)}disturb(e){if(e.state!==`ai`)return;e.state=`physics`,e.disturbed=!0;let t=e.driver;e.ai=(e,n)=>{if(e.input.throttle=0,e.input.handbrake=!0,e.input.steer=0,e.calmT=(e.calmT||0)+n,e.calmT>3+Math.random()&&e.driver===t&&t&&e.health>300){let t=this.roads.nearestLane(e.pos.x,e.pos.z);if(t&&t.dist<12){let n=this.roads.buildPath(t.i,t.j,t.d,this.roads.nextDir(t.i+Bp[t.d][0],t.j+Bp[t.d][1],t.d));e.ai=Kp(this,n,16)}else e.calmT=-2}}}collideVehicles(e){let t=this.list;for(let n=0;n<t.length;n++){let r=t[n];for(let i=n+1;i<t.length;i++){let n=t[i],a=n.pos.x-r.pos.x,o=n.pos.z-r.pos.z,s=r.radius+n.radius;a*a+o*o>s*s||Math.abs(r.pos.y-n.pos.y)>1.5||this.resolvePair(r,n,e)}}}resolvePair(e,t){let n=e=>{let t=e.W*.5,n=Math.sin(e.yaw),r=Math.cos(e.yaw);return[-(e.L/2-t),0,e.L/2-t].map(i=>[e.pos.x+n*i,e.pos.z+r*i,t])},r=n(e),i=n(t),a=0,o=0,s=0,c=0,l=0,u=0;for(let[e,t,n]of r)for(let[r,d,f]of i){let i=r-e,p=d-t,m=Math.hypot(i,p),h=n+f;m<h&&m>1e-4&&(a+=i/m,o+=p/m,s=Math.max(s,h-m),c++,l+=(e+r)/2,u+=(t+d)/2)}if(!c)return;let d=Math.hypot(a,o)||1;a/=d,o/=d;let f=e.state===`parked`||e.state===`ai`?e.mass*1.4:e.mass,p=t.state===`parked`||t.state===`ai`?t.mass*1.4:t.mass,m=t.vel.x-e.vel.x,h=t.vel.z-e.vel.z,g=m*a+h*o,_=Math.max(0,-g);if(_>1.5)for(let n of[e,t])n.state===`ai`?this.disturb(n):n.state===`parked`&&(n.state=`physics`,n.input.handbrake=!0);let v=e.state===`parked`||e.state===`ai`?.2:p/(f+p),y=t.state===`parked`||t.state===`ai`?.2:f/(f+p),b=v+y||1;if(e.pos.x-=a*s*v/b,e.pos.z-=o*s*v/b,t.pos.x+=a*s*y/b,t.pos.z+=o*s*y/b,g<0){let n=-1.3*g/(1/f+1/p);if(e.vel.x-=n*a/f,e.vel.z-=n*o/f,t.vel.x+=n*a/p,t.vel.z+=n*o/p,e.yawRate+=(Math.random()-.5)*_*.05,t.yawRate+=(Math.random()-.5)*_*.05,_>3){let n=_*_*.9;e.damage(n*p/(f+p)*2,t.isPlayer?`player`:null),t.damage(n*f/(f+p)*2,e.isPlayer?`player`:null);let r={x:l/c,y:(e.pos.y+t.pos.y)/2+.6,z:u/c};_>5&&this.game.fx.burst(`spark`,r,Math.min(40,_*2.5)|0,6),this.game.audio.playAt(_>8?`impact_car`:`impact_light`,r,{volume:Y(_/20,.2,1)}),this.game.onVehicleCollision(e,t,_)}}}nearestEnterable(e,t=4.5){let n=null,r=t;for(let t of this.list){if(t.state===`wreck`||t.isPlayer)continue;let i=t.pos.distanceTo(e)-t.W*.5;i<r&&(r=i,n=t)}return n}clearAll(){for(let e of[...this.list])!e.isPlayer&&!e.persistent&&this.remove(e)}};function Gp(e,t,n,r,i,a=!1){let o=t-e.pos.x,s=n-e.pos.z,c=pd(Math.atan2(o,s)-e.yaw),l=e.forwardSpeed;if(e.stuckT=e.stuckT||0,e.reverseT=e.reverseT||0,e.reverseT>0){e.reverseT-=i,e.input.throttle=-1,e.input.steer=-Math.sign(c)||1,e.input.handbrake=!1;return}Math.abs(c)>.25&&(r=Math.min(r,Math.max(7,30-Math.abs(c)*20)));let u=Y(c*2.2,-1,1);l<-1&&(u=-u);let d;d=Y((r-l)*.4,-1,1),Math.abs(c)>1.2&&l>8&&(d=Math.min(d,-.5)),Math.abs(c)>2.4&&!a&&(d=-.6),e.input.throttle=d,e.input.steer=u,e.input.handbrake=a&&Math.abs(c)>.9&&l>14,d>.3&&e.speed<1.2?e.stuckT+=i:e.stuckT=Math.max(0,e.stuckT-i),e.stuckT>1.4&&(e.stuckT=0,e.reverseT=1.1+Math.random()*.6)}function Kp(e,t,n){let r=t,i=1;return(t,a)=>{let o=r.pts[i];if(Math.hypot(o.x-t.pos.x,o.z-t.pos.z)<5){if(i++,i>=r.pts.length){let t=e.roads,[n,a]=Bp[r.nd];r=t.buildPath(r.bi,r.bj,r.nd,t.valid(r.bi+n,r.bj+a)?t.nextDir(r.bi+n,r.bj+a,r.nd):(r.nd+2)%4),i=1}o=r.pts[i]}let s=o.kind===`turn`?8:n;Gp(t,o.x,o.z,s,a)}}function qp(e,t,n={}){let r=[],i=0,a=0,o=n.speed||30;return(s,c)=>{let l=t();if(!l){s.input.throttle=0,s.input.handbrake=!0;return}let u=Math.hypot(l.x-s.pos.x,l.z-s.pos.z);if(a-=c,u<60&&e.game.world.lineOfSight(s.pos.x,s.pos.y+1,s.pos.z,l.x,(l.y||0)+1,l.z)||u<30){let e=n.ram===!1?0:.4;Gp(s,l.x+(l.vx||0)*e,l.z+(l.vz||0)*e,n.ram===!1&&u<14?0:Y(u*.9,6,o),c,!0);return}if(a<0||i>=r.length){a=2;let t=e.roads;for(r=t.routeNodes(t.nearestNode(s.pos.x,s.pos.z),t.nearestNode(l.x,l.z)).map(([e,t])=>({x:X(e),z:X(t)})),r.push({x:l.x,z:l.z}),i=0;i<r.length-1&&Math.hypot(r[i].x-s.pos.x,r[i].z-s.pos.z)<14;)i++}let d=r[i];Math.hypot(d.x-s.pos.x,d.z-s.pos.z)<10&&i++;let f=r[Math.min(i,r.length-1)];Gp(s,f.x,f.z,o,c,!0)}}var Jp=4e3,Yp={smoke:{life:2.6,size:[1.2,4.5],color:[.35,.35,.37],alpha:.45,grav:-1.2,drag:.6,additive:!1},dark:{life:3,size:[1.5,6],color:[.08,.08,.09],alpha:.6,grav:-1.8,drag:.5,additive:!1},fire:{life:.7,size:[1.2,.3],color:[1,.55,.15],alpha:.9,grav:-4,drag:1.2,additive:!0},spark:{life:.45,size:[.18,.05],color:[1,.85,.4],alpha:1,grav:12,drag:.2,additive:!0},dust:{life:1,size:[.6,2.2],color:[.6,.55,.48],alpha:.35,grav:-.3,drag:1.5,additive:!1},tire:{life:1.6,size:[.8,3],color:[.85,.85,.88],alpha:.3,grav:-.6,drag:1,additive:!1},splash:{life:.9,size:[.4,1.4],color:[.8,.9,1],alpha:.6,grav:9,drag:.4,additive:!1},flash:{life:.06,size:[.9,.5],color:[1,.8,.4],alpha:1,grav:0,drag:0,additive:!0},confetti:{life:2.5,size:[.25,.25],color:[1,1,1],alpha:1,grav:3,drag:.8,additive:!0},sparkle:{life:.9,size:[.5,.05],color:[1,.85,.3],alpha:1,grav:-1,drag:1,additive:!0}},Xp=class{constructor(e,t,n){this.pos=new Float32Array(Jp*3),this.col=new Float32Array(Jp*4),this.size=new Float32Array(Jp),this.p=[];let r=new Cr;r.setAttribute(`position`,new lr(this.pos,3).setUsage(et)),r.setAttribute(`aCol`,new lr(this.col,4).setUsage(et)),r.setAttribute(`aSize`,new lr(this.size,1).setUsage(et)),this.geo=r;let i=new yo({uniforms:{uTex:{value:t},uScale:{value:600},fogColor:{value:new G},fogNear:{value:1},fogFar:{value:1e3}},vertexShader:`attribute vec4 aCol; attribute float aSize; uniform float uScale; varying vec4 vCol; varying float vFogDepth;
        void main(){ vCol = aCol; vec4 mv = modelViewMatrix * vec4(position,1.0); vFogDepth = -mv.z; gl_PointSize = aSize * uScale / max(0.5, -mv.z); gl_Position = projectionMatrix * mv; }`,fragmentShader:`uniform sampler2D uTex; varying vec4 vCol; uniform vec3 fogColor; uniform float fogNear; uniform float fogFar; varying float vFogDepth;
        void main(){ vec4 t = texture2D(uTex, gl_PointCoord); float f = smoothstep(fogNear, fogFar, vFogDepth);
          gl_FragColor = vec4(mix(vCol.rgb, fogColor, f * ${n?`0.0`:`1.0`}), t.a * vCol.a * (1.0 - f * ${n?`1.0`:`0.0`})); }`,transparent:!0,depthWrite:!1,blending:n?2:1});this.mat=i,this.points=new Ai(r,i),this.points.frustumCulled=!1,this.points.renderOrder=n?6:5,e.add(this.points)}},Zp=class{constructor(e,t){this.normal=new Xp(e,t.smoke,!1),this.add=new Xp(e,t.glow,!0),this.scene=e}emit(e,t,n,r,i=1,a=.5,o=null,s=null){let c=Yp[e],l=c.additive?this.add:this.normal;for(let e=0;e<i;e++){l.p.length>=Jp&&l.p.shift();let e=o?[o[0]+(Math.random()-.5)*a*2,o[1]+(Math.random()-.5)*a*2,o[2]+(Math.random()-.5)*a*2]:[(Math.random()-.5)*a*2,Math.random()*a*2,(Math.random()-.5)*a*2],i=s?typeof s==`function`?s():s:c.color;l.p.push({x:t+(Math.random()-.5)*a*.3,y:n,z:r+(Math.random()-.5)*a*.3,vx:e[0],vy:e[1],vz:e[2],t:0,life:c.life*(.7+Math.random()*.6),T:c,c:i})}}burst(e,t,n,r,i){for(let a=0;a<n;a++){let n=Math.random()*Math.PI*2,a=Math.random()*Math.PI-Math.PI/4,o=r*(.4+Math.random()*.6);this.emit(e,t.x,t.y,t.z,1,.1,[Math.cos(n)*Math.cos(a)*o,Math.sin(a)*o+r*.3,Math.sin(n)*Math.cos(a)*o],i)}}update(e,t){for(let n of[this.normal,this.add]){let r=n.p,i=0;for(let t=0;t<r.length;t++){let a=r[t];if(a.t+=e,a.t>=a.life)continue;let o=a.T,s=Math.exp(-o.drag*e);a.vx*=s,a.vz*=s,a.vy=a.vy*s-o.grav*e,a.x+=a.vx*e,a.y+=a.vy*e,a.z+=a.vz*e,a.y<.05&&o.grav>0&&(a.y=.05,a.vy*=-.3);let c=a.t/a.life;n.pos[i*3]=a.x,n.pos[i*3+1]=a.y,n.pos[i*3+2]=a.z;let l=o.additive?1-c:Math.min(1,c*6)*(1-c);n.col[i*4]=a.c[0],n.col[i*4+1]=a.c[1],n.col[i*4+2]=a.c[2],n.col[i*4+3]=o.alpha*l,n.size[i]=o.size[0]+(o.size[1]-o.size[0])*c,r[i++]=a}r.length=i,n.geo.setDrawRange(0,i),n.geo.attributes.position.needsUpdate=!0,n.geo.attributes.aCol.needsUpdate=!0,n.geo.attributes.aSize.needsUpdate=!0,t&&(n.mat.uniforms.fogColor.value.copy(t.color),n.mat.uniforms.fogNear.value=t.near,n.mat.uniforms.fogFar.value=t.far)}}setScale(e){this.normal.mat.uniforms.uScale.value=e*.9,this.add.mat.uniforms.uScale.value=e*.9}},Qp=new H,$p=new H,em=new H,tm=class{constructor(e){this.game=e,this.tracers=[];let t=new Cr;t.setAttribute(`position`,new lr(new Float32Array(384),3)),t.setAttribute(`color`,new lr(new Float32Array(384),3)),this.tracerGeo=t,this.tracerMesh=new wi(t,new fi({vertexColors:!0,transparent:!0,blending:2,depthWrite:!1,toneMapped:!1})),this.tracerMesh.frustumCulled=!1,e.scene.add(this.tracerMesh),this.flash=new ss(0xffb050,0,12,2),e.scene.add(this.flash),this.flashT=0}addTracer(e,t,n=[3,2.2,1]){this.tracers.push({a:e.clone(),b:t.clone(),t:.07,col:n}),this.tracers.length>64&&this.tracers.shift()}trace(e,t,n,r=null,i=null){let a=this.game,o={t:n,type:null},s=a.world.raycast(e.x,e.y,e.z,t.x,t.y,t.z,n);if(s<o.t&&(o={t:s,type:`world`}),t.y<0){let n=+e.y/-t.y;n<o.t&&(o={t:n,type:`ground`})}let c=a.peds.raycast(e.x,e.y,e.z,t.x,t.y,t.z,o.t);c&&c.ped.h!==r&&(o={t:c.t,type:`ped`,ped:c.ped}),r!==a.player.human&&!a.player.vehicle&&a.peds.constructor.rayCapsule;for(let n of a.vehicles.list){if(n===i)continue;let r=n.pos.x-e.x,a=n.pos.z-e.z,s=r*t.x+a*t.z;if(s<-5||s>o.t+5)continue;let c=Math.sin(n.yaw),l=Math.cos(n.yaw),u=e.x-n.pos.x,d=e.z-n.pos.z,f=u*l-d*c,p=u*c+d*l,m=t.x*l-t.z*c,h=t.x*c+t.z*l,g=Nf(f,e.y-n.pos.y,p,m,t.y,h,{minX:-n.W/2,maxX:n.W/2,minY:.25,maxY:n.roofY+.05,minZ:-n.L/2,maxZ:n.L/2});g>=0&&g<o.t&&(o={t:g,type:`vehicle`,vehicle:n})}return o.point=e.clone().addScaledVector(t,o.t),o}playerShoot(e,t){let n=this.game,r=n.camera;r.getWorldDirection($p),Qp.copy(r.position);let i=this.trace(Qp,$p,200,e.human,null).point,a=e.human,o=new H(a.pos.x-Math.cos(a.yaw)*.25+Math.sin(a.yaw)*.6,a.pos.y+1.4,a.pos.z+Math.sin(a.yaw)*.25+Math.cos(a.yaw)*.6),s=t.pellets||1;for(let n=0;n<s;n++){let n=em.copy(i).sub(o).normalize(),r=t.spread*(e.aiming?.6:1.4);n.x+=(Math.random()-.5)*r*2,n.y+=(Math.random()-.5)*r*2,n.z+=(Math.random()-.5)*r*2,n.normalize();let a=this.trace(o,n,t.range,e.human,e.vehicle);this.applyHit(a,t.dmg,`player`,n),this.addTracer(o,a.point)}n.fx.emit(`flash`,o.x,o.y,o.z,1,.01,[0,0,0]),this.flash.position.copy(o),this.flash.intensity=30,this.flashT=.05,n.audio.playAt(t.sound,o,{volume:.9}),n.peds.panic(a.pos,45,1),n.police.reportCrime(`shots`,a.pos),e.cam.shake=Math.max(e.cam.shake,t.pellets?.35:.12)}applyHit(e,t,n,r){let i=this.game,a=e.point;e.type===`ped`?(i.peds.damage(e.ped,t,n,r),e.ped.h.yaw+=(Math.random()-.5)*.4,i.fx.emit(`dust`,a.x,a.y,a.z,3,.3),n===`player`&&i.hud.hitmarker(e.ped.health<=0)):e.type===`vehicle`?(e.vehicle.damage(t*1.6,n),i.fx.burst(`spark`,a,6,4),n===`player`&&e.vehicle.isPolice&&i.police.reportCrime(`assaultCop`,a),n===`player`&&e.vehicle.state===`ai`&&i.vehicles.disturb(e.vehicle)):(e.type===`world`||e.type===`ground`)&&(i.fx.burst(`spark`,a,3,3),i.fx.emit(`dust`,a.x,a.y,a.z,2,.3))}melee(e,t){let n=this.game;n.audio.playAt(`whoosh`,t.pos,{volume:.4}),setTimeout(()=>{let e=Math.sin(t.yaw),r=Math.cos(t.yaw),i=null,a=1.9;for(let o of n.peds.list){if(o.state===`dead`)continue;let n=o.h.pos.x-t.pos.x,s=o.h.pos.z-t.pos.z,c=Math.hypot(n,s);c<a&&(n*e+s*r)/(c||1)>.4&&(a=c,i=o)}if(i){n.audio.playAt(`punch`,i.h.pos,{volume:.9});let t=new H(e,0,r);n.peds.damage(i,op.fists.dmg,`player`,t),i.state!==`down`&&Math.random()<.35&&n.peds.knockDown(i,t.multiplyScalar(3),0,`player`),i.h.pos.x+=e*.4,i.h.pos.z+=r*.4,n.hud.hitmarker(i.health<=0)}},140)}npcShoot(e,t,n){let r=this.game,i=e.h,a=new H(i.pos.x+Math.sin(i.yaw)*.6,i.pos.y+1.4,i.pos.z+Math.cos(i.yaw)*.6),o=(t.y||0)+1.1,s=new H(t.x-a.x,o-a.y,t.z-a.z).normalize(),c=r.player,l=c.vehicle?c.vehicle.speed:Math.hypot(c.vel.x,c.vel.z),u=e.accuracy*(1-Math.min(.7,n/80))*(1-Math.min(.6,l/30)),d=Math.random()<u;d||(s.x+=(Math.random()-.5)*.12,s.y+=(Math.random()-.5)*.06,s.z+=(Math.random()-.5)*.12,s.normalize());let f;if(d)f=new H(t.x,o,t.z),c.vehicle?(c.vehicle.damage(18,`npc`),r.fx.burst(`spark`,f,4,3)):c.damage(e.kind===`cop`?7:8,e.kind);else{let t=this.trace(a,s,80,i,null);f=t.point,(t.type===`ped`&&t.ped!==e||t.type!==`ped`)&&this.applyHit(t,20,e.kind,s)}this.addTracer(a,f,[2.2,1.6,1]),r.fx.emit(`flash`,a.x,a.y,a.z,1,.01,[0,0,0]),r.audio.playAt(e.weapon===`smg`?`gunshot_smg`:`gunshot_pistol`,a,{volume:.7}),i.punch=0}explosion(e,t=9,n=120,r=null){let i=this.game;i.audio.playAt(`explosion`,e,{volume:1}),i.peds.panic(e,70,2);for(let a of i.peds.list){let o=a.h.pos.distanceTo(e);if(o<t){let s=a.h.pos.clone().sub(e).setY(0).normalize();i.peds.knockDown(a,s.multiplyScalar(14*(1-o/t)),n*(1-o/t),r)}}for(let a of i.vehicles.list){let o=a.pos.distanceTo(e);if(o<t&&o>.5){let s=1-o/t;a.damage(n*4*s,r);let c=a.pos.clone().sub(e).setY(0).normalize();a.state===`ai`&&i.vehicles.disturb(a),a.state===`parked`&&(a.state=`physics`),a.vel.addScaledVector(c,10*s),a.vel.y+=6*s,a.onGround=!1}}let a=i.player,o=a.position.distanceTo(e);o<t*1.3&&a.damage(n*.6*(1-o/(t*1.3)),`explosion`),a.cam.shake=Math.max(a.cam.shake,Math.max(0,1-o/60)),this.flash.position.copy(e),this.flash.position.y+=2,this.flash.intensity=400,this.flash.distance=40,this.flashT=.25}update(e){let t=this.tracerGeo.attributes.position.array,n=this.tracerGeo.attributes.color.array,r=0;this.tracers=this.tracers.filter(t=>(t.t-=e)>0);for(let e of this.tracers){let i=e.t/.07;t.set([e.a.x,e.a.y,e.a.z,e.b.x,e.b.y,e.b.z],r*6),n.set([e.col[0]*i*.3,e.col[1]*i*.3,e.col[2]*i*.3,e.col[0]*i,e.col[1]*i,e.col[2]*i],r*6),r++}this.tracerGeo.setDrawRange(0,r*2),this.tracerGeo.attributes.position.needsUpdate=!0,this.tracerGeo.attributes.color.needsUpdate=!0,this.flashT>0&&(this.flashT-=e,this.flashT<=0&&(this.flash.intensity=0,this.flash.distance=12))}},nm={shots:{stars:1,needWitness:!0,label:`Disparos em via pública`},carjack:{stars:1,needWitness:!0,label:`Roubo de veículo`},stealCar:{stars:1,needWitness:!1,label:`Alarme de veículo`},assault:{stars:1,needWitness:!0,label:`Agressão`},hitPed:{stars:1,needWitness:!0,label:`Atropelamento`},kill:{stars:2,needWitness:!0,label:`Pessoa derrubada`},assaultCop:{stars:2,needWitness:!1,label:`Ataque a policial`},hitCop:{stars:1,needWitness:!1,label:`Colisão com viatura`},killCop:{stars:3,needWitness:!1,label:`Policial abatido`},stealCop:{stars:2,needWitness:!1,label:`Roubo de viatura`},explosion:{stars:2,needWitness:!0,label:`Explosão`},mission:{stars:0,needWitness:!1,label:``}},rm=class{constructor(e){this.game=e,this.wanted=0,this.heat=0,this.lastSeen=new H,this.unseenT=0,this.seen=!1,this.cars=[],this.cops=[],this.spawnT=0,this.bustT=0,this.flashT=0,this.searchRadius=0,this.maxWanted=5}reportCrime(e,t,n=!1){let r=this.game,i=nm[e];if(!i||r.cheats?.noPolice||r.missions?.suppressPolice)return;let a=n||!i.needWitness;if(!a){let e=r.peds.witnesses(t,32),n=this.copsSee(t,60);if(a=e>0||n,!a||!n&&Math.random()>.75)return}if(e===`shots`&&this.wanted>=1){this.heat+=.04,this.bump();return}let o=Math.max(this.wanted,Math.min(this.maxWanted,this.wanted>=i.stars?this.wanted+(i.stars>=2?.5:.25):i.stars));this.heat=Math.max(this.heat,o),this.bump(),this.lastSeen.copy(t),this.unseenT=0,i.label&&this.wanted>0&&r.hud.crime(i.label)}bump(){let e=Math.min(this.maxWanted,Math.floor(this.heat+1e-6));e>this.wanted&&(this.wanted=e,this.game.audio.playUI(`wanted_up`),this.game.hud.wantedFlash(),this.game.stats.maxWanted=Math.max(this.game.stats.maxWanted||0,e),this.game.news.push(`Polícia de Porto Solara em alerta: suspeito com nível ${e} de procurado.`))}setWanted(e){this.wanted=e,this.heat=e,this.unseenT=0,this.lastSeen.copy(this.game.player.position)}clear(e=null){this.wanted>0&&e&&this.game.hud.notify(e,3),this.wanted>0&&this.game.audio.playUI(`wanted_down`),this.wanted=0,this.heat=0;for(let e of this.cars)e.sirenOn=!1,e.ai=null,e.input.throttle=0,e.input.handbrake=!0,e.persistent=!1,e.mission=!1;this.cars=[];for(let e of this.cops)e.state===`combat`&&this.game.peds.toWalk(e);this.game.audio.stopAllSirens()}copsSee(e,t){let n=this.game;for(let r of this.cops)if(!(r.state===`dead`||r.dead)&&r.h.pos.distanceTo(e)<t&&n.world.lineOfSight(r.h.pos.x,r.h.pos.y+1.6,r.h.pos.z,e.x,e.y+1.2,e.z))return!0;for(let r of this.cars)if(r.state!==`wreck`&&r.driver&&r.pos.distanceTo(e)<t&&n.world.lineOfSight(r.pos.x,r.pos.y+1.4,r.pos.z,e.x,e.y+1.2,e.z))return!0;return!1}spawnCar(){let e=this.game,t=e.player.position,n=e.vehicles.roads;for(let r=0;r<10;r++){let r=Math.floor(Math.random()*11),i=Math.floor(Math.random()*11),a=Math.floor(Math.random()*4),[o,s]=Bp[a];if(!n.valid(r+o,i+s))continue;let c=n.laneStart(r,i,a),l=Math.hypot(c.x-t.x,c.y-t.z);if(l<70||l>160||e.vehicles.list.some(e=>Math.abs(e.pos.x-c.x)<7&&Math.abs(e.pos.z-c.y)<7))continue;let u=e.vehicles.create(`police`,`#14213d`,c.x,c.y,Math.atan2(o,s),`physics`);return e.vehicles.addDriver(u,{shirt:`#1d3557`,pants:`#14213d`,hat:!0,hatColor:`#14213d`,sleeves:!0}),u.sirenOn=!0,u.persistent=!0,u.copCar=!0,u.ai=qp(e.vehicles,()=>{if(this.wanted===0)return null;let t=e.player;return this.seen?{x:t.position.x,z:t.position.z,y:t.position.y,vx:t.vehicle?t.vehicle.vel.x:0,vz:t.vehicle?t.vehicle.vel.z:0}:{x:this.lastSeen.x,z:this.lastSeen.z,y:0}},{speed:26+this.wanted*3,ram:this.wanted>=2}),u.upg.engine=Math.min(4,this.wanted-1),this.cars.push(u),u}return null}update(e){let t=this.game,n=t.player;if(this.cars=this.cars.filter(e=>t.vehicles.list.includes(e)),this.cops=t.peds.list.filter(e=>e.kind===`cop`),this.flashT+=e,this.wanted===0){for(let e of t.vehicles.list)e.copCar&&!e.isPlayer&&(e.persistent=!1);return}let r=n.position;this.seen=this.copsSee(r,75+this.wanted*10),this.seen?(this.lastSeen.copy(r),this.unseenT=0):this.unseenT+=e,this.searchRadius=70+this.wanted*25;let i=r.distanceTo(this.lastSeen)>this.searchRadius*.6,a=6+this.wanted*3.5;if(!this.seen&&(this.unseenT>a&&i||this.unseenT>a*2.2))this.clear(`Você despistou a polícia.`),t.stats.evasions=(t.stats.evasions||0)+1,t.onWantedCleared?.();else{if(this.spawnT-=e,this.spawnT<0){this.spawnT=3.5-this.wanted*.4,this.cars.filter(e=>e.state!==`wreck`&&e.driver).length<[0,1,2,3,4,6][this.wanted]&&this.spawnCar();let e=[0,2,3,4,5,6][this.wanted];if(this.cops.filter(e=>!e.dead).length<e&&!n.vehicle&&Math.random()<.5){let e=Math.random()*Math.PI*2,n=55+Math.random()*30,i=r.x+Math.cos(e)*n,a=r.z+Math.sin(e)*n;(!t.world.lineOfSight(i,1.5,a,r.x,r.y+1.5,r.z)||n>70)&&t.peds.spawnHostile(`cop`,i,a,{accuracy:.22+this.wanted*.05})}}for(let i of this.cars){if(!i.driver||i.state===`wreck`)continue;let a=i.pos.distanceTo(r);if(!n.vehicle&&a<18&&i.speed<4){let e=i.driver;i.driver=null,t.humans.remove(e),i.ai=null,i.input.throttle=0,i.input.handbrake=!0;for(let e=0;e<2;e++){let n=i.localToWorld((e?-1:1)*(i.W/2+.8),0,0);t.peds.spawnHostile(`cop`,n.x,n.z,{accuracy:.25+this.wanted*.05})}}this.wanted>=3&&a<28&&this.seen&&(i.shootT=(i.shootT||0)-e,i.shootT<0&&(i.shootT=1.2,t.combat.npcShoot({h:{pos:i.pos.clone().setY(i.pos.y+.2),yaw:i.yaw,punch:0},kind:`cop`,accuracy:.25,weapon:`smg`},r,a)))}if(!n.vehicle&&n.state===`foot`){let i=this.cops.some(e=>!e.dead&&e.state===`combat`&&e.h.pos.distanceTo(r)<2.5),a=Math.hypot(n.vel.x,n.vel.z)<1.5&&!n.aiming;i&&a&&this.wanted<=3?(this.bustT+=e,this.bustT>1.6&&(this.bustT=0,t.onBusted())):this.bustT=Math.max(0,this.bustT-e)}else n.vehicle&&n.vehicle.speed<.8&&this.wanted<=2&&this.cops.some(e=>!e.dead&&e.h.pos.distanceTo(r)<3.2)&&(this.bustT+=e,this.bustT>2.5&&(this.bustT=0,t.onBusted()))}}},im=new Ri(1,1,1,24,1,!0).translate(0,.5,0),am=new oo(.85,1,40).rotateX(-Math.PI/2),om=new Li(1,40).rotateX(-Math.PI/2);function sm(e){return new yo({uniforms:{uCol:{value:new G(e)},uT:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`uniform vec3 uCol; uniform float uT; varying vec2 vUv; void main(){ float a = pow(1.0 - vUv.y, 2.2) * (0.55 + 0.15 * sin(uT * 4.0 + vUv.y * 12.0)); gl_FragColor = vec4(uCol * 1.6, a); }`,transparent:!0,depthWrite:!1,side:2,blending:2,toneMapped:!1})}var cm=class{constructor(e){this.scene=e,this.list=new Set,this.t=0}add(e,t,{color:n=`#ffd23f`,radius:r=2.2,height:i=7,blip:a=null,label:o=``,kind:s=`beacon`,y:c=null,icon:l=null}={}){let u=new xn,d=c??xf(e,t);u.position.set(e,d+.05,t);let f=sm(n),p=new qr(im,f);p.scale.set(r,i,r),p.renderOrder=4,u.add(p);let m=new Fr({color:new G(n).multiplyScalar(2),transparent:!0,opacity:.9,depthWrite:!1,toneMapped:!1,side:2}),h=new qr(am,m);h.scale.setScalar(r),h.position.y=.06,u.add(h);let g=new qr(om,new Fr({color:n,transparent:!0,opacity:.18,depthWrite:!1,toneMapped:!1}));g.scale.setScalar(r),g.position.y=.05,u.add(g);let _=null;l&&(_=um(l,n),_.position.y=2.2,u.add(_)),this.scene.add(u);let v={x:e,z:t,y:d,group:u,mat:f,ring:h,radius:r,color:n,blip:a,label:o,kind:s,iconMesh:_,visible:!0,remove:()=>{this.scene.remove(u),this.list.delete(v),f.dispose(),m.dispose()},setVisible:e=>{u.visible=e,v.visible=e}};return this.list.add(v),v}update(e){this.t+=e;for(let t of this.list){t.mat.uniforms.uT.value=this.t;let n=1+Math.sin(this.t*3)*.06;t.ring.scale.setScalar(t.radius*n),t.iconMesh&&(t.iconMesh.rotation.y+=e*1.6,t.iconMesh.position.y=2.2+Math.sin(this.t*2.4)*.25)}}},lm={};function um(e,t){let n=e+t;if(!lm[n]){let r=document.createElement(`canvas`);r.width=r.height=128;let i=r.getContext(`2d`);i.fillStyle=`rgba(0,0,0,0.55)`,i.beginPath(),i.arc(64,64,58,0,7),i.fill(),i.lineWidth=8,i.strokeStyle=t,i.stroke(),i.fillStyle=`#fff`,i.font=`900 64px "Trebuchet MS", Arial`,i.textAlign=`center`,i.textBaseline=`middle`,i.fillText(e,64,68);let a=new Ni(r);a.colorSpace=Je,lm[n]=a}let r=new Fr({map:lm[n],transparent:!0,side:2,depthWrite:!1,toneMapped:!1}),i=new qr(new ao(1.4,1.4),r);return i.renderOrder=5,i}var dm=class extends Error{},fm=class{constructor(e,t){this.g=e,this.def=t,this.waits=[],this.fails=[],this.handles=[],this.spawned=[],this.aborted=!1,this.timerEnd=null}check(){for(let e of[...this.waits])e.until&&e.until()?(this.waits.splice(this.waits.indexOf(e),1),e.res()):e.t!==void 0&&(e.t-=this.dt,e.t<=0&&(this.waits.splice(this.waits.indexOf(e),1),e.res()));for(let e of this.fails)if(e.pred()){this.fail(e.reason);return}this.timerEnd!==null&&(this.timeLeft-=this.dt,this.g.hud.timer(this.timeLeft,this.timerLabel),this.timeLeft<=0&&this.fail(`O tempo acabou.`))}_guard(){if(this.aborted)throw new dm}until(e){return this._guard(),new Promise((t,n)=>this.waits.push({until:e,res:t,rej:n}))}wait(e){return this._guard(),new Promise((t,n)=>this.waits.push({t:e,res:t,rej:n}))}failIf(e,t){let n={pred:e,reason:t};return this.fails.push(n),()=>this.fails.splice(this.fails.indexOf(n),1)}timer(e,t=`Tempo`){this.timeLeft=e,this.timerEnd=1,this.timerLabel=t}stopTimer(){this.timerEnd=null,this.g.hud.timer(null)}objective(e){this.g.hud.objective(e)}async dialog(e){this._guard(),await this.g.hud.dialog(e,this),this._guard()}marker(e,t,n={}){let r=this.g.markers.add(e,t,{blip:`objective`,color:`#ffd23f`,...n});return this.handles.push(r),r}near(e,t=null,n=null){let r=this.g.player;if(n===!0&&!r.vehicle||n===!1&&r.vehicle)return!1;let i=r.position;return Math.hypot(i.x-e.x,i.z-e.z)<(t||e.radius+.8)}car(e,t,n,r,i={}){let a=this.g.vehicles.create(e,i.color,t,n,r,i.state||`parked`);return a.mission=!0,a.persistent=!0,i.health&&(a.health=a.maxHealth=i.health),i.upg&&Object.assign(a.upg,i.upg),this.spawned.push({v:a}),a}enemy(e,t,n={}){let r=this.g.peds.spawnHostile(`gang`,e,t,{state:`guard`,guard:{x:e,z:t},mission:!0,...n});return r&&(r.h.look.shirt=n.shirt||`#6a040f`,this.g.humans.applyColors(r.h),this.spawned.push({p:r})),r}fail(e){if(!this.aborted){this.aborted=!0,this.failReason=e;for(let e of this.waits)e.rej(new dm);this.waits=[]}}cleanup(e=!1){for(let e of this.handles)e.remove();this.handles=[],this.stopTimer();for(let t of this.spawned)t.v&&(t.v.mission=!1,t.v.persistent=!1,!e&&!t.v.isPlayer&&t.v.ai&&(t.v.ai=null)),t.p&&(t.p.mission=!1);this.g.hud.objective(null),this.g.missions.suppressPolice=!1}},pm=[{id:`m1`,title:`Volta pra Casa`,giver:null,reward:500,desc:`Kai Duarte volta a Porto Solara depois de cinco anos longe.`,async run(e){let t=e.g,n=t.garageCar||e.car(`muscle`,Yd.garage.x+4,Yd.garage.z+2,Math.PI/2,{color:`#d62828`});n.owned=!0,await e.dialog([{who:`Kai`,text:`Cinco anos... Porto Solara continua com o mesmo cheiro de maresia e gasolina.`},{who:`Kai`,text:`A Dona Ilha deixou o velho Bravo V8 na garagem. Hora de dar uma volta.`}]),e.objective(`Entre no <b>Bravo V8</b> na garagem.`);let r=e.marker(n.pos.x,n.pos.z,{color:`#4ade80`,radius:1.5,height:3});e.failIf(()=>n.state===`wreck`,`O Bravo V8 foi destruído.`),await e.until(()=>t.player.vehicle===n),r.remove(),t.hud.hint(`W/S acelera e freia · A/D vira · ESPAÇO freio de mão · R troca a rádio`,7),e.objective(`Dirija até o <b>Bar Maré Alta</b>, na orla.`);let i=e.marker(Yd.bar.x,Yd.bar.z,{color:`#f472b6`,radius:3});await e.until(()=>e.near(i,5)),i.remove(),e.objective(`Pare o carro e desça (F).`),await e.until(()=>!t.player.vehicle),await e.dialog([{who:`Dona Ilha`,text:`Olha só quem o vento trouxe de volta! Kai Duarte, em carne e osso.`},{who:`Kai`,text:`Saudade da senhora, Dona Ilha. E da sua moqueca.`},{who:`Dona Ilha`,text:`A moqueca vai ter que esperar. Os Corvos tomaram o porto e agora querem a orla inteira.`},{who:`Dona Ilha`,text:`O Vítor Corvo cobra "proteção" de todo comerciante. Quem não paga... some.`},{who:`Kai`,text:`Então vamos fazer barulho. Do jeito antigo.`},{who:`Dona Ilha`,text:`Descanse no esconderijo. Quando estiver pronto, volte aqui. Tenho trabalho pra você.`}])}},{id:`m2`,title:`Entrega Quente`,giver:`bar`,reward:1500,desc:`Uma encomenda que não pode cair nas mãos dos Corvos.`,async run(e){let t=e.g;await e.dialog([{who:`Dona Ilha`,text:`Um amigo da Solara Express guardou uma maleta pra mim. Documentos que podem quebrar os Corvos.`},{who:`Dona Ilha`,text:`Busque e leve até o Píer da Roda Solar. O contato não espera mais de dois minutos.`}]),e.objective(`Busque a maleta na <b>Solara Express</b>.`);let n=e.marker(Yd.courier.x,Yd.courier.z,{color:`#facc15`,icon:`📦`});await e.until(()=>e.near(n,4)),n.remove(),t.audio.playUI(`pickup`),t.player.human.hasBag=!0,e.objective(`Leve a maleta ao <b>Píer da Roda Solar</b>!`);let r=e.marker(150,560,{color:`#facc15`,y:1.6});e.timer(140,`Entrega`);let i=e.car(`sedan`,-100,300,0,{color:`#111`,state:`physics`});t.vehicles.addDriver(i,{shirt:`#6a040f`}),i.ai=mm(t,22),await e.until(()=>e.near(r,5)),e.stopTimer(),r.remove(),t.player.human.hasBag=!1,await e.dialog([{who:`Contato`,text:`Pontual. A Dona Ilha escolheu bem.`},{who:`Contato`,text:`Leve isto como agradecimento. Uma P9 limpa. Vai precisar.`}]),t.player.giveWeapon(`pistol`,48),t.hud.hint(`Botão direito mira · Botão esquerdo atira · R recarrega · Roda do mouse troca de arma`,7)}},{id:`m3`,title:`Ferro-Velho`,giver:`bar`,reward:3e3,desc:`Roubar o carro de corrida do braço direito dos Corvos.`,async run(e){let t=e.g;await e.dialog([{who:`Dona Ilha`,text:`O Raio GT do Tonhão, braço direito do Vítor, está no cais do Porto Ferro.`},{who:`Dona Ilha`,text:`Roube o carro e leve até a Oficina Neon. Sem o Raio, o Tonhão não corre no sábado.`},{who:`Dona Ilha`,text:`E cuidado: os Corvos têm amigos fardados.`}]);let n=e.car(`sports`,-430,516,Math.PI/2,{color:`#7b2cbf`});e.objective(`Vá até o <b>cais do Porto Ferro</b> e roube o <b>Raio GT</b>.`);let r=e.marker(n.pos.x,n.pos.z,{color:`#ef4444`,radius:1.5,height:3});[[-420,510],[-442,522],[-410,524],[-450,508]].map(([t,n])=>e.enemy(t,n)),e.failIf(()=>n.state===`wreck`,`O Raio GT foi destruído.`),await e.until(()=>t.player.vehicle===n),r.remove(),t.hud.notify(`Os Corvos chamaram a polícia!`,3),t.police.setWanted(2),e.objective(`Despiste a <b>polícia</b>.`),await e.until(()=>t.police.wanted===0),e.objective(`Leve o Raio GT até a <b>Oficina Neon</b>.`);let i=e.marker(Yd.oficina.x,Yd.oficina.z-8,{color:`#22d3ee`,radius:3});e.failIf(()=>t.player.vehicle!==n&&t.player.position.distanceTo(n.pos)>60,`Você abandonou o Raio GT.`),await e.until(()=>e.near(i,5)&&t.player.vehicle===n&&n.speed<3),i.remove(),await e.dialog([{who:`Mecânica Jade`,text:`Uau, o Raio do Tonhão! Vou desmontar até o último parafuso.`},{who:`Jade`,text:`Agora a oficina é sua também, Kai. Pintura e upgrades com desconto de amigo.`}]),t.player.exitVehicle(),n.locked=!0,t.unlocks.discount=!0}},{id:`m4`,title:`Corrida da Orla`,giver:`raceStart`,reward:5e3,needVehicle:!0,desc:`Vencer o racha clandestino e humilhar os pilotos dos Corvos.`,async run(e){e.g,await e.dialog([{who:`Locutora Zezé`,text:`Senhoras e senhores, o Racha da Orla! Uma volta completa pela cidade!`},{who:`Locutora Zezé`,text:`Os pilotos dos Corvos estão prontos. E temos um forasteiro... boa sorte, querido!`}]),await _m(e,{laps:1,opponents:3,prize:0})}},{id:`m5`,title:`Bico de Corvo`,giver:`bar`,reward:6e3,desc:`Invadir o galpão dos Corvos e roubar o livro-caixa.`,async run(e){let t=e.g;await e.dialog([{who:`Dona Ilha`,text:`Os papéis que você entregou apontam para um galpão na Vila Ferrugem.`},{who:`Dona Ilha`,text:`Lá está o livro-caixa do Vítor. Com ele, a cidade inteira vai saber quem paga quem.`},{who:`Kai`,text:`E os Corvos de guarda?`},{who:`Dona Ilha`,text:`Isso é com você. Passe no Arsenal Tropical se precisar de algo mais pesado.`}]);let n=-350;e.objective(`Vá até o <b>galpão dos Corvos</b> na Vila Ferrugem.`);let r=e.marker(n,-55,{color:`#ef4444`,radius:6,height:4}),i=[];for(let[t,n]of[[-362,-60],[-340,-48],[-330,-66],[-370,-40],[-355,-75],[-345,-30],[-320,-45]]){let r=e.enemy(t,n,{health:70,accuracy:.22,weapon:Math.random()<.4?`smg`:`pistol`});r&&(r.alertRadius=30,i.push(r))}await e.until(()=>e.near(r,45)),r.remove(),e.objective(`Elimine os <b>Corvos</b> (${i.length} restantes).`),await e.until(()=>{let t=i.filter(e=>!e.dead).length;return e.objective(`Elimine os <b>Corvos</b> (${t} restantes).`),t===0}),e.objective(`Pegue o <b>livro-caixa</b>.`);let a=e.marker(n,-55,{color:`#facc15`,radius:1.2,height:3,icon:`📒`});await e.until(()=>e.near(a,2.5)),a.remove(),t.audio.playUI(`pickup`),t.player.armor=100,t.hud.notify(`Colete à prova de balas encontrado (+100 de colete)`,3),e.objective(`Leve o livro-caixa ao <b>Bar Maré Alta</b>.`);let o=e.marker(Yd.bar.x,Yd.bar.z,{color:`#f472b6`,radius:3});await e.until(()=>e.near(o,5)),await e.dialog([{who:`Dona Ilha`,text:`Está tudo aqui... vereadores, delegados, até o dono do jornal.`},{who:`Dona Ilha`,text:`O Vítor vai fugir da cidade esta noite. Precisamos estar prontos.`}])}},{id:`m6`,title:`Maré Alta`,giver:`bar`,reward:15e3,desc:`O confronto final com Vítor Corvo.`,async run(e){let t=e.g;await e.dialog([{who:`Dona Ilha`,text:`É agora, Kai. O Vítor saiu do porto num carro blindado, indo para a estrada da serra.`},{who:`Dona Ilha`,text:`Se ele cruzar a serra, some para sempre. Pare aquele carro.`},{who:`Kai`,text:`Pela orla. Pela senhora. Por Porto Solara.`}]),t.player.vehicle||(e.objective(`Pegue um <b>carro</b>.`),await e.until(()=>!!t.player.vehicle));let n=t.player.position,r=Y(n.x+220*Math.sign(-n.x||1),-480,480),i=t.vehicles.roads.nearestLane(r,Y(n.z,-480,480)),a=e.car(`muscle`,i.x,i.z,Math.atan2(...[[1,0],[0,1],[-1,0],[0,-1]][i.d]),{color:`#0b0b0b`,state:`physics`,health:2600,upg:{armor:3,engine:2}});t.vehicles.addDriver(a,{shirt:`#f1faee`,pants:`#111`,hair:`#e5e5e5`}),a.ai=hm(t,25),a.bossCar=!0;let o=[];for(let n=0;n<2;n++){let r=[[1,0],[0,1],[-1,0],[0,-1]][i.d],a=e.car(`sedan`,i.x-r[0]*(12+n*9),i.z-r[1]*(12+n*9),Math.atan2(r[0],r[1]),{color:`#2b2d42`,state:`physics`});t.vehicles.addDriver(a,{shirt:`#6a040f`}),a.ai=mm(t,24),a.shooter=!0,o.push(a)}e.objective(`Destrua o <b>carro blindado de Vítor Corvo</b>!`),t.hud.bossBar(a,`VÍTOR CORVO`),e.failIf(()=>a.state!==`wreck`&&a.pos.distanceTo(t.player.position)>420,`Vítor Corvo escapou.`),await e.until(()=>a.state===`wreck`||a.health<=0),t.hud.bossBar(null),t.hud.notify(`Vítor Corvo foi detido pela própria sorte.`,3),t.police.setWanted(3),e.objective(`Despiste a <b>polícia</b>.`),await e.until(()=>t.police.wanted===0),e.objective(`Volte ao <b>Bar Maré Alta</b>.`);let s=e.marker(Yd.bar.x,Yd.bar.z,{color:`#f472b6`,radius:3});await e.until(()=>e.near(s,5)),await e.dialog([{who:`Dona Ilha`,text:`O jornal da manhã já está nas ruas: "CORVOS DEPENADOS". Você conseguiu, menino.`},{who:`Kai`,text:`A cidade é de quem vive nela, Dona Ilha.`},{who:`Dona Ilha`,text:`Porto Solara é sua agora. Aproveite: a maré tá alta e o sol nunca se põe por aqui.`}]),t.unlocks.ending=!0}}];function mm(e,t){return(n,r)=>{let i=e.player.position,a=n.pos.distanceTo(i);Gp(n,i.x,i.z,a<10?10:t,r,!0),n.shooter&&a<25&&(n.shootT=(n.shootT||0)-r,n.shootT<0&&(n.shootT=1.4,e.combat.npcShoot({h:{pos:n.pos.clone(),yaw:n.yaw,punch:0},kind:`gang`,accuracy:.25,weapon:`smg`},i,a)))}}function hm(e,t){let n=null;return(r,i)=>{let a=e.player.position;if(!n||Math.hypot(n.x-r.pos.x,n.z-r.pos.z)<12){let[t,i]=e.vehicles.roads.nearestNode(r.pos.x,r.pos.z),o=null,s=-1;for(let[e,n]of[[1,0],[-1,0],[0,1],[0,-1]]){let r=t+e,c=i+n;if(r<0||c<0||r>10||c>10)continue;let l=X(r),u=X(c),d=Math.hypot(l-a.x,u-a.z)+Math.random()*60;d>s&&(s=d,o={x:l,z:u})}n=o}Gp(r,n.x,n.z,t,i,!0)}}var gm=[[100,500],[-100,500],[-200,500],[-200,300],[-200,100],[0,100],[200,100],[400,100],[400,300],[400,500],[300,500]];async function _m(e,{opponents:t=3}){let n=e.g,r=n.player.vehicle,i=-Math.PI/2;r.place(345,503,i);let a=[],o=[`sports`,`muscle`,`sports`];for(let r=0;r<t;r++){let t=e.car(o[r%3],345+(r+1)*8*(r%2,1),r%2?503:497,i,{color:[`#7b2cbf`,`#0b0b0b`,`#ff006e`][r%3],state:`physics`,upg:{engine:1+r%2,handling:1}});n.vehicles.addDriver(t,{shirt:`#6a040f`}),t.cp=0,t.racer=!0,a.push(t)}let s=[r,...a];for(let e of s)e.input.handbrake=!0,e.frozen=!0;n.player.frozen=!0;for(let t of[`3`,`2`,`1`])n.hud.big(t,.8),n.audio.playUI(`checkpoint`),await e.wait(1);n.hud.big(`VAI!`,1),n.audio.playUI(`mission_start`),n.player.frozen=!1;for(let e of a)e.frozen=!1,e.ai=(e,t)=>{let n=gm[Math.min(e.cp,gm.length-1)],r=Math.hypot(n[0]-e.pos.x,n[1]-e.pos.z);r<14&&e.cp++;let i=gm[Math.min(e.cp+1,gm.length-1)],a=Math.abs(Math.atan2(i[0]-n[0],i[1]-n[1])-Math.atan2(n[0]-e.pos.x,n[1]-e.pos.z)),o=r<40&&a>.6&&a<5.6?15:40,s=e.cp-c,l=o*(s>1?.85:s<-1?1.15:1);e.cp>=gm.length?(e.input.throttle=0,e.input.handbrake=!0):Gp(e,n[0],n[1],l,t,!0)};r.frozen=!1;let c=0,l=null,u=()=>{l&&l.remove();let t=gm[c];l=e.marker(t[0],t[1],{color:c===gm.length-1?`#ffffff`:`#a78bfa`,radius:7,height:12})};u();let d=performance.now();e.failIf(()=>!n.player.vehicle,`Você saiu do carro durante a corrida.`);let f=!1;for(;!f;)await e.until(()=>{let t=n.player.position,r=gm[c],i=1+a.filter(e=>e.cp>c||e.cp===c&&Math.hypot(r[0]-e.pos.x,r[1]-e.pos.z)<Math.hypot(r[0]-t.x,r[1]-t.z)).length;return e.objective(`Corrida: checkpoint <b>${c+1}/${gm.length}</b> · Posição <b>${i}º</b>`),Math.hypot(r[0]-t.x,r[1]-t.z)<12}),n.audio.playUI(`checkpoint`),c++,c>=gm.length?f=!0:u();l.remove();let p=1+a.filter(e=>e.cp>=gm.length).length,m=(performance.now()-d)/1e3;for(let e of a)e.ai=null;n.stats.bestRace=Math.min(n.stats.bestRace||9999,m),p>1&&e.fail(`Você chegou em ${p}º lugar.`),e._guard(),n.hud.notify(`1º lugar! Tempo: ${m.toFixed(1)}s`,4)}var vm=class{constructor(e){this.game=e,this.done=new Set,this.active=null,this.giverMarkers=[],this.suppressPolice=!1,this.job=null}get nextStory(){return pm.find(e=>!this.done.has(e.id))||null}refreshGivers(){for(let e of this.giverMarkers)e.remove();if(this.giverMarkers=[],this.active)return;let e=this.nextStory;if(e&&e.giver){let t=Yd[e.giver],n=this.game.markers.add(t.x,t.z,{color:`#ffd23f`,radius:2.4,height:9,blip:`mission`,icon:e.giver===`raceStart`?`🏁`:`M`,label:e.title});n.mission=e,this.giverMarkers.push(n)}if(this.done.has(`m1`)){let e=Yd.courier,t=this.game.markers.add(e.x,e.z+4,{color:`#facc15`,radius:1.8,height:5,blip:`job`,icon:`$`,label:`Entregas`});if(t.job=`courier`,this.giverMarkers.push(t),this.done.has(`m4`)){let e=Yd.raceStart,t=this.game.markers.add(e.x-30,e.z,{color:`#a78bfa`,radius:2.6,height:7,blip:`job`,icon:`🏁`,label:`Racha (repetir)`});t.job=`race`,this.giverMarkers.push(t)}}}start(e){let t=this.game;if(this.active)return;for(let e of this.giverMarkers)e.remove();this.giverMarkers=[];let n=new fm(t,e);this.active=n,t.hud.missionStart(e.title,e.desc),t.audio.playUI(`mission_start`),e.run(n).then(()=>this.finish(n,!0)).catch(e=>{e instanceof dm||console.error(e),this.finish(n,!1)})}finish(e,t){let n=this.game;if(this.active===e){if(e.cleanup(),this.active=null,n.hud.dialogClose(),n.player.frozen=!1,t&&!e.aborted){e.def.id&&this.done.add(e.def.id);let t=e.reward??e.def.reward;n.economy.add(t),n.hud.missionPassed(e.def.title,t),n.audio.playUI(`mission_pass`),n.stats.missions=this.done.size,n.news.push(`Fontes da orla comentam: "${e.def.title}" mexeu com os Corvos.`),e.def.id===`m6`&&setTimeout(()=>n.ui.showEnding(),4500),n.save()}else n.hud.missionFailed(e.def.title,e.failReason||`Missão cancelada.`),n.audio.playUI(`mission_fail`);setTimeout(()=>this.refreshGivers(),600)}}cancel(e){this.active&&this.active.fail(e)}update(e){let t=this.game;if(this.active)this.active.dt=e,this.active.check();else{let e=t.player.position,n=null;for(let r of this.giverMarkers)Math.hypot(e.x-r.x,e.z-r.z)<r.radius+1.5&&(r.mission?r.mission.needVehicle&&!t.player.vehicle?n=`Precisa de um carro para <b>${r.mission.title}</b>`:(n=`Pressione <b>E</b> para iniciar <b>${r.mission.title}</b>`,t.input.hit(`KeyE`)&&this.start(r.mission)):r.job===`courier`?(n=`Pressione <b>E</b> para fazer <b>entregas</b> (Solara Express)`,t.input.hit(`KeyE`)&&this.start(ym())):r.job===`race`&&(t.player.vehicle?(n=`Pressione <b>E</b> para o <b>Racha da Orla</b> (prêmio $2.500)`,t.input.hit(`KeyE`)&&this.start(bm())):n=`Precisa de um carro para o <b>Racha</b>`));t.hud.prompt(n)}}};function ym(){return{id:null,title:`Solara Express`,reward:0,desc:`Entregas rápidas pela cidade. Três pacotes, sem atrasos!`,async run(e){let t=e.g,n=0;for(let r=0;r<3;r++){let i=t.player.position,a,o;for(let e=0;e<30;e++){let e=Math.floor(Math.random()*10),t=Math.floor(Math.random()*10);a=X(e)+50+(Math.random()-.5)*60,o=X(t)+10;let n=Math.hypot(a-i.x,o-i.z);if(n>180&&n<600)break}let s=Math.hypot(a-i.x,o-i.z),c=e.marker(a,o,{color:`#facc15`,icon:`📦`});e.objective(`Entregue o pacote <b>${r+1}/3</b> (${Math.round(s)} m).`),e.timer(Math.round(s/11+25),`Entrega`),await e.until(()=>e.near(c,4)),c.remove();let l=Math.round(200+s*1.1+e.timeLeft*8);n+=l,t.economy.add(l),t.audio.playUI(`money`),t.hud.notify(`Pacote entregue: +${_d(l)}`,2),e.stopTimer()}e.reward=500,t.stats.deliveries=(t.stats.deliveries||0)+3}}}function bm(){return{id:null,title:`Racha da Orla`,reward:2500,desc:`Uma volta pela cidade contra os pilotos da orla.`,async run(e){await _m(e,{opponents:3})}}}var xm=class{constructor(e){this.game=e,this.found=new Set,this.jumps=new Set,this.owned=new Set,this.drift=0,this.driftHold=0,this.driftMul=1;let t=new io(.45,1),n=new xo({color:0xffb000,emissive:0xff9000,emissiveIntensity:1.6,metalness:.8,roughness:.2});this.sunMesh=new ai(t,n,Zd.length),this.sunMesh.frustumCulled=!1,e.scene.add(this.sunMesh),this.t=0,this.propMarkers=[]}init(){for(let e of this.propMarkers)e.remove();this.propMarkers=Xd.map(e=>{let t=this.owned.has(e.id),n=this.game.markers.add(e.x,e.z,{color:t?`#4ade80`:`#38bdf8`,radius:1.4,height:3,blip:t?null:`property`,icon:t?`★`:`$`,label:e.name});return n.prop=e,n})}update(e){let t=this.game,n=t.player.position;this.t+=e;let r=new W,i=new wt,a=new H(1,1,1),o=new H;Zd.forEach((e,s)=>{!this.found.has(e.id)&&Math.hypot(n.x-e.x,n.z-e.z)<2.4&&Math.abs(n.y-xf(e.x,e.z))<3&&(this.found.add(e.id),t.economy.add(250),t.audio.playUI(`pickup`),t.fx.burst(`sparkle`,new H(e.x,xf(e.x,e.z)+1,e.z),40,4),t.hud.notify(`Selo do Sol ${this.found.size}/${Zd.length} (+$250)`,3),this.found.size===12&&(t.hud.notify(`12 Selos! Raio GT dourado liberado na garagem.`,5),t.unlocks.goldCar=!0),this.found.size===Zd.length&&(t.hud.notify(`Todos os Selos do Sol! +$25.000`,6),t.economy.add(25e3)),t.save()),i.setFromAxisAngle(o.set(0,1,0),this.t*2+s),a.setScalar(+!this.found.has(e.id)),r.compose(o.set(e.x,xf(e.x,e.z)+1.1+Math.sin(this.t*2+s)*.2,e.z),i,a),this.sunMesh.setMatrixAt(s,r)}),this.sunMesh.instanceMatrix.needsUpdate=!0;let s=null;for(let e of this.propMarkers){let r=e.prop;Math.hypot(n.x-r.x,n.z-r.z)<2.6&&!t.player.vehicle&&(this.owned.has(r.id)?s=`<b>${r.name}</b> é sua. Rende ${_d(r.income)} por dia.`:(s=`Pressione <b>E</b> para comprar <b>${r.name}</b> por ${_d(r.price)} (rende ${_d(r.income)}/dia)`,t.input.hit(`KeyE`)&&(t.economy.spend(r.price)?(this.owned.add(r.id),t.hud.notify(`Propriedade adquirida: ${r.name}`,3),t.audio.playUI(`money`),this.init(),t.save()):(t.hud.notify(`Dinheiro insuficiente.`),t.audio.playUI(`error`)))))}s&&!t.missions.active&&t.hud.prompt(s);let c=t.player.vehicle;if(c){if(c.onGround?c.airStart!==void 0&&(c.airStart=void 0,c.maxAir=0):(c.maxAir=Math.max(c.maxAir||0,c.airTime),c.airStart===void 0&&(c.airStart=c.pos.clone())),c.slip>.45&&c.speed>11&&c.onGround)this.drift+=e*c.speed*c.slip*6*this.driftMul,this.driftMul=Math.min(5,this.driftMul+e*.25),this.driftHold=1.2,this.drift>40&&t.hud.drift(Math.floor(this.drift),this.driftMul);else if(this.drift>0&&(this.driftHold-=e,this.driftHold<=0||c.lastImpact)){if(this.driftHold<=0&&this.drift>120){let e=Math.floor(this.drift/8);t.economy.add(e),t.audio.playUI(`money`),t.hud.notify(`Drift ${Math.floor(this.drift)} pts: +${_d(e)}`,2),t.stats.bestDrift=Math.max(t.stats.bestDrift||0,Math.floor(this.drift))}this.drift=0,this.driftMul=1,t.hud.drift(0)}}else this.drift&&(this.drift=0,t.hud.drift(0))}stunt(e,t){let n=this.game,r=-1;Qd.forEach((t,n)=>{e.airStart&&Math.hypot(e.airStart.x-t.x,e.airStart.z-t.z)<30&&(r=n)});let i=e.airStart?Math.hypot(e.pos.x-e.airStart.x,e.pos.z-e.airStart.z):0,a=Math.round(t*120+i*4),o=`SALTO`;r>=0&&!this.jumps.has(r)&&(this.jumps.add(r),a+=500,o=`SALTO ÚNICO ${this.jumps.size}/${Qd.length}`),n.economy.add(a),n.hud.stunt(o,t,i,a),n.audio.playUI(`stunt`),n.stats.longestJump=Math.max(n.stats.longestJump||0,Math.round(i))}dailyIncome(){let e=0;for(let t of Xd)this.owned.has(t.id)&&(e+=t.income);e&&(this.game.economy.add(e),this.game.hud.notify(`Renda das propriedades: +${_d(e)}`,4),this.game.audio.playUI(`money`))}},Sm=.15,Cm=25,wm={major:[0,2,4,5,7,9,11],minor:[0,2,3,5,7,8,10],dorian:[0,2,3,5,7,9,10],mixolydian:[0,2,4,5,7,9,10]},Tm=[{name:`Solara FM 98.1`,freq:98.1,genre:`Synthwave`,color:`#ff3fa4`},{name:`Rádio Maré 89.5`,freq:89.5,genre:`Bossa Nova / Lo-fi`,color:`#3fd6c8`},{name:`Pulso 101.3`,freq:101.3,genre:`Tropical House`,color:`#ffb627`}],Em=[{lp:8500,trim:.95,reverb:.55,crackle:0},{lp:5600,trim:.6,reverb:.5,crackle:.05},{lp:11e3,trim:.66,reverb:.35,crackle:0}],Dm=[[`Você está ouvindo Solara FM, noventa e oito ponto um. O sol nunca se põe em Porto Solara.`,`Solara FM. Trânsito pesado na Avenida Beira-Mar, mas com essa trilha, quem se importa?`,`Oficina Neon: seu carro brilhando mais que o pôr do sol. Rua das Palmeiras, número oitenta e oito.`,`Noventa e oito ponto um. Synthwave a noite inteira, direto do alto do Morro do Farol.`,`Refrigerante Coco Bravo. Gelado, doce e um pouquinho perigoso. Coco Bravo, o sabor do verão.`,`Previsão para Porto Solara: calor, neon e muita velocidade. Fique ligado na Solara FM.`],[`Rádio Maré, oitenta e nove e meio. Relaxa, que a maré está boa.`,`Boa noite, Porto Solara. Aqui é a Rádio Maré, a trilha sonora da sua orla.`,`Café Brisa do Cais: o melhor cafezinho da cidade, servido com vista para o mar.`,`Notícia da cidade: a feira de artesanato da Praia Dourada volta neste fim de semana.`,`Rádio Maré. Música boa, devagarinho, como uma tarde de domingo.`,`Pousada Concha Azul: acorde com o barulho das ondas. Diga que ouviu na Rádio Maré.`],[`Pulso, cento e um ponto três! A batida que não para em Porto Solara!`,`Hoje tem festa no Galpão Vinte e Dois, na zona portuária. Pulso cento e um ponto três apresenta.`,`Energético Raio Tropical: para quem não sabe a hora de parar.`,`Atenção, motoristas: a polícia está de olho na Via Expressa. Dirija com estilo, e com cuidado.`,`Pulso. Cento e um ponto três. Aumenta o volume e abaixa os vidros!`,`Academia Corpo de Verão: três meses pelo preço de dois. Só em Porto Solara.`]],Om=`Rádio Desligado`,km=e=>440*2**((e-69)/12),Am=(e,t,n)=>e<t?t:e>n?n:e;function jm(e){let t=e>>>0;return function(){t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var Mm=class{constructor(e){this.f=jm(e)}next(){return this.f()}range(e,t){return e+(t-e)*this.f()}int(e,t){return e+Math.floor(this.f()*(t-e+1))}pick(e){return e[Math.floor(this.f()*e.length)]}chance(e){return this.f()<e}weighted(e,t){let n=0;for(let e=0;e<t.length;e++)n+=t[e];let r=this.f()*n;for(let n=0;n<e.length;n++)if(r-=t[n],r<=0)return e[n];return e[e.length-1]}};function Nm(e,t,n){for(;e<t;)e+=12;for(;e>=n;)e-=12;return e}function Pm(e,t,n=0){let r=Math.floor(t/7),i=t-r*7;return e.root+n+e.scale[i]+12*r}var Fm=[-3,0,2,4,7,9];function Im(e,t){let n=Fm.filter(t=>Math.abs(t-e)<=3);if(n.length)return t.pick(n);let r=0;for(let t of Fm)Math.abs(t-e)<Math.abs(r-e)&&(r=t);return r}function Lm(e,t){let n=[],r=e.chance(t.pickup||.25)?2:0,i=e.pick([0,2,4]);for(;r<31;){let a=e.weighted(t.durs,t.weights);if(!e.chance(t.rest)||n.length===0){let t=r%8==0,o=r%4==0;i=t||o&&e.chance(.6)?Im(i,e):Am(i+e.pick([-1,1,1,-1,2,-2]),-3,9),n.push({s:r,len:Math.min(a,32-r),rel:i,vel:t?1:o?.85:.72})}r+=a}return n}function Rm(e,t,n){if(t===0)return e;let r=e.map(e=>({s:e.s,len:e.len,rel:e.rel,vel:e.vel}));if(t===1){for(let e=Math.max(0,r.length-2);e<r.length;e++){let t=r[e];t.rel=t.s%8==0?Im(t.rel+n.pick([-2,2]),n):Am(t.rel+n.pick([-1,1,2]),-3,9)}return r}let i=r.filter(e=>e.s<24);if(i.length){let e=i[i.length-1];e.len=Math.min(e.len,24-e.s)}return i.push({s:24,len:8,rel:n.pick([0,0,7]),vel:1}),i}function zm(e){let t=[],n=0;for(let r of e){let e={};for(let t of r.layers.split(/\s+/))t&&(e[t]=!0);t.push({name:r.name,bars:r.bars,start:n,prog:r.prog,motif:r.motif||`A`,layers:e}),n+=r.bars}return{sections:t,bars:n}}var Bm=class{constructor(e,t){if(this.ctx=e||null,this.destination=t||null,this.stations=Tm.map(e=>({...e})),this.index=0,this.active=!1,this.voiceEnabled=!0,this.voiceVolume=.5,this._song=null,this._songCount=0,this._songsSinceVoice=0,this._nextVoiceIn=2,this._timer=null,this._offAt=0,this._seedBase=Math.random()*0x7fffffff>>>0,this._speaking=!1,this._voiceTimer=null,this._lastLine=[-1,-1,-1],this._crackleSrc=null,this._ok=!1,this.ctx)try{this._build(),this._ok=!0}catch(e){console.warn(`[Radio] init failed, radio disabled:`,e),this._ok=!1}}get stationName(){return this.index>=0&&this.stations[this.index]?this.stations[this.index].name:Om}get station(){return this.index>=0?this.stations[this.index]:null}_build(){let e=this.ctx,t=e.sampleRate;this.noiseBuf=e.createBuffer(1,t,t);let n=this.noiseBuf.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;this.crackleBuf=e.createBuffer(1,t*4,t);let r=this.crackleBuf.getChannelData(0);for(let e=0;e<r.length;e++)r[e]=(Math.random()*2-1)*.015;for(let e=0;e<56;e++){let e=Math.floor(Math.random()*(r.length-200)),t=.2+Math.random()*.8,n=4+Math.floor(Math.random()*40);for(let i=0;i<n;i++)r[e+i]+=(Math.random()*2-1)*t*(1-i/n)**2}this.out=e.createGain(),this.out.gain.value=1,this.destination&&this.out.connect(this.destination),this.duck=e.createGain(),this.duck.connect(this.out),this.stationGain=e.createGain(),this.stationGain.gain.value=0,this.stationGain.connect(this.duck),this.comp=e.createDynamicsCompressor(),this.comp.threshold.value=-20,this.comp.knee.value=12,this.comp.ratio.value=3.5,this.comp.attack.value=.008,this.comp.release.value=.22,this.comp.connect(this.stationGain),this.lp=e.createBiquadFilter(),this.lp.type=`lowpass`,this.lp.frequency.value=9e3,this.lp.Q.value=.5,this.lp.connect(this.comp),this.hp=e.createBiquadFilter(),this.hp.type=`highpass`,this.hp.frequency.value=45,this.hp.Q.value=.7,this.hp.connect(this.lp),this.mix=e.createGain(),this.mix.gain.value=.8,this.mix.connect(this.hp),this.pump=e.createGain(),this.pump.connect(this.mix),this.revSend=e.createGain(),this.conv=e.createConvolver(),this.conv.buffer=this._makeImpulse(1.7,2.6),this.revReturn=e.createGain(),this.revReturn.gain.value=.55,this.revSend.connect(this.conv),this.conv.connect(this.revReturn),this.revReturn.connect(this.mix),this.dlySend=e.createGain(),this.delay=e.createDelay(2),this.delay.delayTime.value=.4,this.dlyFilter=e.createBiquadFilter(),this.dlyFilter.type=`lowpass`,this.dlyFilter.frequency.value=2600,this.dlyFb=e.createGain(),this.dlyFb.gain.value=.33,this.dlyReturn=e.createGain(),this.dlyReturn.gain.value=.35,this.dlySend.connect(this.delay),this.delay.connect(this.dlyFilter),this.dlyFilter.connect(this.dlyFb),this.dlyFb.connect(this.delay),this.dlyFilter.connect(this.dlyReturn),this.dlyReturn.connect(this.mix),this.wow=e.createOscillator(),this.wow.frequency.value=.55,this.wowGain=e.createGain(),this.wowGain.gain.value=0,this.wow.connect(this.wowGain),this.wow.start(),this.staticBus=e.createGain(),this.staticBus.connect(this.duck)}_makeImpulse(e,t){let n=this.ctx,r=Math.floor(n.sampleRate*e),i=n.createBuffer(2,r,n.sampleRate);for(let e=0;e<2;e++){let a=i.getChannelData(e),o=0;for(let e=0;e<r;e++){let i=e/r,s=Math.random()*2-1,c=.9-.75*i;o+=c*(s-o),a[e]=o*(1-i)**t*(e<.01*n.sampleRate?e/(.01*n.sampleRate):1)}}return i}setStation(e){let t=this.stations.length,n=typeof e==`number`&&isFinite(e)?Math.floor(e):-1;(n>=t||n<-1)&&(n=-1);let r=n!==this.index;if(this.index=n,!this._ok)return this.stationName;try{this.stopVoice(),this._stopCrackle();let e=this.ctx.currentTime;this.active&&this._playStatic(e,n<0?.12:.3);let t=this.stationGain.gain;if(t.cancelScheduledValues(e),t.setTargetAtTime(0,e,.02),n<0)return this._song=null,this._stopScheduler(),this.stationName;(r||!this._song)&&(this._song=null),this._applyStationFx(n),this.active&&(this._ensureSong(!0),this._nextTime=e+.32,t.setTargetAtTime(Em[n].trim,e+.3,.05),this._startCrackle(),this._startScheduler())}catch(e){console.warn(`[Radio] setStation error`,e)}return this.stationName}setActive(e){if(e=!!e,!this._ok)this.active=e;else if(e===this.active)e&&this._startScheduler();else{this.active=e;try{let t=this.ctx.currentTime;if(!e){this._offAt=t,this._stopScheduler(),this.stopVoice(),this._stopCrackle(),this.stationGain.gain.cancelScheduledValues(t),this.stationGain.gain.setTargetAtTime(0,t,.05);return}if(this.index<0)return;if(this._song&&this._offAt>0){let e=Math.max(0,t-this._offAt);this._advance(Math.floor(e/this._song.stepDur))}this._applyStationFx(this.index),this._ensureSong(!0),this._nextTime=t+.06,this.stationGain.gain.cancelScheduledValues(t),this.stationGain.gain.setTargetAtTime(Em[this.index].trim,t,.08),this._startCrackle(),this._startScheduler()}catch(e){console.warn(`[Radio] setActive error`,e)}}}update(){!this._ok||!this.active||this.index<0||this._tick()}setVoiceEnabled(e){this.voiceEnabled=!!e,this.voiceEnabled||this.stopVoice()}setVoiceVolume(e){this.voiceVolume=Am(Number(e)||0,0,1)}stopVoice(){if(this._voiceTimer&&(clearTimeout(this._voiceTimer),this._voiceTimer=null),this._speaking){this._speaking=!1;try{typeof window<`u`&&window.speechSynthesis&&window.speechSynthesis.cancel()}catch{}}this._unduck()}dispose(){this.setActive(!1);try{this.wow.stop()}catch{}try{this.out.disconnect()}catch{}this._ok=!1}_startScheduler(){!this._timer&&this._ok&&(this._timer=setInterval(()=>{try{this._tick()}catch(e){console.warn(`[Radio] tick error`,e),this._stopScheduler()}},Cm))}_stopScheduler(){this._timer&&(clearInterval(this._timer),this._timer=null)}_tick(){if(!this.active||this.index<0||!this._song)return;let e=this.ctx;if(e.state!==`running`)return;let t=e.currentTime;this._nextTime<t-.1&&(this._nextTime=t+.05);let n=0;for(;this._nextTime<t+Sm&&n++<64;){if(this._playStep(this._nextTime),!this._song)return;this._nextTime+=this._song.stepDur}}_ensureSong(e){this._song&&this._song.station===this.index||this._newSong(e)}_newSong(e=!1){let t=this.index;if(t<0)return;this._songCount++;let n=new Mm(this._seedBase+this._songCount*104729+t*7919+Math.floor(Math.random()*1e3)>>>0),r=t===0?this._makeSynthwave(n):t===1?this._makeBossa(n):this._makeHouse(n);r.station=t,r.stepDur=60/r.bpm/4,r.songSteps=r.bars*16,r.gapSteps=Math.ceil(3.2/r.stepDur),r.totalSteps=r.songSteps+r.gapSteps,r.secByBar=[];for(let e of r.sections)for(let t=0;t<e.bars;t++)r.secByBar.push(e);r.lead=this._buildLead(r,n),r.pos=0,e&&(r.pos=n.int(0,Math.floor(r.bars/2))*16),this._song=r;try{this.delay.delayTime.setValueAtTime(r.stepDur*3,this.ctx.currentTime)}catch{}}_advance(e){let t=this._song;!t||e<=0||(t.pos+=e,t.pos>=t.totalSteps&&(this._song=null,this._newSong(!0)))}_playStep(e){let t=this._song,n=t.pos;if(n<t.songSteps){let r=n>>4,i=n&15,a=t.secByBar[r],o=r-a.start,s=i&1?e+t.swing*t.stepDur:e;t.station===0?this._swStep(t,a,r,i,s,o):t.station===1?this._bnStep(t,a,r,i,s,o):this._thStep(t,a,r,i,s,o)}else n===t.songSteps&&(this._jingle(t.station,e+.25),this._maybeDJ());t.pos++,t.pos>=t.totalSteps&&this._newSong(!1)}_chordAt(e,t,n){let r=e.prog[t%e.prog.length];return r.length>1&&n>=8?r[1]:r[0]}_buildLead(e,t){let n=new Map,r={A:e.motifA,B:e.motifB};for(let i of e.sections){if(!i.layers.lead)continue;let a=r[i.motif]||e.motifA;for(let r=0;r+1<i.bars;r+=2){let o=r/2%4,s=Rm(a,o===1?1:o===3?2:0,t);for(let t of s){let a=r+(t.s>>4),o=Nm(Pm(e,this._chordAt(i,a,t.s&15)+t.rel,12),e.leadLo,e.leadHi);n.set((i.start+r)*16+t.s,{midi:o,len:t.len,vel:t.vel})}}}return n}_applyStationFx(e){let t=Em[e];if(!t)return;let n=this.ctx.currentTime;this.lp.frequency.setTargetAtTime(t.lp,n,.05),this.revReturn.gain.setTargetAtTime(t.reverb,n,.05),this.wowGain.gain.setTargetAtTime(e===1?9:0,n,.1)}_startCrackle(){if(this._crackleSrc||this.index<0)return;let e=Em[this.index].crackle;if(!e)return;let t=this.ctx,n=t.createBufferSource();n.buffer=this.crackleBuf,n.loop=!0;let r=t.createBiquadFilter();r.type=`highpass`,r.frequency.value=1200;let i=t.createGain();i.gain.value=0,i.gain.setTargetAtTime(e,t.currentTime,.3),n.connect(r),r.connect(i),i.connect(this.mix),n.start(),this._crackleSrc={src:n,nodes:[n,r,i],g:i}}_stopCrackle(){let e=this._crackleSrc;if(e){this._crackleSrc=null;try{let t=this.ctx.currentTime;e.g.gain.setTargetAtTime(0,t,.03),e.src.stop(t+.2),e.src.onended=()=>e.nodes.forEach(e=>{try{e.disconnect()}catch{}})}catch{}}}_osc(e,t,n,r){let i=this.ctx.createOscillator();return i.type=e,i.frequency.setValueAtTime(t,n),i.start(n),i.stop(r),i}_noise(e,t,n=1){let r=this.ctx.createBufferSource();return r.buffer=this.noiseBuf,r.loop=!0,r.playbackRate.value=n,r.start(e,Math.random()*.9),r.stop(t),r}_filter(e,t,n=.7){let r=this.ctx.createBiquadFilter();return r.type=e,r.frequency.value=t,r.Q.value=n,r}_gain(e=0){let t=this.ctx.createGain();return t.gain.value=e,t}_done(e,t,n){e.onended=()=>{for(let e of t)try{e.disconnect()}catch{}if(n)for(let e of n)try{this.wowGain.disconnect(e)}catch{}}}_send(e,t,n){if(t>0){let n=this._gain(t);return e.connect(n),n.connect(this.revSend),n}if(n>0){let t=this._gain(n);return e.connect(t),t.connect(this.dlySend),t}return null}_sends(e,t,n,r){if(t>0){let n=this._send(e,t,0);r.push(n)}if(n>0){let t=this._send(e,0,n);r.push(t)}}_pumpAt(e,t=.25){let n=this.pump.gain;n.setTargetAtTime(t,e,.004),n.setTargetAtTime(1,e+.035,.09)}_kick(e,t,n,r,i,a){let o=this._osc(`sine`,t,e,e+i*6+.05);o.frequency.exponentialRampToValueAtTime(n,e+.11);let s=this._gain(0);s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(r,e+.003),s.gain.setTargetAtTime(0,e+.02,i),o.connect(s),s.connect(a||this.mix),this._done(o,[o,s])}_hat(e,t,n,r=7500){let i=e+n*6+.02,a=this._noise(e,i,1),o=this._filter(`highpass`,r,.8),s=this._gain(0);s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(t*.16,e+.002),s.gain.setTargetAtTime(0,e+.003,n),a.connect(o),o.connect(s),s.connect(this.mix),this._done(a,[a,o,s])}_crash(e,t=1){let n=e+1.8,r=this._noise(e,n,1),i=this._filter(`highpass`,5200,.5),a=this._gain(0);a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(.09*t,e+.004),a.gain.setTargetAtTime(0,e+.01,.38),r.connect(i),i.connect(a),a.connect(this.mix);let o=[r,i,a];this._sends(a,.4,0,o),this._done(r,o)}_makeSynthwave(e){let t=e.chance(.8)?wm.minor:wm.dorian,n=e.pick([9,4,2,7,0,5,11,6]),r=[[[0],[5],[2],[6]],[[0],[5],[3],[4]],[[0],[3],[5],[6]],[[5],[6],[0],[0]],[[0],[6],[5],[6]],[[0],[2],[5],[6]],[[3],[4],[0],[0]],[[0],[5],[6],[4]]],i=e.pick(r),a=e.pick(r);a===i&&(a=r[(r.indexOf(i)+3)%r.length]);let{sections:o,bars:s}=zm([{name:`intro`,bars:4,prog:i,layers:`pad arpF hat`},{name:`A`,bars:8,prog:i,layers:`kick snare hat bass pad lead`,motif:`A`},{name:`B`,bars:8,prog:a,layers:`kick snare hat openHat bass pad arp lead`,motif:`B`},{name:`A`,bars:8,prog:i,layers:`kick snare hat openHat bass pad arp lead`,motif:`A`},{name:`outro`,bars:4,prog:i,layers:`pad bass hat arpF final`}]);return{bpm:e.int(100,110),swing:0,scale:t,root:48+n,sections:o,bars:s,add7:e.chance(.5),bassStyle:e.int(0,2),arpPat:e.pick([[0,1,2,3,2,1,0,1],[0,2,1,3,0,2,1,3],[0,1,2,1,3,2,1,2]]),kickVar:e.chance(.5),motifA:Lm(e,{durs:[2,4,3,6,1],weights:[5,3,2,1,1],rest:.22}),motifB:Lm(e,{durs:[2,1,4,3],weights:[5,2,2,2],rest:.18,pickup:.5}),leadLo:62,leadHi:86}}_swStep(e,t,n,r,i,a){let o=t.layers,s=this._chordAt(t,a,r),c=a===t.bars-1,l=e.stepDur,u=o.snare&&c&&t.name!==`outro`&&r>=12;if(o.kick&&a===0&&r===0&&this._crash(i,1),o.kick&&(r===0||r===8||e.kickVar&&r===10&&n&1)&&(this._kick(i,140,42,.95,.1),this._pumpAt(i,.22)),u?this._swTom(i,[220,180,150,120][r-12]):o.snare&&(r===4||r===12)&&this._swSnare(i,1),o.hat&&!(r&1)&&(t.name!==`intro`||a!==0)){let e=o.openHat&&(r===6||r===14);this._hat(i,r%4==2?.75:.45,e?.09:.022,7800)}let d=t.prog[a%t.prog.length];if(o.pad&&(r===0||r===8&&d.length>1)){let t=o.final&&c,n=d.length>1?.5:1,r=t?l*16*3:l*16*n,a=[s,s+2,s+4];e.add7&&a.push(s+6);let u=a.map(t=>Nm(Pm(e,t,12),53,74));this._swPad(i,u,r)}if(o.bass&&!(o.final&&c&&r>0)){let t=Nm(Pm(e,s,-12),31,46);if(e.bassStyle===0&&!(r&1))this._swBass(i,t+(r%4==2?12:0),l*1.6,r%4==0?1:.8);else if(e.bassStyle===1){let e=r%4;e!==1&&this._swBass(i,t,l*(e===0?1.7:.85),e===0?1:.75)}else if(e.bassStyle===2&&!(r&1)){let n=Nm(Pm(e,s+4,-12),31,50),a=[t,t+12,n,t+12];this._swBass(i,a[(r>>1)%4],l*1.6,r%4==0?1:.8)}}if(o.arp||o.arpF){let n=Nm(Pm(e,[s,s+2,s+4,s+7][e.arpPat[r%8]],12),57,82),c=o.arp?.6+.4*Math.sin(e.pos/64*Math.PI):.12+.25*(a/t.bars);this._swArp(i,n,r%4==0?1:.7,c)}if(o.lead){let t=e.lead.get(e.pos);t&&this._swLead(i,t.midi,t.len*l,t.vel)}}_swSnare(e,t){let n=e+.26,r=this._noise(e,n,1),i=this._filter(`highpass`,700,.7),a=this._filter(`lowpass`,7e3,.5),o=this._gain(0);o.gain.setValueAtTime(0,e),o.gain.linearRampToValueAtTime(.5*t,e+.002),o.gain.setTargetAtTime(.22*t,e+.01,.05),o.gain.setTargetAtTime(0,e+.17,.012),r.connect(i),i.connect(a),a.connect(o),o.connect(this.mix);let s=this._osc(`triangle`,210,e,n);s.frequency.exponentialRampToValueAtTime(150,e+.06);let c=this._gain(0);c.gain.setValueAtTime(0,e),c.gain.linearRampToValueAtTime(.35*t,e+.002),c.gain.setTargetAtTime(0,e+.005,.035),s.connect(c),c.connect(this.mix);let l=[r,i,a,o,s,c];this._sends(o,.9,0,l),this._done(r,l)}_swTom(e,t){let n=e+.5,r=this._osc(`sine`,t,e,n);r.frequency.exponentialRampToValueAtTime(t*.6,e+.25);let i=this._gain(0);i.gain.setValueAtTime(0,e),i.gain.linearRampToValueAtTime(.55,e+.003),i.gain.setTargetAtTime(0,e+.01,.09),r.connect(i),i.connect(this.mix);let a=[r,i];this._sends(i,.5,0,a),this._done(r,a)}_swPad(e,t,n){let r=e+n+1.2,i=this._filter(`lowpass`,700,1.2);i.frequency.setValueAtTime(700,e),i.frequency.linearRampToValueAtTime(2e3,e+Math.min(n*.6,2)),i.frequency.setTargetAtTime(900,e+n*.6,n*.3);let a=this._gain(0);a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(1,e+.35),a.gain.setValueAtTime(1,e+n),a.gain.setTargetAtTime(0,e+n,.25),i.connect(a),a.connect(this.pump);let o=[i,a],s=null;for(let n of t){let t=km(n);for(let n of[-9,8]){let a=this._osc(`sawtooth`,t,e,r);a.detune.value=n;let c=this._gain(.032);a.connect(c),c.connect(i),o.push(a,c),s=a}}this._sends(a,.45,0,o),s&&this._done(s,o)}_swBass(e,t,n,r){let i=e+n+.3,a=km(t),o=this._osc(`sawtooth`,a,e,i),s=this._osc(`square`,a*.5,e,i),c=this._filter(`lowpass`,2e3,5);c.frequency.setValueAtTime(2200*r,e),c.frequency.setTargetAtTime(260,e+.005,.07);let l=this._gain(0);l.gain.setValueAtTime(0,e),l.gain.linearRampToValueAtTime(.24*r,e+.004),l.gain.setTargetAtTime(.16*r,e+.01,.1),l.gain.setTargetAtTime(0,e+n,.03);let u=this._gain(.5);o.connect(c),s.connect(u),u.connect(c),c.connect(l),l.connect(this.mix),this._done(o,[o,s,u,c,l])}_swArp(e,t,n,r){let i=e+.45,a=this._osc(`square`,km(t),e,i),o=this._filter(`lowpass`,600+r*3200,3);o.frequency.setTargetAtTime(400,e+.01,.06);let s=this._gain(0);s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(.055*n,e+.003),s.gain.setTargetAtTime(0,e+.01,.06),a.connect(o),o.connect(s),s.connect(this.mix);let c=[a,o,s];this._sends(s,0,.5,c),this._done(a,c)}_swLead(e,t,n,r){let i=e+n+.6,a=km(t),o=this._osc(`sawtooth`,a,e,i),s=this._osc(`square`,a,e,i);s.detune.value=7;let c=this._osc(`sine`,5.6,e,i),l=this._gain(0);l.gain.setValueAtTime(0,e),l.gain.linearRampToValueAtTime(0,e+.18),l.gain.linearRampToValueAtTime(a*.007,e+.45),c.connect(l),l.connect(o.frequency),l.connect(s.frequency);let u=this._filter(`lowpass`,1400,1.5);u.frequency.setValueAtTime(1400,e),u.frequency.linearRampToValueAtTime(3600,e+.04),u.frequency.setTargetAtTime(2400,e+.05,.2);let d=this._gain(0),f=.085*r;d.gain.setValueAtTime(0,e),d.gain.linearRampToValueAtTime(f,e+.015),d.gain.setTargetAtTime(f*.75,e+.02,.15),d.gain.setValueAtTime(f*.75,e+Math.max(.03,n-.02)),d.gain.setTargetAtTime(0,e+Math.max(.03,n-.02),.1);let p=this._gain(.5);o.connect(p),s.connect(p),p.connect(u),u.connect(d),d.connect(this.mix);let m=[o,s,c,l,p,u,d];this._sends(d,.3,.4,m),this._done(o,m)}_makeBossa(e){let t=e.chance(.25),n=t?wm.dorian:wm.major,r=e.pick([5,7,2,0,10,3,9]),i=t?[[[0],[3],[0],[3]],[[0],[0],[6],[6]],[[0],[3],[6],[4]]]:[[[1],[4],[0],[0]],[[0],[5],[1],[4]],[[2],[5],[1],[4]],[[0],[3],[2,5],[1,4]],[[3],[2],[1],[4]],[[0],[1],[2],[1,4]]],a=e.pick(i),o=e.pick(i);o===a&&(o=i[(i.indexOf(a)+1)%i.length]);let{sections:s,bars:c}=zm([{name:`intro`,bars:2,prog:a,layers:`ep shaker`},{name:`A`,bars:8,prog:a,layers:`ep shaker rim kick bass lead`,motif:`A`},{name:`B`,bars:8,prog:o,layers:`ep shaker rim kick walk lead`,motif:`B`},{name:`A`,bars:8,prog:a,layers:`ep shaker rim kick bass lead`,motif:`A`},{name:`outro`,bars:2,prog:[[0]],layers:`ep shaker bass final`}]);return{bpm:e.int(80,90),swing:e.range(.12,.22),scale:n,root:48+r,sections:s,bars:c,comp:e.pick([[[0,3,6,10,13],[2,6,10,12]],[[0,6,10],[3,6,12]],[[0,3,8,11],[2,6,10,14]]]),motifA:Lm(e,{durs:[2,3,4,6,8],weights:[4,4,3,2,1],rest:.25,pickup:.4}),motifB:Lm(e,{durs:[2,3,4,6],weights:[3,3,3,2],rest:.3,pickup:.6}),leadLo:64,leadHi:84}}_bnStep(e,t,n,r,i,a){let o=t.layers,s=e.stepDur,c=this._chordAt(t,a,r),l=a===t.bars-1,u=o.final&&l;if(o.shaker&&!(u&&r>4)){let e=r%4==0?.9:r%4==2?.6:.4;this._bnShaker(i,e)}if(o.kick&&(r===0||r===8||r===6&&n&1)&&this._kick(i,95,48,r===6?.35:.55,.07),o.rim&&(n&1?[3,6,10,12]:[0,3,6,10,13]).indexOf(r)>=0&&this._bnRim(i,r===0?1:.8),o.ep){let t=e.comp[n&1];if(u?r===0:t.indexOf(r)>=0){let t=[c+2,c+4,c+6,c+8].map(t=>Nm(Pm(e,t,12),52,72)).sort((e,t)=>e-t),n=u?s*16*2:r===0||r===8?s*5:s*2.5;this._bnChord(i,t,n,r===0?.9:.7)}}let d=Nm(Pm(e,c,-12),36,50),f=Pm(e,c+4,-12),p=f-d>7?f-12:f;if(o.bass)u?r===0&&this._bnBass(i,d,s*16,1):r===0?this._bnBass(i,d,s*5.5,1):r===6?this._bnBass(i,p,s*1.8,.75):r===8?this._bnBass(i,p,s*5.5,.9):r===14&&this._bnBass(i,d,s*1.8,.7);else if(o.walk&&r%4==0){let o;o=r===0?d:r===4?Nm(Pm(e,c+2,-12),d,d+12):r===8?p<d?p+12:p:Nm(Pm(e,this._chordAt(t,(a+1)%t.bars,0),-12),36,50)+(n&1?1:-1),this._bnBass(i,o,s*3.6,r===0?1:.8)}if(o.lead){let t=e.lead.get(e.pos);t&&this._bnLead(i,t.midi,t.len*s,t.vel)}}_bnShaker(e,t){let n=e+.12,r=this._noise(e,n,1),i=this._filter(`bandpass`,7800,1.2),a=this._gain(0);a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(.07*t,e+.012),a.gain.setTargetAtTime(0,e+.014,.018),r.connect(i),i.connect(a),a.connect(this.mix),this._done(r,[r,i,a])}_bnRim(e,t){let n=e+.1,r=this._noise(e,n,1),i=this._filter(`bandpass`,2100,4),a=this._gain(0);a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(.35*t,e+.001),a.gain.setTargetAtTime(0,e+.002,.012);let o=this._osc(`triangle`,820,e,n),s=this._gain(0);s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(.18*t,e+.001),s.gain.setTargetAtTime(0,e+.002,.01),r.connect(i),i.connect(a),a.connect(this.mix),o.connect(s),s.connect(this.mix);let c=[r,i,a,o,s];this._sends(a,.35,0,c),this._done(r,c)}_bnChord(e,t,n,r){let i=e+n+.8,a=this._gain(0);a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(1,e+.006),a.gain.setTargetAtTime(.55,e+.01,.35),a.gain.setTargetAtTime(0,e+n,.12);let o=this._filter(`lowpass`,3800,.5);a.connect(o),o.connect(this.mix);let s=[a,o],c=[],l=null;for(let n=0;n<t.length;n++){let o=km(t[n]),u=e+n*.006,d=this._osc(`sine`,o,u,i),f=this._osc(`sine`,o,u,i),p=this._gain(0);p.gain.setValueAtTime(o*1.6*r,u),p.gain.setTargetAtTime(o*.15,u+.005,.18),f.connect(p),p.connect(d.frequency);let m=this._osc(`sine`,o*4.02,u,i),h=this._gain(0);h.gain.setValueAtTime(.012*r,u),h.gain.setTargetAtTime(0,u+.003,.05),m.connect(h),h.connect(a);let g=this._gain(.06*r);d.connect(g),g.connect(a),this.wowGain.connect(d.detune),c.push(d.detune),s.push(d,f,p,m,h,g),l=d}this._sends(o,.3,0,s),l&&this._done(l,s,c)}_bnBass(e,t,n,r){let i=e+n+.4,a=km(t),o=this._osc(`sine`,a,e,i),s=this._osc(`triangle`,a,e,i),c=this._gain(.35),l=this._filter(`lowpass`,650,.7),u=this._gain(0);u.gain.setValueAtTime(0,e),u.gain.linearRampToValueAtTime(.42*r,e+.008),u.gain.setTargetAtTime(.26*r,e+.02,.25),u.gain.setTargetAtTime(0,e+n,.05),o.connect(l),s.connect(c),c.connect(l),l.connect(u),u.connect(this.mix),this._done(o,[o,s,c,l,u])}_bnLead(e,t,n,r){let i=e+n+.7,a=km(t),o=this._osc(`sine`,a,e,i),s=this._osc(`triangle`,a*2,e,i),c=this._gain(.12),l=this._osc(`sine`,4.8,e,i),u=this._gain(0);u.gain.setValueAtTime(0,e+.2),u.gain.linearRampToValueAtTime(a*.006,e+.5),l.connect(u),u.connect(o.frequency),u.connect(s.frequency);let d=this._noise(e,i,1),f=this._filter(`bandpass`,a*2,2),p=this._gain(0);p.gain.setValueAtTime(0,e),p.gain.linearRampToValueAtTime(.03*r,e+.03),p.gain.setTargetAtTime(.006*r,e+.05,.1),d.connect(f),f.connect(p);let m=this._gain(0),h=.13*r;m.gain.setValueAtTime(0,e),m.gain.linearRampToValueAtTime(h,e+.05),m.gain.setTargetAtTime(h*.7,e+.06,.3),m.gain.setValueAtTime(h*.7,e+Math.max(.07,n-.03)),m.gain.setTargetAtTime(0,e+Math.max(.07,n-.03),.12),p.gain.setTargetAtTime(0,e+Math.max(.07,n-.03),.05),o.connect(m),s.connect(c),c.connect(m),p.connect(this.mix),m.connect(this.mix),this.wowGain.connect(o.detune);let g=[o,s,c,l,u,d,f,p,m];this._sends(m,.45,.15,g),this._done(o,g,[o.detune])}_makeHouse(e){let t=e.chance(.55),n=t?wm.minor:wm.major,r=e.pick([0,2,5,7,9,10,4]),i=t?[[[0],[5],[2],[6]],[[0],[3],[5],[4]],[[5],[3],[0],[6]],[[0],[6],[5],[6]]]:[[[5],[3],[0],[4]],[[0],[4],[5],[3]],[[3],[4],[5],[5]],[[0],[5],[3],[4]]],a=e.pick(i),o=e.pick(i);o===a&&(o=i[(i.indexOf(a)+1)%i.length]);let{sections:s,bars:c}=zm([{name:`intro`,bars:8,prog:a,layers:`kick hat bassI`},{name:`A`,bars:8,prog:a,layers:`kick hat ohat clap bass pad lead`,motif:`A`},{name:`break`,bars:4,prog:o,layers:`pad lead riser`,motif:`B`},{name:`drop`,bars:8,prog:o,layers:`kick hat ohat clap bass pad lead`,motif:`B`},{name:`outro`,bars:4,prog:a,layers:`kick hat ohat final`}]);return{bpm:e.int(120,124),swing:e.range(0,.08),scale:n,root:48+r,sections:s,bars:c,bassPat:e.pick([[0,12,0],[0,0,12],[12,0,7],[0,7,12]]),motifA:Lm(e,{durs:[1,2,2,3],weights:[3,4,2,3],rest:.35}),motifB:Lm(e,{durs:[1,2,3,4],weights:[2,4,3,1],rest:.3,pickup:.5}),leadLo:67,leadHi:91}}_thStep(e,t,n,r,i,a){let o=t.layers,s=e.stepDur,c=this._chordAt(t,a,r),l=a===t.bars-1;if(o.kick&&r%4==0){a===0&&r===0&&t.name!==`intro`&&this._crash(i,.9);let e=o.final?1-a/t.bars:1;this._kick(i,165,46,.95*e,.11),this._pumpAt(i,.15)}o.hat&&((o.ohat||t.name===`intro`&&a>=4)&&r%4==2?this._hat(i,.8,.06,7e3):r&1&&this._hat(i,.35,.015,9e3)),o.clap&&(r===4||r===12)&&this._thClap(i);let u=Nm(Pm(e,c,-12),33,47);if((o.bass||o.bassI&&a>=4)&&r%4!=0){let t=e.bassPat[r%4-1];this._thBass(i,u+t,s*.85,r%4==2?1:.8)}if(o.pad&&(r===0||r===8)){let t=[c,c+2,c+4,c+6].map(t=>Nm(Pm(e,t,12),55,76));this._thStab(i+s*2,t,s*1.5),r===0&&this._thPad(i,t,s*16)}if(o.riser&&l&&r===0&&this._thRiser(i,s*16),o.lead){let t=e.lead.get(e.pos);t&&this._thPluck(i,t.midi,t.vel)}}_thClap(e){let t=e+.35,n=this._noise(e,t,1),r=this._filter(`bandpass`,1500,1.1),i=this._gain(0);i.gain.setValueAtTime(0,e);for(let t=0;t<3;t++){let n=e+t*.011;i.gain.setValueAtTime(0,n),i.gain.linearRampToValueAtTime(.42,n+.001),i.gain.setTargetAtTime(.05,n+.002,.004)}i.gain.setValueAtTime(.4,e+.034),i.gain.setTargetAtTime(0,e+.035,.05),n.connect(r),r.connect(i),i.connect(this.mix);let a=[n,r,i];this._sends(i,.5,0,a),this._done(n,a)}_thBass(e,t,n,r){let i=e+n+.15,a=km(t),o=this._osc(`sine`,a,e,i),s=this._osc(`sawtooth`,a,e,i),c=this._filter(`lowpass`,700,2);c.frequency.setValueAtTime(900,e),c.frequency.setTargetAtTime(350,e+.005,.05);let l=this._gain(.25),u=this._gain(0);u.gain.setValueAtTime(0,e),u.gain.linearRampToValueAtTime(.3*r,e+.004),u.gain.setTargetAtTime(.2*r,e+.01,.06),u.gain.setTargetAtTime(0,e+n,.02),o.connect(u),s.connect(l),l.connect(c),c.connect(u),u.connect(this.pump),this._done(o,[o,s,c,l,u])}_thPad(e,t,n){let r=e+n+.8,i=this._filter(`lowpass`,1300,.7),a=this._gain(0);a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(1,e+.12),a.gain.setValueAtTime(1,e+n),a.gain.setTargetAtTime(0,e+n,.15),i.connect(a),a.connect(this.pump);let o=[i,a],s=null;for(let n of t){let t=this._osc(`triangle`,km(n),e,r);t.detune.value=(Math.random()-.5)*10;let a=this._gain(.035);t.connect(a),a.connect(i),o.push(t,a),s=t}this._sends(a,.4,0,o),s&&this._done(s,o)}_thStab(e,t,n){let r=e+n+.3,i=this._filter(`lowpass`,2600,1);i.frequency.setTargetAtTime(900,e+.01,.06);let a=this._gain(0);a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(1,e+.004),a.gain.setTargetAtTime(0,e+.01,.07),i.connect(a),a.connect(this.pump);let o=[i,a],s=null;for(let n of t){let t=this._osc(`square`,km(n),e,r),a=this._gain(.018);t.connect(a),a.connect(i),o.push(t,a),s=t}this._sends(a,0,.35,o),s&&this._done(s,o)}_thPluck(e,t,n){let r=e+.9,i=km(t),a=this._osc(`sine`,i,e,r),o=this._osc(`sine`,i*4,e,r),s=this._gain(0);s.gain.setValueAtTime(i*2.2,e),s.gain.setTargetAtTime(0,e+.002,.018),o.connect(s),s.connect(a.frequency);let c=this._osc(`triangle`,i,e,r),l=this._gain(0);l.gain.setValueAtTime(.05*n,e),l.gain.setTargetAtTime(0,e+.002,.05),c.connect(l);let u=this._gain(0);u.gain.setValueAtTime(0,e),u.gain.linearRampToValueAtTime(.16*n,e+.002),u.gain.setTargetAtTime(0,e+.004,.11),a.connect(u),l.connect(u),u.connect(this.mix);let d=[a,o,s,c,l,u];this._sends(u,.3,.45,d),this._done(a,d)}_thRiser(e,t){let n=e+t+.1,r=this._noise(e,n,1),i=this._filter(`bandpass`,400,2.5);i.frequency.setValueAtTime(400,e),i.frequency.exponentialRampToValueAtTime(7e3,e+t);let a=this._gain(0);a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(.12,e+t*.95),a.gain.linearRampToValueAtTime(0,e+t),r.connect(i),i.connect(a),a.connect(this.mix);let o=[r,i,a];this._sends(a,.4,0,o),this._done(r,o)}_jingle(e,t){try{e===0?([57,60,64,69,67].forEach((e,n)=>this._swLead(t+n*.15,e+12,n===4?1:.13,.9)),this._swPad(t+.6,[57,60,64,67],1.6),this._kick(t+.6,140,42,.8,.1),this._swSnare(t+.6,.8)):e===1?([65,69,72,76].forEach((e,n)=>this._bnChord(t+n*.2,[e],.4,.8)),this._bnChord(t+.85,[64,67,69,72],1.6,.8),this._bnBass(t+.85,41,1.4,.9)):([72,76,79,84,79].forEach((e,n)=>this._thPluck(t+n*.12,e,1)),this._kick(t+.6,165,46,.9,.11),this._crash(t+.6,.7),this._thStab(t+.6,[60,64,67,71],.3))}catch{}}_playStatic(e,t){try{let n=e+t+.1,r=this._noise(e,n,.7+Math.random()*.6),i=this._filter(`bandpass`,1500,1.4);i.frequency.setValueAtTime(800+Math.random()*800,e),i.frequency.linearRampToValueAtTime(2600+Math.random()*1500,e+t*.5),i.frequency.linearRampToValueAtTime(1200,e+t);let a=this._gain(0);a.gain.setValueAtTime(0,e),a.gain.linearRampToValueAtTime(.22,e+.02),a.gain.setValueAtTime(.2,e+t-.05),a.gain.linearRampToValueAtTime(0,e+t),r.connect(i),i.connect(a),a.connect(this.staticBus);let o=this._osc(`sine`,2800,e,n);o.frequency.exponentialRampToValueAtTime(900+Math.random()*500,e+t);let s=this._gain(0);s.gain.setValueAtTime(0,e),s.gain.linearRampToValueAtTime(.025,e+.05),s.gain.linearRampToValueAtTime(0,e+t),o.connect(s),s.connect(this.staticBus),this._done(r,[r,i,a,o,s])}catch{}}_maybeDJ(){this._songsSinceVoice++,!this.voiceEnabled||this._songsSinceVoice<this._nextVoiceIn||(this._songsSinceVoice=0,this._nextVoiceIn=Math.random()<.5?2:3,this._voiceTimer&&clearTimeout(this._voiceTimer),this._voiceTimer=setTimeout(()=>{this._voiceTimer=null,this._speak()},1500))}_speak(){if(!(!this.active||!this.voiceEnabled||this.index<0||this.voiceVolume<=.01))try{if(typeof window>`u`||!window.speechSynthesis||window.SpeechSynthesisUtterance===void 0)return;let e=window.speechSynthesis;if(e.speaking||e.pending)return;let t=this.index,n=Dm[t],r=Math.floor(Math.random()*n.length);r===this._lastLine[t]&&(r=(r+1)%n.length),this._lastLine[t]=r;let i=new window.SpeechSynthesisUtterance(n[r]);i.lang=`pt-BR`;try{let t=e.getVoices()||[],n=t.find(e=>/pt[-_]BR/i.test(e.lang))||t.find(e=>/^pt/i.test(e.lang));n&&(i.voice=n)}catch{}i.rate=t===2?1.12:t===1?.95:1.03,i.pitch=t===2?1.1:t===1?.92:1,i.volume=Am(this.voiceVolume,0,1);let a=t;i.onstart=()=>{this._speaking&&this.index===a&&this.active&&this._duckMusic()};let o=()=>{this._speaking=!1,this._unduck()};i.onend=o,i.onerror=o,this._speaking=!0,e.speak(i)}catch{this._speaking=!1,this._unduck()}}_duckMusic(){if(this._ok)try{this.duck.gain.setTargetAtTime(.45,this.ctx.currentTime,.15)}catch{}}_unduck(){if(this._ok)try{this.duck.gain.setTargetAtTime(1,this.ctx.currentTime,.3)}catch{}}},Vm=24,Hm=10,Um=4,Wm=(e,t,n)=>e<t?t:e>n?n:e,Gm=e=>e<0?0:e>1?1:e,Km=(e,t)=>typeof e==`number`&&isFinite(e)?e:t,Q=(e,t)=>e+Math.random()*(t-e),qm={compact:{idle:36,top:160,w:[`sawtooth`,`square`],r:[1,1.006],lv:[.45,.3,.25],drive:2.2,lp0:650,lp1:3200,q:2,am:.25,amR:.5,noise:.12,nf:2400,vol:.2},sedan:{idle:31,top:138,w:[`sawtooth`,`square`],r:[1,.995],lv:[.45,.3,.35],drive:2.6,lp0:560,lp1:2800,q:1.6,am:.22,amR:.5,noise:.08,nf:1800,vol:.2},taxi:{idle:33,top:142,w:[`sawtooth`,`square`],r:[1,1.004],lv:[.45,.32,.3],drive:2.4,lp0:600,lp1:3e3,q:1.6,am:.2,amR:.5,noise:.1,nf:2e3,vol:.2},police:{idle:29,top:150,w:[`sawtooth`,`square`],r:[1,1.008],lv:[.5,.35,.45],drive:3.6,lp0:520,lp1:3400,q:2.2,am:.35,amR:.5,noise:.08,nf:1600,vol:.22},sports:{idle:48,top:280,w:[`sawtooth`,`sawtooth`],r:[1,2.004],lv:[.42,.26,.18],drive:3,lp0:1e3,lp1:6500,q:3,am:.12,amR:1,noise:.1,nf:3600,vol:.19},muscle:{idle:23,top:118,w:[`sawtooth`,`square`],r:[1,1.012],lv:[.55,.4,.65],drive:5,lp0:360,lp1:2200,q:2.6,am:.6,amR:.5,noise:.06,nf:900,vol:.24},pickup:{idle:26,top:122,w:[`sawtooth`,`square`],r:[1,1.01],lv:[.5,.35,.5],drive:4,lp0:420,lp1:2400,q:2,am:.45,amR:.5,noise:.12,nf:1200,vol:.22},van:{idle:22,top:88,w:[`square`,`sawtooth`],r:[1,1.5],lv:[.42,.24,.42],drive:3.4,lp0:450,lp1:1800,q:1.2,am:.42,amR:1,noise:.34,nf:1400,vol:.2},bus:{idle:17,top:66,w:[`square`,`sawtooth`],r:[1,1.5],lv:[.45,.25,.5],drive:3.8,lp0:380,lp1:1500,q:1.1,am:.5,amR:1,noise:.45,nf:1100,vol:.22},bike:{idle:54,top:330,w:[`square`,`square`],r:[1,1.013],lv:[.38,.34,.1],drive:4,lp0:1400,lp1:7e3,q:2,am:.35,amR:1,noise:.15,nf:4e3,vol:.16}},Jm={sports:1,muscle:1,police:1,bike:1,pickup:.5},Ym={downtown:{hum:1,traffic:1,surf:0,gulls:0,birds:.12,crickets:.2,industrial:0,horns:1},commercial:{hum:.8,traffic:.8,surf:0,gulls:.05,birds:.3,crickets:.35,industrial:0,horns:.6},residential:{hum:.45,traffic:.35,surf:0,gulls:0,birds:1,crickets:.9,industrial:0,horns:.15},industrial:{hum:.75,traffic:.4,surf:0,gulls:.15,birds:.08,crickets:.35,industrial:1,horns:.25},beach:{hum:.15,traffic:.1,surf:1,gulls:1,birds:.15,crickets:.55,industrial:0,horns:0},park:{hum:.25,traffic:.15,surf:0,gulls:.1,birds:1,crickets:1,industrial:0,horns:0}},Xm=[`hum`,`traffic`,`surf`,`gulls`,`birds`,`crickets`,`industrial`,`horns`],Zm={clear:0,cloudy:0,fog:0,rain:.6,storm:1},Qm={clear:0,cloudy:.02,fog:.035,rain:.05,storm:.14};function $m(e,t,n,r){e.positionX?(e.positionX.value=t,e.positionY.value=n,e.positionZ.value=r):e.setPosition&&e.setPosition(t,n,r)}function eh(e){let t=1024,n=new Float32Array(t);for(let r=0;r<t;r++){let t=r/1023*2-1;n[r]=(1+e)*t/(1+e*Math.abs(t))}return n}function th(e){return e=(e%24+24)%24,e>=6.5&&e<=18.5?1:e>5.5&&e<6.5?e-5.5:e>18.5&&e<19.5?19.5-e:0}var nh=class{constructor(e,t,n){this.e=e,this.ctx=e.ctx,this.t=this.ctx.currentTime+.004,this.nodes=[],this.srcs=[],this.maxEnd=this.t+.05,this.dead=!1,this.pool=n,this.timer=null,this.out=this.ctx.createGain(),this.out.connect(t),this.nodes.push(this.out)}_reg(e){return this.nodes.push(e),e}osc(e,t,n,r){let i=this.ctx.createOscillator();return i.type=e,i.frequency.setValueAtTime(Math.max(1,t),n),i.start(n),i.stop(r),r>this.maxEnd&&(this.maxEnd=r),this.srcs.push(i),this._reg(i)}noise(e,t,n,r=1){let i=this.ctx.createBufferSource();return i.buffer=e,i.loop=!0,i.playbackRate.value=r,i.start(t,Math.random()*Math.max(0,e.duration-.5)),i.stop(n),n>this.maxEnd&&(this.maxEnd=n),this.srcs.push(i),this._reg(i)}filter(e,t,n=.7){let r=this.ctx.createBiquadFilter();return r.type=e,r.frequency.value=t,r.Q.value=n,this._reg(r)}gain(e=0){let t=this.ctx.createGain();return t.gain.value=e,this._reg(t)}shaper(e){let t=this.ctx.createWaveShaper();return t.curve=this.e._curve(e),this._reg(t)}env(e,t,n,r,i,a=0){return e.setValueAtTime(0,t),e.linearRampToValueAtTime(r,t+n),a>0&&e.setValueAtTime(r,t+n+a),e.setTargetAtTime(0,t+n+a,i),t+n+a+i*7}tone(e,t,n,r,i,a,o,s,c,l,u){let d=n+i+a+o*7,f=this.osc(e,t,n,d);u&&(f.detune.value=u),c&&f.frequency.exponentialRampToValueAtTime(Math.max(1,c),n+(l||i+a+o*2));let p=this.gain(0);return this.env(p.gain,n,i,r,o,a),f.connect(p),p.connect(s||this.out),f}burst(e,t,n,r,i,a,o,s,c=1){let l=t+r+i+a*7,u=this.noise(e,t,l,c),d=u;if(o){let e=this.filter(o[0],o[1],o[2]||.7);o[3]&&(e.frequency.setValueAtTime(o[1],t),e.frequency.exponentialRampToValueAtTime(Math.max(20,o[3]),t+(o[4]||r+i+a*2))),u.connect(e),d=e}let f=this.gain(0);return this.env(f.gain,t,r,n,a,i),d.connect(f),f.connect(s||this.out),f}spatial(e,t,n,r,i){let a=this.ctx.createPanner();a.panningModel=i||`equalpower`,a.distanceModel=`inverse`,a.refDistance=n,a.maxDistance=r,a.rolloffFactor=1,$m(a,Km(e.x,0),Km(e.y,0),Km(e.z,0)),this._reg(a);let o=this.e.sfx;if(this.out.disconnect(),t>35){let e=this.filter(`lowpass`,Wm(18e3*(35/t)**.9,1200,18e3),.5);this.out.connect(e),e.connect(a)}else this.out.connect(a);a.connect(o)}kill(){if(this.dead)return;let e=this.ctx.currentTime;try{this.out.gain.cancelScheduledValues(e),this.out.gain.setValueAtTime(this.out.gain.value,e),this.out.gain.setTargetAtTime(0,e,.012)}catch{}for(let t of this.srcs)try{t.stop(e+.08)}catch{}this.timer&&clearTimeout(this.timer),this.timer=setTimeout(()=>this.dispose(),150)}dispose(){if(this.dead)return;this.dead=!0,this.timer&&clearTimeout(this.timer),this.timer=null;for(let e of this.nodes)try{e.disconnect()}catch{}this.nodes.length=0,this.srcs.length=0;let e=this.pool.indexOf(this);e>=0&&this.pool.splice(e,1)}},rh=class{constructor(){this.ctx=null,this._ready=!1,this._initPromise=null,this._vol={master:.85,sfx:.85,music:.5,ambient:.6},this._paused=!1,this._radioOn=!1,this._stationIndex=0,this._radioOffTimer=null,this._lp={x:0,y:0,z:0},this._lf={x:0,y:0,z:-1},this._voices=[],this._ambVoices=[],this._sirens=new Map,this._curves=new Map,this._gestureHandler=null,this.radio=new Bm(null,null),this._eng=null,this._kind=null,this._gear=null,this._lastThrottle=0,this._inVehicle=!1,this._tireJitter=0,this._prof={};for(let e of Xm)this._prof[e]=Ym.residential[e]}get ready(){return!!(this._ready&&this.ctx&&this.ctx.state!==`closed`)}async init(){return this._initPromise||(this._initPromise=(async()=>{try{let e=typeof window<`u`?window.AudioContext||window.webkitAudioContext:null;if(!e)return!1;let t;try{t=new e({latencyHint:`interactive`})}catch{t=new e}this.ctx=t,this._buildBuffers(),this._buildGraph(),this._buildLoops();let n=!this.radio||this.radio.voiceEnabled;return this.radio=new Bm(t,this._radioIn),this.radio.setVoiceEnabled(n),this.radio.setStation(this._stationIndex),this._ready=!0,this._applyVolumes(!0),this._applyListener(),this._radioOn&&this.setRadioOn(!0),this._paused&&this.setPaused(!0),await this._resume(),this._installGestureResume(),!0}catch(e){return console.warn(`[AudioEngine] init failed; audio disabled`,e),this._ready=!1,this._initPromise=null,!1}})()),this._initPromise}async _resume(){let e=this.ctx;if(e&&e.state===`suspended`)try{await Promise.race([e.resume().catch(()=>{}),new Promise(e=>setTimeout(e,300))])}catch{}}_installGestureResume(){if(typeof window>`u`||this._gestureHandler)return;let e=()=>{this.ctx&&this.ctx.state===`suspended`&&this.ctx.resume().catch(()=>{})};this._gestureHandler=e;try{window.addEventListener(`pointerdown`,e,!0),window.addEventListener(`keydown`,e,!0),window.addEventListener(`touchend`,e,!0)}catch{}}_buildBuffers(){let e=this.ctx,t=e.sampleRate,n=t*3,r=()=>e.createBuffer(1,n,t);this.white=r(),this.pink=r(),this.brown=r();let i=this.white.getChannelData(0),a=this.pink.getChannelData(0),o=this.brown.getChannelData(0),s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0;for(let e=0;e<n;e++){let t=Math.random()*2-1;i[e]=t,s=.99886*s+t*.0555179,c=.99332*c+t*.0750759,l=.969*l+t*.153852,u=.8665*u+t*.3104856,d=.55*d+t*.5329522,f=-.7616*f-t*.016898,a[e]=(s+c+l+u+d+f+p+t*.5362)*.11,p=t*.115926,m=(m+.02*t)/1.02,o[e]=m*3.5}let h=Math.floor(t*.05);for(let e of[i,a,o])for(let t=0;t<h;t++){let r=t/h;e[t]=e[t]*r+e[n-h+t]*(1-r)}this.drops=e.createBuffer(1,t*4,t);let g=this.drops.getChannelData(0);for(let e=0;e<220;e++){let e=Math.floor(Math.random()*(g.length-600)),t=.15+Math.random()*.85,n=.08+Math.random()*.25,r=80+Math.floor(Math.random()*400);for(let i=0;i<r;i++)g[e+i]+=Math.sin(i*n*Math.PI)*t*Math.exp(-i/(r*.25))}}_buildGraph(){let e=this.ctx,t=(t=1)=>{let n=e.createGain();return n.gain.value=t,n};this.limiter=e.createDynamicsCompressor(),this.limiter.threshold.value=-6,this.limiter.knee.value=4,this.limiter.ratio.value=16,this.limiter.attack.value=.002,this.limiter.release.value=.2,this.limiter.connect(e.destination),this.master=t(this._vol.master),this.master.connect(this.limiter),this.sfx=t(this._vol.sfx),this.sfxDuck=t(1),this.sfx.connect(this.sfxDuck),this.sfxDuck.connect(this.master),this.music=t(this._vol.music),this.musicDuck=t(1),this.music.connect(this.musicDuck),this.musicDuck.connect(this.master),this._radioIn=t(0),this._radioIn.connect(this.music),this.ambient=t(this._vol.ambient),this.ambLP=e.createBiquadFilter(),this.ambLP.type=`lowpass`,this.ambLP.frequency.value=18e3,this.ambLP.Q.value=.5,this.ambDuck=t(1),this.ambient.connect(this.ambLP),this.ambLP.connect(this.ambDuck),this.ambDuck.connect(this.master),this.ui=t(.8),this.ui.connect(this.master)}_loopSrc(e){let t=this.ctx.createBufferSource();return t.buffer=e,t.loop=!0,t.start(0,Math.random()*(e.duration-.1)),t}_buildLoops(){let e=this.ctx,t=(t=0)=>{let n=e.createGain();return n.gain.value=t,n},n=(t,n,r=.7)=>{let i=e.createBiquadFilter();return i.type=t,i.frequency.value=n,i.Q.value=r,i},r=(t,n)=>{let r=e.createOscillator();return r.type=t,r.frequency.value=n,r.start(),r},i=this._loopSrc(this.white),a=this._loopSrc(this.pink),o=this._loopSrc(this.brown),s=this._loopSrc(this.drops);this._loopSources=[i,a,o,s];let c={};c.o1=r(`sawtooth`,30),c.o2=r(`square`,30),c.o3=r(`sine`,15),c.g1=t(.45),c.g2=t(.3),c.g3=t(.3),c.mix=t(1),c.am=t(1),c.amLfo=r(`sine`,15),c.amDepth=t(0),c.nBP=n(`bandpass`,1800,1.2),c.nG=t(0),c.shaper=e.createWaveShaper(),c.shaper.oversample=`2x`,c.lp=n(`lowpass`,800,2),c.shift=t(1),c.out=t(0),c.o1.connect(c.g1),c.o2.connect(c.g2),c.o3.connect(c.g3),c.g1.connect(c.mix),c.g2.connect(c.mix),c.g3.connect(c.mix),i.connect(c.nBP),c.nBP.connect(c.nG),c.nG.connect(c.mix),c.mix.connect(c.am),c.amLfo.connect(c.amDepth),c.amDepth.connect(c.am.gain),c.am.connect(c.shaper),c.shaper.connect(c.lp),c.lp.connect(c.shift),c.shift.connect(c.out),c.out.connect(this.sfx),this._eng=c,this._applyKind(`sedan`),this.tireBP1=n(`bandpass`,1500,9),this.tireBP2=n(`bandpass`,2300,12),this.tireG=t(0),i.connect(this.tireBP1),i.connect(this.tireBP2),this.tireBP1.connect(this.tireG),this.tireBP2.connect(this.tireG),this.tireG.connect(this.sfx),this.roadLP=n(`lowpass`,260,.8),this.roadG=t(0),o.connect(this.roadLP),this.roadLP.connect(this.roadG),this.roadG.connect(this.sfx),this.windBP=n(`bandpass`,400,.6),this.windMotionG=t(0),this.windWeatherG=t(0),a.connect(this.windBP),this.windBP.connect(this.windMotionG),this.windMotionG.connect(this.sfx),this.windBP.connect(this.windWeatherG),this.windWeatherG.connect(this.ambient),this.humLP=n(`lowpass`,170,.7),this.humG=t(0),o.connect(this.humLP),this.humLP.connect(this.humG),this.humG.connect(this.ambient),this.indO1=r(`sawtooth`,49),this.indO2=r(`sawtooth`,98.6),this.indLP=n(`lowpass`,220,1),this.indG=t(0),this.indO1.connect(this.indLP),this.indO2.connect(this.indLP),this.indLP.connect(this.indG),this.indG.connect(this.ambient),this.surfLP=n(`lowpass`,550,.6),this.surfBP=n(`bandpass`,2600,.5),this.surfBPG=t(.35),this.surfMod=t(.45),this.surfL1=r(`sine`,.085),this.surfL2=r(`sine`,.131),this.surfL1G=t(.3),this.surfL2G=t(.2),this.surfL1.connect(this.surfL1G),this.surfL1G.connect(this.surfMod.gain),this.surfL2.connect(this.surfL2G),this.surfL2G.connect(this.surfMod.gain),this.surfG=t(0),a.connect(this.surfLP),a.connect(this.surfBP),this.surfLP.connect(this.surfMod),this.surfBP.connect(this.surfBPG),this.surfBPG.connect(this.surfMod),this.surfMod.connect(this.surfG),this.surfG.connect(this.ambient),this.rainHP=n(`highpass`,1800,.5),this.rainLP=n(`lowpass`,9e3,.5),this.rainG=t(0),i.connect(this.rainHP),this.rainHP.connect(this.rainLP),this.rainLP.connect(this.rainG),this.rainG.connect(this.ambient),this.rainBodyLP=n(`lowpass`,1100,.5),this.rainBodyG=t(0),a.connect(this.rainBodyLP),this.rainBodyLP.connect(this.rainBodyG),this.rainBodyG.connect(this.ambient),this.dropsHP=n(`highpass`,900,.5),this.dropsG=t(0),s.connect(this.dropsHP),this.dropsHP.connect(this.dropsG),this.dropsG.connect(this.ambient),this.crickG=t(0),this._crickets=[];for(let[e,n,i]of[[4350,31,1.7],[4820,27,2.3]]){let a=r(`sine`,e),o=t(.5),s=t(.5),c=r(`square`,n),l=t(.5),u=r(`square`,i),d=t(.5);c.connect(l),l.connect(o.gain),u.connect(d),d.connect(s.gain),a.connect(o),o.connect(s),s.connect(this.crickG),this._crickets.push(a,c,u)}this.crickG.connect(this.ambient)}_curve(e){let t=Math.round(e*10),n=this._curves.get(t);return n||(n=eh(e),this._curves.set(t,n)),n}_applyKind(e){let t=qm[e]||qm.sedan;this._kind=e,this._P=t;let n=this._eng;if(!n)return;let r=this.ctx.currentTime;try{n.o1.type=t.w[0],n.o2.type=t.w[1],n.shaper.curve=this._curve(t.drive),n.lp.Q.setTargetAtTime(t.q,r,.05),n.g1.gain.setTargetAtTime(t.lv[0],r,.05),n.g2.gain.setTargetAtTime(t.lv[1],r,.05),n.g3.gain.setTargetAtTime(t.lv[2],r,.05),n.am.gain.setTargetAtTime(1-t.am/2,r,.05),n.amDepth.gain.setTargetAtTime(t.am/2,r,.05),n.nBP.frequency.setTargetAtTime(t.nf,r,.05)}catch{}}setVolumes(e){if(e&&typeof e==`object`){for(let t of[`master`,`sfx`,`music`,`ambient`])typeof e[t]==`number`&&isFinite(e[t])&&(this._vol[t]=Gm(e[t]));this._applyVolumes(!1)}}_applyVolumes(e){if(!this.ready)return;let t=this.ctx.currentTime,n=(n,r)=>{e?n.gain.value=r:n.gain.setTargetAtTime(r,t,.05)},r=e=>e*e*.6+e*.4;n(this.master,r(this._vol.master)),n(this.sfx,r(this._vol.sfx)),n(this.music,r(this._vol.music)),n(this.ambient,r(this._vol.ambient));try{this.radio.setVoiceVolume(Gm(this._vol.master*this._vol.music*1.4))}catch{}}setPaused(e){if(this._paused=!!e,!this.ready)return;let t=this.ctx.currentTime,n=this._paused?1e-4:1,r=this._paused?.06:.15;for(let e of[this.sfxDuck,this.musicDuck,this.ambDuck])e.gain.cancelScheduledValues(t),e.gain.setTargetAtTime(n,t,r);for(let e of[this._eng.out.gain,this.tireG.gain,this.roadG.gain,this.windMotionG.gain])e._lv=void 0;this._paused?(this._eng.out.gain.setTargetAtTime(0,t,.05),this.tireG.gain.setTargetAtTime(0,t,.05),this.roadG.gain.setTargetAtTime(0,t,.05),this.windMotionG.gain.setTargetAtTime(0,t,.05),this.radio.stopVoice(),this.radio.setActive(!1)):this._radioOn&&this._stationIndex>=0&&this.radio.setActive(!0)}setListener(e,t){if(e&&(this._lp.x=Km(e.x,this._lp.x),this._lp.y=Km(e.y,this._lp.y),this._lp.z=Km(e.z,this._lp.z)),t){let e=Km(t.x,0),n=Km(t.y,0),r=Km(t.z,-1),i=Math.hypot(e,n,r);i>1e-6&&(e/=i,n/=i,r/=i,this._lf.x=e,this._lf.y=n,this._lf.z=r)}this._applyListener()}_applyListener(){if(!this.ready)return;let e=this.ctx.listener,t=this._lp,n=this._lf;try{e.positionX?(e.positionX.value=t.x,e.positionY.value=t.y,e.positionZ.value=t.z,e.forwardX.value=n.x,e.forwardY.value=n.y,e.forwardZ.value=n.z,e.upX.value=0,e.upY.value=1,e.upZ.value=0):(e.setPosition&&e.setPosition(t.x,t.y,t.z),e.setOrientation&&e.setOrientation(n.x,n.y,n.z,0,1,0))}catch{}}_dist(e){let t=Km(e.x,0)-this._lp.x,n=Km(e.y,0)-this._lp.y,r=Km(e.z,0)-this._lp.z;return Math.sqrt(t*t+n*n+r*r)}_canPlay(){return this.ready&&this.ctx.state===`running`}update(e,t){if(this.ready&&this.ctx.state===`running`)try{e=Wm(Km(e,.016),0,.1),t=t||{};let n=this.ctx.currentTime;if(this._updateSirens(e,n),this.radio.update(),this._paused)return;this._updateVehicle(e,t,n),this._updateAmbient(e,t,n)}catch(e){this._warned||(this._warned=!0,console.warn(`[AudioEngine] update error`,e))}}_set(e,t,n,r){e._lv!==void 0&&Math.abs(e._lv-t)<Math.max(1e-4,Math.abs(t)*.004)||(e._lv=t,e.setTargetAtTime(t,n,r))}_updateVehicle(e,t,n){let r=this._eng,i=!!t.inVehicle,a=typeof t.vehicleKind==`string`?t.vehicleKind:`sedan`;i&&a!==this._kind&&this._applyKind(a);let o=this._P,s=Gm(Km(t.rpm,0)),c=Gm(Km(t.throttle,0)),l=Math.abs(Km(t.speed,0)),u=Gm(Km(t.slip,0)),d=Km(t.gear,1),f=o.idle+(o.top-o.idle)*s;this._set(r.o1.frequency,f*o.r[0],n,.05),this._set(r.o2.frequency,f*o.r[1],n,.05),this._set(r.o3.frequency,f*.5,n,.05),this._set(r.amLfo.frequency,f*o.amR,n,.05),this._set(r.lp.frequency,o.lp0+(o.lp1-o.lp0)*(.35*s+.65*c),n,.06),this._set(r.nG.gain,o.noise*(.3+.7*c),n,.08);let p=i?o.vol*(.5+.5*c)*(.85+.25*s):0;this._set(r.out.gain,p,n,i?.08:.35),i&&this._inVehicle&&this._gear!==null&&d!==this._gear&&d>0&&c>.2&&(r.shift.gain.cancelScheduledValues(n),r.shift.gain.setTargetAtTime(.3,n,.015),r.shift.gain.setTargetAtTime(1,n+.1,.07)),i&&Jm[a]&&this._lastThrottle>.6&&c<.15&&s>.45&&Math.random()<Jm[a]&&this._pops(n,a===`bike`?3:5),this._gear=d,this._lastThrottle=c,this._inVehicle=i,this._tireJitter+=(Math.random()-.5)*.4,this._tireJitter*=.9;let m=i?u*Gm(l/8)*.55:0;if(this._set(this.tireG.gain,m,n,m>.01?.04:.08),m>.001){let e=1350+u*500+this._tireJitter*300;this.tireBP1.frequency.setTargetAtTime(e,n,.03),this.tireBP2.frequency.setTargetAtTime(e*1.58,n,.03)}this._set(this.roadG.gain,i?Gm(l/40)*.22:0,n,.15);let h=Gm(l/55);this._set(this.windMotionG.gain,h*h*(i?.16:.3),n,.2),this._set(this.windBP.frequency,300+l*22,n,.2)}_pops(e,t){if(!this._canPlay())return;let n=this._voice(this.sfx,this._voices),r=n.t+.03;for(let e=0;e<t;e++)r+=Q(.03,.11),n.burst(this.white,r,Q(.12,.3),.001,.003,Q(.008,.02),[`lowpass`,Q(700,1500),1]),n.tone(`sine`,Q(70,110),r,.15,.001,0,.015);this._finish(n)}_updateAmbient(e,t,n){let r=Ym[t.areaType]||Ym.residential,i=1-Math.exp(-e/1.2),a=this._prof;for(let e of Xm)a[e]+=(r[e]-a[e])*i;let o=th(Km(t.timeOfDay,12)),s=1-o,c=t.weather||`clear`,l=Zm[c]||0,u=c===`cloudy`||c===`fog`?.6:1,d=!!t.inVehicle;this._set(this.ambLP.frequency,d?1800:18e3,n,.3),this._set(this.humG.gain,a.hum*(.55+.45*o)*.32,n,.8),this._set(this.indG.gain,a.industrial*.035,n,.8),this._set(this.surfG.gain,a.surf*.45,n,.8),this._set(this.crickG.gain,a.crickets*s*(1-l)*.022,n,1.2),this._set(this.rainG.gain,l*.16,n,1),this._set(this.rainBodyG.gain,l*.22,n,1),this._set(this.dropsG.gain,l*(d?.5:.28),n,1),this._set(this.rainLP.frequency,d?3200:9e3,n,.3),this._set(this.windWeatherG.gain,Qm[c]||0,n,1.5);let f=t=>Math.random()<t*e;f(a.traffic*(.25+.15*o))&&this._ambTraffic(),f(a.horns*.03*(.5+.5*o))&&this._ambHorn(),f(a.gulls*o*(1-l)*.14)&&this._ambGull(),f(a.birds*o*(1-l*.9)*u*.4)&&this._ambBird(),f(a.industrial*.1)&&this._ambClank(),c===`storm`&&f(1/16)&&this._ambThunder()}_voice(e,t){return new nh(this,e,t||this._voices)}_finish(e){let t=e.pool;t.push(e);let n=t===this._ambVoices?Hm:Vm;for(;t.length>n;)t.shift().kill();let r=Math.max(50,(e.maxEnd-this.ctx.currentTime+.25)*1e3);return e.timer=setTimeout(()=>e.dispose(),r),e}_brass(e,t,n,r,i,a=2600,o=0,s){let c=.12,l=n+.03+r+c*7,u=e.filter(`lowpass`,300,2);u.frequency.setValueAtTime(300,n),u.frequency.linearRampToValueAtTime(a,n+.06),u.frequency.setTargetAtTime(a*.55,n+.07,.25);let d=e.gain(0);e.env(d.gain,n,.03,i,c,r),u.connect(d),d.connect(s||e.out);for(let[i,a,s,c]of[[`sawtooth`,1,-8,.5],[`sawtooth`,1,8,.5],[`square`,.5,0,.25]]){let d=e.osc(i,t*a,n,l);d.detune.value=s,o&&(d.frequency.setValueAtTime(t*a,n+.15),d.frequency.exponentialRampToValueAtTime(o*a,n+r+.2));let f=e.gain(c);d.connect(f),f.connect(u)}}playUI(e){if(this._canPlay())try{let t=this._voice(this.ui,this._voices),n=t.t;switch(e){case`hover`:t.tone(`sine`,1500,n,.045,.002,0,.012);break;case`click`:t.tone(`triangle`,950,n,.12,.001,0,.018,null,650,.03),t.burst(this.white,n,.05,.001,0,.004,[`highpass`,4e3]);break;case`confirm`:t.tone(`triangle`,783.99,n,.12,.003,.03,.05),t.tone(`triangle`,1174.66,n+.075,.12,.003,.05,.08),t.tone(`sine`,2349.3,n+.075,.03,.003,.02,.06);break;case`back`:t.tone(`triangle`,1174.66,n,.1,.003,.03,.05),t.tone(`triangle`,783.99,n+.075,.1,.003,.04,.07);break;case`money`:t.burst(this.white,n,.12,.002,.01,.025,[`highpass`,5e3]),t.tone(`sine`,140,n,.15,.002,0,.03,null,70,.05);for(let[e,r]of[[2637,.06],[3520,.13]]){let i=t.tone(`sine`,e,n+r,.07,.002,0,.14),a=t.osc(`sine`,e*1.41,n+r,n+r+1),o=t.gain(e*.6);o.gain.setTargetAtTime(0,n+r,.08),a.connect(o),o.connect(i.frequency)}for(let e=0;e<6;e++)t.tone(`sine`,Q(3800,6500),n+.16+e*Q(.025,.05),.02,.001,0,.03);break;case`mission_start`:t.tone(`sine`,70,n,.35,.005,.05,.3,null,38,.5),t.burst(this.pink,n,.12,.45,0,.08,[`bandpass`,300,1.2,3e3,.45]),[293.66,349.23,440].forEach((e,r)=>this._brass(t,e,n+.12+r*.11,.04,.07,3e3)),this._brass(t,220,n+.5,.45,.05,1800),this._brass(t,329.63,n+.5,.45,.045,1800);break;case`mission_pass`:{[523.25,659.25,783.99,1046.5].forEach((e,r)=>this._brass(t,e,n+r*.11,.06,.075,3400));let e=n+.47;for(let n of[261.63,329.63,392,523.25,659.25])this._brass(t,n,e,1,.05,2800);t.tone(`sawtooth`,130.81,e,.08,.02,1,.15),t.tone(`sine`,130.81,e,.18,.01,1,.2),t.tone(`sine`,120,e,.4,.002,0,.09,null,45,.15),t.burst(this.white,e,.09,.002,0,.45,[`highpass`,6e3]),[2093,2637,3136,4186,3136,4186].forEach((n,r)=>t.tone(`sine`,n,e+.08+r*.07,.025,.002,0,.06));break}case`mission_fail`:{[392,311.13,261.63].forEach((e,r)=>this._brass(t,e,n+r*.22,.12,.07,1600));let e=n+.7;for(let n of[130.81,155.56,196,261.63])this._brass(t,n,e,.9,.05,1300,n*.94);t.tone(`sine`,65,e,.3,.005,.4,.3,null,40,1.2);break}case`checkpoint`:{let e=t.filter(`lowpass`,4500,.7);e.connect(t.out),t.tone(`square`,1318.5,n,.06,.002,.04,.05,e),t.tone(`square`,1975.5,n+.08,.06,.002,.06,.1,e),t.tone(`sine`,2637,n+.08,.04,.002,.06,.12);break}case`pickup`:[880,1108.73,1318.51].forEach((e,r)=>t.tone(`triangle`,e,n+r*.05,.12,.002,.01,.05)),t.tone(`sine`,2637,n+.1,.03,.002,0,.08);break;case`wanted_up`:{let e=t.filter(`lowpass`,2200,1);e.connect(t.out),t.tone(`sawtooth`,440,n,.07,.003,.08,.05,e),t.tone(`sawtooth`,466.16,n,.07,.003,.08,.05,e),t.tone(`sawtooth`,587.33,n+.15,.07,.003,.12,.08,e),t.tone(`sawtooth`,622.25,n+.15,.07,.003,.12,.08,e),t.tone(`sine`,90,n,.3,.002,0,.08,null,45,.15);break}case`wanted_down`:t.tone(`sine`,880,n,.1,.005,.05,.06,null,698.46,.1),t.tone(`sine`,659.25,n+.14,.1,.005,.08,.1,null,523.25,.18);break;case`phone`:{let e=t.filter(`lowpass`,3200,.7);e.connect(t.out);for(let r of[0,.5]){let i=n+r,a=t.osc(`square`,1320,i,i+.42);for(let e=0;e<9;e++)a.frequency.setValueAtTime(e&1?1660:1320,i+e*.04);let o=t.gain(0);t.env(o.gain,i,.005,.06,.02,.34),a.connect(o),o.connect(e)}break}case`error`:{let e=t.filter(`lowpass`,1200,1);e.connect(t.out),t.tone(`square`,155,n,.1,.003,.07,.02,e),t.tone(`square`,147,n+.13,.1,.003,.1,.03,e);break}case`typewriter`:t.burst(this.white,n,.14,.001,0,.005,[`bandpass`,Q(3e3,4200),2]),t.tone(`square`,Q(900,1300),n,.02,.001,0,.004);break;case`stunt`:{t.burst(this.pink,n,.3,.12,0,.08,[`bandpass`,300,1.2,2400,.16]);let e=n+.14;for(let n of[523.25,659.25,783.99,1046.5])this._brass(t,n,e,.22,.05,3200);[1568,2093,2637,3136].forEach((n,r)=>t.tone(`sine`,n,e+.05+r*.05,.03,.002,0,.05));break}default:t.tone(`sine`,1e3,n,.04,.002,0,.015)}this._finish(t)}catch(t){console.warn(`[AudioEngine] playUI error`,e,t)}}playAt(e,t,n={}){if(this._canPlay())try{n=n||{};let r=Wm(Km(n.pitch,1),.25,4),i=Gm(Km(n.volume,1));if(i<=.001)return;let a=e===`explosion`,o=a||e.startsWith(`gunshot`)||e===`impact_car`||e===`horn`,s=a?18:o?8:5,c=a?600:o?400:300,l=0;if(t&&(l=this._dist(t),l>c||!o&&l>80))return;let u=this._voice(this.sfx,this._voices);t&&u.spatial(t,l,s,c,o?`HRTF`:`equalpower`),u.out.gain.value=i;let d=u.t,f=this.white,p=this.brown,m=this.pink;switch(e){case`gunshot_pistol`:{let e=u.shaper(3);e.connect(u.out),u.burst(f,d,.8,8e-4,.004,.02,[`highpass`,1400*r],e),u.burst(f,d,.65,.001,.008,.045,[`lowpass`,4e3*r,.8,700,.12],e),u.tone(`sine`,170*r,d,.8,.001,.004,.04,e,50,.08),u.burst(f,d+.02,.12,.01,0,.18,[`lowpass`,900*r],u.out);break}case`gunshot_smg`:{let e=u.shaper(2.5);e.connect(u.out),u.burst(f,d,.6,8e-4,.003,.014,[`highpass`,1800*r],e),u.burst(f,d,.5,.001,.004,.03,[`lowpass`,5e3*r,.8,900,.08],e),u.tone(`sine`,220*r,d,.55,.001,.003,.025,e,70,.05),u.burst(f,d+.015,.08,.008,0,.09,[`lowpass`,1200*r],u.out);break}case`gunshot_shotgun`:{let e=u.shaper(4);e.connect(u.out),u.burst(f,d,.9,.001,.006,.03,[`highpass`,900*r],e),u.burst(f,d,.85,.001,.02,.1,[`lowpass`,2500*r,.8,300,.25],e),u.tone(`sine`,120*r,d,1,.001,.01,.09,e,38,.18),u.burst(p,d+.03,.3,.02,0,.35,[`lowpass`,700*r],u.out);break}case`punch`:u.tone(`sine`,140*r*Q(.9,1.1),d,.7,.001,0,.045,null,55,.08),u.burst(f,d,.4,.001,0,.018,[`lowpass`,1600*r]);break;case`impact_car`:{let e=u.shaper(2.5);e.connect(u.out),u.tone(`sine`,85*r,d,.9,.002,.01,.12,e,32,.25),u.burst(f,d,.6,.002,.01,.08,[`bandpass`,900*r,.7,400,.3],e);let t=u.filter(`lowpass`,3500,.7);t.connect(u.out);for(let e of[233,347,529,811,1187])u.tone(Math.random()<.5?`square`:`triangle`,e*r*Q(.92,1.08),d+Q(0,.02),.05,.001,0,Q(.06,.2),t);let n=u.noise(f,d,d+.45,1),a=u.filter(`highpass`,1500,.7),o=u.gain(0),s=d;for(o.gain.setValueAtTime(0,s);s<d+.35;)s+=Q(.006,.025),o.gain.setValueAtTime(Math.random()*.35*(1-(s-d)/.4),s);if(o.gain.setTargetAtTime(0,s,.01),n.connect(a),a.connect(o),o.connect(u.out),i>.7)for(let e=0;e<5;e++)u.tone(`sine`,Q(3e3,7e3),d+Q(.02,.25),.04,.001,0,.04);break}case`impact_light`:u.tone(`sine`,120*r,d,.55,.002,0,.05,null,60,.1),u.burst(f,d,.3,.001,0,.03,[`bandpass`,1200*r,.8]),u.tone(`triangle`,420*r*Q(.9,1.1),d,.05,.001,0,.06),u.tone(`triangle`,690*r*Q(.9,1.1),d,.04,.001,0,.05);break;case`explosion`:{let e=u.shaper(3);e.connect(u.out),u.tone(`sine`,75*r,d,1,.003,.05,.45,e,26,.7),u.burst(p,d,1,.005,.1,.55,[`lowpass`,1200*r,.7,110,1.4],e,.6),u.burst(f,d,.7,.001,.01,.05,[`highpass`,700]),u.burst(m,d+.05,.35,.05,.2,.6,[`lowpass`,500],u.out,.7);let t=u.noise(f,d+.15,d+2.6,1),n=u.filter(`highpass`,2200,.7),i=u.gain(0),a=d+.15;for(i.gain.setValueAtTime(0,a);a<d+2.3;){let e=(a-d)/2.3;a+=Q(.008,.02+e*.12),i.gain.setValueAtTime(Math.random()<.6?Math.random()*.25*(1-e):0,a)}i.gain.setTargetAtTime(0,a,.02),t.connect(n),n.connect(i),i.connect(u.out);break}case`footstep`:{let e=r*Q(.85,1.15);u.burst(f,d,Q(.22,.34),.002,0,Q(.018,.03),[`lowpass`,Q(600,1300)*e,1]),u.tone(`sine`,Q(80,110)*e,d,.22,.002,0,.02,null,50,.04);break}case`glass`:u.burst(f,d,.45,.001,.01,.06,[`highpass`,4e3*r]);for(let e=0;e<9;e++)u.tone(`sine`,Q(2500,7500)*r,d+Q(0,.3),Q(.05,.12),.001,0,Q(.03,.1));u.burst(f,d+.05,.12,.02,.1,.1,[`bandpass`,6e3*r,1.5]);break;case`horn`:{let e=u.filter(`lowpass`,2200,2),t=u.shaper(2);e.connect(t),t.connect(u.out),u.tone(`sawtooth`,392*r,d,.17,.01,.38,.025,e),u.tone(`sawtooth`,494*r,d,.15,.01,.38,.025,e),u.tone(`square`,392*r,d,.05,.01,.38,.025,e,null,0,6);break}case`door`:u.tone(`sine`,105*r,d,.7,.002,0,.05,null,52,.1),u.burst(f,d,.45,.001,.005,.035,[`lowpass`,900*r]),u.burst(f,d+.03,.35,.001,0,.007,[`bandpass`,3400*r,3]),u.tone(`triangle`,610*r,d+.03,.04,.001,0,.05);break;case`jump_land`:u.tone(`sine`,90*r,d,.55,.002,0,.06,null,45,.1),u.burst(f,d,.35,.002,.01,.05,[`lowpass`,1300*r]),u.burst(f,d+.01,.1,.005,.02,.04,[`highpass`,3e3]);break;case`splash`:u.burst(f,d,.6,.005,.05,.22,[`bandpass`,2200*r,.8,380,.6]),u.burst(p,d,.4,.005,.02,.12,[`lowpass`,500]);for(let e=0;e<6;e++){let e=Q(400,1200)*r;u.tone(`sine`,e,d+Q(.05,.65),.06,.002,0,.025,null,e*1.8,.05)}break;case`reload`:u.burst(f,d,.45,.001,0,.007,[`bandpass`,3e3*r,4]),u.tone(`square`,1800*r,d,.06,.001,0,.004),u.burst(f,d+.08,.14,.02,.08,.04,[`bandpass`,1500*r,2,2600,.15]),u.burst(f,d+.32,.55,.001,0,.009,[`bandpass`,2500*r,3]),u.tone(`sine`,300*r,d+.32,.2,.001,0,.02,null,150,.04);break;case`empty_click`:u.burst(f,d,.4,.001,0,.004,[`bandpass`,4e3*r,5]),u.tone(`square`,2500*r,d,.06,.001,0,.003);break;case`coin`:u.tone(`triangle`,1567.98*r,d,.16,.002,.03,.06),u.tone(`triangle`,2093*r,d+.07,.16,.002,.05,.12),u.tone(`sine`,4186*r,d+.07,.04,.002,0,.08);break;case`whoosh`:{let e=u.noise(m,d,d+.6,1),t=u.filter(`bandpass`,300,1.2);t.frequency.setValueAtTime(300*r,d),t.frequency.exponentialRampToValueAtTime(1800*r,d+.15),t.frequency.exponentialRampToValueAtTime(500*r,d+.4);let n=u.gain(0);n.gain.setValueAtTime(0,d),n.gain.linearRampToValueAtTime(.5,d+.15),n.gain.setTargetAtTime(0,d+.16,.08),e.connect(t),t.connect(n),n.connect(u.out);break}default:u.tone(`sine`,400*r,d,.2,.002,0,.03)}this._finish(u)}catch(t){console.warn(`[AudioEngine] playAt error`,e,t)}}_ambVoice(e){let t=this._voice(this.ambient,this._ambVoices);if(this.ctx.createStereoPanner){let n=this.ctx.createStereoPanner();n.pan.value=Wm(e,-1,1),t.nodes.push(n),t.out.disconnect(),t.out.connect(n),n.connect(this.ambient),t.panner=n}return t}_ambTraffic(){let e=Math.random()<.5?-1:1,t=this._ambVoice(-e*.9),n=t.t,r=Q(1.8,3.4),i=n+r*Q(.4,.6),a=Q(.06,.15);t.panner&&(t.panner.pan.setValueAtTime(-e*.9,n),t.panner.pan.linearRampToValueAtTime(e*.9,n+r));let o=t.noise(this.pink,n,n+r+.1,1),s=t.filter(`bandpass`,250,.7);s.frequency.setValueAtTime(250,n),s.frequency.linearRampToValueAtTime(Q(600,900),i),s.frequency.linearRampToValueAtTime(280,n+r);let c=t.gain(0);c.gain.setValueAtTime(0,n),c.gain.linearRampToValueAtTime(a,i),c.gain.linearRampToValueAtTime(0,n+r),o.connect(s),s.connect(c),c.connect(t.out);let l=Q(55,95),u=t.osc(`sawtooth`,l*1.05,n,n+r+.1);u.frequency.setValueAtTime(l*1.05,i-.2),u.frequency.linearRampToValueAtTime(l*.93,i+.2);let d=t.filter(`lowpass`,280,1),f=t.gain(0);f.gain.setValueAtTime(0,n),f.gain.linearRampToValueAtTime(a*.5,i),f.gain.linearRampToValueAtTime(0,n+r),u.connect(d),d.connect(f),f.connect(t.out),this._finish(t)}_ambHorn(){let e=this._ambVoice(Q(-.9,.9)),t=e.t,n=e.filter(`lowpass`,1100,1);n.connect(e.out);let r=Q(330,470),i=Math.random()<.4?.12:Q(.25,.6);e.tone(`sawtooth`,r,t,.035,.01,i,.03,n),e.tone(`sawtooth`,r*1.26,t,.03,.01,i,.03,n),i<.2&&(e.tone(`sawtooth`,r,t+.2,.035,.01,i,.03,n),e.tone(`sawtooth`,r*1.26,t+.2,.03,.01,i,.03,n)),this._finish(e)}_ambGull(){let e=this._ambVoice(Q(-.8,.8)),t=e.filter(`bandpass`,1700,1.5);t.connect(e.out);let n=e.t,r=Math.floor(Q(2,5)),i=Q(.85,1.15),a=e.osc(`triangle`,900*i,n,n+r*.4+.5),o=e.gain(0);a.connect(o),o.connect(t);for(let e=0;e<r;e++){let t=1-e*.06;a.frequency.setValueAtTime(900*i*t,n),a.frequency.exponentialRampToValueAtTime(1750*i*t,n+.06),a.frequency.exponentialRampToValueAtTime(1150*i*t,n+.28),o.gain.setValueAtTime(0,n),o.gain.linearRampToValueAtTime(.06,n+.04),o.gain.setTargetAtTime(0,n+.18,.05),n+=Q(.3,.42)}this._finish(e)}_ambBird(){let e=this._ambVoice(Q(-.9,.9)),t=e.t,n=Math.floor(Q(3,9)),r=e.osc(`sine`,3e3,t,t+n*.12+.3),i=e.gain(0);r.connect(i),i.connect(e.out);let a=Q(2400,4200),o=Math.random()<.5;for(let e=0;e<n;e++){let e=Q(.04,.08),n=a*Q(.9,1.1),s=o?n*Q(1.2,1.6):n*Q(.6,.85);r.frequency.setValueAtTime(n,t),r.frequency.exponentialRampToValueAtTime(s,t+e),i.gain.setValueAtTime(0,t),i.gain.linearRampToValueAtTime(.03,t+.008),i.gain.setTargetAtTime(0,t+e*.7,.01),t+=e+Q(.02,.06)}this._finish(e)}_ambClank(){let e=this._ambVoice(Q(-.9,.9)),t=e.t,n=e.filter(`lowpass`,2500,.7);n.connect(e.out);for(let r of[Q(280,340),Q(470,560),Q(780,920)])e.tone(`triangle`,r,t,.03,.001,0,Q(.08,.25),n);e.burst(this.white,t,.05,.001,0,.015,[`highpass`,2e3],n),this._finish(e)}_ambThunder(){let e=this._ambVoice(Q(-.6,.6)),t=Math.random()<.35,n=e.t+(t?0:Q(.2,1.5)),r=Q(3.5,6);t&&e.burst(this.white,n,.3,.002,.02,.08,[`highpass`,1500]);let i=e.noise(this.brown,n,n+r+.5,Q(.5,.8)),a=e.filter(`lowpass`,t?900:500,.8);a.frequency.setValueAtTime(t?900:500,n),a.frequency.exponentialRampToValueAtTime(90,n+r);let o=e.shaper(2),s=e.gain(0),c=t?.7:.4;s.gain.setValueAtTime(0,n),s.gain.linearRampToValueAtTime(c,n+(t?.03:.4));let l=n+.4;for(;l<n+r*.7;)s.gain.linearRampToValueAtTime(c*Q(.35,1)*(1-(l-n)/r),l),l+=Q(.2,.6);s.gain.setTargetAtTime(0,l,r*.15),i.connect(a),a.connect(o),o.connect(s),s.connect(e.out),this._finish(e)}setSiren(e,t){if(this.ready)try{let n=this._sirens.get(e);if(!t){n&&this._removeSiren(e,n);return}let r=n;if(!r){if(this._sirens.size>=Um)return;r=this._createSiren(),this._sirens.set(e,r)}$m(r.panner,Km(t.x,0),Km(t.y,0),Km(t.z,0))}catch(e){console.warn(`[AudioEngine] setSiren error`,e)}}stopAllSirens(){for(let[e,t]of this._sirens)this._removeSiren(e,t)}_createSiren(){let e=this.ctx,t=e.currentTime,n=Q(920,1e3),r=e.createOscillator();r.type=`square`,r.frequency.value=n;let i=e.createOscillator();i.type=`sawtooth`,i.frequency.value=n,i.detune.value=18;let a=e.createOscillator();a.type=`triangle`,a.frequency.value=.22;let o=e.createGain();o.gain.value=360,a.connect(o),o.connect(r.frequency),o.connect(i.frequency);let s=e.createGain();s.gain.value=.5;let c=e.createGain();c.gain.value=.35;let l=e.createBiquadFilter();l.type=`bandpass`,l.frequency.value=1400,l.Q.value=.7;let u=e.createGain();u.gain.value=0,u.gain.setTargetAtTime(.2,t,.08);let d=e.createPanner();return d.panningModel=`HRTF`,d.distanceModel=`inverse`,d.refDistance=12,d.maxDistance=400,d.rolloffFactor=1,r.connect(s),i.connect(c),s.connect(l),c.connect(l),l.connect(u),u.connect(d),d.connect(this.sfx),r.start(),i.start(),a.start(),{o1:r,o2:i,lfo:a,lfoG:o,out:u,panner:d,nodes:[r,i,a,o,s,c,l,u,d],mode:0,timer:Q(3,6),base:n}}_removeSiren(e,t){this._sirens.delete(e);try{let e=this.ctx.currentTime;t.out.gain.cancelScheduledValues(e),t.out.gain.setTargetAtTime(0,e,.05);for(let n of[t.o1,t.o2,t.lfo])try{n.stop(e+.35)}catch{}setTimeout(()=>{for(let e of t.nodes)try{e.disconnect()}catch{}},500)}catch{}}_updateSirens(e,t){if(this._sirens.size)for(let n of this._sirens.values())n.timer-=e,n.timer<=0&&(n.mode=+!n.mode,n.timer=n.mode?Q(2.5,4):Q(4,7),n.lfo.frequency.setTargetAtTime(n.mode?3.3:.22,t,.04),n.lfoG.gain.setTargetAtTime(n.mode?320:360,t,.04))}setRadioOn(e){if(this._radioOn=!!e,this.ready)try{let e=this.ctx.currentTime,t=this._radioIn.gain;t.cancelScheduledValues(e),t.setValueAtTime(t.value,e),t.linearRampToValueAtTime(+!!this._radioOn,e+.5),this._radioOffTimer&&(clearTimeout(this._radioOffTimer),this._radioOffTimer=null),this._radioOn?this._paused||this.radio.setActive(!0):(this.radio.stopVoice(),this._radioOffTimer=setTimeout(()=>{this._radioOffTimer=null,this._radioOn||this.radio.setActive(!1)},600))}catch(e){console.warn(`[AudioEngine] setRadioOn error`,e)}}nextStation(){let e=this.radio.stations.length,t=this._stationIndex;return this._tune(t<0?0:t+1>=e?-1:t+1)}prevStation(){let e=this.radio.stations.length,t=this._stationIndex;return this._tune(t<0?e-1:t-1)}setStation(e){return this._tune(e)}_tune(e){this._stationIndex=e;try{this.radio.setStation(e),this.ready&&e>=0&&this._radioOn&&!this._paused&&this.radio.setActive(!0)}catch(e){console.warn(`[AudioEngine] station error`,e)}return this.stationName}get stationName(){return this.radio?this.radio.stationName:`Rádio Desligado`}get stationIndex(){return this._stationIndex}setVoiceEnabled(e){try{this.radio.setVoiceEnabled(e)}catch{}}dispose(){try{this.stopAllSirens(),this.radio.dispose();for(let e of this._voices.slice())e.dispose();for(let e of this._ambVoices.slice())e.dispose();this._gestureHandler&&typeof window<`u`&&(window.removeEventListener(`pointerdown`,this._gestureHandler,!0),window.removeEventListener(`keydown`,this._gestureHandler,!0),window.removeEventListener(`touchend`,this._gestureHandler,!0)),this.ctx&&this.ctx.close()}catch{}this._ready=!1}},$=e=>document.getElementById(e),ih={R:`#2f4a33`,C:`#4a4541`,D:`#3b3f4a`,I:`#4a4033`,K:`#3d4148`,P:`#2c5a2e`,H:`#5a5045`,L:`#5c5240`},ah=class{constructor(e){this.game=e,this.root=$(`hud`),this.mm=$(`minimap`),this.mctx=this.mm.getContext(`2d`),this.notes=[],this.moneyShown=0,this.mapCanvas=this.renderMapImage(1024),this.promptEl=$(`prompt`),this.dialogState=null,window.addEventListener(`keydown`,e=>{this.dialogState&&(e.code===`Space`||e.code===`Enter`)&&(this.dialogState.skip=!0)})}show(e){this.root.style.display=e?`block`:`none`}renderMapImage(e){let t=document.createElement(`canvas`);t.width=t.height=e;let n=t.getContext(`2d`),r=-750,i=e/1500,a=e=>(e-r)*i,o=e=>(e-r)*i;n.fillStyle=`#1b4f72`,n.fillRect(0,0,e,e),n.fillStyle=`#3b5d36`,n.fillRect(0,0,a(516),o(516)),n.fillStyle=`#d8c58e`,n.fillRect(a(qd),o(508),a(560)-a(qd),o(560)-o(508)),n.fillRect(a(508),0,a(560)-a(508),o(560)),n.fillStyle=`#6b6b6b`,n.fillRect(a(Pd-60),o(508),a(qd)-a(Pd-60),o(540)-o(508));for(let e=0;e<10;e++)for(let t=0;t<10;t++)n.fillStyle=ih[Vd(t,e)]||`#444`,n.fillRect(a(X(t)+8),o(X(e)+8),84*i,84*i);n.fillStyle=`#d9d9d9`;for(let e=0;e<=10;e++)n.fillRect(a(X(e)-8),o(Pd-8),16*i,(500-Pd+16)*i),n.fillRect(a(Pd-8),o(X(e)-8),(500-Pd+16)*i,16*i);return n.fillStyle=`#8b6b4a`,n.fillRect(a(Jd.x-Jd.w/2),o(Jd.z0),Jd.w*i,(Jd.z1-Jd.z0)*i),this.mapK=i,this.mapO=r,this.mapS=e,t}w2m(e,t){return[(e-this.mapO)*this.mapK,(t-this.mapO)*this.mapK]}update(e){let t=this.game,n=t.player;$(`hp-fill`).style.width=Y(n.health/n.maxHealth,0,1)*100+`%`,$(`ar-fill`).style.width=Y(n.armor/100,0,1)*100+`%`,$(`ar-bar`).style.opacity=n.armor>0?1:.25;let r=t.economy.money;this.moneyShown+=(r-this.moneyShown)*Math.min(1,e*6),Math.abs(r-this.moneyShown)<1&&(this.moneyShown=r),$(`money`).textContent=_d(this.moneyShown);let i=t.police.wanted,a=$(`stars`),o=``;for(let e=0;e<5;e++)o+=`<span class="star ${e<i?`on`:``} ${e<i&&!t.police.seen?`blink`:``}">★</span>`;a._h!==o&&(a.innerHTML=o,a._h=o);let s=op[n.weapon],c=n.weapons[n.weapon],l=s.melee?`<span class="wname">${s.name}</span>`:`<span class="wname">${s.name}</span><span class="ammo">${c.clip}<small>/${c.ammo}</small></span>${n.reloadT>0?`<span class="reload">recarregando…</span>`:``}`;$(`weapon`)._h!==l&&($(`weapon`).innerHTML=l,$(`weapon`)._h=l),$(`weapon`).style.display=n.vehicle?`none`:`flex`,$(`clock`).textContent=t.env.timeString();let u=Ud(n.position.x,n.position.z);u!==this.lastArea&&(this.lastArea=u,this.areaToast(u));let d=n.vehicle;if($(`speedo`).style.display=d?`block`:`none`,d){let e=Math.round(d.speed*3.6);$(`spd-num`).textContent=e;let t=Y(e/260,0,1);$(`spd-arc`).style.strokeDashoffset=283-t*212,$(`spd-gear`).textContent=d.forwardSpeed<-.5?`R`:d.speed<.5?`N`:d.gear,$(`spd-health`).style.width=Y(d.health/d.maxHealth,0,1)*100+`%`,$(`spd-nitro`).style.width=(d.upg.nitro?d.nitro*100:0)+`%`,$(`spd-name`).textContent=d.spec.name}let f=!n.vehicle&&(n.aiming||n.weapon!==`fists`)&&n.state===`foot`;$(`crosshair`).style.opacity=f?n.aiming?1:.45:0,this.drawMinimap(),this.notes=this.notes.filter(t=>(t.t-=e,t.t<=0?(t.el.classList.add(`out`),setTimeout(()=>t.el.remove(),400),!1):!0)),this.hitT>0&&(this.hitT-=e,this.hitT<=0&&$(`hitmarker`).classList.remove(`show`)),this.bossV&&($(`boss-fill`).style.width=Y(this.bossV.health/this.bossV.maxHealth,0,1)*100+`%`),$(`damage-vignette`).style.opacity=Math.max(this.dmgFlash||0,n.health<30?.35+Math.sin(performance.now()/300)*.1:0),this.dmgFlash=Math.max(0,(this.dmgFlash||0)-e*1.5),t.settings.data.showFps&&($(`fps`).textContent=`${t.fps.toFixed(0)} FPS · ${t.renderer.info.render.calls} draws`),$(`fps`).style.display=t.settings.data.showFps?`block`:`none`}drawMinimap(){let e=this.game,t=this.mctx,n=this.mm.width,r=e.player,i=r.position,a=e.settings.data.minimapRotate,o=e.player.cam.yaw+Math.PI,s=r.vehicle?1.1+Y(r.vehicle.speed/40,0,1)*.8:1.1,c=this.mapK/s*2.2*(n/200);t.save(),t.clearRect(0,0,n,n),t.beginPath(),t.arc(n/2,n/2,n/2-2,0,Math.PI*2),t.clip(),t.fillStyle=`#1b4f72`,t.fillRect(0,0,n,n),t.translate(n/2,n/2),a&&t.rotate(o+Math.PI);let l=c/this.mapK,[u,d]=this.w2m(i.x,i.z);if(t.scale(l,l),t.translate(-u,-d),t.drawImage(this.mapCanvas,0,0),e.police.wanted>0){let[n,r]=this.w2m(e.police.lastSeen.x,e.police.lastSeen.z);t.fillStyle=`rgba(${Math.sin(performance.now()/150)>0?`255,40,40`:`40,80,255`},0.18)`,t.beginPath(),t.arc(n,r,e.police.searchRadius*this.mapK,0,7),t.fill()}let f=this.routeTarget();if(f){let n=e.vehicles.roads.routeNodes(e.vehicles.roads.nearestNode(i.x,i.z),e.vehicles.roads.nearestNode(f.x,f.z));t.strokeStyle=f.color||`#ffd23f`,t.lineWidth=3.2/l,t.lineJoin=`round`,t.globalAlpha=.9,t.beginPath(),t.moveTo(...this.w2m(i.x,i.z));for(let[e,r]of n)t.lineTo(...this.w2m(X(e),X(r)));t.lineTo(...this.w2m(f.x,f.z)),t.stroke(),t.globalAlpha=1}t.restore();let p=(e,t)=>{let r=(e-i.x)*c,s=(t-i.z)*c;if(a){let e=o+Math.PI,t=Math.cos(e),n=Math.sin(e),i=r*t-s*n,a=r*n+s*t;r=i,s=a}return[n/2+r,n/2+s]},m=n/2-10,h=(e,r,i,a=null,o=6,s=!0)=>{let[c,l]=p(e,r),u=c-n/2,d=l-n/2,f=Math.hypot(u,d);if(f>m){if(!s)return;c=n/2+u/f*m,l=n/2+d/f*m}t.fillStyle=i,t.strokeStyle=`#000`,t.lineWidth=2,t.beginPath(),t.arc(c,l,o,0,7),t.fill(),t.stroke(),a&&(t.fillStyle=`#000`,t.font=`bold ${o*1.4}px sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(a,c,l+.5))};for(let e of[`safehouse`,`oficina`,`hospital`,`police`,`arsenal`]){let t=Yd[e];h(t.x,t.z,t.color,{safehouse:`⌂`,oficina:`O`,hospital:`H`,police:`P`,arsenal:`A`}[e],6,!1)}for(let t of e.markers.list)t.visible&&(t.blip===`mission`?h(t.x,t.z,`#ffd23f`,t.iconText||`M`,8):t.blip===`objective`?h(t.x,t.z,t.color,null,6):t.blip===`job`?h(t.x,t.z,t.color,`$`,6,!1):t.blip===`property`&&h(t.x,t.z,`#38bdf8`,`$`,5,!1));this.waypoint&&h(this.waypoint.x,this.waypoint.z,`#e879f9`,`✦`,7);for(let t of e.police.cars)h(t.pos.x,t.pos.z,Math.sin(performance.now()/120)>0?`#ef4444`:`#3b82f6`,null,4,!1);for(let t of e.peds.list)t.kind!==`cop`&&t.kind!==`gang`||t.state!==`combat`||t.dead||h(t.h.pos.x,t.h.pos.z,t.kind===`cop`?`#60a5fa`:`#ef4444`,null,3,!1);for(let t of e.vehicles.list)(t.bossCar||t.racer)&&h(t.pos.x,t.pos.z,`#ef4444`,null,5);t.save(),t.translate(n/2,n/2);let g=r.vehicle?r.vehicle.yaw:r.human.yaw;if(t.rotate(a?o-g:Math.PI-g),t.fillStyle=`#fff`,t.strokeStyle=`#000`,t.lineWidth=2,t.beginPath(),t.moveTo(0,-9),t.lineTo(6,7),t.lineTo(0,3),t.lineTo(-6,7),t.closePath(),t.fill(),t.stroke(),t.restore(),a){let[e,r]=p(i.x,i.z-1e3),a=e-n/2,o=r-n/2,s=Math.hypot(a,o);t.fillStyle=`#fff`,t.font=`bold 13px sans-serif`,t.textAlign=`center`,t.fillText(`N`,n/2+a/s*(m+2),n/2+o/s*(m+2)+4)}}routeTarget(){if(this.waypoint)return this.waypoint;for(let e of this.game.markers.list)if(e.blip===`objective`&&e.visible)return e;return null}notify(e,t=2.5){let n=document.createElement(`div`);n.className=`note`,n.innerHTML=e,$(`notes`).appendChild(n),this.notes.push({el:n,t}),this.notes.length>4&&this.notes.shift().el.remove()}hint(e,t=6){let n=$(`hint`);n.innerHTML=e,n.classList.add(`show`),clearTimeout(this._hintT),this._hintT=setTimeout(()=>n.classList.remove(`show`),t*1e3)}prompt(e){e!==this._prompt&&(this._prompt=e,this.promptEl.innerHTML=e||``,this.promptEl.classList.toggle(`show`,!!e))}objective(e){let t=$(`objective`);e?t._h!==e&&(t._h=e,t.innerHTML=e,t.classList.add(`show`)):(t.classList.remove(`show`),t._h=null)}timer(e,t){let n=$(`mtimer`);if(e==null){n.style.display=`none`;return}n.style.display=`block`;let r=Math.max(0,e);n.innerHTML=`${t||`Tempo`} <b>${Math.floor(r/60)}:${String(Math.floor(r%60)).padStart(2,`0`)}</b>`,n.classList.toggle(`urgent`,r<15)}areaToast(e){let t=$(`area`);t.textContent=e,t.classList.remove(`show`),t.offsetWidth,t.classList.add(`show`)}radio(e){let t=$(`radio`);t.textContent=`📻 `+e,t.classList.remove(`show`),t.offsetWidth,t.classList.add(`show`)}crime(e){this.notify(`<span class="crime">⚠ ${e}</span>`,2.5)}wantedFlash(){let e=$(`stars`);e.classList.remove(`flash`),e.offsetWidth,e.classList.add(`flash`)}flashDamage(e){this.dmgFlash=Math.min(.8,(this.dmgFlash||0)+e/30)}hitmarker(e){let t=$(`hitmarker`);t.classList.add(`show`),t.classList.toggle(`kill`,!!e),this.hitT=.15}big(e,t=1){let n=$(`bigtext`);n.textContent=e,n.classList.remove(`show`),n.offsetWidth,n.classList.add(`show`),clearTimeout(this._bigT),this._bigT=setTimeout(()=>n.classList.remove(`show`),t*1e3)}drift(e,t){let n=$(`drift`);e?(n.classList.add(`show`),n.innerHTML=`DRIFT <b>${e}</b> <span>x${t.toFixed(1)}</span>`):n.classList.remove(`show`)}stunt(e,t,n,r){let i=$(`stunt`);i.innerHTML=`<div class="st-title">${e}</div><div class="st-row">${t.toFixed(2)}s no ar · ${n.toFixed(0)} m</div><div class="st-cash">+${_d(r)}</div>`,i.classList.remove(`show`),i.offsetWidth,i.classList.add(`show`)}bossBar(e,t){this.bossV=e,$(`boss`).style.display=e?`block`:`none`,e&&($(`boss-name`).textContent=t)}missionStart(e,t){let n=$(`mstart`);n.innerHTML=`<div class="ms-k">MISSÃO</div><div class="ms-t">${e}</div><div class="ms-d">${t||``}</div>`,n.classList.remove(`show`),n.offsetWidth,n.classList.add(`show`)}missionPassed(e,t){let n=$(`mresult`);n.className=`pass`,n.innerHTML=`<div class="mr-k">MISSÃO CONCLUÍDA</div><div class="mr-t">${e}</div><div class="mr-r">+${_d(t)}</div>`,n.offsetWidth,n.classList.add(`show`),setTimeout(()=>n.classList.remove(`show`),4200)}missionFailed(e,t){let n=$(`mresult`);n.className=`fail`,n.innerHTML=`<div class="mr-k">MISSÃO FALHOU</div><div class="mr-t">${e}</div><div class="mr-d">${t}</div>`,n.offsetWidth,n.classList.add(`show`),setTimeout(()=>n.classList.remove(`show`),4200)}dialog(e,t){let n=this.game;return new Promise(r=>{let i=$(`dialog`);document.body.classList.add(`cinematic`),n.cutscene=!0;let a=0,o={skip:!1,close:()=>{s()}};this.dialogState=o;let s=()=>{this.dialogState=null,i.classList.remove(`show`),document.body.classList.remove(`cinematic`),n.cutscene=!1,r()},c=()=>{if(t&&t.aborted||a>=e.length)return s();let r=e[a++];i.innerHTML=`<span class="who">${r.who}</span><span class="txt"></span><span class="skip">ESPAÇO ▸</span>`,i.classList.add(`show`);let l=i.querySelector(`.txt`),u=0;o.skip=!1;let d=r.text,f=()=>{if(t&&t.aborted)return s();if(o.skip?(l.textContent=d,u=d.length,o.skip=!1):(u+=2,l.textContent=d.slice(0,u),u%6==0&&n.audio.playUI(`typewriter`)),u<d.length)setTimeout(f,22);else{let e=1200+d.length*38,t=0,n=()=>{o.skip||t>=e?(o.skip=!1,c()):(t+=50,setTimeout(n,50))};n()}};f()};c()})}dialogClose(){this.dialogState&&this.dialogState.close()}},oh={uniforms:{tDiffuse:{value:null},uTime:{value:0},uNight:{value:0},uVig:{value:.32},uSat:{value:1.12},uGrain:{value:.018},uDamage:{value:0},uAberr:{value:.0012}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }`,fragmentShader:`
    uniform sampler2D tDiffuse; uniform float uTime; uniform float uNight; uniform float uVig; uniform float uSat; uniform float uGrain; uniform float uDamage; uniform float uAberr;
    varying vec2 vUv;
    float h(vec2 p){ return fract(sin(dot(p, vec2(12.9898,78.233))) * 43758.5453); }
    void main(){
      vec2 d = vUv - 0.5;
      float r2 = dot(d,d);
      vec2 off = d * uAberr * (1.0 + r2 * 6.0);
      vec3 c;
      c.r = texture2D(tDiffuse, vUv + off).r;
      c.g = texture2D(tDiffuse, vUv).g;
      c.b = texture2D(tDiffuse, vUv - off).b;
      // grade: warm highlights, teal shadows (stronger at night: neon noir)
      float l = dot(c, vec3(0.299,0.587,0.114));
      vec3 shadowTint = mix(vec3(0.96,1.0,1.06), vec3(0.85,0.95,1.18), uNight);
      vec3 hiTint = mix(vec3(1.06,1.0,0.92), vec3(1.08,0.95,1.05), uNight);
      c *= mix(shadowTint, hiTint, smoothstep(0.1, 0.8, l));
      c = mix(vec3(l), c, uSat);
      c = (c - 0.5) * 1.05 + 0.5;
      // damage desaturation + red edge
      c = mix(c, vec3(l) * vec3(1.0,0.4,0.4), uDamage * smoothstep(0.1, 0.5, r2) );
      c *= 1.0 - uVig * smoothstep(0.15, 0.75, r2 * 1.6);
      c += (h(vUv * 800.0 + uTime) - 0.5) * uGrain;
      gl_FragColor = vec4(max(c, 0.0), 1.0);
    }`},sh=class{constructor(e,t=()=>{}){this.canvas=e,this.onProgress=t,this.settings=new sd,this.input=new nd(e),this.audio=new rh,this.stats={playTime:0,missions:0,kills:0,distance:0,cars:0,maxWanted:0,busted:0,wasted:0},this.unlocks={},this.news={items:[`Bem-vindo a Porto Solara: sol, mar e muita confusão.`],push:e=>{this.news.items.unshift(e),this.news.items.length=Math.min(this.news.items.length,12),this.ui?.newsTicker()}},this.economy={money:800,add:e=>{this.economy.money+=e},spend:e=>this.economy.money<e?!1:(this.economy.money-=e,!0)},this.paused=!0,this.started=!1,this.cutscene=!1,this.fps=60,this.fpsAcc=0,this.fpsN=0,this.timeScale=1,this.lastDay=null}async init(){let e=this.settings.data,t=new Vu({canvas:this.canvas,antialias:!1,powerPreference:`high-performance`,stencil:!1});t.setPixelRatio(Math.min(window.devicePixelRatio,2)*e.renderScale*.75),t.setSize(window.innerWidth,window.innerHeight),t.toneMapping=4,t.toneMappingExposure=1.05,t.outputColorSpace=Je,t.shadowMap.enabled=!0,t.shadowMap.type=1,this.renderer=t,this.scene=new An,this.camera=new rs(70,window.innerWidth/window.innerHeight,.3,2600),this.camera.position.set(0,50,100),await this.tick(`Gerando texturas procedurais…`,.05),this.textures=Sd(),await this.tick(`Construindo Porto Solara…`,.1),this.city=new yf(this.scene,this.textures),this.city.build(e=>this.onProgress(e*.7,`Construindo Porto Solara…`)),await this.tick(`Calculando colisões…`,.72),this.world=new Mf(this.city.colliders),await this.tick(`Acendendo o céu…`,.76),this.env=new Hf(t,this.scene,this.camera),this.env.onThunder=()=>this.audio.playAt?.(`explosion`,this.camera.position.clone().add(new H(200,100,0)),{volume:.5,pitch:.4}),this.buildWater(),await this.tick(`Povoando as ruas…`,.82),this.fx=new Zp(this.scene,this.textures),this.humans=new ap(this.scene,170),this.markers=new cm(this.scene),this.player=new up(this),this.vehicles=new Wp(this),this.peds=new gp(this),this.combat=new tm(this),this.police=new rm(this),this.missions=new vm(this),this.activities=new xm(this),this.hud=new ah(this),await this.tick(`Pós-processamento…`,.9),this.setupPost(),this.headlight=new as(0xfff1d6,0,55,.5,.6,1.4),this.headlight.castShadow=!1,this.scene.add(this.headlight,this.headlight.target),this.lampLights=[];for(let e=0;e<4;e++){let e=new ss(0xffc27a,0,22,1.6);this.scene.add(e),this.lampLights.push(e)}this.lampTimer=0,window.addEventListener(`resize`,()=>this.resize()),this.applySettings(),await this.tick(`Compilando shaders…`,.95),this.player.spawn(Yd.safehouse.x,Yd.safehouse.z-4,Math.PI),this.renderer.compile(this.scene,this.camera),this.onProgress(1,`Pronto`),this.loop=this.loop.bind(this),requestAnimationFrame(this.loop)}tick(e,t){return this.onProgress(t,e),new Promise(e=>setTimeout(e,16))}buildWater(){let e=new ao(4e3,4e3,1,1).rotateX(-Math.PI/2),t=new xo({color:940664,roughness:.08,metalness:.15,normalMap:this.textures.waterN,transparent:!0,opacity:.88});t.normalScale.set(.5,.5),this.textures.waterN.repeat.set(220,220),t.onBeforeCompile=e=>{e.uniforms.uTime=ef.uTime,e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
uniform float uTime;`).replace(`#include <normal_fragment_maps>`,`
          vec3 mapN = texture2D( normalMap, vNormalMapUv + vec2(uTime*0.004, uTime*0.0027) ).xyz * 2.0 - 1.0;
          vec3 mapN2 = texture2D( normalMap, vNormalMapUv * 0.37 - vec2(uTime*0.0021, -uTime*0.0035) ).xyz * 2.0 - 1.0;
          mapN = normalize(mapN + mapN2);
          mapN.xy *= normalScale;
          normal = normalize( tbn * mapN );`)};let n=new qr(e,t);n.position.y=Fd,n.receiveShadow=!0,this.scene.add(n),this.water=n}setupPost(){let e=this.renderer,t=e.getDrawingBufferSize(new V),n=new Wt(t.x,t.y,{type:D,samples:4});this.composer=new Xu(e,n),this.composer.addPass(new Zu(this.scene,this.camera)),this.bloom=new $u(new V(t.x/2,t.y/2),.55,.5,.85),this.composer.addPass(this.bloom),this.grade=new qu(oh),this.composer.addPass(this.grade),this.composer.addPass(new td)}applySettings(){let e=this.settings.data;this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.5)*e.renderScale*(this.dynScale??1)),this.renderer.shadowMap.enabled=e.shadows>0,this.env.setShadowQuality(e.shadows),this.scene.traverse(e=>{e.material&&e.isMesh&&(Array.isArray(e.material)?e.material:[e.material]).forEach(e=>e.needsUpdate=!0)}),this.bloom.enabled=e.bloom,this.grade.enabled=e.post,this.camera.far=e.drawDistance+600,this.camera.updateProjectionMatrix(),this.envFarBase=e.drawDistance,this.input.sensitivity=e.sensitivity,this.input.invertY=e.invertY,this.audio.setVolumes({master:e.master,sfx:e.sfx,music:e.music,ambient:e.ambient}),this.audio.setVoiceEnabled?.(e.djVoice),this.resize()}autoResolution(){let e=this.settings.data;if(!e.autoRes||this.paused||!this.started)return;let t=Math.min(window.devicePixelRatio,1.5)*e.renderScale;if(this.dynScale=this.dynScale??1,this.fpsHist=(this.fpsHist||[]).concat(this.fps).slice(-4),this.fpsHist.length<4)return;let n=this.fpsHist.reduce((e,t)=>e+t,0)/4,r=this.dynScale;n<45&&r>.55?r=Math.max(.55,r-.1):n>58&&r<1&&(r=Math.min(1,r+.05)),r!==this.dynScale&&(this.dynScale=r,this.fpsHist=[],this.renderer.setPixelRatio(t*r),this.resize())}resize(){let e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.composer&&(this.composer.setPixelRatio(this.renderer.getPixelRatio()),this.composer.setSize(e,t)),this.fx?.setScale(t*this.renderer.getPixelRatio())}newGame(){cd.clear(),this.economy.money=800,this.missions.done.clear(),this.activities.found.clear(),this.activities.owned.clear(),this.activities.jumps.clear(),this.unlocks={},this.player.weapons={fists:{ammo:1/0,clip:1/0}},this.player.weapon=`fists`,this.player.armor=0,this.env.hour=17.2,this.player.spawn(Yd.safehouse.x,Yd.safehouse.z-4,Math.PI),this.spawnGarageCar(),this.started=!0,this.populateWorld(),this.activities.init(),this.missions.refreshGivers(),setTimeout(()=>this.missions.start(pm[0]),1200)}continueGame(){let e=cd.load();if(!e)return this.newGame();this.economy.money=e.money,this.missions.done=new Set(e.done||[]),this.activities.found=new Set(e.found||[]),this.activities.owned=new Set(e.owned||[]),this.activities.jumps=new Set(e.jumps||[]),this.unlocks=e.unlocks||{},this.stats=Object.assign(this.stats,e.stats||{}),this.player.weapons=e.weapons||{fists:{}};for(let e in this.player.weapons)e===`fists`&&(this.player.weapons[e]={ammo:1/0,clip:1/0});this.player.armor=e.armor||0,this.env.hour=e.hour??10,this.garage=e.garage||null,this.player.spawn(Yd.safehouse.x,Yd.safehouse.z-4,Math.PI),this.spawnGarageCar(),this.started=!0,this.populateWorld(),this.activities.init(),this.missions.refreshGivers(),this.hud.notify(`Jogo carregado.`,2),this.missions.done.has(`m1`)||setTimeout(()=>this.missions.start(pm[0]),1200)}save(){let e={};for(let t in this.player.weapons)t!==`fists`&&(e[t]={...this.player.weapons[t]});cd.write({v:1,money:this.economy.money,done:[...this.missions.done],found:[...this.activities.found],owned:[...this.activities.owned],jumps:[...this.activities.jumps],unlocks:this.unlocks,stats:this.stats,weapons:e,armor:this.player.armor,hour:this.env.hour,garage:this.garage||null,time:Date.now()})&&this.hud.notify(`💾 Jogo salvo`,1.5)}spawnGarageCar(){this.garageCar&&this.vehicles.list.includes(this.garageCar)&&this.vehicles.remove(this.garageCar);let e=this.garage||{type:`muscle`,color:`#d62828`,upg:{}},t=this.vehicles.create(e.type,e.color,Yd.garage.x+4,Yd.garage.z+2,Math.PI/2,`parked`);if(Object.assign(t.upg,e.upg||{}),t.owned=!0,t.persistent=!0,this.garageCar=t,this.unlocks.goldCar&&!this.goldCar){let e=this.vehicles.create(`sports`,`#d4af37`,Yd.garage.x+4,Yd.garage.z+9,Math.PI/2,`parked`);e.paintMat.metalness=1,e.paintMat.roughness=.15,e.owned=!0,e.persistent=!0,e.upg.engine=3,e.upg.handling=2,e.upg.nitro=1,this.goldCar=e}}populateWorld(){let e=this.player.position;this.vehicles.populate(e.x,e.z),this.peds.populate(e.x,e.z,Math.round(this.peds.target*this.settings.data.density*.7))}setPaused(e){this.paused=e,this.audio.setPaused(e),this.input.enabled=!e,e&&this.input.exitLock()}onVehicleExploded(e){if(this.combat.explosion(e.localToWorld(0,1,0),9,110,e.lastHitBy===`player`?`player`:null),(e.lastHitBy===`player`||e.isPlayer)&&this.police.reportCrime(`explosion`,e.pos),e.isPolice&&e.lastHitBy===`player`&&this.police.reportCrime(`killCop`,e.pos),e.driver&&!e.isPlayer){let t=e.driver;e.driver=null,this.humans.remove(t)}e.isPlayer&&this.player.damage(999,`explosion`),this.news.push(`Explosão de veículo assusta moradores em ${ch(e.pos)}.`)}onVehicleCollision(e,t,n){let r=this.player.vehicle;if(!r||e!==r&&t!==r)return;let i=e===r?t:e;i.isPolice&&n>4&&this.police.reportCrime(`hitCop`,i.pos)}onPlayerHitPed(e,t){e.kind===`civ`&&this.police.reportCrime(`hitPed`,e.h.pos),e.kind===`cop`&&this.police.reportCrime(`assaultCop`,e.h.pos),this.peds.panic(e.h.pos,25,1)}onPedKilled(e){if(this.stats.kills=(this.stats.kills||0)+1,Math.random()<.5){let e=10+Math.floor(Math.random()*40);this.economy.add(e)}e.kind===`gang`&&Math.random()<.6&&this.player.giveWeapon(Math.random()<.5?`pistol`:`smg`,12)}onEnterVehicle(e){e.counted||(e.counted=!0,this.stats.cars=(this.stats.cars||0)+1)}onExitVehicle(){}onStuntLanding(e,t){t>.9&&this.activities.stunt(e,t)}onPlayerDeath(){this.player.state!==`dead`&&(this.player.state=`dead`,this.player.deadT=0,this.stats.wasted=(this.stats.wasted||0)+1,this.missions.cancel(`Você apagou.`),this.ui.overlay(`APAGOU`,`Hospital Santa Luz cobrou $`+Math.min(1e3,Math.floor(this.economy.money*.1))+` pelo atendimento.`),setTimeout(()=>this.respawn(`hospital`),4200))}onBusted(){(this.player.state===`foot`||this.player.state===`vehicle`)&&(this.player.vehicle&&this.player.exitVehicle(!0),this.player.state=`busted`,this.player.deadT=0,this.stats.busted=(this.stats.busted||0)+1,this.missions.cancel(`Você foi detido.`),this.ui.overlay(`DETIDO`,`A fiança custou $`+Math.min(1500,Math.floor(this.economy.money*.1))+`. Suas armas foram apreendidas.`),setTimeout(()=>this.respawn(`police`),4200))}respawn(e){let t=Math.min(e===`police`?1500:1e3,Math.floor(this.economy.money*.1));this.economy.money-=t,e===`police`&&(this.player.weapons={fists:{ammo:1/0,clip:1/0}}),e===`police`&&(this.player.weapon=`fists`),this.police.clear();let n=Yd[e];this.player.spawn(n.x,n.z+(e===`hospital`?6:-6),0),this.player.human.downT=0,this.player.invuln=3,this.populateWorld(),this.env.hour=(this.env.hour+6)%24,this.ui.overlay(null)}onWantedCleared(){this.economy.add(0)}loop(){requestAnimationFrame(this.loop);let e=performance.now(),t=this.lastNow?(e-this.lastNow)/1e3:.016;this.lastNow=e;let n=Math.min(t,.05);this.fpsAcc+=t,this.fpsN++,this.fpsAcc>.5&&(this.fps=this.fpsN/this.fpsAcc,this.fpsAcc=0,this.fpsN=0,this.autoResolution()),!this.paused&&this.started?(n*=this.timeScale,this.update(n)):this.menuCam&&(this.menuCam(n),ef.uTime.value+=n,this.env.update(n*.4,this.camera.position),this.city.update(n,ef.uNight.value),this.vehicles.update(n*1e-4+0)),this.render(n),this.input.endFrame()}simulate(e,t=1/30){let n=Math.round(e/t);for(let e=0;e<n;e++)this.update(t),this.input.endFrame()}update(e){ef.uTime.value+=e,this.stats.playTime+=e;let t=this.player;!this.cutscene&&!t.frozen?t.update(e):(t.input=null,t.vehicle?(t.vehicle.input.throttle=0,t.vehicle.input.steer=0,t.vehicle.input.handbrake=!0):(t.human.mode=`idle`,t.human.speed=0),t.cam.update(e,t,this.input.consumeMouse())),t.recoverT>0&&(t.recoverT-=e,t.human.downT=Y(t.recoverT,0,1));let n=t.lastPos||t.position.clone();this.stats.distance+=Math.min(5,n.distanceTo(t.position)),t.lastPos=t.position.clone(),this.env.update(e,t.position),this.lastHour!==void 0&&this.lastHour<8&&this.env.hour>=8&&this.env.hour<9&&this.activities.dailyIncome(),this.lastHour=this.env.hour,this.city.update(e,ef.uNight.value),this.vehicles.update(e),this.peds.update(e),this.police.update(e),this.combat.update(e),this.missions.update(e),this.activities.update(e),this.markers.update(e),this.fx.update(e,this.scene.fog),this.humans.update(e,this.camera.position),this.updateLights(e),this.updateShopsAndPOIs(),this.updateAudio(e),this.hud.update(e),this.ui.update(e)}updateLights(e){let t=ef.uNight.value,n=this.player.vehicle;if(n&&t>.3&&n.state!==`wreck`){this.headlight.intensity=45*t;let e=n.localToWorld(0,.8,n.L/2);this.headlight.position.copy(e),this.headlight.target.position.copy(n.localToWorld(0,-1.5,n.L/2+18))}else this.headlight.intensity=0;if(this.lampTimer-=e,this.lampTimer<0){this.lampTimer=.5;let e=this.player.position;this.city.lamps.map(t=>({l:t,d:(t.x-e.x)**2+(t.z-e.z)**2})).sort((e,t)=>e.d-t.d).slice(0,this.lampLights.length).forEach((e,t)=>{this.lampLights[t].position.set(e.l.x,6.6,e.l.z)})}for(let e of this.lampLights)e.intensity=t*60;this.water.material.roughness=.08+this.env.cur.rain*.2}updateShopsAndPOIs(){let e=this.player,t=e.position;if(this.missions.active||e.state===`dead`)return;let n=(e,n=3)=>Math.hypot(t.x-e.x,t.z-e.z)<n,r=null;if(!e.vehicle&&n(Yd.safehouse))r=`Pressione <b>E</b> para entrar no <b>esconderijo</b> (salvar / dormir)`,this.input.hit(`KeyE`)&&this.ui.openSafehouse();else if(e.vehicle&&n(Yd.garage,6)&&e.vehicle.state!==`wreck`){if(r=`Pressione <b>E</b> para guardar este carro na <b>garagem</b>`,this.input.hit(`KeyE`)){let t=e.vehicle;this.garage={type:t.type===`police`?`sedan`:t.type,color:t.color,upg:{...t.upg}},e.exitVehicle(),this.garageCar&&this.garageCar!==t&&this.vehicles.list.includes(this.garageCar)&&this.vehicles.remove(this.garageCar),t.owned=!0,t.persistent=!0,this.garageCar=t,t.health=t.maxHealth,t.damage(0),this.save()}}else!e.vehicle&&n(Yd.arsenal)?(r=`Pressione <b>E</b> para entrar no <b>Arsenal Tropical</b>`,this.input.hit(`KeyE`)&&this.ui.openArsenal()):e.vehicle&&n(Yd.oficina,7)?(r=`Pressione <b>E</b> para entrar na <b>Oficina Neon</b> (pintura, reparo, upgrades)`,this.input.hit(`KeyE`)&&this.ui.openOficina(e.vehicle)):!e.vehicle&&n(Yd.hospital)&&e.health<e.maxHealth&&(r=`Pressione <b>E</b> para tratamento (<b>$200</b>)`,this.input.hit(`KeyE`)&&(this.economy.spend(200)?(e.health=e.maxHealth,this.audio.playUI(`confirm`)):this.audio.playUI(`error`)));r?this.hud.prompt(r):!this.missions.giverMarkers.some(e=>n(e,e.radius+1.5))&&!this.activities.propMarkers.some(e=>n(e,2.6))&&this.hud.prompt(null)}updateAudio(e){let t=this.player,n=t.vehicle,r=this.camera,i=new H;r.getWorldDirection(i),this.audio.setListener(r.position,i),this.audio.update(e,{inVehicle:!!n,vehicleKind:n?n.type:`sedan`,rpm:n?n.rpm:0,throttle:n?Math.abs(n.input.throttle):0,speed:n?n.speed:0,slip:n?n.slip:0,gear:n?n.gear:1,timeOfDay:this.env.hour,weather:this.env.weather,areaType:Wd(t.position.x,t.position.z),wanted:this.police.wanted,playerRunning:!n&&t.human.mode===`run`})}render(e){if(!this.renderer)return;this.grade.uniforms.uTime.value=ef.uTime.value%100,this.grade.uniforms.uNight.value=ef.uNight.value;let t=this.player;this.grade.uniforms.uDamage.value=t&&t.state!==`dead`?Y((40-t.health)/40,0,1)*.6:t?.state===`dead`?.9:0,this.bloom.strength=.22+ef.uNight.value*.6,this.bloom.threshold=ef.uNight.value>.5?.75:.98,this.renderer.info.autoReset=!1,this.renderer.info.reset(),this.settings.data.post||this.settings.data.bloom?this.composer.render(e):this.renderer.render(this.scene,this.camera)}};function ch(e){return e?`(${Math.round(e.x)}, ${Math.round(e.z)})`:``}var lh=e=>document.getElementById(e),uh=[[`Mover`,`W A S D`],[`Correr / Nitro`,`Shift`],[`Andar devagar`,`Alt / C`],[`Pular / Freio de mão`,`Espaço`],[`Entrar / sair de veículo`,`F`],[`Interagir / iniciar missão / falar com pedestres`,`E`],[`Mirar`,`Botão direito`],[`Atirar / socar`,`Botão esquerdo`],[`Trocar arma`,`Roda / 1-4`],[`Recarregar / próxima rádio`,`R`],[`Rádio anterior`,`Q`],[`Buzina`,`H`],[`Olhar para trás (carro)`,`C`],[`Sirene (viatura)`,`G`],[`Mapa`,`M`],[`Pausa`,`Esc / P`],[`Modo foto`,`F2`],[`Pular diálogo`,`Espaço / Enter`]],dh=class{constructor(e){this.game=e,this.panelOpen=!1,this.mode=null,this.tips=[`Dica: drifts com o freio de mão rendem dinheiro — mantenha o carro de lado!`,`Dica: a Oficina Neon apaga seu nível de procurado se a polícia não estiver te vendo.`,`Dica: os 24 Selos do Sol estão espalhados pela cidade, praia, píer e serra.`,`Dica: propriedades compradas rendem dinheiro todo dia às 8h.`,`Dica: saia da área de busca (círculo no mapa) para despistar a polícia.`,`Dica: rampas amarelas escondidas rendem saltos únicos e bônus em dinheiro.`,`Dica: as rádios são geradas proceduralmente — nenhuma música se repete igual.`],lh(`load-tip`).textContent=this.tips[Math.floor(Math.random()*this.tips.length)],window.addEventListener(`keydown`,e=>this.onKey(e)),lh(`clicklock`).addEventListener(`click`,()=>e.input.requestLock()),e.input.onLockChange=e=>this.onLock(e)}showMenu(){let e=this.game;lh(`loading`).classList.add(`hidden`),lh(`menu`).classList.remove(`hidden`),lh(`btn-continue`).disabled=!cd.exists();let t=(t,n)=>{let r=lh(t);r.onclick=()=>{e.audio.init(),e.audio.playUI(`confirm`),n()},r.onmouseenter=()=>e.audio.playUI(`hover`)};t(`btn-continue`,()=>this.startGame(!1)),t(`btn-new`,()=>{(!cd.exists()||confirm(`Começar um novo jogo apaga o progresso salvo. Continuar?`))&&this.startGame(!0)}),t(`btn-settings`,()=>this.openPause(`settings`,!0)),t(`btn-controls`,()=>this.openPause(`controls`,!0)),t(`btn-credits`,()=>this.openPause(`credits`,!0));let n=0;e.menuCam=t=>{n+=t*.03,e.camera.position.set(Math.cos(n)*260+60,85+Math.sin(n*2)*15,Math.sin(n)*260+120),e.camera.lookAt(0,30,60)},e.env.hour=18.4}async startGame(e){let t=this.game;await t.audio.init(),t.menuCam=null,lh(`menu`).classList.add(`hidden`),lh(`hud`).style.display=`block`,t.hud.show(!0),e?t.newGame():t.continueGame(),t.setPaused(!1),t.input.requestLock(),this.newsTicker(),t.hud.hint(`<b>WASD</b> move · <b>Mouse</b> câmera · <b>F</b> entra no carro · <b>E</b> interage · <b>M</b> mapa · <b>Esc</b> pausa`,9)}onLock(e){let t=this.game;t.started&&(lh(`clicklock`).classList.toggle(`hidden`,e||this.panelOpen||t.paused),e||this.panelOpen||t.paused||this.photo||this.openPause(`map`))}onKey(e){let t=this.game;t.started&&(e.key&&e.key.length===1&&(this.cheatBuf=((this.cheatBuf||``)+e.key.toUpperCase()).slice(-12),this.checkCheats()),e.code===`Escape`||e.code===`KeyP`?this.panelOpen?performance.now()-this.openedAt>350&&this.closePanel():e.code!==`KeyP`&&t.input.locked||this.openPause(`map`):e.code===`KeyM`&&!this.panelOpen?this.openPause(`map`):e.code===`F2`&&(e.preventDefault(),this.togglePhoto()))}checkCheats(){let e=this.game,t=this.cheatBuf,n=e=>t.endsWith(e)&&(this.cheatBuf=``,!0);if(e.cheats=e.cheats||{},n(`SOLZAO`))e.economy.add(1e4),e.hud.notify(`☀ Código: SOLZÃO (+$10.000)`,3);else if(n(`MAREMANSA`))e.police.clear(`🌊 Código: MARÉ MANSA — polícia distraída.`);else if(n(`TEMPORAL`))e.env.setWeather(`storm`),e.hud.notify(`⛈ Código: TEMPORAL`,3);else if(n(`CARANGO`)){let t=e.player.position,n=e.player.human.yaw;e.vehicles.create(`sports`,`#ff4fd8`,t.x+Math.sin(n)*5,t.z+Math.cos(n)*5,n,`parked`).upg={engine:4,handling:4,armor:2,nitro:1},e.hud.notify(`🏎 Código: CARANGO`,3)}else n(`IMORTAL`)?(e.cheats.god=!e.cheats.god,e.hud.notify(`Código: IMORTAL `+(e.cheats.god?`ligado`:`desligado`),3)):n(`KAIDUARTE`)&&(e.hud.notify(`"A cidade é de quem vive nela." — Kai Duarte`,4),e.fx.burst(`confetti`,e.player.position.clone().setY(e.player.position.y+2),80,6,()=>[Math.random(),Math.random(),Math.random()]))}togglePhoto(){let e=this.game;this.photo=!this.photo,lh(`hud`).style.opacity=+!this.photo,e.timeScale=+!this.photo,this.photo&&e.hud.notify(`Modo foto: tempo congelado. Mouse gira a câmera. F2 sai.`,3),lh(`hud`).style.opacity=+!this.photo}overlay(e,t=``){e?(lh(`ov-title`).textContent=e,lh(`ov-sub`).textContent=t,lh(`overlay`).classList.remove(`hidden`)):lh(`overlay`).classList.add(`hidden`)}newsTicker(){let e=this.game.news.items.slice(0,6);lh(`ticker-text`).innerHTML=e.map(e=>`<b>RÁDIO SOLARA NOTÍCIAS</b> · ${e}`).join(` &nbsp;&nbsp;◆&nbsp;&nbsp; `)}openPanel(e,t,n,r,i=``){let a=this.game;this.panelOpen||(this.openedAt=performance.now()),this.panelOpen=!0,a.setPaused(!0),lh(`panel`).classList.remove(`hidden`),lh(`clicklock`).classList.add(`hidden`),lh(`panel-title`).textContent=e;let o=lh(`panel-tabs`);o.innerHTML=``;for(let[s,c]of t){let l=document.createElement(`button`);l.className=`tab`+(s===n?` on`:``),l.textContent=c,l.onclick=()=>{a.audio.playUI(`click`),this.openPanel(e,t,s,r,i)},o.appendChild(l)}lh(`panel-body`).innerHTML=``,r(n,lh(`panel-body`)),lh(`panel-foot`).innerHTML=i||`<button class="btn primary" id="pf-close">Voltar ao jogo (Esc)</button>`;let s=lh(`pf-close`);s&&(s.onclick=()=>this.closePanel())}closePanel(){let e=this.game;lh(`panel`).classList.add(`hidden`),this.panelOpen=!1,e.audio.playUI(`back`),this.menuMode?this.menuMode=!1:(e.setPaused(!1),e.input.requestLock(),setTimeout(()=>{!e.input.locked&&!this.panelOpen&&lh(`clicklock`).classList.remove(`hidden`)},400))}openPause(e=`map`,t=!1){this.menuMode=t;let n=t?[[`settings`,`Configurações`],[`controls`,`Controles`],[`credits`,`Créditos`]]:[[`map`,`Mapa`],[`missions`,`Missões`],[`stats`,`Estatísticas`],[`settings`,`Configurações`],[`controls`,`Controles`],[`credits`,`Créditos`]],r=t?`<button class="btn primary" id="pf-close">Voltar</button>`:`<button class="btn" id="pf-save">Salvar</button><button class="btn" id="pf-quit">Menu principal</button><button class="btn primary" id="pf-close">Voltar ao jogo (Esc)</button>`;this.openPanel(t?`SOLARA HEAT`:`PAUSA`,n,e,(e,t)=>this.renderTab(e,t),r);let i=lh(`pf-save`);i&&(i.onclick=()=>{this.game.missions.active?this.game.hud.notify(`Não é possível salvar durante uma missão.`):(this.game.save(),this.game.audio.playUI(`confirm`))});let a=lh(`pf-quit`);a&&(a.onclick=()=>{this.game.missions.active||this.game.save(),location.reload()})}renderTab(e,t){let n=this.game;if(e===`map`)return this.renderMap(t);if(e===`missions`){let e=n.missions.done,r=`<div class="mlist"><h3>História — "Maré Alta"</h3>`;for(let t of pm)r+=`<div class="row"><span class="${e.has(t.id)?`done`:`todo`}">${e.has(t.id)?`✔`:`◻`} <b>${t.title}</b> — ${t.desc}</span><span class="price">${_d(t.reward)}</span></div>`;r+=`<h3>Atividades</h3>
        <div class="row"><span>☀ Selos do Sol encontrados</span><b>${n.activities.found.size}/${Zd.length}</b></div>
        <div class="row"><span>🛹 Saltos únicos</span><b>${n.activities.jumps.size}/${Qd.length}</b></div>
        <div class="row"><span>🏠 Propriedades</span><b>${n.activities.owned.size}/${Xd.length}</b></div>
        <div class="row"><span>📦 Entregas Solara Express (marcador $ amarelo)</span><b>${n.stats.deliveries||0}</b></div>
        <div class="row"><span>🏁 Racha da Orla (após a missão 4)</span><b>${n.stats.bestRace?n.stats.bestRace.toFixed(1)+`s`:`—`}</b></div></div>`,t.innerHTML=r}else if(e===`stats`){let e=n.stats;t.innerHTML=`<div class="stats">`+[[`Progresso total`,Math.round(n.missions.done.size/pm.length*60+n.activities.found.size/Zd.length*20+n.activities.jumps.size/Qd.length*10+n.activities.owned.size/Xd.length*10)+`%`],[`Tempo de jogo`,`${Math.floor(e.playTime/60)} min`],[`Distância percorrida`,`${(e.distance/1e3).toFixed(2)} km`],[`Missões concluídas`,`${n.missions.done.size}/${pm.length}`],[`Veículos usados`,e.cars||0],[`Pessoas derrubadas`,e.kills||0],[`Maior nível de procurado`,`★`.repeat(e.maxWanted||0)||`—`],[`Fugas da polícia`,e.evasions||0],[`Vezes detido`,e.busted||0],[`Vezes apagado`,e.wasted||0],[`Melhor drift`,e.bestDrift||0],[`Maior salto`,(e.longestJump||0)+` m`],[`Dinheiro`,_d(n.economy.money)],[`Clima atual`,n.env.weather]].map(([e,t])=>`<div class="row"><span>${e}</span><b>${t}</b></div>`).join(``)+`</div>`}else{if(e===`settings`)return this.renderSettings(t);e===`controls`?t.innerHTML=`<div class="keys">`+uh.map(([e,t])=>`<div><span>${e}</span><span><kbd>${t}</kbd></span></div>`).join(``)+`</div>`:e===`credits`&&(t.innerHTML=`<div class="credits">
        <h3>SOLARA HEAT</h3>Um jogo original de mundo aberto ambientado na cidade fictícia de Porto Solara. Personagens, cidade, marcas, rádios e história são criações originais.
        <h3>Tecnologia</h3>Three.js (MIT) para renderização WebGL · Vite (MIT) para build. Nenhum asset externo: toda geometria, textura, música e efeito sonoro é gerado proceduralmente em tempo real por código.
        <h3>Produção</h3>Desenvolvido de forma autônoma por uma IA (Claude, Anthropic) no desafio VERO BATTLE. Design, programação, arte procedural e áudio procedural.
        <h3>Agradecimentos</h3>A todo mundo que já se perdeu numa cidade virtual só para ver o pôr do sol.</div>`)}}renderSettings(e){let t=this.game,n=t.settings.data,r=(e,t)=>`<div class="row"><label>${e}</label>${t}</div>`,i=(e,t,r,i)=>`<input type="range" data-k="${e}" min="${t}" max="${r}" step="${i}" value="${n[e]}">`,a=e=>`<input type="checkbox" data-k="${e}" ${n[e]?`checked`:``}>`;e.innerHTML=`
      ${r(`Predefinição gráfica`,`<select id="preset">${Object.keys(ad).map(e=>`<option ${n.quality===e?`selected`:``}>${e}</option>`).join(``)}</select>`)}
      ${r(`Escala de resolução`,i(`renderScale`,.5,1.5,.05))}
      ${r(`Resolução dinâmica (mantém ~60 FPS)`,a(`autoRes`))}
      ${r(`Sombras (0 desligadas – 3 ultra)`,i(`shadows`,0,3,1))}
      ${r(`Bloom (brilho neon)`,a(`bloom`))}
      ${r(`Pós-processamento cinematográfico`,a(`post`))}
      ${r(`Densidade de trânsito e pedestres`,i(`density`,.3,1.5,.05))}
      ${r(`Distância de visão`,i(`drawDistance`,400,1600,50))}
      ${r(`Volume geral`,i(`master`,0,1,.05))}
      ${r(`Efeitos sonoros`,i(`sfx`,0,1,.05))}
      ${r(`Música (rádio)`,i(`music`,0,1,.05))}
      ${r(`Ambiente`,i(`ambient`,0,1,.05))}
      ${r(`Voz do locutor da rádio`,a(`djVoice`))}
      ${r(`Sensibilidade do mouse`,i(`sensitivity`,.3,2.5,.05))}
      ${r(`Inverter eixo Y`,a(`invertY`))}
      ${r(`Minimapa gira com a câmera`,a(`minimapRotate`))}
      ${r(`Mostrar FPS`,a(`showFps`))}`,e.querySelectorAll(`[data-k]`).forEach(e=>{e.oninput=()=>{let r=e.dataset.k;n[r]=e.type===`checkbox`?e.checked:parseFloat(e.value),[`renderScale`,`shadows`,`bloom`,`post`,`drawDistance`].includes(r)&&(n.quality=`custom`),t.settings.save(),clearTimeout(this._apply),this._apply=setTimeout(()=>t.applySettings(),150)}}),lh(`preset`).onchange=n=>{t.settings.applyPreset(n.target.value),t.applySettings(),this.renderSettings(e)}}renderMap(e){let t=this.game,n=t.hud;e.innerHTML=`<div id="fullmap"><canvas width="900" height="900"></canvas><div class="legend">
      <div><i style="background:#fff"></i>Você</div><div><i style="background:#ffd23f"></i>Missão</div><div><i style="background:#4ade80"></i>Esconderijo / Garagem</div>
      <div><i style="background:#22d3ee"></i>Oficina Neon</div><div><i style="background:#fb923c"></i>Arsenal Tropical</div><div><i style="background:#f87171"></i>Hospital</div>
      <div><i style="background:#60a5fa"></i>Delegacia</div><div><i style="background:#facc15"></i>Entregas / trabalhos</div><div><i style="background:#38bdf8"></i>Propriedade à venda</div>
      <div><i style="background:#e879f9"></i>Waypoint (clique no mapa)</div><br><div>Clique com o botão direito para remover o waypoint.</div><br>
      <div>Horário: <b>${t.env.timeString()}</b> · Clima: <b>${t.env.weather}</b></div></div></div>`;let r=e.querySelector(`canvas`),i=r.getContext(`2d`),a=r.width,o=a/n.mapS,s=()=>{i.drawImage(n.mapCanvas,0,0,a,a);let e=(e,t)=>{let[r,i]=n.w2m(e,t);return[r*o,i*o]},r=(t,n,r,a=7,o=``)=>{let[s,c]=e(t,n);i.fillStyle=r,i.strokeStyle=`#000`,i.lineWidth=2,i.beginPath(),i.arc(s,c,a,0,7),i.fill(),i.stroke(),o&&(i.fillStyle=`#fff`,i.font=`bold 13px sans-serif`,i.fillText(o,s+a+4,c+4))};for(let[e,t]of[[`safehouse`,`Esconderijo`],[`oficina`,`Oficina Neon`],[`arsenal`,`Arsenal`],[`hospital`,`Hospital`],[`police`,`Delegacia`],[`bar`,`Bar Maré Alta`]])r(Yd[e].x,Yd[e].z,Yd[e].color,7,t);for(let e of t.markers.list)e.blip===`mission`?r(e.x,e.z,`#ffd23f`,10,e.label):e.blip===`objective`?r(e.x,e.z,e.color,8):e.blip===`job`?r(e.x,e.z,e.color,7,e.label):e.blip===`property`&&r(e.x,e.z,`#38bdf8`,6,e.label);n.waypoint&&r(n.waypoint.x,n.waypoint.z,`#e879f9`,9,`Waypoint`);let s=t.player.position;r(s.x,s.z,`#fff`,8,`Você`)};s(),r.onmousedown=e=>{let i=r.getBoundingClientRect(),a=(e.clientX-i.left)/i.width*n.mapS,o=(e.clientY-i.top)/i.height*n.mapS;e.button===2?n.waypoint=null:n.waypoint={x:a/n.mapK+n.mapO,z:o/n.mapK+n.mapO,color:`#e879f9`,blip:`waypoint`},t.audio.playUI(`click`),s()},r.oncontextmenu=e=>e.preventDefault()}openArsenal(){let e=this.game,t=(n,r)=>{let i=e.player,a=`<div class="grid">`;for(let e of[`pistol`,`smg`,`shotgun`]){let t=op[e],n=!!i.weapons[e],r=n?t.price:t.price*8;a+=`<div class="card"><h4>${t.name}</h4><p>${n?`Munição: ${i.weapons[e].clip+i.weapons[e].ammo}`:`Arma fictícia de treino`} · Dano ${t.dmg}${t.pellets?`×`+t.pellets:``}</p>
          <div class="price">${_d(r)}</div><button class="btn" data-buy="${e}">${n?`+${t.mag*3} munições`:`Comprar`}</button></div>`}a+=`<div class="card"><h4>Colete balístico</h4><p>Absorve 70% do dano. Atual: ${Math.round(i.armor)}</p><div class="price">${_d(400)}</div><button class="btn" data-buy="armor">Comprar</button></div>`,a+=`<div class="card"><h4>Kit médico</h4><p>Restaura toda a vida.</p><div class="price">${_d(150)}</div><button class="btn" data-buy="health">Comprar</button></div></div>`,r.innerHTML=a,r.querySelectorAll(`[data-buy]`).forEach(a=>a.onclick=()=>{let o=a.dataset.buy,s=0,c=!1;if(o===`armor`)s=400,e.economy.spend(s)&&(i.armor=100,c=!0);else if(o===`health`)s=150,e.economy.spend(s)&&(i.health=i.maxHealth,c=!0);else{let t=op[o],n=!!i.weapons[o];s=n?t.price:t.price*8,e.economy.spend(s)&&(i.giveWeapon(o,n?t.mag*3:t.mag*4),n||(i.weapon=o),c=!0)}e.audio.playUI(c?`money`:`error`),c||e.hud.notify(`Dinheiro insuficiente.`),t(n,r),lh(`panel-foot`).querySelector(`.cash`).textContent=_d(e.economy.money)})};this.openPanel(`ARSENAL TROPICAL`,[[`shop`,`Balcão`]],`shop`,t,`<span class="cash" style="margin-right:auto;font-size:20px;color:#7dff9a">${_d(e.economy.money)}</span><button class="btn primary" id="pf-close">Sair</button>`)}openOficina(e){let t=this.game,n=t.unlocks.discount?.7:1,r=[[`engine`,`Motor`,`Mais potência e velocidade máxima`,[1200,2600,5200,9e3]],[`handling`,`Suspensão & pneus`,`Mais aderência nas curvas`,[900,2e3,4200,7500]],[`armor`,`Blindagem`,`Reduz dano de colisões e tiros`,[1500,3200,6400,11e3]],[`nitro`,`Nitro`,`Shift para turbo de óxido nitroso`,[4500]]],i=(a,o)=>{if(a===`paint`)o.innerHTML=`<p>Pintura nova também <b>despista a polícia</b> se ninguém estiver te vendo. Reparo incluso.</p>
          <div class="price">${_d(Math.round(300*n))}</div><div class="colors">${xp.concat([`#ff4fd8`,`#22e6ff`,`#ffb000`,`#7dff5a`]).map(e=>`<div class="sw" data-c="${e}" style="background:${e}"></div>`).join(``)}</div>`,o.querySelectorAll(`.sw`).forEach(r=>r.onclick=()=>{t.economy.spend(Math.round(300*n))?(e.color=r.dataset.c,e.health=e.maxHealth,e.fireT=0,e.damage(0),t.police.wanted>0&&!t.police.seen?t.police.clear(`Pintura nova! A polícia perdeu seu rastro.`):t.police.wanted>0&&t.hud.notify(`A polícia viu você entrar. Nada feito!`),t.audio.playUI(`confirm`),lh(`panel-foot`).querySelector(`.cash`).textContent=_d(t.economy.money)):(t.audio.playUI(`error`),t.hud.notify(`Dinheiro insuficiente.`))});else{let s=`<div class="grid">`;for(let[t,i,a,o]of r){let r=e.upg[t]||0,c=o.length,l=r<c?Math.round(o[r]*n):0;s+=`<div class="card"><h4>${i}</h4><p>${a}</p><p>Nível: ${`■`.repeat(r)}${`□`.repeat(c-r)}</p>
            <div class="price">${r<c?_d(l):`MÁXIMO`}</div><button class="btn" data-u="${t}" ${r>=c?`disabled`:``}>Instalar</button></div>`}s+=`<div class="card"><h4>Reparo completo</h4><p>Lataria e motor como novos.</p><div class="price">${_d(Math.round(150*n))}</div><button class="btn" data-u="repair">Reparar</button></div></div>`,o.innerHTML=s,o.querySelectorAll(`[data-u]`).forEach(s=>s.onclick=()=>{let c=s.dataset.u;if(c===`repair`)t.economy.spend(Math.round(150*n))?(e.health=e.maxHealth,e.fireT=0,e.damage(0),t.audio.playUI(`confirm`)):t.audio.playUI(`error`);else{let i=r.find(e=>e[0]===c),a=e.upg[c]||0,o=Math.round(i[3][a]*n);t.economy.spend(o)?(e.upg[c]=a+1,t.audio.playUI(`confirm`)):(t.audio.playUI(`error`),t.hud.notify(`Dinheiro insuficiente.`))}i(a,o),lh(`panel-foot`).querySelector(`.cash`).textContent=_d(t.economy.money)})}};this.openPanel(`OFICINA NEON`,[[`upg`,`Desempenho`],[`paint`,`Pintura`]],`upg`,i,`<span class="cash" style="margin-right:auto;font-size:20px;color:#7dff9a">${_d(t.economy.money)}</span><span style="margin-right:12px">${e.spec.name}${n<1?` · desconto de amigo 30%`:``}</span><button class="btn primary" id="pf-close">Sair</button>`)}openSafehouse(){let e=this.game;this.openPanel(`ESCONDERIJO`,[[`home`,`Casa`]],`home`,(t,n)=>{n.innerHTML=`<div class="grid">
        <div class="card"><h4>Salvar jogo</h4><p>Grava progresso, dinheiro, armas, carro da garagem e colecionáveis.</p><button class="btn" id="sh-save">Salvar</button></div>
        <div class="card"><h4>Dormir 6 horas</h4><p>Recupera toda a vida e avança o relógio.</p><button class="btn" id="sh-sleep">Dormir</button></div>
        <div class="card"><h4>Mudar o clima</h4><p>Ligue a TV no canal do tempo e escolha a previsão.</p>
          <div style="display:flex;gap:6px;flex-wrap:wrap">${[`clear`,`cloudy`,`rain`,`storm`,`fog`].map(e=>`<button class="btn" data-w="${e}">${{clear:`Sol`,cloudy:`Nublado`,rain:`Chuva`,storm:`Tempestade`,fog:`Neblina`}[e]}</button>`).join(``)}</div></div>
      </div>`,lh(`sh-save`).onclick=()=>{e.missions.active?e.hud.notify(`Termine a missão antes de salvar.`):(e.save(),e.audio.playUI(`confirm`))},lh(`sh-sleep`).onclick=()=>{e.env.hour=(e.env.hour+6)%24,e.player.health=e.player.maxHealth,e.audio.playUI(`confirm`),this.closePanel(),e.hud.notify(`Você dormiu. Agora são ${e.env.timeString()}.`,3)},n.querySelectorAll(`[data-w]`).forEach(t=>t.onclick=()=>{e.env.setWeather(t.dataset.w),e.audio.playUI(`click`)})})}showEnding(){this.game,this.openPanel(`FIM… OU COMEÇO?`,[[`end`,`Créditos`]],`end`,(e,t)=>{t.innerHTML=`<div class="ending"><h1>CORVOS DEPENADOS</h1><p style="font-size:18px;max-width:700px;margin:20px auto;line-height:1.6">Com o livro-caixa nas manchetes e Vítor Corvo fora de cena, Porto Solara respira de novo.<br>Kai Duarte agora é uma lenda da orla. A cidade continua aberta: colecione os Selos do Sol, compre propriedades, vença rachas e encontre todos os saltos.</p>
      <p style="opacity:.7">Obrigado por jogar SOLARA HEAT.</p></div>`})}update(){}},fh=e=>document.getElementById(e);function ph(e){fh(`load-msg`).innerHTML=e,fh(`load-msg`).style.color=`#ff8080`}async function mh(){let e=fh(`game`);if(!document.createElement(`canvas`).getContext(`webgl2`)){ph(`Seu navegador não suporta WebGL2. Use Chrome, Edge ou Firefox atualizados.`);return}let t=new sh(e,(e,t)=>{fh(`load-fill`).style.width=Math.round(e*100)+`%`,t&&(fh(`load-msg`).textContent=t)});window.__game=t,t.ui=new dh(t);try{await t.init()}catch(e){console.error(e),ph(`Falha ao iniciar: `+(e&&e.message?e.message:e));return}t.ui.showMenu()}mh();