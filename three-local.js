window.THREE_LOCAL=(()=>{
var gX=Object.defineProperty;var pX=(J,$)=>{for(var Z in $)gX(J,Z,{get:$[Z],enumerable:!0,configurable:!0,set:(Q)=>$[Z]=()=>Q})};var IX={};pX(IX,{sRGBEncoding:()=>RK,createCanvasElement:()=>rQ,_SRGBAFormat:()=>VH,ZeroStencilOp:()=>SK,ZeroSlopeEnding:()=>qK,ZeroFactor:()=>GY,ZeroCurvatureEnding:()=>GK,WrapAroundEnding:()=>UK,WireframeGeometry:()=>h5,WebGPUCoordinateSystem:()=>NH,WebGLUtils:()=>zW,WebGLRenderer:()=>z5,WebGLRenderTarget:()=>I$,WebGLMultipleRenderTargets:()=>JW,WebGLCubeRenderTarget:()=>R5,WebGLCoordinateSystem:()=>FH,WebGLArrayRenderTarget:()=>tQ,WebGL3DRenderTarget:()=>eQ,WebGL1Renderer:()=>B5,VideoTexture:()=>kW,VectorKeyframeTrack:()=>b0,Vector4:()=>Q$,Vector3:()=>k,Vector2:()=>l,VSMShadowMap:()=>oX,UnsignedShortType:()=>K4,UnsignedShort5551Type:()=>V4,UnsignedShort4444Type:()=>U4,UnsignedIntType:()=>G4,UnsignedInt248Type:()=>F4,UnsignedByteType:()=>W4,UniformsUtils:()=>D8,UniformsLib:()=>UJ,UniformsGroup:()=>$X,Uniform:()=>VZ,Uint8ClampedBufferAttribute:()=>WW,Uint8BufferAttribute:()=>QW,Uint32BufferAttribute:()=>A9,Uint16BufferAttribute:()=>C9,UVMapping:()=>gY,TwoPassDoubleSide:()=>eX,TubeGeometry:()=>Z6,TrianglesDrawMode:()=>NK,TriangleStripDrawMode:()=>EK,TriangleFanDrawMode:()=>_K,Triangle:()=>v$,TorusKnotGeometry:()=>$6,TorusGeometry:()=>J6,TextureLoader:()=>mW,Texture:()=>F$,TetrahedronGeometry:()=>e9,TangentSpaceNormalMap:()=>zK,TOUCH:()=>T8,SubtractiveBlending:()=>$Y,SubtractEquation:()=>XY,StringKeyframeTrack:()=>y8,StreamReadUsage:()=>YH,StreamDrawUsage:()=>QH,StreamCopyUsage:()=>GH,StereoCamera:()=>iW,StaticReadUsage:()=>WH,StaticDrawUsage:()=>$H,StaticCopyUsage:()=>KH,SrcColorFactor:()=>UY,SrcAlphaSaturateFactor:()=>OY,SrcAlphaFactor:()=>FY,SpriteMaterial:()=>b9,Sprite:()=>w5,SpotLightHelper:()=>HX,SpotLight:()=>t5,SplineCurve:()=>l9,SphericalHarmonics3:()=>QZ,Spherical:()=>k7,SphereGeometry:()=>B7,Sphere:()=>w$,Source:()=>L8,SkinnedMesh:()=>L5,SkeletonHelper:()=>GX,Skeleton:()=>v9,ShortType:()=>Y4,ShapeUtils:()=>W8,ShapePath:()=>BX,ShapeGeometry:()=>t9,Shape:()=>A8,ShadowMaterial:()=>g5,ShaderMaterial:()=>_$,ShaderLib:()=>e$,ShaderChunk:()=>lJ,Scene:()=>I5,SRGBTransfer:()=>F5,SRGBColorSpace:()=>wK,SIGNED_RED_RGTC1_Format:()=>JK,SIGNED_RED_GREEN_RGTC2_Format:()=>ZK,RingGeometry:()=>r9,ReverseSubtractEquation:()=>YY,ReplaceStencilOp:()=>yK,RepeatWrapping:()=>cY,RenderTarget:()=>_5,ReinhardToneMapping:()=>G5,RedIntegerFormat:()=>z4,RedFormat:()=>M4,RectAreaLight:()=>ZZ,Rec709Primaries:()=>PK,Raycaster:()=>WX,Ray:()=>_8,RawShaderMaterial:()=>I7,RGIntegerFormat:()=>I4,RGFormat:()=>B4,RGB_S3TC_DXT1_Format:()=>k4,RGB_PVRTC_4BPPV1_Format:()=>P4,RGB_PVRTC_2BPPV1_Format:()=>T4,RGB_ETC2_Format:()=>j4,RGB_ETC1_Format:()=>y4,RGB_BPTC_UNSIGNED_Format:()=>t4,RGB_BPTC_SIGNED_Format:()=>r4,RGBA_S3TC_DXT5_Format:()=>A4,RGBA_S3TC_DXT3_Format:()=>C4,RGBA_S3TC_DXT1_Format:()=>L4,RGBA_PVRTC_4BPPV1_Format:()=>S4,RGBA_PVRTC_2BPPV1_Format:()=>f4,RGBA_ETC2_EAC_Format:()=>b4,RGBA_BPTC_Format:()=>a4,RGBA_ASTC_8x8_Format:()=>l4,RGBA_ASTC_8x6_Format:()=>u4,RGBA_ASTC_8x5_Format:()=>m4,RGBA_ASTC_6x6_Format:()=>p4,RGBA_ASTC_6x5_Format:()=>g4,RGBA_ASTC_5x5_Format:()=>h4,RGBA_ASTC_5x4_Format:()=>v4,RGBA_ASTC_4x4_Format:()=>x4,RGBA_ASTC_12x12_Format:()=>o4,RGBA_ASTC_12x10_Format:()=>i4,RGBA_ASTC_10x8_Format:()=>n4,RGBA_ASTC_10x6_Format:()=>c4,RGBA_ASTC_10x5_Format:()=>d4,RGBA_ASTC_10x10_Format:()=>s4,RGBAIntegerFormat:()=>w4,RGBAFormat:()=>E4,RGBADepthPacking:()=>MK,REVISION:()=>mX,RED_RGTC1_Format:()=>e4,RED_GREEN_RGTC2_Format:()=>$K,QuaternionLinearInterpolant:()=>a5,QuaternionKeyframeTrack:()=>Q0,Quaternion:()=>B$,QuadraticBezierCurve3:()=>u9,QuadraticBezierCurve:()=>m9,PropertyMixer:()=>HZ,PropertyBinding:()=>aJ,PositionalAudio:()=>aW,PolyhedronGeometry:()=>S8,PolarGridHelper:()=>NX,PointsMaterial:()=>h9,Points:()=>T5,PointLightHelper:()=>UX,PointLight:()=>e5,PlaneHelper:()=>OX,PlaneGeometry:()=>_7,Plane:()=>t$,PerspectiveCamera:()=>z$,Path:()=>y0,PMREMGenerator:()=>B9,PCFSoftShadowMap:()=>iX,PCFShadowMap:()=>sX,P3Primaries:()=>TK,OrthographicCamera:()=>Z0,OneMinusSrcColorFactor:()=>VY,OneMinusSrcAlphaFactor:()=>NY,OneMinusDstColorFactor:()=>RY,OneMinusDstAlphaFactor:()=>_Y,OneMinusConstantColorFactor:()=>zY,OneMinusConstantAlphaFactor:()=>IY,OneFactor:()=>qY,OctahedronGeometry:()=>z7,ObjectSpaceNormalMap:()=>BK,ObjectLoader:()=>cW,Object3D:()=>tJ,NumberKeyframeTrack:()=>j0,NotEqualStencilFunc:()=>dK,NotEqualDepth:()=>SY,NotEqualCompare:()=>tK,NormalBlending:()=>JY,NormalAnimationBlendMode:()=>VK,NoToneMapping:()=>bY,NoColorSpace:()=>IK,NoBlending:()=>Y5,NeverStencilFunc:()=>gK,NeverDepth:()=>wY,NeverCompare:()=>sK,NearestMipmapNearestFilter:()=>oY,NearestMipmapLinearFilter:()=>rY,NearestMipMapNearestFilter:()=>aY,NearestMipMapLinearFilter:()=>tY,NearestFilter:()=>iY,MultiplyOperation:()=>fY,MultiplyBlending:()=>ZY,MixOperation:()=>yY,MirroredRepeatWrapping:()=>sY,MinEquation:()=>KY,MeshToonMaterial:()=>u5,MeshStandardMaterial:()=>Q6,MeshPhysicalMaterial:()=>p5,MeshPhongMaterial:()=>m5,MeshNormalMaterial:()=>l5,MeshMatcapMaterial:()=>c5,MeshLambertMaterial:()=>d5,MeshDistanceMaterial:()=>f9,MeshDepthMaterial:()=>S9,MeshBasicMaterial:()=>J8,Mesh:()=>q$,MaxEquation:()=>HY,Matrix4:()=>jJ,Matrix3:()=>nJ,MathUtils:()=>E5,MaterialLoader:()=>H6,Material:()=>k$,MOUSE:()=>P8,LuminanceFormat:()=>_4,LuminanceAlphaFormat:()=>D4,LoopRepeat:()=>WK,LoopPingPong:()=>XK,LoopOnce:()=>QK,LoadingManager:()=>Y6,LoaderUtils:()=>w9,Loader:()=>b$,LinearTransfer:()=>AK,LinearToneMapping:()=>H5,LinearSRGBColorSpace:()=>kK,LinearMipmapNearestFilter:()=>J4,LinearMipmapLinearFilter:()=>Z4,LinearMipMapNearestFilter:()=>$4,LinearMipMapLinearFilter:()=>Q4,LinearInterpolant:()=>W6,LinearFilter:()=>eY,LinearEncoding:()=>DK,LinearDisplayP3ColorSpace:()=>CK,LineSegments:()=>$8,LineLoop:()=>P5,LineDashedMaterial:()=>n5,LineCurve3:()=>b5,LineCurve:()=>p9,LineBasicMaterial:()=>S$,Line3:()=>KX,Line:()=>E8,LightProbe:()=>WZ,Light:()=>R8,LessStencilFunc:()=>pK,LessEqualStencilFunc:()=>uK,LessEqualDepth:()=>CY,LessEqualCompare:()=>aK,LessDepth:()=>LY,LessCompare:()=>iK,Layers:()=>N7,LatheGeometry:()=>M7,LOD:()=>k5,KeyframeTrack:()=>s$,KeepStencilOp:()=>fK,InvertStencilOp:()=>hK,InterpolateSmooth:()=>HK,InterpolateLinear:()=>KK,InterpolateDiscrete:()=>YK,Interpolant:()=>u0,InterleavedBufferAttribute:()=>r8,InterleavedBuffer:()=>D7,IntType:()=>H4,Int8BufferAttribute:()=>ZW,Int32BufferAttribute:()=>YW,Int16BufferAttribute:()=>XW,InstancedMesh:()=>C5,InstancedInterleavedBuffer:()=>ZX,InstancedBufferGeometry:()=>XZ,InstancedBufferAttribute:()=>t8,IncrementWrapStencilOp:()=>xK,IncrementStencilOp:()=>jK,ImageUtils:()=>k9,ImageLoader:()=>v0,ImageBitmapLoader:()=>nW,IcosahedronGeometry:()=>a9,HemisphereLightHelper:()=>VX,HemisphereLight:()=>r5,HalfFloatType:()=>J0,Group:()=>i8,GridHelper:()=>FX,GreaterStencilFunc:()=>lK,GreaterEqualStencilFunc:()=>cK,GreaterEqualDepth:()=>PY,GreaterEqualCompare:()=>eK,GreaterDepth:()=>TY,GreaterCompare:()=>rK,GLSL3:()=>UH,GLSL1:()=>qH,GLBufferAttribute:()=>QX,Frustum:()=>g0,FrontSide:()=>aX,FramebufferTexture:()=>LW,FogExp2:()=>y9,Fog:()=>j9,FloatType:()=>q4,Float64BufferAttribute:()=>HW,Float32BufferAttribute:()=>wJ,Float16BufferAttribute:()=>KW,FileLoader:()=>X8,ExtrudeGeometry:()=>o9,EventDispatcher:()=>c$,Euler:()=>F7,EquirectangularRefractionMapping:()=>lY,EquirectangularReflectionMapping:()=>uY,EqualStencilFunc:()=>mK,EqualDepth:()=>AY,EqualCompare:()=>oK,EllipseCurve:()=>O7,EdgesGeometry:()=>v5,DynamicReadUsage:()=>XH,DynamicDrawUsage:()=>ZH,DynamicCopyUsage:()=>HH,DstColorFactor:()=>DY,DstAlphaFactor:()=>EY,DoubleSide:()=>tX,DodecahedronGeometry:()=>s9,DisplayP3ColorSpace:()=>LK,DiscreteInterpolant:()=>o5,DirectionalLightHelper:()=>EX,DirectionalLight:()=>JZ,DetachedBindMode:()=>hY,DepthTexture:()=>P9,DepthStencilFormat:()=>O4,DepthFormat:()=>R4,DefaultLoadingManager:()=>bW,DecrementWrapStencilOp:()=>vK,DecrementStencilOp:()=>bK,DataUtils:()=>lH,DataTextureLoader:()=>pW,DataTexture:()=>C8,DataArrayTexture:()=>V7,Data3DTexture:()=>L9,Cylindrical:()=>XX,CylinderGeometry:()=>m0,CustomToneMapping:()=>xY,CustomBlending:()=>QY,CurvePath:()=>x5,Curve:()=>n$,CullFaceNone:()=>uX,CullFaceFrontBack:()=>cX,CullFaceFront:()=>dX,CullFaceBack:()=>lX,CubicInterpolant:()=>i5,CubicBezierCurve3:()=>j5,CubicBezierCurve:()=>g9,CubeUVReflectionMapping:()=>dY,CubeTextureLoader:()=>gW,CubeTexture:()=>h0,CubeRefractionMapping:()=>mY,CubeReflectionMapping:()=>pY,CubeCamera:()=>D5,ConstantColorFactor:()=>MY,ConstantAlphaFactor:()=>BY,ConeGeometry:()=>n9,CompressedTextureLoader:()=>hW,CompressedTexture:()=>R7,CompressedCubeTexture:()=>AW,CompressedArrayTexture:()=>CW,ColorManagement:()=>J$,ColorKeyframeTrack:()=>X6,Color:()=>NJ,Clock:()=>w7,ClampToEdgeWrapping:()=>nY,CircleGeometry:()=>c9,CineonToneMapping:()=>q5,CatmullRomCurve3:()=>y5,CapsuleGeometry:()=>d9,CanvasTexture:()=>PW,CameraHelper:()=>_X,Camera:()=>E7,Cache:()=>N8,ByteType:()=>X4,BufferGeometryLoader:()=>YZ,BufferGeometry:()=>mJ,BufferAttribute:()=>$$,BoxHelper:()=>DX,BoxGeometry:()=>$0,Box3Helper:()=>RX,Box3:()=>T$,Box2:()=>YX,BooleanKeyframeTrack:()=>f8,Bone:()=>x9,BatchedMesh:()=>A5,BasicShadowMap:()=>nX,BasicDepthPacking:()=>OK,BackSide:()=>rX,AxesHelper:()=>zX,AudioLoader:()=>sW,AudioListener:()=>oW,AudioContext:()=>G6,AudioAnalyser:()=>rW,Audio:()=>KZ,AttachedBindMode:()=>vY,ArrowHelper:()=>MX,ArrayCamera:()=>M5,ArcCurve:()=>S5,AnimationUtils:()=>QF,AnimationObjectGroup:()=>eW,AnimationMixer:()=>JX,AnimationLoader:()=>vW,AnimationClip:()=>x0,AnimationAction:()=>UZ,AmbientLight:()=>$Z,AlwaysStencilFunc:()=>nK,AlwaysDepth:()=>kY,AlwaysCompare:()=>JH,AlphaFormat:()=>N4,AgXToneMapping:()=>V5,AdditiveBlending:()=>K5,AdditiveAnimationBlendMode:()=>FK,AddOperation:()=>jY,AddEquation:()=>WY,ACESFilmicToneMapping:()=>U5});var mX="160",P8={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},T8={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},uX=0,lX=1,dX=2,cX=3,nX=0,sX=1,iX=2,oX=3,aX=0,rX=1,tX=2,eX=2,Y5=0,JY=1,K5=2,$Y=3,ZY=4,QY=5,WY=100,XY=101,YY=102,KY=103,HY=104,GY=200,qY=201,UY=202,VY=203,FY=204,NY=205,EY=206,_Y=207,DY=208,RY=209,OY=210,MY=211,zY=212,BY=213,IY=214,wY=0,kY=1,LY=2,CY=3,AY=4,PY=5,TY=6,SY=7,fY=0,yY=1,jY=2,bY=0,H5=1,G5=2,q5=3,U5=4,xY=5,V5=6,vY="attached",hY="detached",gY=300,pY=301,mY=302,uY=303,lY=304,dY=306,cY=1000,nY=1001,sY=1002,iY=1003,oY=1004,aY=1004,rY=1005,tY=1005,eY=1006,J4=1007,$4=1007,Z4=1008,Q4=1008,W4=1009,X4=1010,Y4=1011,K4=1012,H4=1013,G4=1014,q4=1015,J0=1016,U4=1017,V4=1018,F4=1020,N4=1021,E4=1023,_4=1024,D4=1025,R4=1026,O4=1027,M4=1028,z4=1029,B4=1030,I4=1031,w4=1033,k4=33776,L4=33777,C4=33778,A4=33779,P4=35840,T4=35841,S4=35842,f4=35843,y4=36196,j4=37492,b4=37496,x4=37808,v4=37809,h4=37810,g4=37811,p4=37812,m4=37813,u4=37814,l4=37815,d4=37816,c4=37817,n4=37818,s4=37819,i4=37820,o4=37821,a4=36492,r4=36494,t4=36495,e4=36283,JK=36284,$K=36285,ZK=36286,QK=2200,WK=2201,XK=2202,YK=2300,KK=2301,HK=2302,GK=2400,qK=2401,UK=2402,VK=2500,FK=2501,NK=0,EK=1,_K=2,DK=3000,RK=3001,OK=3200,MK=3201,zK=0,BK=1,IK="",wK="srgb",kK="srgb-linear",LK="display-p3",CK="display-p3-linear",AK="linear",F5="srgb",PK="rec709",TK="p3",SK=0,fK=7680,yK=7681,jK=7682,bK=7683,xK=34055,vK=34056,hK=5386,gK=512,pK=513,mK=514,uK=515,lK=516,dK=517,cK=518,nK=519,sK=512,iK=513,oK=514,aK=515,rK=516,tK=517,eK=518,JH=519,$H=35044,ZH=35048,QH=35040,WH=35045,XH=35049,YH=35041,KH=35046,HH=35050,GH=35042,qH="100",UH="300 es",VH=1035,FH=2000,NH=2001;class c${addEventListener(J,$){if(this._listeners===void 0)this._listeners={};let Z=this._listeners;if(Z[J]===void 0)Z[J]=[];if(Z[J].indexOf($)===-1)Z[J].push($)}hasEventListener(J,$){if(this._listeners===void 0)return!1;let Z=this._listeners;return Z[J]!==void 0&&Z[J].indexOf($)!==-1}removeEventListener(J,$){if(this._listeners===void 0)return;let Q=this._listeners[J];if(Q!==void 0){let W=Q.indexOf($);if(W!==-1)Q.splice(W,1)}}dispatchEvent(J){if(this._listeners===void 0)return;let Z=this._listeners[J.type];if(Z!==void 0){J.target=this;let Q=Z.slice(0);for(let W=0,X=Q.length;W<X;W++)Q[W].call(this,J);J.target=null}}}var C$=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zZ=1234567,a8=Math.PI/180,S0=180/Math.PI;function u$(){let J=Math.random()*4294967295|0,$=Math.random()*4294967295|0,Z=Math.random()*4294967295|0,Q=Math.random()*4294967295|0;return(C$[J&255]+C$[J>>8&255]+C$[J>>16&255]+C$[J>>24&255]+"-"+C$[$&255]+C$[$>>8&255]+"-"+C$[$>>16&15|64]+C$[$>>24&255]+"-"+C$[Z&63|128]+C$[Z>>8&255]+"-"+C$[Z>>16&255]+C$[Z>>24&255]+C$[Q&255]+C$[Q>>8&255]+C$[Q>>16&255]+C$[Q>>24&255]).toLowerCase()}function G$(J,$,Z){return Math.max($,Math.min(Z,J))}function N5(J,$){return(J%$+$)%$}function EH(J,$,Z,Q,W){return Q+(J-$)*(W-Q)/(Z-$)}function _H(J,$,Z){if(J!==$)return(Z-J)/($-J);else return 0}function Q7(J,$,Z){return(1-Z)*J+Z*$}function DH(J,$,Z,Q){return Q7(J,$,1-Math.exp(-Z*Q))}function RH(J,$=1){return $-Math.abs(N5(J,$*2)-$)}function OH(J,$,Z){if(J<=$)return 0;if(J>=Z)return 1;return J=(J-$)/(Z-$),J*J*(3-2*J)}function MH(J,$,Z){if(J<=$)return 0;if(J>=Z)return 1;return J=(J-$)/(Z-$),J*J*J*(J*(J*6-15)+10)}function zH(J,$){return J+Math.floor(Math.random()*($-J+1))}function BH(J,$){return J+Math.random()*($-J)}function IH(J){return J*(0.5-Math.random())}function wH(J){if(J!==void 0)zZ=J;let $=zZ+=1831565813;return $=Math.imul($^$>>>15,$|1),$^=$+Math.imul($^$>>>7,$|61),(($^$>>>14)>>>0)/4294967296}function kH(J){return J*a8}function LH(J){return J*S0}function e6(J){return(J&J-1)===0&&J!==0}function CH(J){return Math.pow(2,Math.ceil(Math.log(J)/Math.LN2))}function z9(J){return Math.pow(2,Math.floor(Math.log(J)/Math.LN2))}function AH(J,$,Z,Q,W){let{cos:X,sin:Y}=Math,K=X(Z/2),H=Y(Z/2),G=X(($+Q)/2),q=Y(($+Q)/2),U=X(($-Q)/2),V=Y(($-Q)/2),F=X((Q-$)/2),_=Y((Q-$)/2);switch(W){case"XYX":J.set(K*q,H*U,H*V,K*G);break;case"YZY":J.set(H*V,K*q,H*U,K*G);break;case"ZXZ":J.set(H*U,H*V,K*q,K*G);break;case"XZX":J.set(K*q,H*_,H*F,K*G);break;case"YXY":J.set(H*F,K*q,H*_,K*G);break;case"ZYZ":J.set(H*_,H*F,K*q,K*G);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+W)}}function h$(J,$){switch($.constructor){case Float32Array:return J;case Uint32Array:return J/4294967295;case Uint16Array:return J/65535;case Uint8Array:return J/255;case Int32Array:return Math.max(J/2147483647,-1);case Int16Array:return Math.max(J/32767,-1);case Int8Array:return Math.max(J/127,-1);default:throw Error("Invalid component type.")}}function dJ(J,$){switch($.constructor){case Float32Array:return J;case Uint32Array:return Math.round(J*4294967295);case Uint16Array:return Math.round(J*65535);case Uint8Array:return Math.round(J*255);case Int32Array:return Math.round(J*2147483647);case Int16Array:return Math.round(J*32767);case Int8Array:return Math.round(J*127);default:throw Error("Invalid component type.")}}var E5={DEG2RAD:a8,RAD2DEG:S0,generateUUID:u$,clamp:G$,euclideanModulo:N5,mapLinear:EH,inverseLerp:_H,lerp:Q7,damp:DH,pingpong:RH,smoothstep:OH,smootherstep:MH,randInt:zH,randFloat:BH,randFloatSpread:IH,seededRandom:wH,degToRad:kH,radToDeg:LH,isPowerOfTwo:e6,ceilPowerOfTwo:CH,floorPowerOfTwo:z9,setQuaternionFromProperEuler:AH,normalize:dJ,denormalize:h$};class l{constructor(J=0,$=0){l.prototype.isVector2=!0,this.x=J,this.y=$}get width(){return this.x}set width(J){this.x=J}get height(){return this.y}set height(J){this.y=J}set(J,$){return this.x=J,this.y=$,this}setScalar(J){return this.x=J,this.y=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setComponent(J,$){switch(J){case 0:this.x=$;break;case 1:this.y=$;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y)}copy(J){return this.x=J.x,this.y=J.y,this}add(J){return this.x+=J.x,this.y+=J.y,this}addScalar(J){return this.x+=J,this.y+=J,this}addVectors(J,$){return this.x=J.x+$.x,this.y=J.y+$.y,this}addScaledVector(J,$){return this.x+=J.x*$,this.y+=J.y*$,this}sub(J){return this.x-=J.x,this.y-=J.y,this}subScalar(J){return this.x-=J,this.y-=J,this}subVectors(J,$){return this.x=J.x-$.x,this.y=J.y-$.y,this}multiply(J){return this.x*=J.x,this.y*=J.y,this}multiplyScalar(J){return this.x*=J,this.y*=J,this}divide(J){return this.x/=J.x,this.y/=J.y,this}divideScalar(J){return this.multiplyScalar(1/J)}applyMatrix3(J){let $=this.x,Z=this.y,Q=J.elements;return this.x=Q[0]*$+Q[3]*Z+Q[6],this.y=Q[1]*$+Q[4]*Z+Q[7],this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this}clamp(J,$){return this.x=Math.max(J.x,Math.min($.x,this.x)),this.y=Math.max(J.y,Math.min($.y,this.y)),this}clampScalar(J,$){return this.x=Math.max(J,Math.min($,this.x)),this.y=Math.max(J,Math.min($,this.y)),this}clampLength(J,$){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(Math.max(J,Math.min($,Z)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(J){return this.x*J.x+this.y*J.y}cross(J){return this.x*J.y-this.y*J.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(J){let $=Math.sqrt(this.lengthSq()*J.lengthSq());if($===0)return Math.PI/2;let Z=this.dot(J)/$;return Math.acos(G$(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let $=this.x-J.x,Z=this.y-J.y;return $*$+Z*Z}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,$){return this.x+=(J.x-this.x)*$,this.y+=(J.y-this.y)*$,this}lerpVectors(J,$,Z){return this.x=J.x+($.x-J.x)*Z,this.y=J.y+($.y-J.y)*Z,this}equals(J){return J.x===this.x&&J.y===this.y}fromArray(J,$=0){return this.x=J[$],this.y=J[$+1],this}toArray(J=[],$=0){return J[$]=this.x,J[$+1]=this.y,J}fromBufferAttribute(J,$){return this.x=J.getX($),this.y=J.getY($),this}rotateAround(J,$){let Z=Math.cos($),Q=Math.sin($),W=this.x-J.x,X=this.y-J.y;return this.x=W*Z-X*Q+J.x,this.y=W*Q+X*Z+J.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class nJ{constructor(J,$,Z,Q,W,X,Y,K,H){if(nJ.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],J!==void 0)this.set(J,$,Z,Q,W,X,Y,K,H)}set(J,$,Z,Q,W,X,Y,K,H){let G=this.elements;return G[0]=J,G[1]=Q,G[2]=Y,G[3]=$,G[4]=W,G[5]=K,G[6]=Z,G[7]=X,G[8]=H,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(J){let $=this.elements,Z=J.elements;return $[0]=Z[0],$[1]=Z[1],$[2]=Z[2],$[3]=Z[3],$[4]=Z[4],$[5]=Z[5],$[6]=Z[6],$[7]=Z[7],$[8]=Z[8],this}extractBasis(J,$,Z){return J.setFromMatrix3Column(this,0),$.setFromMatrix3Column(this,1),Z.setFromMatrix3Column(this,2),this}setFromMatrix4(J){let $=J.elements;return this.set($[0],$[4],$[8],$[1],$[5],$[9],$[2],$[6],$[10]),this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,$){let Z=J.elements,Q=$.elements,W=this.elements,X=Z[0],Y=Z[3],K=Z[6],H=Z[1],G=Z[4],q=Z[7],U=Z[2],V=Z[5],F=Z[8],_=Q[0],D=Q[3],E=Q[6],N=Q[1],R=Q[4],O=Q[7],I=Q[2],A=Q[5],B=Q[8];return W[0]=X*_+Y*N+K*I,W[3]=X*D+Y*R+K*A,W[6]=X*E+Y*O+K*B,W[1]=H*_+G*N+q*I,W[4]=H*D+G*R+q*A,W[7]=H*E+G*O+q*B,W[2]=U*_+V*N+F*I,W[5]=U*D+V*R+F*A,W[8]=U*E+V*O+F*B,this}multiplyScalar(J){let $=this.elements;return $[0]*=J,$[3]*=J,$[6]*=J,$[1]*=J,$[4]*=J,$[7]*=J,$[2]*=J,$[5]*=J,$[8]*=J,this}determinant(){let J=this.elements,$=J[0],Z=J[1],Q=J[2],W=J[3],X=J[4],Y=J[5],K=J[6],H=J[7],G=J[8];return $*X*G-$*Y*H-Z*W*G+Z*Y*K+Q*W*H-Q*X*K}invert(){let J=this.elements,$=J[0],Z=J[1],Q=J[2],W=J[3],X=J[4],Y=J[5],K=J[6],H=J[7],G=J[8],q=G*X-Y*H,U=Y*K-G*W,V=H*W-X*K,F=$*q+Z*U+Q*V;if(F===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/F;return J[0]=q*_,J[1]=(Q*H-G*Z)*_,J[2]=(Y*Z-Q*X)*_,J[3]=U*_,J[4]=(G*$-Q*K)*_,J[5]=(Q*W-Y*$)*_,J[6]=V*_,J[7]=(Z*K-H*$)*_,J[8]=(X*$-Z*W)*_,this}transpose(){let J,$=this.elements;return J=$[1],$[1]=$[3],$[3]=J,J=$[2],$[2]=$[6],$[6]=J,J=$[5],$[5]=$[7],$[7]=J,this}getNormalMatrix(J){return this.setFromMatrix4(J).invert().transpose()}transposeIntoArray(J){let $=this.elements;return J[0]=$[0],J[1]=$[3],J[2]=$[6],J[3]=$[1],J[4]=$[4],J[5]=$[7],J[6]=$[2],J[7]=$[5],J[8]=$[8],this}setUvTransform(J,$,Z,Q,W,X,Y){let K=Math.cos(W),H=Math.sin(W);return this.set(Z*K,Z*H,-Z*(K*X+H*Y)+X+J,-Q*H,Q*K,-Q*(-H*X+K*Y)+Y+$,0,0,1),this}scale(J,$){return this.premultiply(D6.makeScale(J,$)),this}rotate(J){return this.premultiply(D6.makeRotation(-J)),this}translate(J,$){return this.premultiply(D6.makeTranslation(J,$)),this}makeTranslation(J,$){if(J.isVector2)this.set(1,0,J.x,0,1,J.y,0,0,1);else this.set(1,0,J,0,1,$,0,0,1);return this}makeRotation(J){let $=Math.cos(J),Z=Math.sin(J);return this.set($,-Z,0,Z,$,0,0,0,1),this}makeScale(J,$){return this.set(J,0,0,0,$,0,0,0,1),this}equals(J){let $=this.elements,Z=J.elements;for(let Q=0;Q<9;Q++)if($[Q]!==Z[Q])return!1;return!0}fromArray(J,$=0){for(let Z=0;Z<9;Z++)this.elements[Z]=J[Z+$];return this}toArray(J=[],$=0){let Z=this.elements;return J[$]=Z[0],J[$+1]=Z[1],J[$+2]=Z[2],J[$+3]=Z[3],J[$+4]=Z[4],J[$+5]=Z[5],J[$+6]=Z[6],J[$+7]=Z[7],J[$+8]=Z[8],J}clone(){return new this.constructor().fromArray(this.elements)}}var D6=new nJ;function aQ(J){for(let $=J.length-1;$>=0;--$)if(J[$]>=65535)return!0;return!1}var PH={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};function L0(J,$){return new PH[J]($)}function H7(J){return document.createElementNS("http://www.w3.org/1999/xhtml",J)}function rQ(){let J=H7("canvas");return J.style.display="block",J}var BZ={};function W7(J){if(J in BZ)return;BZ[J]=!0,console.warn(J)}var IZ=new nJ().set(0.8224621,0.177538,0,0.0331941,0.9668058,0,0.0170827,0.0723974,0.9105199),wZ=new nJ().set(1.2249401,-0.2249404,0,-0.0420569,1.0420571,0,-0.0196376,-0.0786361,1.0982735),A7={["srgb-linear"]:{transfer:"linear",primaries:"rec709",toReference:(J)=>J,fromReference:(J)=>J},["srgb"]:{transfer:"srgb",primaries:"rec709",toReference:(J)=>J.convertSRGBToLinear(),fromReference:(J)=>J.convertLinearToSRGB()},["display-p3-linear"]:{transfer:"linear",primaries:"p3",toReference:(J)=>J.applyMatrix3(wZ),fromReference:(J)=>J.applyMatrix3(IZ)},["display-p3"]:{transfer:"srgb",primaries:"p3",toReference:(J)=>J.convertSRGBToLinear().applyMatrix3(wZ),fromReference:(J)=>J.applyMatrix3(IZ).convertLinearToSRGB()}},TH=new Set(["srgb-linear","display-p3-linear"]),J$={enabled:!0,_workingColorSpace:"srgb-linear",get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(J){if(!TH.has(J))throw Error(`Unsupported working color space, "${J}".`);this._workingColorSpace=J},convert:function(J,$,Z){if(this.enabled===!1||$===Z||!$||!Z)return J;let Q=A7[$].toReference,W=A7[Z].fromReference;return W(Q(J))},fromWorkingColorSpace:function(J,$){return this.convert(J,this._workingColorSpace,$)},toWorkingColorSpace:function(J,$){return this.convert(J,$,this._workingColorSpace)},getPrimaries:function(J){return A7[J].primaries},getTransfer:function(J){if(J==="")return"linear";return A7[J].transfer}};function T0(J){return J<0.04045?J*0.0773993808:Math.pow(J*0.9478672986+0.0521327014,2.4)}function R6(J){return J<0.0031308?J*12.92:1.055*Math.pow(J,0.41666)-0.055}var X0;class k9{static getDataURL(J){if(/^data:/i.test(J.src))return J.src;if(typeof HTMLCanvasElement>"u")return J.src;let $;if(J instanceof HTMLCanvasElement)$=J;else{if(X0===void 0)X0=H7("canvas");X0.width=J.width,X0.height=J.height;let Z=X0.getContext("2d");if(J instanceof ImageData)Z.putImageData(J,0,0);else Z.drawImage(J,0,0,J.width,J.height);$=X0}if($.width>2048||$.height>2048)return console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",J),$.toDataURL("image/jpeg",0.6);else return $.toDataURL("image/png")}static sRGBToLinear(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap){let $=H7("canvas");$.width=J.width,$.height=J.height;let Z=$.getContext("2d");Z.drawImage(J,0,0,J.width,J.height);let Q=Z.getImageData(0,0,J.width,J.height),W=Q.data;for(let X=0;X<W.length;X++)W[X]=T0(W[X]/255)*255;return Z.putImageData(Q,0,0),$}else if(J.data){let $=J.data.slice(0);for(let Z=0;Z<$.length;Z++)if($ instanceof Uint8Array||$ instanceof Uint8ClampedArray)$[Z]=Math.floor(T0($[Z]/255)*255);else $[Z]=T0($[Z]);return{data:$,width:J.width,height:J.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),J}}var SH=0;class L8{constructor(J=null){this.isSource=!0,Object.defineProperty(this,"id",{value:SH++}),this.uuid=u$(),this.data=J,this.version=0}set needsUpdate(J){if(J===!0)this.version++}toJSON(J){let $=J===void 0||typeof J==="string";if(!$&&J.images[this.uuid]!==void 0)return J.images[this.uuid];let Z={uuid:this.uuid,url:""},Q=this.data;if(Q!==null){let W;if(Array.isArray(Q)){W=[];for(let X=0,Y=Q.length;X<Y;X++)if(Q[X].isDataTexture)W.push(O6(Q[X].image));else W.push(O6(Q[X]))}else W=O6(Q);Z.url=W}if(!$)J.images[this.uuid]=Z;return Z}}function O6(J){if(typeof HTMLImageElement<"u"&&J instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&J instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&J instanceof ImageBitmap)return k9.getDataURL(J);else if(J.data)return{data:Array.from(J.data),width:J.width,height:J.height,type:J.data.constructor.name};else return console.warn("THREE.Texture: Unable to serialize Texture."),{}}var fH=0;class F$ extends c${constructor(J=F$.DEFAULT_IMAGE,$=F$.DEFAULT_MAPPING,Z=1001,Q=1001,W=1006,X=1008,Y=1023,K=1009,H=F$.DEFAULT_ANISOTROPY,G=""){super();if(this.isTexture=!0,Object.defineProperty(this,"id",{value:fH++}),this.uuid=u$(),this.name="",this.source=new L8(J),this.mipmaps=[],this.mapping=$,this.channel=0,this.wrapS=Z,this.wrapT=Q,this.magFilter=W,this.minFilter=X,this.anisotropy=H,this.format=Y,this.internalFormat=null,this.type=K,this.offset=new l(0,0),this.repeat=new l(1,1),this.center=new l(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nJ,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof G==="string")this.colorSpace=G;else W7("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=G===3001?"srgb":"";this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(J=null){this.source.data=J}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(J){return this.name=J.name,this.source=J.source,this.mipmaps=J.mipmaps.slice(0),this.mapping=J.mapping,this.channel=J.channel,this.wrapS=J.wrapS,this.wrapT=J.wrapT,this.magFilter=J.magFilter,this.minFilter=J.minFilter,this.anisotropy=J.anisotropy,this.format=J.format,this.internalFormat=J.internalFormat,this.type=J.type,this.offset.copy(J.offset),this.repeat.copy(J.repeat),this.center.copy(J.center),this.rotation=J.rotation,this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrix.copy(J.matrix),this.generateMipmaps=J.generateMipmaps,this.premultiplyAlpha=J.premultiplyAlpha,this.flipY=J.flipY,this.unpackAlignment=J.unpackAlignment,this.colorSpace=J.colorSpace,this.userData=JSON.parse(JSON.stringify(J.userData)),this.needsUpdate=!0,this}toJSON(J){let $=J===void 0||typeof J==="string";if(!$&&J.textures[this.uuid]!==void 0)return J.textures[this.uuid];let Z={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(J).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};if(Object.keys(this.userData).length>0)Z.userData=this.userData;if(!$)J.textures[this.uuid]=Z;return Z}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(J){if(this.mapping!==300)return J;if(J.applyMatrix3(this.matrix),J.x<0||J.x>1)switch(this.wrapS){case 1000:J.x=J.x-Math.floor(J.x);break;case 1001:J.x=J.x<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.x)%2)===1)J.x=Math.ceil(J.x)-J.x;else J.x=J.x-Math.floor(J.x);break}if(J.y<0||J.y>1)switch(this.wrapT){case 1000:J.y=J.y-Math.floor(J.y);break;case 1001:J.y=J.y<0?0:1;break;case 1002:if(Math.abs(Math.floor(J.y)%2)===1)J.y=Math.ceil(J.y)-J.y;else J.y=J.y-Math.floor(J.y);break}if(this.flipY)J.y=1-J.y;return J}set needsUpdate(J){if(J===!0)this.version++,this.source.needsUpdate=!0}get encoding(){return W7("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace==="srgb"?3001:3000}set encoding(J){W7("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=J===3001?"srgb":""}}F$.DEFAULT_IMAGE=null;F$.DEFAULT_MAPPING=300;F$.DEFAULT_ANISOTROPY=1;class Q${constructor(J=0,$=0,Z=0,Q=1){Q$.prototype.isVector4=!0,this.x=J,this.y=$,this.z=Z,this.w=Q}get width(){return this.z}set width(J){this.z=J}get height(){return this.w}set height(J){this.w=J}set(J,$,Z,Q){return this.x=J,this.y=$,this.z=Z,this.w=Q,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this.w=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setW(J){return this.w=J,this}setComponent(J,$){switch(J){case 0:this.x=$;break;case 1:this.y=$;break;case 2:this.z=$;break;case 3:this.w=$;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this.w=J.w!==void 0?J.w:1,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this.w+=J.w,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this.w+=J,this}addVectors(J,$){return this.x=J.x+$.x,this.y=J.y+$.y,this.z=J.z+$.z,this.w=J.w+$.w,this}addScaledVector(J,$){return this.x+=J.x*$,this.y+=J.y*$,this.z+=J.z*$,this.w+=J.w*$,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this.w-=J.w,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this.w-=J,this}subVectors(J,$){return this.x=J.x-$.x,this.y=J.y-$.y,this.z=J.z-$.z,this.w=J.w-$.w,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this.w*=J.w,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this.w*=J,this}applyMatrix4(J){let $=this.x,Z=this.y,Q=this.z,W=this.w,X=J.elements;return this.x=X[0]*$+X[4]*Z+X[8]*Q+X[12]*W,this.y=X[1]*$+X[5]*Z+X[9]*Q+X[13]*W,this.z=X[2]*$+X[6]*Z+X[10]*Q+X[14]*W,this.w=X[3]*$+X[7]*Z+X[11]*Q+X[15]*W,this}divideScalar(J){return this.multiplyScalar(1/J)}setAxisAngleFromQuaternion(J){this.w=2*Math.acos(J.w);let $=Math.sqrt(1-J.w*J.w);if($<0.0001)this.x=1,this.y=0,this.z=0;else this.x=J.x/$,this.y=J.y/$,this.z=J.z/$;return this}setAxisAngleFromRotationMatrix(J){let $,Z,Q,W,X=0.01,Y=0.1,K=J.elements,H=K[0],G=K[4],q=K[8],U=K[1],V=K[5],F=K[9],_=K[2],D=K[6],E=K[10];if(Math.abs(G-U)<0.01&&Math.abs(q-_)<0.01&&Math.abs(F-D)<0.01){if(Math.abs(G+U)<0.1&&Math.abs(q+_)<0.1&&Math.abs(F+D)<0.1&&Math.abs(H+V+E-3)<0.1)return this.set(1,0,0,0),this;$=Math.PI;let R=(H+1)/2,O=(V+1)/2,I=(E+1)/2,A=(G+U)/4,B=(q+_)/4,P=(F+D)/4;if(R>O&&R>I)if(R<0.01)Z=0,Q=0.707106781,W=0.707106781;else Z=Math.sqrt(R),Q=A/Z,W=B/Z;else if(O>I)if(O<0.01)Z=0.707106781,Q=0,W=0.707106781;else Q=Math.sqrt(O),Z=A/Q,W=P/Q;else if(I<0.01)Z=0.707106781,Q=0.707106781,W=0;else W=Math.sqrt(I),Z=B/W,Q=P/W;return this.set(Z,Q,W,$),this}let N=Math.sqrt((D-F)*(D-F)+(q-_)*(q-_)+(U-G)*(U-G));if(Math.abs(N)<0.001)N=1;return this.x=(D-F)/N,this.y=(q-_)/N,this.z=(U-G)/N,this.w=Math.acos((H+V+E-1)/2),this}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this.w=Math.min(this.w,J.w),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this.w=Math.max(this.w,J.w),this}clamp(J,$){return this.x=Math.max(J.x,Math.min($.x,this.x)),this.y=Math.max(J.y,Math.min($.y,this.y)),this.z=Math.max(J.z,Math.min($.z,this.z)),this.w=Math.max(J.w,Math.min($.w,this.w)),this}clampScalar(J,$){return this.x=Math.max(J,Math.min($,this.x)),this.y=Math.max(J,Math.min($,this.y)),this.z=Math.max(J,Math.min($,this.z)),this.w=Math.max(J,Math.min($,this.w)),this}clampLength(J,$){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(Math.max(J,Math.min($,Z)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z+this.w*J.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,$){return this.x+=(J.x-this.x)*$,this.y+=(J.y-this.y)*$,this.z+=(J.z-this.z)*$,this.w+=(J.w-this.w)*$,this}lerpVectors(J,$,Z){return this.x=J.x+($.x-J.x)*Z,this.y=J.y+($.y-J.y)*Z,this.z=J.z+($.z-J.z)*Z,this.w=J.w+($.w-J.w)*Z,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z&&J.w===this.w}fromArray(J,$=0){return this.x=J[$],this.y=J[$+1],this.z=J[$+2],this.w=J[$+3],this}toArray(J=[],$=0){return J[$]=this.x,J[$+1]=this.y,J[$+2]=this.z,J[$+3]=this.w,J}fromBufferAttribute(J,$){return this.x=J.getX($),this.y=J.getY($),this.z=J.getZ($),this.w=J.getW($),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class _5 extends c${constructor(J=1,$=1,Z={}){super();this.isRenderTarget=!0,this.width=J,this.height=$,this.depth=1,this.scissor=new Q$(0,0,J,$),this.scissorTest=!1,this.viewport=new Q$(0,0,J,$);let Q={width:J,height:$,depth:1};if(Z.encoding!==void 0)W7("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),Z.colorSpace=Z.encoding===3001?"srgb":"";Z=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},Z),this.texture=new F$(Q,Z.mapping,Z.wrapS,Z.wrapT,Z.magFilter,Z.minFilter,Z.format,Z.type,Z.anisotropy,Z.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=Z.generateMipmaps,this.texture.internalFormat=Z.internalFormat,this.depthBuffer=Z.depthBuffer,this.stencilBuffer=Z.stencilBuffer,this.depthTexture=Z.depthTexture,this.samples=Z.samples}setSize(J,$,Z=1){if(this.width!==J||this.height!==$||this.depth!==Z)this.width=J,this.height=$,this.depth=Z,this.texture.image.width=J,this.texture.image.height=$,this.texture.image.depth=Z,this.dispose();this.viewport.set(0,0,J,$),this.scissor.set(0,0,J,$)}clone(){return new this.constructor().copy(this)}copy(J){this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.texture=J.texture.clone(),this.texture.isRenderTargetTexture=!0;let $=Object.assign({},J.texture.image);if(this.texture.source=new L8($),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();return this.samples=J.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class I$ extends _5{constructor(J=1,$=1,Z={}){super(J,$,Z);this.isWebGLRenderTarget=!0}}class V7 extends F${constructor(J=null,$=1,Z=1,Q=1){super(null);this.isDataArrayTexture=!0,this.image={data:J,width:$,height:Z,depth:Q},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class tQ extends I${constructor(J=1,$=1,Z=1,Q={}){super(J,$,Q);this.isWebGLArrayRenderTarget=!0,this.depth=Z,this.texture=new V7(null,J,$,Z),this.texture.isRenderTargetTexture=!0}}class L9 extends F${constructor(J=null,$=1,Z=1,Q=1){super(null);this.isData3DTexture=!0,this.image={data:J,width:$,height:Z,depth:Q},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class eQ extends I${constructor(J=1,$=1,Z=1,Q={}){super(J,$,Q);this.isWebGL3DRenderTarget=!0,this.depth=Z,this.texture=new L9(null,J,$,Z),this.texture.isRenderTargetTexture=!0}}class JW extends I${constructor(J=1,$=1,Z=1,Q={}){super(J,$,Q);this.isWebGLMultipleRenderTargets=!0;let W=this.texture;this.texture=[];for(let X=0;X<Z;X++)this.texture[X]=W.clone(),this.texture[X].isRenderTargetTexture=!0}setSize(J,$,Z=1){if(this.width!==J||this.height!==$||this.depth!==Z){this.width=J,this.height=$,this.depth=Z;for(let Q=0,W=this.texture.length;Q<W;Q++)this.texture[Q].image.width=J,this.texture[Q].image.height=$,this.texture[Q].image.depth=Z;this.dispose()}this.viewport.set(0,0,J,$),this.scissor.set(0,0,J,$)}copy(J){if(this.dispose(),this.width=J.width,this.height=J.height,this.depth=J.depth,this.scissor.copy(J.scissor),this.scissorTest=J.scissorTest,this.viewport.copy(J.viewport),this.depthBuffer=J.depthBuffer,this.stencilBuffer=J.stencilBuffer,J.depthTexture!==null)this.depthTexture=J.depthTexture.clone();this.texture.length=0;for(let $=0,Z=J.texture.length;$<Z;$++)this.texture[$]=J.texture[$].clone(),this.texture[$].isRenderTargetTexture=!0;return this}}class B${constructor(J=0,$=0,Z=0,Q=1){this.isQuaternion=!0,this._x=J,this._y=$,this._z=Z,this._w=Q}static slerpFlat(J,$,Z,Q,W,X,Y){let K=Z[Q+0],H=Z[Q+1],G=Z[Q+2],q=Z[Q+3],U=W[X+0],V=W[X+1],F=W[X+2],_=W[X+3];if(Y===0){J[$+0]=K,J[$+1]=H,J[$+2]=G,J[$+3]=q;return}if(Y===1){J[$+0]=U,J[$+1]=V,J[$+2]=F,J[$+3]=_;return}if(q!==_||K!==U||H!==V||G!==F){let D=1-Y,E=K*U+H*V+G*F+q*_,N=E>=0?1:-1,R=1-E*E;if(R>Number.EPSILON){let I=Math.sqrt(R),A=Math.atan2(I,E*N);D=Math.sin(D*A)/I,Y=Math.sin(Y*A)/I}let O=Y*N;if(K=K*D+U*O,H=H*D+V*O,G=G*D+F*O,q=q*D+_*O,D===1-Y){let I=1/Math.sqrt(K*K+H*H+G*G+q*q);K*=I,H*=I,G*=I,q*=I}}J[$]=K,J[$+1]=H,J[$+2]=G,J[$+3]=q}static multiplyQuaternionsFlat(J,$,Z,Q,W,X){let Y=Z[Q],K=Z[Q+1],H=Z[Q+2],G=Z[Q+3],q=W[X],U=W[X+1],V=W[X+2],F=W[X+3];return J[$]=Y*F+G*q+K*V-H*U,J[$+1]=K*F+G*U+H*q-Y*V,J[$+2]=H*F+G*V+Y*U-K*q,J[$+3]=G*F-Y*q-K*U-H*V,J}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get w(){return this._w}set w(J){this._w=J,this._onChangeCallback()}set(J,$,Z,Q){return this._x=J,this._y=$,this._z=Z,this._w=Q,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(J){return this._x=J.x,this._y=J.y,this._z=J.z,this._w=J.w,this._onChangeCallback(),this}setFromEuler(J,$=!0){let{_x:Z,_y:Q,_z:W,_order:X}=J,Y=Math.cos,K=Math.sin,H=Y(Z/2),G=Y(Q/2),q=Y(W/2),U=K(Z/2),V=K(Q/2),F=K(W/2);switch(X){case"XYZ":this._x=U*G*q+H*V*F,this._y=H*V*q-U*G*F,this._z=H*G*F+U*V*q,this._w=H*G*q-U*V*F;break;case"YXZ":this._x=U*G*q+H*V*F,this._y=H*V*q-U*G*F,this._z=H*G*F-U*V*q,this._w=H*G*q+U*V*F;break;case"ZXY":this._x=U*G*q-H*V*F,this._y=H*V*q+U*G*F,this._z=H*G*F+U*V*q,this._w=H*G*q-U*V*F;break;case"ZYX":this._x=U*G*q-H*V*F,this._y=H*V*q+U*G*F,this._z=H*G*F-U*V*q,this._w=H*G*q+U*V*F;break;case"YZX":this._x=U*G*q+H*V*F,this._y=H*V*q+U*G*F,this._z=H*G*F-U*V*q,this._w=H*G*q-U*V*F;break;case"XZY":this._x=U*G*q-H*V*F,this._y=H*V*q-U*G*F,this._z=H*G*F+U*V*q,this._w=H*G*q+U*V*F;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+X)}if($===!0)this._onChangeCallback();return this}setFromAxisAngle(J,$){let Z=$/2,Q=Math.sin(Z);return this._x=J.x*Q,this._y=J.y*Q,this._z=J.z*Q,this._w=Math.cos(Z),this._onChangeCallback(),this}setFromRotationMatrix(J){let $=J.elements,Z=$[0],Q=$[4],W=$[8],X=$[1],Y=$[5],K=$[9],H=$[2],G=$[6],q=$[10],U=Z+Y+q;if(U>0){let V=0.5/Math.sqrt(U+1);this._w=0.25/V,this._x=(G-K)*V,this._y=(W-H)*V,this._z=(X-Q)*V}else if(Z>Y&&Z>q){let V=2*Math.sqrt(1+Z-Y-q);this._w=(G-K)/V,this._x=0.25*V,this._y=(Q+X)/V,this._z=(W+H)/V}else if(Y>q){let V=2*Math.sqrt(1+Y-Z-q);this._w=(W-H)/V,this._x=(Q+X)/V,this._y=0.25*V,this._z=(K+G)/V}else{let V=2*Math.sqrt(1+q-Z-Y);this._w=(X-Q)/V,this._x=(W+H)/V,this._y=(K+G)/V,this._z=0.25*V}return this._onChangeCallback(),this}setFromUnitVectors(J,$){let Z=J.dot($)+1;if(Z<Number.EPSILON)if(Z=0,Math.abs(J.x)>Math.abs(J.z))this._x=-J.y,this._y=J.x,this._z=0,this._w=Z;else this._x=0,this._y=-J.z,this._z=J.y,this._w=Z;else this._x=J.y*$.z-J.z*$.y,this._y=J.z*$.x-J.x*$.z,this._z=J.x*$.y-J.y*$.x,this._w=Z;return this.normalize()}angleTo(J){return 2*Math.acos(Math.abs(G$(this.dot(J),-1,1)))}rotateTowards(J,$){let Z=this.angleTo(J);if(Z===0)return this;let Q=Math.min(1,$/Z);return this.slerp(J,Q),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(J){return this._x*J._x+this._y*J._y+this._z*J._z+this._w*J._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let J=this.length();if(J===0)this._x=0,this._y=0,this._z=0,this._w=1;else J=1/J,this._x=this._x*J,this._y=this._y*J,this._z=this._z*J,this._w=this._w*J;return this._onChangeCallback(),this}multiply(J){return this.multiplyQuaternions(this,J)}premultiply(J){return this.multiplyQuaternions(J,this)}multiplyQuaternions(J,$){let{_x:Z,_y:Q,_z:W,_w:X}=J,Y=$._x,K=$._y,H=$._z,G=$._w;return this._x=Z*G+X*Y+Q*H-W*K,this._y=Q*G+X*K+W*Y-Z*H,this._z=W*G+X*H+Z*K-Q*Y,this._w=X*G-Z*Y-Q*K-W*H,this._onChangeCallback(),this}slerp(J,$){if($===0)return this;if($===1)return this.copy(J);let Z=this._x,Q=this._y,W=this._z,X=this._w,Y=X*J._w+Z*J._x+Q*J._y+W*J._z;if(Y<0)this._w=-J._w,this._x=-J._x,this._y=-J._y,this._z=-J._z,Y=-Y;else this.copy(J);if(Y>=1)return this._w=X,this._x=Z,this._y=Q,this._z=W,this;let K=1-Y*Y;if(K<=Number.EPSILON){let V=1-$;return this._w=V*X+$*this._w,this._x=V*Z+$*this._x,this._y=V*Q+$*this._y,this._z=V*W+$*this._z,this.normalize(),this}let H=Math.sqrt(K),G=Math.atan2(H,Y),q=Math.sin((1-$)*G)/H,U=Math.sin($*G)/H;return this._w=X*q+this._w*U,this._x=Z*q+this._x*U,this._y=Q*q+this._y*U,this._z=W*q+this._z*U,this._onChangeCallback(),this}slerpQuaternions(J,$,Z){return this.copy(J).slerp($,Z)}random(){let J=Math.random(),$=Math.sqrt(1-J),Z=Math.sqrt(J),Q=2*Math.PI*Math.random(),W=2*Math.PI*Math.random();return this.set($*Math.cos(Q),Z*Math.sin(W),Z*Math.cos(W),$*Math.sin(Q))}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._w===this._w}fromArray(J,$=0){return this._x=J[$],this._y=J[$+1],this._z=J[$+2],this._w=J[$+3],this._onChangeCallback(),this}toArray(J=[],$=0){return J[$]=this._x,J[$+1]=this._y,J[$+2]=this._z,J[$+3]=this._w,J}fromBufferAttribute(J,$){return this._x=J.getX($),this._y=J.getY($),this._z=J.getZ($),this._w=J.getW($),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class k{constructor(J=0,$=0,Z=0){k.prototype.isVector3=!0,this.x=J,this.y=$,this.z=Z}set(J,$,Z){if(Z===void 0)Z=this.z;return this.x=J,this.y=$,this.z=Z,this}setScalar(J){return this.x=J,this.y=J,this.z=J,this}setX(J){return this.x=J,this}setY(J){return this.y=J,this}setZ(J){return this.z=J,this}setComponent(J,$){switch(J){case 0:this.x=$;break;case 1:this.y=$;break;case 2:this.z=$;break;default:throw Error("index is out of range: "+J)}return this}getComponent(J){switch(J){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error("index is out of range: "+J)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(J){return this.x=J.x,this.y=J.y,this.z=J.z,this}add(J){return this.x+=J.x,this.y+=J.y,this.z+=J.z,this}addScalar(J){return this.x+=J,this.y+=J,this.z+=J,this}addVectors(J,$){return this.x=J.x+$.x,this.y=J.y+$.y,this.z=J.z+$.z,this}addScaledVector(J,$){return this.x+=J.x*$,this.y+=J.y*$,this.z+=J.z*$,this}sub(J){return this.x-=J.x,this.y-=J.y,this.z-=J.z,this}subScalar(J){return this.x-=J,this.y-=J,this.z-=J,this}subVectors(J,$){return this.x=J.x-$.x,this.y=J.y-$.y,this.z=J.z-$.z,this}multiply(J){return this.x*=J.x,this.y*=J.y,this.z*=J.z,this}multiplyScalar(J){return this.x*=J,this.y*=J,this.z*=J,this}multiplyVectors(J,$){return this.x=J.x*$.x,this.y=J.y*$.y,this.z=J.z*$.z,this}applyEuler(J){return this.applyQuaternion(kZ.setFromEuler(J))}applyAxisAngle(J,$){return this.applyQuaternion(kZ.setFromAxisAngle(J,$))}applyMatrix3(J){let $=this.x,Z=this.y,Q=this.z,W=J.elements;return this.x=W[0]*$+W[3]*Z+W[6]*Q,this.y=W[1]*$+W[4]*Z+W[7]*Q,this.z=W[2]*$+W[5]*Z+W[8]*Q,this}applyNormalMatrix(J){return this.applyMatrix3(J).normalize()}applyMatrix4(J){let $=this.x,Z=this.y,Q=this.z,W=J.elements,X=1/(W[3]*$+W[7]*Z+W[11]*Q+W[15]);return this.x=(W[0]*$+W[4]*Z+W[8]*Q+W[12])*X,this.y=(W[1]*$+W[5]*Z+W[9]*Q+W[13])*X,this.z=(W[2]*$+W[6]*Z+W[10]*Q+W[14])*X,this}applyQuaternion(J){let $=this.x,Z=this.y,Q=this.z,W=J.x,X=J.y,Y=J.z,K=J.w,H=2*(X*Q-Y*Z),G=2*(Y*$-W*Q),q=2*(W*Z-X*$);return this.x=$+K*H+X*q-Y*G,this.y=Z+K*G+Y*H-W*q,this.z=Q+K*q+W*G-X*H,this}project(J){return this.applyMatrix4(J.matrixWorldInverse).applyMatrix4(J.projectionMatrix)}unproject(J){return this.applyMatrix4(J.projectionMatrixInverse).applyMatrix4(J.matrixWorld)}transformDirection(J){let $=this.x,Z=this.y,Q=this.z,W=J.elements;return this.x=W[0]*$+W[4]*Z+W[8]*Q,this.y=W[1]*$+W[5]*Z+W[9]*Q,this.z=W[2]*$+W[6]*Z+W[10]*Q,this.normalize()}divide(J){return this.x/=J.x,this.y/=J.y,this.z/=J.z,this}divideScalar(J){return this.multiplyScalar(1/J)}min(J){return this.x=Math.min(this.x,J.x),this.y=Math.min(this.y,J.y),this.z=Math.min(this.z,J.z),this}max(J){return this.x=Math.max(this.x,J.x),this.y=Math.max(this.y,J.y),this.z=Math.max(this.z,J.z),this}clamp(J,$){return this.x=Math.max(J.x,Math.min($.x,this.x)),this.y=Math.max(J.y,Math.min($.y,this.y)),this.z=Math.max(J.z,Math.min($.z,this.z)),this}clampScalar(J,$){return this.x=Math.max(J,Math.min($,this.x)),this.y=Math.max(J,Math.min($,this.y)),this.z=Math.max(J,Math.min($,this.z)),this}clampLength(J,$){let Z=this.length();return this.divideScalar(Z||1).multiplyScalar(Math.max(J,Math.min($,Z)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(J){return this.x*J.x+this.y*J.y+this.z*J.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(J){return this.normalize().multiplyScalar(J)}lerp(J,$){return this.x+=(J.x-this.x)*$,this.y+=(J.y-this.y)*$,this.z+=(J.z-this.z)*$,this}lerpVectors(J,$,Z){return this.x=J.x+($.x-J.x)*Z,this.y=J.y+($.y-J.y)*Z,this.z=J.z+($.z-J.z)*Z,this}cross(J){return this.crossVectors(this,J)}crossVectors(J,$){let{x:Z,y:Q,z:W}=J,X=$.x,Y=$.y,K=$.z;return this.x=Q*K-W*Y,this.y=W*X-Z*K,this.z=Z*Y-Q*X,this}projectOnVector(J){let $=J.lengthSq();if($===0)return this.set(0,0,0);let Z=J.dot(this)/$;return this.copy(J).multiplyScalar(Z)}projectOnPlane(J){return M6.copy(this).projectOnVector(J),this.sub(M6)}reflect(J){return this.sub(M6.copy(J).multiplyScalar(2*this.dot(J)))}angleTo(J){let $=Math.sqrt(this.lengthSq()*J.lengthSq());if($===0)return Math.PI/2;let Z=this.dot(J)/$;return Math.acos(G$(Z,-1,1))}distanceTo(J){return Math.sqrt(this.distanceToSquared(J))}distanceToSquared(J){let $=this.x-J.x,Z=this.y-J.y,Q=this.z-J.z;return $*$+Z*Z+Q*Q}manhattanDistanceTo(J){return Math.abs(this.x-J.x)+Math.abs(this.y-J.y)+Math.abs(this.z-J.z)}setFromSpherical(J){return this.setFromSphericalCoords(J.radius,J.phi,J.theta)}setFromSphericalCoords(J,$,Z){let Q=Math.sin($)*J;return this.x=Q*Math.sin(Z),this.y=Math.cos($)*J,this.z=Q*Math.cos(Z),this}setFromCylindrical(J){return this.setFromCylindricalCoords(J.radius,J.theta,J.y)}setFromCylindricalCoords(J,$,Z){return this.x=J*Math.sin($),this.y=Z,this.z=J*Math.cos($),this}setFromMatrixPosition(J){let $=J.elements;return this.x=$[12],this.y=$[13],this.z=$[14],this}setFromMatrixScale(J){let $=this.setFromMatrixColumn(J,0).length(),Z=this.setFromMatrixColumn(J,1).length(),Q=this.setFromMatrixColumn(J,2).length();return this.x=$,this.y=Z,this.z=Q,this}setFromMatrixColumn(J,$){return this.fromArray(J.elements,$*4)}setFromMatrix3Column(J,$){return this.fromArray(J.elements,$*3)}setFromEuler(J){return this.x=J._x,this.y=J._y,this.z=J._z,this}setFromColor(J){return this.x=J.r,this.y=J.g,this.z=J.b,this}equals(J){return J.x===this.x&&J.y===this.y&&J.z===this.z}fromArray(J,$=0){return this.x=J[$],this.y=J[$+1],this.z=J[$+2],this}toArray(J=[],$=0){return J[$]=this.x,J[$+1]=this.y,J[$+2]=this.z,J}fromBufferAttribute(J,$){return this.x=J.getX($),this.y=J.getY($),this.z=J.getZ($),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let J=(Math.random()-0.5)*2,$=Math.random()*Math.PI*2,Z=Math.sqrt(1-J**2);return this.x=Z*Math.cos($),this.y=Z*Math.sin($),this.z=J,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}var M6=new k,kZ=new B$;class T${constructor(J=new k(1/0,1/0,1/0),$=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=J,this.max=$}set(J,$){return this.min.copy(J),this.max.copy($),this}setFromArray(J){this.makeEmpty();for(let $=0,Z=J.length;$<Z;$+=3)this.expandByPoint(o$.fromArray(J,$));return this}setFromBufferAttribute(J){this.makeEmpty();for(let $=0,Z=J.count;$<Z;$++)this.expandByPoint(o$.fromBufferAttribute(J,$));return this}setFromPoints(J){this.makeEmpty();for(let $=0,Z=J.length;$<Z;$++)this.expandByPoint(J[$]);return this}setFromCenterAndSize(J,$){let Z=o$.copy($).multiplyScalar(0.5);return this.min.copy(J).sub(Z),this.max.copy(J).add(Z),this}setFromObject(J,$=!1){return this.makeEmpty(),this.expandByObject(J,$)}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(J){return this.isEmpty()?J.set(0,0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}expandByObject(J,$=!1){J.updateWorldMatrix(!1,!1);let Z=J.geometry;if(Z!==void 0){let W=Z.getAttribute("position");if($===!0&&W!==void 0&&J.isInstancedMesh!==!0)for(let X=0,Y=W.count;X<Y;X++){if(J.isMesh===!0)J.getVertexPosition(X,o$);else o$.fromBufferAttribute(W,X);o$.applyMatrix4(J.matrixWorld),this.expandByPoint(o$)}else{if(J.boundingBox!==void 0){if(J.boundingBox===null)J.computeBoundingBox();P7.copy(J.boundingBox)}else{if(Z.boundingBox===null)Z.computeBoundingBox();P7.copy(Z.boundingBox)}P7.applyMatrix4(J.matrixWorld),this.union(P7)}}let Q=J.children;for(let W=0,X=Q.length;W<X;W++)this.expandByObject(Q[W],$);return this}containsPoint(J){return J.x<this.min.x||J.x>this.max.x||J.y<this.min.y||J.y>this.max.y||J.z<this.min.z||J.z>this.max.z?!1:!0}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y&&this.min.z<=J.min.z&&J.max.z<=this.max.z}getParameter(J,$){return $.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y),(J.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(J){return J.max.x<this.min.x||J.min.x>this.max.x||J.max.y<this.min.y||J.min.y>this.max.y||J.max.z<this.min.z||J.min.z>this.max.z?!1:!0}intersectsSphere(J){return this.clampPoint(J.center,o$),o$.distanceToSquared(J.center)<=J.radius*J.radius}intersectsPlane(J){let $,Z;if(J.normal.x>0)$=J.normal.x*this.min.x,Z=J.normal.x*this.max.x;else $=J.normal.x*this.max.x,Z=J.normal.x*this.min.x;if(J.normal.y>0)$+=J.normal.y*this.min.y,Z+=J.normal.y*this.max.y;else $+=J.normal.y*this.max.y,Z+=J.normal.y*this.min.y;if(J.normal.z>0)$+=J.normal.z*this.min.z,Z+=J.normal.z*this.max.z;else $+=J.normal.z*this.max.z,Z+=J.normal.z*this.min.z;return $<=-J.constant&&Z>=-J.constant}intersectsTriangle(J){if(this.isEmpty())return!1;this.getCenter(c0),T7.subVectors(this.max,c0),Y0.subVectors(J.a,c0),K0.subVectors(J.b,c0),H0.subVectors(J.c,c0),O8.subVectors(K0,Y0),M8.subVectors(H0,K0),x8.subVectors(Y0,H0);let $=[0,-O8.z,O8.y,0,-M8.z,M8.y,0,-x8.z,x8.y,O8.z,0,-O8.x,M8.z,0,-M8.x,x8.z,0,-x8.x,-O8.y,O8.x,0,-M8.y,M8.x,0,-x8.y,x8.x,0];if(!z6($,Y0,K0,H0,T7))return!1;if($=[1,0,0,0,1,0,0,0,1],!z6($,Y0,K0,H0,T7))return!1;return S7.crossVectors(O8,M8),$=[S7.x,S7.y,S7.z],z6($,Y0,K0,H0,T7)}clampPoint(J,$){return $.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,o$).distanceTo(J)}getBoundingSphere(J){if(this.isEmpty())J.makeEmpty();else this.getCenter(J.center),J.radius=this.getSize(o$).length()*0.5;return J}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}applyMatrix4(J){if(this.isEmpty())return this;return K8[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(J),K8[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(J),K8[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(J),K8[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(J),K8[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(J),K8[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(J),K8[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(J),K8[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(J),this.setFromPoints(K8),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var K8=[new k,new k,new k,new k,new k,new k,new k,new k],o$=new k,P7=new T$,Y0=new k,K0=new k,H0=new k,O8=new k,M8=new k,x8=new k,c0=new k,T7=new k,S7=new k,v8=new k;function z6(J,$,Z,Q,W){for(let X=0,Y=J.length-3;X<=Y;X+=3){v8.fromArray(J,X);let K=W.x*Math.abs(v8.x)+W.y*Math.abs(v8.y)+W.z*Math.abs(v8.z),H=$.dot(v8),G=Z.dot(v8),q=Q.dot(v8);if(Math.max(-Math.max(H,G,q),Math.min(H,G,q))>K)return!1}return!0}var yH=new T$,n0=new k,B6=new k;class w${constructor(J=new k,$=-1){this.isSphere=!0,this.center=J,this.radius=$}set(J,$){return this.center.copy(J),this.radius=$,this}setFromPoints(J,$){let Z=this.center;if($!==void 0)Z.copy($);else yH.setFromPoints(J).getCenter(Z);let Q=0;for(let W=0,X=J.length;W<X;W++)Q=Math.max(Q,Z.distanceToSquared(J[W]));return this.radius=Math.sqrt(Q),this}copy(J){return this.center.copy(J.center),this.radius=J.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(J){return J.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(J){return J.distanceTo(this.center)-this.radius}intersectsSphere(J){let $=this.radius+J.radius;return J.center.distanceToSquared(this.center)<=$*$}intersectsBox(J){return J.intersectsSphere(this)}intersectsPlane(J){return Math.abs(J.distanceToPoint(this.center))<=this.radius}clampPoint(J,$){let Z=this.center.distanceToSquared(J);if($.copy(J),Z>this.radius*this.radius)$.sub(this.center).normalize(),$.multiplyScalar(this.radius).add(this.center);return $}getBoundingBox(J){if(this.isEmpty())return J.makeEmpty(),J;return J.set(this.center,this.center),J.expandByScalar(this.radius),J}applyMatrix4(J){return this.center.applyMatrix4(J),this.radius=this.radius*J.getMaxScaleOnAxis(),this}translate(J){return this.center.add(J),this}expandByPoint(J){if(this.isEmpty())return this.center.copy(J),this.radius=0,this;n0.subVectors(J,this.center);let $=n0.lengthSq();if($>this.radius*this.radius){let Z=Math.sqrt($),Q=(Z-this.radius)*0.5;this.center.addScaledVector(n0,Q/Z),this.radius+=Q}return this}union(J){if(J.isEmpty())return this;if(this.isEmpty())return this.copy(J),this;if(this.center.equals(J.center)===!0)this.radius=Math.max(this.radius,J.radius);else B6.subVectors(J.center,this.center).setLength(J.radius),this.expandByPoint(n0.copy(J.center).add(B6)),this.expandByPoint(n0.copy(J.center).sub(B6));return this}equals(J){return J.center.equals(this.center)&&J.radius===this.radius}clone(){return new this.constructor().copy(this)}}var H8=new k,I6=new k,f7=new k,z8=new k,w6=new k,y7=new k,k6=new k;class _8{constructor(J=new k,$=new k(0,0,-1)){this.origin=J,this.direction=$}set(J,$){return this.origin.copy(J),this.direction.copy($),this}copy(J){return this.origin.copy(J.origin),this.direction.copy(J.direction),this}at(J,$){return $.copy(this.origin).addScaledVector(this.direction,J)}lookAt(J){return this.direction.copy(J).sub(this.origin).normalize(),this}recast(J){return this.origin.copy(this.at(J,H8)),this}closestPointToPoint(J,$){$.subVectors(J,this.origin);let Z=$.dot(this.direction);if(Z<0)return $.copy(this.origin);return $.copy(this.origin).addScaledVector(this.direction,Z)}distanceToPoint(J){return Math.sqrt(this.distanceSqToPoint(J))}distanceSqToPoint(J){let $=H8.subVectors(J,this.origin).dot(this.direction);if($<0)return this.origin.distanceToSquared(J);return H8.copy(this.origin).addScaledVector(this.direction,$),H8.distanceToSquared(J)}distanceSqToSegment(J,$,Z,Q){I6.copy(J).add($).multiplyScalar(0.5),f7.copy($).sub(J).normalize(),z8.copy(this.origin).sub(I6);let W=J.distanceTo($)*0.5,X=-this.direction.dot(f7),Y=z8.dot(this.direction),K=-z8.dot(f7),H=z8.lengthSq(),G=Math.abs(1-X*X),q,U,V,F;if(G>0)if(q=X*K-Y,U=X*Y-K,F=W*G,q>=0)if(U>=-F)if(U<=F){let _=1/G;q*=_,U*=_,V=q*(q+X*U+2*Y)+U*(X*q+U+2*K)+H}else U=W,q=Math.max(0,-(X*U+Y)),V=-q*q+U*(U+2*K)+H;else U=-W,q=Math.max(0,-(X*U+Y)),V=-q*q+U*(U+2*K)+H;else if(U<=-F)q=Math.max(0,-(-X*W+Y)),U=q>0?-W:Math.min(Math.max(-W,-K),W),V=-q*q+U*(U+2*K)+H;else if(U<=F)q=0,U=Math.min(Math.max(-W,-K),W),V=U*(U+2*K)+H;else q=Math.max(0,-(X*W+Y)),U=q>0?W:Math.min(Math.max(-W,-K),W),V=-q*q+U*(U+2*K)+H;else U=X>0?-W:W,q=Math.max(0,-(X*U+Y)),V=-q*q+U*(U+2*K)+H;if(Z)Z.copy(this.origin).addScaledVector(this.direction,q);if(Q)Q.copy(I6).addScaledVector(f7,U);return V}intersectSphere(J,$){H8.subVectors(J.center,this.origin);let Z=H8.dot(this.direction),Q=H8.dot(H8)-Z*Z,W=J.radius*J.radius;if(Q>W)return null;let X=Math.sqrt(W-Q),Y=Z-X,K=Z+X;if(K<0)return null;if(Y<0)return this.at(K,$);return this.at(Y,$)}intersectsSphere(J){return this.distanceSqToPoint(J.center)<=J.radius*J.radius}distanceToPlane(J){let $=J.normal.dot(this.direction);if($===0){if(J.distanceToPoint(this.origin)===0)return 0;return null}let Z=-(this.origin.dot(J.normal)+J.constant)/$;return Z>=0?Z:null}intersectPlane(J,$){let Z=this.distanceToPlane(J);if(Z===null)return null;return this.at(Z,$)}intersectsPlane(J){let $=J.distanceToPoint(this.origin);if($===0)return!0;if(J.normal.dot(this.direction)*$<0)return!0;return!1}intersectBox(J,$){let Z,Q,W,X,Y,K,H=1/this.direction.x,G=1/this.direction.y,q=1/this.direction.z,U=this.origin;if(H>=0)Z=(J.min.x-U.x)*H,Q=(J.max.x-U.x)*H;else Z=(J.max.x-U.x)*H,Q=(J.min.x-U.x)*H;if(G>=0)W=(J.min.y-U.y)*G,X=(J.max.y-U.y)*G;else W=(J.max.y-U.y)*G,X=(J.min.y-U.y)*G;if(Z>X||W>Q)return null;if(W>Z||isNaN(Z))Z=W;if(X<Q||isNaN(Q))Q=X;if(q>=0)Y=(J.min.z-U.z)*q,K=(J.max.z-U.z)*q;else Y=(J.max.z-U.z)*q,K=(J.min.z-U.z)*q;if(Z>K||Y>Q)return null;if(Y>Z||Z!==Z)Z=Y;if(K<Q||Q!==Q)Q=K;if(Q<0)return null;return this.at(Z>=0?Z:Q,$)}intersectsBox(J){return this.intersectBox(J,H8)!==null}intersectTriangle(J,$,Z,Q,W){w6.subVectors($,J),y7.subVectors(Z,J),k6.crossVectors(w6,y7);let X=this.direction.dot(k6),Y;if(X>0){if(Q)return null;Y=1}else if(X<0)Y=-1,X=-X;else return null;z8.subVectors(this.origin,J);let K=Y*this.direction.dot(y7.crossVectors(z8,y7));if(K<0)return null;let H=Y*this.direction.dot(w6.cross(z8));if(H<0)return null;if(K+H>X)return null;let G=-Y*z8.dot(k6);if(G<0)return null;return this.at(G/X,W)}applyMatrix4(J){return this.origin.applyMatrix4(J),this.direction.transformDirection(J),this}equals(J){return J.origin.equals(this.origin)&&J.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class jJ{constructor(J,$,Z,Q,W,X,Y,K,H,G,q,U,V,F,_,D){if(jJ.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],J!==void 0)this.set(J,$,Z,Q,W,X,Y,K,H,G,q,U,V,F,_,D)}set(J,$,Z,Q,W,X,Y,K,H,G,q,U,V,F,_,D){let E=this.elements;return E[0]=J,E[4]=$,E[8]=Z,E[12]=Q,E[1]=W,E[5]=X,E[9]=Y,E[13]=K,E[2]=H,E[6]=G,E[10]=q,E[14]=U,E[3]=V,E[7]=F,E[11]=_,E[15]=D,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new jJ().fromArray(this.elements)}copy(J){let $=this.elements,Z=J.elements;return $[0]=Z[0],$[1]=Z[1],$[2]=Z[2],$[3]=Z[3],$[4]=Z[4],$[5]=Z[5],$[6]=Z[6],$[7]=Z[7],$[8]=Z[8],$[9]=Z[9],$[10]=Z[10],$[11]=Z[11],$[12]=Z[12],$[13]=Z[13],$[14]=Z[14],$[15]=Z[15],this}copyPosition(J){let $=this.elements,Z=J.elements;return $[12]=Z[12],$[13]=Z[13],$[14]=Z[14],this}setFromMatrix3(J){let $=J.elements;return this.set($[0],$[3],$[6],0,$[1],$[4],$[7],0,$[2],$[5],$[8],0,0,0,0,1),this}extractBasis(J,$,Z){return J.setFromMatrixColumn(this,0),$.setFromMatrixColumn(this,1),Z.setFromMatrixColumn(this,2),this}makeBasis(J,$,Z){return this.set(J.x,$.x,Z.x,0,J.y,$.y,Z.y,0,J.z,$.z,Z.z,0,0,0,0,1),this}extractRotation(J){let $=this.elements,Z=J.elements,Q=1/G0.setFromMatrixColumn(J,0).length(),W=1/G0.setFromMatrixColumn(J,1).length(),X=1/G0.setFromMatrixColumn(J,2).length();return $[0]=Z[0]*Q,$[1]=Z[1]*Q,$[2]=Z[2]*Q,$[3]=0,$[4]=Z[4]*W,$[5]=Z[5]*W,$[6]=Z[6]*W,$[7]=0,$[8]=Z[8]*X,$[9]=Z[9]*X,$[10]=Z[10]*X,$[11]=0,$[12]=0,$[13]=0,$[14]=0,$[15]=1,this}makeRotationFromEuler(J){let $=this.elements,Z=J.x,Q=J.y,W=J.z,X=Math.cos(Z),Y=Math.sin(Z),K=Math.cos(Q),H=Math.sin(Q),G=Math.cos(W),q=Math.sin(W);if(J.order==="XYZ"){let U=X*G,V=X*q,F=Y*G,_=Y*q;$[0]=K*G,$[4]=-K*q,$[8]=H,$[1]=V+F*H,$[5]=U-_*H,$[9]=-Y*K,$[2]=_-U*H,$[6]=F+V*H,$[10]=X*K}else if(J.order==="YXZ"){let U=K*G,V=K*q,F=H*G,_=H*q;$[0]=U+_*Y,$[4]=F*Y-V,$[8]=X*H,$[1]=X*q,$[5]=X*G,$[9]=-Y,$[2]=V*Y-F,$[6]=_+U*Y,$[10]=X*K}else if(J.order==="ZXY"){let U=K*G,V=K*q,F=H*G,_=H*q;$[0]=U-_*Y,$[4]=-X*q,$[8]=F+V*Y,$[1]=V+F*Y,$[5]=X*G,$[9]=_-U*Y,$[2]=-X*H,$[6]=Y,$[10]=X*K}else if(J.order==="ZYX"){let U=X*G,V=X*q,F=Y*G,_=Y*q;$[0]=K*G,$[4]=F*H-V,$[8]=U*H+_,$[1]=K*q,$[5]=_*H+U,$[9]=V*H-F,$[2]=-H,$[6]=Y*K,$[10]=X*K}else if(J.order==="YZX"){let U=X*K,V=X*H,F=Y*K,_=Y*H;$[0]=K*G,$[4]=_-U*q,$[8]=F*q+V,$[1]=q,$[5]=X*G,$[9]=-Y*G,$[2]=-H*G,$[6]=V*q+F,$[10]=U-_*q}else if(J.order==="XZY"){let U=X*K,V=X*H,F=Y*K,_=Y*H;$[0]=K*G,$[4]=-q,$[8]=H*G,$[1]=U*q+_,$[5]=X*G,$[9]=V*q-F,$[2]=F*q-V,$[6]=Y*G,$[10]=_*q+U}return $[3]=0,$[7]=0,$[11]=0,$[12]=0,$[13]=0,$[14]=0,$[15]=1,this}makeRotationFromQuaternion(J){return this.compose(jH,J,bH)}lookAt(J,$,Z){let Q=this.elements;if(p$.subVectors(J,$),p$.lengthSq()===0)p$.z=1;if(p$.normalize(),B8.crossVectors(Z,p$),B8.lengthSq()===0){if(Math.abs(Z.z)===1)p$.x+=0.0001;else p$.z+=0.0001;p$.normalize(),B8.crossVectors(Z,p$)}return B8.normalize(),j7.crossVectors(p$,B8),Q[0]=B8.x,Q[4]=j7.x,Q[8]=p$.x,Q[1]=B8.y,Q[5]=j7.y,Q[9]=p$.y,Q[2]=B8.z,Q[6]=j7.z,Q[10]=p$.z,this}multiply(J){return this.multiplyMatrices(this,J)}premultiply(J){return this.multiplyMatrices(J,this)}multiplyMatrices(J,$){let Z=J.elements,Q=$.elements,W=this.elements,X=Z[0],Y=Z[4],K=Z[8],H=Z[12],G=Z[1],q=Z[5],U=Z[9],V=Z[13],F=Z[2],_=Z[6],D=Z[10],E=Z[14],N=Z[3],R=Z[7],O=Z[11],I=Z[15],A=Q[0],B=Q[4],P=Q[8],j=Q[12],z=Q[1],C=Q[5],b=Q[9],a=Q[13],XJ=Q[2],f=Q[6],g=Q[10],c=Q[14],$J=Q[3],d=Q[7],n=Q[11],e=Q[15];return W[0]=X*A+Y*z+K*XJ+H*$J,W[4]=X*B+Y*C+K*f+H*d,W[8]=X*P+Y*b+K*g+H*n,W[12]=X*j+Y*a+K*c+H*e,W[1]=G*A+q*z+U*XJ+V*$J,W[5]=G*B+q*C+U*f+V*d,W[9]=G*P+q*b+U*g+V*n,W[13]=G*j+q*a+U*c+V*e,W[2]=F*A+_*z+D*XJ+E*$J,W[6]=F*B+_*C+D*f+E*d,W[10]=F*P+_*b+D*g+E*n,W[14]=F*j+_*a+D*c+E*e,W[3]=N*A+R*z+O*XJ+I*$J,W[7]=N*B+R*C+O*f+I*d,W[11]=N*P+R*b+O*g+I*n,W[15]=N*j+R*a+O*c+I*e,this}multiplyScalar(J){let $=this.elements;return $[0]*=J,$[4]*=J,$[8]*=J,$[12]*=J,$[1]*=J,$[5]*=J,$[9]*=J,$[13]*=J,$[2]*=J,$[6]*=J,$[10]*=J,$[14]*=J,$[3]*=J,$[7]*=J,$[11]*=J,$[15]*=J,this}determinant(){let J=this.elements,$=J[0],Z=J[4],Q=J[8],W=J[12],X=J[1],Y=J[5],K=J[9],H=J[13],G=J[2],q=J[6],U=J[10],V=J[14],F=J[3],_=J[7],D=J[11],E=J[15];return F*(+W*K*q-Q*H*q-W*Y*U+Z*H*U+Q*Y*V-Z*K*V)+_*(+$*K*V-$*H*U+W*X*U-Q*X*V+Q*H*G-W*K*G)+D*(+$*H*q-$*Y*V-W*X*q+Z*X*V+W*Y*G-Z*H*G)+E*(-Q*Y*G-$*K*q+$*Y*U+Q*X*q-Z*X*U+Z*K*G)}transpose(){let J=this.elements,$;return $=J[1],J[1]=J[4],J[4]=$,$=J[2],J[2]=J[8],J[8]=$,$=J[6],J[6]=J[9],J[9]=$,$=J[3],J[3]=J[12],J[12]=$,$=J[7],J[7]=J[13],J[13]=$,$=J[11],J[11]=J[14],J[14]=$,this}setPosition(J,$,Z){let Q=this.elements;if(J.isVector3)Q[12]=J.x,Q[13]=J.y,Q[14]=J.z;else Q[12]=J,Q[13]=$,Q[14]=Z;return this}invert(){let J=this.elements,$=J[0],Z=J[1],Q=J[2],W=J[3],X=J[4],Y=J[5],K=J[6],H=J[7],G=J[8],q=J[9],U=J[10],V=J[11],F=J[12],_=J[13],D=J[14],E=J[15],N=q*D*H-_*U*H+_*K*V-Y*D*V-q*K*E+Y*U*E,R=F*U*H-G*D*H-F*K*V+X*D*V+G*K*E-X*U*E,O=G*_*H-F*q*H+F*Y*V-X*_*V-G*Y*E+X*q*E,I=F*q*K-G*_*K-F*Y*U+X*_*U+G*Y*D-X*q*D,A=$*N+Z*R+Q*O+W*I;if(A===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let B=1/A;return J[0]=N*B,J[1]=(_*U*W-q*D*W-_*Q*V+Z*D*V+q*Q*E-Z*U*E)*B,J[2]=(Y*D*W-_*K*W+_*Q*H-Z*D*H-Y*Q*E+Z*K*E)*B,J[3]=(q*K*W-Y*U*W-q*Q*H+Z*U*H+Y*Q*V-Z*K*V)*B,J[4]=R*B,J[5]=(G*D*W-F*U*W+F*Q*V-$*D*V-G*Q*E+$*U*E)*B,J[6]=(F*K*W-X*D*W-F*Q*H+$*D*H+X*Q*E-$*K*E)*B,J[7]=(X*U*W-G*K*W+G*Q*H-$*U*H-X*Q*V+$*K*V)*B,J[8]=O*B,J[9]=(F*q*W-G*_*W-F*Z*V+$*_*V+G*Z*E-$*q*E)*B,J[10]=(X*_*W-F*Y*W+F*Z*H-$*_*H-X*Z*E+$*Y*E)*B,J[11]=(G*Y*W-X*q*W-G*Z*H+$*q*H+X*Z*V-$*Y*V)*B,J[12]=I*B,J[13]=(G*_*Q-F*q*Q+F*Z*U-$*_*U-G*Z*D+$*q*D)*B,J[14]=(F*Y*Q-X*_*Q-F*Z*K+$*_*K+X*Z*D-$*Y*D)*B,J[15]=(X*q*Q-G*Y*Q+G*Z*K-$*q*K-X*Z*U+$*Y*U)*B,this}scale(J){let $=this.elements,Z=J.x,Q=J.y,W=J.z;return $[0]*=Z,$[4]*=Q,$[8]*=W,$[1]*=Z,$[5]*=Q,$[9]*=W,$[2]*=Z,$[6]*=Q,$[10]*=W,$[3]*=Z,$[7]*=Q,$[11]*=W,this}getMaxScaleOnAxis(){let J=this.elements,$=J[0]*J[0]+J[1]*J[1]+J[2]*J[2],Z=J[4]*J[4]+J[5]*J[5]+J[6]*J[6],Q=J[8]*J[8]+J[9]*J[9]+J[10]*J[10];return Math.sqrt(Math.max($,Z,Q))}makeTranslation(J,$,Z){if(J.isVector3)this.set(1,0,0,J.x,0,1,0,J.y,0,0,1,J.z,0,0,0,1);else this.set(1,0,0,J,0,1,0,$,0,0,1,Z,0,0,0,1);return this}makeRotationX(J){let $=Math.cos(J),Z=Math.sin(J);return this.set(1,0,0,0,0,$,-Z,0,0,Z,$,0,0,0,0,1),this}makeRotationY(J){let $=Math.cos(J),Z=Math.sin(J);return this.set($,0,Z,0,0,1,0,0,-Z,0,$,0,0,0,0,1),this}makeRotationZ(J){let $=Math.cos(J),Z=Math.sin(J);return this.set($,-Z,0,0,Z,$,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(J,$){let Z=Math.cos($),Q=Math.sin($),W=1-Z,X=J.x,Y=J.y,K=J.z,H=W*X,G=W*Y;return this.set(H*X+Z,H*Y-Q*K,H*K+Q*Y,0,H*Y+Q*K,G*Y+Z,G*K-Q*X,0,H*K-Q*Y,G*K+Q*X,W*K*K+Z,0,0,0,0,1),this}makeScale(J,$,Z){return this.set(J,0,0,0,0,$,0,0,0,0,Z,0,0,0,0,1),this}makeShear(J,$,Z,Q,W,X){return this.set(1,Z,W,0,J,1,X,0,$,Q,1,0,0,0,0,1),this}compose(J,$,Z){let Q=this.elements,W=$._x,X=$._y,Y=$._z,K=$._w,H=W+W,G=X+X,q=Y+Y,U=W*H,V=W*G,F=W*q,_=X*G,D=X*q,E=Y*q,N=K*H,R=K*G,O=K*q,I=Z.x,A=Z.y,B=Z.z;return Q[0]=(1-(_+E))*I,Q[1]=(V+O)*I,Q[2]=(F-R)*I,Q[3]=0,Q[4]=(V-O)*A,Q[5]=(1-(U+E))*A,Q[6]=(D+N)*A,Q[7]=0,Q[8]=(F+R)*B,Q[9]=(D-N)*B,Q[10]=(1-(U+_))*B,Q[11]=0,Q[12]=J.x,Q[13]=J.y,Q[14]=J.z,Q[15]=1,this}decompose(J,$,Z){let Q=this.elements,W=G0.set(Q[0],Q[1],Q[2]).length(),X=G0.set(Q[4],Q[5],Q[6]).length(),Y=G0.set(Q[8],Q[9],Q[10]).length();if(this.determinant()<0)W=-W;J.x=Q[12],J.y=Q[13],J.z=Q[14],a$.copy(this);let H=1/W,G=1/X,q=1/Y;return a$.elements[0]*=H,a$.elements[1]*=H,a$.elements[2]*=H,a$.elements[4]*=G,a$.elements[5]*=G,a$.elements[6]*=G,a$.elements[8]*=q,a$.elements[9]*=q,a$.elements[10]*=q,$.setFromRotationMatrix(a$),Z.x=W,Z.y=X,Z.z=Y,this}makePerspective(J,$,Z,Q,W,X,Y=2000){let K=this.elements,H=2*W/($-J),G=2*W/(Z-Q),q=($+J)/($-J),U=(Z+Q)/(Z-Q),V,F;if(Y===2000)V=-(X+W)/(X-W),F=-2*X*W/(X-W);else if(Y===2001)V=-X/(X-W),F=-X*W/(X-W);else throw Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+Y);return K[0]=H,K[4]=0,K[8]=q,K[12]=0,K[1]=0,K[5]=G,K[9]=U,K[13]=0,K[2]=0,K[6]=0,K[10]=V,K[14]=F,K[3]=0,K[7]=0,K[11]=-1,K[15]=0,this}makeOrthographic(J,$,Z,Q,W,X,Y=2000){let K=this.elements,H=1/($-J),G=1/(Z-Q),q=1/(X-W),U=($+J)*H,V=(Z+Q)*G,F,_;if(Y===2000)F=(X+W)*q,_=-2*q;else if(Y===2001)F=W*q,_=-1*q;else throw Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+Y);return K[0]=2*H,K[4]=0,K[8]=0,K[12]=-U,K[1]=0,K[5]=2*G,K[9]=0,K[13]=-V,K[2]=0,K[6]=0,K[10]=_,K[14]=-F,K[3]=0,K[7]=0,K[11]=0,K[15]=1,this}equals(J){let $=this.elements,Z=J.elements;for(let Q=0;Q<16;Q++)if($[Q]!==Z[Q])return!1;return!0}fromArray(J,$=0){for(let Z=0;Z<16;Z++)this.elements[Z]=J[Z+$];return this}toArray(J=[],$=0){let Z=this.elements;return J[$]=Z[0],J[$+1]=Z[1],J[$+2]=Z[2],J[$+3]=Z[3],J[$+4]=Z[4],J[$+5]=Z[5],J[$+6]=Z[6],J[$+7]=Z[7],J[$+8]=Z[8],J[$+9]=Z[9],J[$+10]=Z[10],J[$+11]=Z[11],J[$+12]=Z[12],J[$+13]=Z[13],J[$+14]=Z[14],J[$+15]=Z[15],J}}var G0=new k,a$=new jJ,jH=new k(0,0,0),bH=new k(1,1,1),B8=new k,j7=new k,p$=new k,LZ=new jJ,CZ=new B$;class F7{constructor(J=0,$=0,Z=0,Q=F7.DEFAULT_ORDER){this.isEuler=!0,this._x=J,this._y=$,this._z=Z,this._order=Q}get x(){return this._x}set x(J){this._x=J,this._onChangeCallback()}get y(){return this._y}set y(J){this._y=J,this._onChangeCallback()}get z(){return this._z}set z(J){this._z=J,this._onChangeCallback()}get order(){return this._order}set order(J){this._order=J,this._onChangeCallback()}set(J,$,Z,Q=this._order){return this._x=J,this._y=$,this._z=Z,this._order=Q,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(J){return this._x=J._x,this._y=J._y,this._z=J._z,this._order=J._order,this._onChangeCallback(),this}setFromRotationMatrix(J,$=this._order,Z=!0){let Q=J.elements,W=Q[0],X=Q[4],Y=Q[8],K=Q[1],H=Q[5],G=Q[9],q=Q[2],U=Q[6],V=Q[10];switch($){case"XYZ":if(this._y=Math.asin(G$(Y,-1,1)),Math.abs(Y)<0.9999999)this._x=Math.atan2(-G,V),this._z=Math.atan2(-X,W);else this._x=Math.atan2(U,H),this._z=0;break;case"YXZ":if(this._x=Math.asin(-G$(G,-1,1)),Math.abs(G)<0.9999999)this._y=Math.atan2(Y,V),this._z=Math.atan2(K,H);else this._y=Math.atan2(-q,W),this._z=0;break;case"ZXY":if(this._x=Math.asin(G$(U,-1,1)),Math.abs(U)<0.9999999)this._y=Math.atan2(-q,V),this._z=Math.atan2(-X,H);else this._y=0,this._z=Math.atan2(K,W);break;case"ZYX":if(this._y=Math.asin(-G$(q,-1,1)),Math.abs(q)<0.9999999)this._x=Math.atan2(U,V),this._z=Math.atan2(K,W);else this._x=0,this._z=Math.atan2(-X,H);break;case"YZX":if(this._z=Math.asin(G$(K,-1,1)),Math.abs(K)<0.9999999)this._x=Math.atan2(-G,H),this._y=Math.atan2(-q,W);else this._x=0,this._y=Math.atan2(Y,V);break;case"XZY":if(this._z=Math.asin(-G$(X,-1,1)),Math.abs(X)<0.9999999)this._x=Math.atan2(U,H),this._y=Math.atan2(Y,W);else this._x=Math.atan2(-G,V),this._y=0;break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+$)}if(this._order=$,Z===!0)this._onChangeCallback();return this}setFromQuaternion(J,$,Z){return LZ.makeRotationFromQuaternion(J),this.setFromRotationMatrix(LZ,$,Z)}setFromVector3(J,$=this._order){return this.set(J.x,J.y,J.z,$)}reorder(J){return CZ.setFromEuler(this),this.setFromQuaternion(CZ,J)}equals(J){return J._x===this._x&&J._y===this._y&&J._z===this._z&&J._order===this._order}fromArray(J){if(this._x=J[0],this._y=J[1],this._z=J[2],J[3]!==void 0)this._order=J[3];return this._onChangeCallback(),this}toArray(J=[],$=0){return J[$]=this._x,J[$+1]=this._y,J[$+2]=this._z,J[$+3]=this._order,J}_onChange(J){return this._onChangeCallback=J,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}F7.DEFAULT_ORDER="XYZ";class N7{constructor(){this.mask=1}set(J){this.mask=(1<<J|0)>>>0}enable(J){this.mask|=1<<J|0}enableAll(){this.mask=-1}toggle(J){this.mask^=1<<J|0}disable(J){this.mask&=~(1<<J|0)}disableAll(){this.mask=0}test(J){return(this.mask&J.mask)!==0}isEnabled(J){return(this.mask&(1<<J|0))!==0}}var xH=0,AZ=new k,q0=new B$,G8=new jJ,b7=new k,s0=new k,vH=new k,hH=new B$,PZ=new k(1,0,0),TZ=new k(0,1,0),SZ=new k(0,0,1),gH={type:"added"},pH={type:"removed"};class tJ extends c${constructor(){super();this.isObject3D=!0,Object.defineProperty(this,"id",{value:xH++}),this.uuid=u$(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=tJ.DEFAULT_UP.clone();let J=new k,$=new F7,Z=new B$,Q=new k(1,1,1);function W(){Z.setFromEuler($,!1)}function X(){$.setFromQuaternion(Z,void 0,!1)}$._onChange(W),Z._onChange(X),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:J},rotation:{configurable:!0,enumerable:!0,value:$},quaternion:{configurable:!0,enumerable:!0,value:Z},scale:{configurable:!0,enumerable:!0,value:Q},modelViewMatrix:{value:new jJ},normalMatrix:{value:new nJ}}),this.matrix=new jJ,this.matrixWorld=new jJ,this.matrixAutoUpdate=tJ.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=tJ.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new N7,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(J){if(this.matrixAutoUpdate)this.updateMatrix();this.matrix.premultiply(J),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(J){return this.quaternion.premultiply(J),this}setRotationFromAxisAngle(J,$){this.quaternion.setFromAxisAngle(J,$)}setRotationFromEuler(J){this.quaternion.setFromEuler(J,!0)}setRotationFromMatrix(J){this.quaternion.setFromRotationMatrix(J)}setRotationFromQuaternion(J){this.quaternion.copy(J)}rotateOnAxis(J,$){return q0.setFromAxisAngle(J,$),this.quaternion.multiply(q0),this}rotateOnWorldAxis(J,$){return q0.setFromAxisAngle(J,$),this.quaternion.premultiply(q0),this}rotateX(J){return this.rotateOnAxis(PZ,J)}rotateY(J){return this.rotateOnAxis(TZ,J)}rotateZ(J){return this.rotateOnAxis(SZ,J)}translateOnAxis(J,$){return AZ.copy(J).applyQuaternion(this.quaternion),this.position.add(AZ.multiplyScalar($)),this}translateX(J){return this.translateOnAxis(PZ,J)}translateY(J){return this.translateOnAxis(TZ,J)}translateZ(J){return this.translateOnAxis(SZ,J)}localToWorld(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(this.matrixWorld)}worldToLocal(J){return this.updateWorldMatrix(!0,!1),J.applyMatrix4(G8.copy(this.matrixWorld).invert())}lookAt(J,$,Z){if(J.isVector3)b7.copy(J);else b7.set(J,$,Z);let Q=this.parent;if(this.updateWorldMatrix(!0,!1),s0.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight)G8.lookAt(s0,b7,this.up);else G8.lookAt(b7,s0,this.up);if(this.quaternion.setFromRotationMatrix(G8),Q)G8.extractRotation(Q.matrixWorld),q0.setFromRotationMatrix(G8),this.quaternion.premultiply(q0.invert())}add(J){if(arguments.length>1){for(let $=0;$<arguments.length;$++)this.add(arguments[$]);return this}if(J===this)return console.error("THREE.Object3D.add: object can't be added as a child of itself.",J),this;if(J&&J.isObject3D){if(J.parent!==null)J.parent.remove(J);J.parent=this,this.children.push(J),J.dispatchEvent(gH)}else console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",J);return this}remove(J){if(arguments.length>1){for(let Z=0;Z<arguments.length;Z++)this.remove(arguments[Z]);return this}let $=this.children.indexOf(J);if($!==-1)J.parent=null,this.children.splice($,1),J.dispatchEvent(pH);return this}removeFromParent(){let J=this.parent;if(J!==null)J.remove(this);return this}clear(){return this.remove(...this.children)}attach(J){if(this.updateWorldMatrix(!0,!1),G8.copy(this.matrixWorld).invert(),J.parent!==null)J.parent.updateWorldMatrix(!0,!1),G8.multiply(J.parent.matrixWorld);return J.applyMatrix4(G8),this.add(J),J.updateWorldMatrix(!1,!0),this}getObjectById(J){return this.getObjectByProperty("id",J)}getObjectByName(J){return this.getObjectByProperty("name",J)}getObjectByProperty(J,$){if(this[J]===$)return this;for(let Z=0,Q=this.children.length;Z<Q;Z++){let X=this.children[Z].getObjectByProperty(J,$);if(X!==void 0)return X}return}getObjectsByProperty(J,$,Z=[]){if(this[J]===$)Z.push(this);let Q=this.children;for(let W=0,X=Q.length;W<X;W++)Q[W].getObjectsByProperty(J,$,Z);return Z}getWorldPosition(J){return this.updateWorldMatrix(!0,!1),J.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(s0,J,vH),J}getWorldScale(J){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(s0,hH,J),J}getWorldDirection(J){this.updateWorldMatrix(!0,!1);let $=this.matrixWorld.elements;return J.set($[8],$[9],$[10]).normalize()}raycast(){}traverse(J){J(this);let $=this.children;for(let Z=0,Q=$.length;Z<Q;Z++)$[Z].traverse(J)}traverseVisible(J){if(this.visible===!1)return;J(this);let $=this.children;for(let Z=0,Q=$.length;Z<Q;Z++)$[Z].traverseVisible(J)}traverseAncestors(J){let $=this.parent;if($!==null)J($),$.traverseAncestors(J)}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(J){if(this.matrixAutoUpdate)this.updateMatrix();if(this.matrixWorldNeedsUpdate||J){if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);this.matrixWorldNeedsUpdate=!1,J=!0}let $=this.children;for(let Z=0,Q=$.length;Z<Q;Z++){let W=$[Z];if(W.matrixWorldAutoUpdate===!0||J===!0)W.updateMatrixWorld(J)}}updateWorldMatrix(J,$){let Z=this.parent;if(J===!0&&Z!==null&&Z.matrixWorldAutoUpdate===!0)Z.updateWorldMatrix(!0,!1);if(this.matrixAutoUpdate)this.updateMatrix();if(this.parent===null)this.matrixWorld.copy(this.matrix);else this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix);if($===!0){let Q=this.children;for(let W=0,X=Q.length;W<X;W++){let Y=Q[W];if(Y.matrixWorldAutoUpdate===!0)Y.updateWorldMatrix(!1,!0)}}}toJSON(J){let $=J===void 0||typeof J==="string",Z={};if($)J={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},Z.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"};let Q={};if(Q.uuid=this.uuid,Q.type=this.type,this.name!=="")Q.name=this.name;if(this.castShadow===!0)Q.castShadow=!0;if(this.receiveShadow===!0)Q.receiveShadow=!0;if(this.visible===!1)Q.visible=!1;if(this.frustumCulled===!1)Q.frustumCulled=!1;if(this.renderOrder!==0)Q.renderOrder=this.renderOrder;if(Object.keys(this.userData).length>0)Q.userData=this.userData;if(Q.layers=this.layers.mask,Q.matrix=this.matrix.toArray(),Q.up=this.up.toArray(),this.matrixAutoUpdate===!1)Q.matrixAutoUpdate=!1;if(this.isInstancedMesh){if(Q.type="InstancedMesh",Q.count=this.count,Q.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null)Q.instanceColor=this.instanceColor.toJSON()}if(this.isBatchedMesh){if(Q.type="BatchedMesh",Q.perObjectFrustumCulled=this.perObjectFrustumCulled,Q.sortObjects=this.sortObjects,Q.drawRanges=this._drawRanges,Q.reservedRanges=this._reservedRanges,Q.visibility=this._visibility,Q.active=this._active,Q.bounds=this._bounds.map((Y)=>({boxInitialized:Y.boxInitialized,boxMin:Y.box.min.toArray(),boxMax:Y.box.max.toArray(),sphereInitialized:Y.sphereInitialized,sphereRadius:Y.sphere.radius,sphereCenter:Y.sphere.center.toArray()})),Q.maxGeometryCount=this._maxGeometryCount,Q.maxVertexCount=this._maxVertexCount,Q.maxIndexCount=this._maxIndexCount,Q.geometryInitialized=this._geometryInitialized,Q.geometryCount=this._geometryCount,Q.matricesTexture=this._matricesTexture.toJSON(J),this.boundingSphere!==null)Q.boundingSphere={center:Q.boundingSphere.center.toArray(),radius:Q.boundingSphere.radius};if(this.boundingBox!==null)Q.boundingBox={min:Q.boundingBox.min.toArray(),max:Q.boundingBox.max.toArray()}}function W(Y,K){if(Y[K.uuid]===void 0)Y[K.uuid]=K.toJSON(J);return K.uuid}if(this.isScene){if(this.background){if(this.background.isColor)Q.background=this.background.toJSON();else if(this.background.isTexture)Q.background=this.background.toJSON(J).uuid}if(this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0)Q.environment=this.environment.toJSON(J).uuid}else if(this.isMesh||this.isLine||this.isPoints){Q.geometry=W(J.geometries,this.geometry);let Y=this.geometry.parameters;if(Y!==void 0&&Y.shapes!==void 0){let K=Y.shapes;if(Array.isArray(K))for(let H=0,G=K.length;H<G;H++){let q=K[H];W(J.shapes,q)}else W(J.shapes,K)}}if(this.isSkinnedMesh){if(Q.bindMode=this.bindMode,Q.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0)W(J.skeletons,this.skeleton),Q.skeleton=this.skeleton.uuid}if(this.material!==void 0)if(Array.isArray(this.material)){let Y=[];for(let K=0,H=this.material.length;K<H;K++)Y.push(W(J.materials,this.material[K]));Q.material=Y}else Q.material=W(J.materials,this.material);if(this.children.length>0){Q.children=[];for(let Y=0;Y<this.children.length;Y++)Q.children.push(this.children[Y].toJSON(J).object)}if(this.animations.length>0){Q.animations=[];for(let Y=0;Y<this.animations.length;Y++){let K=this.animations[Y];Q.animations.push(W(J.animations,K))}}if($){let Y=X(J.geometries),K=X(J.materials),H=X(J.textures),G=X(J.images),q=X(J.shapes),U=X(J.skeletons),V=X(J.animations),F=X(J.nodes);if(Y.length>0)Z.geometries=Y;if(K.length>0)Z.materials=K;if(H.length>0)Z.textures=H;if(G.length>0)Z.images=G;if(q.length>0)Z.shapes=q;if(U.length>0)Z.skeletons=U;if(V.length>0)Z.animations=V;if(F.length>0)Z.nodes=F}return Z.object=Q,Z;function X(Y){let K=[];for(let H in Y){let G=Y[H];delete G.metadata,K.push(G)}return K}}clone(J){return new this.constructor().copy(this,J)}copy(J,$=!0){if(this.name=J.name,this.up.copy(J.up),this.position.copy(J.position),this.rotation.order=J.rotation.order,this.quaternion.copy(J.quaternion),this.scale.copy(J.scale),this.matrix.copy(J.matrix),this.matrixWorld.copy(J.matrixWorld),this.matrixAutoUpdate=J.matrixAutoUpdate,this.matrixWorldAutoUpdate=J.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=J.matrixWorldNeedsUpdate,this.layers.mask=J.layers.mask,this.visible=J.visible,this.castShadow=J.castShadow,this.receiveShadow=J.receiveShadow,this.frustumCulled=J.frustumCulled,this.renderOrder=J.renderOrder,this.animations=J.animations.slice(),this.userData=JSON.parse(JSON.stringify(J.userData)),$===!0)for(let Z=0;Z<J.children.length;Z++){let Q=J.children[Z];this.add(Q.clone())}return this}}tJ.DEFAULT_UP=new k(0,1,0);tJ.DEFAULT_MATRIX_AUTO_UPDATE=!0;tJ.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var r$=new k,q8=new k,L6=new k,U8=new k,U0=new k,V0=new k,fZ=new k,C6=new k,A6=new k,P6=new k,x7=!1;class v${constructor(J=new k,$=new k,Z=new k){this.a=J,this.b=$,this.c=Z}static getNormal(J,$,Z,Q){Q.subVectors(Z,$),r$.subVectors(J,$),Q.cross(r$);let W=Q.lengthSq();if(W>0)return Q.multiplyScalar(1/Math.sqrt(W));return Q.set(0,0,0)}static getBarycoord(J,$,Z,Q,W){r$.subVectors(Q,$),q8.subVectors(Z,$),L6.subVectors(J,$);let X=r$.dot(r$),Y=r$.dot(q8),K=r$.dot(L6),H=q8.dot(q8),G=q8.dot(L6),q=X*H-Y*Y;if(q===0)return W.set(0,0,0),null;let U=1/q,V=(H*K-Y*G)*U,F=(X*G-Y*K)*U;return W.set(1-V-F,F,V)}static containsPoint(J,$,Z,Q){if(this.getBarycoord(J,$,Z,Q,U8)===null)return!1;return U8.x>=0&&U8.y>=0&&U8.x+U8.y<=1}static getUV(J,$,Z,Q,W,X,Y,K){if(x7===!1)console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),x7=!0;return this.getInterpolation(J,$,Z,Q,W,X,Y,K)}static getInterpolation(J,$,Z,Q,W,X,Y,K){if(this.getBarycoord(J,$,Z,Q,U8)===null){if(K.x=0,K.y=0,"z"in K)K.z=0;if("w"in K)K.w=0;return null}return K.setScalar(0),K.addScaledVector(W,U8.x),K.addScaledVector(X,U8.y),K.addScaledVector(Y,U8.z),K}static isFrontFacing(J,$,Z,Q){return r$.subVectors(Z,$),q8.subVectors(J,$),r$.cross(q8).dot(Q)<0?!0:!1}set(J,$,Z){return this.a.copy(J),this.b.copy($),this.c.copy(Z),this}setFromPointsAndIndices(J,$,Z,Q){return this.a.copy(J[$]),this.b.copy(J[Z]),this.c.copy(J[Q]),this}setFromAttributeAndIndices(J,$,Z,Q){return this.a.fromBufferAttribute(J,$),this.b.fromBufferAttribute(J,Z),this.c.fromBufferAttribute(J,Q),this}clone(){return new this.constructor().copy(this)}copy(J){return this.a.copy(J.a),this.b.copy(J.b),this.c.copy(J.c),this}getArea(){return r$.subVectors(this.c,this.b),q8.subVectors(this.a,this.b),r$.cross(q8).length()*0.5}getMidpoint(J){return J.addVectors(this.a,this.b).add(this.c).multiplyScalar(0.3333333333333333)}getNormal(J){return v$.getNormal(this.a,this.b,this.c,J)}getPlane(J){return J.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(J,$){return v$.getBarycoord(J,this.a,this.b,this.c,$)}getUV(J,$,Z,Q,W){if(x7===!1)console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),x7=!0;return v$.getInterpolation(J,this.a,this.b,this.c,$,Z,Q,W)}getInterpolation(J,$,Z,Q,W){return v$.getInterpolation(J,this.a,this.b,this.c,$,Z,Q,W)}containsPoint(J){return v$.containsPoint(J,this.a,this.b,this.c)}isFrontFacing(J){return v$.isFrontFacing(this.a,this.b,this.c,J)}intersectsBox(J){return J.intersectsTriangle(this)}closestPointToPoint(J,$){let Z=this.a,Q=this.b,W=this.c,X,Y;U0.subVectors(Q,Z),V0.subVectors(W,Z),C6.subVectors(J,Z);let K=U0.dot(C6),H=V0.dot(C6);if(K<=0&&H<=0)return $.copy(Z);A6.subVectors(J,Q);let G=U0.dot(A6),q=V0.dot(A6);if(G>=0&&q<=G)return $.copy(Q);let U=K*q-G*H;if(U<=0&&K>=0&&G<=0)return X=K/(K-G),$.copy(Z).addScaledVector(U0,X);P6.subVectors(J,W);let V=U0.dot(P6),F=V0.dot(P6);if(F>=0&&V<=F)return $.copy(W);let _=V*H-K*F;if(_<=0&&H>=0&&F<=0)return Y=H/(H-F),$.copy(Z).addScaledVector(V0,Y);let D=G*F-V*q;if(D<=0&&q-G>=0&&V-F>=0)return fZ.subVectors(W,Q),Y=(q-G)/(q-G+(V-F)),$.copy(Q).addScaledVector(fZ,Y);let E=1/(D+_+U);return X=_*E,Y=U*E,$.copy(Z).addScaledVector(U0,X).addScaledVector(V0,Y)}equals(J){return J.a.equals(this.a)&&J.b.equals(this.b)&&J.c.equals(this.c)}}var $W={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},I8={h:0,s:0,l:0},v7={h:0,s:0,l:0};function T6(J,$,Z){if(Z<0)Z+=1;if(Z>1)Z-=1;if(Z<0.16666666666666666)return J+($-J)*6*Z;if(Z<0.5)return $;if(Z<0.6666666666666666)return J+($-J)*6*(0.6666666666666666-Z);return J}class NJ{constructor(J,$,Z){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(J,$,Z)}set(J,$,Z){if($===void 0&&Z===void 0){let Q=J;if(Q&&Q.isColor)this.copy(Q);else if(typeof Q==="number")this.setHex(Q);else if(typeof Q==="string")this.setStyle(Q)}else this.setRGB(J,$,Z);return this}setScalar(J){return this.r=J,this.g=J,this.b=J,this}setHex(J,$="srgb"){return J=Math.floor(J),this.r=(J>>16&255)/255,this.g=(J>>8&255)/255,this.b=(J&255)/255,J$.toWorkingColorSpace(this,$),this}setRGB(J,$,Z,Q=J$.workingColorSpace){return this.r=J,this.g=$,this.b=Z,J$.toWorkingColorSpace(this,Q),this}setHSL(J,$,Z,Q=J$.workingColorSpace){if(J=N5(J,1),$=G$($,0,1),Z=G$(Z,0,1),$===0)this.r=this.g=this.b=Z;else{let W=Z<=0.5?Z*(1+$):Z+$-Z*$,X=2*Z-W;this.r=T6(X,W,J+0.3333333333333333),this.g=T6(X,W,J),this.b=T6(X,W,J-0.3333333333333333)}return J$.toWorkingColorSpace(this,Q),this}setStyle(J,$="srgb"){function Z(W){if(W===void 0)return;if(parseFloat(W)<1)console.warn("THREE.Color: Alpha component of "+J+" will be ignored.")}let Q;if(Q=/^(\w+)\(([^\)]*)\)/.exec(J)){let W,X=Q[1],Y=Q[2];switch(X){case"rgb":case"rgba":if(W=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return Z(W[4]),this.setRGB(Math.min(255,parseInt(W[1],10))/255,Math.min(255,parseInt(W[2],10))/255,Math.min(255,parseInt(W[3],10))/255,$);if(W=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return Z(W[4]),this.setRGB(Math.min(100,parseInt(W[1],10))/100,Math.min(100,parseInt(W[2],10))/100,Math.min(100,parseInt(W[3],10))/100,$);break;case"hsl":case"hsla":if(W=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(Y))return Z(W[4]),this.setHSL(parseFloat(W[1])/360,parseFloat(W[2])/100,parseFloat(W[3])/100,$);break;default:console.warn("THREE.Color: Unknown color model "+J)}}else if(Q=/^\#([A-Fa-f\d]+)$/.exec(J)){let W=Q[1],X=W.length;if(X===3)return this.setRGB(parseInt(W.charAt(0),16)/15,parseInt(W.charAt(1),16)/15,parseInt(W.charAt(2),16)/15,$);else if(X===6)return this.setHex(parseInt(W,16),$);else console.warn("THREE.Color: Invalid hex color "+J)}else if(J&&J.length>0)return this.setColorName(J,$);return this}setColorName(J,$="srgb"){let Z=$W[J.toLowerCase()];if(Z!==void 0)this.setHex(Z,$);else console.warn("THREE.Color: Unknown color "+J);return this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(J){return this.r=J.r,this.g=J.g,this.b=J.b,this}copySRGBToLinear(J){return this.r=T0(J.r),this.g=T0(J.g),this.b=T0(J.b),this}copyLinearToSRGB(J){return this.r=R6(J.r),this.g=R6(J.g),this.b=R6(J.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(J="srgb"){return J$.fromWorkingColorSpace(A$.copy(this),J),Math.round(G$(A$.r*255,0,255))*65536+Math.round(G$(A$.g*255,0,255))*256+Math.round(G$(A$.b*255,0,255))}getHexString(J="srgb"){return("000000"+this.getHex(J).toString(16)).slice(-6)}getHSL(J,$=J$.workingColorSpace){J$.fromWorkingColorSpace(A$.copy(this),$);let{r:Z,g:Q,b:W}=A$,X=Math.max(Z,Q,W),Y=Math.min(Z,Q,W),K,H,G=(Y+X)/2;if(Y===X)K=0,H=0;else{let q=X-Y;switch(H=G<=0.5?q/(X+Y):q/(2-X-Y),X){case Z:K=(Q-W)/q+(Q<W?6:0);break;case Q:K=(W-Z)/q+2;break;case W:K=(Z-Q)/q+4;break}K/=6}return J.h=K,J.s=H,J.l=G,J}getRGB(J,$=J$.workingColorSpace){return J$.fromWorkingColorSpace(A$.copy(this),$),J.r=A$.r,J.g=A$.g,J.b=A$.b,J}getStyle(J="srgb"){J$.fromWorkingColorSpace(A$.copy(this),J);let{r:$,g:Z,b:Q}=A$;if(J!=="srgb")return`color(${J} ${$.toFixed(3)} ${Z.toFixed(3)} ${Q.toFixed(3)})`;return`rgb(${Math.round($*255)},${Math.round(Z*255)},${Math.round(Q*255)})`}offsetHSL(J,$,Z){return this.getHSL(I8),this.setHSL(I8.h+J,I8.s+$,I8.l+Z)}add(J){return this.r+=J.r,this.g+=J.g,this.b+=J.b,this}addColors(J,$){return this.r=J.r+$.r,this.g=J.g+$.g,this.b=J.b+$.b,this}addScalar(J){return this.r+=J,this.g+=J,this.b+=J,this}sub(J){return this.r=Math.max(0,this.r-J.r),this.g=Math.max(0,this.g-J.g),this.b=Math.max(0,this.b-J.b),this}multiply(J){return this.r*=J.r,this.g*=J.g,this.b*=J.b,this}multiplyScalar(J){return this.r*=J,this.g*=J,this.b*=J,this}lerp(J,$){return this.r+=(J.r-this.r)*$,this.g+=(J.g-this.g)*$,this.b+=(J.b-this.b)*$,this}lerpColors(J,$,Z){return this.r=J.r+($.r-J.r)*Z,this.g=J.g+($.g-J.g)*Z,this.b=J.b+($.b-J.b)*Z,this}lerpHSL(J,$){this.getHSL(I8),J.getHSL(v7);let Z=Q7(I8.h,v7.h,$),Q=Q7(I8.s,v7.s,$),W=Q7(I8.l,v7.l,$);return this.setHSL(Z,Q,W),this}setFromVector3(J){return this.r=J.x,this.g=J.y,this.b=J.z,this}applyMatrix3(J){let $=this.r,Z=this.g,Q=this.b,W=J.elements;return this.r=W[0]*$+W[3]*Z+W[6]*Q,this.g=W[1]*$+W[4]*Z+W[7]*Q,this.b=W[2]*$+W[5]*Z+W[8]*Q,this}equals(J){return J.r===this.r&&J.g===this.g&&J.b===this.b}fromArray(J,$=0){return this.r=J[$],this.g=J[$+1],this.b=J[$+2],this}toArray(J=[],$=0){return J[$]=this.r,J[$+1]=this.g,J[$+2]=this.b,J}fromBufferAttribute(J,$){return this.r=J.getX($),this.g=J.getY($),this.b=J.getZ($),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}var A$=new NJ;NJ.NAMES=$W;var mH=0;class k$ extends c${constructor(){super();this.isMaterial=!0,Object.defineProperty(this,"id",{value:mH++}),this.uuid=u$(),this.name="",this.type="Material",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new NJ(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(J){if(this._alphaTest>0!==J>0)this.version++;this._alphaTest=J}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(J){if(J===void 0)return;for(let $ in J){let Z=J[$];if(Z===void 0){console.warn(`THREE.Material: parameter '${$}' has value of undefined.`);continue}let Q=this[$];if(Q===void 0){console.warn(`THREE.Material: '${$}' is not a property of THREE.${this.type}.`);continue}if(Q&&Q.isColor)Q.set(Z);else if(Q&&Q.isVector3&&(Z&&Z.isVector3))Q.copy(Z);else this[$]=Z}}toJSON(J){let $=J===void 0||typeof J==="string";if($)J={textures:{},images:{}};let Z={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};if(Z.uuid=this.uuid,Z.type=this.type,this.name!=="")Z.name=this.name;if(this.color&&this.color.isColor)Z.color=this.color.getHex();if(this.roughness!==void 0)Z.roughness=this.roughness;if(this.metalness!==void 0)Z.metalness=this.metalness;if(this.sheen!==void 0)Z.sheen=this.sheen;if(this.sheenColor&&this.sheenColor.isColor)Z.sheenColor=this.sheenColor.getHex();if(this.sheenRoughness!==void 0)Z.sheenRoughness=this.sheenRoughness;if(this.emissive&&this.emissive.isColor)Z.emissive=this.emissive.getHex();if(this.emissiveIntensity&&this.emissiveIntensity!==1)Z.emissiveIntensity=this.emissiveIntensity;if(this.specular&&this.specular.isColor)Z.specular=this.specular.getHex();if(this.specularIntensity!==void 0)Z.specularIntensity=this.specularIntensity;if(this.specularColor&&this.specularColor.isColor)Z.specularColor=this.specularColor.getHex();if(this.shininess!==void 0)Z.shininess=this.shininess;if(this.clearcoat!==void 0)Z.clearcoat=this.clearcoat;if(this.clearcoatRoughness!==void 0)Z.clearcoatRoughness=this.clearcoatRoughness;if(this.clearcoatMap&&this.clearcoatMap.isTexture)Z.clearcoatMap=this.clearcoatMap.toJSON(J).uuid;if(this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture)Z.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(J).uuid;if(this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture)Z.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(J).uuid,Z.clearcoatNormalScale=this.clearcoatNormalScale.toArray();if(this.iridescence!==void 0)Z.iridescence=this.iridescence;if(this.iridescenceIOR!==void 0)Z.iridescenceIOR=this.iridescenceIOR;if(this.iridescenceThicknessRange!==void 0)Z.iridescenceThicknessRange=this.iridescenceThicknessRange;if(this.iridescenceMap&&this.iridescenceMap.isTexture)Z.iridescenceMap=this.iridescenceMap.toJSON(J).uuid;if(this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture)Z.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(J).uuid;if(this.anisotropy!==void 0)Z.anisotropy=this.anisotropy;if(this.anisotropyRotation!==void 0)Z.anisotropyRotation=this.anisotropyRotation;if(this.anisotropyMap&&this.anisotropyMap.isTexture)Z.anisotropyMap=this.anisotropyMap.toJSON(J).uuid;if(this.map&&this.map.isTexture)Z.map=this.map.toJSON(J).uuid;if(this.matcap&&this.matcap.isTexture)Z.matcap=this.matcap.toJSON(J).uuid;if(this.alphaMap&&this.alphaMap.isTexture)Z.alphaMap=this.alphaMap.toJSON(J).uuid;if(this.lightMap&&this.lightMap.isTexture)Z.lightMap=this.lightMap.toJSON(J).uuid,Z.lightMapIntensity=this.lightMapIntensity;if(this.aoMap&&this.aoMap.isTexture)Z.aoMap=this.aoMap.toJSON(J).uuid,Z.aoMapIntensity=this.aoMapIntensity;if(this.bumpMap&&this.bumpMap.isTexture)Z.bumpMap=this.bumpMap.toJSON(J).uuid,Z.bumpScale=this.bumpScale;if(this.normalMap&&this.normalMap.isTexture)Z.normalMap=this.normalMap.toJSON(J).uuid,Z.normalMapType=this.normalMapType,Z.normalScale=this.normalScale.toArray();if(this.displacementMap&&this.displacementMap.isTexture)Z.displacementMap=this.displacementMap.toJSON(J).uuid,Z.displacementScale=this.displacementScale,Z.displacementBias=this.displacementBias;if(this.roughnessMap&&this.roughnessMap.isTexture)Z.roughnessMap=this.roughnessMap.toJSON(J).uuid;if(this.metalnessMap&&this.metalnessMap.isTexture)Z.metalnessMap=this.metalnessMap.toJSON(J).uuid;if(this.emissiveMap&&this.emissiveMap.isTexture)Z.emissiveMap=this.emissiveMap.toJSON(J).uuid;if(this.specularMap&&this.specularMap.isTexture)Z.specularMap=this.specularMap.toJSON(J).uuid;if(this.specularIntensityMap&&this.specularIntensityMap.isTexture)Z.specularIntensityMap=this.specularIntensityMap.toJSON(J).uuid;if(this.specularColorMap&&this.specularColorMap.isTexture)Z.specularColorMap=this.specularColorMap.toJSON(J).uuid;if(this.envMap&&this.envMap.isTexture){if(Z.envMap=this.envMap.toJSON(J).uuid,this.combine!==void 0)Z.combine=this.combine}if(this.envMapIntensity!==void 0)Z.envMapIntensity=this.envMapIntensity;if(this.reflectivity!==void 0)Z.reflectivity=this.reflectivity;if(this.refractionRatio!==void 0)Z.refractionRatio=this.refractionRatio;if(this.gradientMap&&this.gradientMap.isTexture)Z.gradientMap=this.gradientMap.toJSON(J).uuid;if(this.transmission!==void 0)Z.transmission=this.transmission;if(this.transmissionMap&&this.transmissionMap.isTexture)Z.transmissionMap=this.transmissionMap.toJSON(J).uuid;if(this.thickness!==void 0)Z.thickness=this.thickness;if(this.thicknessMap&&this.thicknessMap.isTexture)Z.thicknessMap=this.thicknessMap.toJSON(J).uuid;if(this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0)Z.attenuationDistance=this.attenuationDistance;if(this.attenuationColor!==void 0)Z.attenuationColor=this.attenuationColor.getHex();if(this.size!==void 0)Z.size=this.size;if(this.shadowSide!==null)Z.shadowSide=this.shadowSide;if(this.sizeAttenuation!==void 0)Z.sizeAttenuation=this.sizeAttenuation;if(this.blending!==1)Z.blending=this.blending;if(this.side!==0)Z.side=this.side;if(this.vertexColors===!0)Z.vertexColors=!0;if(this.opacity<1)Z.opacity=this.opacity;if(this.transparent===!0)Z.transparent=!0;if(this.blendSrc!==204)Z.blendSrc=this.blendSrc;if(this.blendDst!==205)Z.blendDst=this.blendDst;if(this.blendEquation!==100)Z.blendEquation=this.blendEquation;if(this.blendSrcAlpha!==null)Z.blendSrcAlpha=this.blendSrcAlpha;if(this.blendDstAlpha!==null)Z.blendDstAlpha=this.blendDstAlpha;if(this.blendEquationAlpha!==null)Z.blendEquationAlpha=this.blendEquationAlpha;if(this.blendColor&&this.blendColor.isColor)Z.blendColor=this.blendColor.getHex();if(this.blendAlpha!==0)Z.blendAlpha=this.blendAlpha;if(this.depthFunc!==3)Z.depthFunc=this.depthFunc;if(this.depthTest===!1)Z.depthTest=this.depthTest;if(this.depthWrite===!1)Z.depthWrite=this.depthWrite;if(this.colorWrite===!1)Z.colorWrite=this.colorWrite;if(this.stencilWriteMask!==255)Z.stencilWriteMask=this.stencilWriteMask;if(this.stencilFunc!==519)Z.stencilFunc=this.stencilFunc;if(this.stencilRef!==0)Z.stencilRef=this.stencilRef;if(this.stencilFuncMask!==255)Z.stencilFuncMask=this.stencilFuncMask;if(this.stencilFail!==7680)Z.stencilFail=this.stencilFail;if(this.stencilZFail!==7680)Z.stencilZFail=this.stencilZFail;if(this.stencilZPass!==7680)Z.stencilZPass=this.stencilZPass;if(this.stencilWrite===!0)Z.stencilWrite=this.stencilWrite;if(this.rotation!==void 0&&this.rotation!==0)Z.rotation=this.rotation;if(this.polygonOffset===!0)Z.polygonOffset=!0;if(this.polygonOffsetFactor!==0)Z.polygonOffsetFactor=this.polygonOffsetFactor;if(this.polygonOffsetUnits!==0)Z.polygonOffsetUnits=this.polygonOffsetUnits;if(this.linewidth!==void 0&&this.linewidth!==1)Z.linewidth=this.linewidth;if(this.dashSize!==void 0)Z.dashSize=this.dashSize;if(this.gapSize!==void 0)Z.gapSize=this.gapSize;if(this.scale!==void 0)Z.scale=this.scale;if(this.dithering===!0)Z.dithering=!0;if(this.alphaTest>0)Z.alphaTest=this.alphaTest;if(this.alphaHash===!0)Z.alphaHash=!0;if(this.alphaToCoverage===!0)Z.alphaToCoverage=!0;if(this.premultipliedAlpha===!0)Z.premultipliedAlpha=!0;if(this.forceSinglePass===!0)Z.forceSinglePass=!0;if(this.wireframe===!0)Z.wireframe=!0;if(this.wireframeLinewidth>1)Z.wireframeLinewidth=this.wireframeLinewidth;if(this.wireframeLinecap!=="round")Z.wireframeLinecap=this.wireframeLinecap;if(this.wireframeLinejoin!=="round")Z.wireframeLinejoin=this.wireframeLinejoin;if(this.flatShading===!0)Z.flatShading=!0;if(this.visible===!1)Z.visible=!1;if(this.toneMapped===!1)Z.toneMapped=!1;if(this.fog===!1)Z.fog=!1;if(Object.keys(this.userData).length>0)Z.userData=this.userData;function Q(W){let X=[];for(let Y in W){let K=W[Y];delete K.metadata,X.push(K)}return X}if($){let W=Q(J.textures),X=Q(J.images);if(W.length>0)Z.textures=W;if(X.length>0)Z.images=X}return Z}clone(){return new this.constructor().copy(this)}copy(J){this.name=J.name,this.blending=J.blending,this.side=J.side,this.vertexColors=J.vertexColors,this.opacity=J.opacity,this.transparent=J.transparent,this.blendSrc=J.blendSrc,this.blendDst=J.blendDst,this.blendEquation=J.blendEquation,this.blendSrcAlpha=J.blendSrcAlpha,this.blendDstAlpha=J.blendDstAlpha,this.blendEquationAlpha=J.blendEquationAlpha,this.blendColor.copy(J.blendColor),this.blendAlpha=J.blendAlpha,this.depthFunc=J.depthFunc,this.depthTest=J.depthTest,this.depthWrite=J.depthWrite,this.stencilWriteMask=J.stencilWriteMask,this.stencilFunc=J.stencilFunc,this.stencilRef=J.stencilRef,this.stencilFuncMask=J.stencilFuncMask,this.stencilFail=J.stencilFail,this.stencilZFail=J.stencilZFail,this.stencilZPass=J.stencilZPass,this.stencilWrite=J.stencilWrite;let $=J.clippingPlanes,Z=null;if($!==null){let Q=$.length;Z=Array(Q);for(let W=0;W!==Q;++W)Z[W]=$[W].clone()}return this.clippingPlanes=Z,this.clipIntersection=J.clipIntersection,this.clipShadows=J.clipShadows,this.shadowSide=J.shadowSide,this.colorWrite=J.colorWrite,this.precision=J.precision,this.polygonOffset=J.polygonOffset,this.polygonOffsetFactor=J.polygonOffsetFactor,this.polygonOffsetUnits=J.polygonOffsetUnits,this.dithering=J.dithering,this.alphaTest=J.alphaTest,this.alphaHash=J.alphaHash,this.alphaToCoverage=J.alphaToCoverage,this.premultipliedAlpha=J.premultipliedAlpha,this.forceSinglePass=J.forceSinglePass,this.visible=J.visible,this.toneMapped=J.toneMapped,this.userData=JSON.parse(JSON.stringify(J.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(J){if(J===!0)this.version++}}class J8 extends k${constructor(J){super();this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new NJ(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}var F8=uH();function uH(){let J=new ArrayBuffer(4),$=new Float32Array(J),Z=new Uint32Array(J),Q=new Uint32Array(512),W=new Uint32Array(512);for(let H=0;H<256;++H){let G=H-127;if(G<-27)Q[H]=0,Q[H|256]=32768,W[H]=24,W[H|256]=24;else if(G<-14)Q[H]=1024>>-G-14,Q[H|256]=1024>>-G-14|32768,W[H]=-G-1,W[H|256]=-G-1;else if(G<=15)Q[H]=G+15<<10,Q[H|256]=G+15<<10|32768,W[H]=13,W[H|256]=13;else if(G<128)Q[H]=31744,Q[H|256]=64512,W[H]=24,W[H|256]=24;else Q[H]=31744,Q[H|256]=64512,W[H]=13,W[H|256]=13}let X=new Uint32Array(2048),Y=new Uint32Array(64),K=new Uint32Array(64);for(let H=1;H<1024;++H){let G=H<<13,q=0;while((G&8388608)===0)G<<=1,q-=8388608;G&=-8388609,q+=947912704,X[H]=G|q}for(let H=1024;H<2048;++H)X[H]=939524096+(H-1024<<13);for(let H=1;H<31;++H)Y[H]=H<<23;Y[31]=1199570944,Y[32]=2147483648;for(let H=33;H<63;++H)Y[H]=2147483648+(H-32<<23);Y[63]=3347054592;for(let H=1;H<64;++H)if(H!==32)K[H]=1024;return{floatView:$,uint32View:Z,baseTable:Q,shiftTable:W,mantissaTable:X,exponentTable:Y,offsetTable:K}}function x$(J){if(Math.abs(J)>65504)console.warn("THREE.DataUtils.toHalfFloat(): Value out of range.");J=G$(J,-65504,65504),F8.floatView[0]=J;let $=F8.uint32View[0],Z=$>>23&511;return F8.baseTable[Z]+(($&8388607)>>F8.shiftTable[Z])}function Z7(J){let $=J>>10;return F8.uint32View[0]=F8.mantissaTable[F8.offsetTable[$]+(J&1023)]+F8.exponentTable[$],F8.floatView[0]}var lH={toHalfFloat:x$,fromHalfFloat:Z7},N$=new k,h7=new l;class $${constructor(J,$,Z=!1){if(Array.isArray(J))throw TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=J,this.itemSize=$,this.count=J!==void 0?J.length/$:0,this.normalized=Z,this.usage=35044,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(J){return this.usage=J,this}addUpdateRange(J,$){this.updateRanges.push({start:J,count:$})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.name=J.name,this.array=new J.array.constructor(J.array),this.itemSize=J.itemSize,this.count=J.count,this.normalized=J.normalized,this.usage=J.usage,this.gpuType=J.gpuType,this}copyAt(J,$,Z){J*=this.itemSize,Z*=$.itemSize;for(let Q=0,W=this.itemSize;Q<W;Q++)this.array[J+Q]=$.array[Z+Q];return this}copyArray(J){return this.array.set(J),this}applyMatrix3(J){if(this.itemSize===2)for(let $=0,Z=this.count;$<Z;$++)h7.fromBufferAttribute(this,$),h7.applyMatrix3(J),this.setXY($,h7.x,h7.y);else if(this.itemSize===3)for(let $=0,Z=this.count;$<Z;$++)N$.fromBufferAttribute(this,$),N$.applyMatrix3(J),this.setXYZ($,N$.x,N$.y,N$.z);return this}applyMatrix4(J){for(let $=0,Z=this.count;$<Z;$++)N$.fromBufferAttribute(this,$),N$.applyMatrix4(J),this.setXYZ($,N$.x,N$.y,N$.z);return this}applyNormalMatrix(J){for(let $=0,Z=this.count;$<Z;$++)N$.fromBufferAttribute(this,$),N$.applyNormalMatrix(J),this.setXYZ($,N$.x,N$.y,N$.z);return this}transformDirection(J){for(let $=0,Z=this.count;$<Z;$++)N$.fromBufferAttribute(this,$),N$.transformDirection(J),this.setXYZ($,N$.x,N$.y,N$.z);return this}set(J,$=0){return this.array.set(J,$),this}getComponent(J,$){let Z=this.array[J*this.itemSize+$];if(this.normalized)Z=h$(Z,this.array);return Z}setComponent(J,$,Z){if(this.normalized)Z=dJ(Z,this.array);return this.array[J*this.itemSize+$]=Z,this}getX(J){let $=this.array[J*this.itemSize];if(this.normalized)$=h$($,this.array);return $}setX(J,$){if(this.normalized)$=dJ($,this.array);return this.array[J*this.itemSize]=$,this}getY(J){let $=this.array[J*this.itemSize+1];if(this.normalized)$=h$($,this.array);return $}setY(J,$){if(this.normalized)$=dJ($,this.array);return this.array[J*this.itemSize+1]=$,this}getZ(J){let $=this.array[J*this.itemSize+2];if(this.normalized)$=h$($,this.array);return $}setZ(J,$){if(this.normalized)$=dJ($,this.array);return this.array[J*this.itemSize+2]=$,this}getW(J){let $=this.array[J*this.itemSize+3];if(this.normalized)$=h$($,this.array);return $}setW(J,$){if(this.normalized)$=dJ($,this.array);return this.array[J*this.itemSize+3]=$,this}setXY(J,$,Z){if(J*=this.itemSize,this.normalized)$=dJ($,this.array),Z=dJ(Z,this.array);return this.array[J+0]=$,this.array[J+1]=Z,this}setXYZ(J,$,Z,Q){if(J*=this.itemSize,this.normalized)$=dJ($,this.array),Z=dJ(Z,this.array),Q=dJ(Q,this.array);return this.array[J+0]=$,this.array[J+1]=Z,this.array[J+2]=Q,this}setXYZW(J,$,Z,Q,W){if(J*=this.itemSize,this.normalized)$=dJ($,this.array),Z=dJ(Z,this.array),Q=dJ(Q,this.array),W=dJ(W,this.array);return this.array[J+0]=$,this.array[J+1]=Z,this.array[J+2]=Q,this.array[J+3]=W,this}onUpload(J){return this.onUploadCallback=J,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let J={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};if(this.name!=="")J.name=this.name;if(this.usage!==35044)J.usage=this.usage;return J}}class ZW extends $${constructor(J,$,Z){super(new Int8Array(J),$,Z)}}class QW extends $${constructor(J,$,Z){super(new Uint8Array(J),$,Z)}}class WW extends $${constructor(J,$,Z){super(new Uint8ClampedArray(J),$,Z)}}class XW extends $${constructor(J,$,Z){super(new Int16Array(J),$,Z)}}class C9 extends $${constructor(J,$,Z){super(new Uint16Array(J),$,Z)}}class YW extends $${constructor(J,$,Z){super(new Int32Array(J),$,Z)}}class A9 extends $${constructor(J,$,Z){super(new Uint32Array(J),$,Z)}}class KW extends $${constructor(J,$,Z){super(new Uint16Array(J),$,Z);this.isFloat16BufferAttribute=!0}getX(J){let $=Z7(this.array[J*this.itemSize]);if(this.normalized)$=h$($,this.array);return $}setX(J,$){if(this.normalized)$=dJ($,this.array);return this.array[J*this.itemSize]=x$($),this}getY(J){let $=Z7(this.array[J*this.itemSize+1]);if(this.normalized)$=h$($,this.array);return $}setY(J,$){if(this.normalized)$=dJ($,this.array);return this.array[J*this.itemSize+1]=x$($),this}getZ(J){let $=Z7(this.array[J*this.itemSize+2]);if(this.normalized)$=h$($,this.array);return $}setZ(J,$){if(this.normalized)$=dJ($,this.array);return this.array[J*this.itemSize+2]=x$($),this}getW(J){let $=Z7(this.array[J*this.itemSize+3]);if(this.normalized)$=h$($,this.array);return $}setW(J,$){if(this.normalized)$=dJ($,this.array);return this.array[J*this.itemSize+3]=x$($),this}setXY(J,$,Z){if(J*=this.itemSize,this.normalized)$=dJ($,this.array),Z=dJ(Z,this.array);return this.array[J+0]=x$($),this.array[J+1]=x$(Z),this}setXYZ(J,$,Z,Q){if(J*=this.itemSize,this.normalized)$=dJ($,this.array),Z=dJ(Z,this.array),Q=dJ(Q,this.array);return this.array[J+0]=x$($),this.array[J+1]=x$(Z),this.array[J+2]=x$(Q),this}setXYZW(J,$,Z,Q,W){if(J*=this.itemSize,this.normalized)$=dJ($,this.array),Z=dJ(Z,this.array),Q=dJ(Q,this.array),W=dJ(W,this.array);return this.array[J+0]=x$($),this.array[J+1]=x$(Z),this.array[J+2]=x$(Q),this.array[J+3]=x$(W),this}}class wJ extends $${constructor(J,$,Z){super(new Float32Array(J),$,Z)}}class HW extends $${constructor(J,$,Z){super(new Float64Array(J),$,Z)}}var dH=0,d$=new jJ,S6=new tJ,F0=new k,m$=new T$,i0=new T$,M$=new k;class mJ extends c${constructor(){super();this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:dH++}),this.uuid=u$(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(J){if(Array.isArray(J))this.index=new((aQ(J))?A9:C9)(J,1);else this.index=J;return this}getAttribute(J){return this.attributes[J]}setAttribute(J,$){return this.attributes[J]=$,this}deleteAttribute(J){return delete this.attributes[J],this}hasAttribute(J){return this.attributes[J]!==void 0}addGroup(J,$,Z=0){this.groups.push({start:J,count:$,materialIndex:Z})}clearGroups(){this.groups=[]}setDrawRange(J,$){this.drawRange.start=J,this.drawRange.count=$}applyMatrix4(J){let $=this.attributes.position;if($!==void 0)$.applyMatrix4(J),$.needsUpdate=!0;let Z=this.attributes.normal;if(Z!==void 0){let W=new nJ().getNormalMatrix(J);Z.applyNormalMatrix(W),Z.needsUpdate=!0}let Q=this.attributes.tangent;if(Q!==void 0)Q.transformDirection(J),Q.needsUpdate=!0;if(this.boundingBox!==null)this.computeBoundingBox();if(this.boundingSphere!==null)this.computeBoundingSphere();return this}applyQuaternion(J){return d$.makeRotationFromQuaternion(J),this.applyMatrix4(d$),this}rotateX(J){return d$.makeRotationX(J),this.applyMatrix4(d$),this}rotateY(J){return d$.makeRotationY(J),this.applyMatrix4(d$),this}rotateZ(J){return d$.makeRotationZ(J),this.applyMatrix4(d$),this}translate(J,$,Z){return d$.makeTranslation(J,$,Z),this.applyMatrix4(d$),this}scale(J,$,Z){return d$.makeScale(J,$,Z),this.applyMatrix4(d$),this}lookAt(J){return S6.lookAt(J),S6.updateMatrix(),this.applyMatrix4(S6.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(F0).negate(),this.translate(F0.x,F0.y,F0.z),this}setFromPoints(J){let $=[];for(let Z=0,Q=J.length;Z<Q;Z++){let W=J[Z];$.push(W.x,W.y,W.z||0)}return this.setAttribute("position",new wJ($,3)),this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new T$;let J=this.attributes.position,$=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(J!==void 0){if(this.boundingBox.setFromBufferAttribute(J),$)for(let Z=0,Q=$.length;Z<Q;Z++){let W=$[Z];if(m$.setFromBufferAttribute(W),this.morphTargetsRelative)M$.addVectors(this.boundingBox.min,m$.min),this.boundingBox.expandByPoint(M$),M$.addVectors(this.boundingBox.max,m$.max),this.boundingBox.expandByPoint(M$);else this.boundingBox.expandByPoint(m$.min),this.boundingBox.expandByPoint(m$.max)}}else this.boundingBox.makeEmpty();if(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new w$;let J=this.attributes.position,$=this.morphAttributes.position;if(J&&J.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new k,1/0);return}if(J){let Z=this.boundingSphere.center;if(m$.setFromBufferAttribute(J),$)for(let W=0,X=$.length;W<X;W++){let Y=$[W];if(i0.setFromBufferAttribute(Y),this.morphTargetsRelative)M$.addVectors(m$.min,i0.min),m$.expandByPoint(M$),M$.addVectors(m$.max,i0.max),m$.expandByPoint(M$);else m$.expandByPoint(i0.min),m$.expandByPoint(i0.max)}m$.getCenter(Z);let Q=0;for(let W=0,X=J.count;W<X;W++)M$.fromBufferAttribute(J,W),Q=Math.max(Q,Z.distanceToSquared(M$));if($)for(let W=0,X=$.length;W<X;W++){let Y=$[W],K=this.morphTargetsRelative;for(let H=0,G=Y.count;H<G;H++){if(M$.fromBufferAttribute(Y,H),K)F0.fromBufferAttribute(J,H),M$.add(F0);Q=Math.max(Q,Z.distanceToSquared(M$))}}if(this.boundingSphere.radius=Math.sqrt(Q),isNaN(this.boundingSphere.radius))console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let J=this.index,$=this.attributes;if(J===null||$.position===void 0||$.normal===void 0||$.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let Z=J.array,Q=$.position.array,W=$.normal.array,X=$.uv.array,Y=Q.length/3;if(this.hasAttribute("tangent")===!1)this.setAttribute("tangent",new $$(new Float32Array(4*Y),4));let K=this.getAttribute("tangent").array,H=[],G=[];for(let z=0;z<Y;z++)H[z]=new k,G[z]=new k;let q=new k,U=new k,V=new k,F=new l,_=new l,D=new l,E=new k,N=new k;function R(z,C,b){q.fromArray(Q,z*3),U.fromArray(Q,C*3),V.fromArray(Q,b*3),F.fromArray(X,z*2),_.fromArray(X,C*2),D.fromArray(X,b*2),U.sub(q),V.sub(q),_.sub(F),D.sub(F);let a=1/(_.x*D.y-D.x*_.y);if(!isFinite(a))return;E.copy(U).multiplyScalar(D.y).addScaledVector(V,-_.y).multiplyScalar(a),N.copy(V).multiplyScalar(_.x).addScaledVector(U,-D.x).multiplyScalar(a),H[z].add(E),H[C].add(E),H[b].add(E),G[z].add(N),G[C].add(N),G[b].add(N)}let O=this.groups;if(O.length===0)O=[{start:0,count:Z.length}];for(let z=0,C=O.length;z<C;++z){let b=O[z],a=b.start,XJ=b.count;for(let f=a,g=a+XJ;f<g;f+=3)R(Z[f+0],Z[f+1],Z[f+2])}let I=new k,A=new k,B=new k,P=new k;function j(z){B.fromArray(W,z*3),P.copy(B);let C=H[z];I.copy(C),I.sub(B.multiplyScalar(B.dot(C))).normalize(),A.crossVectors(P,C);let a=A.dot(G[z])<0?-1:1;K[z*4]=I.x,K[z*4+1]=I.y,K[z*4+2]=I.z,K[z*4+3]=a}for(let z=0,C=O.length;z<C;++z){let b=O[z],a=b.start,XJ=b.count;for(let f=a,g=a+XJ;f<g;f+=3)j(Z[f+0]),j(Z[f+1]),j(Z[f+2])}}computeVertexNormals(){let J=this.index,$=this.getAttribute("position");if($!==void 0){let Z=this.getAttribute("normal");if(Z===void 0)Z=new $$(new Float32Array($.count*3),3),this.setAttribute("normal",Z);else for(let U=0,V=Z.count;U<V;U++)Z.setXYZ(U,0,0,0);let Q=new k,W=new k,X=new k,Y=new k,K=new k,H=new k,G=new k,q=new k;if(J)for(let U=0,V=J.count;U<V;U+=3){let F=J.getX(U+0),_=J.getX(U+1),D=J.getX(U+2);Q.fromBufferAttribute($,F),W.fromBufferAttribute($,_),X.fromBufferAttribute($,D),G.subVectors(X,W),q.subVectors(Q,W),G.cross(q),Y.fromBufferAttribute(Z,F),K.fromBufferAttribute(Z,_),H.fromBufferAttribute(Z,D),Y.add(G),K.add(G),H.add(G),Z.setXYZ(F,Y.x,Y.y,Y.z),Z.setXYZ(_,K.x,K.y,K.z),Z.setXYZ(D,H.x,H.y,H.z)}else for(let U=0,V=$.count;U<V;U+=3)Q.fromBufferAttribute($,U+0),W.fromBufferAttribute($,U+1),X.fromBufferAttribute($,U+2),G.subVectors(X,W),q.subVectors(Q,W),G.cross(q),Z.setXYZ(U+0,G.x,G.y,G.z),Z.setXYZ(U+1,G.x,G.y,G.z),Z.setXYZ(U+2,G.x,G.y,G.z);this.normalizeNormals(),Z.needsUpdate=!0}}normalizeNormals(){let J=this.attributes.normal;for(let $=0,Z=J.count;$<Z;$++)M$.fromBufferAttribute(J,$),M$.normalize(),J.setXYZ($,M$.x,M$.y,M$.z)}toNonIndexed(){function J(Y,K){let{array:H,itemSize:G,normalized:q}=Y,U=new H.constructor(K.length*G),V=0,F=0;for(let _=0,D=K.length;_<D;_++){if(Y.isInterleavedBufferAttribute)V=K[_]*Y.data.stride+Y.offset;else V=K[_]*G;for(let E=0;E<G;E++)U[F++]=H[V++]}return new $$(U,G,q)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let $=new mJ,Z=this.index.array,Q=this.attributes;for(let Y in Q){let K=Q[Y],H=J(K,Z);$.setAttribute(Y,H)}let W=this.morphAttributes;for(let Y in W){let K=[],H=W[Y];for(let G=0,q=H.length;G<q;G++){let U=H[G],V=J(U,Z);K.push(V)}$.morphAttributes[Y]=K}$.morphTargetsRelative=this.morphTargetsRelative;let X=this.groups;for(let Y=0,K=X.length;Y<K;Y++){let H=X[Y];$.addGroup(H.start,H.count,H.materialIndex)}return $}toJSON(){let J={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(J.uuid=this.uuid,J.type=this.type,this.name!=="")J.name=this.name;if(Object.keys(this.userData).length>0)J.userData=this.userData;if(this.parameters!==void 0){let K=this.parameters;for(let H in K)if(K[H]!==void 0)J[H]=K[H];return J}J.data={attributes:{}};let $=this.index;if($!==null)J.data.index={type:$.array.constructor.name,array:Array.prototype.slice.call($.array)};let Z=this.attributes;for(let K in Z){let H=Z[K];J.data.attributes[K]=H.toJSON(J.data)}let Q={},W=!1;for(let K in this.morphAttributes){let H=this.morphAttributes[K],G=[];for(let q=0,U=H.length;q<U;q++){let V=H[q];G.push(V.toJSON(J.data))}if(G.length>0)Q[K]=G,W=!0}if(W)J.data.morphAttributes=Q,J.data.morphTargetsRelative=this.morphTargetsRelative;let X=this.groups;if(X.length>0)J.data.groups=JSON.parse(JSON.stringify(X));let Y=this.boundingSphere;if(Y!==null)J.data.boundingSphere={center:Y.center.toArray(),radius:Y.radius};return J}clone(){return new this.constructor().copy(this)}copy(J){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let $={};this.name=J.name;let Z=J.index;if(Z!==null)this.setIndex(Z.clone($));let Q=J.attributes;for(let H in Q){let G=Q[H];this.setAttribute(H,G.clone($))}let W=J.morphAttributes;for(let H in W){let G=[],q=W[H];for(let U=0,V=q.length;U<V;U++)G.push(q[U].clone($));this.morphAttributes[H]=G}this.morphTargetsRelative=J.morphTargetsRelative;let X=J.groups;for(let H=0,G=X.length;H<G;H++){let q=X[H];this.addGroup(q.start,q.count,q.materialIndex)}let Y=J.boundingBox;if(Y!==null)this.boundingBox=Y.clone();let K=J.boundingSphere;if(K!==null)this.boundingSphere=K.clone();return this.drawRange.start=J.drawRange.start,this.drawRange.count=J.drawRange.count,this.userData=J.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}var yZ=new jJ,h8=new _8,g7=new w$,jZ=new k,N0=new k,E0=new k,_0=new k,f6=new k,p7=new k,m7=new l,u7=new l,l7=new l,bZ=new k,xZ=new k,vZ=new k,d7=new k,c7=new k;class q$ extends tJ{constructor(J=new mJ,$=new J8){super();this.isMesh=!0,this.type="Mesh",this.geometry=J,this.material=$,this.updateMorphTargets()}copy(J,$){if(super.copy(J,$),J.morphTargetInfluences!==void 0)this.morphTargetInfluences=J.morphTargetInfluences.slice();if(J.morphTargetDictionary!==void 0)this.morphTargetDictionary=Object.assign({},J.morphTargetDictionary);return this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}updateMorphTargets(){let $=this.geometry.morphAttributes,Z=Object.keys($);if(Z.length>0){let Q=$[Z[0]];if(Q!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,X=Q.length;W<X;W++){let Y=Q[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=W}}}}getVertexPosition(J,$){let Z=this.geometry,Q=Z.attributes.position,W=Z.morphAttributes.position,X=Z.morphTargetsRelative;$.fromBufferAttribute(Q,J);let Y=this.morphTargetInfluences;if(W&&Y){p7.set(0,0,0);for(let K=0,H=W.length;K<H;K++){let G=Y[K],q=W[K];if(G===0)continue;if(f6.fromBufferAttribute(q,J),X)p7.addScaledVector(f6,G);else p7.addScaledVector(f6.sub($),G)}$.add(p7)}return $}raycast(J,$){let Z=this.geometry,Q=this.material,W=this.matrixWorld;if(Q===void 0)return;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(g7.copy(Z.boundingSphere),g7.applyMatrix4(W),h8.copy(J.ray).recast(J.near),g7.containsPoint(h8.origin)===!1){if(h8.intersectSphere(g7,jZ)===null)return;if(h8.origin.distanceToSquared(jZ)>(J.far-J.near)**2)return}if(yZ.copy(W).invert(),h8.copy(J.ray).applyMatrix4(yZ),Z.boundingBox!==null){if(h8.intersectsBox(Z.boundingBox)===!1)return}this._computeIntersections(J,$,h8)}_computeIntersections(J,$,Z){let Q,W=this.geometry,X=this.material,Y=W.index,K=W.attributes.position,H=W.attributes.uv,G=W.attributes.uv1,q=W.attributes.normal,U=W.groups,V=W.drawRange;if(Y!==null)if(Array.isArray(X))for(let F=0,_=U.length;F<_;F++){let D=U[F],E=X[D.materialIndex],N=Math.max(D.start,V.start),R=Math.min(Y.count,Math.min(D.start+D.count,V.start+V.count));for(let O=N,I=R;O<I;O+=3){let A=Y.getX(O),B=Y.getX(O+1),P=Y.getX(O+2);if(Q=n7(this,E,J,Z,H,G,q,A,B,P),Q)Q.faceIndex=Math.floor(O/3),Q.face.materialIndex=D.materialIndex,$.push(Q)}}else{let F=Math.max(0,V.start),_=Math.min(Y.count,V.start+V.count);for(let D=F,E=_;D<E;D+=3){let N=Y.getX(D),R=Y.getX(D+1),O=Y.getX(D+2);if(Q=n7(this,X,J,Z,H,G,q,N,R,O),Q)Q.faceIndex=Math.floor(D/3),$.push(Q)}}else if(K!==void 0)if(Array.isArray(X))for(let F=0,_=U.length;F<_;F++){let D=U[F],E=X[D.materialIndex],N=Math.max(D.start,V.start),R=Math.min(K.count,Math.min(D.start+D.count,V.start+V.count));for(let O=N,I=R;O<I;O+=3){let A=O,B=O+1,P=O+2;if(Q=n7(this,E,J,Z,H,G,q,A,B,P),Q)Q.faceIndex=Math.floor(O/3),Q.face.materialIndex=D.materialIndex,$.push(Q)}}else{let F=Math.max(0,V.start),_=Math.min(K.count,V.start+V.count);for(let D=F,E=_;D<E;D+=3){let N=D,R=D+1,O=D+2;if(Q=n7(this,X,J,Z,H,G,q,N,R,O),Q)Q.faceIndex=Math.floor(D/3),$.push(Q)}}}}function cH(J,$,Z,Q,W,X,Y,K){let H;if($.side===1)H=Q.intersectTriangle(Y,X,W,!0,K);else H=Q.intersectTriangle(W,X,Y,$.side===0,K);if(H===null)return null;c7.copy(K),c7.applyMatrix4(J.matrixWorld);let G=Z.ray.origin.distanceTo(c7);if(G<Z.near||G>Z.far)return null;return{distance:G,point:c7.clone(),object:J}}function n7(J,$,Z,Q,W,X,Y,K,H,G){J.getVertexPosition(K,N0),J.getVertexPosition(H,E0),J.getVertexPosition(G,_0);let q=cH(J,$,Z,Q,N0,E0,_0,d7);if(q){if(W)m7.fromBufferAttribute(W,K),u7.fromBufferAttribute(W,H),l7.fromBufferAttribute(W,G),q.uv=v$.getInterpolation(d7,N0,E0,_0,m7,u7,l7,new l);if(X)m7.fromBufferAttribute(X,K),u7.fromBufferAttribute(X,H),l7.fromBufferAttribute(X,G),q.uv1=v$.getInterpolation(d7,N0,E0,_0,m7,u7,l7,new l),q.uv2=q.uv1;if(Y){if(bZ.fromBufferAttribute(Y,K),xZ.fromBufferAttribute(Y,H),vZ.fromBufferAttribute(Y,G),q.normal=v$.getInterpolation(d7,N0,E0,_0,bZ,xZ,vZ,new k),q.normal.dot(Q.direction)>0)q.normal.multiplyScalar(-1)}let U={a:K,b:H,c:G,normal:new k,materialIndex:0};v$.getNormal(N0,E0,_0,U.normal),q.face=U}return q}class $0 extends mJ{constructor(J=1,$=1,Z=1,Q=1,W=1,X=1){super();this.type="BoxGeometry",this.parameters={width:J,height:$,depth:Z,widthSegments:Q,heightSegments:W,depthSegments:X};let Y=this;Q=Math.floor(Q),W=Math.floor(W),X=Math.floor(X);let K=[],H=[],G=[],q=[],U=0,V=0;F("z","y","x",-1,-1,Z,$,J,X,W,0),F("z","y","x",1,-1,Z,$,-J,X,W,1),F("x","z","y",1,1,J,Z,$,Q,X,2),F("x","z","y",1,-1,J,Z,-$,Q,X,3),F("x","y","z",1,-1,J,$,Z,Q,W,4),F("x","y","z",-1,-1,J,$,-Z,Q,W,5),this.setIndex(K),this.setAttribute("position",new wJ(H,3)),this.setAttribute("normal",new wJ(G,3)),this.setAttribute("uv",new wJ(q,2));function F(_,D,E,N,R,O,I,A,B,P,j){let z=O/B,C=I/P,b=O/2,a=I/2,XJ=A/2,f=B+1,g=P+1,c=0,$J=0,d=new k;for(let n=0;n<g;n++){let e=n*C-a;for(let YJ=0;YJ<f;YJ++){let v=YJ*z-b;d[_]=v*N,d[D]=e*R,d[E]=XJ,H.push(d.x,d.y,d.z),d[_]=0,d[D]=0,d[E]=A>0?1:-1,G.push(d.x,d.y,d.z),q.push(YJ/B),q.push(1-n/P),c+=1}}for(let n=0;n<P;n++)for(let e=0;e<B;e++){let YJ=U+e+f*n,v=U+e+f*(n+1),JJ=U+(e+1)+f*(n+1),EJ=U+(e+1)+f*n;K.push(YJ,v,EJ),K.push(v,JJ,EJ),$J+=6}Y.addGroup(V,$J,j),V+=$J,U+=c}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new $0(J.width,J.height,J.depth,J.widthSegments,J.heightSegments,J.depthSegments)}}function f0(J){let $={};for(let Z in J){$[Z]={};for(let Q in J[Z]){let W=J[Z][Q];if(W&&(W.isColor||W.isMatrix3||W.isMatrix4||W.isVector2||W.isVector3||W.isVector4||W.isTexture||W.isQuaternion))if(W.isRenderTargetTexture)console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),$[Z][Q]=null;else $[Z][Q]=W.clone();else if(Array.isArray(W))$[Z][Q]=W.slice();else $[Z][Q]=W}}return $}function j$(J){let $={};for(let Z=0;Z<J.length;Z++){let Q=f0(J[Z]);for(let W in Q)$[W]=Q[W]}return $}function nH(J){let $=[];for(let Z=0;Z<J.length;Z++)$.push(J[Z].clone());return $}function GW(J){if(J.getRenderTarget()===null)return J.outputColorSpace;return J$.workingColorSpace}var D8={clone:f0,merge:j$},sH=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,iH=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _$ extends k${constructor(J){super();if(this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=sH,this.fragmentShader=iH,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,J!==void 0)this.setValues(J)}copy(J){return super.copy(J),this.fragmentShader=J.fragmentShader,this.vertexShader=J.vertexShader,this.uniforms=f0(J.uniforms),this.uniformsGroups=nH(J.uniformsGroups),this.defines=Object.assign({},J.defines),this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.fog=J.fog,this.lights=J.lights,this.clipping=J.clipping,this.extensions=Object.assign({},J.extensions),this.glslVersion=J.glslVersion,this}toJSON(J){let $=super.toJSON(J);$.glslVersion=this.glslVersion,$.uniforms={};for(let Q in this.uniforms){let X=this.uniforms[Q].value;if(X&&X.isTexture)$.uniforms[Q]={type:"t",value:X.toJSON(J).uuid};else if(X&&X.isColor)$.uniforms[Q]={type:"c",value:X.getHex()};else if(X&&X.isVector2)$.uniforms[Q]={type:"v2",value:X.toArray()};else if(X&&X.isVector3)$.uniforms[Q]={type:"v3",value:X.toArray()};else if(X&&X.isVector4)$.uniforms[Q]={type:"v4",value:X.toArray()};else if(X&&X.isMatrix3)$.uniforms[Q]={type:"m3",value:X.toArray()};else if(X&&X.isMatrix4)$.uniforms[Q]={type:"m4",value:X.toArray()};else $.uniforms[Q]={value:X}}if(Object.keys(this.defines).length>0)$.defines=this.defines;$.vertexShader=this.vertexShader,$.fragmentShader=this.fragmentShader,$.lights=this.lights,$.clipping=this.clipping;let Z={};for(let Q in this.extensions)if(this.extensions[Q]===!0)Z[Q]=!0;if(Object.keys(Z).length>0)$.extensions=Z;return $}}class E7 extends tJ{constructor(){super();this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new jJ,this.projectionMatrix=new jJ,this.projectionMatrixInverse=new jJ,this.coordinateSystem=2000}copy(J,$){return super.copy(J,$),this.matrixWorldInverse.copy(J.matrixWorldInverse),this.projectionMatrix.copy(J.projectionMatrix),this.projectionMatrixInverse.copy(J.projectionMatrixInverse),this.coordinateSystem=J.coordinateSystem,this}getWorldDirection(J){return super.getWorldDirection(J).negate()}updateMatrixWorld(J){super.updateMatrixWorld(J),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(J,$){super.updateWorldMatrix(J,$),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}class z$ extends E7{constructor(J=50,$=1,Z=0.1,Q=2000){super();this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=J,this.zoom=1,this.near=Z,this.far=Q,this.focus=10,this.aspect=$,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(J,$){return super.copy(J,$),this.fov=J.fov,this.zoom=J.zoom,this.near=J.near,this.far=J.far,this.focus=J.focus,this.aspect=J.aspect,this.view=J.view===null?null:Object.assign({},J.view),this.filmGauge=J.filmGauge,this.filmOffset=J.filmOffset,this}setFocalLength(J){let $=0.5*this.getFilmHeight()/J;this.fov=S0*2*Math.atan($),this.updateProjectionMatrix()}getFocalLength(){let J=Math.tan(a8*0.5*this.fov);return 0.5*this.getFilmHeight()/J}getEffectiveFOV(){return S0*2*Math.atan(Math.tan(a8*0.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(J,$,Z,Q,W,X){if(this.aspect=J/$,this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=$,this.view.offsetX=Z,this.view.offsetY=Q,this.view.width=W,this.view.height=X,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=this.near,$=J*Math.tan(a8*0.5*this.fov)/this.zoom,Z=2*$,Q=this.aspect*Z,W=-0.5*Q,X=this.view;if(this.view!==null&&this.view.enabled){let{fullWidth:K,fullHeight:H}=X;W+=X.offsetX*Q/K,$-=X.offsetY*Z/H,Q*=X.width/K,Z*=X.height/H}let Y=this.filmOffset;if(Y!==0)W+=J*Y/this.getFilmWidth();this.projectionMatrix.makePerspective(W,W+Q,$,$-Z,J,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let $=super.toJSON(J);if($.object.fov=this.fov,$.object.zoom=this.zoom,$.object.near=this.near,$.object.far=this.far,$.object.focus=this.focus,$.object.aspect=this.aspect,this.view!==null)$.object.view=Object.assign({},this.view);return $.object.filmGauge=this.filmGauge,$.object.filmOffset=this.filmOffset,$}}var D0=-90,R0=1;class D5 extends tJ{constructor(J,$,Z){super();this.type="CubeCamera",this.renderTarget=Z,this.coordinateSystem=null,this.activeMipmapLevel=0;let Q=new z$(D0,R0,J,$);Q.layers=this.layers,this.add(Q);let W=new z$(D0,R0,J,$);W.layers=this.layers,this.add(W);let X=new z$(D0,R0,J,$);X.layers=this.layers,this.add(X);let Y=new z$(D0,R0,J,$);Y.layers=this.layers,this.add(Y);let K=new z$(D0,R0,J,$);K.layers=this.layers,this.add(K);let H=new z$(D0,R0,J,$);H.layers=this.layers,this.add(H)}updateCoordinateSystem(){let J=this.coordinateSystem,$=this.children.concat(),[Z,Q,W,X,Y,K]=$;for(let H of $)this.remove(H);if(J===2000)Z.up.set(0,1,0),Z.lookAt(1,0,0),Q.up.set(0,1,0),Q.lookAt(-1,0,0),W.up.set(0,0,-1),W.lookAt(0,1,0),X.up.set(0,0,1),X.lookAt(0,-1,0),Y.up.set(0,1,0),Y.lookAt(0,0,1),K.up.set(0,1,0),K.lookAt(0,0,-1);else if(J===2001)Z.up.set(0,-1,0),Z.lookAt(-1,0,0),Q.up.set(0,-1,0),Q.lookAt(1,0,0),W.up.set(0,0,1),W.lookAt(0,1,0),X.up.set(0,0,-1),X.lookAt(0,-1,0),Y.up.set(0,-1,0),Y.lookAt(0,0,1),K.up.set(0,-1,0),K.lookAt(0,0,-1);else throw Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+J);for(let H of $)this.add(H),H.updateMatrixWorld()}update(J,$){if(this.parent===null)this.updateMatrixWorld();let{renderTarget:Z,activeMipmapLevel:Q}=this;if(this.coordinateSystem!==J.coordinateSystem)this.coordinateSystem=J.coordinateSystem,this.updateCoordinateSystem();let[W,X,Y,K,H,G]=this.children,q=J.getRenderTarget(),U=J.getActiveCubeFace(),V=J.getActiveMipmapLevel(),F=J.xr.enabled;J.xr.enabled=!1;let _=Z.texture.generateMipmaps;Z.texture.generateMipmaps=!1,J.setRenderTarget(Z,0,Q),J.render($,W),J.setRenderTarget(Z,1,Q),J.render($,X),J.setRenderTarget(Z,2,Q),J.render($,Y),J.setRenderTarget(Z,3,Q),J.render($,K),J.setRenderTarget(Z,4,Q),J.render($,H),Z.texture.generateMipmaps=_,J.setRenderTarget(Z,5,Q),J.render($,G),J.setRenderTarget(q,U,V),J.xr.enabled=F,Z.texture.needsPMREMUpdate=!0}}class h0 extends F${constructor(J,$,Z,Q,W,X,Y,K,H,G){J=J!==void 0?J:[],$=$!==void 0?$:301;super(J,$,Z,Q,W,X,Y,K,H,G);this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(J){this.image=J}}class R5 extends I${constructor(J=1,$={}){super(J,J,$);this.isWebGLCubeRenderTarget=!0;let Z={width:J,height:J,depth:1},Q=[Z,Z,Z,Z,Z,Z];if($.encoding!==void 0)W7("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),$.colorSpace=$.encoding===3001?"srgb":"";this.texture=new h0(Q,$.mapping,$.wrapS,$.wrapT,$.magFilter,$.minFilter,$.format,$.type,$.anisotropy,$.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=$.generateMipmaps!==void 0?$.generateMipmaps:!1,this.texture.minFilter=$.minFilter!==void 0?$.minFilter:1006}fromEquirectangularTexture(J,$){this.texture.type=$.type,this.texture.colorSpace=$.colorSpace,this.texture.generateMipmaps=$.generateMipmaps,this.texture.minFilter=$.minFilter,this.texture.magFilter=$.magFilter;let Z={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},Q=new $0(5,5,5),W=new _$({name:"CubemapFromEquirect",uniforms:f0(Z.uniforms),vertexShader:Z.vertexShader,fragmentShader:Z.fragmentShader,side:1,blending:0});W.uniforms.tEquirect.value=$;let X=new q$(Q,W),Y=$.minFilter;if($.minFilter===1008)$.minFilter=1006;return new D5(1,10,this).update(J,X),$.minFilter=Y,X.geometry.dispose(),X.material.dispose(),this}clear(J,$,Z,Q){let W=J.getRenderTarget();for(let X=0;X<6;X++)J.setRenderTarget(this,X),J.clear($,Z,Q);J.setRenderTarget(W)}}var y6=new k,oH=new k,aH=new nJ;class t${constructor(J=new k(1,0,0),$=0){this.isPlane=!0,this.normal=J,this.constant=$}set(J,$){return this.normal.copy(J),this.constant=$,this}setComponents(J,$,Z,Q){return this.normal.set(J,$,Z),this.constant=Q,this}setFromNormalAndCoplanarPoint(J,$){return this.normal.copy(J),this.constant=-$.dot(this.normal),this}setFromCoplanarPoints(J,$,Z){let Q=y6.subVectors(Z,$).cross(oH.subVectors(J,$)).normalize();return this.setFromNormalAndCoplanarPoint(Q,J),this}copy(J){return this.normal.copy(J.normal),this.constant=J.constant,this}normalize(){let J=1/this.normal.length();return this.normal.multiplyScalar(J),this.constant*=J,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(J){return this.normal.dot(J)+this.constant}distanceToSphere(J){return this.distanceToPoint(J.center)-J.radius}projectPoint(J,$){return $.copy(J).addScaledVector(this.normal,-this.distanceToPoint(J))}intersectLine(J,$){let Z=J.delta(y6),Q=this.normal.dot(Z);if(Q===0){if(this.distanceToPoint(J.start)===0)return $.copy(J.start);return null}let W=-(J.start.dot(this.normal)+this.constant)/Q;if(W<0||W>1)return null;return $.copy(J.start).addScaledVector(Z,W)}intersectsLine(J){let $=this.distanceToPoint(J.start),Z=this.distanceToPoint(J.end);return $<0&&Z>0||Z<0&&$>0}intersectsBox(J){return J.intersectsPlane(this)}intersectsSphere(J){return J.intersectsPlane(this)}coplanarPoint(J){return J.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(J,$){let Z=$||aH.getNormalMatrix(J),Q=this.coplanarPoint(y6).applyMatrix4(J),W=this.normal.applyMatrix3(Z).normalize();return this.constant=-Q.dot(W),this}translate(J){return this.constant-=J.dot(this.normal),this}equals(J){return J.normal.equals(this.normal)&&J.constant===this.constant}clone(){return new this.constructor().copy(this)}}var g8=new w$,s7=new k;class g0{constructor(J=new t$,$=new t$,Z=new t$,Q=new t$,W=new t$,X=new t$){this.planes=[J,$,Z,Q,W,X]}set(J,$,Z,Q,W,X){let Y=this.planes;return Y[0].copy(J),Y[1].copy($),Y[2].copy(Z),Y[3].copy(Q),Y[4].copy(W),Y[5].copy(X),this}copy(J){let $=this.planes;for(let Z=0;Z<6;Z++)$[Z].copy(J.planes[Z]);return this}setFromProjectionMatrix(J,$=2000){let Z=this.planes,Q=J.elements,W=Q[0],X=Q[1],Y=Q[2],K=Q[3],H=Q[4],G=Q[5],q=Q[6],U=Q[7],V=Q[8],F=Q[9],_=Q[10],D=Q[11],E=Q[12],N=Q[13],R=Q[14],O=Q[15];if(Z[0].setComponents(K-W,U-H,D-V,O-E).normalize(),Z[1].setComponents(K+W,U+H,D+V,O+E).normalize(),Z[2].setComponents(K+X,U+G,D+F,O+N).normalize(),Z[3].setComponents(K-X,U-G,D-F,O-N).normalize(),Z[4].setComponents(K-Y,U-q,D-_,O-R).normalize(),$===2000)Z[5].setComponents(K+Y,U+q,D+_,O+R).normalize();else if($===2001)Z[5].setComponents(Y,q,_,R).normalize();else throw Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+$);return this}intersectsObject(J){if(J.boundingSphere!==void 0){if(J.boundingSphere===null)J.computeBoundingSphere();g8.copy(J.boundingSphere).applyMatrix4(J.matrixWorld)}else{let $=J.geometry;if($.boundingSphere===null)$.computeBoundingSphere();g8.copy($.boundingSphere).applyMatrix4(J.matrixWorld)}return this.intersectsSphere(g8)}intersectsSprite(J){return g8.center.set(0,0,0),g8.radius=0.7071067811865476,g8.applyMatrix4(J.matrixWorld),this.intersectsSphere(g8)}intersectsSphere(J){let $=this.planes,Z=J.center,Q=-J.radius;for(let W=0;W<6;W++)if($[W].distanceToPoint(Z)<Q)return!1;return!0}intersectsBox(J){let $=this.planes;for(let Z=0;Z<6;Z++){let Q=$[Z];if(s7.x=Q.normal.x>0?J.max.x:J.min.x,s7.y=Q.normal.y>0?J.max.y:J.min.y,s7.z=Q.normal.z>0?J.max.z:J.min.z,Q.distanceToPoint(s7)<0)return!1}return!0}containsPoint(J){let $=this.planes;for(let Z=0;Z<6;Z++)if($[Z].distanceToPoint(J)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function qW(){let J=null,$=!1,Z=null,Q=null;function W(X,Y){Z(X,Y),Q=J.requestAnimationFrame(W)}return{start:function(){if($===!0)return;if(Z===null)return;Q=J.requestAnimationFrame(W),$=!0},stop:function(){J.cancelAnimationFrame(Q),$=!1},setAnimationLoop:function(X){Z=X},setContext:function(X){J=X}}}function rH(J,$){let Z=$.isWebGL2,Q=new WeakMap;function W(G,q){let{array:U,usage:V}=G,F=U.byteLength,_=J.createBuffer();J.bindBuffer(q,_),J.bufferData(q,U,V),G.onUploadCallback();let D;if(U instanceof Float32Array)D=J.FLOAT;else if(U instanceof Uint16Array)if(G.isFloat16BufferAttribute)if(Z)D=J.HALF_FLOAT;else throw Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else D=J.UNSIGNED_SHORT;else if(U instanceof Int16Array)D=J.SHORT;else if(U instanceof Uint32Array)D=J.UNSIGNED_INT;else if(U instanceof Int32Array)D=J.INT;else if(U instanceof Int8Array)D=J.BYTE;else if(U instanceof Uint8Array)D=J.UNSIGNED_BYTE;else if(U instanceof Uint8ClampedArray)D=J.UNSIGNED_BYTE;else throw Error("THREE.WebGLAttributes: Unsupported buffer data format: "+U);return{buffer:_,type:D,bytesPerElement:U.BYTES_PER_ELEMENT,version:G.version,size:F}}function X(G,q,U){let{array:V,_updateRange:F,updateRanges:_}=q;if(J.bindBuffer(U,G),F.count===-1&&_.length===0)J.bufferSubData(U,0,V);if(_.length!==0){for(let D=0,E=_.length;D<E;D++){let N=_[D];if(Z)J.bufferSubData(U,N.start*V.BYTES_PER_ELEMENT,V,N.start,N.count);else J.bufferSubData(U,N.start*V.BYTES_PER_ELEMENT,V.subarray(N.start,N.start+N.count))}q.clearUpdateRanges()}if(F.count!==-1){if(Z)J.bufferSubData(U,F.offset*V.BYTES_PER_ELEMENT,V,F.offset,F.count);else J.bufferSubData(U,F.offset*V.BYTES_PER_ELEMENT,V.subarray(F.offset,F.offset+F.count));F.count=-1}q.onUploadCallback()}function Y(G){if(G.isInterleavedBufferAttribute)G=G.data;return Q.get(G)}function K(G){if(G.isInterleavedBufferAttribute)G=G.data;let q=Q.get(G);if(q)J.deleteBuffer(q.buffer),Q.delete(G)}function H(G,q){if(G.isGLBufferAttribute){let V=Q.get(G);if(!V||V.version<G.version)Q.set(G,{buffer:G.buffer,type:G.type,bytesPerElement:G.elementSize,version:G.version});return}if(G.isInterleavedBufferAttribute)G=G.data;let U=Q.get(G);if(U===void 0)Q.set(G,W(G,q));else if(U.version<G.version){if(U.size!==G.array.byteLength)throw Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");X(U.buffer,G,q),U.version=G.version}}return{get:Y,remove:K,update:H}}class _7 extends mJ{constructor(J=1,$=1,Z=1,Q=1){super();this.type="PlaneGeometry",this.parameters={width:J,height:$,widthSegments:Z,heightSegments:Q};let W=J/2,X=$/2,Y=Math.floor(Z),K=Math.floor(Q),H=Y+1,G=K+1,q=J/Y,U=$/K,V=[],F=[],_=[],D=[];for(let E=0;E<G;E++){let N=E*U-X;for(let R=0;R<H;R++){let O=R*q-W;F.push(O,-N,0),_.push(0,0,1),D.push(R/Y),D.push(1-E/K)}}for(let E=0;E<K;E++)for(let N=0;N<Y;N++){let R=N+H*E,O=N+H*(E+1),I=N+1+H*(E+1),A=N+1+H*E;V.push(R,O,A),V.push(O,I,A)}this.setIndex(V),this.setAttribute("position",new wJ(F,3)),this.setAttribute("normal",new wJ(_,3)),this.setAttribute("uv",new wJ(D,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new _7(J.width,J.height,J.widthSegments,J.heightSegments)}}var tH=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,eH=`#ifdef USE_ALPHAHASH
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
#endif`,JG=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$G=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ZG=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,QG=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,WG=`#ifdef USE_AOMAP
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
#endif`,XG=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,YG=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,KG=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,HG=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,GG=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qG=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,UG=`#ifdef USE_IRIDESCENCE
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
#endif`,VG=`#ifdef USE_BUMPMAP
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
#endif`,FG=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,NG=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,EG=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,_G=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,DG=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,RG=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,OG=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,MG=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,zG=`#define PI 3.141592653589793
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
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,BG=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,IG=`vec3 transformedNormal = objectNormal;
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
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,wG=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,kG=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,LG=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,CG=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,AG="gl_FragColor = linearToOutputTexel( gl_FragColor );",PG=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,TG=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,SG=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fG=`#ifdef USE_ENVMAP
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
#endif`,yG=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jG=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,bG=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xG=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vG=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hG=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gG=`#ifdef USE_GRADIENTMAP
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
}`,pG=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,mG=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,uG=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,dG=`uniform bool receiveShadow;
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
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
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
#endif`,cG=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,nG=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,iG=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,oG=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,aG=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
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
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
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
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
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
#endif`,rG=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
		vec3 iridescenceF0;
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
		float v = 0.5 / ( gv + gl );
		return saturate(v);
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
		float roughness = material.clearcoatRoughness;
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
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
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
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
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
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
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
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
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
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,tG=`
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
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,eG=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Jq=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$q=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zq=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qq=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Wq=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Xq=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Yq=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Kq=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hq=`#if defined( USE_POINTS_UV )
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
#endif`,Gq=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,qq=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Uq=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vq=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Fq=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Nq=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Eq=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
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
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,_q=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Dq=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rq=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Oq=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Mq=`#ifdef USE_NORMALMAP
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
#endif`,zq=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Bq=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Iq=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,wq=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,kq=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lq=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,Cq=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Aq=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Pq=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Tq=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Sq=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fq=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,yq=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,jq=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,bq=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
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
#endif`,xq=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,vq=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,hq=`#ifdef USE_SKINNING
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
#endif`,gq=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,pq=`#ifdef USE_SKINNING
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
#endif`,mq=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,uq=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lq=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,dq=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,cq=`#ifdef USE_TRANSMISSION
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
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,nq=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,sq=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,iq=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,oq=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,aq=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,rq=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,tq=`uniform sampler2D t2D;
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
}`,eq=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JU=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$U=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ZU=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,QU=`#include <common>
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
}`,WU=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`,XU=`#define DISTANCE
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
}`,YU=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,KU=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,HU=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GU=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,qU=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,UU=`#include <common>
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
}`,VU=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,FU=`#define LAMBERT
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
}`,NU=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,EU=`#define MATCAP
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
}`,_U=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,DU=`#define NORMAL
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
}`,RU=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,OU=`#define PHONG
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
}`,MU=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,zU=`#define STANDARD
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
}`,BU=`#define STANDARD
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
#include <packing>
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
#include <cube_uv_reflection_fragment>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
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
}`,IU=`#define TOON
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
}`,wU=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,kU=`uniform float size;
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
}`,LU=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,CU=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,AU=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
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
}`,PU=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,TU=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,lJ={alphahash_fragment:tH,alphahash_pars_fragment:eH,alphamap_fragment:JG,alphamap_pars_fragment:$G,alphatest_fragment:ZG,alphatest_pars_fragment:QG,aomap_fragment:WG,aomap_pars_fragment:XG,batching_pars_vertex:YG,batching_vertex:KG,begin_vertex:HG,beginnormal_vertex:GG,bsdfs:qG,iridescence_fragment:UG,bumpmap_pars_fragment:VG,clipping_planes_fragment:FG,clipping_planes_pars_fragment:NG,clipping_planes_pars_vertex:EG,clipping_planes_vertex:_G,color_fragment:DG,color_pars_fragment:RG,color_pars_vertex:OG,color_vertex:MG,common:zG,cube_uv_reflection_fragment:BG,defaultnormal_vertex:IG,displacementmap_pars_vertex:wG,displacementmap_vertex:kG,emissivemap_fragment:LG,emissivemap_pars_fragment:CG,colorspace_fragment:AG,colorspace_pars_fragment:PG,envmap_fragment:TG,envmap_common_pars_fragment:SG,envmap_pars_fragment:fG,envmap_pars_vertex:yG,envmap_physical_pars_fragment:cG,envmap_vertex:jG,fog_vertex:bG,fog_pars_vertex:xG,fog_fragment:vG,fog_pars_fragment:hG,gradientmap_pars_fragment:gG,lightmap_fragment:pG,lightmap_pars_fragment:mG,lights_lambert_fragment:uG,lights_lambert_pars_fragment:lG,lights_pars_begin:dG,lights_toon_fragment:nG,lights_toon_pars_fragment:sG,lights_phong_fragment:iG,lights_phong_pars_fragment:oG,lights_physical_fragment:aG,lights_physical_pars_fragment:rG,lights_fragment_begin:tG,lights_fragment_maps:eG,lights_fragment_end:Jq,logdepthbuf_fragment:$q,logdepthbuf_pars_fragment:Zq,logdepthbuf_pars_vertex:Qq,logdepthbuf_vertex:Wq,map_fragment:Xq,map_pars_fragment:Yq,map_particle_fragment:Kq,map_particle_pars_fragment:Hq,metalnessmap_fragment:Gq,metalnessmap_pars_fragment:qq,morphcolor_vertex:Uq,morphnormal_vertex:Vq,morphtarget_pars_vertex:Fq,morphtarget_vertex:Nq,normal_fragment_begin:Eq,normal_fragment_maps:_q,normal_pars_fragment:Dq,normal_pars_vertex:Rq,normal_vertex:Oq,normalmap_pars_fragment:Mq,clearcoat_normal_fragment_begin:zq,clearcoat_normal_fragment_maps:Bq,clearcoat_pars_fragment:Iq,iridescence_pars_fragment:wq,opaque_fragment:kq,packing:Lq,premultiplied_alpha_fragment:Cq,project_vertex:Aq,dithering_fragment:Pq,dithering_pars_fragment:Tq,roughnessmap_fragment:Sq,roughnessmap_pars_fragment:fq,shadowmap_pars_fragment:yq,shadowmap_pars_vertex:jq,shadowmap_vertex:bq,shadowmask_pars_fragment:xq,skinbase_vertex:vq,skinning_pars_vertex:hq,skinning_vertex:gq,skinnormal_vertex:pq,specularmap_fragment:mq,specularmap_pars_fragment:uq,tonemapping_fragment:lq,tonemapping_pars_fragment:dq,transmission_fragment:cq,transmission_pars_fragment:nq,uv_pars_fragment:sq,uv_pars_vertex:iq,uv_vertex:oq,worldpos_vertex:aq,background_vert:rq,background_frag:tq,backgroundCube_vert:eq,backgroundCube_frag:JU,cube_vert:$U,cube_frag:ZU,depth_vert:QU,depth_frag:WU,distanceRGBA_vert:XU,distanceRGBA_frag:YU,equirect_vert:KU,equirect_frag:HU,linedashed_vert:GU,linedashed_frag:qU,meshbasic_vert:UU,meshbasic_frag:VU,meshlambert_vert:FU,meshlambert_frag:NU,meshmatcap_vert:EU,meshmatcap_frag:_U,meshnormal_vert:DU,meshnormal_frag:RU,meshphong_vert:OU,meshphong_frag:MU,meshphysical_vert:zU,meshphysical_frag:BU,meshtoon_vert:IU,meshtoon_frag:wU,points_vert:kU,points_frag:LU,shadow_vert:CU,shadow_frag:AU,sprite_vert:PU,sprite_frag:TU},UJ={common:{diffuse:{value:new NJ(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nJ},alphaMap:{value:null},alphaMapTransform:{value:new nJ},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nJ}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:0.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nJ}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nJ}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nJ},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nJ},normalScale:{value:new l(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nJ},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nJ}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nJ}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nJ}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:0.00025},fogNear:{value:1},fogFar:{value:2000},fogColor:{value:new NJ(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new NJ(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nJ},alphaTest:{value:0},uvTransform:{value:new nJ}},sprite:{diffuse:{value:new NJ(16777215)},opacity:{value:1},center:{value:new l(0.5,0.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nJ},alphaMap:{value:null},alphaMapTransform:{value:new nJ},alphaTest:{value:0}}},e$={basic:{uniforms:j$([UJ.common,UJ.specularmap,UJ.envmap,UJ.aomap,UJ.lightmap,UJ.fog]),vertexShader:lJ.meshbasic_vert,fragmentShader:lJ.meshbasic_frag},lambert:{uniforms:j$([UJ.common,UJ.specularmap,UJ.envmap,UJ.aomap,UJ.lightmap,UJ.emissivemap,UJ.bumpmap,UJ.normalmap,UJ.displacementmap,UJ.fog,UJ.lights,{emissive:{value:new NJ(0)}}]),vertexShader:lJ.meshlambert_vert,fragmentShader:lJ.meshlambert_frag},phong:{uniforms:j$([UJ.common,UJ.specularmap,UJ.envmap,UJ.aomap,UJ.lightmap,UJ.emissivemap,UJ.bumpmap,UJ.normalmap,UJ.displacementmap,UJ.fog,UJ.lights,{emissive:{value:new NJ(0)},specular:{value:new NJ(1118481)},shininess:{value:30}}]),vertexShader:lJ.meshphong_vert,fragmentShader:lJ.meshphong_frag},standard:{uniforms:j$([UJ.common,UJ.envmap,UJ.aomap,UJ.lightmap,UJ.emissivemap,UJ.bumpmap,UJ.normalmap,UJ.displacementmap,UJ.roughnessmap,UJ.metalnessmap,UJ.fog,UJ.lights,{emissive:{value:new NJ(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:lJ.meshphysical_vert,fragmentShader:lJ.meshphysical_frag},toon:{uniforms:j$([UJ.common,UJ.aomap,UJ.lightmap,UJ.emissivemap,UJ.bumpmap,UJ.normalmap,UJ.displacementmap,UJ.gradientmap,UJ.fog,UJ.lights,{emissive:{value:new NJ(0)}}]),vertexShader:lJ.meshtoon_vert,fragmentShader:lJ.meshtoon_frag},matcap:{uniforms:j$([UJ.common,UJ.bumpmap,UJ.normalmap,UJ.displacementmap,UJ.fog,{matcap:{value:null}}]),vertexShader:lJ.meshmatcap_vert,fragmentShader:lJ.meshmatcap_frag},points:{uniforms:j$([UJ.points,UJ.fog]),vertexShader:lJ.points_vert,fragmentShader:lJ.points_frag},dashed:{uniforms:j$([UJ.common,UJ.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:lJ.linedashed_vert,fragmentShader:lJ.linedashed_frag},depth:{uniforms:j$([UJ.common,UJ.displacementmap]),vertexShader:lJ.depth_vert,fragmentShader:lJ.depth_frag},normal:{uniforms:j$([UJ.common,UJ.bumpmap,UJ.normalmap,UJ.displacementmap,{opacity:{value:1}}]),vertexShader:lJ.meshnormal_vert,fragmentShader:lJ.meshnormal_frag},sprite:{uniforms:j$([UJ.sprite,UJ.fog]),vertexShader:lJ.sprite_vert,fragmentShader:lJ.sprite_frag},background:{uniforms:{uvTransform:{value:new nJ},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:lJ.background_vert,fragmentShader:lJ.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:lJ.backgroundCube_vert,fragmentShader:lJ.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:lJ.cube_vert,fragmentShader:lJ.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:lJ.equirect_vert,fragmentShader:lJ.equirect_frag},distanceRGBA:{uniforms:j$([UJ.common,UJ.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1000}}]),vertexShader:lJ.distanceRGBA_vert,fragmentShader:lJ.distanceRGBA_frag},shadow:{uniforms:j$([UJ.lights,UJ.fog,{color:{value:new NJ(0)},opacity:{value:1}}]),vertexShader:lJ.shadow_vert,fragmentShader:lJ.shadow_frag}};e$.physical={uniforms:j$([e$.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nJ},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nJ},clearcoatNormalScale:{value:new l(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nJ},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nJ},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nJ},sheen:{value:0},sheenColor:{value:new NJ(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nJ},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nJ},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nJ},transmissionSamplerSize:{value:new l},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nJ},attenuationDistance:{value:0},attenuationColor:{value:new NJ(0)},specularColor:{value:new NJ(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nJ},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nJ},anisotropyVector:{value:new l},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nJ}}]),vertexShader:lJ.meshphysical_vert,fragmentShader:lJ.meshphysical_frag};var i7={r:0,b:0,g:0};function SU(J,$,Z,Q,W,X,Y){let K=new NJ(0),H=X===!0?0:1,G,q,U=null,V=0,F=null;function _(E,N){let R=!1,O=N.isScene===!0?N.background:null;if(O&&O.isTexture)O=(N.backgroundBlurriness>0?Z:$).get(O);if(O===null)D(K,H);else if(O&&O.isColor)D(O,1),R=!0;let I=J.xr.getEnvironmentBlendMode();if(I==="additive")Q.buffers.color.setClear(0,0,0,1,Y);else if(I==="alpha-blend")Q.buffers.color.setClear(0,0,0,0,Y);if(J.autoClear||R)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil);if(O&&(O.isCubeTexture||O.mapping===306)){if(q===void 0)q=new q$(new $0(1,1,1),new _$({name:"BackgroundCubeMaterial",uniforms:f0(e$.backgroundCube.uniforms),vertexShader:e$.backgroundCube.vertexShader,fragmentShader:e$.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),q.geometry.deleteAttribute("normal"),q.geometry.deleteAttribute("uv"),q.onBeforeRender=function(A,B,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(q.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),W.update(q);if(q.material.uniforms.envMap.value=O,q.material.uniforms.flipEnvMap.value=O.isCubeTexture&&O.isRenderTargetTexture===!1?-1:1,q.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,q.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,q.material.toneMapped=J$.getTransfer(O.colorSpace)!=="srgb",U!==O||V!==O.version||F!==J.toneMapping)q.material.needsUpdate=!0,U=O,V=O.version,F=J.toneMapping;q.layers.enableAll(),E.unshift(q,q.geometry,q.material,0,0,null)}else if(O&&O.isTexture){if(G===void 0)G=new q$(new _7(2,2),new _$({name:"BackgroundMaterial",uniforms:f0(e$.background.uniforms),vertexShader:e$.background.vertexShader,fragmentShader:e$.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),G.geometry.deleteAttribute("normal"),Object.defineProperty(G.material,"map",{get:function(){return this.uniforms.t2D.value}}),W.update(G);if(G.material.uniforms.t2D.value=O,G.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,G.material.toneMapped=J$.getTransfer(O.colorSpace)!=="srgb",O.matrixAutoUpdate===!0)O.updateMatrix();if(G.material.uniforms.uvTransform.value.copy(O.matrix),U!==O||V!==O.version||F!==J.toneMapping)G.material.needsUpdate=!0,U=O,V=O.version,F=J.toneMapping;G.layers.enableAll(),E.unshift(G,G.geometry,G.material,0,0,null)}}function D(E,N){E.getRGB(i7,GW(J)),Q.buffers.color.setClear(i7.r,i7.g,i7.b,N,Y)}return{getClearColor:function(){return K},setClearColor:function(E,N=1){K.set(E),H=N,D(K,H)},getClearAlpha:function(){return H},setClearAlpha:function(E){H=E,D(K,H)},render:_}}function fU(J,$,Z,Q){let W=J.getParameter(J.MAX_VERTEX_ATTRIBS),X=Q.isWebGL2?null:$.get("OES_vertex_array_object"),Y=Q.isWebGL2||X!==null,K={},H=E(null),G=H,q=!1;function U(f,g,c,$J,d){let n=!1;if(Y){let e=D($J,c,g);if(G!==e)G=e,F(G.object);if(n=N(f,$J,c,d),n)R(f,$J,c,d)}else{let e=g.wireframe===!0;if(G.geometry!==$J.id||G.program!==c.id||G.wireframe!==e)G.geometry=$J.id,G.program=c.id,G.wireframe=e,n=!0}if(d!==null)Z.update(d,J.ELEMENT_ARRAY_BUFFER);if(n||q){if(q=!1,j(f,g,c,$J),d!==null)J.bindBuffer(J.ELEMENT_ARRAY_BUFFER,Z.get(d).buffer)}}function V(){if(Q.isWebGL2)return J.createVertexArray();return X.createVertexArrayOES()}function F(f){if(Q.isWebGL2)return J.bindVertexArray(f);return X.bindVertexArrayOES(f)}function _(f){if(Q.isWebGL2)return J.deleteVertexArray(f);return X.deleteVertexArrayOES(f)}function D(f,g,c){let $J=c.wireframe===!0,d=K[f.id];if(d===void 0)d={},K[f.id]=d;let n=d[g.id];if(n===void 0)n={},d[g.id]=n;let e=n[$J];if(e===void 0)e=E(V()),n[$J]=e;return e}function E(f){let g=[],c=[],$J=[];for(let d=0;d<W;d++)g[d]=0,c[d]=0,$J[d]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:g,enabledAttributes:c,attributeDivisors:$J,object:f,attributes:{},index:null}}function N(f,g,c,$J){let d=G.attributes,n=g.attributes,e=0,YJ=c.getAttributes();for(let v in YJ)if(YJ[v].location>=0){let EJ=d[v],RJ=n[v];if(RJ===void 0){if(v==="instanceMatrix"&&f.instanceMatrix)RJ=f.instanceMatrix;if(v==="instanceColor"&&f.instanceColor)RJ=f.instanceColor}if(EJ===void 0)return!0;if(EJ.attribute!==RJ)return!0;if(RJ&&EJ.data!==RJ.data)return!0;e++}if(G.attributesNum!==e)return!0;if(G.index!==$J)return!0;return!1}function R(f,g,c,$J){let d={},n=g.attributes,e=0,YJ=c.getAttributes();for(let v in YJ)if(YJ[v].location>=0){let EJ=n[v];if(EJ===void 0){if(v==="instanceMatrix"&&f.instanceMatrix)EJ=f.instanceMatrix;if(v==="instanceColor"&&f.instanceColor)EJ=f.instanceColor}let RJ={};if(RJ.attribute=EJ,EJ&&EJ.data)RJ.data=EJ.data;d[v]=RJ,e++}G.attributes=d,G.attributesNum=e,G.index=$J}function O(){let f=G.newAttributes;for(let g=0,c=f.length;g<c;g++)f[g]=0}function I(f){A(f,0)}function A(f,g){let{newAttributes:c,enabledAttributes:$J,attributeDivisors:d}=G;if(c[f]=1,$J[f]===0)J.enableVertexAttribArray(f),$J[f]=1;if(d[f]!==g)(Q.isWebGL2?J:$.get("ANGLE_instanced_arrays"))[Q.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](f,g),d[f]=g}function B(){let{newAttributes:f,enabledAttributes:g}=G;for(let c=0,$J=g.length;c<$J;c++)if(g[c]!==f[c])J.disableVertexAttribArray(c),g[c]=0}function P(f,g,c,$J,d,n,e){if(e===!0)J.vertexAttribIPointer(f,g,c,d,n);else J.vertexAttribPointer(f,g,c,$J,d,n)}function j(f,g,c,$J){if(Q.isWebGL2===!1&&(f.isInstancedMesh||$J.isInstancedBufferGeometry)){if($.get("ANGLE_instanced_arrays")===null)return}O();let d=$J.attributes,n=c.getAttributes(),e=g.defaultAttributeValues;for(let YJ in n){let v=n[YJ];if(v.location>=0){let JJ=d[YJ];if(JJ===void 0){if(YJ==="instanceMatrix"&&f.instanceMatrix)JJ=f.instanceMatrix;if(YJ==="instanceColor"&&f.instanceColor)JJ=f.instanceColor}if(JJ!==void 0){let{normalized:EJ,itemSize:RJ}=JJ,kJ=Z.get(JJ);if(kJ===void 0)continue;let{buffer:SJ,type:hJ,bytesPerElement:LJ}=kJ,gJ=Q.isWebGL2===!0&&(hJ===J.INT||hJ===J.UNSIGNED_INT||JJ.gpuType===1013);if(JJ.isInterleavedBufferAttribute){let T=JJ.data,HJ=T.stride,r=JJ.offset;if(T.isInstancedInterleavedBuffer){for(let t=0;t<v.locationSize;t++)A(v.location+t,T.meshPerAttribute);if(f.isInstancedMesh!==!0&&$J._maxInstanceCount===void 0)$J._maxInstanceCount=T.meshPerAttribute*T.count}else for(let t=0;t<v.locationSize;t++)I(v.location+t);J.bindBuffer(J.ARRAY_BUFFER,SJ);for(let t=0;t<v.locationSize;t++)P(v.location+t,RJ/v.locationSize,hJ,EJ,HJ*LJ,(r+RJ/v.locationSize*t)*LJ,gJ)}else{if(JJ.isInstancedBufferAttribute){for(let T=0;T<v.locationSize;T++)A(v.location+T,JJ.meshPerAttribute);if(f.isInstancedMesh!==!0&&$J._maxInstanceCount===void 0)$J._maxInstanceCount=JJ.meshPerAttribute*JJ.count}else for(let T=0;T<v.locationSize;T++)I(v.location+T);J.bindBuffer(J.ARRAY_BUFFER,SJ);for(let T=0;T<v.locationSize;T++)P(v.location+T,RJ/v.locationSize,hJ,EJ,RJ*LJ,RJ/v.locationSize*T*LJ,gJ)}}else if(e!==void 0){let EJ=e[YJ];if(EJ!==void 0)switch(EJ.length){case 2:J.vertexAttrib2fv(v.location,EJ);break;case 3:J.vertexAttrib3fv(v.location,EJ);break;case 4:J.vertexAttrib4fv(v.location,EJ);break;default:J.vertexAttrib1fv(v.location,EJ)}}}}B()}function z(){a();for(let f in K){let g=K[f];for(let c in g){let $J=g[c];for(let d in $J)_($J[d].object),delete $J[d];delete g[c]}delete K[f]}}function C(f){if(K[f.id]===void 0)return;let g=K[f.id];for(let c in g){let $J=g[c];for(let d in $J)_($J[d].object),delete $J[d];delete g[c]}delete K[f.id]}function b(f){for(let g in K){let c=K[g];if(c[f.id]===void 0)continue;let $J=c[f.id];for(let d in $J)_($J[d].object),delete $J[d];delete c[f.id]}}function a(){if(XJ(),q=!0,G===H)return;G=H,F(G.object)}function XJ(){H.geometry=null,H.program=null,H.wireframe=!1}return{setup:U,reset:a,resetDefaultState:XJ,dispose:z,releaseStatesOfGeometry:C,releaseStatesOfProgram:b,initAttributes:O,enableAttribute:I,disableUnusedAttributes:B}}function yU(J,$,Z,Q){let W=Q.isWebGL2,X;function Y(q){X=q}function K(q,U){J.drawArrays(X,q,U),Z.update(U,X,1)}function H(q,U,V){if(V===0)return;let F,_;if(W)F=J,_="drawArraysInstanced";else if(F=$.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",F===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}F[_](X,q,U,V),Z.update(U,X,V)}function G(q,U,V){if(V===0)return;let F=$.get("WEBGL_multi_draw");if(F===null)for(let _=0;_<V;_++)this.render(q[_],U[_]);else{F.multiDrawArraysWEBGL(X,q,0,U,0,V);let _=0;for(let D=0;D<V;D++)_+=U[D];Z.update(_,X,1)}}this.setMode=Y,this.render=K,this.renderInstances=H,this.renderMultiDraw=G}function jU(J,$,Z){let Q;function W(){if(Q!==void 0)return Q;if($.has("EXT_texture_filter_anisotropic")===!0){let P=$.get("EXT_texture_filter_anisotropic");Q=J.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else Q=0;return Q}function X(P){if(P==="highp"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.HIGH_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.HIGH_FLOAT).precision>0)return"highp";P="mediump"}if(P==="mediump"){if(J.getShaderPrecisionFormat(J.VERTEX_SHADER,J.MEDIUM_FLOAT).precision>0&&J.getShaderPrecisionFormat(J.FRAGMENT_SHADER,J.MEDIUM_FLOAT).precision>0)return"mediump"}return"lowp"}let Y=typeof WebGL2RenderingContext<"u"&&J.constructor.name==="WebGL2RenderingContext",K=Z.precision!==void 0?Z.precision:"highp",H=X(K);if(H!==K)console.warn("THREE.WebGLRenderer:",K,"not supported, using",H,"instead."),K=H;let G=Y||$.has("WEBGL_draw_buffers"),q=Z.logarithmicDepthBuffer===!0,U=J.getParameter(J.MAX_TEXTURE_IMAGE_UNITS),V=J.getParameter(J.MAX_VERTEX_TEXTURE_IMAGE_UNITS),F=J.getParameter(J.MAX_TEXTURE_SIZE),_=J.getParameter(J.MAX_CUBE_MAP_TEXTURE_SIZE),D=J.getParameter(J.MAX_VERTEX_ATTRIBS),E=J.getParameter(J.MAX_VERTEX_UNIFORM_VECTORS),N=J.getParameter(J.MAX_VARYING_VECTORS),R=J.getParameter(J.MAX_FRAGMENT_UNIFORM_VECTORS),O=V>0,I=Y||$.has("OES_texture_float"),A=O&&I,B=Y?J.getParameter(J.MAX_SAMPLES):0;return{isWebGL2:Y,drawBuffers:G,getMaxAnisotropy:W,getMaxPrecision:X,precision:K,logarithmicDepthBuffer:q,maxTextures:U,maxVertexTextures:V,maxTextureSize:F,maxCubemapSize:_,maxAttributes:D,maxVertexUniforms:E,maxVaryings:N,maxFragmentUniforms:R,vertexTextures:O,floatFragmentTextures:I,floatVertexTextures:A,maxSamples:B}}function bU(J){let $=this,Z=null,Q=0,W=!1,X=!1,Y=new t$,K=new nJ,H={value:null,needsUpdate:!1};this.uniform=H,this.numPlanes=0,this.numIntersection=0,this.init=function(U,V){let F=U.length!==0||V||Q!==0||W;return W=V,Q=U.length,F},this.beginShadows=function(){X=!0,q(null)},this.endShadows=function(){X=!1},this.setGlobalState=function(U,V){Z=q(U,V,0)},this.setState=function(U,V,F){let{clippingPlanes:_,clipIntersection:D,clipShadows:E}=U,N=J.get(U);if(!W||_===null||_.length===0||X&&!E)if(X)q(null);else G();else{let R=X?0:Q,O=R*4,I=N.clippingState||null;H.value=I,I=q(_,V,O,F);for(let A=0;A!==O;++A)I[A]=Z[A];N.clippingState=I,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=R}};function G(){if(H.value!==Z)H.value=Z,H.needsUpdate=Q>0;$.numPlanes=Q,$.numIntersection=0}function q(U,V,F,_){let D=U!==null?U.length:0,E=null;if(D!==0){if(E=H.value,_!==!0||E===null){let N=F+D*4,R=V.matrixWorldInverse;if(K.getNormalMatrix(R),E===null||E.length<N)E=new Float32Array(N);for(let O=0,I=F;O!==D;++O,I+=4)Y.copy(U[O]).applyMatrix4(R,K),Y.normal.toArray(E,I),E[I+3]=Y.constant}H.value=E,H.needsUpdate=!0}return $.numPlanes=D,$.numIntersection=0,E}}function xU(J){let $=new WeakMap;function Z(Y,K){if(K===303)Y.mapping=301;else if(K===304)Y.mapping=302;return Y}function Q(Y){if(Y&&Y.isTexture){let K=Y.mapping;if(K===303||K===304)if($.has(Y)){let H=$.get(Y).texture;return Z(H,Y.mapping)}else{let H=Y.image;if(H&&H.height>0){let G=new R5(H.height/2);return G.fromEquirectangularTexture(J,Y),$.set(Y,G),Y.addEventListener("dispose",W),Z(G.texture,Y.mapping)}else return null}}return Y}function W(Y){let K=Y.target;K.removeEventListener("dispose",W);let H=$.get(K);if(H!==void 0)$.delete(K),H.dispose()}function X(){$=new WeakMap}return{get:Q,dispose:X}}class Z0 extends E7{constructor(J=-1,$=1,Z=1,Q=-1,W=0.1,X=2000){super();this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=J,this.right=$,this.top=Z,this.bottom=Q,this.near=W,this.far=X,this.updateProjectionMatrix()}copy(J,$){return super.copy(J,$),this.left=J.left,this.right=J.right,this.top=J.top,this.bottom=J.bottom,this.near=J.near,this.far=J.far,this.zoom=J.zoom,this.view=J.view===null?null:Object.assign({},J.view),this}setViewOffset(J,$,Z,Q,W,X){if(this.view===null)this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1};this.view.enabled=!0,this.view.fullWidth=J,this.view.fullHeight=$,this.view.offsetX=Z,this.view.offsetY=Q,this.view.width=W,this.view.height=X,this.updateProjectionMatrix()}clearViewOffset(){if(this.view!==null)this.view.enabled=!1;this.updateProjectionMatrix()}updateProjectionMatrix(){let J=(this.right-this.left)/(2*this.zoom),$=(this.top-this.bottom)/(2*this.zoom),Z=(this.right+this.left)/2,Q=(this.top+this.bottom)/2,W=Z-J,X=Z+J,Y=Q+$,K=Q-$;if(this.view!==null&&this.view.enabled){let H=(this.right-this.left)/this.view.fullWidth/this.zoom,G=(this.top-this.bottom)/this.view.fullHeight/this.zoom;W+=H*this.view.offsetX,X=W+H*this.view.width,Y-=G*this.view.offsetY,K=Y-G*this.view.height}this.projectionMatrix.makeOrthographic(W,X,Y,K,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(J){let $=super.toJSON(J);if($.object.zoom=this.zoom,$.object.left=this.left,$.object.right=this.right,$.object.top=this.top,$.object.bottom=this.bottom,$.object.near=this.near,$.object.far=this.far,this.view!==null)$.object.view=Object.assign({},this.view);return $}}var C0=4,hZ=[0.125,0.215,0.35,0.446,0.526,0.582],s8=20,j6=new Z0,gZ=new NJ,b6=null,x6=0,v6=0,n8=(1+Math.sqrt(5))/2,O0=1/n8,pZ=[new k(1,1,1),new k(-1,1,1),new k(1,1,-1),new k(-1,1,-1),new k(0,n8,O0),new k(0,n8,-O0),new k(O0,0,n8),new k(-O0,0,n8),new k(n8,O0,0),new k(-n8,O0,0)];class B9{constructor(J){this._renderer=J,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(J,$=0,Z=0.1,Q=100){b6=this._renderer.getRenderTarget(),x6=this._renderer.getActiveCubeFace(),v6=this._renderer.getActiveMipmapLevel(),this._setSize(256);let W=this._allocateTargets();if(W.depthBuffer=!0,this._sceneToCubeUV(J,Z,Q,W),$>0)this._blur(W,0,0,$);return this._applyPMREM(W),this._cleanup(W),W}fromEquirectangular(J,$=null){return this._fromTexture(J,$)}fromCubemap(J,$=null){return this._fromTexture(J,$)}compileCubemapShader(){if(this._cubemapMaterial===null)this._cubemapMaterial=lZ(),this._compileMaterial(this._cubemapMaterial)}compileEquirectangularShader(){if(this._equirectMaterial===null)this._equirectMaterial=uZ(),this._compileMaterial(this._equirectMaterial)}dispose(){if(this._dispose(),this._cubemapMaterial!==null)this._cubemapMaterial.dispose();if(this._equirectMaterial!==null)this._equirectMaterial.dispose()}_setSize(J){this._lodMax=Math.floor(Math.log2(J)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){if(this._blurMaterial!==null)this._blurMaterial.dispose();if(this._pingPongRenderTarget!==null)this._pingPongRenderTarget.dispose();for(let J=0;J<this._lodPlanes.length;J++)this._lodPlanes[J].dispose()}_cleanup(J){this._renderer.setRenderTarget(b6,x6,v6),J.scissorTest=!1,o7(J,0,0,J.width,J.height)}_fromTexture(J,$){if(J.mapping===301||J.mapping===302)this._setSize(J.image.length===0?16:J.image[0].width||J.image[0].image.width);else this._setSize(J.image.width/4);b6=this._renderer.getRenderTarget(),x6=this._renderer.getActiveCubeFace(),v6=this._renderer.getActiveMipmapLevel();let Z=$||this._allocateTargets();return this._textureToCubeUV(J,Z),this._applyPMREM(Z),this._cleanup(Z),Z}_allocateTargets(){let J=3*Math.max(this._cubeSize,112),$=4*this._cubeSize,Z={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:"srgb-linear",depthBuffer:!1},Q=mZ(J,$,Z);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==J||this._pingPongRenderTarget.height!==$){if(this._pingPongRenderTarget!==null)this._dispose();this._pingPongRenderTarget=mZ(J,$,Z);let{_lodMax:W}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=vU(W)),this._blurMaterial=hU(W,J,$)}return Q}_compileMaterial(J){let $=new q$(this._lodPlanes[0],J);this._renderer.compile($,j6)}_sceneToCubeUV(J,$,Z,Q){let Y=new z$(90,1,$,Z),K=[1,-1,1,1,1,1],H=[1,1,1,-1,-1,-1],G=this._renderer,q=G.autoClear,U=G.toneMapping;G.getClearColor(gZ),G.toneMapping=0,G.autoClear=!1;let V=new J8({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),F=new q$(new $0,V),_=!1,D=J.background;if(D){if(D.isColor)V.color.copy(D),J.background=null,_=!0}else V.color.copy(gZ),_=!0;for(let E=0;E<6;E++){let N=E%3;if(N===0)Y.up.set(0,K[E],0),Y.lookAt(H[E],0,0);else if(N===1)Y.up.set(0,0,K[E]),Y.lookAt(0,H[E],0);else Y.up.set(0,K[E],0),Y.lookAt(0,0,H[E]);let R=this._cubeSize;if(o7(Q,N*R,E>2?R:0,R,R),G.setRenderTarget(Q),_)G.render(F,Y);G.render(J,Y)}F.geometry.dispose(),F.material.dispose(),G.toneMapping=U,G.autoClear=q,J.background=D}_textureToCubeUV(J,$){let Z=this._renderer,Q=J.mapping===301||J.mapping===302;if(Q){if(this._cubemapMaterial===null)this._cubemapMaterial=lZ();this._cubemapMaterial.uniforms.flipEnvMap.value=J.isRenderTargetTexture===!1?-1:1}else if(this._equirectMaterial===null)this._equirectMaterial=uZ();let W=Q?this._cubemapMaterial:this._equirectMaterial,X=new q$(this._lodPlanes[0],W),Y=W.uniforms;Y.envMap.value=J;let K=this._cubeSize;o7($,0,0,3*K,2*K),Z.setRenderTarget($),Z.render(X,j6)}_applyPMREM(J){let $=this._renderer,Z=$.autoClear;$.autoClear=!1;for(let Q=1;Q<this._lodPlanes.length;Q++){let W=Math.sqrt(this._sigmas[Q]*this._sigmas[Q]-this._sigmas[Q-1]*this._sigmas[Q-1]),X=pZ[(Q-1)%pZ.length];this._blur(J,Q-1,Q,W,X)}$.autoClear=Z}_blur(J,$,Z,Q,W){let X=this._pingPongRenderTarget;this._halfBlur(J,X,$,Z,Q,"latitudinal",W),this._halfBlur(X,J,Z,Z,Q,"longitudinal",W)}_halfBlur(J,$,Z,Q,W,X,Y){let K=this._renderer,H=this._blurMaterial;if(X!=="latitudinal"&&X!=="longitudinal")console.error("blur direction must be either latitudinal or longitudinal!");let G=3,q=new q$(this._lodPlanes[Q],H),U=H.uniforms,V=this._sizeLods[Z]-1,F=isFinite(W)?Math.PI/(2*V):2*Math.PI/(2*s8-1),_=W/F,D=isFinite(W)?1+Math.floor(G*_):s8;if(D>s8)console.warn(`sigmaRadians, ${W}, is too large and will clip, as it requested ${D} samples when the maximum is set to ${s8}`);let E=[],N=0;for(let B=0;B<s8;++B){let P=B/_,j=Math.exp(-P*P/2);if(E.push(j),B===0)N+=j;else if(B<D)N+=2*j}for(let B=0;B<E.length;B++)E[B]=E[B]/N;if(U.envMap.value=J.texture,U.samples.value=D,U.weights.value=E,U.latitudinal.value=X==="latitudinal",Y)U.poleAxis.value=Y;let{_lodMax:R}=this;U.dTheta.value=F,U.mipInt.value=R-Z;let O=this._sizeLods[Q],I=3*O*(Q>R-C0?Q-R+C0:0),A=4*(this._cubeSize-O);o7($,I,A,3*O,2*O),K.setRenderTarget($),K.render(q,j6)}}function vU(J){let $=[],Z=[],Q=[],W=J,X=J-C0+1+hZ.length;for(let Y=0;Y<X;Y++){let K=Math.pow(2,W);Z.push(K);let H=1/K;if(Y>J-C0)H=hZ[Y-J+C0-1];else if(Y===0)H=0;Q.push(H);let G=1/(K-2),q=-G,U=1+G,V=[q,q,U,q,U,U,q,q,U,U,q,U],F=6,_=6,D=3,E=2,N=1,R=new Float32Array(D*_*F),O=new Float32Array(E*_*F),I=new Float32Array(N*_*F);for(let B=0;B<F;B++){let P=B%3*2/3-1,j=B>2?0:-1,z=[P,j,0,P+0.6666666666666666,j,0,P+0.6666666666666666,j+1,0,P,j,0,P+0.6666666666666666,j+1,0,P,j+1,0];R.set(z,D*_*B),O.set(V,E*_*B);let C=[B,B,B,B,B,B];I.set(C,N*_*B)}let A=new mJ;if(A.setAttribute("position",new $$(R,D)),A.setAttribute("uv",new $$(O,E)),A.setAttribute("faceIndex",new $$(I,N)),$.push(A),W>C0)W--}return{lodPlanes:$,sizeLods:Z,sigmas:Q}}function mZ(J,$,Z){let Q=new I$(J,$,Z);return Q.texture.mapping=306,Q.texture.name="PMREM.cubeUv",Q.scissorTest=!0,Q}function o7(J,$,Z,Q,W){J.viewport.set($,Z,Q,W),J.scissor.set($,Z,Q,W)}function hU(J,$,Z){let Q=new Float32Array(s8),W=new k(0,1,0);return new _$({name:"SphericalGaussianBlur",defines:{n:s8,CUBEUV_TEXEL_WIDTH:1/$,CUBEUV_TEXEL_HEIGHT:1/Z,CUBEUV_MAX_MIP:`${J}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:Q},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:W}},vertexShader:O5(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function uZ(){return new _$({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:O5(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function lZ(){return new _$({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:O5(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function O5(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function gU(J){let $=new WeakMap,Z=null;function Q(K){if(K&&K.isTexture){let H=K.mapping,G=H===303||H===304,q=H===301||H===302;if(G||q)if(K.isRenderTargetTexture&&K.needsPMREMUpdate===!0){K.needsPMREMUpdate=!1;let U=$.get(K);if(Z===null)Z=new B9(J);return U=G?Z.fromEquirectangular(K,U):Z.fromCubemap(K,U),$.set(K,U),U.texture}else if($.has(K))return $.get(K).texture;else{let U=K.image;if(G&&U&&U.height>0||q&&U&&W(U)){if(Z===null)Z=new B9(J);let V=G?Z.fromEquirectangular(K):Z.fromCubemap(K);return $.set(K,V),K.addEventListener("dispose",X),V.texture}else return null}}return K}function W(K){let H=0,G=6;for(let q=0;q<G;q++)if(K[q]!==void 0)H++;return H===G}function X(K){let H=K.target;H.removeEventListener("dispose",X);let G=$.get(H);if(G!==void 0)$.delete(H),G.dispose()}function Y(){if($=new WeakMap,Z!==null)Z.dispose(),Z=null}return{get:Q,dispose:Y}}function pU(J){let $={};function Z(Q){if($[Q]!==void 0)return $[Q];let W;switch(Q){case"WEBGL_depth_texture":W=J.getExtension("WEBGL_depth_texture")||J.getExtension("MOZ_WEBGL_depth_texture")||J.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":W=J.getExtension("EXT_texture_filter_anisotropic")||J.getExtension("MOZ_EXT_texture_filter_anisotropic")||J.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":W=J.getExtension("WEBGL_compressed_texture_s3tc")||J.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":W=J.getExtension("WEBGL_compressed_texture_pvrtc")||J.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:W=J.getExtension(Q)}return $[Q]=W,W}return{has:function(Q){return Z(Q)!==null},init:function(Q){if(Q.isWebGL2)Z("EXT_color_buffer_float"),Z("WEBGL_clip_cull_distance");else Z("WEBGL_depth_texture"),Z("OES_texture_float"),Z("OES_texture_half_float"),Z("OES_texture_half_float_linear"),Z("OES_standard_derivatives"),Z("OES_element_index_uint"),Z("OES_vertex_array_object"),Z("ANGLE_instanced_arrays");Z("OES_texture_float_linear"),Z("EXT_color_buffer_half_float"),Z("WEBGL_multisampled_render_to_texture")},get:function(Q){let W=Z(Q);if(W===null)console.warn("THREE.WebGLRenderer: "+Q+" extension not supported.");return W}}}function mU(J,$,Z,Q){let W={},X=new WeakMap;function Y(U){let V=U.target;if(V.index!==null)$.remove(V.index);for(let _ in V.attributes)$.remove(V.attributes[_]);for(let _ in V.morphAttributes){let D=V.morphAttributes[_];for(let E=0,N=D.length;E<N;E++)$.remove(D[E])}V.removeEventListener("dispose",Y),delete W[V.id];let F=X.get(V);if(F)$.remove(F),X.delete(V);if(Q.releaseStatesOfGeometry(V),V.isInstancedBufferGeometry===!0)delete V._maxInstanceCount;Z.memory.geometries--}function K(U,V){if(W[V.id]===!0)return V;return V.addEventListener("dispose",Y),W[V.id]=!0,Z.memory.geometries++,V}function H(U){let V=U.attributes;for(let _ in V)$.update(V[_],J.ARRAY_BUFFER);let F=U.morphAttributes;for(let _ in F){let D=F[_];for(let E=0,N=D.length;E<N;E++)$.update(D[E],J.ARRAY_BUFFER)}}function G(U){let V=[],F=U.index,_=U.attributes.position,D=0;if(F!==null){let R=F.array;D=F.version;for(let O=0,I=R.length;O<I;O+=3){let A=R[O+0],B=R[O+1],P=R[O+2];V.push(A,B,B,P,P,A)}}else if(_!==void 0){let R=_.array;D=_.version;for(let O=0,I=R.length/3-1;O<I;O+=3){let A=O+0,B=O+1,P=O+2;V.push(A,B,B,P,P,A)}}else return;let E=new((aQ(V))?A9:C9)(V,1);E.version=D;let N=X.get(U);if(N)$.remove(N);X.set(U,E)}function q(U){let V=X.get(U);if(V){let F=U.index;if(F!==null){if(V.version<F.version)G(U)}}else G(U);return X.get(U)}return{get:K,update:H,getWireframeAttribute:q}}function uU(J,$,Z,Q){let W=Q.isWebGL2,X;function Y(F){X=F}let K,H;function G(F){K=F.type,H=F.bytesPerElement}function q(F,_){J.drawElements(X,_,K,F*H),Z.update(_,X,1)}function U(F,_,D){if(D===0)return;let E,N;if(W)E=J,N="drawElementsInstanced";else if(E=$.get("ANGLE_instanced_arrays"),N="drawElementsInstancedANGLE",E===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}E[N](X,_,K,F*H,D),Z.update(_,X,D)}function V(F,_,D){if(D===0)return;let E=$.get("WEBGL_multi_draw");if(E===null)for(let N=0;N<D;N++)this.render(F[N]/H,_[N]);else{E.multiDrawElementsWEBGL(X,_,0,K,F,0,D);let N=0;for(let R=0;R<D;R++)N+=_[R];Z.update(N,X,1)}}this.setMode=Y,this.setIndex=G,this.render=q,this.renderInstances=U,this.renderMultiDraw=V}function lU(J){let $={geometries:0,textures:0},Z={frame:0,calls:0,triangles:0,points:0,lines:0};function Q(X,Y,K){switch(Z.calls++,Y){case J.TRIANGLES:Z.triangles+=K*(X/3);break;case J.LINES:Z.lines+=K*(X/2);break;case J.LINE_STRIP:Z.lines+=K*(X-1);break;case J.LINE_LOOP:Z.lines+=K*X;break;case J.POINTS:Z.points+=K*X;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",Y);break}}function W(){Z.calls=0,Z.triangles=0,Z.points=0,Z.lines=0}return{memory:$,render:Z,programs:null,autoReset:!0,reset:W,update:Q}}function dU(J,$){return J[0]-$[0]}function cU(J,$){return Math.abs($[1])-Math.abs(J[1])}function nU(J,$,Z){let Q={},W=new Float32Array(8),X=new WeakMap,Y=new Q$,K=[];for(let G=0;G<8;G++)K[G]=[G,0];function H(G,q,U){let V=G.morphTargetInfluences;if($.isWebGL2===!0){let F=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,_=F!==void 0?F.length:0,D=X.get(q);if(D===void 0||D.count!==_){let f=function(){a.dispose(),X.delete(q),q.removeEventListener("dispose",f)};if(D!==void 0)D.texture.dispose();let R=q.morphAttributes.position!==void 0,O=q.morphAttributes.normal!==void 0,I=q.morphAttributes.color!==void 0,A=q.morphAttributes.position||[],B=q.morphAttributes.normal||[],P=q.morphAttributes.color||[],j=0;if(R===!0)j=1;if(O===!0)j=2;if(I===!0)j=3;let z=q.attributes.position.count*j,C=1;if(z>$.maxTextureSize)C=Math.ceil(z/$.maxTextureSize),z=$.maxTextureSize;let b=new Float32Array(z*C*4*_),a=new V7(b,z,C,_);a.type=1015,a.needsUpdate=!0;let XJ=j*4;for(let g=0;g<_;g++){let c=A[g],$J=B[g],d=P[g],n=z*C*4*g;for(let e=0;e<c.count;e++){let YJ=e*XJ;if(R===!0)Y.fromBufferAttribute(c,e),b[n+YJ+0]=Y.x,b[n+YJ+1]=Y.y,b[n+YJ+2]=Y.z,b[n+YJ+3]=0;if(O===!0)Y.fromBufferAttribute($J,e),b[n+YJ+4]=Y.x,b[n+YJ+5]=Y.y,b[n+YJ+6]=Y.z,b[n+YJ+7]=0;if(I===!0)Y.fromBufferAttribute(d,e),b[n+YJ+8]=Y.x,b[n+YJ+9]=Y.y,b[n+YJ+10]=Y.z,b[n+YJ+11]=d.itemSize===4?Y.w:1}}D={count:_,texture:a,size:new l(z,C)},X.set(q,D),q.addEventListener("dispose",f)}let E=0;for(let R=0;R<V.length;R++)E+=V[R];let N=q.morphTargetsRelative?1:1-E;U.getUniforms().setValue(J,"morphTargetBaseInfluence",N),U.getUniforms().setValue(J,"morphTargetInfluences",V),U.getUniforms().setValue(J,"morphTargetsTexture",D.texture,Z),U.getUniforms().setValue(J,"morphTargetsTextureSize",D.size)}else{let F=V===void 0?0:V.length,_=Q[q.id];if(_===void 0||_.length!==F){_=[];for(let O=0;O<F;O++)_[O]=[O,0];Q[q.id]=_}for(let O=0;O<F;O++){let I=_[O];I[0]=O,I[1]=V[O]}_.sort(cU);for(let O=0;O<8;O++)if(O<F&&_[O][1])K[O][0]=_[O][0],K[O][1]=_[O][1];else K[O][0]=Number.MAX_SAFE_INTEGER,K[O][1]=0;K.sort(dU);let D=q.morphAttributes.position,E=q.morphAttributes.normal,N=0;for(let O=0;O<8;O++){let I=K[O],A=I[0],B=I[1];if(A!==Number.MAX_SAFE_INTEGER&&B){if(D&&q.getAttribute("morphTarget"+O)!==D[A])q.setAttribute("morphTarget"+O,D[A]);if(E&&q.getAttribute("morphNormal"+O)!==E[A])q.setAttribute("morphNormal"+O,E[A]);W[O]=B,N+=B}else{if(D&&q.hasAttribute("morphTarget"+O)===!0)q.deleteAttribute("morphTarget"+O);if(E&&q.hasAttribute("morphNormal"+O)===!0)q.deleteAttribute("morphNormal"+O);W[O]=0}}let R=q.morphTargetsRelative?1:1-N;U.getUniforms().setValue(J,"morphTargetBaseInfluence",R),U.getUniforms().setValue(J,"morphTargetInfluences",W)}}return{update:H}}function sU(J,$,Z,Q){let W=new WeakMap;function X(H){let G=Q.render.frame,q=H.geometry,U=$.get(H,q);if(W.get(U)!==G)$.update(U),W.set(U,G);if(H.isInstancedMesh){if(H.hasEventListener("dispose",K)===!1)H.addEventListener("dispose",K);if(W.get(H)!==G){if(Z.update(H.instanceMatrix,J.ARRAY_BUFFER),H.instanceColor!==null)Z.update(H.instanceColor,J.ARRAY_BUFFER);W.set(H,G)}}if(H.isSkinnedMesh){let V=H.skeleton;if(W.get(V)!==G)V.update(),W.set(V,G)}return U}function Y(){W=new WeakMap}function K(H){let G=H.target;if(G.removeEventListener("dispose",K),Z.remove(G.instanceMatrix),G.instanceColor!==null)Z.remove(G.instanceColor)}return{update:X,dispose:Y}}class P9 extends F${constructor(J,$,Z,Q,W,X,Y,K,H,G){if(G=G!==void 0?G:1026,G!==1026&&G!==1027)throw Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");if(Z===void 0&&G===1026)Z=1014;if(Z===void 0&&G===1027)Z=1020;super(null,Q,W,X,Y,K,G,Z,H);this.isDepthTexture=!0,this.image={width:J,height:$},this.magFilter=Y!==void 0?Y:1003,this.minFilter=K!==void 0?K:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(J){return super.copy(J),this.compareFunction=J.compareFunction,this}toJSON(J){let $=super.toJSON(J);if(this.compareFunction!==null)$.compareFunction=this.compareFunction;return $}}var UW=new F$,VW=new P9(1,1);VW.compareFunction=515;var FW=new V7,NW=new L9,EW=new h0,dZ=[],cZ=[],nZ=new Float32Array(16),sZ=new Float32Array(9),iZ=new Float32Array(4);function p0(J,$,Z){let Q=J[0];if(Q<=0||Q>0)return J;let W=$*Z,X=dZ[W];if(X===void 0)X=new Float32Array(W),dZ[W]=X;if($!==0){Q.toArray(X,0);for(let Y=1,K=0;Y!==$;++Y)K+=Z,J[Y].toArray(X,K)}return X}function D$(J,$){if(J.length!==$.length)return!1;for(let Z=0,Q=J.length;Z<Q;Z++)if(J[Z]!==$[Z])return!1;return!0}function R$(J,$){for(let Z=0,Q=$.length;Z<Q;Z++)J[Z]=$[Z]}function T9(J,$){let Z=cZ[$];if(Z===void 0)Z=new Int32Array($),cZ[$]=Z;for(let Q=0;Q!==$;++Q)Z[Q]=J.allocateTextureUnit();return Z}function iU(J,$){let Z=this.cache;if(Z[0]===$)return;J.uniform1f(this.addr,$),Z[0]=$}function oU(J,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y)J.uniform2f(this.addr,$.x,$.y),Z[0]=$.x,Z[1]=$.y}else{if(D$(Z,$))return;J.uniform2fv(this.addr,$),R$(Z,$)}}function aU(J,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y||Z[2]!==$.z)J.uniform3f(this.addr,$.x,$.y,$.z),Z[0]=$.x,Z[1]=$.y,Z[2]=$.z}else if($.r!==void 0){if(Z[0]!==$.r||Z[1]!==$.g||Z[2]!==$.b)J.uniform3f(this.addr,$.r,$.g,$.b),Z[0]=$.r,Z[1]=$.g,Z[2]=$.b}else{if(D$(Z,$))return;J.uniform3fv(this.addr,$),R$(Z,$)}}function rU(J,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y||Z[2]!==$.z||Z[3]!==$.w)J.uniform4f(this.addr,$.x,$.y,$.z,$.w),Z[0]=$.x,Z[1]=$.y,Z[2]=$.z,Z[3]=$.w}else{if(D$(Z,$))return;J.uniform4fv(this.addr,$),R$(Z,$)}}function tU(J,$){let Z=this.cache,Q=$.elements;if(Q===void 0){if(D$(Z,$))return;J.uniformMatrix2fv(this.addr,!1,$),R$(Z,$)}else{if(D$(Z,Q))return;iZ.set(Q),J.uniformMatrix2fv(this.addr,!1,iZ),R$(Z,Q)}}function eU(J,$){let Z=this.cache,Q=$.elements;if(Q===void 0){if(D$(Z,$))return;J.uniformMatrix3fv(this.addr,!1,$),R$(Z,$)}else{if(D$(Z,Q))return;sZ.set(Q),J.uniformMatrix3fv(this.addr,!1,sZ),R$(Z,Q)}}function J1(J,$){let Z=this.cache,Q=$.elements;if(Q===void 0){if(D$(Z,$))return;J.uniformMatrix4fv(this.addr,!1,$),R$(Z,$)}else{if(D$(Z,Q))return;nZ.set(Q),J.uniformMatrix4fv(this.addr,!1,nZ),R$(Z,Q)}}function $1(J,$){let Z=this.cache;if(Z[0]===$)return;J.uniform1i(this.addr,$),Z[0]=$}function Z1(J,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y)J.uniform2i(this.addr,$.x,$.y),Z[0]=$.x,Z[1]=$.y}else{if(D$(Z,$))return;J.uniform2iv(this.addr,$),R$(Z,$)}}function Q1(J,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y||Z[2]!==$.z)J.uniform3i(this.addr,$.x,$.y,$.z),Z[0]=$.x,Z[1]=$.y,Z[2]=$.z}else{if(D$(Z,$))return;J.uniform3iv(this.addr,$),R$(Z,$)}}function W1(J,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y||Z[2]!==$.z||Z[3]!==$.w)J.uniform4i(this.addr,$.x,$.y,$.z,$.w),Z[0]=$.x,Z[1]=$.y,Z[2]=$.z,Z[3]=$.w}else{if(D$(Z,$))return;J.uniform4iv(this.addr,$),R$(Z,$)}}function X1(J,$){let Z=this.cache;if(Z[0]===$)return;J.uniform1ui(this.addr,$),Z[0]=$}function Y1(J,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y)J.uniform2ui(this.addr,$.x,$.y),Z[0]=$.x,Z[1]=$.y}else{if(D$(Z,$))return;J.uniform2uiv(this.addr,$),R$(Z,$)}}function K1(J,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y||Z[2]!==$.z)J.uniform3ui(this.addr,$.x,$.y,$.z),Z[0]=$.x,Z[1]=$.y,Z[2]=$.z}else{if(D$(Z,$))return;J.uniform3uiv(this.addr,$),R$(Z,$)}}function H1(J,$){let Z=this.cache;if($.x!==void 0){if(Z[0]!==$.x||Z[1]!==$.y||Z[2]!==$.z||Z[3]!==$.w)J.uniform4ui(this.addr,$.x,$.y,$.z,$.w),Z[0]=$.x,Z[1]=$.y,Z[2]=$.z,Z[3]=$.w}else{if(D$(Z,$))return;J.uniform4uiv(this.addr,$),R$(Z,$)}}function G1(J,$,Z){let Q=this.cache,W=Z.allocateTextureUnit();if(Q[0]!==W)J.uniform1i(this.addr,W),Q[0]=W;let X=this.type===J.SAMPLER_2D_SHADOW?VW:UW;Z.setTexture2D($||X,W)}function q1(J,$,Z){let Q=this.cache,W=Z.allocateTextureUnit();if(Q[0]!==W)J.uniform1i(this.addr,W),Q[0]=W;Z.setTexture3D($||NW,W)}function U1(J,$,Z){let Q=this.cache,W=Z.allocateTextureUnit();if(Q[0]!==W)J.uniform1i(this.addr,W),Q[0]=W;Z.setTextureCube($||EW,W)}function V1(J,$,Z){let Q=this.cache,W=Z.allocateTextureUnit();if(Q[0]!==W)J.uniform1i(this.addr,W),Q[0]=W;Z.setTexture2DArray($||FW,W)}function F1(J){switch(J){case 5126:return iU;case 35664:return oU;case 35665:return aU;case 35666:return rU;case 35674:return tU;case 35675:return eU;case 35676:return J1;case 5124:case 35670:return $1;case 35667:case 35671:return Z1;case 35668:case 35672:return Q1;case 35669:case 35673:return W1;case 5125:return X1;case 36294:return Y1;case 36295:return K1;case 36296:return H1;case 35678:case 36198:case 36298:case 36306:case 35682:return G1;case 35679:case 36299:case 36307:return q1;case 35680:case 36300:case 36308:case 36293:return U1;case 36289:case 36303:case 36311:case 36292:return V1}}function N1(J,$){J.uniform1fv(this.addr,$)}function E1(J,$){let Z=p0($,this.size,2);J.uniform2fv(this.addr,Z)}function _1(J,$){let Z=p0($,this.size,3);J.uniform3fv(this.addr,Z)}function D1(J,$){let Z=p0($,this.size,4);J.uniform4fv(this.addr,Z)}function R1(J,$){let Z=p0($,this.size,4);J.uniformMatrix2fv(this.addr,!1,Z)}function O1(J,$){let Z=p0($,this.size,9);J.uniformMatrix3fv(this.addr,!1,Z)}function M1(J,$){let Z=p0($,this.size,16);J.uniformMatrix4fv(this.addr,!1,Z)}function z1(J,$){J.uniform1iv(this.addr,$)}function B1(J,$){J.uniform2iv(this.addr,$)}function I1(J,$){J.uniform3iv(this.addr,$)}function w1(J,$){J.uniform4iv(this.addr,$)}function k1(J,$){J.uniform1uiv(this.addr,$)}function L1(J,$){J.uniform2uiv(this.addr,$)}function C1(J,$){J.uniform3uiv(this.addr,$)}function A1(J,$){J.uniform4uiv(this.addr,$)}function P1(J,$,Z){let Q=this.cache,W=$.length,X=T9(Z,W);if(!D$(Q,X))J.uniform1iv(this.addr,X),R$(Q,X);for(let Y=0;Y!==W;++Y)Z.setTexture2D($[Y]||UW,X[Y])}function T1(J,$,Z){let Q=this.cache,W=$.length,X=T9(Z,W);if(!D$(Q,X))J.uniform1iv(this.addr,X),R$(Q,X);for(let Y=0;Y!==W;++Y)Z.setTexture3D($[Y]||NW,X[Y])}function S1(J,$,Z){let Q=this.cache,W=$.length,X=T9(Z,W);if(!D$(Q,X))J.uniform1iv(this.addr,X),R$(Q,X);for(let Y=0;Y!==W;++Y)Z.setTextureCube($[Y]||EW,X[Y])}function f1(J,$,Z){let Q=this.cache,W=$.length,X=T9(Z,W);if(!D$(Q,X))J.uniform1iv(this.addr,X),R$(Q,X);for(let Y=0;Y!==W;++Y)Z.setTexture2DArray($[Y]||FW,X[Y])}function y1(J){switch(J){case 5126:return N1;case 35664:return E1;case 35665:return _1;case 35666:return D1;case 35674:return R1;case 35675:return O1;case 35676:return M1;case 5124:case 35670:return z1;case 35667:case 35671:return B1;case 35668:case 35672:return I1;case 35669:case 35673:return w1;case 5125:return k1;case 36294:return L1;case 36295:return C1;case 36296:return A1;case 35678:case 36198:case 36298:case 36306:case 35682:return P1;case 35679:case 36299:case 36307:return T1;case 35680:case 36300:case 36308:case 36293:return S1;case 36289:case 36303:case 36311:case 36292:return f1}}class _W{constructor(J,$,Z){this.id=J,this.addr=Z,this.cache=[],this.type=$.type,this.setValue=F1($.type)}}class DW{constructor(J,$,Z){this.id=J,this.addr=Z,this.cache=[],this.type=$.type,this.size=$.size,this.setValue=y1($.type)}}class RW{constructor(J){this.id=J,this.seq=[],this.map={}}setValue(J,$,Z){let Q=this.seq;for(let W=0,X=Q.length;W!==X;++W){let Y=Q[W];Y.setValue(J,$[Y.id],Z)}}}var h6=/(\w+)(\])?(\[|\.)?/g;function oZ(J,$){J.seq.push($),J.map[$.id]=$}function j1(J,$,Z){let Q=J.name,W=Q.length;h6.lastIndex=0;while(!0){let X=h6.exec(Q),Y=h6.lastIndex,K=X[1],H=X[2]==="]",G=X[3];if(H)K=K|0;if(G===void 0||G==="["&&Y+2===W){oZ(Z,G===void 0?new _W(K,J,$):new DW(K,J,$));break}else{let U=Z.map[K];if(U===void 0)U=new RW(K),oZ(Z,U);Z=U}}}class X7{constructor(J,$){this.seq=[],this.map={};let Z=J.getProgramParameter($,J.ACTIVE_UNIFORMS);for(let Q=0;Q<Z;++Q){let W=J.getActiveUniform($,Q),X=J.getUniformLocation($,W.name);j1(W,X,this)}}setValue(J,$,Z,Q){let W=this.map[$];if(W!==void 0)W.setValue(J,Z,Q)}setOptional(J,$,Z){let Q=$[Z];if(Q!==void 0)this.setValue(J,Z,Q)}static upload(J,$,Z,Q){for(let W=0,X=$.length;W!==X;++W){let Y=$[W],K=Z[Y.id];if(K.needsUpdate!==!1)Y.setValue(J,K.value,Q)}}static seqWithValue(J,$){let Z=[];for(let Q=0,W=J.length;Q!==W;++Q){let X=J[Q];if(X.id in $)Z.push(X)}return Z}}function aZ(J,$,Z){let Q=J.createShader($);return J.shaderSource(Q,Z),J.compileShader(Q),Q}var b1=37297,x1=0;function v1(J,$){let Z=J.split(`
`),Q=[],W=Math.max($-6,0),X=Math.min($+6,Z.length);for(let Y=W;Y<X;Y++){let K=Y+1;Q.push(`${K===$?">":" "} ${K}: ${Z[Y]}`)}return Q.join(`
`)}function h1(J){let $=J$.getPrimaries(J$.workingColorSpace),Z=J$.getPrimaries(J),Q;if($===Z)Q="";else if($==="p3"&&Z==="rec709")Q="LinearDisplayP3ToLinearSRGB";else if($==="rec709"&&Z==="p3")Q="LinearSRGBToLinearDisplayP3";switch(J){case"srgb-linear":case"display-p3-linear":return[Q,"LinearTransferOETF"];case"srgb":case"display-p3":return[Q,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",J),[Q,"LinearTransferOETF"]}}function rZ(J,$,Z){let Q=J.getShaderParameter($,J.COMPILE_STATUS),W=J.getShaderInfoLog($).trim();if(Q&&W==="")return"";let X=/ERROR: 0:(\d+)/.exec(W);if(X){let Y=parseInt(X[1]);return Z.toUpperCase()+`

`+W+`

`+v1(J.getShaderSource($),Y)}else return W}function g1(J,$){let Z=h1($);return`vec4 ${J}( vec4 value ) { return ${Z[0]}( ${Z[1]}( value ) ); }`}function p1(J,$){let Z;switch($){case 1:Z="Linear";break;case 2:Z="Reinhard";break;case 3:Z="OptimizedCineon";break;case 4:Z="ACESFilmic";break;case 6:Z="AgX";break;case 5:Z="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",$),Z="Linear"}return"vec3 "+J+"( vec3 color ) { return "+Z+"ToneMapping( color ); }"}function m1(J){return[J.extensionDerivatives||!!J.envMapCubeUVHeight||J.bumpMap||J.normalMapTangentSpace||J.clearcoatNormalMap||J.flatShading||J.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(J.extensionFragDepth||J.logarithmicDepthBuffer)&&J.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",J.extensionDrawBuffers&&J.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(J.extensionShaderTextureLOD||J.envMap||J.transmission)&&J.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(A0).join(`
`)}function u1(J){return[J.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(A0).join(`
`)}function l1(J){let $=[];for(let Z in J){let Q=J[Z];if(Q===!1)continue;$.push("#define "+Z+" "+Q)}return $.join(`
`)}function d1(J,$){let Z={},Q=J.getProgramParameter($,J.ACTIVE_ATTRIBUTES);for(let W=0;W<Q;W++){let X=J.getActiveAttrib($,W),Y=X.name,K=1;if(X.type===J.FLOAT_MAT2)K=2;if(X.type===J.FLOAT_MAT3)K=3;if(X.type===J.FLOAT_MAT4)K=4;Z[Y]={type:X.type,location:J.getAttribLocation($,Y),locationSize:K}}return Z}function A0(J){return J!==""}function tZ(J,$){let Z=$.numSpotLightShadows+$.numSpotLightMaps-$.numSpotLightShadowsWithMaps;return J.replace(/NUM_DIR_LIGHTS/g,$.numDirLights).replace(/NUM_SPOT_LIGHTS/g,$.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,$.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,Z).replace(/NUM_RECT_AREA_LIGHTS/g,$.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,$.numPointLights).replace(/NUM_HEMI_LIGHTS/g,$.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,$.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,$.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,$.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,$.numPointLightShadows)}function eZ(J,$){return J.replace(/NUM_CLIPPING_PLANES/g,$.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,$.numClippingPlanes-$.numClipIntersection)}var c1=/^[ \t]*#include +<([\w\d./]+)>/gm;function J5(J){return J.replace(c1,s1)}var n1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function s1(J,$){let Z=lJ[$];if(Z===void 0){let Q=n1.get($);if(Q!==void 0)Z=lJ[Q],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',$,Q);else throw Error("Can not resolve #include <"+$+">")}return J5(Z)}var i1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function JQ(J){return J.replace(i1,o1)}function o1(J,$,Z,Q){let W="";for(let X=parseInt($);X<parseInt(Z);X++)W+=Q.replace(/\[\s*i\s*\]/g,"[ "+X+" ]").replace(/UNROLLED_LOOP_INDEX/g,X);return W}function $Q(J){let $="precision "+J.precision+` float;
precision `+J.precision+" int;";if(J.precision==="highp")$+=`
#define HIGH_PRECISION`;else if(J.precision==="mediump")$+=`
#define MEDIUM_PRECISION`;else if(J.precision==="lowp")$+=`
#define LOW_PRECISION`;return $}function a1(J){let $="SHADOWMAP_TYPE_BASIC";if(J.shadowMapType===1)$="SHADOWMAP_TYPE_PCF";else if(J.shadowMapType===2)$="SHADOWMAP_TYPE_PCF_SOFT";else if(J.shadowMapType===3)$="SHADOWMAP_TYPE_VSM";return $}function r1(J){let $="ENVMAP_TYPE_CUBE";if(J.envMap)switch(J.envMapMode){case 301:case 302:$="ENVMAP_TYPE_CUBE";break;case 306:$="ENVMAP_TYPE_CUBE_UV";break}return $}function t1(J){let $="ENVMAP_MODE_REFLECTION";if(J.envMap)switch(J.envMapMode){case 302:$="ENVMAP_MODE_REFRACTION";break}return $}function e1(J){let $="ENVMAP_BLENDING_NONE";if(J.envMap)switch(J.combine){case 0:$="ENVMAP_BLENDING_MULTIPLY";break;case 1:$="ENVMAP_BLENDING_MIX";break;case 2:$="ENVMAP_BLENDING_ADD";break}return $}function JV(J){let $=J.envMapCubeUVHeight;if($===null)return null;let Z=Math.log2($)-2,Q=1/$;return{texelWidth:1/(3*Math.max(Math.pow(2,Z),112)),texelHeight:Q,maxMip:Z}}function $V(J,$,Z,Q){let W=J.getContext(),X=Z.defines,Y=Z.vertexShader,K=Z.fragmentShader,H=a1(Z),G=r1(Z),q=t1(Z),U=e1(Z),V=JV(Z),F=Z.isWebGL2?"":m1(Z),_=u1(Z),D=l1(X),E=W.createProgram(),N,R,O=Z.glslVersion?"#version "+Z.glslVersion+`
`:"";if(Z.isRawShaderMaterial){if(N=["#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,D].filter(A0).join(`
`),N.length>0)N+=`
`;if(R=[F,"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,D].filter(A0).join(`
`),R.length>0)R+=`
`}else N=[$Q(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,D,Z.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",Z.batching?"#define USE_BATCHING":"",Z.instancing?"#define USE_INSTANCING":"",Z.instancingColor?"#define USE_INSTANCING_COLOR":"",Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.map?"#define USE_MAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+q:"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.displacementMap?"#define USE_DISPLACEMENTMAP":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.mapUv?"#define MAP_UV "+Z.mapUv:"",Z.alphaMapUv?"#define ALPHAMAP_UV "+Z.alphaMapUv:"",Z.lightMapUv?"#define LIGHTMAP_UV "+Z.lightMapUv:"",Z.aoMapUv?"#define AOMAP_UV "+Z.aoMapUv:"",Z.emissiveMapUv?"#define EMISSIVEMAP_UV "+Z.emissiveMapUv:"",Z.bumpMapUv?"#define BUMPMAP_UV "+Z.bumpMapUv:"",Z.normalMapUv?"#define NORMALMAP_UV "+Z.normalMapUv:"",Z.displacementMapUv?"#define DISPLACEMENTMAP_UV "+Z.displacementMapUv:"",Z.metalnessMapUv?"#define METALNESSMAP_UV "+Z.metalnessMapUv:"",Z.roughnessMapUv?"#define ROUGHNESSMAP_UV "+Z.roughnessMapUv:"",Z.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+Z.anisotropyMapUv:"",Z.clearcoatMapUv?"#define CLEARCOATMAP_UV "+Z.clearcoatMapUv:"",Z.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+Z.clearcoatNormalMapUv:"",Z.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+Z.clearcoatRoughnessMapUv:"",Z.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+Z.iridescenceMapUv:"",Z.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+Z.iridescenceThicknessMapUv:"",Z.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+Z.sheenColorMapUv:"",Z.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+Z.sheenRoughnessMapUv:"",Z.specularMapUv?"#define SPECULARMAP_UV "+Z.specularMapUv:"",Z.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+Z.specularColorMapUv:"",Z.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+Z.specularIntensityMapUv:"",Z.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+Z.transmissionMapUv:"",Z.thicknessMapUv?"#define THICKNESSMAP_UV "+Z.thicknessMapUv:"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexColors?"#define USE_COLOR":"",Z.vertexAlphas?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.flatShading?"#define FLAT_SHADED":"",Z.skinning?"#define USE_SKINNING":"",Z.morphTargets?"#define USE_MORPHTARGETS":"",Z.morphNormals&&Z.flatShading===!1?"#define USE_MORPHNORMALS":"",Z.morphColors&&Z.isWebGL2?"#define USE_MORPHCOLORS":"",Z.morphTargetsCount>0&&Z.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",Z.morphTargetsCount>0&&Z.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+Z.morphTextureStride:"",Z.morphTargetsCount>0&&Z.isWebGL2?"#define MORPHTARGETS_COUNT "+Z.morphTargetsCount:"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+H:"",Z.sizeAttenuation?"#define USE_SIZEATTENUATION":"",Z.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Z.useLegacyLights?"#define LEGACY_LIGHTS":"",Z.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Z.logarithmicDepthBuffer&&Z.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","\tattribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","\tattribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","\tattribute vec2 uv1;","#endif","#ifdef USE_UV2","\tattribute vec2 uv2;","#endif","#ifdef USE_UV3","\tattribute vec2 uv3;","#endif","#ifdef USE_TANGENT","\tattribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","\tattribute vec4 color;","#elif defined( USE_COLOR )","\tattribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","\tattribute vec3 morphTarget0;","\tattribute vec3 morphTarget1;","\tattribute vec3 morphTarget2;","\tattribute vec3 morphTarget3;","\t#ifdef USE_MORPHNORMALS","\t\tattribute vec3 morphNormal0;","\t\tattribute vec3 morphNormal1;","\t\tattribute vec3 morphNormal2;","\t\tattribute vec3 morphNormal3;","\t#else","\t\tattribute vec3 morphTarget4;","\t\tattribute vec3 morphTarget5;","\t\tattribute vec3 morphTarget6;","\t\tattribute vec3 morphTarget7;","\t#endif","#endif","#ifdef USE_SKINNING","\tattribute vec4 skinIndex;","\tattribute vec4 skinWeight;","#endif",`
`].filter(A0).join(`
`),R=[F,$Q(Z),"#define SHADER_TYPE "+Z.shaderType,"#define SHADER_NAME "+Z.shaderName,D,Z.useFog&&Z.fog?"#define USE_FOG":"",Z.useFog&&Z.fogExp2?"#define FOG_EXP2":"",Z.map?"#define USE_MAP":"",Z.matcap?"#define USE_MATCAP":"",Z.envMap?"#define USE_ENVMAP":"",Z.envMap?"#define "+G:"",Z.envMap?"#define "+q:"",Z.envMap?"#define "+U:"",V?"#define CUBEUV_TEXEL_WIDTH "+V.texelWidth:"",V?"#define CUBEUV_TEXEL_HEIGHT "+V.texelHeight:"",V?"#define CUBEUV_MAX_MIP "+V.maxMip+".0":"",Z.lightMap?"#define USE_LIGHTMAP":"",Z.aoMap?"#define USE_AOMAP":"",Z.bumpMap?"#define USE_BUMPMAP":"",Z.normalMap?"#define USE_NORMALMAP":"",Z.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",Z.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",Z.emissiveMap?"#define USE_EMISSIVEMAP":"",Z.anisotropy?"#define USE_ANISOTROPY":"",Z.anisotropyMap?"#define USE_ANISOTROPYMAP":"",Z.clearcoat?"#define USE_CLEARCOAT":"",Z.clearcoatMap?"#define USE_CLEARCOATMAP":"",Z.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",Z.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",Z.iridescence?"#define USE_IRIDESCENCE":"",Z.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",Z.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",Z.specularMap?"#define USE_SPECULARMAP":"",Z.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",Z.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",Z.roughnessMap?"#define USE_ROUGHNESSMAP":"",Z.metalnessMap?"#define USE_METALNESSMAP":"",Z.alphaMap?"#define USE_ALPHAMAP":"",Z.alphaTest?"#define USE_ALPHATEST":"",Z.alphaHash?"#define USE_ALPHAHASH":"",Z.sheen?"#define USE_SHEEN":"",Z.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",Z.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",Z.transmission?"#define USE_TRANSMISSION":"",Z.transmissionMap?"#define USE_TRANSMISSIONMAP":"",Z.thicknessMap?"#define USE_THICKNESSMAP":"",Z.vertexTangents&&Z.flatShading===!1?"#define USE_TANGENT":"",Z.vertexColors||Z.instancingColor?"#define USE_COLOR":"",Z.vertexAlphas?"#define USE_COLOR_ALPHA":"",Z.vertexUv1s?"#define USE_UV1":"",Z.vertexUv2s?"#define USE_UV2":"",Z.vertexUv3s?"#define USE_UV3":"",Z.pointsUvs?"#define USE_POINTS_UV":"",Z.gradientMap?"#define USE_GRADIENTMAP":"",Z.flatShading?"#define FLAT_SHADED":"",Z.doubleSided?"#define DOUBLE_SIDED":"",Z.flipSided?"#define FLIP_SIDED":"",Z.shadowMapEnabled?"#define USE_SHADOWMAP":"",Z.shadowMapEnabled?"#define "+H:"",Z.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",Z.numLightProbes>0?"#define USE_LIGHT_PROBES":"",Z.useLegacyLights?"#define LEGACY_LIGHTS":"",Z.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",Z.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",Z.logarithmicDepthBuffer&&Z.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",Z.toneMapping!==0?"#define TONE_MAPPING":"",Z.toneMapping!==0?lJ.tonemapping_pars_fragment:"",Z.toneMapping!==0?p1("toneMapping",Z.toneMapping):"",Z.dithering?"#define DITHERING":"",Z.opaque?"#define OPAQUE":"",lJ.colorspace_pars_fragment,g1("linearToOutputTexel",Z.outputColorSpace),Z.useDepthPacking?"#define DEPTH_PACKING "+Z.depthPacking:"",`
`].filter(A0).join(`
`);if(Y=J5(Y),Y=tZ(Y,Z),Y=eZ(Y,Z),K=J5(K),K=tZ(K,Z),K=eZ(K,Z),Y=JQ(Y),K=JQ(K),Z.isWebGL2&&Z.isRawShaderMaterial!==!0)O=`#version 300 es
`,N=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+N,R=["precision mediump sampler2DArray;","#define varying in",Z.glslVersion==="300 es"?"":"layout(location = 0) out highp vec4 pc_fragColor;",Z.glslVersion==="300 es"?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+R;let I=O+N+Y,A=O+R+K,B=aZ(W,W.VERTEX_SHADER,I),P=aZ(W,W.FRAGMENT_SHADER,A);if(W.attachShader(E,B),W.attachShader(E,P),Z.index0AttributeName!==void 0)W.bindAttribLocation(E,0,Z.index0AttributeName);else if(Z.morphTargets===!0)W.bindAttribLocation(E,0,"position");W.linkProgram(E);function j(a){if(J.debug.checkShaderErrors){let XJ=W.getProgramInfoLog(E).trim(),f=W.getShaderInfoLog(B).trim(),g=W.getShaderInfoLog(P).trim(),c=!0,$J=!0;if(W.getProgramParameter(E,W.LINK_STATUS)===!1)if(c=!1,typeof J.debug.onShaderError==="function")J.debug.onShaderError(W,E,B,P);else{let d=rZ(W,B,"vertex"),n=rZ(W,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+W.getError()+" - VALIDATE_STATUS "+W.getProgramParameter(E,W.VALIDATE_STATUS)+`

Program Info Log: `+XJ+`
`+d+`
`+n)}else if(XJ!=="")console.warn("THREE.WebGLProgram: Program Info Log:",XJ);else if(f===""||g==="")$J=!1;if($J)a.diagnostics={runnable:c,programLog:XJ,vertexShader:{log:f,prefix:N},fragmentShader:{log:g,prefix:R}}}W.deleteShader(B),W.deleteShader(P),z=new X7(W,E),C=d1(W,E)}let z;this.getUniforms=function(){if(z===void 0)j(this);return z};let C;this.getAttributes=function(){if(C===void 0)j(this);return C};let b=Z.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){if(b===!1)b=W.getProgramParameter(E,b1);return b},this.destroy=function(){Q.releaseStatesOfProgram(this),W.deleteProgram(E),this.program=void 0},this.type=Z.shaderType,this.name=Z.shaderName,this.id=x1++,this.cacheKey=$,this.usedTimes=1,this.program=E,this.vertexShader=B,this.fragmentShader=P,this}var ZV=0;class OW{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(J){let{vertexShader:$,fragmentShader:Z}=J,Q=this._getShaderStage($),W=this._getShaderStage(Z),X=this._getShaderCacheForMaterial(J);if(X.has(Q)===!1)X.add(Q),Q.usedTimes++;if(X.has(W)===!1)X.add(W),W.usedTimes++;return this}remove(J){let $=this.materialCache.get(J);for(let Z of $)if(Z.usedTimes--,Z.usedTimes===0)this.shaderCache.delete(Z.code);return this.materialCache.delete(J),this}getVertexShaderID(J){return this._getShaderStage(J.vertexShader).id}getFragmentShaderID(J){return this._getShaderStage(J.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(J){let $=this.materialCache,Z=$.get(J);if(Z===void 0)Z=new Set,$.set(J,Z);return Z}_getShaderStage(J){let $=this.shaderCache,Z=$.get(J);if(Z===void 0)Z=new MW(J),$.set(J,Z);return Z}}class MW{constructor(J){this.id=ZV++,this.code=J,this.usedTimes=0}}function QV(J,$,Z,Q,W,X,Y){let K=new N7,H=new OW,G=[],q=W.isWebGL2,U=W.logarithmicDepthBuffer,V=W.vertexTextures,F=W.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function D(z){if(z===0)return"uv";return`uv${z}`}function E(z,C,b,a,XJ){let f=a.fog,g=XJ.geometry,c=z.isMeshStandardMaterial?a.environment:null,$J=(z.isMeshStandardMaterial?Z:$).get(z.envMap||c),d=!!$J&&$J.mapping===306?$J.image.height:null,n=_[z.type];if(z.precision!==null){if(F=W.getMaxPrecision(z.precision),F!==z.precision)console.warn("THREE.WebGLProgram.getParameters:",z.precision,"not supported, using",F,"instead.")}let e=g.morphAttributes.position||g.morphAttributes.normal||g.morphAttributes.color,YJ=e!==void 0?e.length:0,v=0;if(g.morphAttributes.position!==void 0)v=1;if(g.morphAttributes.normal!==void 0)v=2;if(g.morphAttributes.color!==void 0)v=3;let JJ,EJ,RJ,kJ;if(n){let f$=e$[n];JJ=f$.vertexShader,EJ=f$.fragmentShader}else JJ=z.vertexShader,EJ=z.fragmentShader,H.update(z),RJ=H.getVertexShaderID(z),kJ=H.getFragmentShaderID(z);let SJ=J.getRenderTarget(),hJ=XJ.isInstancedMesh===!0,LJ=XJ.isBatchedMesh===!0,gJ=!!z.map,T=!!z.matcap,HJ=!!$J,r=!!z.aoMap,t=!!z.lightMap,i=!!z.bumpMap,DJ=!!z.normalMap,MJ=!!z.displacementMap,BJ=!!z.emissiveMap,L=!!z.metalnessMap,M=!!z.roughnessMap,h=z.anisotropy>0,ZJ=z.clearcoat>0,s=z.iridescence>0,QJ=z.sheen>0,TJ=z.transmission>0,VJ=h&&!!z.anisotropyMap,IJ=ZJ&&!!z.clearcoatMap,CJ=ZJ&&!!z.clearcoatNormalMap,bJ=ZJ&&!!z.clearcoatRoughnessMap,o=s&&!!z.iridescenceMap,S=s&&!!z.iridescenceThicknessMap,WJ=QJ&&!!z.sheenColorMap,OJ=QJ&&!!z.sheenRoughnessMap,KJ=!!z.specularMap,_J=!!z.specularColorMap,xJ=!!z.specularIntensityMap,cJ=TJ&&!!z.transmissionMap,oJ=TJ&&!!z.thicknessMap,Z$=!!z.gradientMap,qJ=!!z.alphaMap,y=z.alphaTest>0,GJ=!!z.alphaHash,FJ=!!z.extensions,fJ=!!g.attributes.uv1,AJ=!!g.attributes.uv2,rJ=!!g.attributes.uv3,W$=0;if(z.toneMapped){if(SJ===null||SJ.isXRRenderTarget===!0)W$=J.toneMapping}return{isWebGL2:q,shaderID:n,shaderType:z.type,shaderName:z.name,vertexShader:JJ,fragmentShader:EJ,defines:z.defines,customVertexShaderID:RJ,customFragmentShaderID:kJ,isRawShaderMaterial:z.isRawShaderMaterial===!0,glslVersion:z.glslVersion,precision:F,batching:LJ,instancing:hJ,instancingColor:hJ&&XJ.instanceColor!==null,supportsVertexTextures:V,outputColorSpace:SJ===null?J.outputColorSpace:SJ.isXRRenderTarget===!0?SJ.texture.colorSpace:"srgb-linear",map:gJ,matcap:T,envMap:HJ,envMapMode:HJ&&$J.mapping,envMapCubeUVHeight:d,aoMap:r,lightMap:t,bumpMap:i,normalMap:DJ,displacementMap:V&&MJ,emissiveMap:BJ,normalMapObjectSpace:DJ&&z.normalMapType===1,normalMapTangentSpace:DJ&&z.normalMapType===0,metalnessMap:L,roughnessMap:M,anisotropy:h,anisotropyMap:VJ,clearcoat:ZJ,clearcoatMap:IJ,clearcoatNormalMap:CJ,clearcoatRoughnessMap:bJ,iridescence:s,iridescenceMap:o,iridescenceThicknessMap:S,sheen:QJ,sheenColorMap:WJ,sheenRoughnessMap:OJ,specularMap:KJ,specularColorMap:_J,specularIntensityMap:xJ,transmission:TJ,transmissionMap:cJ,thicknessMap:oJ,gradientMap:Z$,opaque:z.transparent===!1&&z.blending===1,alphaMap:qJ,alphaTest:y,alphaHash:GJ,combine:z.combine,mapUv:gJ&&D(z.map.channel),aoMapUv:r&&D(z.aoMap.channel),lightMapUv:t&&D(z.lightMap.channel),bumpMapUv:i&&D(z.bumpMap.channel),normalMapUv:DJ&&D(z.normalMap.channel),displacementMapUv:MJ&&D(z.displacementMap.channel),emissiveMapUv:BJ&&D(z.emissiveMap.channel),metalnessMapUv:L&&D(z.metalnessMap.channel),roughnessMapUv:M&&D(z.roughnessMap.channel),anisotropyMapUv:VJ&&D(z.anisotropyMap.channel),clearcoatMapUv:IJ&&D(z.clearcoatMap.channel),clearcoatNormalMapUv:CJ&&D(z.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:bJ&&D(z.clearcoatRoughnessMap.channel),iridescenceMapUv:o&&D(z.iridescenceMap.channel),iridescenceThicknessMapUv:S&&D(z.iridescenceThicknessMap.channel),sheenColorMapUv:WJ&&D(z.sheenColorMap.channel),sheenRoughnessMapUv:OJ&&D(z.sheenRoughnessMap.channel),specularMapUv:KJ&&D(z.specularMap.channel),specularColorMapUv:_J&&D(z.specularColorMap.channel),specularIntensityMapUv:xJ&&D(z.specularIntensityMap.channel),transmissionMapUv:cJ&&D(z.transmissionMap.channel),thicknessMapUv:oJ&&D(z.thicknessMap.channel),alphaMapUv:qJ&&D(z.alphaMap.channel),vertexTangents:!!g.attributes.tangent&&(DJ||h),vertexColors:z.vertexColors,vertexAlphas:z.vertexColors===!0&&!!g.attributes.color&&g.attributes.color.itemSize===4,vertexUv1s:fJ,vertexUv2s:AJ,vertexUv3s:rJ,pointsUvs:XJ.isPoints===!0&&!!g.attributes.uv&&(gJ||qJ),fog:!!f,useFog:z.fog===!0,fogExp2:f&&f.isFogExp2,flatShading:z.flatShading===!0,sizeAttenuation:z.sizeAttenuation===!0,logarithmicDepthBuffer:U,skinning:XJ.isSkinnedMesh===!0,morphTargets:g.morphAttributes.position!==void 0,morphNormals:g.morphAttributes.normal!==void 0,morphColors:g.morphAttributes.color!==void 0,morphTargetsCount:YJ,morphTextureStride:v,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:Y.numPlanes,numClipIntersection:Y.numIntersection,dithering:z.dithering,shadowMapEnabled:J.shadowMap.enabled&&b.length>0,shadowMapType:J.shadowMap.type,toneMapping:W$,useLegacyLights:J._useLegacyLights,decodeVideoTexture:gJ&&z.map.isVideoTexture===!0&&J$.getTransfer(z.map.colorSpace)==="srgb",premultipliedAlpha:z.premultipliedAlpha,doubleSided:z.side===2,flipSided:z.side===1,useDepthPacking:z.depthPacking>=0,depthPacking:z.depthPacking||0,index0AttributeName:z.index0AttributeName,extensionDerivatives:FJ&&z.extensions.derivatives===!0,extensionFragDepth:FJ&&z.extensions.fragDepth===!0,extensionDrawBuffers:FJ&&z.extensions.drawBuffers===!0,extensionShaderTextureLOD:FJ&&z.extensions.shaderTextureLOD===!0,extensionClipCullDistance:FJ&&z.extensions.clipCullDistance&&Q.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:q||Q.has("EXT_frag_depth"),rendererExtensionDrawBuffers:q||Q.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:q||Q.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:Q.has("KHR_parallel_shader_compile"),customProgramCacheKey:z.customProgramCacheKey()}}function N(z){let C=[];if(z.shaderID)C.push(z.shaderID);else C.push(z.customVertexShaderID),C.push(z.customFragmentShaderID);if(z.defines!==void 0)for(let b in z.defines)C.push(b),C.push(z.defines[b]);if(z.isRawShaderMaterial===!1)R(C,z),O(C,z),C.push(J.outputColorSpace);return C.push(z.customProgramCacheKey),C.join()}function R(z,C){z.push(C.precision),z.push(C.outputColorSpace),z.push(C.envMapMode),z.push(C.envMapCubeUVHeight),z.push(C.mapUv),z.push(C.alphaMapUv),z.push(C.lightMapUv),z.push(C.aoMapUv),z.push(C.bumpMapUv),z.push(C.normalMapUv),z.push(C.displacementMapUv),z.push(C.emissiveMapUv),z.push(C.metalnessMapUv),z.push(C.roughnessMapUv),z.push(C.anisotropyMapUv),z.push(C.clearcoatMapUv),z.push(C.clearcoatNormalMapUv),z.push(C.clearcoatRoughnessMapUv),z.push(C.iridescenceMapUv),z.push(C.iridescenceThicknessMapUv),z.push(C.sheenColorMapUv),z.push(C.sheenRoughnessMapUv),z.push(C.specularMapUv),z.push(C.specularColorMapUv),z.push(C.specularIntensityMapUv),z.push(C.transmissionMapUv),z.push(C.thicknessMapUv),z.push(C.combine),z.push(C.fogExp2),z.push(C.sizeAttenuation),z.push(C.morphTargetsCount),z.push(C.morphAttributeCount),z.push(C.numDirLights),z.push(C.numPointLights),z.push(C.numSpotLights),z.push(C.numSpotLightMaps),z.push(C.numHemiLights),z.push(C.numRectAreaLights),z.push(C.numDirLightShadows),z.push(C.numPointLightShadows),z.push(C.numSpotLightShadows),z.push(C.numSpotLightShadowsWithMaps),z.push(C.numLightProbes),z.push(C.shadowMapType),z.push(C.toneMapping),z.push(C.numClippingPlanes),z.push(C.numClipIntersection),z.push(C.depthPacking)}function O(z,C){if(K.disableAll(),C.isWebGL2)K.enable(0);if(C.supportsVertexTextures)K.enable(1);if(C.instancing)K.enable(2);if(C.instancingColor)K.enable(3);if(C.matcap)K.enable(4);if(C.envMap)K.enable(5);if(C.normalMapObjectSpace)K.enable(6);if(C.normalMapTangentSpace)K.enable(7);if(C.clearcoat)K.enable(8);if(C.iridescence)K.enable(9);if(C.alphaTest)K.enable(10);if(C.vertexColors)K.enable(11);if(C.vertexAlphas)K.enable(12);if(C.vertexUv1s)K.enable(13);if(C.vertexUv2s)K.enable(14);if(C.vertexUv3s)K.enable(15);if(C.vertexTangents)K.enable(16);if(C.anisotropy)K.enable(17);if(C.alphaHash)K.enable(18);if(C.batching)K.enable(19);if(z.push(K.mask),K.disableAll(),C.fog)K.enable(0);if(C.useFog)K.enable(1);if(C.flatShading)K.enable(2);if(C.logarithmicDepthBuffer)K.enable(3);if(C.skinning)K.enable(4);if(C.morphTargets)K.enable(5);if(C.morphNormals)K.enable(6);if(C.morphColors)K.enable(7);if(C.premultipliedAlpha)K.enable(8);if(C.shadowMapEnabled)K.enable(9);if(C.useLegacyLights)K.enable(10);if(C.doubleSided)K.enable(11);if(C.flipSided)K.enable(12);if(C.useDepthPacking)K.enable(13);if(C.dithering)K.enable(14);if(C.transmission)K.enable(15);if(C.sheen)K.enable(16);if(C.opaque)K.enable(17);if(C.pointsUvs)K.enable(18);if(C.decodeVideoTexture)K.enable(19);z.push(K.mask)}function I(z){let C=_[z.type],b;if(C){let a=e$[C];b=D8.clone(a.uniforms)}else b=z.uniforms;return b}function A(z,C){let b;for(let a=0,XJ=G.length;a<XJ;a++){let f=G[a];if(f.cacheKey===C){b=f,++b.usedTimes;break}}if(b===void 0)b=new $V(J,C,z,X),G.push(b);return b}function B(z){if(--z.usedTimes===0){let C=G.indexOf(z);G[C]=G[G.length-1],G.pop(),z.destroy()}}function P(z){H.remove(z)}function j(){H.dispose()}return{getParameters:E,getProgramCacheKey:N,getUniforms:I,acquireProgram:A,releaseProgram:B,releaseShaderCache:P,programs:G,dispose:j}}function WV(){let J=new WeakMap;function $(X){let Y=J.get(X);if(Y===void 0)Y={},J.set(X,Y);return Y}function Z(X){J.delete(X)}function Q(X,Y,K){J.get(X)[Y]=K}function W(){J=new WeakMap}return{get:$,remove:Z,update:Q,dispose:W}}function XV(J,$){if(J.groupOrder!==$.groupOrder)return J.groupOrder-$.groupOrder;else if(J.renderOrder!==$.renderOrder)return J.renderOrder-$.renderOrder;else if(J.material.id!==$.material.id)return J.material.id-$.material.id;else if(J.z!==$.z)return J.z-$.z;else return J.id-$.id}function ZQ(J,$){if(J.groupOrder!==$.groupOrder)return J.groupOrder-$.groupOrder;else if(J.renderOrder!==$.renderOrder)return J.renderOrder-$.renderOrder;else if(J.z!==$.z)return $.z-J.z;else return J.id-$.id}function QQ(){let J=[],$=0,Z=[],Q=[],W=[];function X(){$=0,Z.length=0,Q.length=0,W.length=0}function Y(U,V,F,_,D,E){let N=J[$];if(N===void 0)N={id:U.id,object:U,geometry:V,material:F,groupOrder:_,renderOrder:U.renderOrder,z:D,group:E},J[$]=N;else N.id=U.id,N.object=U,N.geometry=V,N.material=F,N.groupOrder=_,N.renderOrder=U.renderOrder,N.z=D,N.group=E;return $++,N}function K(U,V,F,_,D,E){let N=Y(U,V,F,_,D,E);if(F.transmission>0)Q.push(N);else if(F.transparent===!0)W.push(N);else Z.push(N)}function H(U,V,F,_,D,E){let N=Y(U,V,F,_,D,E);if(F.transmission>0)Q.unshift(N);else if(F.transparent===!0)W.unshift(N);else Z.unshift(N)}function G(U,V){if(Z.length>1)Z.sort(U||XV);if(Q.length>1)Q.sort(V||ZQ);if(W.length>1)W.sort(V||ZQ)}function q(){for(let U=$,V=J.length;U<V;U++){let F=J[U];if(F.id===null)break;F.id=null,F.object=null,F.geometry=null,F.material=null,F.group=null}}return{opaque:Z,transmissive:Q,transparent:W,init:X,push:K,unshift:H,finish:q,sort:G}}function YV(){let J=new WeakMap;function $(Q,W){let X=J.get(Q),Y;if(X===void 0)Y=new QQ,J.set(Q,[Y]);else if(W>=X.length)Y=new QQ,X.push(Y);else Y=X[W];return Y}function Z(){J=new WeakMap}return{get:$,dispose:Z}}function KV(){let J={};return{get:function($){if(J[$.id]!==void 0)return J[$.id];let Z;switch($.type){case"DirectionalLight":Z={direction:new k,color:new NJ};break;case"SpotLight":Z={position:new k,direction:new k,color:new NJ,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":Z={position:new k,color:new NJ,distance:0,decay:0};break;case"HemisphereLight":Z={direction:new k,skyColor:new NJ,groundColor:new NJ};break;case"RectAreaLight":Z={color:new NJ,position:new k,halfWidth:new k,halfHeight:new k};break}return J[$.id]=Z,Z}}}function HV(){let J={};return{get:function($){if(J[$.id]!==void 0)return J[$.id];let Z;switch($.type){case"DirectionalLight":Z={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new l};break;case"SpotLight":Z={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new l};break;case"PointLight":Z={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new l,shadowCameraNear:1,shadowCameraFar:1000};break}return J[$.id]=Z,Z}}}var GV=0;function qV(J,$){return($.castShadow?2:0)-(J.castShadow?2:0)+($.map?1:0)-(J.map?1:0)}function UV(J,$){let Z=new KV,Q=HV(),W={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let q=0;q<9;q++)W.probe.push(new k);let X=new k,Y=new jJ,K=new jJ;function H(q,U){let V=0,F=0,_=0;for(let a=0;a<9;a++)W.probe[a].set(0,0,0);let D=0,E=0,N=0,R=0,O=0,I=0,A=0,B=0,P=0,j=0,z=0;q.sort(qV);let C=U===!0?Math.PI:1;for(let a=0,XJ=q.length;a<XJ;a++){let f=q[a],g=f.color,c=f.intensity,$J=f.distance,d=f.shadow&&f.shadow.map?f.shadow.map.texture:null;if(f.isAmbientLight)V+=g.r*c*C,F+=g.g*c*C,_+=g.b*c*C;else if(f.isLightProbe){for(let n=0;n<9;n++)W.probe[n].addScaledVector(f.sh.coefficients[n],c);z++}else if(f.isDirectionalLight){let n=Z.get(f);if(n.color.copy(f.color).multiplyScalar(f.intensity*C),f.castShadow){let e=f.shadow,YJ=Q.get(f);YJ.shadowBias=e.bias,YJ.shadowNormalBias=e.normalBias,YJ.shadowRadius=e.radius,YJ.shadowMapSize=e.mapSize,W.directionalShadow[D]=YJ,W.directionalShadowMap[D]=d,W.directionalShadowMatrix[D]=f.shadow.matrix,I++}W.directional[D]=n,D++}else if(f.isSpotLight){let n=Z.get(f);n.position.setFromMatrixPosition(f.matrixWorld),n.color.copy(g).multiplyScalar(c*C),n.distance=$J,n.coneCos=Math.cos(f.angle),n.penumbraCos=Math.cos(f.angle*(1-f.penumbra)),n.decay=f.decay,W.spot[N]=n;let e=f.shadow;if(f.map){if(W.spotLightMap[P]=f.map,P++,e.updateMatrices(f),f.castShadow)j++}if(W.spotLightMatrix[N]=e.matrix,f.castShadow){let YJ=Q.get(f);YJ.shadowBias=e.bias,YJ.shadowNormalBias=e.normalBias,YJ.shadowRadius=e.radius,YJ.shadowMapSize=e.mapSize,W.spotShadow[N]=YJ,W.spotShadowMap[N]=d,B++}N++}else if(f.isRectAreaLight){let n=Z.get(f);n.color.copy(g).multiplyScalar(c),n.halfWidth.set(f.width*0.5,0,0),n.halfHeight.set(0,f.height*0.5,0),W.rectArea[R]=n,R++}else if(f.isPointLight){let n=Z.get(f);if(n.color.copy(f.color).multiplyScalar(f.intensity*C),n.distance=f.distance,n.decay=f.decay,f.castShadow){let e=f.shadow,YJ=Q.get(f);YJ.shadowBias=e.bias,YJ.shadowNormalBias=e.normalBias,YJ.shadowRadius=e.radius,YJ.shadowMapSize=e.mapSize,YJ.shadowCameraNear=e.camera.near,YJ.shadowCameraFar=e.camera.far,W.pointShadow[E]=YJ,W.pointShadowMap[E]=d,W.pointShadowMatrix[E]=f.shadow.matrix,A++}W.point[E]=n,E++}else if(f.isHemisphereLight){let n=Z.get(f);n.skyColor.copy(f.color).multiplyScalar(c*C),n.groundColor.copy(f.groundColor).multiplyScalar(c*C),W.hemi[O]=n,O++}}if(R>0)if($.isWebGL2)if(J.has("OES_texture_float_linear")===!0)W.rectAreaLTC1=UJ.LTC_FLOAT_1,W.rectAreaLTC2=UJ.LTC_FLOAT_2;else W.rectAreaLTC1=UJ.LTC_HALF_1,W.rectAreaLTC2=UJ.LTC_HALF_2;else if(J.has("OES_texture_float_linear")===!0)W.rectAreaLTC1=UJ.LTC_FLOAT_1,W.rectAreaLTC2=UJ.LTC_FLOAT_2;else if(J.has("OES_texture_half_float_linear")===!0)W.rectAreaLTC1=UJ.LTC_HALF_1,W.rectAreaLTC2=UJ.LTC_HALF_2;else console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.");W.ambient[0]=V,W.ambient[1]=F,W.ambient[2]=_;let b=W.hash;if(b.directionalLength!==D||b.pointLength!==E||b.spotLength!==N||b.rectAreaLength!==R||b.hemiLength!==O||b.numDirectionalShadows!==I||b.numPointShadows!==A||b.numSpotShadows!==B||b.numSpotMaps!==P||b.numLightProbes!==z)W.directional.length=D,W.spot.length=N,W.rectArea.length=R,W.point.length=E,W.hemi.length=O,W.directionalShadow.length=I,W.directionalShadowMap.length=I,W.pointShadow.length=A,W.pointShadowMap.length=A,W.spotShadow.length=B,W.spotShadowMap.length=B,W.directionalShadowMatrix.length=I,W.pointShadowMatrix.length=A,W.spotLightMatrix.length=B+P-j,W.spotLightMap.length=P,W.numSpotLightShadowsWithMaps=j,W.numLightProbes=z,b.directionalLength=D,b.pointLength=E,b.spotLength=N,b.rectAreaLength=R,b.hemiLength=O,b.numDirectionalShadows=I,b.numPointShadows=A,b.numSpotShadows=B,b.numSpotMaps=P,b.numLightProbes=z,W.version=GV++}function G(q,U){let V=0,F=0,_=0,D=0,E=0,N=U.matrixWorldInverse;for(let R=0,O=q.length;R<O;R++){let I=q[R];if(I.isDirectionalLight){let A=W.directional[V];A.direction.setFromMatrixPosition(I.matrixWorld),X.setFromMatrixPosition(I.target.matrixWorld),A.direction.sub(X),A.direction.transformDirection(N),V++}else if(I.isSpotLight){let A=W.spot[_];A.position.setFromMatrixPosition(I.matrixWorld),A.position.applyMatrix4(N),A.direction.setFromMatrixPosition(I.matrixWorld),X.setFromMatrixPosition(I.target.matrixWorld),A.direction.sub(X),A.direction.transformDirection(N),_++}else if(I.isRectAreaLight){let A=W.rectArea[D];A.position.setFromMatrixPosition(I.matrixWorld),A.position.applyMatrix4(N),K.identity(),Y.copy(I.matrixWorld),Y.premultiply(N),K.extractRotation(Y),A.halfWidth.set(I.width*0.5,0,0),A.halfHeight.set(0,I.height*0.5,0),A.halfWidth.applyMatrix4(K),A.halfHeight.applyMatrix4(K),D++}else if(I.isPointLight){let A=W.point[F];A.position.setFromMatrixPosition(I.matrixWorld),A.position.applyMatrix4(N),F++}else if(I.isHemisphereLight){let A=W.hemi[E];A.direction.setFromMatrixPosition(I.matrixWorld),A.direction.transformDirection(N),E++}}}return{setup:H,setupView:G,state:W}}function WQ(J,$){let Z=new UV(J,$),Q=[],W=[];function X(){Q.length=0,W.length=0}function Y(U){Q.push(U)}function K(U){W.push(U)}function H(U){Z.setup(Q,U)}function G(U){Z.setupView(Q,U)}return{init:X,state:{lightsArray:Q,shadowsArray:W,lights:Z},setupLights:H,setupLightsView:G,pushLight:Y,pushShadow:K}}function VV(J,$){let Z=new WeakMap;function Q(X,Y=0){let K=Z.get(X),H;if(K===void 0)H=new WQ(J,$),Z.set(X,[H]);else if(Y>=K.length)H=new WQ(J,$),K.push(H);else H=K[Y];return H}function W(){Z=new WeakMap}return{get:Q,dispose:W}}class S9 extends k${constructor(J){super();this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(J)}copy(J){return super.copy(J),this.depthPacking=J.depthPacking,this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this}}class f9 extends k${constructor(J){super();this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(J)}copy(J){return super.copy(J),this.map=J.map,this.alphaMap=J.alphaMap,this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this}}var FV=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,NV=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function EV(J,$,Z){let Q=new g0,W=new l,X=new l,Y=new Q$,K=new S9({depthPacking:3201}),H=new f9,G={},q=Z.maxTextureSize,U={[0]:1,[1]:0,[2]:2},V=new _$({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new l},radius:{value:4}},vertexShader:FV,fragmentShader:NV}),F=V.clone();F.defines.HORIZONTAL_PASS=1;let _=new mJ;_.setAttribute("position",new $$(new Float32Array([-1,-1,0.5,3,-1,0.5,-1,3,0.5]),3));let D=new q$(_,V),E=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let N=this.type;this.render=function(B,P,j){if(E.enabled===!1)return;if(E.autoUpdate===!1&&E.needsUpdate===!1)return;if(B.length===0)return;let z=J.getRenderTarget(),C=J.getActiveCubeFace(),b=J.getActiveMipmapLevel(),a=J.state;a.setBlending(0),a.buffers.color.setClear(1,1,1,1),a.buffers.depth.setTest(!0),a.setScissorTest(!1);let XJ=N!==3&&this.type===3,f=N===3&&this.type!==3;for(let g=0,c=B.length;g<c;g++){let $J=B[g],d=$J.shadow;if(d===void 0){console.warn("THREE.WebGLShadowMap:",$J,"has no shadow.");continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;W.copy(d.mapSize);let n=d.getFrameExtents();if(W.multiply(n),X.copy(d.mapSize),W.x>q||W.y>q){if(W.x>q)X.x=Math.floor(q/n.x),W.x=X.x*n.x,d.mapSize.x=X.x;if(W.y>q)X.y=Math.floor(q/n.y),W.y=X.y*n.y,d.mapSize.y=X.y}if(d.map===null||XJ===!0||f===!0){let YJ=this.type!==3?{minFilter:1003,magFilter:1003}:{};if(d.map!==null)d.map.dispose();d.map=new I$(W.x,W.y,YJ),d.map.texture.name=$J.name+".shadowMap",d.camera.updateProjectionMatrix()}J.setRenderTarget(d.map),J.clear();let e=d.getViewportCount();for(let YJ=0;YJ<e;YJ++){let v=d.getViewport(YJ);Y.set(X.x*v.x,X.y*v.y,X.x*v.z,X.y*v.w),a.viewport(Y),d.updateMatrices($J,YJ),Q=d.getFrustum(),I(P,j,d.camera,$J,this.type)}if(d.isPointLightShadow!==!0&&this.type===3)R(d,j);d.needsUpdate=!1}N=this.type,E.needsUpdate=!1,J.setRenderTarget(z,C,b)};function R(B,P){let j=$.update(D);if(V.defines.VSM_SAMPLES!==B.blurSamples)V.defines.VSM_SAMPLES=B.blurSamples,F.defines.VSM_SAMPLES=B.blurSamples,V.needsUpdate=!0,F.needsUpdate=!0;if(B.mapPass===null)B.mapPass=new I$(W.x,W.y);V.uniforms.shadow_pass.value=B.map.texture,V.uniforms.resolution.value=B.mapSize,V.uniforms.radius.value=B.radius,J.setRenderTarget(B.mapPass),J.clear(),J.renderBufferDirect(P,null,j,V,D,null),F.uniforms.shadow_pass.value=B.mapPass.texture,F.uniforms.resolution.value=B.mapSize,F.uniforms.radius.value=B.radius,J.setRenderTarget(B.map),J.clear(),J.renderBufferDirect(P,null,j,F,D,null)}function O(B,P,j,z){let C=null,b=j.isPointLight===!0?B.customDistanceMaterial:B.customDepthMaterial;if(b!==void 0)C=b;else if(C=j.isPointLight===!0?H:K,J.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let a=C.uuid,XJ=P.uuid,f=G[a];if(f===void 0)f={},G[a]=f;let g=f[XJ];if(g===void 0)g=C.clone(),f[XJ]=g,P.addEventListener("dispose",A);C=g}if(C.visible=P.visible,C.wireframe=P.wireframe,z===3)C.side=P.shadowSide!==null?P.shadowSide:P.side;else C.side=P.shadowSide!==null?P.shadowSide:U[P.side];if(C.alphaMap=P.alphaMap,C.alphaTest=P.alphaTest,C.map=P.map,C.clipShadows=P.clipShadows,C.clippingPlanes=P.clippingPlanes,C.clipIntersection=P.clipIntersection,C.displacementMap=P.displacementMap,C.displacementScale=P.displacementScale,C.displacementBias=P.displacementBias,C.wireframeLinewidth=P.wireframeLinewidth,C.linewidth=P.linewidth,j.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let a=J.properties.get(C);a.light=j}return C}function I(B,P,j,z,C){if(B.visible===!1)return;if(B.layers.test(P.layers)&&(B.isMesh||B.isLine||B.isPoints)){if((B.castShadow||B.receiveShadow&&C===3)&&(!B.frustumCulled||Q.intersectsObject(B))){B.modelViewMatrix.multiplyMatrices(j.matrixWorldInverse,B.matrixWorld);let XJ=$.update(B),f=B.material;if(Array.isArray(f)){let g=XJ.groups;for(let c=0,$J=g.length;c<$J;c++){let d=g[c],n=f[d.materialIndex];if(n&&n.visible){let e=O(B,n,z,C);B.onBeforeShadow(J,B,P,j,XJ,e,d),J.renderBufferDirect(j,null,XJ,e,B,d),B.onAfterShadow(J,B,P,j,XJ,e,d)}}}else if(f.visible){let g=O(B,f,z,C);B.onBeforeShadow(J,B,P,j,XJ,g,null),J.renderBufferDirect(j,null,XJ,g,B,null),B.onAfterShadow(J,B,P,j,XJ,g,null)}}}let a=B.children;for(let XJ=0,f=a.length;XJ<f;XJ++)I(a[XJ],P,j,z,C)}function A(B){B.target.removeEventListener("dispose",A);for(let j in G){let z=G[j],C=B.target.uuid;if(C in z)z[C].dispose(),delete z[C]}}}function _V(J,$,Z){let Q=Z.isWebGL2;function W(){let y=!1,GJ=new Q$,FJ=null,fJ=new Q$(0,0,0,0);return{setMask:function(AJ){if(FJ!==AJ&&!y)J.colorMask(AJ,AJ,AJ,AJ),FJ=AJ},setLocked:function(AJ){y=AJ},setClear:function(AJ,rJ,W$,E$,f$){if(f$===!0)AJ*=E$,rJ*=E$,W$*=E$;if(GJ.set(AJ,rJ,W$,E$),fJ.equals(GJ)===!1)J.clearColor(AJ,rJ,W$,E$),fJ.copy(GJ)},reset:function(){y=!1,FJ=null,fJ.set(-1,0,0,0)}}}function X(){let y=!1,GJ=null,FJ=null,fJ=null;return{setTest:function(AJ){if(AJ)LJ(J.DEPTH_TEST);else gJ(J.DEPTH_TEST)},setMask:function(AJ){if(GJ!==AJ&&!y)J.depthMask(AJ),GJ=AJ},setFunc:function(AJ){if(FJ!==AJ){switch(AJ){case 0:J.depthFunc(J.NEVER);break;case 1:J.depthFunc(J.ALWAYS);break;case 2:J.depthFunc(J.LESS);break;case 3:J.depthFunc(J.LEQUAL);break;case 4:J.depthFunc(J.EQUAL);break;case 5:J.depthFunc(J.GEQUAL);break;case 6:J.depthFunc(J.GREATER);break;case 7:J.depthFunc(J.NOTEQUAL);break;default:J.depthFunc(J.LEQUAL)}FJ=AJ}},setLocked:function(AJ){y=AJ},setClear:function(AJ){if(fJ!==AJ)J.clearDepth(AJ),fJ=AJ},reset:function(){y=!1,GJ=null,FJ=null,fJ=null}}}function Y(){let y=!1,GJ=null,FJ=null,fJ=null,AJ=null,rJ=null,W$=null,E$=null,f$=null;return{setTest:function(eJ){if(!y)if(eJ)LJ(J.STENCIL_TEST);else gJ(J.STENCIL_TEST)},setMask:function(eJ){if(GJ!==eJ&&!y)J.stencilMask(eJ),GJ=eJ},setFunc:function(eJ,Z8,Q8){if(FJ!==eJ||fJ!==Z8||AJ!==Q8)J.stencilFunc(eJ,Z8,Q8),FJ=eJ,fJ=Z8,AJ=Q8},setOp:function(eJ,Z8,Q8){if(rJ!==eJ||W$!==Z8||E$!==Q8)J.stencilOp(eJ,Z8,Q8),rJ=eJ,W$=Z8,E$=Q8},setLocked:function(eJ){y=eJ},setClear:function(eJ){if(f$!==eJ)J.clearStencil(eJ),f$=eJ},reset:function(){y=!1,GJ=null,FJ=null,fJ=null,AJ=null,rJ=null,W$=null,E$=null,f$=null}}}let K=new W,H=new X,G=new Y,q=new WeakMap,U=new WeakMap,V={},F={},_=new WeakMap,D=[],E=null,N=!1,R=null,O=null,I=null,A=null,B=null,P=null,j=null,z=new NJ(0,0,0),C=0,b=!1,a=null,XJ=null,f=null,g=null,c=null,$J=J.getParameter(J.MAX_COMBINED_TEXTURE_IMAGE_UNITS),d=!1,n=0,e=J.getParameter(J.VERSION);if(e.indexOf("WebGL")!==-1)n=parseFloat(/^WebGL (\d)/.exec(e)[1]),d=n>=1;else if(e.indexOf("OpenGL ES")!==-1)n=parseFloat(/^OpenGL ES (\d)/.exec(e)[1]),d=n>=2;let YJ=null,v={},JJ=J.getParameter(J.SCISSOR_BOX),EJ=J.getParameter(J.VIEWPORT),RJ=new Q$().fromArray(JJ),kJ=new Q$().fromArray(EJ);function SJ(y,GJ,FJ,fJ){let AJ=new Uint8Array(4),rJ=J.createTexture();J.bindTexture(y,rJ),J.texParameteri(y,J.TEXTURE_MIN_FILTER,J.NEAREST),J.texParameteri(y,J.TEXTURE_MAG_FILTER,J.NEAREST);for(let W$=0;W$<FJ;W$++)if(Q&&(y===J.TEXTURE_3D||y===J.TEXTURE_2D_ARRAY))J.texImage3D(GJ,0,J.RGBA,1,1,fJ,0,J.RGBA,J.UNSIGNED_BYTE,AJ);else J.texImage2D(GJ+W$,0,J.RGBA,1,1,0,J.RGBA,J.UNSIGNED_BYTE,AJ);return rJ}let hJ={};if(hJ[J.TEXTURE_2D]=SJ(J.TEXTURE_2D,J.TEXTURE_2D,1),hJ[J.TEXTURE_CUBE_MAP]=SJ(J.TEXTURE_CUBE_MAP,J.TEXTURE_CUBE_MAP_POSITIVE_X,6),Q)hJ[J.TEXTURE_2D_ARRAY]=SJ(J.TEXTURE_2D_ARRAY,J.TEXTURE_2D_ARRAY,1,1),hJ[J.TEXTURE_3D]=SJ(J.TEXTURE_3D,J.TEXTURE_3D,1,1);K.setClear(0,0,0,1),H.setClear(1),G.setClear(0),LJ(J.DEPTH_TEST),H.setFunc(3),BJ(!1),L(1),LJ(J.CULL_FACE),DJ(0);function LJ(y){if(V[y]!==!0)J.enable(y),V[y]=!0}function gJ(y){if(V[y]!==!1)J.disable(y),V[y]=!1}function T(y,GJ){if(F[y]!==GJ){if(J.bindFramebuffer(y,GJ),F[y]=GJ,Q){if(y===J.DRAW_FRAMEBUFFER)F[J.FRAMEBUFFER]=GJ;if(y===J.FRAMEBUFFER)F[J.DRAW_FRAMEBUFFER]=GJ}return!0}return!1}function HJ(y,GJ){let FJ=D,fJ=!1;if(y){if(FJ=_.get(GJ),FJ===void 0)FJ=[],_.set(GJ,FJ);if(y.isWebGLMultipleRenderTargets){let AJ=y.texture;if(FJ.length!==AJ.length||FJ[0]!==J.COLOR_ATTACHMENT0){for(let rJ=0,W$=AJ.length;rJ<W$;rJ++)FJ[rJ]=J.COLOR_ATTACHMENT0+rJ;FJ.length=AJ.length,fJ=!0}}else if(FJ[0]!==J.COLOR_ATTACHMENT0)FJ[0]=J.COLOR_ATTACHMENT0,fJ=!0}else if(FJ[0]!==J.BACK)FJ[0]=J.BACK,fJ=!0;if(fJ)if(Z.isWebGL2)J.drawBuffers(FJ);else $.get("WEBGL_draw_buffers").drawBuffersWEBGL(FJ)}function r(y){if(E!==y)return J.useProgram(y),E=y,!0;return!1}let t={[100]:J.FUNC_ADD,[101]:J.FUNC_SUBTRACT,[102]:J.FUNC_REVERSE_SUBTRACT};if(Q)t[103]=J.MIN,t[104]=J.MAX;else{let y=$.get("EXT_blend_minmax");if(y!==null)t[103]=y.MIN_EXT,t[104]=y.MAX_EXT}let i={[200]:J.ZERO,[201]:J.ONE,[202]:J.SRC_COLOR,[204]:J.SRC_ALPHA,[210]:J.SRC_ALPHA_SATURATE,[208]:J.DST_COLOR,[206]:J.DST_ALPHA,[203]:J.ONE_MINUS_SRC_COLOR,[205]:J.ONE_MINUS_SRC_ALPHA,[209]:J.ONE_MINUS_DST_COLOR,[207]:J.ONE_MINUS_DST_ALPHA,[211]:J.CONSTANT_COLOR,[212]:J.ONE_MINUS_CONSTANT_COLOR,[213]:J.CONSTANT_ALPHA,[214]:J.ONE_MINUS_CONSTANT_ALPHA};function DJ(y,GJ,FJ,fJ,AJ,rJ,W$,E$,f$,eJ){if(y===0){if(N===!0)gJ(J.BLEND),N=!1;return}if(N===!1)LJ(J.BLEND),N=!0;if(y!==5){if(y!==R||eJ!==b){if(O!==100||B!==100)J.blendEquation(J.FUNC_ADD),O=100,B=100;if(eJ)switch(y){case 1:J.blendFuncSeparate(J.ONE,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case 2:J.blendFunc(J.ONE,J.ONE);break;case 3:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case 4:J.blendFuncSeparate(J.ZERO,J.SRC_COLOR,J.ZERO,J.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",y);break}else switch(y){case 1:J.blendFuncSeparate(J.SRC_ALPHA,J.ONE_MINUS_SRC_ALPHA,J.ONE,J.ONE_MINUS_SRC_ALPHA);break;case 2:J.blendFunc(J.SRC_ALPHA,J.ONE);break;case 3:J.blendFuncSeparate(J.ZERO,J.ONE_MINUS_SRC_COLOR,J.ZERO,J.ONE);break;case 4:J.blendFunc(J.ZERO,J.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",y);break}I=null,A=null,P=null,j=null,z.set(0,0,0),C=0,R=y,b=eJ}return}if(AJ=AJ||GJ,rJ=rJ||FJ,W$=W$||fJ,GJ!==O||AJ!==B)J.blendEquationSeparate(t[GJ],t[AJ]),O=GJ,B=AJ;if(FJ!==I||fJ!==A||rJ!==P||W$!==j)J.blendFuncSeparate(i[FJ],i[fJ],i[rJ],i[W$]),I=FJ,A=fJ,P=rJ,j=W$;if(E$.equals(z)===!1||f$!==C)J.blendColor(E$.r,E$.g,E$.b,f$),z.copy(E$),C=f$;R=y,b=!1}function MJ(y,GJ){y.side===2?gJ(J.CULL_FACE):LJ(J.CULL_FACE);let FJ=y.side===1;if(GJ)FJ=!FJ;BJ(FJ),y.blending===1&&y.transparent===!1?DJ(0):DJ(y.blending,y.blendEquation,y.blendSrc,y.blendDst,y.blendEquationAlpha,y.blendSrcAlpha,y.blendDstAlpha,y.blendColor,y.blendAlpha,y.premultipliedAlpha),H.setFunc(y.depthFunc),H.setTest(y.depthTest),H.setMask(y.depthWrite),K.setMask(y.colorWrite);let fJ=y.stencilWrite;if(G.setTest(fJ),fJ)G.setMask(y.stencilWriteMask),G.setFunc(y.stencilFunc,y.stencilRef,y.stencilFuncMask),G.setOp(y.stencilFail,y.stencilZFail,y.stencilZPass);h(y.polygonOffset,y.polygonOffsetFactor,y.polygonOffsetUnits),y.alphaToCoverage===!0?LJ(J.SAMPLE_ALPHA_TO_COVERAGE):gJ(J.SAMPLE_ALPHA_TO_COVERAGE)}function BJ(y){if(a!==y){if(y)J.frontFace(J.CW);else J.frontFace(J.CCW);a=y}}function L(y){if(y!==0){if(LJ(J.CULL_FACE),y!==XJ)if(y===1)J.cullFace(J.BACK);else if(y===2)J.cullFace(J.FRONT);else J.cullFace(J.FRONT_AND_BACK)}else gJ(J.CULL_FACE);XJ=y}function M(y){if(y!==f){if(d)J.lineWidth(y);f=y}}function h(y,GJ,FJ){if(y){if(LJ(J.POLYGON_OFFSET_FILL),g!==GJ||c!==FJ)J.polygonOffset(GJ,FJ),g=GJ,c=FJ}else gJ(J.POLYGON_OFFSET_FILL)}function ZJ(y){if(y)LJ(J.SCISSOR_TEST);else gJ(J.SCISSOR_TEST)}function s(y){if(y===void 0)y=J.TEXTURE0+$J-1;if(YJ!==y)J.activeTexture(y),YJ=y}function QJ(y,GJ,FJ){if(FJ===void 0)if(YJ===null)FJ=J.TEXTURE0+$J-1;else FJ=YJ;let fJ=v[FJ];if(fJ===void 0)fJ={type:void 0,texture:void 0},v[FJ]=fJ;if(fJ.type!==y||fJ.texture!==GJ){if(YJ!==FJ)J.activeTexture(FJ),YJ=FJ;J.bindTexture(y,GJ||hJ[y]),fJ.type=y,fJ.texture=GJ}}function TJ(){let y=v[YJ];if(y!==void 0&&y.type!==void 0)J.bindTexture(y.type,null),y.type=void 0,y.texture=void 0}function VJ(){try{J.compressedTexImage2D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function IJ(){try{J.compressedTexImage3D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function CJ(){try{J.texSubImage2D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function bJ(){try{J.texSubImage3D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function o(){try{J.compressedTexSubImage2D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function S(){try{J.compressedTexSubImage3D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function WJ(){try{J.texStorage2D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function OJ(){try{J.texStorage3D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function KJ(){try{J.texImage2D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function _J(){try{J.texImage3D.apply(J,arguments)}catch(y){console.error("THREE.WebGLState:",y)}}function xJ(y){if(RJ.equals(y)===!1)J.scissor(y.x,y.y,y.z,y.w),RJ.copy(y)}function cJ(y){if(kJ.equals(y)===!1)J.viewport(y.x,y.y,y.z,y.w),kJ.copy(y)}function oJ(y,GJ){let FJ=U.get(GJ);if(FJ===void 0)FJ=new WeakMap,U.set(GJ,FJ);let fJ=FJ.get(y);if(fJ===void 0)fJ=J.getUniformBlockIndex(GJ,y.name),FJ.set(y,fJ)}function Z$(y,GJ){let fJ=U.get(GJ).get(y);if(q.get(GJ)!==fJ)J.uniformBlockBinding(GJ,fJ,y.__bindingPointIndex),q.set(GJ,fJ)}function qJ(){if(J.disable(J.BLEND),J.disable(J.CULL_FACE),J.disable(J.DEPTH_TEST),J.disable(J.POLYGON_OFFSET_FILL),J.disable(J.SCISSOR_TEST),J.disable(J.STENCIL_TEST),J.disable(J.SAMPLE_ALPHA_TO_COVERAGE),J.blendEquation(J.FUNC_ADD),J.blendFunc(J.ONE,J.ZERO),J.blendFuncSeparate(J.ONE,J.ZERO,J.ONE,J.ZERO),J.blendColor(0,0,0,0),J.colorMask(!0,!0,!0,!0),J.clearColor(0,0,0,0),J.depthMask(!0),J.depthFunc(J.LESS),J.clearDepth(1),J.stencilMask(4294967295),J.stencilFunc(J.ALWAYS,0,4294967295),J.stencilOp(J.KEEP,J.KEEP,J.KEEP),J.clearStencil(0),J.cullFace(J.BACK),J.frontFace(J.CCW),J.polygonOffset(0,0),J.activeTexture(J.TEXTURE0),J.bindFramebuffer(J.FRAMEBUFFER,null),Q===!0)J.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),J.bindFramebuffer(J.READ_FRAMEBUFFER,null);J.useProgram(null),J.lineWidth(1),J.scissor(0,0,J.canvas.width,J.canvas.height),J.viewport(0,0,J.canvas.width,J.canvas.height),V={},YJ=null,v={},F={},_=new WeakMap,D=[],E=null,N=!1,R=null,O=null,I=null,A=null,B=null,P=null,j=null,z=new NJ(0,0,0),C=0,b=!1,a=null,XJ=null,f=null,g=null,c=null,RJ.set(0,0,J.canvas.width,J.canvas.height),kJ.set(0,0,J.canvas.width,J.canvas.height),K.reset(),H.reset(),G.reset()}return{buffers:{color:K,depth:H,stencil:G},enable:LJ,disable:gJ,bindFramebuffer:T,drawBuffers:HJ,useProgram:r,setBlending:DJ,setMaterial:MJ,setFlipSided:BJ,setCullFace:L,setLineWidth:M,setPolygonOffset:h,setScissorTest:ZJ,activeTexture:s,bindTexture:QJ,unbindTexture:TJ,compressedTexImage2D:VJ,compressedTexImage3D:IJ,texImage2D:KJ,texImage3D:_J,updateUBOMapping:oJ,uniformBlockBinding:Z$,texStorage2D:WJ,texStorage3D:OJ,texSubImage2D:CJ,texSubImage3D:bJ,compressedTexSubImage2D:o,compressedTexSubImage3D:S,scissor:xJ,viewport:cJ,reset:qJ}}function DV(J,$,Z,Q,W,X,Y){let K=W.isWebGL2,H=$.has("WEBGL_multisampled_render_to_texture")?$.get("WEBGL_multisampled_render_to_texture"):null,G=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),q=new WeakMap,U,V=new WeakMap,F=!1;try{F=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(L){}function _(L,M){return F?new OffscreenCanvas(L,M):H7("canvas")}function D(L,M,h,ZJ){let s=1;if(L.width>ZJ||L.height>ZJ)s=ZJ/Math.max(L.width,L.height);if(s<1||M===!0)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap){let QJ=M?z9:Math.floor,TJ=QJ(s*L.width),VJ=QJ(s*L.height);if(U===void 0)U=_(TJ,VJ);let IJ=h?_(TJ,VJ):U;return IJ.width=TJ,IJ.height=VJ,IJ.getContext("2d").drawImage(L,0,0,TJ,VJ),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+L.width+"x"+L.height+") to ("+TJ+"x"+VJ+")."),IJ}else{if("data"in L)console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+L.width+"x"+L.height+").");return L}return L}function E(L){return e6(L.width)&&e6(L.height)}function N(L){if(K)return!1;return L.wrapS!==1001||L.wrapT!==1001||L.minFilter!==1003&&L.minFilter!==1006}function R(L,M){return L.generateMipmaps&&M&&L.minFilter!==1003&&L.minFilter!==1006}function O(L){J.generateMipmap(L)}function I(L,M,h,ZJ,s=!1){if(K===!1)return M;if(L!==null){if(J[L]!==void 0)return J[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let QJ=M;if(M===J.RED){if(h===J.FLOAT)QJ=J.R32F;if(h===J.HALF_FLOAT)QJ=J.R16F;if(h===J.UNSIGNED_BYTE)QJ=J.R8}if(M===J.RED_INTEGER){if(h===J.UNSIGNED_BYTE)QJ=J.R8UI;if(h===J.UNSIGNED_SHORT)QJ=J.R16UI;if(h===J.UNSIGNED_INT)QJ=J.R32UI;if(h===J.BYTE)QJ=J.R8I;if(h===J.SHORT)QJ=J.R16I;if(h===J.INT)QJ=J.R32I}if(M===J.RG){if(h===J.FLOAT)QJ=J.RG32F;if(h===J.HALF_FLOAT)QJ=J.RG16F;if(h===J.UNSIGNED_BYTE)QJ=J.RG8}if(M===J.RGBA){let TJ=s?"linear":J$.getTransfer(ZJ);if(h===J.FLOAT)QJ=J.RGBA32F;if(h===J.HALF_FLOAT)QJ=J.RGBA16F;if(h===J.UNSIGNED_BYTE)QJ=TJ==="srgb"?J.SRGB8_ALPHA8:J.RGBA8;if(h===J.UNSIGNED_SHORT_4_4_4_4)QJ=J.RGBA4;if(h===J.UNSIGNED_SHORT_5_5_5_1)QJ=J.RGB5_A1}if(QJ===J.R16F||QJ===J.R32F||QJ===J.RG16F||QJ===J.RG32F||QJ===J.RGBA16F||QJ===J.RGBA32F)$.get("EXT_color_buffer_float");return QJ}function A(L,M,h){if(R(L,h)===!0||L.isFramebufferTexture&&L.minFilter!==1003&&L.minFilter!==1006)return Math.log2(Math.max(M.width,M.height))+1;else if(L.mipmaps!==void 0&&L.mipmaps.length>0)return L.mipmaps.length;else if(L.isCompressedTexture&&Array.isArray(L.image))return M.mipmaps.length;else return 1}function B(L){if(L===1003||L===1004||L===1005)return J.NEAREST;return J.LINEAR}function P(L){let M=L.target;if(M.removeEventListener("dispose",P),z(M),M.isVideoTexture)q.delete(M)}function j(L){let M=L.target;M.removeEventListener("dispose",j),b(M)}function z(L){let M=Q.get(L);if(M.__webglInit===void 0)return;let h=L.source,ZJ=V.get(h);if(ZJ){let s=ZJ[M.__cacheKey];if(s.usedTimes--,s.usedTimes===0)C(L);if(Object.keys(ZJ).length===0)V.delete(h)}Q.remove(L)}function C(L){let M=Q.get(L);J.deleteTexture(M.__webglTexture);let h=L.source,ZJ=V.get(h);delete ZJ[M.__cacheKey],Y.memory.textures--}function b(L){let M=L.texture,h=Q.get(L),ZJ=Q.get(M);if(ZJ.__webglTexture!==void 0)J.deleteTexture(ZJ.__webglTexture),Y.memory.textures--;if(L.depthTexture)L.depthTexture.dispose();if(L.isWebGLCubeRenderTarget)for(let s=0;s<6;s++){if(Array.isArray(h.__webglFramebuffer[s]))for(let QJ=0;QJ<h.__webglFramebuffer[s].length;QJ++)J.deleteFramebuffer(h.__webglFramebuffer[s][QJ]);else J.deleteFramebuffer(h.__webglFramebuffer[s]);if(h.__webglDepthbuffer)J.deleteRenderbuffer(h.__webglDepthbuffer[s])}else{if(Array.isArray(h.__webglFramebuffer))for(let s=0;s<h.__webglFramebuffer.length;s++)J.deleteFramebuffer(h.__webglFramebuffer[s]);else J.deleteFramebuffer(h.__webglFramebuffer);if(h.__webglDepthbuffer)J.deleteRenderbuffer(h.__webglDepthbuffer);if(h.__webglMultisampledFramebuffer)J.deleteFramebuffer(h.__webglMultisampledFramebuffer);if(h.__webglColorRenderbuffer){for(let s=0;s<h.__webglColorRenderbuffer.length;s++)if(h.__webglColorRenderbuffer[s])J.deleteRenderbuffer(h.__webglColorRenderbuffer[s])}if(h.__webglDepthRenderbuffer)J.deleteRenderbuffer(h.__webglDepthRenderbuffer)}if(L.isWebGLMultipleRenderTargets)for(let s=0,QJ=M.length;s<QJ;s++){let TJ=Q.get(M[s]);if(TJ.__webglTexture)J.deleteTexture(TJ.__webglTexture),Y.memory.textures--;Q.remove(M[s])}Q.remove(M),Q.remove(L)}let a=0;function XJ(){a=0}function f(){let L=a;if(L>=W.maxTextures)console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+W.maxTextures);return a+=1,L}function g(L){let M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function c(L,M){let h=Q.get(L);if(L.isVideoTexture)MJ(L);if(L.isRenderTargetTexture===!1&&L.version>0&&h.__version!==L.version){let ZJ=L.image;if(ZJ===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ZJ.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{RJ(h,L,M);return}}Z.bindTexture(J.TEXTURE_2D,h.__webglTexture,J.TEXTURE0+M)}function $J(L,M){let h=Q.get(L);if(L.version>0&&h.__version!==L.version){RJ(h,L,M);return}Z.bindTexture(J.TEXTURE_2D_ARRAY,h.__webglTexture,J.TEXTURE0+M)}function d(L,M){let h=Q.get(L);if(L.version>0&&h.__version!==L.version){RJ(h,L,M);return}Z.bindTexture(J.TEXTURE_3D,h.__webglTexture,J.TEXTURE0+M)}function n(L,M){let h=Q.get(L);if(L.version>0&&h.__version!==L.version){kJ(h,L,M);return}Z.bindTexture(J.TEXTURE_CUBE_MAP,h.__webglTexture,J.TEXTURE0+M)}let e={[1000]:J.REPEAT,[1001]:J.CLAMP_TO_EDGE,[1002]:J.MIRRORED_REPEAT},YJ={[1003]:J.NEAREST,[1004]:J.NEAREST_MIPMAP_NEAREST,[1005]:J.NEAREST_MIPMAP_LINEAR,[1006]:J.LINEAR,[1007]:J.LINEAR_MIPMAP_NEAREST,[1008]:J.LINEAR_MIPMAP_LINEAR},v={[512]:J.NEVER,[519]:J.ALWAYS,[513]:J.LESS,[515]:J.LEQUAL,[514]:J.EQUAL,[518]:J.GEQUAL,[516]:J.GREATER,[517]:J.NOTEQUAL};function JJ(L,M,h){if(h){if(J.texParameteri(L,J.TEXTURE_WRAP_S,e[M.wrapS]),J.texParameteri(L,J.TEXTURE_WRAP_T,e[M.wrapT]),L===J.TEXTURE_3D||L===J.TEXTURE_2D_ARRAY)J.texParameteri(L,J.TEXTURE_WRAP_R,e[M.wrapR]);J.texParameteri(L,J.TEXTURE_MAG_FILTER,YJ[M.magFilter]),J.texParameteri(L,J.TEXTURE_MIN_FILTER,YJ[M.minFilter])}else{if(J.texParameteri(L,J.TEXTURE_WRAP_S,J.CLAMP_TO_EDGE),J.texParameteri(L,J.TEXTURE_WRAP_T,J.CLAMP_TO_EDGE),L===J.TEXTURE_3D||L===J.TEXTURE_2D_ARRAY)J.texParameteri(L,J.TEXTURE_WRAP_R,J.CLAMP_TO_EDGE);if(M.wrapS!==1001||M.wrapT!==1001)console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping.");if(J.texParameteri(L,J.TEXTURE_MAG_FILTER,B(M.magFilter)),J.texParameteri(L,J.TEXTURE_MIN_FILTER,B(M.minFilter)),M.minFilter!==1003&&M.minFilter!==1006)console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")}if(M.compareFunction)J.texParameteri(L,J.TEXTURE_COMPARE_MODE,J.COMPARE_REF_TO_TEXTURE),J.texParameteri(L,J.TEXTURE_COMPARE_FUNC,v[M.compareFunction]);if($.has("EXT_texture_filter_anisotropic")===!0){let ZJ=$.get("EXT_texture_filter_anisotropic");if(M.magFilter===1003)return;if(M.minFilter!==1005&&M.minFilter!==1008)return;if(M.type===1015&&$.has("OES_texture_float_linear")===!1)return;if(K===!1&&(M.type===1016&&$.has("OES_texture_half_float_linear")===!1))return;if(M.anisotropy>1||Q.get(M).__currentAnisotropy)J.texParameterf(L,ZJ.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,W.getMaxAnisotropy())),Q.get(M).__currentAnisotropy=M.anisotropy}}function EJ(L,M){let h=!1;if(L.__webglInit===void 0)L.__webglInit=!0,M.addEventListener("dispose",P);let ZJ=M.source,s=V.get(ZJ);if(s===void 0)s={},V.set(ZJ,s);let QJ=g(M);if(QJ!==L.__cacheKey){if(s[QJ]===void 0)s[QJ]={texture:J.createTexture(),usedTimes:0},Y.memory.textures++,h=!0;s[QJ].usedTimes++;let TJ=s[L.__cacheKey];if(TJ!==void 0){if(s[L.__cacheKey].usedTimes--,TJ.usedTimes===0)C(M)}L.__cacheKey=QJ,L.__webglTexture=s[QJ].texture}return h}function RJ(L,M,h){let ZJ=J.TEXTURE_2D;if(M.isDataArrayTexture||M.isCompressedArrayTexture)ZJ=J.TEXTURE_2D_ARRAY;if(M.isData3DTexture)ZJ=J.TEXTURE_3D;let s=EJ(L,M),QJ=M.source;Z.bindTexture(ZJ,L.__webglTexture,J.TEXTURE0+h);let TJ=Q.get(QJ);if(QJ.version!==TJ.__version||s===!0){Z.activeTexture(J.TEXTURE0+h);let VJ=J$.getPrimaries(J$.workingColorSpace),IJ=M.colorSpace===""?null:J$.getPrimaries(M.colorSpace),CJ=M.colorSpace===""||VJ===IJ?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,M.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,M.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,CJ);let bJ=N(M)&&E(M.image)===!1,o=D(M.image,bJ,!1,W.maxTextureSize);o=BJ(M,o);let S=E(o)||K,WJ=X.convert(M.format,M.colorSpace),OJ=X.convert(M.type),KJ=I(M.internalFormat,WJ,OJ,M.colorSpace,M.isVideoTexture);JJ(ZJ,M,S);let _J,xJ=M.mipmaps,cJ=K&&M.isVideoTexture!==!0&&KJ!==36196,oJ=TJ.__version===void 0||s===!0,Z$=A(M,o,S);if(M.isDepthTexture){if(KJ=J.DEPTH_COMPONENT,K)if(M.type===1015)KJ=J.DEPTH_COMPONENT32F;else if(M.type===1014)KJ=J.DEPTH_COMPONENT24;else if(M.type===1020)KJ=J.DEPTH24_STENCIL8;else KJ=J.DEPTH_COMPONENT16;else if(M.type===1015)console.error("WebGLRenderer: Floating point depth texture requires WebGL2.");if(M.format===1026&&KJ===J.DEPTH_COMPONENT){if(M.type!==1012&&M.type!==1014)console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=1014,OJ=X.convert(M.type)}if(M.format===1027&&KJ===J.DEPTH_COMPONENT){if(KJ=J.DEPTH_STENCIL,M.type!==1020)console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=1020,OJ=X.convert(M.type)}if(oJ)if(cJ)Z.texStorage2D(J.TEXTURE_2D,1,KJ,o.width,o.height);else Z.texImage2D(J.TEXTURE_2D,0,KJ,o.width,o.height,0,WJ,OJ,null)}else if(M.isDataTexture)if(xJ.length>0&&S){if(cJ&&oJ)Z.texStorage2D(J.TEXTURE_2D,Z$,KJ,xJ[0].width,xJ[0].height);for(let qJ=0,y=xJ.length;qJ<y;qJ++)if(_J=xJ[qJ],cJ)Z.texSubImage2D(J.TEXTURE_2D,qJ,0,0,_J.width,_J.height,WJ,OJ,_J.data);else Z.texImage2D(J.TEXTURE_2D,qJ,KJ,_J.width,_J.height,0,WJ,OJ,_J.data);M.generateMipmaps=!1}else if(cJ){if(oJ)Z.texStorage2D(J.TEXTURE_2D,Z$,KJ,o.width,o.height);Z.texSubImage2D(J.TEXTURE_2D,0,0,0,o.width,o.height,WJ,OJ,o.data)}else Z.texImage2D(J.TEXTURE_2D,0,KJ,o.width,o.height,0,WJ,OJ,o.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){if(cJ&&oJ)Z.texStorage3D(J.TEXTURE_2D_ARRAY,Z$,KJ,xJ[0].width,xJ[0].height,o.depth);for(let qJ=0,y=xJ.length;qJ<y;qJ++)if(_J=xJ[qJ],M.format!==1023)if(WJ!==null)if(cJ)Z.compressedTexSubImage3D(J.TEXTURE_2D_ARRAY,qJ,0,0,0,_J.width,_J.height,o.depth,WJ,_J.data,0,0);else Z.compressedTexImage3D(J.TEXTURE_2D_ARRAY,qJ,KJ,_J.width,_J.height,o.depth,0,_J.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(cJ)Z.texSubImage3D(J.TEXTURE_2D_ARRAY,qJ,0,0,0,_J.width,_J.height,o.depth,WJ,OJ,_J.data);else Z.texImage3D(J.TEXTURE_2D_ARRAY,qJ,KJ,_J.width,_J.height,o.depth,0,WJ,OJ,_J.data)}else{if(cJ&&oJ)Z.texStorage2D(J.TEXTURE_2D,Z$,KJ,xJ[0].width,xJ[0].height);for(let qJ=0,y=xJ.length;qJ<y;qJ++)if(_J=xJ[qJ],M.format!==1023)if(WJ!==null)if(cJ)Z.compressedTexSubImage2D(J.TEXTURE_2D,qJ,0,0,_J.width,_J.height,WJ,_J.data);else Z.compressedTexImage2D(J.TEXTURE_2D,qJ,KJ,_J.width,_J.height,0,_J.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else if(cJ)Z.texSubImage2D(J.TEXTURE_2D,qJ,0,0,_J.width,_J.height,WJ,OJ,_J.data);else Z.texImage2D(J.TEXTURE_2D,qJ,KJ,_J.width,_J.height,0,WJ,OJ,_J.data)}else if(M.isDataArrayTexture)if(cJ){if(oJ)Z.texStorage3D(J.TEXTURE_2D_ARRAY,Z$,KJ,o.width,o.height,o.depth);Z.texSubImage3D(J.TEXTURE_2D_ARRAY,0,0,0,0,o.width,o.height,o.depth,WJ,OJ,o.data)}else Z.texImage3D(J.TEXTURE_2D_ARRAY,0,KJ,o.width,o.height,o.depth,0,WJ,OJ,o.data);else if(M.isData3DTexture)if(cJ){if(oJ)Z.texStorage3D(J.TEXTURE_3D,Z$,KJ,o.width,o.height,o.depth);Z.texSubImage3D(J.TEXTURE_3D,0,0,0,0,o.width,o.height,o.depth,WJ,OJ,o.data)}else Z.texImage3D(J.TEXTURE_3D,0,KJ,o.width,o.height,o.depth,0,WJ,OJ,o.data);else if(M.isFramebufferTexture){if(oJ)if(cJ)Z.texStorage2D(J.TEXTURE_2D,Z$,KJ,o.width,o.height);else{let{width:qJ,height:y}=o;for(let GJ=0;GJ<Z$;GJ++)Z.texImage2D(J.TEXTURE_2D,GJ,KJ,qJ,y,0,WJ,OJ,null),qJ>>=1,y>>=1}}else if(xJ.length>0&&S){if(cJ&&oJ)Z.texStorage2D(J.TEXTURE_2D,Z$,KJ,xJ[0].width,xJ[0].height);for(let qJ=0,y=xJ.length;qJ<y;qJ++)if(_J=xJ[qJ],cJ)Z.texSubImage2D(J.TEXTURE_2D,qJ,0,0,WJ,OJ,_J);else Z.texImage2D(J.TEXTURE_2D,qJ,KJ,WJ,OJ,_J);M.generateMipmaps=!1}else if(cJ){if(oJ)Z.texStorage2D(J.TEXTURE_2D,Z$,KJ,o.width,o.height);Z.texSubImage2D(J.TEXTURE_2D,0,0,0,WJ,OJ,o)}else Z.texImage2D(J.TEXTURE_2D,0,KJ,WJ,OJ,o);if(R(M,S))O(ZJ);if(TJ.__version=QJ.version,M.onUpdate)M.onUpdate(M)}L.__version=M.version}function kJ(L,M,h){if(M.image.length!==6)return;let ZJ=EJ(L,M),s=M.source;Z.bindTexture(J.TEXTURE_CUBE_MAP,L.__webglTexture,J.TEXTURE0+h);let QJ=Q.get(s);if(s.version!==QJ.__version||ZJ===!0){Z.activeTexture(J.TEXTURE0+h);let TJ=J$.getPrimaries(J$.workingColorSpace),VJ=M.colorSpace===""?null:J$.getPrimaries(M.colorSpace),IJ=M.colorSpace===""||TJ===VJ?J.NONE:J.BROWSER_DEFAULT_WEBGL;J.pixelStorei(J.UNPACK_FLIP_Y_WEBGL,M.flipY),J.pixelStorei(J.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),J.pixelStorei(J.UNPACK_ALIGNMENT,M.unpackAlignment),J.pixelStorei(J.UNPACK_COLORSPACE_CONVERSION_WEBGL,IJ);let CJ=M.isCompressedTexture||M.image[0].isCompressedTexture,bJ=M.image[0]&&M.image[0].isDataTexture,o=[];for(let qJ=0;qJ<6;qJ++){if(!CJ&&!bJ)o[qJ]=D(M.image[qJ],!1,!0,W.maxCubemapSize);else o[qJ]=bJ?M.image[qJ].image:M.image[qJ];o[qJ]=BJ(M,o[qJ])}let S=o[0],WJ=E(S)||K,OJ=X.convert(M.format,M.colorSpace),KJ=X.convert(M.type),_J=I(M.internalFormat,OJ,KJ,M.colorSpace),xJ=K&&M.isVideoTexture!==!0,cJ=QJ.__version===void 0||ZJ===!0,oJ=A(M,S,WJ);JJ(J.TEXTURE_CUBE_MAP,M,WJ);let Z$;if(CJ){if(xJ&&cJ)Z.texStorage2D(J.TEXTURE_CUBE_MAP,oJ,_J,S.width,S.height);for(let qJ=0;qJ<6;qJ++){Z$=o[qJ].mipmaps;for(let y=0;y<Z$.length;y++){let GJ=Z$[y];if(M.format!==1023)if(OJ!==null)if(xJ)Z.compressedTexSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+qJ,y,0,0,GJ.width,GJ.height,OJ,GJ.data);else Z.compressedTexImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+qJ,y,_J,GJ.width,GJ.height,0,GJ.data);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()");else if(xJ)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+qJ,y,0,0,GJ.width,GJ.height,OJ,KJ,GJ.data);else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+qJ,y,_J,GJ.width,GJ.height,0,OJ,KJ,GJ.data)}}}else{if(Z$=M.mipmaps,xJ&&cJ){if(Z$.length>0)oJ++;Z.texStorage2D(J.TEXTURE_CUBE_MAP,oJ,_J,o[0].width,o[0].height)}for(let qJ=0;qJ<6;qJ++)if(bJ){if(xJ)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+qJ,0,0,0,o[qJ].width,o[qJ].height,OJ,KJ,o[qJ].data);else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+qJ,0,_J,o[qJ].width,o[qJ].height,0,OJ,KJ,o[qJ].data);for(let y=0;y<Z$.length;y++){let FJ=Z$[y].image[qJ].image;if(xJ)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+qJ,y+1,0,0,FJ.width,FJ.height,OJ,KJ,FJ.data);else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+qJ,y+1,_J,FJ.width,FJ.height,0,OJ,KJ,FJ.data)}}else{if(xJ)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+qJ,0,0,0,OJ,KJ,o[qJ]);else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+qJ,0,_J,OJ,KJ,o[qJ]);for(let y=0;y<Z$.length;y++){let GJ=Z$[y];if(xJ)Z.texSubImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+qJ,y+1,0,0,OJ,KJ,GJ.image[qJ]);else Z.texImage2D(J.TEXTURE_CUBE_MAP_POSITIVE_X+qJ,y+1,_J,OJ,KJ,GJ.image[qJ])}}}if(R(M,WJ))O(J.TEXTURE_CUBE_MAP);if(QJ.__version=s.version,M.onUpdate)M.onUpdate(M)}L.__version=M.version}function SJ(L,M,h,ZJ,s,QJ){let TJ=X.convert(h.format,h.colorSpace),VJ=X.convert(h.type),IJ=I(h.internalFormat,TJ,VJ,h.colorSpace);if(!Q.get(M).__hasExternalTextures){let bJ=Math.max(1,M.width>>QJ),o=Math.max(1,M.height>>QJ);if(s===J.TEXTURE_3D||s===J.TEXTURE_2D_ARRAY)Z.texImage3D(s,QJ,IJ,bJ,o,M.depth,0,TJ,VJ,null);else Z.texImage2D(s,QJ,IJ,bJ,o,0,TJ,VJ,null)}if(Z.bindFramebuffer(J.FRAMEBUFFER,L),DJ(M))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,ZJ,s,Q.get(h).__webglTexture,0,i(M));else if(s===J.TEXTURE_2D||s>=J.TEXTURE_CUBE_MAP_POSITIVE_X&&s<=J.TEXTURE_CUBE_MAP_NEGATIVE_Z)J.framebufferTexture2D(J.FRAMEBUFFER,ZJ,s,Q.get(h).__webglTexture,QJ);Z.bindFramebuffer(J.FRAMEBUFFER,null)}function hJ(L,M,h){if(J.bindRenderbuffer(J.RENDERBUFFER,L),M.depthBuffer&&!M.stencilBuffer){let ZJ=K===!0?J.DEPTH_COMPONENT24:J.DEPTH_COMPONENT16;if(h||DJ(M)){let s=M.depthTexture;if(s&&s.isDepthTexture){if(s.type===1015)ZJ=J.DEPTH_COMPONENT32F;else if(s.type===1014)ZJ=J.DEPTH_COMPONENT24}let QJ=i(M);if(DJ(M))H.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,QJ,ZJ,M.width,M.height);else J.renderbufferStorageMultisample(J.RENDERBUFFER,QJ,ZJ,M.width,M.height)}else J.renderbufferStorage(J.RENDERBUFFER,ZJ,M.width,M.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.RENDERBUFFER,L)}else if(M.depthBuffer&&M.stencilBuffer){let ZJ=i(M);if(h&&DJ(M)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,ZJ,J.DEPTH24_STENCIL8,M.width,M.height);else if(DJ(M))H.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,ZJ,J.DEPTH24_STENCIL8,M.width,M.height);else J.renderbufferStorage(J.RENDERBUFFER,J.DEPTH_STENCIL,M.width,M.height);J.framebufferRenderbuffer(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.RENDERBUFFER,L)}else{let ZJ=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let s=0;s<ZJ.length;s++){let QJ=ZJ[s],TJ=X.convert(QJ.format,QJ.colorSpace),VJ=X.convert(QJ.type),IJ=I(QJ.internalFormat,TJ,VJ,QJ.colorSpace),CJ=i(M);if(h&&DJ(M)===!1)J.renderbufferStorageMultisample(J.RENDERBUFFER,CJ,IJ,M.width,M.height);else if(DJ(M))H.renderbufferStorageMultisampleEXT(J.RENDERBUFFER,CJ,IJ,M.width,M.height);else J.renderbufferStorage(J.RENDERBUFFER,IJ,M.width,M.height)}}J.bindRenderbuffer(J.RENDERBUFFER,null)}function LJ(L,M){if(M&&M.isWebGLCubeRenderTarget)throw Error("Depth Texture with cube render targets is not supported");if(Z.bindFramebuffer(J.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");if(!Q.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0;c(M.depthTexture,0);let ZJ=Q.get(M.depthTexture).__webglTexture,s=i(M);if(M.depthTexture.format===1026)if(DJ(M))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,ZJ,0,s);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_ATTACHMENT,J.TEXTURE_2D,ZJ,0);else if(M.depthTexture.format===1027)if(DJ(M))H.framebufferTexture2DMultisampleEXT(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,ZJ,0,s);else J.framebufferTexture2D(J.FRAMEBUFFER,J.DEPTH_STENCIL_ATTACHMENT,J.TEXTURE_2D,ZJ,0);else throw Error("Unknown depthTexture format")}function gJ(L){let M=Q.get(L),h=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!M.__autoAllocateDepthBuffer){if(h)throw Error("target.depthTexture not supported in Cube render targets");LJ(M.__webglFramebuffer,L)}else if(h){M.__webglDepthbuffer=[];for(let ZJ=0;ZJ<6;ZJ++)Z.bindFramebuffer(J.FRAMEBUFFER,M.__webglFramebuffer[ZJ]),M.__webglDepthbuffer[ZJ]=J.createRenderbuffer(),hJ(M.__webglDepthbuffer[ZJ],L,!1)}else Z.bindFramebuffer(J.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=J.createRenderbuffer(),hJ(M.__webglDepthbuffer,L,!1);Z.bindFramebuffer(J.FRAMEBUFFER,null)}function T(L,M,h){let ZJ=Q.get(L);if(M!==void 0)SJ(ZJ.__webglFramebuffer,L,L.texture,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,0);if(h!==void 0)gJ(L)}function HJ(L){let M=L.texture,h=Q.get(L),ZJ=Q.get(M);if(L.addEventListener("dispose",j),L.isWebGLMultipleRenderTargets!==!0){if(ZJ.__webglTexture===void 0)ZJ.__webglTexture=J.createTexture();ZJ.__version=M.version,Y.memory.textures++}let s=L.isWebGLCubeRenderTarget===!0,QJ=L.isWebGLMultipleRenderTargets===!0,TJ=E(L)||K;if(s){h.__webglFramebuffer=[];for(let VJ=0;VJ<6;VJ++)if(K&&M.mipmaps&&M.mipmaps.length>0){h.__webglFramebuffer[VJ]=[];for(let IJ=0;IJ<M.mipmaps.length;IJ++)h.__webglFramebuffer[VJ][IJ]=J.createFramebuffer()}else h.__webglFramebuffer[VJ]=J.createFramebuffer()}else{if(K&&M.mipmaps&&M.mipmaps.length>0){h.__webglFramebuffer=[];for(let VJ=0;VJ<M.mipmaps.length;VJ++)h.__webglFramebuffer[VJ]=J.createFramebuffer()}else h.__webglFramebuffer=J.createFramebuffer();if(QJ)if(W.drawBuffers){let VJ=L.texture;for(let IJ=0,CJ=VJ.length;IJ<CJ;IJ++){let bJ=Q.get(VJ[IJ]);if(bJ.__webglTexture===void 0)bJ.__webglTexture=J.createTexture(),Y.memory.textures++}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(K&&L.samples>0&&DJ(L)===!1){let VJ=QJ?M:[M];h.__webglMultisampledFramebuffer=J.createFramebuffer(),h.__webglColorRenderbuffer=[],Z.bindFramebuffer(J.FRAMEBUFFER,h.__webglMultisampledFramebuffer);for(let IJ=0;IJ<VJ.length;IJ++){let CJ=VJ[IJ];h.__webglColorRenderbuffer[IJ]=J.createRenderbuffer(),J.bindRenderbuffer(J.RENDERBUFFER,h.__webglColorRenderbuffer[IJ]);let bJ=X.convert(CJ.format,CJ.colorSpace),o=X.convert(CJ.type),S=I(CJ.internalFormat,bJ,o,CJ.colorSpace,L.isXRRenderTarget===!0),WJ=i(L);J.renderbufferStorageMultisample(J.RENDERBUFFER,WJ,S,L.width,L.height),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+IJ,J.RENDERBUFFER,h.__webglColorRenderbuffer[IJ])}if(J.bindRenderbuffer(J.RENDERBUFFER,null),L.depthBuffer)h.__webglDepthRenderbuffer=J.createRenderbuffer(),hJ(h.__webglDepthRenderbuffer,L,!0);Z.bindFramebuffer(J.FRAMEBUFFER,null)}}if(s){Z.bindTexture(J.TEXTURE_CUBE_MAP,ZJ.__webglTexture),JJ(J.TEXTURE_CUBE_MAP,M,TJ);for(let VJ=0;VJ<6;VJ++)if(K&&M.mipmaps&&M.mipmaps.length>0)for(let IJ=0;IJ<M.mipmaps.length;IJ++)SJ(h.__webglFramebuffer[VJ][IJ],L,M,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+VJ,IJ);else SJ(h.__webglFramebuffer[VJ],L,M,J.COLOR_ATTACHMENT0,J.TEXTURE_CUBE_MAP_POSITIVE_X+VJ,0);if(R(M,TJ))O(J.TEXTURE_CUBE_MAP);Z.unbindTexture()}else if(QJ){let VJ=L.texture;for(let IJ=0,CJ=VJ.length;IJ<CJ;IJ++){let bJ=VJ[IJ],o=Q.get(bJ);if(Z.bindTexture(J.TEXTURE_2D,o.__webglTexture),JJ(J.TEXTURE_2D,bJ,TJ),SJ(h.__webglFramebuffer,L,bJ,J.COLOR_ATTACHMENT0+IJ,J.TEXTURE_2D,0),R(bJ,TJ))O(J.TEXTURE_2D)}Z.unbindTexture()}else{let VJ=J.TEXTURE_2D;if(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)if(K)VJ=L.isWebGL3DRenderTarget?J.TEXTURE_3D:J.TEXTURE_2D_ARRAY;else console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.");if(Z.bindTexture(VJ,ZJ.__webglTexture),JJ(VJ,M,TJ),K&&M.mipmaps&&M.mipmaps.length>0)for(let IJ=0;IJ<M.mipmaps.length;IJ++)SJ(h.__webglFramebuffer[IJ],L,M,J.COLOR_ATTACHMENT0,VJ,IJ);else SJ(h.__webglFramebuffer,L,M,J.COLOR_ATTACHMENT0,VJ,0);if(R(M,TJ))O(VJ);Z.unbindTexture()}if(L.depthBuffer)gJ(L)}function r(L){let M=E(L)||K,h=L.isWebGLMultipleRenderTargets===!0?L.texture:[L.texture];for(let ZJ=0,s=h.length;ZJ<s;ZJ++){let QJ=h[ZJ];if(R(QJ,M)){let TJ=L.isWebGLCubeRenderTarget?J.TEXTURE_CUBE_MAP:J.TEXTURE_2D,VJ=Q.get(QJ).__webglTexture;Z.bindTexture(TJ,VJ),O(TJ),Z.unbindTexture()}}}function t(L){if(K&&L.samples>0&&DJ(L)===!1){let M=L.isWebGLMultipleRenderTargets?L.texture:[L.texture],h=L.width,ZJ=L.height,s=J.COLOR_BUFFER_BIT,QJ=[],TJ=L.stencilBuffer?J.DEPTH_STENCIL_ATTACHMENT:J.DEPTH_ATTACHMENT,VJ=Q.get(L),IJ=L.isWebGLMultipleRenderTargets===!0;if(IJ)for(let CJ=0;CJ<M.length;CJ++)Z.bindFramebuffer(J.FRAMEBUFFER,VJ.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+CJ,J.RENDERBUFFER,null),Z.bindFramebuffer(J.FRAMEBUFFER,VJ.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+CJ,J.TEXTURE_2D,null,0);Z.bindFramebuffer(J.READ_FRAMEBUFFER,VJ.__webglMultisampledFramebuffer),Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,VJ.__webglFramebuffer);for(let CJ=0;CJ<M.length;CJ++){if(QJ.push(J.COLOR_ATTACHMENT0+CJ),L.depthBuffer)QJ.push(TJ);let bJ=VJ.__ignoreDepthValues!==void 0?VJ.__ignoreDepthValues:!1;if(bJ===!1){if(L.depthBuffer)s|=J.DEPTH_BUFFER_BIT;if(L.stencilBuffer)s|=J.STENCIL_BUFFER_BIT}if(IJ)J.framebufferRenderbuffer(J.READ_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.RENDERBUFFER,VJ.__webglColorRenderbuffer[CJ]);if(bJ===!0)J.invalidateFramebuffer(J.READ_FRAMEBUFFER,[TJ]),J.invalidateFramebuffer(J.DRAW_FRAMEBUFFER,[TJ]);if(IJ){let o=Q.get(M[CJ]).__webglTexture;J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0,J.TEXTURE_2D,o,0)}if(J.blitFramebuffer(0,0,h,ZJ,0,0,h,ZJ,s,J.NEAREST),G)J.invalidateFramebuffer(J.READ_FRAMEBUFFER,QJ)}if(Z.bindFramebuffer(J.READ_FRAMEBUFFER,null),Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,null),IJ)for(let CJ=0;CJ<M.length;CJ++){Z.bindFramebuffer(J.FRAMEBUFFER,VJ.__webglMultisampledFramebuffer),J.framebufferRenderbuffer(J.FRAMEBUFFER,J.COLOR_ATTACHMENT0+CJ,J.RENDERBUFFER,VJ.__webglColorRenderbuffer[CJ]);let bJ=Q.get(M[CJ]).__webglTexture;Z.bindFramebuffer(J.FRAMEBUFFER,VJ.__webglFramebuffer),J.framebufferTexture2D(J.DRAW_FRAMEBUFFER,J.COLOR_ATTACHMENT0+CJ,J.TEXTURE_2D,bJ,0)}Z.bindFramebuffer(J.DRAW_FRAMEBUFFER,VJ.__webglMultisampledFramebuffer)}}function i(L){return Math.min(W.maxSamples,L.samples)}function DJ(L){let M=Q.get(L);return K&&L.samples>0&&$.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function MJ(L){let M=Y.render.frame;if(q.get(L)!==M)q.set(L,M),L.update()}function BJ(L,M){let{colorSpace:h,format:ZJ,type:s}=L;if(L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===1035)return M;if(h!=="srgb-linear"&&h!=="")if(J$.getTransfer(h)==="srgb"){if(K===!1)if($.has("EXT_sRGB")===!0&&ZJ===1023)L.format=1035,L.minFilter=1006,L.generateMipmaps=!1;else M=k9.sRGBToLinear(M);else if(ZJ!==1023||s!==1009)console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.")}else console.error("THREE.WebGLTextures: Unsupported texture color space:",h);return M}this.allocateTextureUnit=f,this.resetTextureUnits=XJ,this.setTexture2D=c,this.setTexture2DArray=$J,this.setTexture3D=d,this.setTextureCube=n,this.rebindTextures=T,this.setupRenderTarget=HJ,this.updateRenderTargetMipmap=r,this.updateMultisampleRenderTarget=t,this.setupDepthRenderbuffer=gJ,this.setupFrameBufferTexture=SJ,this.useMultisampledRTT=DJ}function zW(J,$,Z){let Q=Z.isWebGL2;function W(X,Y=""){let K,H=J$.getTransfer(Y);if(X===1009)return J.UNSIGNED_BYTE;if(X===1017)return J.UNSIGNED_SHORT_4_4_4_4;if(X===1018)return J.UNSIGNED_SHORT_5_5_5_1;if(X===1010)return J.BYTE;if(X===1011)return J.SHORT;if(X===1012)return J.UNSIGNED_SHORT;if(X===1013)return J.INT;if(X===1014)return J.UNSIGNED_INT;if(X===1015)return J.FLOAT;if(X===1016){if(Q)return J.HALF_FLOAT;if(K=$.get("OES_texture_half_float"),K!==null)return K.HALF_FLOAT_OES;else return null}if(X===1021)return J.ALPHA;if(X===1023)return J.RGBA;if(X===1024)return J.LUMINANCE;if(X===1025)return J.LUMINANCE_ALPHA;if(X===1026)return J.DEPTH_COMPONENT;if(X===1027)return J.DEPTH_STENCIL;if(X===1035)if(K=$.get("EXT_sRGB"),K!==null)return K.SRGB_ALPHA_EXT;else return null;if(X===1028)return J.RED;if(X===1029)return J.RED_INTEGER;if(X===1030)return J.RG;if(X===1031)return J.RG_INTEGER;if(X===1033)return J.RGBA_INTEGER;if(X===33776||X===33777||X===33778||X===33779)if(H==="srgb")if(K=$.get("WEBGL_compressed_texture_s3tc_srgb"),K!==null){if(X===33776)return K.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(X===33777)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(X===33778)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(X===33779)return K.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(K=$.get("WEBGL_compressed_texture_s3tc"),K!==null){if(X===33776)return K.COMPRESSED_RGB_S3TC_DXT1_EXT;if(X===33777)return K.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(X===33778)return K.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(X===33779)return K.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(X===35840||X===35841||X===35842||X===35843)if(K=$.get("WEBGL_compressed_texture_pvrtc"),K!==null){if(X===35840)return K.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(X===35841)return K.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(X===35842)return K.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(X===35843)return K.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(X===36196)if(K=$.get("WEBGL_compressed_texture_etc1"),K!==null)return K.COMPRESSED_RGB_ETC1_WEBGL;else return null;if(X===37492||X===37496)if(K=$.get("WEBGL_compressed_texture_etc"),K!==null){if(X===37492)return H==="srgb"?K.COMPRESSED_SRGB8_ETC2:K.COMPRESSED_RGB8_ETC2;if(X===37496)return H==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:K.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(X===37808||X===37809||X===37810||X===37811||X===37812||X===37813||X===37814||X===37815||X===37816||X===37817||X===37818||X===37819||X===37820||X===37821)if(K=$.get("WEBGL_compressed_texture_astc"),K!==null){if(X===37808)return H==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:K.COMPRESSED_RGBA_ASTC_4x4_KHR;if(X===37809)return H==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:K.COMPRESSED_RGBA_ASTC_5x4_KHR;if(X===37810)return H==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:K.COMPRESSED_RGBA_ASTC_5x5_KHR;if(X===37811)return H==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:K.COMPRESSED_RGBA_ASTC_6x5_KHR;if(X===37812)return H==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:K.COMPRESSED_RGBA_ASTC_6x6_KHR;if(X===37813)return H==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:K.COMPRESSED_RGBA_ASTC_8x5_KHR;if(X===37814)return H==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:K.COMPRESSED_RGBA_ASTC_8x6_KHR;if(X===37815)return H==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:K.COMPRESSED_RGBA_ASTC_8x8_KHR;if(X===37816)return H==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:K.COMPRESSED_RGBA_ASTC_10x5_KHR;if(X===37817)return H==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:K.COMPRESSED_RGBA_ASTC_10x6_KHR;if(X===37818)return H==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:K.COMPRESSED_RGBA_ASTC_10x8_KHR;if(X===37819)return H==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:K.COMPRESSED_RGBA_ASTC_10x10_KHR;if(X===37820)return H==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:K.COMPRESSED_RGBA_ASTC_12x10_KHR;if(X===37821)return H==="srgb"?K.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:K.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(X===36492||X===36494||X===36495)if(K=$.get("EXT_texture_compression_bptc"),K!==null){if(X===36492)return H==="srgb"?K.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:K.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(X===36494)return K.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(X===36495)return K.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(X===36283||X===36284||X===36285||X===36286)if(K=$.get("EXT_texture_compression_rgtc"),K!==null){if(X===36492)return K.COMPRESSED_RED_RGTC1_EXT;if(X===36284)return K.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(X===36285)return K.COMPRESSED_RED_GREEN_RGTC2_EXT;if(X===36286)return K.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;if(X===1020){if(Q)return J.UNSIGNED_INT_24_8;if(K=$.get("WEBGL_depth_texture"),K!==null)return K.UNSIGNED_INT_24_8_WEBGL;else return null}return J[X]!==void 0?J[X]:null}return{convert:W}}class M5 extends z${constructor(J=[]){super();this.isArrayCamera=!0,this.cameras=J}}class i8 extends tJ{constructor(){super();this.isGroup=!0,this.type="Group"}}var RV={type:"move"};class M9{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){if(this._hand===null)this._hand=new i8,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1};return this._hand}getTargetRaySpace(){if(this._targetRay===null)this._targetRay=new i8,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k;return this._targetRay}getGripSpace(){if(this._grip===null)this._grip=new i8,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k;return this._grip}dispatchEvent(J){if(this._targetRay!==null)this._targetRay.dispatchEvent(J);if(this._grip!==null)this._grip.dispatchEvent(J);if(this._hand!==null)this._hand.dispatchEvent(J);return this}connect(J){if(J&&J.hand){let $=this._hand;if($)for(let Z of J.hand.values())this._getHandJoint($,Z)}return this.dispatchEvent({type:"connected",data:J}),this}disconnect(J){if(this.dispatchEvent({type:"disconnected",data:J}),this._targetRay!==null)this._targetRay.visible=!1;if(this._grip!==null)this._grip.visible=!1;if(this._hand!==null)this._hand.visible=!1;return this}update(J,$,Z){let Q=null,W=null,X=null,Y=this._targetRay,K=this._grip,H=this._hand;if(J&&$.session.visibilityState!=="visible-blurred"){if(H&&J.hand){X=!0;for(let _ of J.hand.values()){let D=$.getJointPose(_,Z),E=this._getHandJoint(H,_);if(D!==null)E.matrix.fromArray(D.transform.matrix),E.matrix.decompose(E.position,E.rotation,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=D.radius;E.visible=D!==null}let G=H.joints["index-finger-tip"],q=H.joints["thumb-tip"],U=G.position.distanceTo(q.position),V=0.02,F=0.005;if(H.inputState.pinching&&U>V+F)H.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:J.handedness,target:this});else if(!H.inputState.pinching&&U<=V-F)H.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:J.handedness,target:this})}else if(K!==null&&J.gripSpace){if(W=$.getPose(J.gripSpace,Z),W!==null){if(K.matrix.fromArray(W.transform.matrix),K.matrix.decompose(K.position,K.rotation,K.scale),K.matrixWorldNeedsUpdate=!0,W.linearVelocity)K.hasLinearVelocity=!0,K.linearVelocity.copy(W.linearVelocity);else K.hasLinearVelocity=!1;if(W.angularVelocity)K.hasAngularVelocity=!0,K.angularVelocity.copy(W.angularVelocity);else K.hasAngularVelocity=!1}}if(Y!==null){if(Q=$.getPose(J.targetRaySpace,Z),Q===null&&W!==null)Q=W;if(Q!==null){if(Y.matrix.fromArray(Q.transform.matrix),Y.matrix.decompose(Y.position,Y.rotation,Y.scale),Y.matrixWorldNeedsUpdate=!0,Q.linearVelocity)Y.hasLinearVelocity=!0,Y.linearVelocity.copy(Q.linearVelocity);else Y.hasLinearVelocity=!1;if(Q.angularVelocity)Y.hasAngularVelocity=!0,Y.angularVelocity.copy(Q.angularVelocity);else Y.hasAngularVelocity=!1;this.dispatchEvent(RV)}}}if(Y!==null)Y.visible=Q!==null;if(K!==null)K.visible=W!==null;if(H!==null)H.visible=X!==null;return this}_getHandJoint(J,$){if(J.joints[$.jointName]===void 0){let Z=new i8;Z.matrixAutoUpdate=!1,Z.visible=!1,J.joints[$.jointName]=Z,J.add(Z)}return J.joints[$.jointName]}}class BW extends c${constructor(J,$){super();let Z=this,Q=null,W=1,X=null,Y="local-floor",K=1,H=null,G=null,q=null,U=null,V=null,F=null,_=$.getContextAttributes(),D=null,E=null,N=[],R=[],O=new l,I=null,A=new z$;A.layers.enable(1),A.viewport=new Q$;let B=new z$;B.layers.enable(2),B.viewport=new Q$;let P=[A,B],j=new M5;j.layers.enable(1),j.layers.enable(2);let z=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(v){let JJ=N[v];if(JJ===void 0)JJ=new M9,N[v]=JJ;return JJ.getTargetRaySpace()},this.getControllerGrip=function(v){let JJ=N[v];if(JJ===void 0)JJ=new M9,N[v]=JJ;return JJ.getGripSpace()},this.getHand=function(v){let JJ=N[v];if(JJ===void 0)JJ=new M9,N[v]=JJ;return JJ.getHandSpace()};function b(v){let JJ=R.indexOf(v.inputSource);if(JJ===-1)return;let EJ=N[JJ];if(EJ!==void 0)EJ.update(v.inputSource,v.frame,H||X),EJ.dispatchEvent({type:v.type,data:v.inputSource})}function a(){Q.removeEventListener("select",b),Q.removeEventListener("selectstart",b),Q.removeEventListener("selectend",b),Q.removeEventListener("squeeze",b),Q.removeEventListener("squeezestart",b),Q.removeEventListener("squeezeend",b),Q.removeEventListener("end",a),Q.removeEventListener("inputsourceschange",XJ);for(let v=0;v<N.length;v++){let JJ=R[v];if(JJ===null)continue;R[v]=null,N[v].disconnect(JJ)}z=null,C=null,J.setRenderTarget(D),V=null,U=null,q=null,Q=null,E=null,YJ.stop(),Z.isPresenting=!1,J.setPixelRatio(I),J.setSize(O.width,O.height,!1),Z.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(v){if(W=v,Z.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(v){if(Y=v,Z.isPresenting===!0)console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return H||X},this.setReferenceSpace=function(v){H=v},this.getBaseLayer=function(){return U!==null?U:V},this.getBinding=function(){return q},this.getFrame=function(){return F},this.getSession=function(){return Q},this.setSession=async function(v){if(Q=v,Q!==null){if(D=J.getRenderTarget(),Q.addEventListener("select",b),Q.addEventListener("selectstart",b),Q.addEventListener("selectend",b),Q.addEventListener("squeeze",b),Q.addEventListener("squeezestart",b),Q.addEventListener("squeezeend",b),Q.addEventListener("end",a),Q.addEventListener("inputsourceschange",XJ),_.xrCompatible!==!0)await $.makeXRCompatible();if(I=J.getPixelRatio(),J.getSize(O),Q.renderState.layers===void 0||J.capabilities.isWebGL2===!1){let JJ={antialias:Q.renderState.layers===void 0?_.antialias:!0,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:W};V=new XRWebGLLayer(Q,$,JJ),Q.updateRenderState({baseLayer:V}),J.setPixelRatio(1),J.setSize(V.framebufferWidth,V.framebufferHeight,!1),E=new I$(V.framebufferWidth,V.framebufferHeight,{format:1023,type:1009,colorSpace:J.outputColorSpace,stencilBuffer:_.stencil})}else{let JJ=null,EJ=null,RJ=null;if(_.depth)RJ=_.stencil?$.DEPTH24_STENCIL8:$.DEPTH_COMPONENT24,JJ=_.stencil?1027:1026,EJ=_.stencil?1020:1014;let kJ={colorFormat:$.RGBA8,depthFormat:RJ,scaleFactor:W};q=new XRWebGLBinding(Q,$),U=q.createProjectionLayer(kJ),Q.updateRenderState({layers:[U]}),J.setPixelRatio(1),J.setSize(U.textureWidth,U.textureHeight,!1),E=new I$(U.textureWidth,U.textureHeight,{format:1023,type:1009,depthTexture:new P9(U.textureWidth,U.textureHeight,EJ,void 0,void 0,void 0,void 0,void 0,void 0,JJ),stencilBuffer:_.stencil,colorSpace:J.outputColorSpace,samples:_.antialias?4:0});let SJ=J.properties.get(E);SJ.__ignoreDepthValues=U.ignoreDepthValues}E.isXRRenderTarget=!0,this.setFoveation(K),H=null,X=await Q.requestReferenceSpace(Y),YJ.setContext(Q),YJ.start(),Z.isPresenting=!0,Z.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(Q!==null)return Q.environmentBlendMode};function XJ(v){for(let JJ=0;JJ<v.removed.length;JJ++){let EJ=v.removed[JJ],RJ=R.indexOf(EJ);if(RJ>=0)R[RJ]=null,N[RJ].disconnect(EJ)}for(let JJ=0;JJ<v.added.length;JJ++){let EJ=v.added[JJ],RJ=R.indexOf(EJ);if(RJ===-1){for(let SJ=0;SJ<N.length;SJ++)if(SJ>=R.length){R.push(EJ),RJ=SJ;break}else if(R[SJ]===null){R[SJ]=EJ,RJ=SJ;break}if(RJ===-1)break}let kJ=N[RJ];if(kJ)kJ.connect(EJ)}}let f=new k,g=new k;function c(v,JJ,EJ){f.setFromMatrixPosition(JJ.matrixWorld),g.setFromMatrixPosition(EJ.matrixWorld);let RJ=f.distanceTo(g),kJ=JJ.projectionMatrix.elements,SJ=EJ.projectionMatrix.elements,hJ=kJ[14]/(kJ[10]-1),LJ=kJ[14]/(kJ[10]+1),gJ=(kJ[9]+1)/kJ[5],T=(kJ[9]-1)/kJ[5],HJ=(kJ[8]-1)/kJ[0],r=(SJ[8]+1)/SJ[0],t=hJ*HJ,i=hJ*r,DJ=RJ/(-HJ+r),MJ=DJ*-HJ;JJ.matrixWorld.decompose(v.position,v.quaternion,v.scale),v.translateX(MJ),v.translateZ(DJ),v.matrixWorld.compose(v.position,v.quaternion,v.scale),v.matrixWorldInverse.copy(v.matrixWorld).invert();let BJ=hJ+DJ,L=LJ+DJ,M=t-MJ,h=i+(RJ-MJ),ZJ=gJ*LJ/L*BJ,s=T*LJ/L*BJ;v.projectionMatrix.makePerspective(M,h,ZJ,s,BJ,L),v.projectionMatrixInverse.copy(v.projectionMatrix).invert()}function $J(v,JJ){if(JJ===null)v.matrixWorld.copy(v.matrix);else v.matrixWorld.multiplyMatrices(JJ.matrixWorld,v.matrix);v.matrixWorldInverse.copy(v.matrixWorld).invert()}this.updateCamera=function(v){if(Q===null)return;if(j.near=B.near=A.near=v.near,j.far=B.far=A.far=v.far,z!==j.near||C!==j.far)Q.updateRenderState({depthNear:j.near,depthFar:j.far}),z=j.near,C=j.far;let JJ=v.parent,EJ=j.cameras;$J(j,JJ);for(let RJ=0;RJ<EJ.length;RJ++)$J(EJ[RJ],JJ);if(EJ.length===2)c(j,A,B);else j.projectionMatrix.copy(A.projectionMatrix);d(v,j,JJ)};function d(v,JJ,EJ){if(EJ===null)v.matrix.copy(JJ.matrixWorld);else v.matrix.copy(EJ.matrixWorld),v.matrix.invert(),v.matrix.multiply(JJ.matrixWorld);if(v.matrix.decompose(v.position,v.quaternion,v.scale),v.updateMatrixWorld(!0),v.projectionMatrix.copy(JJ.projectionMatrix),v.projectionMatrixInverse.copy(JJ.projectionMatrixInverse),v.isPerspectiveCamera)v.fov=S0*2*Math.atan(1/v.projectionMatrix.elements[5]),v.zoom=1}this.getCamera=function(){return j},this.getFoveation=function(){if(U===null&&V===null)return;return K},this.setFoveation=function(v){if(K=v,U!==null)U.fixedFoveation=v;if(V!==null&&V.fixedFoveation!==void 0)V.fixedFoveation=v};let n=null;function e(v,JJ){if(G=JJ.getViewerPose(H||X),F=JJ,G!==null){let EJ=G.views;if(V!==null)J.setRenderTargetFramebuffer(E,V.framebuffer),J.setRenderTarget(E);let RJ=!1;if(EJ.length!==j.cameras.length)j.cameras.length=0,RJ=!0;for(let kJ=0;kJ<EJ.length;kJ++){let SJ=EJ[kJ],hJ=null;if(V!==null)hJ=V.getViewport(SJ);else{let gJ=q.getViewSubImage(U,SJ);if(hJ=gJ.viewport,kJ===0)J.setRenderTargetTextures(E,gJ.colorTexture,U.ignoreDepthValues?void 0:gJ.depthStencilTexture),J.setRenderTarget(E)}let LJ=P[kJ];if(LJ===void 0)LJ=new z$,LJ.layers.enable(kJ),LJ.viewport=new Q$,P[kJ]=LJ;if(LJ.matrix.fromArray(SJ.transform.matrix),LJ.matrix.decompose(LJ.position,LJ.quaternion,LJ.scale),LJ.projectionMatrix.fromArray(SJ.projectionMatrix),LJ.projectionMatrixInverse.copy(LJ.projectionMatrix).invert(),LJ.viewport.set(hJ.x,hJ.y,hJ.width,hJ.height),kJ===0)j.matrix.copy(LJ.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale);if(RJ===!0)j.cameras.push(LJ)}}for(let EJ=0;EJ<N.length;EJ++){let RJ=R[EJ],kJ=N[EJ];if(RJ!==null&&kJ!==void 0)kJ.update(RJ,JJ,H||X)}if(n)n(v,JJ);if(JJ.detectedPlanes)Z.dispatchEvent({type:"planesdetected",data:JJ});F=null}let YJ=new qW;YJ.setAnimationLoop(e),this.setAnimationLoop=function(v){n=v},this.dispose=function(){}}}function OV(J,$){function Z(E,N){if(E.matrixAutoUpdate===!0)E.updateMatrix();N.value.copy(E.matrix)}function Q(E,N){if(N.color.getRGB(E.fogColor.value,GW(J)),N.isFog)E.fogNear.value=N.near,E.fogFar.value=N.far;else if(N.isFogExp2)E.fogDensity.value=N.density}function W(E,N,R,O,I){if(N.isMeshBasicMaterial)X(E,N);else if(N.isMeshLambertMaterial)X(E,N);else if(N.isMeshToonMaterial)X(E,N),U(E,N);else if(N.isMeshPhongMaterial)X(E,N),q(E,N);else if(N.isMeshStandardMaterial){if(X(E,N),V(E,N),N.isMeshPhysicalMaterial)F(E,N,I)}else if(N.isMeshMatcapMaterial)X(E,N),_(E,N);else if(N.isMeshDepthMaterial)X(E,N);else if(N.isMeshDistanceMaterial)X(E,N),D(E,N);else if(N.isMeshNormalMaterial)X(E,N);else if(N.isLineBasicMaterial){if(Y(E,N),N.isLineDashedMaterial)K(E,N)}else if(N.isPointsMaterial)H(E,N,R,O);else if(N.isSpriteMaterial)G(E,N);else if(N.isShadowMaterial)E.color.value.copy(N.color),E.opacity.value=N.opacity;else if(N.isShaderMaterial)N.uniformsNeedUpdate=!1}function X(E,N){if(E.opacity.value=N.opacity,N.color)E.diffuse.value.copy(N.color);if(N.emissive)E.emissive.value.copy(N.emissive).multiplyScalar(N.emissiveIntensity);if(N.map)E.map.value=N.map,Z(N.map,E.mapTransform);if(N.alphaMap)E.alphaMap.value=N.alphaMap,Z(N.alphaMap,E.alphaMapTransform);if(N.bumpMap){if(E.bumpMap.value=N.bumpMap,Z(N.bumpMap,E.bumpMapTransform),E.bumpScale.value=N.bumpScale,N.side===1)E.bumpScale.value*=-1}if(N.normalMap){if(E.normalMap.value=N.normalMap,Z(N.normalMap,E.normalMapTransform),E.normalScale.value.copy(N.normalScale),N.side===1)E.normalScale.value.negate()}if(N.displacementMap)E.displacementMap.value=N.displacementMap,Z(N.displacementMap,E.displacementMapTransform),E.displacementScale.value=N.displacementScale,E.displacementBias.value=N.displacementBias;if(N.emissiveMap)E.emissiveMap.value=N.emissiveMap,Z(N.emissiveMap,E.emissiveMapTransform);if(N.specularMap)E.specularMap.value=N.specularMap,Z(N.specularMap,E.specularMapTransform);if(N.alphaTest>0)E.alphaTest.value=N.alphaTest;let R=$.get(N).envMap;if(R)E.envMap.value=R,E.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,E.reflectivity.value=N.reflectivity,E.ior.value=N.ior,E.refractionRatio.value=N.refractionRatio;if(N.lightMap){E.lightMap.value=N.lightMap;let O=J._useLegacyLights===!0?Math.PI:1;E.lightMapIntensity.value=N.lightMapIntensity*O,Z(N.lightMap,E.lightMapTransform)}if(N.aoMap)E.aoMap.value=N.aoMap,E.aoMapIntensity.value=N.aoMapIntensity,Z(N.aoMap,E.aoMapTransform)}function Y(E,N){if(E.diffuse.value.copy(N.color),E.opacity.value=N.opacity,N.map)E.map.value=N.map,Z(N.map,E.mapTransform)}function K(E,N){E.dashSize.value=N.dashSize,E.totalSize.value=N.dashSize+N.gapSize,E.scale.value=N.scale}function H(E,N,R,O){if(E.diffuse.value.copy(N.color),E.opacity.value=N.opacity,E.size.value=N.size*R,E.scale.value=O*0.5,N.map)E.map.value=N.map,Z(N.map,E.uvTransform);if(N.alphaMap)E.alphaMap.value=N.alphaMap,Z(N.alphaMap,E.alphaMapTransform);if(N.alphaTest>0)E.alphaTest.value=N.alphaTest}function G(E,N){if(E.diffuse.value.copy(N.color),E.opacity.value=N.opacity,E.rotation.value=N.rotation,N.map)E.map.value=N.map,Z(N.map,E.mapTransform);if(N.alphaMap)E.alphaMap.value=N.alphaMap,Z(N.alphaMap,E.alphaMapTransform);if(N.alphaTest>0)E.alphaTest.value=N.alphaTest}function q(E,N){E.specular.value.copy(N.specular),E.shininess.value=Math.max(N.shininess,0.0001)}function U(E,N){if(N.gradientMap)E.gradientMap.value=N.gradientMap}function V(E,N){if(E.metalness.value=N.metalness,N.metalnessMap)E.metalnessMap.value=N.metalnessMap,Z(N.metalnessMap,E.metalnessMapTransform);if(E.roughness.value=N.roughness,N.roughnessMap)E.roughnessMap.value=N.roughnessMap,Z(N.roughnessMap,E.roughnessMapTransform);if($.get(N).envMap)E.envMapIntensity.value=N.envMapIntensity}function F(E,N,R){if(E.ior.value=N.ior,N.sheen>0){if(E.sheenColor.value.copy(N.sheenColor).multiplyScalar(N.sheen),E.sheenRoughness.value=N.sheenRoughness,N.sheenColorMap)E.sheenColorMap.value=N.sheenColorMap,Z(N.sheenColorMap,E.sheenColorMapTransform);if(N.sheenRoughnessMap)E.sheenRoughnessMap.value=N.sheenRoughnessMap,Z(N.sheenRoughnessMap,E.sheenRoughnessMapTransform)}if(N.clearcoat>0){if(E.clearcoat.value=N.clearcoat,E.clearcoatRoughness.value=N.clearcoatRoughness,N.clearcoatMap)E.clearcoatMap.value=N.clearcoatMap,Z(N.clearcoatMap,E.clearcoatMapTransform);if(N.clearcoatRoughnessMap)E.clearcoatRoughnessMap.value=N.clearcoatRoughnessMap,Z(N.clearcoatRoughnessMap,E.clearcoatRoughnessMapTransform);if(N.clearcoatNormalMap){if(E.clearcoatNormalMap.value=N.clearcoatNormalMap,Z(N.clearcoatNormalMap,E.clearcoatNormalMapTransform),E.clearcoatNormalScale.value.copy(N.clearcoatNormalScale),N.side===1)E.clearcoatNormalScale.value.negate()}}if(N.iridescence>0){if(E.iridescence.value=N.iridescence,E.iridescenceIOR.value=N.iridescenceIOR,E.iridescenceThicknessMinimum.value=N.iridescenceThicknessRange[0],E.iridescenceThicknessMaximum.value=N.iridescenceThicknessRange[1],N.iridescenceMap)E.iridescenceMap.value=N.iridescenceMap,Z(N.iridescenceMap,E.iridescenceMapTransform);if(N.iridescenceThicknessMap)E.iridescenceThicknessMap.value=N.iridescenceThicknessMap,Z(N.iridescenceThicknessMap,E.iridescenceThicknessMapTransform)}if(N.transmission>0){if(E.transmission.value=N.transmission,E.transmissionSamplerMap.value=R.texture,E.transmissionSamplerSize.value.set(R.width,R.height),N.transmissionMap)E.transmissionMap.value=N.transmissionMap,Z(N.transmissionMap,E.transmissionMapTransform);if(E.thickness.value=N.thickness,N.thicknessMap)E.thicknessMap.value=N.thicknessMap,Z(N.thicknessMap,E.thicknessMapTransform);E.attenuationDistance.value=N.attenuationDistance,E.attenuationColor.value.copy(N.attenuationColor)}if(N.anisotropy>0){if(E.anisotropyVector.value.set(N.anisotropy*Math.cos(N.anisotropyRotation),N.anisotropy*Math.sin(N.anisotropyRotation)),N.anisotropyMap)E.anisotropyMap.value=N.anisotropyMap,Z(N.anisotropyMap,E.anisotropyMapTransform)}if(E.specularIntensity.value=N.specularIntensity,E.specularColor.value.copy(N.specularColor),N.specularColorMap)E.specularColorMap.value=N.specularColorMap,Z(N.specularColorMap,E.specularColorMapTransform);if(N.specularIntensityMap)E.specularIntensityMap.value=N.specularIntensityMap,Z(N.specularIntensityMap,E.specularIntensityMapTransform)}function _(E,N){if(N.matcap)E.matcap.value=N.matcap}function D(E,N){let R=$.get(N).light;E.referencePosition.value.setFromMatrixPosition(R.matrixWorld),E.nearDistance.value=R.shadow.camera.near,E.farDistance.value=R.shadow.camera.far}return{refreshFogUniforms:Q,refreshMaterialUniforms:W}}function MV(J,$,Z,Q){let W={},X={},Y=[],K=Z.isWebGL2?J.getParameter(J.MAX_UNIFORM_BUFFER_BINDINGS):0;function H(R,O){let I=O.program;Q.uniformBlockBinding(R,I)}function G(R,O){let I=W[R.id];if(I===void 0)_(R),I=q(R),W[R.id]=I,R.addEventListener("dispose",E);let A=O.program;Q.updateUBOMapping(R,A);let B=$.render.frame;if(X[R.id]!==B)V(R),X[R.id]=B}function q(R){let O=U();R.__bindingPointIndex=O;let I=J.createBuffer(),A=R.__size,B=R.usage;return J.bindBuffer(J.UNIFORM_BUFFER,I),J.bufferData(J.UNIFORM_BUFFER,A,B),J.bindBuffer(J.UNIFORM_BUFFER,null),J.bindBufferBase(J.UNIFORM_BUFFER,O,I),I}function U(){for(let R=0;R<K;R++)if(Y.indexOf(R)===-1)return Y.push(R),R;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function V(R){let O=W[R.id],I=R.uniforms,A=R.__cache;J.bindBuffer(J.UNIFORM_BUFFER,O);for(let B=0,P=I.length;B<P;B++){let j=Array.isArray(I[B])?I[B]:[I[B]];for(let z=0,C=j.length;z<C;z++){let b=j[z];if(F(b,B,z,A)===!0){let a=b.__offset,XJ=Array.isArray(b.value)?b.value:[b.value],f=0;for(let g=0;g<XJ.length;g++){let c=XJ[g],$J=D(c);if(typeof c==="number"||typeof c==="boolean")b.__data[0]=c,J.bufferSubData(J.UNIFORM_BUFFER,a+f,b.__data);else if(c.isMatrix3)b.__data[0]=c.elements[0],b.__data[1]=c.elements[1],b.__data[2]=c.elements[2],b.__data[3]=0,b.__data[4]=c.elements[3],b.__data[5]=c.elements[4],b.__data[6]=c.elements[5],b.__data[7]=0,b.__data[8]=c.elements[6],b.__data[9]=c.elements[7],b.__data[10]=c.elements[8],b.__data[11]=0;else c.toArray(b.__data,f),f+=$J.storage/Float32Array.BYTES_PER_ELEMENT}J.bufferSubData(J.UNIFORM_BUFFER,a,b.__data)}}}J.bindBuffer(J.UNIFORM_BUFFER,null)}function F(R,O,I,A){let B=R.value,P=O+"_"+I;if(A[P]===void 0){if(typeof B==="number"||typeof B==="boolean")A[P]=B;else A[P]=B.clone();return!0}else{let j=A[P];if(typeof B==="number"||typeof B==="boolean"){if(j!==B)return A[P]=B,!0}else if(j.equals(B)===!1)return j.copy(B),!0}return!1}function _(R){let O=R.uniforms,I=0,A=16;for(let P=0,j=O.length;P<j;P++){let z=Array.isArray(O[P])?O[P]:[O[P]];for(let C=0,b=z.length;C<b;C++){let a=z[C],XJ=Array.isArray(a.value)?a.value:[a.value];for(let f=0,g=XJ.length;f<g;f++){let c=XJ[f],$J=D(c),d=I%A;if(d!==0&&A-d<$J.boundary)I+=A-d;a.__data=new Float32Array($J.storage/Float32Array.BYTES_PER_ELEMENT),a.__offset=I,I+=$J.storage}}}let B=I%A;if(B>0)I+=A-B;return R.__size=I,R.__cache={},this}function D(R){let O={boundary:0,storage:0};if(typeof R==="number"||typeof R==="boolean")O.boundary=4,O.storage=4;else if(R.isVector2)O.boundary=8,O.storage=8;else if(R.isVector3||R.isColor)O.boundary=16,O.storage=12;else if(R.isVector4)O.boundary=16,O.storage=16;else if(R.isMatrix3)O.boundary=48,O.storage=48;else if(R.isMatrix4)O.boundary=64,O.storage=64;else if(R.isTexture)console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.");else console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",R);return O}function E(R){let O=R.target;O.removeEventListener("dispose",E);let I=Y.indexOf(O.__bindingPointIndex);Y.splice(I,1),J.deleteBuffer(W[O.id]),delete W[O.id],delete X[O.id]}function N(){for(let R in W)J.deleteBuffer(W[R]);Y=[],W={},X={}}return{bind:H,update:G,dispose:N}}class z5{constructor(J={}){let{canvas:$=rQ(),context:Z=null,depth:Q=!0,stencil:W=!0,alpha:X=!1,antialias:Y=!1,premultipliedAlpha:K=!0,preserveDrawingBuffer:H=!1,powerPreference:G="default",failIfMajorPerformanceCaveat:q=!1}=J;this.isWebGLRenderer=!0;let U;if(Z!==null)U=Z.getContextAttributes().alpha;else U=X;let V=new Uint32Array(4),F=new Int32Array(4),_=null,D=null,E=[],N=[];this.domElement=$,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace="srgb",this._useLegacyLights=!1,this.toneMapping=0,this.toneMappingExposure=1;let R=this,O=!1,I=0,A=0,B=null,P=-1,j=null,z=new Q$,C=new Q$,b=null,a=new NJ(0),XJ=0,f=$.width,g=$.height,c=1,$J=null,d=null,n=new Q$(0,0,f,g),e=new Q$(0,0,f,g),YJ=!1,v=new g0,JJ=!1,EJ=!1,RJ=null,kJ=new jJ,SJ=new l,hJ=new k,LJ={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function gJ(){return B===null?c:1}let T=Z;function HJ(w,x){for(let m=0;m<w.length;m++){let u=w[m],p=$.getContext(u,x);if(p!==null)return p}return null}try{let w={alpha:!0,depth:Q,stencil:W,antialias:Y,premultipliedAlpha:K,preserveDrawingBuffer:H,powerPreference:G,failIfMajorPerformanceCaveat:q};if("setAttribute"in $)$.setAttribute("data-engine","three.js r160");if($.addEventListener("webglcontextlost",Z$,!1),$.addEventListener("webglcontextrestored",qJ,!1),$.addEventListener("webglcontextcreationerror",y,!1),T===null){let x=["webgl2","webgl","experimental-webgl"];if(R.isWebGL1Renderer===!0)x.shift();if(T=HJ(x,w),T===null)if(HJ(x))throw Error("Error creating WebGL context with your selected attributes.");else throw Error("Error creating WebGL context.")}if(typeof WebGLRenderingContext<"u"&&T instanceof WebGLRenderingContext)console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163.");if(T.getShaderPrecisionFormat===void 0)T.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let r,t,i,DJ,MJ,BJ,L,M,h,ZJ,s,QJ,TJ,VJ,IJ,CJ,bJ,o,S,WJ,OJ,KJ,_J,xJ;function cJ(){r=new pU(T),t=new jU(T,r,J),r.init(t),KJ=new zW(T,r,t),i=new _V(T,r,t),DJ=new lU(T),MJ=new WV,BJ=new DV(T,r,i,MJ,t,KJ,DJ),L=new xU(R),M=new gU(R),h=new rH(T,t),_J=new fU(T,r,h,t),ZJ=new mU(T,h,DJ,_J),s=new sU(T,ZJ,h,DJ),S=new nU(T,t,BJ),CJ=new bU(MJ),QJ=new QV(R,L,M,r,t,_J,CJ),TJ=new OV(R,MJ),VJ=new YV,IJ=new VV(r,t),o=new SU(R,L,M,i,s,U,K),bJ=new EV(R,s,t),xJ=new MV(T,DJ,t,i),WJ=new yU(T,r,DJ,t),OJ=new uU(T,r,DJ,t),DJ.programs=QJ.programs,R.capabilities=t,R.extensions=r,R.properties=MJ,R.renderLists=VJ,R.shadowMap=bJ,R.state=i,R.info=DJ}cJ();let oJ=new BW(R,T);this.xr=oJ,this.getContext=function(){return T},this.getContextAttributes=function(){return T.getContextAttributes()},this.forceContextLoss=function(){let w=r.get("WEBGL_lose_context");if(w)w.loseContext()},this.forceContextRestore=function(){let w=r.get("WEBGL_lose_context");if(w)w.restoreContext()},this.getPixelRatio=function(){return c},this.setPixelRatio=function(w){if(w===void 0)return;c=w,this.setSize(f,g,!1)},this.getSize=function(w){return w.set(f,g)},this.setSize=function(w,x,m=!0){if(oJ.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}if(f=w,g=x,$.width=Math.floor(w*c),$.height=Math.floor(x*c),m===!0)$.style.width=w+"px",$.style.height=x+"px";this.setViewport(0,0,w,x)},this.getDrawingBufferSize=function(w){return w.set(f*c,g*c).floor()},this.setDrawingBufferSize=function(w,x,m){f=w,g=x,c=m,$.width=Math.floor(w*m),$.height=Math.floor(x*m),this.setViewport(0,0,w,x)},this.getCurrentViewport=function(w){return w.copy(z)},this.getViewport=function(w){return w.copy(n)},this.setViewport=function(w,x,m,u){if(w.isVector4)n.set(w.x,w.y,w.z,w.w);else n.set(w,x,m,u);i.viewport(z.copy(n).multiplyScalar(c).floor())},this.getScissor=function(w){return w.copy(e)},this.setScissor=function(w,x,m,u){if(w.isVector4)e.set(w.x,w.y,w.z,w.w);else e.set(w,x,m,u);i.scissor(C.copy(e).multiplyScalar(c).floor())},this.getScissorTest=function(){return YJ},this.setScissorTest=function(w){i.setScissorTest(YJ=w)},this.setOpaqueSort=function(w){$J=w},this.setTransparentSort=function(w){d=w},this.getClearColor=function(w){return w.copy(o.getClearColor())},this.setClearColor=function(){o.setClearColor.apply(o,arguments)},this.getClearAlpha=function(){return o.getClearAlpha()},this.setClearAlpha=function(){o.setClearAlpha.apply(o,arguments)},this.clear=function(w=!0,x=!0,m=!0){let u=0;if(w){let p=!1;if(B!==null){let zJ=B.texture.format;p=zJ===1033||zJ===1031||zJ===1029}if(p){let zJ=B.texture.type,PJ=zJ===1009||zJ===1014||zJ===1012||zJ===1020||zJ===1017||zJ===1018,yJ=o.getClearColor(),vJ=o.getClearAlpha(),sJ=yJ.r,pJ=yJ.g,uJ=yJ.b;if(PJ)V[0]=sJ,V[1]=pJ,V[2]=uJ,V[3]=vJ,T.clearBufferuiv(T.COLOR,0,V);else F[0]=sJ,F[1]=pJ,F[2]=uJ,F[3]=vJ,T.clearBufferiv(T.COLOR,0,F)}else u|=T.COLOR_BUFFER_BIT}if(x)u|=T.DEPTH_BUFFER_BIT;if(m)u|=T.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295);T.clear(u)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){if($.removeEventListener("webglcontextlost",Z$,!1),$.removeEventListener("webglcontextrestored",qJ,!1),$.removeEventListener("webglcontextcreationerror",y,!1),VJ.dispose(),IJ.dispose(),MJ.dispose(),L.dispose(),M.dispose(),s.dispose(),_J.dispose(),xJ.dispose(),QJ.dispose(),oJ.dispose(),oJ.removeEventListener("sessionstart",E$),oJ.removeEventListener("sessionend",f$),RJ)RJ.dispose(),RJ=null;eJ.stop()};function Z$(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function qJ(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;let w=DJ.autoReset,x=bJ.enabled,m=bJ.autoUpdate,u=bJ.needsUpdate,p=bJ.type;cJ(),DJ.autoReset=w,bJ.enabled=x,bJ.autoUpdate=m,bJ.needsUpdate=u,bJ.type=p}function y(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function GJ(w){let x=w.target;x.removeEventListener("dispose",GJ),FJ(x)}function FJ(w){fJ(w),MJ.remove(w)}function fJ(w){let x=MJ.get(w).programs;if(x!==void 0){if(x.forEach(function(m){QJ.releaseProgram(m)}),w.isShaderMaterial)QJ.releaseShaderCache(w)}}this.renderBufferDirect=function(w,x,m,u,p,zJ){if(x===null)x=LJ;let PJ=p.isMesh&&p.matrixWorld.determinant()<0,yJ=bX(w,x,m,u,p);i.setMaterial(u,PJ);let vJ=m.index,sJ=1;if(u.wireframe===!0){if(vJ=ZJ.getWireframeAttribute(m),vJ===void 0)return;sJ=2}let pJ=m.drawRange,uJ=m.attributes.position,U$=pJ.start*sJ,g$=(pJ.start+pJ.count)*sJ;if(zJ!==null)U$=Math.max(U$,zJ.start*sJ),g$=Math.min(g$,(zJ.start+zJ.count)*sJ);if(vJ!==null)U$=Math.max(U$,0),g$=Math.min(g$,vJ.count);else if(uJ!==void 0&&uJ!==null)U$=Math.max(U$,0),g$=Math.min(g$,uJ.count);let O$=g$-U$;if(O$<0||O$===1/0)return;_J.setup(p,u,yJ,m,vJ);let Y8,X$=WJ;if(vJ!==null)Y8=h.get(vJ),X$=OJ,X$.setIndex(Y8);if(p.isMesh)if(u.wireframe===!0)i.setLineWidth(u.wireframeLinewidth*gJ()),X$.setMode(T.LINES);else X$.setMode(T.TRIANGLES);else if(p.isLine){let iJ=u.linewidth;if(iJ===void 0)iJ=1;if(i.setLineWidth(iJ*gJ()),p.isLineSegments)X$.setMode(T.LINES);else if(p.isLineLoop)X$.setMode(T.LINE_LOOP);else X$.setMode(T.LINE_STRIP)}else if(p.isPoints)X$.setMode(T.POINTS);else if(p.isSprite)X$.setMode(T.TRIANGLES);if(p.isBatchedMesh)X$.renderMultiDraw(p._multiDrawStarts,p._multiDrawCounts,p._multiDrawCount);else if(p.isInstancedMesh)X$.renderInstances(U$,O$,p.count);else if(m.isInstancedBufferGeometry){let iJ=m._maxInstanceCount!==void 0?m._maxInstanceCount:1/0,F6=Math.min(m.instanceCount,iJ);X$.renderInstances(U$,O$,F6)}else X$.render(U$,O$)};function AJ(w,x,m){if(w.transparent===!0&&w.side===2&&w.forceSinglePass===!1)w.side=1,w.needsUpdate=!0,C7(w,x,m),w.side=0,w.needsUpdate=!0,C7(w,x,m),w.side=2;else C7(w,x,m)}this.compile=function(w,x,m=null){if(m===null)m=w;if(D=IJ.get(m),D.init(),N.push(D),m.traverseVisible(function(p){if(p.isLight&&p.layers.test(x.layers)){if(D.pushLight(p),p.castShadow)D.pushShadow(p)}}),w!==m)w.traverseVisible(function(p){if(p.isLight&&p.layers.test(x.layers)){if(D.pushLight(p),p.castShadow)D.pushShadow(p)}});D.setupLights(R._useLegacyLights);let u=new Set;return w.traverse(function(p){let zJ=p.material;if(zJ)if(Array.isArray(zJ))for(let PJ=0;PJ<zJ.length;PJ++){let yJ=zJ[PJ];AJ(yJ,m,p),u.add(yJ)}else AJ(zJ,m,p),u.add(zJ)}),N.pop(),D=null,u},this.compileAsync=function(w,x,m=null){let u=this.compile(w,x,m);return new Promise((p)=>{function zJ(){if(u.forEach(function(PJ){if(MJ.get(PJ).currentProgram.isReady())u.delete(PJ)}),u.size===0){p(w);return}setTimeout(zJ,10)}if(r.get("KHR_parallel_shader_compile")!==null)zJ();else setTimeout(zJ,10)})};let rJ=null;function W$(w){if(rJ)rJ(w)}function E$(){eJ.stop()}function f$(){eJ.start()}let eJ=new qW;if(eJ.setAnimationLoop(W$),typeof self<"u")eJ.setContext(self);this.setAnimationLoop=function(w){rJ=w,oJ.setAnimationLoop(w),w===null?eJ.stop():eJ.start()},oJ.addEventListener("sessionstart",E$),oJ.addEventListener("sessionend",f$),this.render=function(w,x){if(x!==void 0&&x.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(w.matrixWorldAutoUpdate===!0)w.updateMatrixWorld();if(x.parent===null&&x.matrixWorldAutoUpdate===!0)x.updateMatrixWorld();if(oJ.enabled===!0&&oJ.isPresenting===!0){if(oJ.cameraAutoUpdate===!0)oJ.updateCamera(x);x=oJ.getCamera()}if(w.isScene===!0)w.onBeforeRender(R,w,x,B);if(D=IJ.get(w,N.length),D.init(),N.push(D),kJ.multiplyMatrices(x.projectionMatrix,x.matrixWorldInverse),v.setFromProjectionMatrix(kJ),EJ=this.localClippingEnabled,JJ=CJ.init(this.clippingPlanes,EJ),_=VJ.get(w,E.length),_.init(),E.push(_),Z8(w,x,0,R.sortObjects),_.finish(),R.sortObjects===!0)_.sort($J,d);if(this.info.render.frame++,JJ===!0)CJ.beginShadows();let m=D.state.shadowsArray;if(bJ.render(m,w,x),JJ===!0)CJ.endShadows();if(this.info.autoReset===!0)this.info.reset();if(o.render(_,w),D.setupLights(R._useLegacyLights),x.isArrayCamera){let u=x.cameras;for(let p=0,zJ=u.length;p<zJ;p++){let PJ=u[p];Q8(_,w,PJ,PJ.viewport)}}else Q8(_,w,x);if(B!==null)BJ.updateMultisampleRenderTarget(B),BJ.updateRenderTargetMipmap(B);if(w.isScene===!0)w.onAfterRender(R,w,x);if(_J.resetDefaultState(),P=-1,j=null,N.pop(),N.length>0)D=N[N.length-1];else D=null;if(E.pop(),E.length>0)_=E[E.length-1];else _=null};function Z8(w,x,m,u){if(w.visible===!1)return;if(w.layers.test(x.layers)){if(w.isGroup)m=w.renderOrder;else if(w.isLOD){if(w.autoUpdate===!0)w.update(x)}else if(w.isLight){if(D.pushLight(w),w.castShadow)D.pushShadow(w)}else if(w.isSprite){if(!w.frustumCulled||v.intersectsSprite(w)){if(u)hJ.setFromMatrixPosition(w.matrixWorld).applyMatrix4(kJ);let PJ=s.update(w),yJ=w.material;if(yJ.visible)_.push(w,PJ,yJ,m,hJ.z,null)}}else if(w.isMesh||w.isLine||w.isPoints){if(!w.frustumCulled||v.intersectsObject(w)){let PJ=s.update(w),yJ=w.material;if(u){if(w.boundingSphere!==void 0){if(w.boundingSphere===null)w.computeBoundingSphere();hJ.copy(w.boundingSphere.center)}else{if(PJ.boundingSphere===null)PJ.computeBoundingSphere();hJ.copy(PJ.boundingSphere.center)}hJ.applyMatrix4(w.matrixWorld).applyMatrix4(kJ)}if(Array.isArray(yJ)){let vJ=PJ.groups;for(let sJ=0,pJ=vJ.length;sJ<pJ;sJ++){let uJ=vJ[sJ],U$=yJ[uJ.materialIndex];if(U$&&U$.visible)_.push(w,PJ,U$,m,hJ.z,uJ)}}else if(yJ.visible)_.push(w,PJ,yJ,m,hJ.z,null)}}}let zJ=w.children;for(let PJ=0,yJ=zJ.length;PJ<yJ;PJ++)Z8(zJ[PJ],x,m,u)}function Q8(w,x,m,u){let{opaque:p,transmissive:zJ,transparent:PJ}=w;if(D.setupLightsView(m),JJ===!0)CJ.setGlobalState(R.clippingPlanes,m);if(zJ.length>0)jX(p,zJ,x,m);if(u)i.viewport(z.copy(u));if(p.length>0)L7(p,x,m);if(zJ.length>0)L7(zJ,x,m);if(PJ.length>0)L7(PJ,x,m);i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),i.setPolygonOffset(!1)}function jX(w,x,m,u){if((m.isScene===!0?m.overrideMaterial:null)!==null)return;let zJ=t.isWebGL2;if(RJ===null)RJ=new I$(1,1,{generateMipmaps:!0,type:r.has("EXT_color_buffer_half_float")?1016:1009,minFilter:1008,samples:zJ?4:0});if(R.getDrawingBufferSize(SJ),zJ)RJ.setSize(SJ.x,SJ.y);else RJ.setSize(z9(SJ.x),z9(SJ.y));let PJ=R.getRenderTarget();if(R.setRenderTarget(RJ),R.getClearColor(a),XJ=R.getClearAlpha(),XJ<1)R.setClearColor(16777215,0.5);R.clear();let yJ=R.toneMapping;R.toneMapping=0,L7(w,m,u),BJ.updateMultisampleRenderTarget(RJ),BJ.updateRenderTargetMipmap(RJ);let vJ=!1;for(let sJ=0,pJ=x.length;sJ<pJ;sJ++){let uJ=x[sJ],U$=uJ.object,g$=uJ.geometry,O$=uJ.material,Y8=uJ.group;if(O$.side===2&&U$.layers.test(u.layers)){let X$=O$.side;O$.side=1,O$.needsUpdate=!0,_Z(U$,m,u,g$,O$,Y8),O$.side=X$,O$.needsUpdate=!0,vJ=!0}}if(vJ===!0)BJ.updateMultisampleRenderTarget(RJ),BJ.updateRenderTargetMipmap(RJ);R.setRenderTarget(PJ),R.setClearColor(a,XJ),R.toneMapping=yJ}function L7(w,x,m){let u=x.isScene===!0?x.overrideMaterial:null;for(let p=0,zJ=w.length;p<zJ;p++){let PJ=w[p],yJ=PJ.object,vJ=PJ.geometry,sJ=u===null?PJ.material:u,pJ=PJ.group;if(yJ.layers.test(m.layers))_Z(yJ,x,m,vJ,sJ,pJ)}}function _Z(w,x,m,u,p,zJ){if(w.onBeforeRender(R,x,m,u,p,zJ),w.modelViewMatrix.multiplyMatrices(m.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),p.onBeforeRender(R,x,m,u,w,zJ),p.transparent===!0&&p.side===2&&p.forceSinglePass===!1)p.side=1,p.needsUpdate=!0,R.renderBufferDirect(m,x,u,p,w,zJ),p.side=0,p.needsUpdate=!0,R.renderBufferDirect(m,x,u,p,w,zJ),p.side=2;else R.renderBufferDirect(m,x,u,p,w,zJ);w.onAfterRender(R,x,m,u,p,zJ)}function C7(w,x,m){if(x.isScene!==!0)x=LJ;let u=MJ.get(w),p=D.state.lights,zJ=D.state.shadowsArray,PJ=p.state.version,yJ=QJ.getParameters(w,p.state,zJ,x,m),vJ=QJ.getProgramCacheKey(yJ),sJ=u.programs;if(u.environment=w.isMeshStandardMaterial?x.environment:null,u.fog=x.fog,u.envMap=(w.isMeshStandardMaterial?M:L).get(w.envMap||u.environment),sJ===void 0)w.addEventListener("dispose",GJ),sJ=new Map,u.programs=sJ;let pJ=sJ.get(vJ);if(pJ!==void 0){if(u.currentProgram===pJ&&u.lightsStateVersion===PJ)return RZ(w,yJ),pJ}else yJ.uniforms=QJ.getUniforms(w),w.onBuild(m,yJ,R),w.onBeforeCompile(yJ,R),pJ=QJ.acquireProgram(yJ,vJ),sJ.set(vJ,pJ),u.uniforms=yJ.uniforms;let uJ=u.uniforms;if(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)uJ.clippingPlanes=CJ.uniform;if(RZ(w,yJ),u.needsLights=vX(w),u.lightsStateVersion=PJ,u.needsLights)uJ.ambientLightColor.value=p.state.ambient,uJ.lightProbe.value=p.state.probe,uJ.directionalLights.value=p.state.directional,uJ.directionalLightShadows.value=p.state.directionalShadow,uJ.spotLights.value=p.state.spot,uJ.spotLightShadows.value=p.state.spotShadow,uJ.rectAreaLights.value=p.state.rectArea,uJ.ltc_1.value=p.state.rectAreaLTC1,uJ.ltc_2.value=p.state.rectAreaLTC2,uJ.pointLights.value=p.state.point,uJ.pointLightShadows.value=p.state.pointShadow,uJ.hemisphereLights.value=p.state.hemi,uJ.directionalShadowMap.value=p.state.directionalShadowMap,uJ.directionalShadowMatrix.value=p.state.directionalShadowMatrix,uJ.spotShadowMap.value=p.state.spotShadowMap,uJ.spotLightMatrix.value=p.state.spotLightMatrix,uJ.spotLightMap.value=p.state.spotLightMap,uJ.pointShadowMap.value=p.state.pointShadowMap,uJ.pointShadowMatrix.value=p.state.pointShadowMatrix;return u.currentProgram=pJ,u.uniformsList=null,pJ}function DZ(w){if(w.uniformsList===null){let x=w.currentProgram.getUniforms();w.uniformsList=X7.seqWithValue(x.seq,w.uniforms)}return w.uniformsList}function RZ(w,x){let m=MJ.get(w);m.outputColorSpace=x.outputColorSpace,m.batching=x.batching,m.instancing=x.instancing,m.instancingColor=x.instancingColor,m.skinning=x.skinning,m.morphTargets=x.morphTargets,m.morphNormals=x.morphNormals,m.morphColors=x.morphColors,m.morphTargetsCount=x.morphTargetsCount,m.numClippingPlanes=x.numClippingPlanes,m.numIntersection=x.numClipIntersection,m.vertexAlphas=x.vertexAlphas,m.vertexTangents=x.vertexTangents,m.toneMapping=x.toneMapping}function bX(w,x,m,u,p){if(x.isScene!==!0)x=LJ;BJ.resetTextureUnits();let zJ=x.fog,PJ=u.isMeshStandardMaterial?x.environment:null,yJ=B===null?R.outputColorSpace:B.isXRRenderTarget===!0?B.texture.colorSpace:"srgb-linear",vJ=(u.isMeshStandardMaterial?M:L).get(u.envMap||PJ),sJ=u.vertexColors===!0&&!!m.attributes.color&&m.attributes.color.itemSize===4,pJ=!!m.attributes.tangent&&(!!u.normalMap||u.anisotropy>0),uJ=!!m.morphAttributes.position,U$=!!m.morphAttributes.normal,g$=!!m.morphAttributes.color,O$=0;if(u.toneMapped){if(B===null||B.isXRRenderTarget===!0)O$=R.toneMapping}let Y8=m.morphAttributes.position||m.morphAttributes.normal||m.morphAttributes.color,X$=Y8!==void 0?Y8.length:0,iJ=MJ.get(u),F6=D.state.lights;if(JJ===!0){if(EJ===!0||w!==j){let l$=w===j&&u.id===P;CJ.setState(u,w,l$)}}let K$=!1;if(u.version===iJ.__version){if(iJ.needsLights&&iJ.lightsStateVersion!==F6.state.version)K$=!0;else if(iJ.outputColorSpace!==yJ)K$=!0;else if(p.isBatchedMesh&&iJ.batching===!1)K$=!0;else if(!p.isBatchedMesh&&iJ.batching===!0)K$=!0;else if(p.isInstancedMesh&&iJ.instancing===!1)K$=!0;else if(!p.isInstancedMesh&&iJ.instancing===!0)K$=!0;else if(p.isSkinnedMesh&&iJ.skinning===!1)K$=!0;else if(!p.isSkinnedMesh&&iJ.skinning===!0)K$=!0;else if(p.isInstancedMesh&&iJ.instancingColor===!0&&p.instanceColor===null)K$=!0;else if(p.isInstancedMesh&&iJ.instancingColor===!1&&p.instanceColor!==null)K$=!0;else if(iJ.envMap!==vJ)K$=!0;else if(u.fog===!0&&iJ.fog!==zJ)K$=!0;else if(iJ.numClippingPlanes!==void 0&&(iJ.numClippingPlanes!==CJ.numPlanes||iJ.numIntersection!==CJ.numIntersection))K$=!0;else if(iJ.vertexAlphas!==sJ)K$=!0;else if(iJ.vertexTangents!==pJ)K$=!0;else if(iJ.morphTargets!==uJ)K$=!0;else if(iJ.morphNormals!==U$)K$=!0;else if(iJ.morphColors!==g$)K$=!0;else if(iJ.toneMapping!==O$)K$=!0;else if(t.isWebGL2===!0&&iJ.morphTargetsCount!==X$)K$=!0}else K$=!0,iJ.__version=u.version;let j8=iJ.currentProgram;if(K$===!0)j8=C7(u,x,p);let OZ=!1,d0=!1,N6=!1,L$=j8.getUniforms(),b8=iJ.uniforms;if(i.useProgram(j8.program))OZ=!0,d0=!0,N6=!0;if(u.id!==P)P=u.id,d0=!0;if(OZ||j!==w){L$.setValue(T,"projectionMatrix",w.projectionMatrix),L$.setValue(T,"viewMatrix",w.matrixWorldInverse);let l$=L$.map.cameraPosition;if(l$!==void 0)l$.setValue(T,hJ.setFromMatrixPosition(w.matrixWorld));if(t.logarithmicDepthBuffer)L$.setValue(T,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2));if(u.isMeshPhongMaterial||u.isMeshToonMaterial||u.isMeshLambertMaterial||u.isMeshBasicMaterial||u.isMeshStandardMaterial||u.isShaderMaterial)L$.setValue(T,"isOrthographic",w.isOrthographicCamera===!0);if(j!==w)j=w,d0=!0,N6=!0}if(p.isSkinnedMesh){L$.setOptional(T,p,"bindMatrix"),L$.setOptional(T,p,"bindMatrixInverse");let l$=p.skeleton;if(l$)if(t.floatVertexTextures){if(l$.boneTexture===null)l$.computeBoneTexture();L$.setValue(T,"boneTexture",l$.boneTexture,BJ)}else console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required.")}if(p.isBatchedMesh)L$.setOptional(T,p,"batchingTexture"),L$.setValue(T,"batchingTexture",p._matricesTexture,BJ);let E6=m.morphAttributes;if(E6.position!==void 0||E6.normal!==void 0||E6.color!==void 0&&t.isWebGL2===!0)S.update(p,m,j8);if(d0||iJ.receiveShadow!==p.receiveShadow)iJ.receiveShadow=p.receiveShadow,L$.setValue(T,"receiveShadow",p.receiveShadow);if(u.isMeshGouraudMaterial&&u.envMap!==null)b8.envMap.value=vJ,b8.flipEnvMap.value=vJ.isCubeTexture&&vJ.isRenderTargetTexture===!1?-1:1;if(d0){if(L$.setValue(T,"toneMappingExposure",R.toneMappingExposure),iJ.needsLights)xX(b8,N6);if(zJ&&u.fog===!0)TJ.refreshFogUniforms(b8,zJ);TJ.refreshMaterialUniforms(b8,u,c,g,RJ),X7.upload(T,DZ(iJ),b8,BJ)}if(u.isShaderMaterial&&u.uniformsNeedUpdate===!0)X7.upload(T,DZ(iJ),b8,BJ),u.uniformsNeedUpdate=!1;if(u.isSpriteMaterial)L$.setValue(T,"center",p.center);if(L$.setValue(T,"modelViewMatrix",p.modelViewMatrix),L$.setValue(T,"normalMatrix",p.normalMatrix),L$.setValue(T,"modelMatrix",p.matrixWorld),u.isShaderMaterial||u.isRawShaderMaterial){let l$=u.uniformsGroups;for(let _6=0,hX=l$.length;_6<hX;_6++)if(t.isWebGL2){let MZ=l$[_6];xJ.update(MZ,j8),xJ.bind(MZ,j8)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return j8}function xX(w,x){w.ambientLightColor.needsUpdate=x,w.lightProbe.needsUpdate=x,w.directionalLights.needsUpdate=x,w.directionalLightShadows.needsUpdate=x,w.pointLights.needsUpdate=x,w.pointLightShadows.needsUpdate=x,w.spotLights.needsUpdate=x,w.spotLightShadows.needsUpdate=x,w.rectAreaLights.needsUpdate=x,w.hemisphereLights.needsUpdate=x}function vX(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}if(this.getActiveCubeFace=function(){return I},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return B},this.setRenderTargetTextures=function(w,x,m){MJ.get(w.texture).__webglTexture=x,MJ.get(w.depthTexture).__webglTexture=m;let u=MJ.get(w);if(u.__hasExternalTextures=!0,u.__hasExternalTextures){if(u.__autoAllocateDepthBuffer=m===void 0,!u.__autoAllocateDepthBuffer){if(r.has("WEBGL_multisampled_render_to_texture")===!0)console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),u.__useRenderToTexture=!1}}},this.setRenderTargetFramebuffer=function(w,x){let m=MJ.get(w);m.__webglFramebuffer=x,m.__useDefaultFramebuffer=x===void 0},this.setRenderTarget=function(w,x=0,m=0){B=w,I=x,A=m;let u=!0,p=null,zJ=!1,PJ=!1;if(w){let vJ=MJ.get(w);if(vJ.__useDefaultFramebuffer!==void 0)i.bindFramebuffer(T.FRAMEBUFFER,null),u=!1;else if(vJ.__webglFramebuffer===void 0)BJ.setupRenderTarget(w);else if(vJ.__hasExternalTextures)BJ.rebindTextures(w,MJ.get(w.texture).__webglTexture,MJ.get(w.depthTexture).__webglTexture);let sJ=w.texture;if(sJ.isData3DTexture||sJ.isDataArrayTexture||sJ.isCompressedArrayTexture)PJ=!0;let pJ=MJ.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget){if(Array.isArray(pJ[x]))p=pJ[x][m];else p=pJ[x];zJ=!0}else if(t.isWebGL2&&w.samples>0&&BJ.useMultisampledRTT(w)===!1)p=MJ.get(w).__webglMultisampledFramebuffer;else if(Array.isArray(pJ))p=pJ[m];else p=pJ;z.copy(w.viewport),C.copy(w.scissor),b=w.scissorTest}else z.copy(n).multiplyScalar(c).floor(),C.copy(e).multiplyScalar(c).floor(),b=YJ;if(i.bindFramebuffer(T.FRAMEBUFFER,p)&&t.drawBuffers&&u)i.drawBuffers(w,p);if(i.viewport(z),i.scissor(C),i.setScissorTest(b),zJ){let vJ=MJ.get(w.texture);T.framebufferTexture2D(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,T.TEXTURE_CUBE_MAP_POSITIVE_X+x,vJ.__webglTexture,m)}else if(PJ){let vJ=MJ.get(w.texture),sJ=x||0;T.framebufferTextureLayer(T.FRAMEBUFFER,T.COLOR_ATTACHMENT0,vJ.__webglTexture,m||0,sJ)}P=-1},this.readRenderTargetPixels=function(w,x,m,u,p,zJ,PJ){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let yJ=MJ.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&PJ!==void 0)yJ=yJ[PJ];if(yJ){i.bindFramebuffer(T.FRAMEBUFFER,yJ);try{let vJ=w.texture,sJ=vJ.format,pJ=vJ.type;if(sJ!==1023&&KJ.convert(sJ)!==T.getParameter(T.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let uJ=pJ===1016&&(r.has("EXT_color_buffer_half_float")||t.isWebGL2&&r.has("EXT_color_buffer_float"));if(pJ!==1009&&KJ.convert(pJ)!==T.getParameter(T.IMPLEMENTATION_COLOR_READ_TYPE)&&!(pJ===1015&&(t.isWebGL2||r.has("OES_texture_float")||r.has("WEBGL_color_buffer_float")))&&!uJ){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}if(x>=0&&x<=w.width-u&&(m>=0&&m<=w.height-p))T.readPixels(x,m,u,p,KJ.convert(sJ),KJ.convert(pJ),zJ)}finally{let vJ=B!==null?MJ.get(B).__webglFramebuffer:null;i.bindFramebuffer(T.FRAMEBUFFER,vJ)}}},this.copyFramebufferToTexture=function(w,x,m=0){let u=Math.pow(2,-m),p=Math.floor(x.image.width*u),zJ=Math.floor(x.image.height*u);BJ.setTexture2D(x,0),T.copyTexSubImage2D(T.TEXTURE_2D,m,0,0,w.x,w.y,p,zJ),i.unbindTexture()},this.copyTextureToTexture=function(w,x,m,u=0){let p=x.image.width,zJ=x.image.height,PJ=KJ.convert(m.format),yJ=KJ.convert(m.type);if(BJ.setTexture2D(m,0),T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,m.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,m.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,m.unpackAlignment),x.isDataTexture)T.texSubImage2D(T.TEXTURE_2D,u,w.x,w.y,p,zJ,PJ,yJ,x.image.data);else if(x.isCompressedTexture)T.compressedTexSubImage2D(T.TEXTURE_2D,u,w.x,w.y,x.mipmaps[0].width,x.mipmaps[0].height,PJ,x.mipmaps[0].data);else T.texSubImage2D(T.TEXTURE_2D,u,w.x,w.y,PJ,yJ,x.image);if(u===0&&m.generateMipmaps)T.generateMipmap(T.TEXTURE_2D);i.unbindTexture()},this.copyTextureToTexture3D=function(w,x,m,u,p=0){if(R.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let zJ=w.max.x-w.min.x+1,PJ=w.max.y-w.min.y+1,yJ=w.max.z-w.min.z+1,vJ=KJ.convert(u.format),sJ=KJ.convert(u.type),pJ;if(u.isData3DTexture)BJ.setTexture3D(u,0),pJ=T.TEXTURE_3D;else if(u.isDataArrayTexture||u.isCompressedArrayTexture)BJ.setTexture2DArray(u,0),pJ=T.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}T.pixelStorei(T.UNPACK_FLIP_Y_WEBGL,u.flipY),T.pixelStorei(T.UNPACK_PREMULTIPLY_ALPHA_WEBGL,u.premultiplyAlpha),T.pixelStorei(T.UNPACK_ALIGNMENT,u.unpackAlignment);let uJ=T.getParameter(T.UNPACK_ROW_LENGTH),U$=T.getParameter(T.UNPACK_IMAGE_HEIGHT),g$=T.getParameter(T.UNPACK_SKIP_PIXELS),O$=T.getParameter(T.UNPACK_SKIP_ROWS),Y8=T.getParameter(T.UNPACK_SKIP_IMAGES),X$=m.isCompressedTexture?m.mipmaps[p]:m.image;if(T.pixelStorei(T.UNPACK_ROW_LENGTH,X$.width),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,X$.height),T.pixelStorei(T.UNPACK_SKIP_PIXELS,w.min.x),T.pixelStorei(T.UNPACK_SKIP_ROWS,w.min.y),T.pixelStorei(T.UNPACK_SKIP_IMAGES,w.min.z),m.isDataTexture||m.isData3DTexture)T.texSubImage3D(pJ,p,x.x,x.y,x.z,zJ,PJ,yJ,vJ,sJ,X$.data);else if(m.isCompressedArrayTexture)console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),T.compressedTexSubImage3D(pJ,p,x.x,x.y,x.z,zJ,PJ,yJ,vJ,X$.data);else T.texSubImage3D(pJ,p,x.x,x.y,x.z,zJ,PJ,yJ,vJ,sJ,X$);if(T.pixelStorei(T.UNPACK_ROW_LENGTH,uJ),T.pixelStorei(T.UNPACK_IMAGE_HEIGHT,U$),T.pixelStorei(T.UNPACK_SKIP_PIXELS,g$),T.pixelStorei(T.UNPACK_SKIP_ROWS,O$),T.pixelStorei(T.UNPACK_SKIP_IMAGES,Y8),p===0&&u.generateMipmaps)T.generateMipmap(pJ);i.unbindTexture()},this.initTexture=function(w){if(w.isCubeTexture)BJ.setTextureCube(w,0);else if(w.isData3DTexture)BJ.setTexture3D(w,0);else if(w.isDataArrayTexture||w.isCompressedArrayTexture)BJ.setTexture2DArray(w,0);else BJ.setTexture2D(w,0);i.unbindTexture()},this.resetState=function(){I=0,A=0,B=null,i.reset(),_J.reset()},typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2000}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(J){this._outputColorSpace=J;let $=this.getContext();$.drawingBufferColorSpace=J==="display-p3"?"display-p3":"srgb",$.unpackColorSpace=J$.workingColorSpace==="display-p3-linear"?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace==="srgb"?3001:3000}set outputEncoding(J){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=J===3001?"srgb":"srgb-linear"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(J){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=J}}class B5 extends z5{}B5.prototype.isWebGL1Renderer=!0;class y9{constructor(J,$=0.00025){this.isFogExp2=!0,this.name="",this.color=new NJ(J),this.density=$}clone(){return new y9(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class j9{constructor(J,$=1,Z=1000){this.isFog=!0,this.name="",this.color=new NJ(J),this.near=$,this.far=Z}clone(){return new j9(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class I5 extends tJ{constructor(){super();if(this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(J,$){if(super.copy(J,$),J.background!==null)this.background=J.background.clone();if(J.environment!==null)this.environment=J.environment.clone();if(J.fog!==null)this.fog=J.fog.clone();if(this.backgroundBlurriness=J.backgroundBlurriness,this.backgroundIntensity=J.backgroundIntensity,J.overrideMaterial!==null)this.overrideMaterial=J.overrideMaterial.clone();return this.matrixAutoUpdate=J.matrixAutoUpdate,this}toJSON(J){let $=super.toJSON(J);if(this.fog!==null)$.object.fog=this.fog.toJSON();if(this.backgroundBlurriness>0)$.object.backgroundBlurriness=this.backgroundBlurriness;if(this.backgroundIntensity!==1)$.object.backgroundIntensity=this.backgroundIntensity;return $}}class D7{constructor(J,$){this.isInterleavedBuffer=!0,this.array=J,this.stride=$,this.count=J!==void 0?J.length/$:0,this.usage=35044,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=u$()}onUploadCallback(){}set needsUpdate(J){if(J===!0)this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(J){return this.usage=J,this}addUpdateRange(J,$){this.updateRanges.push({start:J,count:$})}clearUpdateRanges(){this.updateRanges.length=0}copy(J){return this.array=new J.array.constructor(J.array),this.count=J.count,this.stride=J.stride,this.usage=J.usage,this}copyAt(J,$,Z){J*=this.stride,Z*=$.stride;for(let Q=0,W=this.stride;Q<W;Q++)this.array[J+Q]=$.array[Z+Q];return this}set(J,$=0){return this.array.set(J,$),this}clone(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=u$();if(J.arrayBuffers[this.array.buffer._uuid]===void 0)J.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer;let $=new this.array.constructor(J.arrayBuffers[this.array.buffer._uuid]),Z=new this.constructor($,this.stride);return Z.setUsage(this.usage),Z}onUpload(J){return this.onUploadCallback=J,this}toJSON(J){if(J.arrayBuffers===void 0)J.arrayBuffers={};if(this.array.buffer._uuid===void 0)this.array.buffer._uuid=u$();if(J.arrayBuffers[this.array.buffer._uuid]===void 0)J.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer));return{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}var y$=new k;class r8{constructor(J,$,Z,Q=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=J,this.itemSize=$,this.offset=Z,this.normalized=Q}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(J){this.data.needsUpdate=J}applyMatrix4(J){for(let $=0,Z=this.data.count;$<Z;$++)y$.fromBufferAttribute(this,$),y$.applyMatrix4(J),this.setXYZ($,y$.x,y$.y,y$.z);return this}applyNormalMatrix(J){for(let $=0,Z=this.count;$<Z;$++)y$.fromBufferAttribute(this,$),y$.applyNormalMatrix(J),this.setXYZ($,y$.x,y$.y,y$.z);return this}transformDirection(J){for(let $=0,Z=this.count;$<Z;$++)y$.fromBufferAttribute(this,$),y$.transformDirection(J),this.setXYZ($,y$.x,y$.y,y$.z);return this}setX(J,$){if(this.normalized)$=dJ($,this.array);return this.data.array[J*this.data.stride+this.offset]=$,this}setY(J,$){if(this.normalized)$=dJ($,this.array);return this.data.array[J*this.data.stride+this.offset+1]=$,this}setZ(J,$){if(this.normalized)$=dJ($,this.array);return this.data.array[J*this.data.stride+this.offset+2]=$,this}setW(J,$){if(this.normalized)$=dJ($,this.array);return this.data.array[J*this.data.stride+this.offset+3]=$,this}getX(J){let $=this.data.array[J*this.data.stride+this.offset];if(this.normalized)$=h$($,this.array);return $}getY(J){let $=this.data.array[J*this.data.stride+this.offset+1];if(this.normalized)$=h$($,this.array);return $}getZ(J){let $=this.data.array[J*this.data.stride+this.offset+2];if(this.normalized)$=h$($,this.array);return $}getW(J){let $=this.data.array[J*this.data.stride+this.offset+3];if(this.normalized)$=h$($,this.array);return $}setXY(J,$,Z){if(J=J*this.data.stride+this.offset,this.normalized)$=dJ($,this.array),Z=dJ(Z,this.array);return this.data.array[J+0]=$,this.data.array[J+1]=Z,this}setXYZ(J,$,Z,Q){if(J=J*this.data.stride+this.offset,this.normalized)$=dJ($,this.array),Z=dJ(Z,this.array),Q=dJ(Q,this.array);return this.data.array[J+0]=$,this.data.array[J+1]=Z,this.data.array[J+2]=Q,this}setXYZW(J,$,Z,Q,W){if(J=J*this.data.stride+this.offset,this.normalized)$=dJ($,this.array),Z=dJ(Z,this.array),Q=dJ(Q,this.array),W=dJ(W,this.array);return this.data.array[J+0]=$,this.data.array[J+1]=Z,this.data.array[J+2]=Q,this.data.array[J+3]=W,this}clone(J){if(J===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let $=[];for(let Z=0;Z<this.count;Z++){let Q=Z*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)$.push(this.data.array[Q+W])}return new $$(new this.array.constructor($),this.itemSize,this.normalized)}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.clone(J);return new r8(J.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}}toJSON(J){if(J===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let $=[];for(let Z=0;Z<this.count;Z++){let Q=Z*this.data.stride+this.offset;for(let W=0;W<this.itemSize;W++)$.push(this.data.array[Q+W])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:$,normalized:this.normalized}}else{if(J.interleavedBuffers===void 0)J.interleavedBuffers={};if(J.interleavedBuffers[this.data.uuid]===void 0)J.interleavedBuffers[this.data.uuid]=this.data.toJSON(J);return{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}}class b9 extends k${constructor(J){super();this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new NJ(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.rotation=J.rotation,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var M0,o0=new k,z0=new k,B0=new k,I0=new l,a0=new l,IW=new jJ,a7=new k,r0=new k,r7=new k,XQ=new l,g6=new l,YQ=new l;class w5 extends tJ{constructor(J=new b9){super();if(this.isSprite=!0,this.type="Sprite",M0===void 0){M0=new mJ;let $=new Float32Array([-0.5,-0.5,0,0,0,0.5,-0.5,0,1,0,0.5,0.5,0,1,1,-0.5,0.5,0,0,1]),Z=new D7($,5);M0.setIndex([0,1,2,0,2,3]),M0.setAttribute("position",new r8(Z,3,0,!1)),M0.setAttribute("uv",new r8(Z,2,3,!1))}this.geometry=M0,this.material=J,this.center=new l(0.5,0.5)}raycast(J,$){if(J.camera===null)console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.');if(z0.setFromMatrixScale(this.matrixWorld),IW.copy(J.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(J.camera.matrixWorldInverse,this.matrixWorld),B0.setFromMatrixPosition(this.modelViewMatrix),J.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1)z0.multiplyScalar(-B0.z);let Z=this.material.rotation,Q,W;if(Z!==0)W=Math.cos(Z),Q=Math.sin(Z);let X=this.center;t7(a7.set(-0.5,-0.5,0),B0,X,z0,Q,W),t7(r0.set(0.5,-0.5,0),B0,X,z0,Q,W),t7(r7.set(0.5,0.5,0),B0,X,z0,Q,W),XQ.set(0,0),g6.set(1,0),YQ.set(1,1);let Y=J.ray.intersectTriangle(a7,r0,r7,!1,o0);if(Y===null){if(t7(r0.set(-0.5,0.5,0),B0,X,z0,Q,W),g6.set(0,1),Y=J.ray.intersectTriangle(a7,r7,r0,!1,o0),Y===null)return}let K=J.ray.origin.distanceTo(o0);if(K<J.near||K>J.far)return;$.push({distance:K,point:o0.clone(),uv:v$.getInterpolation(o0,a7,r0,r7,XQ,g6,YQ,new l),face:null,object:this})}copy(J,$){if(super.copy(J,$),J.center!==void 0)this.center.copy(J.center);return this.material=J.material,this}}function t7(J,$,Z,Q,W,X){if(I0.subVectors(J,Z).addScalar(0.5).multiply(Q),W!==void 0)a0.x=X*I0.x-W*I0.y,a0.y=W*I0.x+X*I0.y;else a0.copy(I0);J.copy($),J.x+=a0.x,J.y+=a0.y,J.applyMatrix4(IW)}var e7=new k,KQ=new k;class k5 extends tJ{constructor(){super();this._currentLevel=0,this.type="LOD",Object.defineProperties(this,{levels:{enumerable:!0,value:[]},isLOD:{value:!0}}),this.autoUpdate=!0}copy(J){super.copy(J,!1);let $=J.levels;for(let Z=0,Q=$.length;Z<Q;Z++){let W=$[Z];this.addLevel(W.object.clone(),W.distance,W.hysteresis)}return this.autoUpdate=J.autoUpdate,this}addLevel(J,$=0,Z=0){$=Math.abs($);let Q=this.levels,W;for(W=0;W<Q.length;W++)if($<Q[W].distance)break;return Q.splice(W,0,{distance:$,hysteresis:Z,object:J}),this.add(J),this}getCurrentLevel(){return this._currentLevel}getObjectForDistance(J){let $=this.levels;if($.length>0){let Z,Q;for(Z=1,Q=$.length;Z<Q;Z++){let W=$[Z].distance;if($[Z].object.visible)W-=W*$[Z].hysteresis;if(J<W)break}return $[Z-1].object}return null}raycast(J,$){if(this.levels.length>0){e7.setFromMatrixPosition(this.matrixWorld);let Q=J.ray.origin.distanceTo(e7);this.getObjectForDistance(Q).raycast(J,$)}}update(J){let $=this.levels;if($.length>1){e7.setFromMatrixPosition(J.matrixWorld),KQ.setFromMatrixPosition(this.matrixWorld);let Z=e7.distanceTo(KQ)/J.zoom;$[0].object.visible=!0;let Q,W;for(Q=1,W=$.length;Q<W;Q++){let X=$[Q].distance;if($[Q].object.visible)X-=X*$[Q].hysteresis;if(Z>=X)$[Q-1].object.visible=!1,$[Q].object.visible=!0;else break}this._currentLevel=Q-1;for(;Q<W;Q++)$[Q].object.visible=!1}}toJSON(J){let $=super.toJSON(J);if(this.autoUpdate===!1)$.object.autoUpdate=!1;$.object.levels=[];let Z=this.levels;for(let Q=0,W=Z.length;Q<W;Q++){let X=Z[Q];$.object.levels.push({object:X.object.uuid,distance:X.distance,hysteresis:X.hysteresis})}return $}}var HQ=new k,GQ=new Q$,qQ=new Q$,zV=new k,UQ=new jJ,J9=new k,p6=new w$,VQ=new jJ,m6=new _8;class L5 extends q${constructor(J,$){super(J,$);this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode="attached",this.bindMatrix=new jJ,this.bindMatrixInverse=new jJ,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let J=this.geometry;if(this.boundingBox===null)this.boundingBox=new T$;this.boundingBox.makeEmpty();let $=J.getAttribute("position");for(let Z=0;Z<$.count;Z++)this.getVertexPosition(Z,J9),this.boundingBox.expandByPoint(J9)}computeBoundingSphere(){let J=this.geometry;if(this.boundingSphere===null)this.boundingSphere=new w$;this.boundingSphere.makeEmpty();let $=J.getAttribute("position");for(let Z=0;Z<$.count;Z++)this.getVertexPosition(Z,J9),this.boundingSphere.expandByPoint(J9)}copy(J,$){if(super.copy(J,$),this.bindMode=J.bindMode,this.bindMatrix.copy(J.bindMatrix),this.bindMatrixInverse.copy(J.bindMatrixInverse),this.skeleton=J.skeleton,J.boundingBox!==null)this.boundingBox=J.boundingBox.clone();if(J.boundingSphere!==null)this.boundingSphere=J.boundingSphere.clone();return this}raycast(J,$){let Z=this.material,Q=this.matrixWorld;if(Z===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(p6.copy(this.boundingSphere),p6.applyMatrix4(Q),J.ray.intersectsSphere(p6)===!1)return;if(VQ.copy(Q).invert(),m6.copy(J.ray).applyMatrix4(VQ),this.boundingBox!==null){if(m6.intersectsBox(this.boundingBox)===!1)return}this._computeIntersections(J,$,m6)}getVertexPosition(J,$){return super.getVertexPosition(J,$),this.applyBoneTransform(J,$),$}bind(J,$){if(this.skeleton=J,$===void 0)this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),$=this.matrixWorld;this.bindMatrix.copy($),this.bindMatrixInverse.copy($).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let J=new Q$,$=this.geometry.attributes.skinWeight;for(let Z=0,Q=$.count;Z<Q;Z++){J.fromBufferAttribute($,Z);let W=1/J.manhattanLength();if(W!==1/0)J.multiplyScalar(W);else J.set(1,0,0,0);$.setXYZW(Z,J.x,J.y,J.z,J.w)}}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.bindMode==="attached")this.bindMatrixInverse.copy(this.matrixWorld).invert();else if(this.bindMode==="detached")this.bindMatrixInverse.copy(this.bindMatrix).invert();else console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(J,$){let Z=this.skeleton,Q=this.geometry;GQ.fromBufferAttribute(Q.attributes.skinIndex,J),qQ.fromBufferAttribute(Q.attributes.skinWeight,J),HQ.copy($).applyMatrix4(this.bindMatrix),$.set(0,0,0);for(let W=0;W<4;W++){let X=qQ.getComponent(W);if(X!==0){let Y=GQ.getComponent(W);UQ.multiplyMatrices(Z.bones[Y].matrixWorld,Z.boneInverses[Y]),$.addScaledVector(zV.copy(HQ).applyMatrix4(UQ),X)}}return $.applyMatrix4(this.bindMatrixInverse)}boneTransform(J,$){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(J,$)}}class x9 extends tJ{constructor(){super();this.isBone=!0,this.type="Bone"}}class C8 extends F${constructor(J=null,$=1,Z=1,Q,W,X,Y,K,H=1003,G=1003,q,U){super(null,X,Y,K,H,G,Q,W,q,U);this.isDataTexture=!0,this.image={data:J,width:$,height:Z},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}var FQ=new jJ,BV=new jJ;class v9{constructor(J=[],$=[]){this.uuid=u$(),this.bones=J.slice(0),this.boneInverses=$,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let J=this.bones,$=this.boneInverses;if(this.boneMatrices=new Float32Array(J.length*16),$.length===0)this.calculateInverses();else if(J.length!==$.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let Z=0,Q=this.bones.length;Z<Q;Z++)this.boneInverses.push(new jJ)}}calculateInverses(){this.boneInverses.length=0;for(let J=0,$=this.bones.length;J<$;J++){let Z=new jJ;if(this.bones[J])Z.copy(this.bones[J].matrixWorld).invert();this.boneInverses.push(Z)}}pose(){for(let J=0,$=this.bones.length;J<$;J++){let Z=this.bones[J];if(Z)Z.matrixWorld.copy(this.boneInverses[J]).invert()}for(let J=0,$=this.bones.length;J<$;J++){let Z=this.bones[J];if(Z){if(Z.parent&&Z.parent.isBone)Z.matrix.copy(Z.parent.matrixWorld).invert(),Z.matrix.multiply(Z.matrixWorld);else Z.matrix.copy(Z.matrixWorld);Z.matrix.decompose(Z.position,Z.quaternion,Z.scale)}}}update(){let J=this.bones,$=this.boneInverses,Z=this.boneMatrices,Q=this.boneTexture;for(let W=0,X=J.length;W<X;W++){let Y=J[W]?J[W].matrixWorld:BV;FQ.multiplyMatrices(Y,$[W]),FQ.toArray(Z,W*16)}if(Q!==null)Q.needsUpdate=!0}clone(){return new v9(this.bones,this.boneInverses)}computeBoneTexture(){let J=Math.sqrt(this.bones.length*4);J=Math.ceil(J/4)*4,J=Math.max(J,4);let $=new Float32Array(J*J*4);$.set(this.boneMatrices);let Z=new C8($,J,J,1023,1015);return Z.needsUpdate=!0,this.boneMatrices=$,this.boneTexture=Z,this}getBoneByName(J){for(let $=0,Z=this.bones.length;$<Z;$++){let Q=this.bones[$];if(Q.name===J)return Q}return}dispose(){if(this.boneTexture!==null)this.boneTexture.dispose(),this.boneTexture=null}fromJSON(J,$){this.uuid=J.uuid;for(let Z=0,Q=J.bones.length;Z<Q;Z++){let W=J.bones[Z],X=$[W];if(X===void 0)console.warn("THREE.Skeleton: No bone found with UUID:",W),X=new x9;this.bones.push(X),this.boneInverses.push(new jJ().fromArray(J.boneInverses[Z]))}return this.init(),this}toJSON(){let J={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};J.uuid=this.uuid;let $=this.bones,Z=this.boneInverses;for(let Q=0,W=$.length;Q<W;Q++){let X=$[Q];J.bones.push(X.uuid);let Y=Z[Q];J.boneInverses.push(Y.toArray())}return J}}class t8 extends $${constructor(J,$,Z,Q=1){super(J,$,Z);this.isInstancedBufferAttribute=!0,this.meshPerAttribute=Q}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}toJSON(){let J=super.toJSON();return J.meshPerAttribute=this.meshPerAttribute,J.isInstancedBufferAttribute=!0,J}}var w0=new jJ,NQ=new jJ,$9=[],EQ=new T$,IV=new jJ,t0=new q$,e0=new w$;class C5 extends q${constructor(J,$,Z){super(J,$);this.isInstancedMesh=!0,this.instanceMatrix=new t8(new Float32Array(Z*16),16),this.instanceColor=null,this.count=Z,this.boundingBox=null,this.boundingSphere=null;for(let Q=0;Q<Z;Q++)this.setMatrixAt(Q,IV)}computeBoundingBox(){let J=this.geometry,$=this.count;if(this.boundingBox===null)this.boundingBox=new T$;if(J.boundingBox===null)J.computeBoundingBox();this.boundingBox.makeEmpty();for(let Z=0;Z<$;Z++)this.getMatrixAt(Z,w0),EQ.copy(J.boundingBox).applyMatrix4(w0),this.boundingBox.union(EQ)}computeBoundingSphere(){let J=this.geometry,$=this.count;if(this.boundingSphere===null)this.boundingSphere=new w$;if(J.boundingSphere===null)J.computeBoundingSphere();this.boundingSphere.makeEmpty();for(let Z=0;Z<$;Z++)this.getMatrixAt(Z,w0),e0.copy(J.boundingSphere).applyMatrix4(w0),this.boundingSphere.union(e0)}copy(J,$){if(super.copy(J,$),this.instanceMatrix.copy(J.instanceMatrix),J.instanceColor!==null)this.instanceColor=J.instanceColor.clone();if(this.count=J.count,J.boundingBox!==null)this.boundingBox=J.boundingBox.clone();if(J.boundingSphere!==null)this.boundingSphere=J.boundingSphere.clone();return this}getColorAt(J,$){$.fromArray(this.instanceColor.array,J*3)}getMatrixAt(J,$){$.fromArray(this.instanceMatrix.array,J*16)}raycast(J,$){let Z=this.matrixWorld,Q=this.count;if(t0.geometry=this.geometry,t0.material=this.material,t0.material===void 0)return;if(this.boundingSphere===null)this.computeBoundingSphere();if(e0.copy(this.boundingSphere),e0.applyMatrix4(Z),J.ray.intersectsSphere(e0)===!1)return;for(let W=0;W<Q;W++){this.getMatrixAt(W,w0),NQ.multiplyMatrices(Z,w0),t0.matrixWorld=NQ,t0.raycast(J,$9);for(let X=0,Y=$9.length;X<Y;X++){let K=$9[X];K.instanceId=W,K.object=this,$.push(K)}$9.length=0}}setColorAt(J,$){if(this.instanceColor===null)this.instanceColor=new t8(new Float32Array(this.instanceMatrix.count*3),3);$.toArray(this.instanceColor.array,J*3)}setMatrixAt(J,$){$.toArray(this.instanceMatrix.array,J*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}}function wV(J,$){return J.z-$.z}function kV(J,$){return $.z-J.z}class wW{constructor(){this.index=0,this.pool=[],this.list=[]}push(J,$){let Z=this.pool,Q=this.list;if(this.index>=Z.length)Z.push({start:-1,count:-1,z:-1});let W=Z[this.index];Q.push(W),this.index++,W.start=J.start,W.count=J.count,W.z=$}reset(){this.list.length=0,this.index=0}}var k0="batchId",w8=new jJ,_Q=new jJ,LV=new jJ,DQ=new jJ,u6=new g0,Z9=new T$,p8=new w$,J7=new k,l6=new wW,P$=new q$,Q9=[];function CV(J,$,Z=0){let Q=$.itemSize;if(J.isInterleavedBufferAttribute||J.array.constructor!==$.array.constructor){let W=J.count;for(let X=0;X<W;X++)for(let Y=0;Y<Q;Y++)$.setComponent(X+Z,Y,J.getComponent(X,Y))}else $.array.set(J.array,Z*Q);$.needsUpdate=!0}class A5 extends q${get maxGeometryCount(){return this._maxGeometryCount}constructor(J,$,Z=$*2,Q){super(new mJ,Q);this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._drawRanges=[],this._reservedRanges=[],this._visibility=[],this._active=[],this._bounds=[],this._maxGeometryCount=J,this._maxVertexCount=$,this._maxIndexCount=Z,this._geometryInitialized=!1,this._geometryCount=0,this._multiDrawCounts=new Int32Array(J),this._multiDrawStarts=new Int32Array(J),this._multiDrawCount=0,this._visibilityChanged=!0,this._matricesTexture=null,this._initMatricesTexture()}_initMatricesTexture(){let J=Math.sqrt(this._maxGeometryCount*4);J=Math.ceil(J/4)*4,J=Math.max(J,4);let $=new Float32Array(J*J*4),Z=new C8($,J,J,1023,1015);this._matricesTexture=Z}_initializeGeometry(J){let $=this.geometry,Z=this._maxVertexCount,Q=this._maxGeometryCount,W=this._maxIndexCount;if(this._geometryInitialized===!1){for(let Y in J.attributes){let K=J.getAttribute(Y),{array:H,itemSize:G,normalized:q}=K,U=new H.constructor(Z*G),V=new K.constructor(U,G,q);V.setUsage(K.usage),$.setAttribute(Y,V)}if(J.getIndex()!==null){let Y=Z>65536?new Uint32Array(W):new Uint16Array(W);$.setIndex(new $$(Y,1))}let X=Q>65536?new Uint32Array(Z):new Uint16Array(Z);$.setAttribute(k0,new $$(X,1)),this._geometryInitialized=!0}}_validateGeometry(J){if(J.getAttribute(k0))throw Error(`BatchedMesh: Geometry cannot use attribute "${k0}"`);let $=this.geometry;if(Boolean(J.getIndex())!==Boolean($.getIndex()))throw Error('BatchedMesh: All geometries must consistently have "index".');for(let Z in $.attributes){if(Z===k0)continue;if(!J.hasAttribute(Z))throw Error(`BatchedMesh: Added geometry missing "${Z}". All geometries must have consistent attributes.`);let Q=J.getAttribute(Z),W=$.getAttribute(Z);if(Q.itemSize!==W.itemSize||Q.normalized!==W.normalized)throw Error("BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}setCustomSort(J){return this.customSort=J,this}computeBoundingBox(){if(this.boundingBox===null)this.boundingBox=new T$;let J=this._geometryCount,$=this.boundingBox,Z=this._active;$.makeEmpty();for(let Q=0;Q<J;Q++){if(Z[Q]===!1)continue;this.getMatrixAt(Q,w8),this.getBoundingBoxAt(Q,Z9).applyMatrix4(w8),$.union(Z9)}}computeBoundingSphere(){if(this.boundingSphere===null)this.boundingSphere=new w$;let J=this._geometryCount,$=this.boundingSphere,Z=this._active;$.makeEmpty();for(let Q=0;Q<J;Q++){if(Z[Q]===!1)continue;this.getMatrixAt(Q,w8),this.getBoundingSphereAt(Q,p8).applyMatrix4(w8),$.union(p8)}}addGeometry(J,$=-1,Z=-1){if(this._initializeGeometry(J),this._validateGeometry(J),this._geometryCount>=this._maxGeometryCount)throw Error("BatchedMesh: Maximum geometry count reached.");let Q={vertexStart:-1,vertexCount:-1,indexStart:-1,indexCount:-1},W=null,X=this._reservedRanges,Y=this._drawRanges,K=this._bounds;if(this._geometryCount!==0)W=X[X.length-1];if($===-1)Q.vertexCount=J.getAttribute("position").count;else Q.vertexCount=$;if(W===null)Q.vertexStart=0;else Q.vertexStart=W.vertexStart+W.vertexCount;let H=J.getIndex(),G=H!==null;if(G){if(Z===-1)Q.indexCount=H.count;else Q.indexCount=Z;if(W===null)Q.indexStart=0;else Q.indexStart=W.indexStart+W.indexCount}if(Q.indexStart!==-1&&Q.indexStart+Q.indexCount>this._maxIndexCount||Q.vertexStart+Q.vertexCount>this._maxVertexCount)throw Error("BatchedMesh: Reserved space request exceeds the maximum buffer size.");let q=this._visibility,U=this._active,V=this._matricesTexture,F=this._matricesTexture.image.data;q.push(!0),U.push(!0);let _=this._geometryCount;this._geometryCount++,LV.toArray(F,_*16),V.needsUpdate=!0,X.push(Q),Y.push({start:G?Q.indexStart:Q.vertexStart,count:-1}),K.push({boxInitialized:!1,box:new T$,sphereInitialized:!1,sphere:new w$});let D=this.geometry.getAttribute(k0);for(let E=0;E<Q.vertexCount;E++)D.setX(Q.vertexStart+E,_);return D.needsUpdate=!0,this.setGeometryAt(_,J),_}setGeometryAt(J,$){if(J>=this._geometryCount)throw Error("BatchedMesh: Maximum geometry count reached.");this._validateGeometry($);let Z=this.geometry,Q=Z.getIndex()!==null,W=Z.getIndex(),X=$.getIndex(),Y=this._reservedRanges[J];if(Q&&X.count>Y.indexCount||$.attributes.position.count>Y.vertexCount)throw Error("BatchedMesh: Reserved space not large enough for provided geometry.");let{vertexStart:K,vertexCount:H}=Y;for(let V in Z.attributes){if(V===k0)continue;let F=$.getAttribute(V),_=Z.getAttribute(V);CV(F,_,K);let D=F.itemSize;for(let E=F.count,N=H;E<N;E++){let R=K+E;for(let O=0;O<D;O++)_.setComponent(R,O,0)}_.needsUpdate=!0}if(Q){let V=Y.indexStart;for(let F=0;F<X.count;F++)W.setX(V+F,K+X.getX(F));for(let F=X.count,_=Y.indexCount;F<_;F++)W.setX(V+F,K);W.needsUpdate=!0}let G=this._bounds[J];if($.boundingBox!==null)G.box.copy($.boundingBox),G.boxInitialized=!0;else G.boxInitialized=!1;if($.boundingSphere!==null)G.sphere.copy($.boundingSphere),G.sphereInitialized=!0;else G.sphereInitialized=!1;let q=this._drawRanges[J],U=$.getAttribute("position");return q.count=Q?X.count:U.count,this._visibilityChanged=!0,J}deleteGeometry(J){let $=this._active;if(J>=$.length||$[J]===!1)return this;return $[J]=!1,this._visibilityChanged=!0,this}getBoundingBoxAt(J,$){if(this._active[J]===!1)return this;let Q=this._bounds[J],W=Q.box,X=this.geometry;if(Q.boxInitialized===!1){W.makeEmpty();let Y=X.index,K=X.attributes.position,H=this._drawRanges[J];for(let G=H.start,q=H.start+H.count;G<q;G++){let U=G;if(Y)U=Y.getX(U);W.expandByPoint(J7.fromBufferAttribute(K,U))}Q.boxInitialized=!0}return $.copy(W),$}getBoundingSphereAt(J,$){if(this._active[J]===!1)return this;let Q=this._bounds[J],W=Q.sphere,X=this.geometry;if(Q.sphereInitialized===!1){W.makeEmpty(),this.getBoundingBoxAt(J,Z9),Z9.getCenter(W.center);let Y=X.index,K=X.attributes.position,H=this._drawRanges[J],G=0;for(let q=H.start,U=H.start+H.count;q<U;q++){let V=q;if(Y)V=Y.getX(V);J7.fromBufferAttribute(K,V),G=Math.max(G,W.center.distanceToSquared(J7))}W.radius=Math.sqrt(G),Q.sphereInitialized=!0}return $.copy(W),$}setMatrixAt(J,$){let Z=this._active,Q=this._matricesTexture,W=this._matricesTexture.image.data,X=this._geometryCount;if(J>=X||Z[J]===!1)return this;return $.toArray(W,J*16),Q.needsUpdate=!0,this}getMatrixAt(J,$){let Z=this._active,Q=this._matricesTexture.image.data,W=this._geometryCount;if(J>=W||Z[J]===!1)return null;return $.fromArray(Q,J*16)}setVisibleAt(J,$){let Z=this._visibility,Q=this._active,W=this._geometryCount;if(J>=W||Q[J]===!1||Z[J]===$)return this;return Z[J]=$,this._visibilityChanged=!0,this}getVisibleAt(J){let $=this._visibility,Z=this._active,Q=this._geometryCount;if(J>=Q||Z[J]===!1)return!1;return $[J]}raycast(J,$){let Z=this._visibility,Q=this._active,W=this._drawRanges,X=this._geometryCount,Y=this.matrixWorld,K=this.geometry;if(P$.material=this.material,P$.geometry.index=K.index,P$.geometry.attributes=K.attributes,P$.geometry.boundingBox===null)P$.geometry.boundingBox=new T$;if(P$.geometry.boundingSphere===null)P$.geometry.boundingSphere=new w$;for(let H=0;H<X;H++){if(!Z[H]||!Q[H])continue;let G=W[H];P$.geometry.setDrawRange(G.start,G.count),this.getMatrixAt(H,P$.matrixWorld).premultiply(Y),this.getBoundingBoxAt(H,P$.geometry.boundingBox),this.getBoundingSphereAt(H,P$.geometry.boundingSphere),P$.raycast(J,Q9);for(let q=0,U=Q9.length;q<U;q++){let V=Q9[q];V.object=this,V.batchId=H,$.push(V)}Q9.length=0}P$.material=null,P$.geometry.index=null,P$.geometry.attributes={},P$.geometry.setDrawRange(0,1/0)}copy(J){return super.copy(J),this.geometry=J.geometry.clone(),this.perObjectFrustumCulled=J.perObjectFrustumCulled,this.sortObjects=J.sortObjects,this.boundingBox=J.boundingBox!==null?J.boundingBox.clone():null,this.boundingSphere=J.boundingSphere!==null?J.boundingSphere.clone():null,this._drawRanges=J._drawRanges.map(($)=>({...$})),this._reservedRanges=J._reservedRanges.map(($)=>({...$})),this._visibility=J._visibility.slice(),this._active=J._active.slice(),this._bounds=J._bounds.map(($)=>({boxInitialized:$.boxInitialized,box:$.box.clone(),sphereInitialized:$.sphereInitialized,sphere:$.sphere.clone()})),this._maxGeometryCount=J._maxGeometryCount,this._maxVertexCount=J._maxVertexCount,this._maxIndexCount=J._maxIndexCount,this._geometryInitialized=J._geometryInitialized,this._geometryCount=J._geometryCount,this._multiDrawCounts=J._multiDrawCounts.slice(),this._multiDrawStarts=J._multiDrawStarts.slice(),this._matricesTexture=J._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.slice(),this}dispose(){return this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this}onBeforeRender(J,$,Z,Q,W){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let X=Q.getIndex(),Y=X===null?1:X.array.BYTES_PER_ELEMENT,K=this._visibility,H=this._multiDrawStarts,G=this._multiDrawCounts,q=this._drawRanges,U=this.perObjectFrustumCulled;if(U)DQ.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse).multiply(this.matrixWorld),u6.setFromProjectionMatrix(DQ,J.isWebGPURenderer?2001:2000);let V=0;if(this.sortObjects){_Q.copy(this.matrixWorld).invert(),J7.setFromMatrixPosition(Z.matrixWorld).applyMatrix4(_Q);for(let D=0,E=K.length;D<E;D++)if(K[D]){this.getMatrixAt(D,w8),this.getBoundingSphereAt(D,p8).applyMatrix4(w8);let N=!1;if(U)N=!u6.intersectsSphere(p8);if(!N){let R=J7.distanceTo(p8.center);l6.push(q[D],R)}}let F=l6.list,_=this.customSort;if(_===null)F.sort(W.transparent?kV:wV);else _.call(this,F,Z);for(let D=0,E=F.length;D<E;D++){let N=F[D];H[V]=N.start*Y,G[V]=N.count,V++}l6.reset()}else for(let F=0,_=K.length;F<_;F++)if(K[F]){let D=!1;if(U)this.getMatrixAt(F,w8),this.getBoundingSphereAt(F,p8).applyMatrix4(w8),D=!u6.intersectsSphere(p8);if(!D){let E=q[F];H[V]=E.start*Y,G[V]=E.count,V++}}this._multiDrawCount=V,this._visibilityChanged=!1}onBeforeShadow(J,$,Z,Q,W,X){this.onBeforeRender(J,null,Q,W,X)}}class S$ extends k${constructor(J){super();this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new NJ(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.linewidth=J.linewidth,this.linecap=J.linecap,this.linejoin=J.linejoin,this.fog=J.fog,this}}var RQ=new k,OQ=new k,MQ=new jJ,d6=new _8,W9=new w$;class E8 extends tJ{constructor(J=new mJ,$=new S$){super();this.isLine=!0,this.type="Line",this.geometry=J,this.material=$,this.updateMorphTargets()}copy(J,$){return super.copy(J,$),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}computeLineDistances(){let J=this.geometry;if(J.index===null){let $=J.attributes.position,Z=[0];for(let Q=1,W=$.count;Q<W;Q++)RQ.fromBufferAttribute($,Q-1),OQ.fromBufferAttribute($,Q),Z[Q]=Z[Q-1],Z[Q]+=RQ.distanceTo(OQ);J.setAttribute("lineDistance",new wJ(Z,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(J,$){let Z=this.geometry,Q=this.matrixWorld,W=J.params.Line.threshold,X=Z.drawRange;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(W9.copy(Z.boundingSphere),W9.applyMatrix4(Q),W9.radius+=W,J.ray.intersectsSphere(W9)===!1)return;MQ.copy(Q).invert(),d6.copy(J.ray).applyMatrix4(MQ);let Y=W/((this.scale.x+this.scale.y+this.scale.z)/3),K=Y*Y,H=new k,G=new k,q=new k,U=new k,V=this.isLineSegments?2:1,F=Z.index,D=Z.attributes.position;if(F!==null){let E=Math.max(0,X.start),N=Math.min(F.count,X.start+X.count);for(let R=E,O=N-1;R<O;R+=V){let I=F.getX(R),A=F.getX(R+1);if(H.fromBufferAttribute(D,I),G.fromBufferAttribute(D,A),d6.distanceSqToSegment(H,G,U,q)>K)continue;U.applyMatrix4(this.matrixWorld);let P=J.ray.origin.distanceTo(U);if(P<J.near||P>J.far)continue;$.push({distance:P,point:q.clone().applyMatrix4(this.matrixWorld),index:R,face:null,faceIndex:null,object:this})}}else{let E=Math.max(0,X.start),N=Math.min(D.count,X.start+X.count);for(let R=E,O=N-1;R<O;R+=V){if(H.fromBufferAttribute(D,R),G.fromBufferAttribute(D,R+1),d6.distanceSqToSegment(H,G,U,q)>K)continue;U.applyMatrix4(this.matrixWorld);let A=J.ray.origin.distanceTo(U);if(A<J.near||A>J.far)continue;$.push({distance:A,point:q.clone().applyMatrix4(this.matrixWorld),index:R,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let $=this.geometry.morphAttributes,Z=Object.keys($);if(Z.length>0){let Q=$[Z[0]];if(Q!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,X=Q.length;W<X;W++){let Y=Q[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=W}}}}}var zQ=new k,BQ=new k;class $8 extends E8{constructor(J,$){super(J,$);this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let J=this.geometry;if(J.index===null){let $=J.attributes.position,Z=[];for(let Q=0,W=$.count;Q<W;Q+=2)zQ.fromBufferAttribute($,Q),BQ.fromBufferAttribute($,Q+1),Z[Q]=Q===0?0:Z[Q-1],Z[Q+1]=Z[Q]+zQ.distanceTo(BQ);J.setAttribute("lineDistance",new wJ(Z,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class P5 extends E8{constructor(J,$){super(J,$);this.isLineLoop=!0,this.type="LineLoop"}}class h9 extends k${constructor(J){super();this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new NJ(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.alphaMap=J.alphaMap,this.size=J.size,this.sizeAttenuation=J.sizeAttenuation,this.fog=J.fog,this}}var IQ=new jJ,$5=new _8,X9=new w$,Y9=new k;class T5 extends tJ{constructor(J=new mJ,$=new h9){super();this.isPoints=!0,this.type="Points",this.geometry=J,this.material=$,this.updateMorphTargets()}copy(J,$){return super.copy(J,$),this.material=Array.isArray(J.material)?J.material.slice():J.material,this.geometry=J.geometry,this}raycast(J,$){let Z=this.geometry,Q=this.matrixWorld,W=J.params.Points.threshold,X=Z.drawRange;if(Z.boundingSphere===null)Z.computeBoundingSphere();if(X9.copy(Z.boundingSphere),X9.applyMatrix4(Q),X9.radius+=W,J.ray.intersectsSphere(X9)===!1)return;IQ.copy(Q).invert(),$5.copy(J.ray).applyMatrix4(IQ);let Y=W/((this.scale.x+this.scale.y+this.scale.z)/3),K=Y*Y,H=Z.index,q=Z.attributes.position;if(H!==null){let U=Math.max(0,X.start),V=Math.min(H.count,X.start+X.count);for(let F=U,_=V;F<_;F++){let D=H.getX(F);Y9.fromBufferAttribute(q,D),wQ(Y9,D,K,Q,J,$,this)}}else{let U=Math.max(0,X.start),V=Math.min(q.count,X.start+X.count);for(let F=U,_=V;F<_;F++)Y9.fromBufferAttribute(q,F),wQ(Y9,F,K,Q,J,$,this)}}updateMorphTargets(){let $=this.geometry.morphAttributes,Z=Object.keys($);if(Z.length>0){let Q=$[Z[0]];if(Q!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let W=0,X=Q.length;W<X;W++){let Y=Q[W].name||String(W);this.morphTargetInfluences.push(0),this.morphTargetDictionary[Y]=W}}}}}function wQ(J,$,Z,Q,W,X,Y){let K=$5.distanceSqToPoint(J);if(K<Z){let H=new k;$5.closestPointToPoint(J,H),H.applyMatrix4(Q);let G=W.ray.origin.distanceTo(H);if(G<W.near||G>W.far)return;X.push({distance:G,distanceToRay:Math.sqrt(K),point:H,index:$,face:null,object:Y})}}class kW extends F${constructor(J,$,Z,Q,W,X,Y,K,H){super(J,$,Z,Q,W,X,Y,K,H);this.isVideoTexture=!0,this.minFilter=X!==void 0?X:1006,this.magFilter=W!==void 0?W:1006,this.generateMipmaps=!1;let G=this;function q(){G.needsUpdate=!0,J.requestVideoFrameCallback(q)}if("requestVideoFrameCallback"in J)J.requestVideoFrameCallback(q)}clone(){return new this.constructor(this.image).copy(this)}update(){let J=this.image;if("requestVideoFrameCallback"in J===!1&&J.readyState>=J.HAVE_CURRENT_DATA)this.needsUpdate=!0}}class LW extends F${constructor(J,$){super({width:J,height:$});this.isFramebufferTexture=!0,this.magFilter=1003,this.minFilter=1003,this.generateMipmaps=!1,this.needsUpdate=!0}}class R7 extends F${constructor(J,$,Z,Q,W,X,Y,K,H,G,q,U){super(null,X,Y,K,H,G,Q,W,q,U);this.isCompressedTexture=!0,this.image={width:$,height:Z},this.mipmaps=J,this.flipY=!1,this.generateMipmaps=!1}}class CW extends R7{constructor(J,$,Z,Q,W,X){super(J,$,Z,W,X);this.isCompressedArrayTexture=!0,this.image.depth=Q,this.wrapR=1001}}class AW extends R7{constructor(J,$,Z){super(void 0,J[0].width,J[0].height,$,Z,301);this.isCompressedCubeTexture=!0,this.isCubeTexture=!0,this.image=J}}class PW extends F${constructor(J,$,Z,Q,W,X,Y,K,H){super(J,$,Z,Q,W,X,Y,K,H);this.isCanvasTexture=!0,this.needsUpdate=!0}}class n${constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(J,$){let Z=this.getUtoTmapping(J);return this.getPoint(Z,$)}getPoints(J=5){let $=[];for(let Z=0;Z<=J;Z++)$.push(this.getPoint(Z/J));return $}getSpacedPoints(J=5){let $=[];for(let Z=0;Z<=J;Z++)$.push(this.getPointAt(Z/J));return $}getLength(){let J=this.getLengths();return J[J.length-1]}getLengths(J=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===J+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let $=[],Z,Q=this.getPoint(0),W=0;$.push(0);for(let X=1;X<=J;X++)Z=this.getPoint(X/J),W+=Z.distanceTo(Q),$.push(W),Q=Z;return this.cacheArcLengths=$,$}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(J,$){let Z=this.getLengths(),Q=0,W=Z.length,X;if($)X=$;else X=J*Z[W-1];let Y=0,K=W-1,H;while(Y<=K)if(Q=Math.floor(Y+(K-Y)/2),H=Z[Q]-X,H<0)Y=Q+1;else if(H>0)K=Q-1;else{K=Q;break}if(Q=K,Z[Q]===X)return Q/(W-1);let G=Z[Q],U=Z[Q+1]-G,V=(X-G)/U;return(Q+V)/(W-1)}getTangent(J,$){let Q=J-0.0001,W=J+0.0001;if(Q<0)Q=0;if(W>1)W=1;let X=this.getPoint(Q),Y=this.getPoint(W),K=$||(X.isVector2?new l:new k);return K.copy(Y).sub(X).normalize(),K}getTangentAt(J,$){let Z=this.getUtoTmapping(J);return this.getTangent(Z,$)}computeFrenetFrames(J,$){let Z=new k,Q=[],W=[],X=[],Y=new k,K=new jJ;for(let V=0;V<=J;V++){let F=V/J;Q[V]=this.getTangentAt(F,new k)}W[0]=new k,X[0]=new k;let H=Number.MAX_VALUE,G=Math.abs(Q[0].x),q=Math.abs(Q[0].y),U=Math.abs(Q[0].z);if(G<=H)H=G,Z.set(1,0,0);if(q<=H)H=q,Z.set(0,1,0);if(U<=H)Z.set(0,0,1);Y.crossVectors(Q[0],Z).normalize(),W[0].crossVectors(Q[0],Y),X[0].crossVectors(Q[0],W[0]);for(let V=1;V<=J;V++){if(W[V]=W[V-1].clone(),X[V]=X[V-1].clone(),Y.crossVectors(Q[V-1],Q[V]),Y.length()>Number.EPSILON){Y.normalize();let F=Math.acos(G$(Q[V-1].dot(Q[V]),-1,1));W[V].applyMatrix4(K.makeRotationAxis(Y,F))}X[V].crossVectors(Q[V],W[V])}if($===!0){let V=Math.acos(G$(W[0].dot(W[J]),-1,1));if(V/=J,Q[0].dot(Y.crossVectors(W[0],W[J]))>0)V=-V;for(let F=1;F<=J;F++)W[F].applyMatrix4(K.makeRotationAxis(Q[F],V*F)),X[F].crossVectors(Q[F],W[F])}return{tangents:Q,normals:W,binormals:X}}clone(){return new this.constructor().copy(this)}copy(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}toJSON(){let J={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return J.arcLengthDivisions=this.arcLengthDivisions,J.type=this.type,J}fromJSON(J){return this.arcLengthDivisions=J.arcLengthDivisions,this}}class O7 extends n${constructor(J=0,$=0,Z=1,Q=1,W=0,X=Math.PI*2,Y=!1,K=0){super();this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=J,this.aY=$,this.xRadius=Z,this.yRadius=Q,this.aStartAngle=W,this.aEndAngle=X,this.aClockwise=Y,this.aRotation=K}getPoint(J,$){let Z=$||new l,Q=Math.PI*2,W=this.aEndAngle-this.aStartAngle,X=Math.abs(W)<Number.EPSILON;while(W<0)W+=Q;while(W>Q)W-=Q;if(W<Number.EPSILON)if(X)W=0;else W=Q;if(this.aClockwise===!0&&!X)if(W===Q)W=-Q;else W=W-Q;let Y=this.aStartAngle+J*W,K=this.aX+this.xRadius*Math.cos(Y),H=this.aY+this.yRadius*Math.sin(Y);if(this.aRotation!==0){let G=Math.cos(this.aRotation),q=Math.sin(this.aRotation),U=K-this.aX,V=H-this.aY;K=U*G-V*q+this.aX,H=U*q+V*G+this.aY}return Z.set(K,H)}copy(J){return super.copy(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}toJSON(){let J=super.toJSON();return J.aX=this.aX,J.aY=this.aY,J.xRadius=this.xRadius,J.yRadius=this.yRadius,J.aStartAngle=this.aStartAngle,J.aEndAngle=this.aEndAngle,J.aClockwise=this.aClockwise,J.aRotation=this.aRotation,J}fromJSON(J){return super.fromJSON(J),this.aX=J.aX,this.aY=J.aY,this.xRadius=J.xRadius,this.yRadius=J.yRadius,this.aStartAngle=J.aStartAngle,this.aEndAngle=J.aEndAngle,this.aClockwise=J.aClockwise,this.aRotation=J.aRotation,this}}class S5 extends O7{constructor(J,$,Z,Q,W,X){super(J,$,Z,Z,Q,W,X);this.isArcCurve=!0,this.type="ArcCurve"}}function f5(){let J=0,$=0,Z=0,Q=0;function W(X,Y,K,H){J=X,$=K,Z=-3*X+3*Y-2*K-H,Q=2*X-2*Y+K+H}return{initCatmullRom:function(X,Y,K,H,G){W(Y,K,G*(K-X),G*(H-Y))},initNonuniformCatmullRom:function(X,Y,K,H,G,q,U){let V=(Y-X)/G-(K-X)/(G+q)+(K-Y)/q,F=(K-Y)/q-(H-Y)/(q+U)+(H-K)/U;V*=q,F*=q,W(Y,K,V,F)},calc:function(X){let Y=X*X,K=Y*X;return J+$*X+Z*Y+Q*K}}}var K9=new k,c6=new f5,n6=new f5,s6=new f5;class y5 extends n${constructor(J=[],$=!1,Z="centripetal",Q=0.5){super();this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=J,this.closed=$,this.curveType=Z,this.tension=Q}getPoint(J,$=new k){let Z=$,Q=this.points,W=Q.length,X=(W-(this.closed?0:1))*J,Y=Math.floor(X),K=X-Y;if(this.closed)Y+=Y>0?0:(Math.floor(Math.abs(Y)/W)+1)*W;else if(K===0&&Y===W-1)Y=W-2,K=1;let H,G;if(this.closed||Y>0)H=Q[(Y-1)%W];else K9.subVectors(Q[0],Q[1]).add(Q[0]),H=K9;let q=Q[Y%W],U=Q[(Y+1)%W];if(this.closed||Y+2<W)G=Q[(Y+2)%W];else K9.subVectors(Q[W-1],Q[W-2]).add(Q[W-1]),G=K9;if(this.curveType==="centripetal"||this.curveType==="chordal"){let V=this.curveType==="chordal"?0.5:0.25,F=Math.pow(H.distanceToSquared(q),V),_=Math.pow(q.distanceToSquared(U),V),D=Math.pow(U.distanceToSquared(G),V);if(_<0.0001)_=1;if(F<0.0001)F=_;if(D<0.0001)D=_;c6.initNonuniformCatmullRom(H.x,q.x,U.x,G.x,F,_,D),n6.initNonuniformCatmullRom(H.y,q.y,U.y,G.y,F,_,D),s6.initNonuniformCatmullRom(H.z,q.z,U.z,G.z,F,_,D)}else if(this.curveType==="catmullrom")c6.initCatmullRom(H.x,q.x,U.x,G.x,this.tension),n6.initCatmullRom(H.y,q.y,U.y,G.y,this.tension),s6.initCatmullRom(H.z,q.z,U.z,G.z,this.tension);return Z.set(c6.calc(K),n6.calc(K),s6.calc(K)),Z}copy(J){super.copy(J),this.points=[];for(let $=0,Z=J.points.length;$<Z;$++){let Q=J.points[$];this.points.push(Q.clone())}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}toJSON(){let J=super.toJSON();J.points=[];for(let $=0,Z=this.points.length;$<Z;$++){let Q=this.points[$];J.points.push(Q.toArray())}return J.closed=this.closed,J.curveType=this.curveType,J.tension=this.tension,J}fromJSON(J){super.fromJSON(J),this.points=[];for(let $=0,Z=J.points.length;$<Z;$++){let Q=J.points[$];this.points.push(new k().fromArray(Q))}return this.closed=J.closed,this.curveType=J.curveType,this.tension=J.tension,this}}function kQ(J,$,Z,Q,W){let X=(Q-$)*0.5,Y=(W-Z)*0.5,K=J*J,H=J*K;return(2*Z-2*Q+X+Y)*H+(-3*Z+3*Q-2*X-Y)*K+X*J+Z}function AV(J,$){let Z=1-J;return Z*Z*$}function PV(J,$){return 2*(1-J)*J*$}function TV(J,$){return J*J*$}function Y7(J,$,Z,Q){return AV(J,$)+PV(J,Z)+TV(J,Q)}function SV(J,$){let Z=1-J;return Z*Z*Z*$}function fV(J,$){let Z=1-J;return 3*Z*Z*J*$}function yV(J,$){return 3*(1-J)*J*J*$}function jV(J,$){return J*J*J*$}function K7(J,$,Z,Q,W){return SV(J,$)+fV(J,Z)+yV(J,Q)+jV(J,W)}class g9 extends n${constructor(J=new l,$=new l,Z=new l,Q=new l){super();this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=J,this.v1=$,this.v2=Z,this.v3=Q}getPoint(J,$=new l){let Z=$,Q=this.v0,W=this.v1,X=this.v2,Y=this.v3;return Z.set(K7(J,Q.x,W.x,X.x,Y.x),K7(J,Q.y,W.y,X.y,Y.y)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class j5 extends n${constructor(J=new k,$=new k,Z=new k,Q=new k){super();this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=J,this.v1=$,this.v2=Z,this.v3=Q}getPoint(J,$=new k){let Z=$,Q=this.v0,W=this.v1,X=this.v2,Y=this.v3;return Z.set(K7(J,Q.x,W.x,X.x,Y.x),K7(J,Q.y,W.y,X.y,Y.y),K7(J,Q.z,W.z,X.z,Y.z)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this.v3.copy(J.v3),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J.v3=this.v3.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this.v3.fromArray(J.v3),this}}class p9 extends n${constructor(J=new l,$=new l){super();this.isLineCurve=!0,this.type="LineCurve",this.v1=J,this.v2=$}getPoint(J,$=new l){let Z=$;if(J===1)Z.copy(this.v2);else Z.copy(this.v2).sub(this.v1),Z.multiplyScalar(J).add(this.v1);return Z}getPointAt(J,$){return this.getPoint(J,$)}getTangent(J,$=new l){return $.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,$){return this.getTangent(J,$)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class b5 extends n${constructor(J=new k,$=new k){super();this.isLineCurve3=!0,this.type="LineCurve3",this.v1=J,this.v2=$}getPoint(J,$=new k){let Z=$;if(J===1)Z.copy(this.v2);else Z.copy(this.v2).sub(this.v1),Z.multiplyScalar(J).add(this.v1);return Z}getPointAt(J,$){return this.getPoint(J,$)}getTangent(J,$=new k){return $.subVectors(this.v2,this.v1).normalize()}getTangentAt(J,$){return this.getTangent(J,$)}copy(J){return super.copy(J),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class m9 extends n${constructor(J=new l,$=new l,Z=new l){super();this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=J,this.v1=$,this.v2=Z}getPoint(J,$=new l){let Z=$,Q=this.v0,W=this.v1,X=this.v2;return Z.set(Y7(J,Q.x,W.x,X.x),Y7(J,Q.y,W.y,X.y)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class u9 extends n${constructor(J=new k,$=new k,Z=new k){super();this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=J,this.v1=$,this.v2=Z}getPoint(J,$=new k){let Z=$,Q=this.v0,W=this.v1,X=this.v2;return Z.set(Y7(J,Q.x,W.x,X.x),Y7(J,Q.y,W.y,X.y),Y7(J,Q.z,W.z,X.z)),Z}copy(J){return super.copy(J),this.v0.copy(J.v0),this.v1.copy(J.v1),this.v2.copy(J.v2),this}toJSON(){let J=super.toJSON();return J.v0=this.v0.toArray(),J.v1=this.v1.toArray(),J.v2=this.v2.toArray(),J}fromJSON(J){return super.fromJSON(J),this.v0.fromArray(J.v0),this.v1.fromArray(J.v1),this.v2.fromArray(J.v2),this}}class l9 extends n${constructor(J=[]){super();this.isSplineCurve=!0,this.type="SplineCurve",this.points=J}getPoint(J,$=new l){let Z=$,Q=this.points,W=(Q.length-1)*J,X=Math.floor(W),Y=W-X,K=Q[X===0?X:X-1],H=Q[X],G=Q[X>Q.length-2?Q.length-1:X+1],q=Q[X>Q.length-3?Q.length-1:X+2];return Z.set(kQ(Y,K.x,H.x,G.x,q.x),kQ(Y,K.y,H.y,G.y,q.y)),Z}copy(J){super.copy(J),this.points=[];for(let $=0,Z=J.points.length;$<Z;$++){let Q=J.points[$];this.points.push(Q.clone())}return this}toJSON(){let J=super.toJSON();J.points=[];for(let $=0,Z=this.points.length;$<Z;$++){let Q=this.points[$];J.points.push(Q.toArray())}return J}fromJSON(J){super.fromJSON(J),this.points=[];for(let $=0,Z=J.points.length;$<Z;$++){let Q=J.points[$];this.points.push(new l().fromArray(Q))}return this}}var I9=Object.freeze({__proto__:null,ArcCurve:S5,CatmullRomCurve3:y5,CubicBezierCurve:g9,CubicBezierCurve3:j5,EllipseCurve:O7,LineCurve:p9,LineCurve3:b5,QuadraticBezierCurve:m9,QuadraticBezierCurve3:u9,SplineCurve:l9});class x5 extends n${constructor(){super();this.type="CurvePath",this.curves=[],this.autoClose=!1}add(J){this.curves.push(J)}closePath(){let J=this.curves[0].getPoint(0),$=this.curves[this.curves.length-1].getPoint(1);if(!J.equals($)){let Z=J.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new I9[Z]($,J))}return this}getPoint(J,$){let Z=J*this.getLength(),Q=this.getCurveLengths(),W=0;while(W<Q.length){if(Q[W]>=Z){let X=Q[W]-Z,Y=this.curves[W],K=Y.getLength(),H=K===0?0:1-X/K;return Y.getPointAt(H,$)}W++}return null}getLength(){let J=this.getCurveLengths();return J[J.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let J=[],$=0;for(let Z=0,Q=this.curves.length;Z<Q;Z++)$+=this.curves[Z].getLength(),J.push($);return this.cacheLengths=J,J}getSpacedPoints(J=40){let $=[];for(let Z=0;Z<=J;Z++)$.push(this.getPoint(Z/J));if(this.autoClose)$.push($[0]);return $}getPoints(J=12){let $=[],Z;for(let Q=0,W=this.curves;Q<W.length;Q++){let X=W[Q],Y=X.isEllipseCurve?J*2:X.isLineCurve||X.isLineCurve3?1:X.isSplineCurve?J*X.points.length:J,K=X.getPoints(Y);for(let H=0;H<K.length;H++){let G=K[H];if(Z&&Z.equals(G))continue;$.push(G),Z=G}}if(this.autoClose&&$.length>1&&!$[$.length-1].equals($[0]))$.push($[0]);return $}copy(J){super.copy(J),this.curves=[];for(let $=0,Z=J.curves.length;$<Z;$++){let Q=J.curves[$];this.curves.push(Q.clone())}return this.autoClose=J.autoClose,this}toJSON(){let J=super.toJSON();J.autoClose=this.autoClose,J.curves=[];for(let $=0,Z=this.curves.length;$<Z;$++){let Q=this.curves[$];J.curves.push(Q.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.autoClose=J.autoClose,this.curves=[];for(let $=0,Z=J.curves.length;$<Z;$++){let Q=J.curves[$];this.curves.push(new I9[Q.type]().fromJSON(Q))}return this}}class y0 extends x5{constructor(J){super();if(this.type="Path",this.currentPoint=new l,J)this.setFromPoints(J)}setFromPoints(J){this.moveTo(J[0].x,J[0].y);for(let $=1,Z=J.length;$<Z;$++)this.lineTo(J[$].x,J[$].y);return this}moveTo(J,$){return this.currentPoint.set(J,$),this}lineTo(J,$){let Z=new p9(this.currentPoint.clone(),new l(J,$));return this.curves.push(Z),this.currentPoint.set(J,$),this}quadraticCurveTo(J,$,Z,Q){let W=new m9(this.currentPoint.clone(),new l(J,$),new l(Z,Q));return this.curves.push(W),this.currentPoint.set(Z,Q),this}bezierCurveTo(J,$,Z,Q,W,X){let Y=new g9(this.currentPoint.clone(),new l(J,$),new l(Z,Q),new l(W,X));return this.curves.push(Y),this.currentPoint.set(W,X),this}splineThru(J){let $=[this.currentPoint.clone()].concat(J),Z=new l9($);return this.curves.push(Z),this.currentPoint.copy(J[J.length-1]),this}arc(J,$,Z,Q,W,X){let Y=this.currentPoint.x,K=this.currentPoint.y;return this.absarc(J+Y,$+K,Z,Q,W,X),this}absarc(J,$,Z,Q,W,X){return this.absellipse(J,$,Z,Z,Q,W,X),this}ellipse(J,$,Z,Q,W,X,Y,K){let H=this.currentPoint.x,G=this.currentPoint.y;return this.absellipse(J+H,$+G,Z,Q,W,X,Y,K),this}absellipse(J,$,Z,Q,W,X,Y,K){let H=new O7(J,$,Z,Q,W,X,Y,K);if(this.curves.length>0){let q=H.getPoint(0);if(!q.equals(this.currentPoint))this.lineTo(q.x,q.y)}this.curves.push(H);let G=H.getPoint(1);return this.currentPoint.copy(G),this}copy(J){return super.copy(J),this.currentPoint.copy(J.currentPoint),this}toJSON(){let J=super.toJSON();return J.currentPoint=this.currentPoint.toArray(),J}fromJSON(J){return super.fromJSON(J),this.currentPoint.fromArray(J.currentPoint),this}}class M7 extends mJ{constructor(J=[new l(0,-0.5),new l(0.5,0),new l(0,0.5)],$=12,Z=0,Q=Math.PI*2){super();this.type="LatheGeometry",this.parameters={points:J,segments:$,phiStart:Z,phiLength:Q},$=Math.floor($),Q=G$(Q,0,Math.PI*2);let W=[],X=[],Y=[],K=[],H=[],G=1/$,q=new k,U=new l,V=new k,F=new k,_=new k,D=0,E=0;for(let N=0;N<=J.length-1;N++)switch(N){case 0:D=J[N+1].x-J[N].x,E=J[N+1].y-J[N].y,V.x=E*1,V.y=-D,V.z=E*0,_.copy(V),V.normalize(),K.push(V.x,V.y,V.z);break;case J.length-1:K.push(_.x,_.y,_.z);break;default:D=J[N+1].x-J[N].x,E=J[N+1].y-J[N].y,V.x=E*1,V.y=-D,V.z=E*0,F.copy(V),V.x+=_.x,V.y+=_.y,V.z+=_.z,V.normalize(),K.push(V.x,V.y,V.z),_.copy(F)}for(let N=0;N<=$;N++){let R=Z+N*G*Q,O=Math.sin(R),I=Math.cos(R);for(let A=0;A<=J.length-1;A++){q.x=J[A].x*O,q.y=J[A].y,q.z=J[A].x*I,X.push(q.x,q.y,q.z),U.x=N/$,U.y=A/(J.length-1),Y.push(U.x,U.y);let B=K[3*A+0]*O,P=K[3*A+1],j=K[3*A+0]*I;H.push(B,P,j)}}for(let N=0;N<$;N++)for(let R=0;R<J.length-1;R++){let O=R+N*J.length,I=O,A=O+J.length,B=O+J.length+1,P=O+1;W.push(I,A,P),W.push(B,P,A)}this.setIndex(W),this.setAttribute("position",new wJ(X,3)),this.setAttribute("uv",new wJ(Y,2)),this.setAttribute("normal",new wJ(H,3))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new M7(J.points,J.segments,J.phiStart,J.phiLength)}}class d9 extends M7{constructor(J=1,$=1,Z=4,Q=8){let W=new y0;W.absarc(0,-$/2,J,Math.PI*1.5,0),W.absarc(0,$/2,J,0,Math.PI*0.5);super(W.getPoints(Z),Q);this.type="CapsuleGeometry",this.parameters={radius:J,length:$,capSegments:Z,radialSegments:Q}}static fromJSON(J){return new d9(J.radius,J.length,J.capSegments,J.radialSegments)}}class c9 extends mJ{constructor(J=1,$=32,Z=0,Q=Math.PI*2){super();this.type="CircleGeometry",this.parameters={radius:J,segments:$,thetaStart:Z,thetaLength:Q},$=Math.max(3,$);let W=[],X=[],Y=[],K=[],H=new k,G=new l;X.push(0,0,0),Y.push(0,0,1),K.push(0.5,0.5);for(let q=0,U=3;q<=$;q++,U+=3){let V=Z+q/$*Q;H.x=J*Math.cos(V),H.y=J*Math.sin(V),X.push(H.x,H.y,H.z),Y.push(0,0,1),G.x=(X[U]/J+1)/2,G.y=(X[U+1]/J+1)/2,K.push(G.x,G.y)}for(let q=1;q<=$;q++)W.push(q,q+1,0);this.setIndex(W),this.setAttribute("position",new wJ(X,3)),this.setAttribute("normal",new wJ(Y,3)),this.setAttribute("uv",new wJ(K,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new c9(J.radius,J.segments,J.thetaStart,J.thetaLength)}}class m0 extends mJ{constructor(J=1,$=1,Z=1,Q=32,W=1,X=!1,Y=0,K=Math.PI*2){super();this.type="CylinderGeometry",this.parameters={radiusTop:J,radiusBottom:$,height:Z,radialSegments:Q,heightSegments:W,openEnded:X,thetaStart:Y,thetaLength:K};let H=this;Q=Math.floor(Q),W=Math.floor(W);let G=[],q=[],U=[],V=[],F=0,_=[],D=Z/2,E=0;if(N(),X===!1){if(J>0)R(!0);if($>0)R(!1)}this.setIndex(G),this.setAttribute("position",new wJ(q,3)),this.setAttribute("normal",new wJ(U,3)),this.setAttribute("uv",new wJ(V,2));function N(){let O=new k,I=new k,A=0,B=($-J)/Z;for(let P=0;P<=W;P++){let j=[],z=P/W,C=z*($-J)+J;for(let b=0;b<=Q;b++){let a=b/Q,XJ=a*K+Y,f=Math.sin(XJ),g=Math.cos(XJ);I.x=C*f,I.y=-z*Z+D,I.z=C*g,q.push(I.x,I.y,I.z),O.set(f,B,g).normalize(),U.push(O.x,O.y,O.z),V.push(a,1-z),j.push(F++)}_.push(j)}for(let P=0;P<Q;P++)for(let j=0;j<W;j++){let z=_[j][P],C=_[j+1][P],b=_[j+1][P+1],a=_[j][P+1];G.push(z,C,a),G.push(C,b,a),A+=6}H.addGroup(E,A,0),E+=A}function R(O){let I=F,A=new l,B=new k,P=0,j=O===!0?J:$,z=O===!0?1:-1;for(let b=1;b<=Q;b++)q.push(0,D*z,0),U.push(0,z,0),V.push(0.5,0.5),F++;let C=F;for(let b=0;b<=Q;b++){let XJ=b/Q*K+Y,f=Math.cos(XJ),g=Math.sin(XJ);B.x=j*g,B.y=D*z,B.z=j*f,q.push(B.x,B.y,B.z),U.push(0,z,0),A.x=f*0.5+0.5,A.y=g*0.5*z+0.5,V.push(A.x,A.y),F++}for(let b=0;b<Q;b++){let a=I+b,XJ=C+b;if(O===!0)G.push(XJ,XJ+1,a);else G.push(XJ+1,XJ,a);P+=3}H.addGroup(E,P,O===!0?1:2),E+=P}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new m0(J.radiusTop,J.radiusBottom,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class n9 extends m0{constructor(J=1,$=1,Z=32,Q=1,W=!1,X=0,Y=Math.PI*2){super(0,J,$,Z,Q,W,X,Y);this.type="ConeGeometry",this.parameters={radius:J,height:$,radialSegments:Z,heightSegments:Q,openEnded:W,thetaStart:X,thetaLength:Y}}static fromJSON(J){return new n9(J.radius,J.height,J.radialSegments,J.heightSegments,J.openEnded,J.thetaStart,J.thetaLength)}}class S8 extends mJ{constructor(J=[],$=[],Z=1,Q=0){super();this.type="PolyhedronGeometry",this.parameters={vertices:J,indices:$,radius:Z,detail:Q};let W=[],X=[];if(Y(Q),H(Z),G(),this.setAttribute("position",new wJ(W,3)),this.setAttribute("normal",new wJ(W.slice(),3)),this.setAttribute("uv",new wJ(X,2)),Q===0)this.computeVertexNormals();else this.normalizeNormals();function Y(N){let R=new k,O=new k,I=new k;for(let A=0;A<$.length;A+=3)V($[A+0],R),V($[A+1],O),V($[A+2],I),K(R,O,I,N)}function K(N,R,O,I){let A=I+1,B=[];for(let P=0;P<=A;P++){B[P]=[];let j=N.clone().lerp(O,P/A),z=R.clone().lerp(O,P/A),C=A-P;for(let b=0;b<=C;b++)if(b===0&&P===A)B[P][b]=j;else B[P][b]=j.clone().lerp(z,b/C)}for(let P=0;P<A;P++)for(let j=0;j<2*(A-P)-1;j++){let z=Math.floor(j/2);if(j%2===0)U(B[P][z+1]),U(B[P+1][z]),U(B[P][z]);else U(B[P][z+1]),U(B[P+1][z+1]),U(B[P+1][z])}}function H(N){let R=new k;for(let O=0;O<W.length;O+=3)R.x=W[O+0],R.y=W[O+1],R.z=W[O+2],R.normalize().multiplyScalar(N),W[O+0]=R.x,W[O+1]=R.y,W[O+2]=R.z}function G(){let N=new k;for(let R=0;R<W.length;R+=3){N.x=W[R+0],N.y=W[R+1],N.z=W[R+2];let O=D(N)/2/Math.PI+0.5,I=E(N)/Math.PI+0.5;X.push(O,1-I)}F(),q()}function q(){for(let N=0;N<X.length;N+=6){let R=X[N+0],O=X[N+2],I=X[N+4],A=Math.max(R,O,I),B=Math.min(R,O,I);if(A>0.9&&B<0.1){if(R<0.2)X[N+0]+=1;if(O<0.2)X[N+2]+=1;if(I<0.2)X[N+4]+=1}}}function U(N){W.push(N.x,N.y,N.z)}function V(N,R){let O=N*3;R.x=J[O+0],R.y=J[O+1],R.z=J[O+2]}function F(){let N=new k,R=new k,O=new k,I=new k,A=new l,B=new l,P=new l;for(let j=0,z=0;j<W.length;j+=9,z+=6){N.set(W[j+0],W[j+1],W[j+2]),R.set(W[j+3],W[j+4],W[j+5]),O.set(W[j+6],W[j+7],W[j+8]),A.set(X[z+0],X[z+1]),B.set(X[z+2],X[z+3]),P.set(X[z+4],X[z+5]),I.copy(N).add(R).add(O).divideScalar(3);let C=D(I);_(A,z+0,N,C),_(B,z+2,R,C),_(P,z+4,O,C)}}function _(N,R,O,I){if(I<0&&N.x===1)X[R]=N.x-1;if(O.x===0&&O.z===0)X[R]=I/2/Math.PI+0.5}function D(N){return Math.atan2(N.z,-N.x)}function E(N){return Math.atan2(-N.y,Math.sqrt(N.x*N.x+N.z*N.z))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new S8(J.vertices,J.indices,J.radius,J.details)}}class s9 extends S8{constructor(J=1,$=0){let Z=(1+Math.sqrt(5))/2,Q=1/Z,W=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-Q,-Z,0,-Q,Z,0,Q,-Z,0,Q,Z,-Q,-Z,0,-Q,Z,0,Q,-Z,0,Q,Z,0,-Z,0,-Q,Z,0,-Q,-Z,0,Q,Z,0,Q],X=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(W,X,J,$);this.type="DodecahedronGeometry",this.parameters={radius:J,detail:$}}static fromJSON(J){return new s9(J.radius,J.detail)}}var H9=new k,G9=new k,i6=new k,q9=new v$;class v5 extends mJ{constructor(J=null,$=1){super();if(this.type="EdgesGeometry",this.parameters={geometry:J,thresholdAngle:$},J!==null){let Q=Math.pow(10,4),W=Math.cos(a8*$),X=J.getIndex(),Y=J.getAttribute("position"),K=X?X.count:Y.count,H=[0,0,0],G=["a","b","c"],q=[,,,],U={},V=[];for(let F=0;F<K;F+=3){if(X)H[0]=X.getX(F),H[1]=X.getX(F+1),H[2]=X.getX(F+2);else H[0]=F,H[1]=F+1,H[2]=F+2;let{a:_,b:D,c:E}=q9;if(_.fromBufferAttribute(Y,H[0]),D.fromBufferAttribute(Y,H[1]),E.fromBufferAttribute(Y,H[2]),q9.getNormal(i6),q[0]=`${Math.round(_.x*Q)},${Math.round(_.y*Q)},${Math.round(_.z*Q)}`,q[1]=`${Math.round(D.x*Q)},${Math.round(D.y*Q)},${Math.round(D.z*Q)}`,q[2]=`${Math.round(E.x*Q)},${Math.round(E.y*Q)},${Math.round(E.z*Q)}`,q[0]===q[1]||q[1]===q[2]||q[2]===q[0])continue;for(let N=0;N<3;N++){let R=(N+1)%3,O=q[N],I=q[R],A=q9[G[N]],B=q9[G[R]],P=`${O}_${I}`,j=`${I}_${O}`;if(j in U&&U[j]){if(i6.dot(U[j].normal)<=W)V.push(A.x,A.y,A.z),V.push(B.x,B.y,B.z);U[j]=null}else if(!(P in U))U[P]={index0:H[N],index1:H[R],normal:i6.clone()}}}for(let F in U)if(U[F]){let{index0:_,index1:D}=U[F];H9.fromBufferAttribute(Y,_),G9.fromBufferAttribute(Y,D),V.push(H9.x,H9.y,H9.z),V.push(G9.x,G9.y,G9.z)}this.setAttribute("position",new wJ(V,3))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}}class A8 extends y0{constructor(J){super(J);this.uuid=u$(),this.type="Shape",this.holes=[]}getPointsHoles(J){let $=[];for(let Z=0,Q=this.holes.length;Z<Q;Z++)$[Z]=this.holes[Z].getPoints(J);return $}extractPoints(J){return{shape:this.getPoints(J),holes:this.getPointsHoles(J)}}copy(J){super.copy(J),this.holes=[];for(let $=0,Z=J.holes.length;$<Z;$++){let Q=J.holes[$];this.holes.push(Q.clone())}return this}toJSON(){let J=super.toJSON();J.uuid=this.uuid,J.holes=[];for(let $=0,Z=this.holes.length;$<Z;$++){let Q=this.holes[$];J.holes.push(Q.toJSON())}return J}fromJSON(J){super.fromJSON(J),this.uuid=J.uuid,this.holes=[];for(let $=0,Z=J.holes.length;$<Z;$++){let Q=J.holes[$];this.holes.push(new y0().fromJSON(Q))}return this}}var bV={triangulate:function(J,$,Z=2){let Q=$&&$.length,W=Q?$[0]*Z:J.length,X=TW(J,0,W,Z,!0),Y=[];if(!X||X.next===X.prev)return Y;let K,H,G,q,U,V,F;if(Q)X=pV(J,$,X,Z);if(J.length>80*Z){K=G=J[0],H=q=J[1];for(let _=Z;_<W;_+=Z){if(U=J[_],V=J[_+1],U<K)K=U;if(V<H)H=V;if(U>G)G=U;if(V>q)q=V}F=Math.max(G-K,q-H),F=F!==0?32767/F:0}return G7(X,Y,Z,K,H,F,0),Y}};function TW(J,$,Z,Q,W){let X,Y;if(W===rV(J,$,Z,Q)>0)for(X=$;X<Z;X+=Q)Y=LQ(X,J[X],J[X+1],Y);else for(X=Z-Q;X>=$;X-=Q)Y=LQ(X,J[X],J[X+1],Y);if(Y&&i9(Y,Y.next))U7(Y),Y=Y.next;return Y}function e8(J,$){if(!J)return J;if(!$)$=J;let Z=J,Q;do if(Q=!1,!Z.steiner&&(i9(Z,Z.next)||Y$(Z.prev,Z,Z.next)===0)){if(U7(Z),Z=$=Z.prev,Z===Z.next)break;Q=!0}else Z=Z.next;while(Q||Z!==$);return $}function G7(J,$,Z,Q,W,X,Y){if(!J)return;if(!Y&&X)cV(J,Q,W,X);let K=J,H,G;while(J.prev!==J.next){if(H=J.prev,G=J.next,X?vV(J,Q,W,X):xV(J)){$.push(H.i/Z|0),$.push(J.i/Z|0),$.push(G.i/Z|0),U7(J),J=G.next,K=G.next;continue}if(J=G,J===K){if(!Y)G7(e8(J),$,Z,Q,W,X,1);else if(Y===1)J=hV(e8(J),$,Z),G7(J,$,Z,Q,W,X,2);else if(Y===2)gV(J,$,Z,Q,W,X);break}}}function xV(J){let $=J.prev,Z=J,Q=J.next;if(Y$($,Z,Q)>=0)return!1;let W=$.x,X=Z.x,Y=Q.x,K=$.y,H=Z.y,G=Q.y,q=W<X?W<Y?W:Y:X<Y?X:Y,U=K<H?K<G?K:G:H<G?H:G,V=W>X?W>Y?W:Y:X>Y?X:Y,F=K>H?K>G?K:G:H>G?H:G,_=Q.next;while(_!==$){if(_.x>=q&&_.x<=V&&_.y>=U&&_.y<=F&&P0(W,K,X,H,Y,G,_.x,_.y)&&Y$(_.prev,_,_.next)>=0)return!1;_=_.next}return!0}function vV(J,$,Z,Q){let W=J.prev,X=J,Y=J.next;if(Y$(W,X,Y)>=0)return!1;let K=W.x,H=X.x,G=Y.x,q=W.y,U=X.y,V=Y.y,F=K<H?K<G?K:G:H<G?H:G,_=q<U?q<V?q:V:U<V?U:V,D=K>H?K>G?K:G:H>G?H:G,E=q>U?q>V?q:V:U>V?U:V,N=Z5(F,_,$,Z,Q),R=Z5(D,E,$,Z,Q),O=J.prevZ,I=J.nextZ;while(O&&O.z>=N&&I&&I.z<=R){if(O.x>=F&&O.x<=D&&O.y>=_&&O.y<=E&&O!==W&&O!==Y&&P0(K,q,H,U,G,V,O.x,O.y)&&Y$(O.prev,O,O.next)>=0)return!1;if(O=O.prevZ,I.x>=F&&I.x<=D&&I.y>=_&&I.y<=E&&I!==W&&I!==Y&&P0(K,q,H,U,G,V,I.x,I.y)&&Y$(I.prev,I,I.next)>=0)return!1;I=I.nextZ}while(O&&O.z>=N){if(O.x>=F&&O.x<=D&&O.y>=_&&O.y<=E&&O!==W&&O!==Y&&P0(K,q,H,U,G,V,O.x,O.y)&&Y$(O.prev,O,O.next)>=0)return!1;O=O.prevZ}while(I&&I.z<=R){if(I.x>=F&&I.x<=D&&I.y>=_&&I.y<=E&&I!==W&&I!==Y&&P0(K,q,H,U,G,V,I.x,I.y)&&Y$(I.prev,I,I.next)>=0)return!1;I=I.nextZ}return!0}function hV(J,$,Z){let Q=J;do{let W=Q.prev,X=Q.next.next;if(!i9(W,X)&&SW(W,Q,Q.next,X)&&q7(W,X)&&q7(X,W))$.push(W.i/Z|0),$.push(Q.i/Z|0),$.push(X.i/Z|0),U7(Q),U7(Q.next),Q=J=X;Q=Q.next}while(Q!==J);return e8(Q)}function gV(J,$,Z,Q,W,X){let Y=J;do{let K=Y.next.next;while(K!==Y.prev){if(Y.i!==K.i&&iV(Y,K)){let H=fW(Y,K);Y=e8(Y,Y.next),H=e8(H,H.next),G7(Y,$,Z,Q,W,X,0),G7(H,$,Z,Q,W,X,0);return}K=K.next}Y=Y.next}while(Y!==J)}function pV(J,$,Z,Q){let W=[],X,Y,K,H,G;for(X=0,Y=$.length;X<Y;X++){if(K=$[X]*Q,H=X<Y-1?$[X+1]*Q:J.length,G=TW(J,K,H,Q,!1),G===G.next)G.steiner=!0;W.push(sV(G))}W.sort(mV);for(X=0;X<W.length;X++)Z=uV(W[X],Z);return Z}function mV(J,$){return J.x-$.x}function uV(J,$){let Z=lV(J,$);if(!Z)return $;let Q=fW(Z,J);return e8(Q,Q.next),e8(Z,Z.next)}function lV(J,$){let Z=$,Q=-1/0,W,X=J.x,Y=J.y;do{if(Y<=Z.y&&Y>=Z.next.y&&Z.next.y!==Z.y){let V=Z.x+(Y-Z.y)*(Z.next.x-Z.x)/(Z.next.y-Z.y);if(V<=X&&V>Q){if(Q=V,W=Z.x<Z.next.x?Z:Z.next,V===X)return W}}Z=Z.next}while(Z!==$);if(!W)return null;let K=W,H=W.x,G=W.y,q=1/0,U;Z=W;do{if(X>=Z.x&&Z.x>=H&&X!==Z.x&&P0(Y<G?X:Q,Y,H,G,Y<G?Q:X,Y,Z.x,Z.y)){if(U=Math.abs(Y-Z.y)/(X-Z.x),q7(Z,J)&&(U<q||U===q&&(Z.x>W.x||Z.x===W.x&&dV(W,Z))))W=Z,q=U}Z=Z.next}while(Z!==K);return W}function dV(J,$){return Y$(J.prev,J,$.prev)<0&&Y$($.next,J,J.next)<0}function cV(J,$,Z,Q){let W=J;do{if(W.z===0)W.z=Z5(W.x,W.y,$,Z,Q);W.prevZ=W.prev,W.nextZ=W.next,W=W.next}while(W!==J);W.prevZ.nextZ=null,W.prevZ=null,nV(W)}function nV(J){let $,Z,Q,W,X,Y,K,H,G=1;do{Z=J,J=null,X=null,Y=0;while(Z){Y++,Q=Z,K=0;for($=0;$<G;$++)if(K++,Q=Q.nextZ,!Q)break;H=G;while(K>0||H>0&&Q){if(K!==0&&(H===0||!Q||Z.z<=Q.z))W=Z,Z=Z.nextZ,K--;else W=Q,Q=Q.nextZ,H--;if(X)X.nextZ=W;else J=W;W.prevZ=X,X=W}Z=Q}X.nextZ=null,G*=2}while(Y>1);return J}function Z5(J,$,Z,Q,W){return J=(J-Z)*W|0,$=($-Q)*W|0,J=(J|J<<8)&16711935,J=(J|J<<4)&252645135,J=(J|J<<2)&858993459,J=(J|J<<1)&1431655765,$=($|$<<8)&16711935,$=($|$<<4)&252645135,$=($|$<<2)&858993459,$=($|$<<1)&1431655765,J|$<<1}function sV(J){let $=J,Z=J;do{if($.x<Z.x||$.x===Z.x&&$.y<Z.y)Z=$;$=$.next}while($!==J);return Z}function P0(J,$,Z,Q,W,X,Y,K){return(W-Y)*($-K)>=(J-Y)*(X-K)&&(J-Y)*(Q-K)>=(Z-Y)*($-K)&&(Z-Y)*(X-K)>=(W-Y)*(Q-K)}function iV(J,$){return J.next.i!==$.i&&J.prev.i!==$.i&&!oV(J,$)&&(q7(J,$)&&q7($,J)&&aV(J,$)&&(Y$(J.prev,J,$.prev)||Y$(J,$.prev,$))||i9(J,$)&&Y$(J.prev,J,J.next)>0&&Y$($.prev,$,$.next)>0)}function Y$(J,$,Z){return($.y-J.y)*(Z.x-$.x)-($.x-J.x)*(Z.y-$.y)}function i9(J,$){return J.x===$.x&&J.y===$.y}function SW(J,$,Z,Q){let W=V9(Y$(J,$,Z)),X=V9(Y$(J,$,Q)),Y=V9(Y$(Z,Q,J)),K=V9(Y$(Z,Q,$));if(W!==X&&Y!==K)return!0;if(W===0&&U9(J,Z,$))return!0;if(X===0&&U9(J,Q,$))return!0;if(Y===0&&U9(Z,J,Q))return!0;if(K===0&&U9(Z,$,Q))return!0;return!1}function U9(J,$,Z){return $.x<=Math.max(J.x,Z.x)&&$.x>=Math.min(J.x,Z.x)&&$.y<=Math.max(J.y,Z.y)&&$.y>=Math.min(J.y,Z.y)}function V9(J){return J>0?1:J<0?-1:0}function oV(J,$){let Z=J;do{if(Z.i!==J.i&&Z.next.i!==J.i&&Z.i!==$.i&&Z.next.i!==$.i&&SW(Z,Z.next,J,$))return!0;Z=Z.next}while(Z!==J);return!1}function q7(J,$){return Y$(J.prev,J,J.next)<0?Y$(J,$,J.next)>=0&&Y$(J,J.prev,$)>=0:Y$(J,$,J.prev)<0||Y$(J,J.next,$)<0}function aV(J,$){let Z=J,Q=!1,W=(J.x+$.x)/2,X=(J.y+$.y)/2;do{if(Z.y>X!==Z.next.y>X&&Z.next.y!==Z.y&&W<(Z.next.x-Z.x)*(X-Z.y)/(Z.next.y-Z.y)+Z.x)Q=!Q;Z=Z.next}while(Z!==J);return Q}function fW(J,$){let Z=new Q5(J.i,J.x,J.y),Q=new Q5($.i,$.x,$.y),W=J.next,X=$.prev;return J.next=$,$.prev=J,Z.next=W,W.prev=Z,Q.next=Z,Z.prev=Q,X.next=Q,Q.prev=X,Q}function LQ(J,$,Z,Q){let W=new Q5(J,$,Z);if(!Q)W.prev=W,W.next=W;else W.next=Q.next,W.prev=Q,Q.next.prev=W,Q.next=W;return W}function U7(J){if(J.next.prev=J.prev,J.prev.next=J.next,J.prevZ)J.prevZ.nextZ=J.nextZ;if(J.nextZ)J.nextZ.prevZ=J.prevZ}function Q5(J,$,Z){this.i=J,this.x=$,this.y=Z,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function rV(J,$,Z,Q){let W=0;for(let X=$,Y=Z-Q;X<Z;X+=Q)W+=(J[Y]-J[X])*(J[X+1]+J[Y+1]),Y=X;return W}class W8{static area(J){let $=J.length,Z=0;for(let Q=$-1,W=0;W<$;Q=W++)Z+=J[Q].x*J[W].y-J[W].x*J[Q].y;return Z*0.5}static isClockWise(J){return W8.area(J)<0}static triangulateShape(J,$){let Z=[],Q=[],W=[];CQ(J),AQ(Z,J);let X=J.length;$.forEach(CQ);for(let K=0;K<$.length;K++)Q.push(X),X+=$[K].length,AQ(Z,$[K]);let Y=bV.triangulate(Z,Q);for(let K=0;K<Y.length;K+=3)W.push(Y.slice(K,K+3));return W}}function CQ(J){let $=J.length;if($>2&&J[$-1].equals(J[0]))J.pop()}function AQ(J,$){for(let Z=0;Z<$.length;Z++)J.push($[Z].x),J.push($[Z].y)}class o9 extends mJ{constructor(J=new A8([new l(0.5,0.5),new l(-0.5,0.5),new l(-0.5,-0.5),new l(0.5,-0.5)]),$={}){super();this.type="ExtrudeGeometry",this.parameters={shapes:J,options:$},J=Array.isArray(J)?J:[J];let Z=this,Q=[],W=[];for(let Y=0,K=J.length;Y<K;Y++){let H=J[Y];X(H)}this.setAttribute("position",new wJ(Q,3)),this.setAttribute("uv",new wJ(W,2)),this.computeVertexNormals();function X(Y){let K=[],H=$.curveSegments!==void 0?$.curveSegments:12,G=$.steps!==void 0?$.steps:1,q=$.depth!==void 0?$.depth:1,U=$.bevelEnabled!==void 0?$.bevelEnabled:!0,V=$.bevelThickness!==void 0?$.bevelThickness:0.2,F=$.bevelSize!==void 0?$.bevelSize:V-0.1,_=$.bevelOffset!==void 0?$.bevelOffset:0,D=$.bevelSegments!==void 0?$.bevelSegments:3,E=$.extrudePath,N=$.UVGenerator!==void 0?$.UVGenerator:tV,R,O=!1,I,A,B,P;if(E)R=E.getSpacedPoints(G),O=!0,U=!1,I=E.computeFrenetFrames(G,!1),A=new k,B=new k,P=new k;if(!U)D=0,V=0,F=0,_=0;let j=Y.extractPoints(H),z=j.shape,C=j.holes;if(!W8.isClockWise(z)){z=z.reverse();for(let T=0,HJ=C.length;T<HJ;T++){let r=C[T];if(W8.isClockWise(r))C[T]=r.reverse()}}let a=W8.triangulateShape(z,C),XJ=z;for(let T=0,HJ=C.length;T<HJ;T++){let r=C[T];z=z.concat(r)}function f(T,HJ,r){if(!HJ)console.error("THREE.ExtrudeGeometry: vec does not exist");return T.clone().addScaledVector(HJ,r)}let g=z.length,c=a.length;function $J(T,HJ,r){let t,i,DJ,MJ=T.x-HJ.x,BJ=T.y-HJ.y,L=r.x-T.x,M=r.y-T.y,h=MJ*MJ+BJ*BJ,ZJ=MJ*M-BJ*L;if(Math.abs(ZJ)>Number.EPSILON){let s=Math.sqrt(h),QJ=Math.sqrt(L*L+M*M),TJ=HJ.x-BJ/s,VJ=HJ.y+MJ/s,IJ=r.x-M/QJ,CJ=r.y+L/QJ,bJ=((IJ-TJ)*M-(CJ-VJ)*L)/(MJ*M-BJ*L);t=TJ+MJ*bJ-T.x,i=VJ+BJ*bJ-T.y;let o=t*t+i*i;if(o<=2)return new l(t,i);else DJ=Math.sqrt(o/2)}else{let s=!1;if(MJ>Number.EPSILON){if(L>Number.EPSILON)s=!0}else if(MJ<-Number.EPSILON){if(L<-Number.EPSILON)s=!0}else if(Math.sign(BJ)===Math.sign(M))s=!0;if(s)t=-BJ,i=MJ,DJ=Math.sqrt(h);else t=MJ,i=BJ,DJ=Math.sqrt(h/2)}return new l(t/DJ,i/DJ)}let d=[];for(let T=0,HJ=XJ.length,r=HJ-1,t=T+1;T<HJ;T++,r++,t++){if(r===HJ)r=0;if(t===HJ)t=0;d[T]=$J(XJ[T],XJ[r],XJ[t])}let n=[],e,YJ=d.concat();for(let T=0,HJ=C.length;T<HJ;T++){let r=C[T];e=[];for(let t=0,i=r.length,DJ=i-1,MJ=t+1;t<i;t++,DJ++,MJ++){if(DJ===i)DJ=0;if(MJ===i)MJ=0;e[t]=$J(r[t],r[DJ],r[MJ])}n.push(e),YJ=YJ.concat(e)}for(let T=0;T<D;T++){let HJ=T/D,r=V*Math.cos(HJ*Math.PI/2),t=F*Math.sin(HJ*Math.PI/2)+_;for(let i=0,DJ=XJ.length;i<DJ;i++){let MJ=f(XJ[i],d[i],t);kJ(MJ.x,MJ.y,-r)}for(let i=0,DJ=C.length;i<DJ;i++){let MJ=C[i];e=n[i];for(let BJ=0,L=MJ.length;BJ<L;BJ++){let M=f(MJ[BJ],e[BJ],t);kJ(M.x,M.y,-r)}}}let v=F+_;for(let T=0;T<g;T++){let HJ=U?f(z[T],YJ[T],v):z[T];if(!O)kJ(HJ.x,HJ.y,0);else B.copy(I.normals[0]).multiplyScalar(HJ.x),A.copy(I.binormals[0]).multiplyScalar(HJ.y),P.copy(R[0]).add(B).add(A),kJ(P.x,P.y,P.z)}for(let T=1;T<=G;T++)for(let HJ=0;HJ<g;HJ++){let r=U?f(z[HJ],YJ[HJ],v):z[HJ];if(!O)kJ(r.x,r.y,q/G*T);else B.copy(I.normals[T]).multiplyScalar(r.x),A.copy(I.binormals[T]).multiplyScalar(r.y),P.copy(R[T]).add(B).add(A),kJ(P.x,P.y,P.z)}for(let T=D-1;T>=0;T--){let HJ=T/D,r=V*Math.cos(HJ*Math.PI/2),t=F*Math.sin(HJ*Math.PI/2)+_;for(let i=0,DJ=XJ.length;i<DJ;i++){let MJ=f(XJ[i],d[i],t);kJ(MJ.x,MJ.y,q+r)}for(let i=0,DJ=C.length;i<DJ;i++){let MJ=C[i];e=n[i];for(let BJ=0,L=MJ.length;BJ<L;BJ++){let M=f(MJ[BJ],e[BJ],t);if(!O)kJ(M.x,M.y,q+r);else kJ(M.x,M.y+R[G-1].y,R[G-1].x+r)}}}JJ(),EJ();function JJ(){let T=Q.length/3;if(U){let HJ=0,r=g*HJ;for(let t=0;t<c;t++){let i=a[t];SJ(i[2]+r,i[1]+r,i[0]+r)}HJ=G+D*2,r=g*HJ;for(let t=0;t<c;t++){let i=a[t];SJ(i[0]+r,i[1]+r,i[2]+r)}}else{for(let HJ=0;HJ<c;HJ++){let r=a[HJ];SJ(r[2],r[1],r[0])}for(let HJ=0;HJ<c;HJ++){let r=a[HJ];SJ(r[0]+g*G,r[1]+g*G,r[2]+g*G)}}Z.addGroup(T,Q.length/3-T,0)}function EJ(){let T=Q.length/3,HJ=0;RJ(XJ,HJ),HJ+=XJ.length;for(let r=0,t=C.length;r<t;r++){let i=C[r];RJ(i,HJ),HJ+=i.length}Z.addGroup(T,Q.length/3-T,1)}function RJ(T,HJ){let r=T.length;while(--r>=0){let t=r,i=r-1;if(i<0)i=T.length-1;for(let DJ=0,MJ=G+D*2;DJ<MJ;DJ++){let BJ=g*DJ,L=g*(DJ+1),M=HJ+t+BJ,h=HJ+i+BJ,ZJ=HJ+i+L,s=HJ+t+L;hJ(M,h,ZJ,s)}}}function kJ(T,HJ,r){K.push(T),K.push(HJ),K.push(r)}function SJ(T,HJ,r){LJ(T),LJ(HJ),LJ(r);let t=Q.length/3,i=N.generateTopUV(Z,Q,t-3,t-2,t-1);gJ(i[0]),gJ(i[1]),gJ(i[2])}function hJ(T,HJ,r,t){LJ(T),LJ(HJ),LJ(t),LJ(HJ),LJ(r),LJ(t);let i=Q.length/3,DJ=N.generateSideWallUV(Z,Q,i-6,i-3,i-2,i-1);gJ(DJ[0]),gJ(DJ[1]),gJ(DJ[3]),gJ(DJ[1]),gJ(DJ[2]),gJ(DJ[3])}function LJ(T){Q.push(K[T*3+0]),Q.push(K[T*3+1]),Q.push(K[T*3+2])}function gJ(T){W.push(T.x),W.push(T.y)}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),$=this.parameters.shapes,Z=this.parameters.options;return eV($,Z,J)}static fromJSON(J,$){let Z=[];for(let W=0,X=J.shapes.length;W<X;W++){let Y=$[J.shapes[W]];Z.push(Y)}let Q=J.options.extrudePath;if(Q!==void 0)J.options.extrudePath=new I9[Q.type]().fromJSON(Q);return new o9(Z,J.options)}}var tV={generateTopUV:function(J,$,Z,Q,W){let X=$[Z*3],Y=$[Z*3+1],K=$[Q*3],H=$[Q*3+1],G=$[W*3],q=$[W*3+1];return[new l(X,Y),new l(K,H),new l(G,q)]},generateSideWallUV:function(J,$,Z,Q,W,X){let Y=$[Z*3],K=$[Z*3+1],H=$[Z*3+2],G=$[Q*3],q=$[Q*3+1],U=$[Q*3+2],V=$[W*3],F=$[W*3+1],_=$[W*3+2],D=$[X*3],E=$[X*3+1],N=$[X*3+2];if(Math.abs(K-q)<Math.abs(Y-G))return[new l(Y,1-H),new l(G,1-U),new l(V,1-_),new l(D,1-N)];else return[new l(K,1-H),new l(q,1-U),new l(F,1-_),new l(E,1-N)]}};function eV(J,$,Z){if(Z.shapes=[],Array.isArray(J))for(let Q=0,W=J.length;Q<W;Q++){let X=J[Q];Z.shapes.push(X.uuid)}else Z.shapes.push(J.uuid);if(Z.options=Object.assign({},$),$.extrudePath!==void 0)Z.options.extrudePath=$.extrudePath.toJSON();return Z}class a9 extends S8{constructor(J=1,$=0){let Z=(1+Math.sqrt(5))/2,Q=[-1,Z,0,1,Z,0,-1,-Z,0,1,-Z,0,0,-1,Z,0,1,Z,0,-1,-Z,0,1,-Z,Z,0,-1,Z,0,1,-Z,0,-1,-Z,0,1],W=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(Q,W,J,$);this.type="IcosahedronGeometry",this.parameters={radius:J,detail:$}}static fromJSON(J){return new a9(J.radius,J.detail)}}class z7 extends S8{constructor(J=1,$=0){let Z=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],Q=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(Z,Q,J,$);this.type="OctahedronGeometry",this.parameters={radius:J,detail:$}}static fromJSON(J){return new z7(J.radius,J.detail)}}class r9 extends mJ{constructor(J=0.5,$=1,Z=32,Q=1,W=0,X=Math.PI*2){super();this.type="RingGeometry",this.parameters={innerRadius:J,outerRadius:$,thetaSegments:Z,phiSegments:Q,thetaStart:W,thetaLength:X},Z=Math.max(3,Z),Q=Math.max(1,Q);let Y=[],K=[],H=[],G=[],q=J,U=($-J)/Q,V=new k,F=new l;for(let _=0;_<=Q;_++){for(let D=0;D<=Z;D++){let E=W+D/Z*X;V.x=q*Math.cos(E),V.y=q*Math.sin(E),K.push(V.x,V.y,V.z),H.push(0,0,1),F.x=(V.x/$+1)/2,F.y=(V.y/$+1)/2,G.push(F.x,F.y)}q+=U}for(let _=0;_<Q;_++){let D=_*(Z+1);for(let E=0;E<Z;E++){let N=E+D,R=N,O=N+Z+1,I=N+Z+2,A=N+1;Y.push(R,O,A),Y.push(O,I,A)}}this.setIndex(Y),this.setAttribute("position",new wJ(K,3)),this.setAttribute("normal",new wJ(H,3)),this.setAttribute("uv",new wJ(G,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new r9(J.innerRadius,J.outerRadius,J.thetaSegments,J.phiSegments,J.thetaStart,J.thetaLength)}}class t9 extends mJ{constructor(J=new A8([new l(0,0.5),new l(-0.5,-0.5),new l(0.5,-0.5)]),$=12){super();this.type="ShapeGeometry",this.parameters={shapes:J,curveSegments:$};let Z=[],Q=[],W=[],X=[],Y=0,K=0;if(Array.isArray(J)===!1)H(J);else for(let G=0;G<J.length;G++)H(J[G]),this.addGroup(Y,K,G),Y+=K,K=0;this.setIndex(Z),this.setAttribute("position",new wJ(Q,3)),this.setAttribute("normal",new wJ(W,3)),this.setAttribute("uv",new wJ(X,2));function H(G){let q=Q.length/3,U=G.extractPoints($),V=U.shape,F=U.holes;if(W8.isClockWise(V)===!1)V=V.reverse();for(let D=0,E=F.length;D<E;D++){let N=F[D];if(W8.isClockWise(N)===!0)F[D]=N.reverse()}let _=W8.triangulateShape(V,F);for(let D=0,E=F.length;D<E;D++){let N=F[D];V=V.concat(N)}for(let D=0,E=V.length;D<E;D++){let N=V[D];Q.push(N.x,N.y,0),W.push(0,0,1),X.push(N.x,N.y)}for(let D=0,E=_.length;D<E;D++){let N=_[D],R=N[0]+q,O=N[1]+q,I=N[2]+q;Z.push(R,O,I),K+=3}}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON(),$=this.parameters.shapes;return JF($,J)}static fromJSON(J,$){let Z=[];for(let Q=0,W=J.shapes.length;Q<W;Q++){let X=$[J.shapes[Q]];Z.push(X)}return new t9(Z,J.curveSegments)}}function JF(J,$){if($.shapes=[],Array.isArray(J))for(let Z=0,Q=J.length;Z<Q;Z++){let W=J[Z];$.shapes.push(W.uuid)}else $.shapes.push(J.uuid);return $}class B7 extends mJ{constructor(J=1,$=32,Z=16,Q=0,W=Math.PI*2,X=0,Y=Math.PI){super();this.type="SphereGeometry",this.parameters={radius:J,widthSegments:$,heightSegments:Z,phiStart:Q,phiLength:W,thetaStart:X,thetaLength:Y},$=Math.max(3,Math.floor($)),Z=Math.max(2,Math.floor(Z));let K=Math.min(X+Y,Math.PI),H=0,G=[],q=new k,U=new k,V=[],F=[],_=[],D=[];for(let E=0;E<=Z;E++){let N=[],R=E/Z,O=0;if(E===0&&X===0)O=0.5/$;else if(E===Z&&K===Math.PI)O=-0.5/$;for(let I=0;I<=$;I++){let A=I/$;q.x=-J*Math.cos(Q+A*W)*Math.sin(X+R*Y),q.y=J*Math.cos(X+R*Y),q.z=J*Math.sin(Q+A*W)*Math.sin(X+R*Y),F.push(q.x,q.y,q.z),U.copy(q).normalize(),_.push(U.x,U.y,U.z),D.push(A+O,1-R),N.push(H++)}G.push(N)}for(let E=0;E<Z;E++)for(let N=0;N<$;N++){let R=G[E][N+1],O=G[E][N],I=G[E+1][N],A=G[E+1][N+1];if(E!==0||X>0)V.push(R,O,A);if(E!==Z-1||K<Math.PI)V.push(O,I,A)}this.setIndex(V),this.setAttribute("position",new wJ(F,3)),this.setAttribute("normal",new wJ(_,3)),this.setAttribute("uv",new wJ(D,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new B7(J.radius,J.widthSegments,J.heightSegments,J.phiStart,J.phiLength,J.thetaStart,J.thetaLength)}}class e9 extends S8{constructor(J=1,$=0){let Z=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],Q=[2,1,0,0,3,2,1,3,0,2,3,1];super(Z,Q,J,$);this.type="TetrahedronGeometry",this.parameters={radius:J,detail:$}}static fromJSON(J){return new e9(J.radius,J.detail)}}class J6 extends mJ{constructor(J=1,$=0.4,Z=12,Q=48,W=Math.PI*2){super();this.type="TorusGeometry",this.parameters={radius:J,tube:$,radialSegments:Z,tubularSegments:Q,arc:W},Z=Math.floor(Z),Q=Math.floor(Q);let X=[],Y=[],K=[],H=[],G=new k,q=new k,U=new k;for(let V=0;V<=Z;V++)for(let F=0;F<=Q;F++){let _=F/Q*W,D=V/Z*Math.PI*2;q.x=(J+$*Math.cos(D))*Math.cos(_),q.y=(J+$*Math.cos(D))*Math.sin(_),q.z=$*Math.sin(D),Y.push(q.x,q.y,q.z),G.x=J*Math.cos(_),G.y=J*Math.sin(_),U.subVectors(q,G).normalize(),K.push(U.x,U.y,U.z),H.push(F/Q),H.push(V/Z)}for(let V=1;V<=Z;V++)for(let F=1;F<=Q;F++){let _=(Q+1)*V+F-1,D=(Q+1)*(V-1)+F-1,E=(Q+1)*(V-1)+F,N=(Q+1)*V+F;X.push(_,D,N),X.push(D,E,N)}this.setIndex(X),this.setAttribute("position",new wJ(Y,3)),this.setAttribute("normal",new wJ(K,3)),this.setAttribute("uv",new wJ(H,2))}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new J6(J.radius,J.tube,J.radialSegments,J.tubularSegments,J.arc)}}class $6 extends mJ{constructor(J=1,$=0.4,Z=64,Q=8,W=2,X=3){super();this.type="TorusKnotGeometry",this.parameters={radius:J,tube:$,tubularSegments:Z,radialSegments:Q,p:W,q:X},Z=Math.floor(Z),Q=Math.floor(Q);let Y=[],K=[],H=[],G=[],q=new k,U=new k,V=new k,F=new k,_=new k,D=new k,E=new k;for(let R=0;R<=Z;++R){let O=R/Z*W*Math.PI*2;N(O,W,X,J,V),N(O+0.01,W,X,J,F),D.subVectors(F,V),E.addVectors(F,V),_.crossVectors(D,E),E.crossVectors(_,D),_.normalize(),E.normalize();for(let I=0;I<=Q;++I){let A=I/Q*Math.PI*2,B=-$*Math.cos(A),P=$*Math.sin(A);q.x=V.x+(B*E.x+P*_.x),q.y=V.y+(B*E.y+P*_.y),q.z=V.z+(B*E.z+P*_.z),K.push(q.x,q.y,q.z),U.subVectors(q,V).normalize(),H.push(U.x,U.y,U.z),G.push(R/Z),G.push(I/Q)}}for(let R=1;R<=Z;R++)for(let O=1;O<=Q;O++){let I=(Q+1)*(R-1)+(O-1),A=(Q+1)*R+(O-1),B=(Q+1)*R+O,P=(Q+1)*(R-1)+O;Y.push(I,A,P),Y.push(A,B,P)}this.setIndex(Y),this.setAttribute("position",new wJ(K,3)),this.setAttribute("normal",new wJ(H,3)),this.setAttribute("uv",new wJ(G,2));function N(R,O,I,A,B){let P=Math.cos(R),j=Math.sin(R),z=I/O*R,C=Math.cos(z);B.x=A*(2+C)*0.5*P,B.y=A*(2+C)*j*0.5,B.z=A*Math.sin(z)*0.5}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}static fromJSON(J){return new $6(J.radius,J.tube,J.tubularSegments,J.radialSegments,J.p,J.q)}}class Z6 extends mJ{constructor(J=new u9(new k(-1,-1,0),new k(-1,1,0),new k(1,1,0)),$=64,Z=1,Q=8,W=!1){super();this.type="TubeGeometry",this.parameters={path:J,tubularSegments:$,radius:Z,radialSegments:Q,closed:W};let X=J.computeFrenetFrames($,W);this.tangents=X.tangents,this.normals=X.normals,this.binormals=X.binormals;let Y=new k,K=new k,H=new l,G=new k,q=[],U=[],V=[],F=[];_(),this.setIndex(F),this.setAttribute("position",new wJ(q,3)),this.setAttribute("normal",new wJ(U,3)),this.setAttribute("uv",new wJ(V,2));function _(){for(let R=0;R<$;R++)D(R);D(W===!1?$:0),N(),E()}function D(R){G=J.getPointAt(R/$,G);let O=X.normals[R],I=X.binormals[R];for(let A=0;A<=Q;A++){let B=A/Q*Math.PI*2,P=Math.sin(B),j=-Math.cos(B);K.x=j*O.x+P*I.x,K.y=j*O.y+P*I.y,K.z=j*O.z+P*I.z,K.normalize(),U.push(K.x,K.y,K.z),Y.x=G.x+Z*K.x,Y.y=G.y+Z*K.y,Y.z=G.z+Z*K.z,q.push(Y.x,Y.y,Y.z)}}function E(){for(let R=1;R<=$;R++)for(let O=1;O<=Q;O++){let I=(Q+1)*(R-1)+(O-1),A=(Q+1)*R+(O-1),B=(Q+1)*R+O,P=(Q+1)*(R-1)+O;F.push(I,A,P),F.push(A,B,P)}}function N(){for(let R=0;R<=$;R++)for(let O=0;O<=Q;O++)H.x=R/$,H.y=O/Q,V.push(H.x,H.y)}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}toJSON(){let J=super.toJSON();return J.path=this.parameters.path.toJSON(),J}static fromJSON(J){return new Z6(new I9[J.path.type]().fromJSON(J.path),J.tubularSegments,J.radius,J.radialSegments,J.closed)}}class h5 extends mJ{constructor(J=null){super();if(this.type="WireframeGeometry",this.parameters={geometry:J},J!==null){let $=[],Z=new Set,Q=new k,W=new k;if(J.index!==null){let X=J.attributes.position,Y=J.index,K=J.groups;if(K.length===0)K=[{start:0,count:Y.count,materialIndex:0}];for(let H=0,G=K.length;H<G;++H){let q=K[H],U=q.start,V=q.count;for(let F=U,_=U+V;F<_;F+=3)for(let D=0;D<3;D++){let E=Y.getX(F+D),N=Y.getX(F+(D+1)%3);if(Q.fromBufferAttribute(X,E),W.fromBufferAttribute(X,N),PQ(Q,W,Z)===!0)$.push(Q.x,Q.y,Q.z),$.push(W.x,W.y,W.z)}}}else{let X=J.attributes.position;for(let Y=0,K=X.count/3;Y<K;Y++)for(let H=0;H<3;H++){let G=3*Y+H,q=3*Y+(H+1)%3;if(Q.fromBufferAttribute(X,G),W.fromBufferAttribute(X,q),PQ(Q,W,Z)===!0)$.push(Q.x,Q.y,Q.z),$.push(W.x,W.y,W.z)}}this.setAttribute("position",new wJ($,3))}}copy(J){return super.copy(J),this.parameters=Object.assign({},J.parameters),this}}function PQ(J,$,Z){let Q=`${J.x},${J.y},${J.z}-${$.x},${$.y},${$.z}`,W=`${$.x},${$.y},${$.z}-${J.x},${J.y},${J.z}`;if(Z.has(Q)===!0||Z.has(W)===!0)return!1;else return Z.add(Q),Z.add(W),!0}var TQ=Object.freeze({__proto__:null,BoxGeometry:$0,CapsuleGeometry:d9,CircleGeometry:c9,ConeGeometry:n9,CylinderGeometry:m0,DodecahedronGeometry:s9,EdgesGeometry:v5,ExtrudeGeometry:o9,IcosahedronGeometry:a9,LatheGeometry:M7,OctahedronGeometry:z7,PlaneGeometry:_7,PolyhedronGeometry:S8,RingGeometry:r9,ShapeGeometry:t9,SphereGeometry:B7,TetrahedronGeometry:e9,TorusGeometry:J6,TorusKnotGeometry:$6,TubeGeometry:Z6,WireframeGeometry:h5});class g5 extends k${constructor(J){super();this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new NJ(0),this.transparent=!0,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.fog=J.fog,this}}class I7 extends _${constructor(J){super(J);this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Q6 extends k${constructor(J){super();this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new NJ(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new NJ(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new l(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={STANDARD:""},this.color.copy(J.color),this.roughness=J.roughness,this.metalness=J.metalness,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.roughnessMap=J.roughnessMap,this.metalnessMap=J.metalnessMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.envMapIntensity=J.envMapIntensity,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class p5 extends Q6{constructor(J){super();this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new l(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return G$(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function($){this.ior=(1+0.4*$)/(1-0.4*$)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new NJ(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new NJ(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new NJ(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(J)}get anisotropy(){return this._anisotropy}set anisotropy(J){if(this._anisotropy>0!==J>0)this.version++;this._anisotropy=J}get clearcoat(){return this._clearcoat}set clearcoat(J){if(this._clearcoat>0!==J>0)this.version++;this._clearcoat=J}get iridescence(){return this._iridescence}set iridescence(J){if(this._iridescence>0!==J>0)this.version++;this._iridescence=J}get sheen(){return this._sheen}set sheen(J){if(this._sheen>0!==J>0)this.version++;this._sheen=J}get transmission(){return this._transmission}set transmission(J){if(this._transmission>0!==J>0)this.version++;this._transmission=J}copy(J){return super.copy(J),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=J.anisotropy,this.anisotropyRotation=J.anisotropyRotation,this.anisotropyMap=J.anisotropyMap,this.clearcoat=J.clearcoat,this.clearcoatMap=J.clearcoatMap,this.clearcoatRoughness=J.clearcoatRoughness,this.clearcoatRoughnessMap=J.clearcoatRoughnessMap,this.clearcoatNormalMap=J.clearcoatNormalMap,this.clearcoatNormalScale.copy(J.clearcoatNormalScale),this.ior=J.ior,this.iridescence=J.iridescence,this.iridescenceMap=J.iridescenceMap,this.iridescenceIOR=J.iridescenceIOR,this.iridescenceThicknessRange=[...J.iridescenceThicknessRange],this.iridescenceThicknessMap=J.iridescenceThicknessMap,this.sheen=J.sheen,this.sheenColor.copy(J.sheenColor),this.sheenColorMap=J.sheenColorMap,this.sheenRoughness=J.sheenRoughness,this.sheenRoughnessMap=J.sheenRoughnessMap,this.transmission=J.transmission,this.transmissionMap=J.transmissionMap,this.thickness=J.thickness,this.thicknessMap=J.thicknessMap,this.attenuationDistance=J.attenuationDistance,this.attenuationColor.copy(J.attenuationColor),this.specularIntensity=J.specularIntensity,this.specularIntensityMap=J.specularIntensityMap,this.specularColor.copy(J.specularColor),this.specularColorMap=J.specularColorMap,this}}class m5 extends k${constructor(J){super();this.isMeshPhongMaterial=!0,this.type="MeshPhongMaterial",this.color=new NJ(16777215),this.specular=new NJ(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new NJ(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new l(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.specular.copy(J.specular),this.shininess=J.shininess,this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class u5 extends k${constructor(J){super();this.isMeshToonMaterial=!0,this.defines={TOON:""},this.type="MeshToonMaterial",this.color=new NJ(16777215),this.map=null,this.gradientMap=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new NJ(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new l(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.gradientMap=J.gradientMap,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.alphaMap=J.alphaMap,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.fog=J.fog,this}}class l5 extends k${constructor(J){super();this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new l(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(J)}copy(J){return super.copy(J),this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.flatShading=J.flatShading,this}}class d5 extends k${constructor(J){super();this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new NJ(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new NJ(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new l(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=0,this.reflectivity=1,this.refractionRatio=0.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.color.copy(J.color),this.map=J.map,this.lightMap=J.lightMap,this.lightMapIntensity=J.lightMapIntensity,this.aoMap=J.aoMap,this.aoMapIntensity=J.aoMapIntensity,this.emissive.copy(J.emissive),this.emissiveMap=J.emissiveMap,this.emissiveIntensity=J.emissiveIntensity,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.specularMap=J.specularMap,this.alphaMap=J.alphaMap,this.envMap=J.envMap,this.combine=J.combine,this.reflectivity=J.reflectivity,this.refractionRatio=J.refractionRatio,this.wireframe=J.wireframe,this.wireframeLinewidth=J.wireframeLinewidth,this.wireframeLinecap=J.wireframeLinecap,this.wireframeLinejoin=J.wireframeLinejoin,this.flatShading=J.flatShading,this.fog=J.fog,this}}class c5 extends k${constructor(J){super();this.isMeshMatcapMaterial=!0,this.defines={MATCAP:""},this.type="MeshMatcapMaterial",this.color=new NJ(16777215),this.matcap=null,this.map=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new l(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.alphaMap=null,this.flatShading=!1,this.fog=!0,this.setValues(J)}copy(J){return super.copy(J),this.defines={MATCAP:""},this.color.copy(J.color),this.matcap=J.matcap,this.map=J.map,this.bumpMap=J.bumpMap,this.bumpScale=J.bumpScale,this.normalMap=J.normalMap,this.normalMapType=J.normalMapType,this.normalScale.copy(J.normalScale),this.displacementMap=J.displacementMap,this.displacementScale=J.displacementScale,this.displacementBias=J.displacementBias,this.alphaMap=J.alphaMap,this.flatShading=J.flatShading,this.fog=J.fog,this}}class n5 extends S${constructor(J){super();this.isLineDashedMaterial=!0,this.type="LineDashedMaterial",this.scale=1,this.dashSize=3,this.gapSize=1,this.setValues(J)}copy(J){return super.copy(J),this.scale=J.scale,this.dashSize=J.dashSize,this.gapSize=J.gapSize,this}}function o8(J,$,Z){if(!J||!Z&&J.constructor===$)return J;if(typeof $.BYTES_PER_ELEMENT==="number")return new $(J);return Array.prototype.slice.call(J)}function yW(J){return ArrayBuffer.isView(J)&&!(J instanceof DataView)}function jW(J){function $(W,X){return J[W]-J[X]}let Z=J.length,Q=Array(Z);for(let W=0;W!==Z;++W)Q[W]=W;return Q.sort($),Q}function W5(J,$,Z){let Q=J.length,W=new J.constructor(Q);for(let X=0,Y=0;Y!==Q;++X){let K=Z[X]*$;for(let H=0;H!==$;++H)W[Y++]=J[K+H]}return W}function s5(J,$,Z,Q){let W=1,X=J[0];while(X!==void 0&&X[Q]===void 0)X=J[W++];if(X===void 0)return;let Y=X[Q];if(Y===void 0)return;if(Array.isArray(Y))do{if(Y=X[Q],Y!==void 0)$.push(X.time),Z.push.apply(Z,Y);X=J[W++]}while(X!==void 0);else if(Y.toArray!==void 0)do{if(Y=X[Q],Y!==void 0)$.push(X.time),Y.toArray(Z,Z.length);X=J[W++]}while(X!==void 0);else do{if(Y=X[Q],Y!==void 0)$.push(X.time),Z.push(Y);X=J[W++]}while(X!==void 0)}function $F(J,$,Z,Q,W=30){let X=J.clone();X.name=$;let Y=[];for(let H=0;H<X.tracks.length;++H){let G=X.tracks[H],q=G.getValueSize(),U=[],V=[];for(let F=0;F<G.times.length;++F){let _=G.times[F]*W;if(_<Z||_>=Q)continue;U.push(G.times[F]);for(let D=0;D<q;++D)V.push(G.values[F*q+D])}if(U.length===0)continue;G.times=o8(U,G.times.constructor),G.values=o8(V,G.values.constructor),Y.push(G)}X.tracks=Y;let K=1/0;for(let H=0;H<X.tracks.length;++H)if(K>X.tracks[H].times[0])K=X.tracks[H].times[0];for(let H=0;H<X.tracks.length;++H)X.tracks[H].shift(-1*K);return X.resetDuration(),X}function ZF(J,$=0,Z=J,Q=30){if(Q<=0)Q=30;let W=Z.tracks.length,X=$/Q;for(let Y=0;Y<W;++Y){let K=Z.tracks[Y],H=K.ValueTypeName;if(H==="bool"||H==="string")continue;let G=J.tracks.find(function(N){return N.name===K.name&&N.ValueTypeName===H});if(G===void 0)continue;let q=0,U=K.getValueSize();if(K.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)q=U/3;let V=0,F=G.getValueSize();if(G.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline)V=F/3;let _=K.times.length-1,D;if(X<=K.times[0]){let N=q,R=U-q;D=K.values.slice(N,R)}else if(X>=K.times[_]){let N=_*U+q,R=N+U-q;D=K.values.slice(N,R)}else{let N=K.createInterpolant(),R=q,O=U-q;N.evaluate(X),D=N.resultBuffer.slice(R,O)}if(H==="quaternion")new B$().fromArray(D).normalize().conjugate().toArray(D);let E=G.times.length;for(let N=0;N<E;++N){let R=N*F+V;if(H==="quaternion")B$.multiplyQuaternionsFlat(G.values,R,D,0,G.values,R);else{let O=F-V*2;for(let I=0;I<O;++I)G.values[R+I]-=D[I]}}}return J.blendMode=2501,J}var QF={convertArray:o8,isTypedArray:yW,getKeyframeOrder:jW,sortedArray:W5,flattenJSON:s5,subclip:$F,makeClipAdditive:ZF};class u0{constructor(J,$,Z,Q){this.parameterPositions=J,this._cachedIndex=0,this.resultBuffer=Q!==void 0?Q:new $.constructor(Z),this.sampleValues=$,this.valueSize=Z,this.settings=null,this.DefaultSettings_={}}evaluate(J){let $=this.parameterPositions,Z=this._cachedIndex,Q=$[Z],W=$[Z-1];J:{$:{let X;Z:{Q:if(!(J<Q)){for(let Y=Z+2;;){if(Q===void 0){if(J<W)break Q;return Z=$.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}if(Z===Y)break;if(W=Q,Q=$[++Z],J<Q)break $}X=$.length;break Z}if(!(J>=W)){let Y=$[1];if(J<Y)Z=2,W=Y;for(let K=Z-2;;){if(W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Z===K)break;if(Q=W,W=$[--Z-1],J>=W)break $}X=Z,Z=0;break Z}break J}while(Z<X){let Y=Z+X>>>1;if(J<$[Y])X=Y;else Z=Y+1}if(Q=$[Z],W=$[Z-1],W===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(Q===void 0)return Z=$.length,this._cachedIndex=Z,this.copySampleValue_(Z-1)}this._cachedIndex=Z,this.intervalChanged_(Z,W,Q)}return this.interpolate_(Z,W,J,Q)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(J){let $=this.resultBuffer,Z=this.sampleValues,Q=this.valueSize,W=J*Q;for(let X=0;X!==Q;++X)$[X]=Z[W+X];return $}interpolate_(){throw Error("call to abstract method")}intervalChanged_(){}}class i5 extends u0{constructor(J,$,Z,Q){super(J,$,Z,Q);this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:2400,endingEnd:2400}}intervalChanged_(J,$,Z){let Q=this.parameterPositions,W=J-2,X=J+1,Y=Q[W],K=Q[X];if(Y===void 0)switch(this.getSettings_().endingStart){case 2401:W=J,Y=2*$-Z;break;case 2402:W=Q.length-2,Y=$+Q[W]-Q[W+1];break;default:W=J,Y=Z}if(K===void 0)switch(this.getSettings_().endingEnd){case 2401:X=J,K=2*Z-$;break;case 2402:X=1,K=Z+Q[1]-Q[0];break;default:X=J-1,K=$}let H=(Z-$)*0.5,G=this.valueSize;this._weightPrev=H/($-Y),this._weightNext=H/(K-Z),this._offsetPrev=W*G,this._offsetNext=X*G}interpolate_(J,$,Z,Q){let W=this.resultBuffer,X=this.sampleValues,Y=this.valueSize,K=J*Y,H=K-Y,G=this._offsetPrev,q=this._offsetNext,U=this._weightPrev,V=this._weightNext,F=(Z-$)/(Q-$),_=F*F,D=_*F,E=-U*D+2*U*_-U*F,N=(1+U)*D+(-1.5-2*U)*_+(-0.5+U)*F+1,R=(-1-V)*D+(1.5+V)*_+0.5*F,O=V*D-V*_;for(let I=0;I!==Y;++I)W[I]=E*X[G+I]+N*X[H+I]+R*X[K+I]+O*X[q+I];return W}}class W6 extends u0{constructor(J,$,Z,Q){super(J,$,Z,Q)}interpolate_(J,$,Z,Q){let W=this.resultBuffer,X=this.sampleValues,Y=this.valueSize,K=J*Y,H=K-Y,G=(Z-$)/(Q-$),q=1-G;for(let U=0;U!==Y;++U)W[U]=X[H+U]*q+X[K+U]*G;return W}}class o5 extends u0{constructor(J,$,Z,Q){super(J,$,Z,Q)}interpolate_(J){return this.copySampleValue_(J-1)}}class s${constructor(J,$,Z,Q){if(J===void 0)throw Error("THREE.KeyframeTrack: track name is undefined");if($===void 0||$.length===0)throw Error("THREE.KeyframeTrack: no keyframes in track named "+J);this.name=J,this.times=o8($,this.TimeBufferType),this.values=o8(Z,this.ValueBufferType),this.setInterpolation(Q||this.DefaultInterpolation)}static toJSON(J){let $=J.constructor,Z;if($.toJSON!==this.toJSON)Z=$.toJSON(J);else{Z={name:J.name,times:o8(J.times,Array),values:o8(J.values,Array)};let Q=J.getInterpolation();if(Q!==J.DefaultInterpolation)Z.interpolation=Q}return Z.type=J.ValueTypeName,Z}InterpolantFactoryMethodDiscrete(J){return new o5(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodLinear(J){return new W6(this.times,this.values,this.getValueSize(),J)}InterpolantFactoryMethodSmooth(J){return new i5(this.times,this.values,this.getValueSize(),J)}setInterpolation(J){let $;switch(J){case 2300:$=this.InterpolantFactoryMethodDiscrete;break;case 2301:$=this.InterpolantFactoryMethodLinear;break;case 2302:$=this.InterpolantFactoryMethodSmooth;break}if($===void 0){let Z="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(J!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(Z);return console.warn("THREE.KeyframeTrack:",Z),this}return this.createInterpolant=$,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return 2300;case this.InterpolantFactoryMethodLinear:return 2301;case this.InterpolantFactoryMethodSmooth:return 2302}}getValueSize(){return this.values.length/this.times.length}shift(J){if(J!==0){let $=this.times;for(let Z=0,Q=$.length;Z!==Q;++Z)$[Z]+=J}return this}scale(J){if(J!==1){let $=this.times;for(let Z=0,Q=$.length;Z!==Q;++Z)$[Z]*=J}return this}trim(J,$){let Z=this.times,Q=Z.length,W=0,X=Q-1;while(W!==Q&&Z[W]<J)++W;while(X!==-1&&Z[X]>$)--X;if(++X,W!==0||X!==Q){if(W>=X)X=Math.max(X,1),W=X-1;let Y=this.getValueSize();this.times=Z.slice(W,X),this.values=this.values.slice(W*Y,X*Y)}return this}validate(){let J=!0,$=this.getValueSize();if($-Math.floor($)!==0)console.error("THREE.KeyframeTrack: Invalid value size in track.",this),J=!1;let Z=this.times,Q=this.values,W=Z.length;if(W===0)console.error("THREE.KeyframeTrack: Track is empty.",this),J=!1;let X=null;for(let Y=0;Y!==W;Y++){let K=Z[Y];if(typeof K==="number"&&isNaN(K)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,Y,K),J=!1;break}if(X!==null&&X>K){console.error("THREE.KeyframeTrack: Out of order keys.",this,Y,K,X),J=!1;break}X=K}if(Q!==void 0){if(yW(Q))for(let Y=0,K=Q.length;Y!==K;++Y){let H=Q[Y];if(isNaN(H)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,Y,H),J=!1;break}}}return J}optimize(){let J=this.times.slice(),$=this.values.slice(),Z=this.getValueSize(),Q=this.getInterpolation()===2302,W=J.length-1,X=1;for(let Y=1;Y<W;++Y){let K=!1,H=J[Y],G=J[Y+1];if(H!==G&&(Y!==1||H!==J[0]))if(!Q){let q=Y*Z,U=q-Z,V=q+Z;for(let F=0;F!==Z;++F){let _=$[q+F];if(_!==$[U+F]||_!==$[V+F]){K=!0;break}}}else K=!0;if(K){if(Y!==X){J[X]=J[Y];let q=Y*Z,U=X*Z;for(let V=0;V!==Z;++V)$[U+V]=$[q+V]}++X}}if(W>0){J[X]=J[W];for(let Y=W*Z,K=X*Z,H=0;H!==Z;++H)$[K+H]=$[Y+H];++X}if(X!==J.length)this.times=J.slice(0,X),this.values=$.slice(0,X*Z);else this.times=J,this.values=$;return this}clone(){let J=this.times.slice(),$=this.values.slice(),Q=new this.constructor(this.name,J,$);return Q.createInterpolant=this.createInterpolant,Q}}s$.prototype.TimeBufferType=Float32Array;s$.prototype.ValueBufferType=Float32Array;s$.prototype.DefaultInterpolation=2301;class f8 extends s${}f8.prototype.ValueTypeName="bool";f8.prototype.ValueBufferType=Array;f8.prototype.DefaultInterpolation=2300;f8.prototype.InterpolantFactoryMethodLinear=void 0;f8.prototype.InterpolantFactoryMethodSmooth=void 0;class X6 extends s${}X6.prototype.ValueTypeName="color";class j0 extends s${}j0.prototype.ValueTypeName="number";class a5 extends u0{constructor(J,$,Z,Q){super(J,$,Z,Q)}interpolate_(J,$,Z,Q){let W=this.resultBuffer,X=this.sampleValues,Y=this.valueSize,K=(Z-$)/(Q-$),H=J*Y;for(let G=H+Y;H!==G;H+=4)B$.slerpFlat(W,0,X,H-Y,X,H,K);return W}}class Q0 extends s${InterpolantFactoryMethodLinear(J){return new a5(this.times,this.values,this.getValueSize(),J)}}Q0.prototype.ValueTypeName="quaternion";Q0.prototype.DefaultInterpolation=2301;Q0.prototype.InterpolantFactoryMethodSmooth=void 0;class y8 extends s${}y8.prototype.ValueTypeName="string";y8.prototype.ValueBufferType=Array;y8.prototype.DefaultInterpolation=2300;y8.prototype.InterpolantFactoryMethodLinear=void 0;y8.prototype.InterpolantFactoryMethodSmooth=void 0;class b0 extends s${}b0.prototype.ValueTypeName="vector";class x0{constructor(J,$=-1,Z,Q=2500){if(this.name=J,this.tracks=Z,this.duration=$,this.blendMode=Q,this.uuid=u$(),this.duration<0)this.resetDuration()}static parse(J){let $=[],Z=J.tracks,Q=1/(J.fps||1);for(let X=0,Y=Z.length;X!==Y;++X)$.push(XF(Z[X]).scale(Q));let W=new this(J.name,J.duration,$,J.blendMode);return W.uuid=J.uuid,W}static toJSON(J){let $=[],Z=J.tracks,Q={name:J.name,duration:J.duration,tracks:$,uuid:J.uuid,blendMode:J.blendMode};for(let W=0,X=Z.length;W!==X;++W)$.push(s$.toJSON(Z[W]));return Q}static CreateFromMorphTargetSequence(J,$,Z,Q){let W=$.length,X=[];for(let Y=0;Y<W;Y++){let K=[],H=[];K.push((Y+W-1)%W,Y,(Y+1)%W),H.push(0,1,0);let G=jW(K);if(K=W5(K,1,G),H=W5(H,1,G),!Q&&K[0]===0)K.push(W),H.push(H[0]);X.push(new j0(".morphTargetInfluences["+$[Y].name+"]",K,H).scale(1/Z))}return new this(J,-1,X)}static findByName(J,$){let Z=J;if(!Array.isArray(J)){let Q=J;Z=Q.geometry&&Q.geometry.animations||Q.animations}for(let Q=0;Q<Z.length;Q++)if(Z[Q].name===$)return Z[Q];return null}static CreateClipsFromMorphTargetSequences(J,$,Z){let Q={},W=/^([\w-]*?)([\d]+)$/;for(let Y=0,K=J.length;Y<K;Y++){let H=J[Y],G=H.name.match(W);if(G&&G.length>1){let q=G[1],U=Q[q];if(!U)Q[q]=U=[];U.push(H)}}let X=[];for(let Y in Q)X.push(this.CreateFromMorphTargetSequence(Y,Q[Y],$,Z));return X}static parseAnimation(J,$){if(!J)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let Z=function(q,U,V,F,_){if(V.length!==0){let D=[],E=[];if(s5(V,D,E,F),D.length!==0)_.push(new q(U,D,E))}},Q=[],W=J.name||"default",X=J.fps||30,Y=J.blendMode,K=J.length||-1,H=J.hierarchy||[];for(let q=0;q<H.length;q++){let U=H[q].keys;if(!U||U.length===0)continue;if(U[0].morphTargets){let V={},F;for(F=0;F<U.length;F++)if(U[F].morphTargets)for(let _=0;_<U[F].morphTargets.length;_++)V[U[F].morphTargets[_]]=-1;for(let _ in V){let D=[],E=[];for(let N=0;N!==U[F].morphTargets.length;++N){let R=U[F];D.push(R.time),E.push(R.morphTarget===_?1:0)}Q.push(new j0(".morphTargetInfluence["+_+"]",D,E))}K=V.length*X}else{let V=".bones["+$[q].name+"]";Z(b0,V+".position",U,"pos",Q),Z(Q0,V+".quaternion",U,"rot",Q),Z(b0,V+".scale",U,"scl",Q)}}if(Q.length===0)return null;return new this(W,K,Q,Y)}resetDuration(){let J=this.tracks,$=0;for(let Z=0,Q=J.length;Z!==Q;++Z){let W=this.tracks[Z];$=Math.max($,W.times[W.times.length-1])}return this.duration=$,this}trim(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].trim(0,this.duration);return this}validate(){let J=!0;for(let $=0;$<this.tracks.length;$++)J=J&&this.tracks[$].validate();return J}optimize(){for(let J=0;J<this.tracks.length;J++)this.tracks[J].optimize();return this}clone(){let J=[];for(let $=0;$<this.tracks.length;$++)J.push(this.tracks[$].clone());return new this.constructor(this.name,this.duration,J,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function WF(J){switch(J.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return j0;case"vector":case"vector2":case"vector3":case"vector4":return b0;case"color":return X6;case"quaternion":return Q0;case"bool":case"boolean":return f8;case"string":return y8}throw Error("THREE.KeyframeTrack: Unsupported typeName: "+J)}function XF(J){if(J.type===void 0)throw Error("THREE.KeyframeTrack: track type undefined, can not parse");let $=WF(J.type);if(J.times===void 0){let Z=[],Q=[];s5(J.keys,Z,Q,"value"),J.times=Z,J.values=Q}if($.parse!==void 0)return $.parse(J);else return new $(J.name,J.times,J.values,J.interpolation)}var N8={enabled:!1,files:{},add:function(J,$){if(this.enabled===!1)return;this.files[J]=$},get:function(J){if(this.enabled===!1)return;return this.files[J]},remove:function(J){delete this.files[J]},clear:function(){this.files={}}};class Y6{constructor(J,$,Z){let Q=this,W=!1,X=0,Y=0,K=void 0,H=[];this.onStart=void 0,this.onLoad=J,this.onProgress=$,this.onError=Z,this.itemStart=function(G){if(Y++,W===!1){if(Q.onStart!==void 0)Q.onStart(G,X,Y)}W=!0},this.itemEnd=function(G){if(X++,Q.onProgress!==void 0)Q.onProgress(G,X,Y);if(X===Y){if(W=!1,Q.onLoad!==void 0)Q.onLoad()}},this.itemError=function(G){if(Q.onError!==void 0)Q.onError(G)},this.resolveURL=function(G){if(K)return K(G);return G},this.setURLModifier=function(G){return K=G,this},this.addHandler=function(G,q){return H.push(G,q),this},this.removeHandler=function(G){let q=H.indexOf(G);if(q!==-1)H.splice(q,2);return this},this.getHandler=function(G){for(let q=0,U=H.length;q<U;q+=2){let V=H[q],F=H[q+1];if(V.global)V.lastIndex=0;if(V.test(G))return F}return null}}}var bW=new Y6;class b${constructor(J){this.manager=J!==void 0?J:bW,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(J,$){let Z=this;return new Promise(function(Q,W){Z.load(J,Q,$,W)})}parse(){}setCrossOrigin(J){return this.crossOrigin=J,this}setWithCredentials(J){return this.withCredentials=J,this}setPath(J){return this.path=J,this}setResourcePath(J){return this.resourcePath=J,this}setRequestHeader(J){return this.requestHeader=J,this}}b$.DEFAULT_MATERIAL_NAME="__DEFAULT";var V8={};class xW extends Error{constructor(J,$){super(J);this.response=$}}class X8 extends b${constructor(J){super(J)}load(J,$,Z,Q){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let W=N8.get(J);if(W!==void 0)return this.manager.itemStart(J),setTimeout(()=>{if($)$(W);this.manager.itemEnd(J)},0),W;if(V8[J]!==void 0){V8[J].push({onLoad:$,onProgress:Z,onError:Q});return}V8[J]=[],V8[J].push({onLoad:$,onProgress:Z,onError:Q});let X=new Request(J,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),Y=this.mimeType,K=this.responseType;fetch(X).then((H)=>{if(H.status===200||H.status===0){if(H.status===0)console.warn("THREE.FileLoader: HTTP Status 0 received.");if(typeof ReadableStream>"u"||H.body===void 0||H.body.getReader===void 0)return H;let G=V8[J],q=H.body.getReader(),U=H.headers.get("Content-Length")||H.headers.get("X-File-Size"),V=U?parseInt(U):0,F=V!==0,_=0,D=new ReadableStream({start(E){N();function N(){q.read().then(({done:R,value:O})=>{if(R)E.close();else{_+=O.byteLength;let I=new ProgressEvent("progress",{lengthComputable:F,loaded:_,total:V});for(let A=0,B=G.length;A<B;A++){let P=G[A];if(P.onProgress)P.onProgress(I)}E.enqueue(O),N()}})}}});return new Response(D)}else throw new xW(`fetch for "${H.url}" responded with ${H.status}: ${H.statusText}`,H)}).then((H)=>{switch(K){case"arraybuffer":return H.arrayBuffer();case"blob":return H.blob();case"document":return H.text().then((G)=>{return new DOMParser().parseFromString(G,Y)});case"json":return H.json();default:if(Y===void 0)return H.text();else{let q=/charset="?([^;"\s]*)"?/i.exec(Y),U=q&&q[1]?q[1].toLowerCase():void 0,V=new TextDecoder(U);return H.arrayBuffer().then((F)=>V.decode(F))}}}).then((H)=>{N8.add(J,H);let G=V8[J];delete V8[J];for(let q=0,U=G.length;q<U;q++){let V=G[q];if(V.onLoad)V.onLoad(H)}}).catch((H)=>{let G=V8[J];if(G===void 0)throw this.manager.itemError(J),H;delete V8[J];for(let q=0,U=G.length;q<U;q++){let V=G[q];if(V.onError)V.onError(H)}this.manager.itemError(J)}).finally(()=>{this.manager.itemEnd(J)}),this.manager.itemStart(J)}setResponseType(J){return this.responseType=J,this}setMimeType(J){return this.mimeType=J,this}}class vW extends b${constructor(J){super(J)}load(J,$,Z,Q){let W=this,X=new X8(this.manager);X.setPath(this.path),X.setRequestHeader(this.requestHeader),X.setWithCredentials(this.withCredentials),X.load(J,function(Y){try{$(W.parse(JSON.parse(Y)))}catch(K){if(Q)Q(K);else console.error(K);W.manager.itemError(J)}},Z,Q)}parse(J){let $=[];for(let Z=0;Z<J.length;Z++){let Q=x0.parse(J[Z]);$.push(Q)}return $}}class hW extends b${constructor(J){super(J)}load(J,$,Z,Q){let W=this,X=[],Y=new R7,K=new X8(this.manager);K.setPath(this.path),K.setResponseType("arraybuffer"),K.setRequestHeader(this.requestHeader),K.setWithCredentials(W.withCredentials);let H=0;function G(q){K.load(J[q],function(U){let V=W.parse(U,!0);if(X[q]={width:V.width,height:V.height,format:V.format,mipmaps:V.mipmaps},H+=1,H===6){if(V.mipmapCount===1)Y.minFilter=1006;if(Y.image=X,Y.format=V.format,Y.needsUpdate=!0,$)$(Y)}},Z,Q)}if(Array.isArray(J))for(let q=0,U=J.length;q<U;++q)G(q);else K.load(J,function(q){let U=W.parse(q,!0);if(U.isCubemap){let V=U.mipmaps.length/U.mipmapCount;for(let F=0;F<V;F++){X[F]={mipmaps:[]};for(let _=0;_<U.mipmapCount;_++)X[F].mipmaps.push(U.mipmaps[F*U.mipmapCount+_]),X[F].format=U.format,X[F].width=U.width,X[F].height=U.height}Y.image=X}else Y.image.width=U.width,Y.image.height=U.height,Y.mipmaps=U.mipmaps;if(U.mipmapCount===1)Y.minFilter=1006;if(Y.format=U.format,Y.needsUpdate=!0,$)$(Y)},Z,Q);return Y}}class v0 extends b${constructor(J){super(J)}load(J,$,Z,Q){if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let W=this,X=N8.get(J);if(X!==void 0)return W.manager.itemStart(J),setTimeout(function(){if($)$(X);W.manager.itemEnd(J)},0),X;let Y=H7("img");function K(){if(G(),N8.add(J,this),$)$(this);W.manager.itemEnd(J)}function H(q){if(G(),Q)Q(q);W.manager.itemError(J),W.manager.itemEnd(J)}function G(){Y.removeEventListener("load",K,!1),Y.removeEventListener("error",H,!1)}if(Y.addEventListener("load",K,!1),Y.addEventListener("error",H,!1),J.slice(0,5)!=="data:"){if(this.crossOrigin!==void 0)Y.crossOrigin=this.crossOrigin}return W.manager.itemStart(J),Y.src=J,Y}}class gW extends b${constructor(J){super(J)}load(J,$,Z,Q){let W=new h0;W.colorSpace="srgb";let X=new v0(this.manager);X.setCrossOrigin(this.crossOrigin),X.setPath(this.path);let Y=0;function K(H){X.load(J[H],function(G){if(W.images[H]=G,Y++,Y===6){if(W.needsUpdate=!0,$)$(W)}},void 0,Q)}for(let H=0;H<J.length;++H)K(H);return W}}class pW extends b${constructor(J){super(J)}load(J,$,Z,Q){let W=this,X=new C8,Y=new X8(this.manager);return Y.setResponseType("arraybuffer"),Y.setRequestHeader(this.requestHeader),Y.setPath(this.path),Y.setWithCredentials(W.withCredentials),Y.load(J,function(K){let H;try{H=W.parse(K)}catch(G){if(Q!==void 0)Q(G);else{console.error(G);return}}if(H.image!==void 0)X.image=H.image;else if(H.data!==void 0)X.image.width=H.width,X.image.height=H.height,X.image.data=H.data;if(X.wrapS=H.wrapS!==void 0?H.wrapS:1001,X.wrapT=H.wrapT!==void 0?H.wrapT:1001,X.magFilter=H.magFilter!==void 0?H.magFilter:1006,X.minFilter=H.minFilter!==void 0?H.minFilter:1006,X.anisotropy=H.anisotropy!==void 0?H.anisotropy:1,H.colorSpace!==void 0)X.colorSpace=H.colorSpace;else if(H.encoding!==void 0)X.encoding=H.encoding;if(H.flipY!==void 0)X.flipY=H.flipY;if(H.format!==void 0)X.format=H.format;if(H.type!==void 0)X.type=H.type;if(H.mipmaps!==void 0)X.mipmaps=H.mipmaps,X.minFilter=1008;if(H.mipmapCount===1)X.minFilter=1006;if(H.generateMipmaps!==void 0)X.generateMipmaps=H.generateMipmaps;if(X.needsUpdate=!0,$)$(X,H)},Z,Q),X}}class mW extends b${constructor(J){super(J)}load(J,$,Z,Q){let W=new F$,X=new v0(this.manager);return X.setCrossOrigin(this.crossOrigin),X.setPath(this.path),X.load(J,function(Y){if(W.image=Y,W.needsUpdate=!0,$!==void 0)$(W)},Z,Q),W}}class R8 extends tJ{constructor(J,$=1){super();this.isLight=!0,this.type="Light",this.color=new NJ(J),this.intensity=$}dispose(){}copy(J,$){return super.copy(J,$),this.color.copy(J.color),this.intensity=J.intensity,this}toJSON(J){let $=super.toJSON(J);if($.object.color=this.color.getHex(),$.object.intensity=this.intensity,this.groundColor!==void 0)$.object.groundColor=this.groundColor.getHex();if(this.distance!==void 0)$.object.distance=this.distance;if(this.angle!==void 0)$.object.angle=this.angle;if(this.decay!==void 0)$.object.decay=this.decay;if(this.penumbra!==void 0)$.object.penumbra=this.penumbra;if(this.shadow!==void 0)$.object.shadow=this.shadow.toJSON();return $}}class r5 extends R8{constructor(J,$,Z){super(J,Z);this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(tJ.DEFAULT_UP),this.updateMatrix(),this.groundColor=new NJ($)}copy(J,$){return super.copy(J,$),this.groundColor.copy(J.groundColor),this}}var o6=new jJ,SQ=new k,fQ=new k;class K6{constructor(J){this.camera=J,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new l(512,512),this.map=null,this.mapPass=null,this.matrix=new jJ,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new g0,this._frameExtents=new l(1,1),this._viewportCount=1,this._viewports=[new Q$(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(J){let $=this.camera,Z=this.matrix;SQ.setFromMatrixPosition(J.matrixWorld),$.position.copy(SQ),fQ.setFromMatrixPosition(J.target.matrixWorld),$.lookAt(fQ),$.updateMatrixWorld(),o6.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),this._frustum.setFromProjectionMatrix(o6),Z.set(0.5,0,0,0.5,0,0.5,0,0.5,0,0,0.5,0.5,0,0,0,1),Z.multiply(o6)}getViewport(J){return this._viewports[J]}getFrameExtents(){return this._frameExtents}dispose(){if(this.map)this.map.dispose();if(this.mapPass)this.mapPass.dispose()}copy(J){return this.camera=J.camera.clone(),this.bias=J.bias,this.radius=J.radius,this.mapSize.copy(J.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let J={};if(this.bias!==0)J.bias=this.bias;if(this.normalBias!==0)J.normalBias=this.normalBias;if(this.radius!==1)J.radius=this.radius;if(this.mapSize.x!==512||this.mapSize.y!==512)J.mapSize=this.mapSize.toArray();return J.camera=this.camera.toJSON(!1).object,delete J.camera.matrix,J}}class uW extends K6{constructor(){super(new z$(50,1,0.5,500));this.isSpotLightShadow=!0,this.focus=1}updateMatrices(J){let $=this.camera,Z=S0*2*J.angle*this.focus,Q=this.mapSize.width/this.mapSize.height,W=J.distance||$.far;if(Z!==$.fov||Q!==$.aspect||W!==$.far)$.fov=Z,$.aspect=Q,$.far=W,$.updateProjectionMatrix();super.updateMatrices(J)}copy(J){return super.copy(J),this.focus=J.focus,this}}class t5 extends R8{constructor(J,$,Z=0,Q=Math.PI/3,W=0,X=2){super(J,$);this.isSpotLight=!0,this.type="SpotLight",this.position.copy(tJ.DEFAULT_UP),this.updateMatrix(),this.target=new tJ,this.distance=Z,this.angle=Q,this.penumbra=W,this.decay=X,this.map=null,this.shadow=new uW}get power(){return this.intensity*Math.PI}set power(J){this.intensity=J/Math.PI}dispose(){this.shadow.dispose()}copy(J,$){return super.copy(J,$),this.distance=J.distance,this.angle=J.angle,this.penumbra=J.penumbra,this.decay=J.decay,this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}var yQ=new jJ,$7=new k,a6=new k;class lW extends K6{constructor(){super(new z$(90,1,0.5,500));this.isPointLightShadow=!0,this._frameExtents=new l(4,2),this._viewportCount=6,this._viewports=[new Q$(2,1,1,1),new Q$(0,1,1,1),new Q$(3,1,1,1),new Q$(1,1,1,1),new Q$(3,0,1,1),new Q$(1,0,1,1)],this._cubeDirections=[new k(1,0,0),new k(-1,0,0),new k(0,0,1),new k(0,0,-1),new k(0,1,0),new k(0,-1,0)],this._cubeUps=[new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,1,0),new k(0,0,1),new k(0,0,-1)]}updateMatrices(J,$=0){let Z=this.camera,Q=this.matrix,W=J.distance||Z.far;if(W!==Z.far)Z.far=W,Z.updateProjectionMatrix();$7.setFromMatrixPosition(J.matrixWorld),Z.position.copy($7),a6.copy(Z.position),a6.add(this._cubeDirections[$]),Z.up.copy(this._cubeUps[$]),Z.lookAt(a6),Z.updateMatrixWorld(),Q.makeTranslation(-$7.x,-$7.y,-$7.z),yQ.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),this._frustum.setFromProjectionMatrix(yQ)}}class e5 extends R8{constructor(J,$,Z=0,Q=2){super(J,$);this.isPointLight=!0,this.type="PointLight",this.distance=Z,this.decay=Q,this.shadow=new lW}get power(){return this.intensity*4*Math.PI}set power(J){this.intensity=J/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(J,$){return super.copy(J,$),this.distance=J.distance,this.decay=J.decay,this.shadow=J.shadow.clone(),this}}class dW extends K6{constructor(){super(new Z0(-5,5,5,-5,0.5,500));this.isDirectionalLightShadow=!0}}class JZ extends R8{constructor(J,$){super(J,$);this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(tJ.DEFAULT_UP),this.updateMatrix(),this.target=new tJ,this.shadow=new dW}dispose(){this.shadow.dispose()}copy(J){return super.copy(J),this.target=J.target.clone(),this.shadow=J.shadow.clone(),this}}class $Z extends R8{constructor(J,$){super(J,$);this.isAmbientLight=!0,this.type="AmbientLight"}}class ZZ extends R8{constructor(J,$,Z=10,Q=10){super(J,$);this.isRectAreaLight=!0,this.type="RectAreaLight",this.width=Z,this.height=Q}get power(){return this.intensity*this.width*this.height*Math.PI}set power(J){this.intensity=J/(this.width*this.height*Math.PI)}copy(J){return super.copy(J),this.width=J.width,this.height=J.height,this}toJSON(J){let $=super.toJSON(J);return $.object.width=this.width,$.object.height=this.height,$}}class QZ{constructor(){this.isSphericalHarmonics3=!0,this.coefficients=[];for(let J=0;J<9;J++)this.coefficients.push(new k)}set(J){for(let $=0;$<9;$++)this.coefficients[$].copy(J[$]);return this}zero(){for(let J=0;J<9;J++)this.coefficients[J].set(0,0,0);return this}getAt(J,$){let{x:Z,y:Q,z:W}=J,X=this.coefficients;return $.copy(X[0]).multiplyScalar(0.282095),$.addScaledVector(X[1],0.488603*Q),$.addScaledVector(X[2],0.488603*W),$.addScaledVector(X[3],0.488603*Z),$.addScaledVector(X[4],1.092548*(Z*Q)),$.addScaledVector(X[5],1.092548*(Q*W)),$.addScaledVector(X[6],0.315392*(3*W*W-1)),$.addScaledVector(X[7],1.092548*(Z*W)),$.addScaledVector(X[8],0.546274*(Z*Z-Q*Q)),$}getIrradianceAt(J,$){let{x:Z,y:Q,z:W}=J,X=this.coefficients;return $.copy(X[0]).multiplyScalar(0.886227),$.addScaledVector(X[1],1.023328*Q),$.addScaledVector(X[2],1.023328*W),$.addScaledVector(X[3],1.023328*Z),$.addScaledVector(X[4],0.858086*Z*Q),$.addScaledVector(X[5],0.858086*Q*W),$.addScaledVector(X[6],0.743125*W*W-0.247708),$.addScaledVector(X[7],0.858086*Z*W),$.addScaledVector(X[8],0.429043*(Z*Z-Q*Q)),$}add(J){for(let $=0;$<9;$++)this.coefficients[$].add(J.coefficients[$]);return this}addScaledSH(J,$){for(let Z=0;Z<9;Z++)this.coefficients[Z].addScaledVector(J.coefficients[Z],$);return this}scale(J){for(let $=0;$<9;$++)this.coefficients[$].multiplyScalar(J);return this}lerp(J,$){for(let Z=0;Z<9;Z++)this.coefficients[Z].lerp(J.coefficients[Z],$);return this}equals(J){for(let $=0;$<9;$++)if(!this.coefficients[$].equals(J.coefficients[$]))return!1;return!0}copy(J){return this.set(J.coefficients)}clone(){return new this.constructor().copy(this)}fromArray(J,$=0){let Z=this.coefficients;for(let Q=0;Q<9;Q++)Z[Q].fromArray(J,$+Q*3);return this}toArray(J=[],$=0){let Z=this.coefficients;for(let Q=0;Q<9;Q++)Z[Q].toArray(J,$+Q*3);return J}static getBasisAt(J,$){let{x:Z,y:Q,z:W}=J;$[0]=0.282095,$[1]=0.488603*Q,$[2]=0.488603*W,$[3]=0.488603*Z,$[4]=1.092548*Z*Q,$[5]=1.092548*Q*W,$[6]=0.315392*(3*W*W-1),$[7]=1.092548*Z*W,$[8]=0.546274*(Z*Z-Q*Q)}}class WZ extends R8{constructor(J=new QZ,$=1){super(void 0,$);this.isLightProbe=!0,this.sh=J}copy(J){return super.copy(J),this.sh.copy(J.sh),this}fromJSON(J){return this.intensity=J.intensity,this.sh.fromArray(J.sh),this}toJSON(J){let $=super.toJSON(J);return $.object.sh=this.sh.toArray(),$}}class H6 extends b${constructor(J){super(J);this.textures={}}load(J,$,Z,Q){let W=this,X=new X8(W.manager);X.setPath(W.path),X.setRequestHeader(W.requestHeader),X.setWithCredentials(W.withCredentials),X.load(J,function(Y){try{$(W.parse(JSON.parse(Y)))}catch(K){if(Q)Q(K);else console.error(K);W.manager.itemError(J)}},Z,Q)}parse(J){let $=this.textures;function Z(W){if($[W]===void 0)console.warn("THREE.MaterialLoader: Undefined texture",W);return $[W]}let Q=H6.createMaterialFromType(J.type);if(J.uuid!==void 0)Q.uuid=J.uuid;if(J.name!==void 0)Q.name=J.name;if(J.color!==void 0&&Q.color!==void 0)Q.color.setHex(J.color);if(J.roughness!==void 0)Q.roughness=J.roughness;if(J.metalness!==void 0)Q.metalness=J.metalness;if(J.sheen!==void 0)Q.sheen=J.sheen;if(J.sheenColor!==void 0)Q.sheenColor=new NJ().setHex(J.sheenColor);if(J.sheenRoughness!==void 0)Q.sheenRoughness=J.sheenRoughness;if(J.emissive!==void 0&&Q.emissive!==void 0)Q.emissive.setHex(J.emissive);if(J.specular!==void 0&&Q.specular!==void 0)Q.specular.setHex(J.specular);if(J.specularIntensity!==void 0)Q.specularIntensity=J.specularIntensity;if(J.specularColor!==void 0&&Q.specularColor!==void 0)Q.specularColor.setHex(J.specularColor);if(J.shininess!==void 0)Q.shininess=J.shininess;if(J.clearcoat!==void 0)Q.clearcoat=J.clearcoat;if(J.clearcoatRoughness!==void 0)Q.clearcoatRoughness=J.clearcoatRoughness;if(J.iridescence!==void 0)Q.iridescence=J.iridescence;if(J.iridescenceIOR!==void 0)Q.iridescenceIOR=J.iridescenceIOR;if(J.iridescenceThicknessRange!==void 0)Q.iridescenceThicknessRange=J.iridescenceThicknessRange;if(J.transmission!==void 0)Q.transmission=J.transmission;if(J.thickness!==void 0)Q.thickness=J.thickness;if(J.attenuationDistance!==void 0)Q.attenuationDistance=J.attenuationDistance;if(J.attenuationColor!==void 0&&Q.attenuationColor!==void 0)Q.attenuationColor.setHex(J.attenuationColor);if(J.anisotropy!==void 0)Q.anisotropy=J.anisotropy;if(J.anisotropyRotation!==void 0)Q.anisotropyRotation=J.anisotropyRotation;if(J.fog!==void 0)Q.fog=J.fog;if(J.flatShading!==void 0)Q.flatShading=J.flatShading;if(J.blending!==void 0)Q.blending=J.blending;if(J.combine!==void 0)Q.combine=J.combine;if(J.side!==void 0)Q.side=J.side;if(J.shadowSide!==void 0)Q.shadowSide=J.shadowSide;if(J.opacity!==void 0)Q.opacity=J.opacity;if(J.transparent!==void 0)Q.transparent=J.transparent;if(J.alphaTest!==void 0)Q.alphaTest=J.alphaTest;if(J.alphaHash!==void 0)Q.alphaHash=J.alphaHash;if(J.depthFunc!==void 0)Q.depthFunc=J.depthFunc;if(J.depthTest!==void 0)Q.depthTest=J.depthTest;if(J.depthWrite!==void 0)Q.depthWrite=J.depthWrite;if(J.colorWrite!==void 0)Q.colorWrite=J.colorWrite;if(J.blendSrc!==void 0)Q.blendSrc=J.blendSrc;if(J.blendDst!==void 0)Q.blendDst=J.blendDst;if(J.blendEquation!==void 0)Q.blendEquation=J.blendEquation;if(J.blendSrcAlpha!==void 0)Q.blendSrcAlpha=J.blendSrcAlpha;if(J.blendDstAlpha!==void 0)Q.blendDstAlpha=J.blendDstAlpha;if(J.blendEquationAlpha!==void 0)Q.blendEquationAlpha=J.blendEquationAlpha;if(J.blendColor!==void 0&&Q.blendColor!==void 0)Q.blendColor.setHex(J.blendColor);if(J.blendAlpha!==void 0)Q.blendAlpha=J.blendAlpha;if(J.stencilWriteMask!==void 0)Q.stencilWriteMask=J.stencilWriteMask;if(J.stencilFunc!==void 0)Q.stencilFunc=J.stencilFunc;if(J.stencilRef!==void 0)Q.stencilRef=J.stencilRef;if(J.stencilFuncMask!==void 0)Q.stencilFuncMask=J.stencilFuncMask;if(J.stencilFail!==void 0)Q.stencilFail=J.stencilFail;if(J.stencilZFail!==void 0)Q.stencilZFail=J.stencilZFail;if(J.stencilZPass!==void 0)Q.stencilZPass=J.stencilZPass;if(J.stencilWrite!==void 0)Q.stencilWrite=J.stencilWrite;if(J.wireframe!==void 0)Q.wireframe=J.wireframe;if(J.wireframeLinewidth!==void 0)Q.wireframeLinewidth=J.wireframeLinewidth;if(J.wireframeLinecap!==void 0)Q.wireframeLinecap=J.wireframeLinecap;if(J.wireframeLinejoin!==void 0)Q.wireframeLinejoin=J.wireframeLinejoin;if(J.rotation!==void 0)Q.rotation=J.rotation;if(J.linewidth!==void 0)Q.linewidth=J.linewidth;if(J.dashSize!==void 0)Q.dashSize=J.dashSize;if(J.gapSize!==void 0)Q.gapSize=J.gapSize;if(J.scale!==void 0)Q.scale=J.scale;if(J.polygonOffset!==void 0)Q.polygonOffset=J.polygonOffset;if(J.polygonOffsetFactor!==void 0)Q.polygonOffsetFactor=J.polygonOffsetFactor;if(J.polygonOffsetUnits!==void 0)Q.polygonOffsetUnits=J.polygonOffsetUnits;if(J.dithering!==void 0)Q.dithering=J.dithering;if(J.alphaToCoverage!==void 0)Q.alphaToCoverage=J.alphaToCoverage;if(J.premultipliedAlpha!==void 0)Q.premultipliedAlpha=J.premultipliedAlpha;if(J.forceSinglePass!==void 0)Q.forceSinglePass=J.forceSinglePass;if(J.visible!==void 0)Q.visible=J.visible;if(J.toneMapped!==void 0)Q.toneMapped=J.toneMapped;if(J.userData!==void 0)Q.userData=J.userData;if(J.vertexColors!==void 0)if(typeof J.vertexColors==="number")Q.vertexColors=J.vertexColors>0?!0:!1;else Q.vertexColors=J.vertexColors;if(J.uniforms!==void 0)for(let W in J.uniforms){let X=J.uniforms[W];switch(Q.uniforms[W]={},X.type){case"t":Q.uniforms[W].value=Z(X.value);break;case"c":Q.uniforms[W].value=new NJ().setHex(X.value);break;case"v2":Q.uniforms[W].value=new l().fromArray(X.value);break;case"v3":Q.uniforms[W].value=new k().fromArray(X.value);break;case"v4":Q.uniforms[W].value=new Q$().fromArray(X.value);break;case"m3":Q.uniforms[W].value=new nJ().fromArray(X.value);break;case"m4":Q.uniforms[W].value=new jJ().fromArray(X.value);break;default:Q.uniforms[W].value=X.value}}if(J.defines!==void 0)Q.defines=J.defines;if(J.vertexShader!==void 0)Q.vertexShader=J.vertexShader;if(J.fragmentShader!==void 0)Q.fragmentShader=J.fragmentShader;if(J.glslVersion!==void 0)Q.glslVersion=J.glslVersion;if(J.extensions!==void 0)for(let W in J.extensions)Q.extensions[W]=J.extensions[W];if(J.lights!==void 0)Q.lights=J.lights;if(J.clipping!==void 0)Q.clipping=J.clipping;if(J.size!==void 0)Q.size=J.size;if(J.sizeAttenuation!==void 0)Q.sizeAttenuation=J.sizeAttenuation;if(J.map!==void 0)Q.map=Z(J.map);if(J.matcap!==void 0)Q.matcap=Z(J.matcap);if(J.alphaMap!==void 0)Q.alphaMap=Z(J.alphaMap);if(J.bumpMap!==void 0)Q.bumpMap=Z(J.bumpMap);if(J.bumpScale!==void 0)Q.bumpScale=J.bumpScale;if(J.normalMap!==void 0)Q.normalMap=Z(J.normalMap);if(J.normalMapType!==void 0)Q.normalMapType=J.normalMapType;if(J.normalScale!==void 0){let W=J.normalScale;if(Array.isArray(W)===!1)W=[W,W];Q.normalScale=new l().fromArray(W)}if(J.displacementMap!==void 0)Q.displacementMap=Z(J.displacementMap);if(J.displacementScale!==void 0)Q.displacementScale=J.displacementScale;if(J.displacementBias!==void 0)Q.displacementBias=J.displacementBias;if(J.roughnessMap!==void 0)Q.roughnessMap=Z(J.roughnessMap);if(J.metalnessMap!==void 0)Q.metalnessMap=Z(J.metalnessMap);if(J.emissiveMap!==void 0)Q.emissiveMap=Z(J.emissiveMap);if(J.emissiveIntensity!==void 0)Q.emissiveIntensity=J.emissiveIntensity;if(J.specularMap!==void 0)Q.specularMap=Z(J.specularMap);if(J.specularIntensityMap!==void 0)Q.specularIntensityMap=Z(J.specularIntensityMap);if(J.specularColorMap!==void 0)Q.specularColorMap=Z(J.specularColorMap);if(J.envMap!==void 0)Q.envMap=Z(J.envMap);if(J.envMapIntensity!==void 0)Q.envMapIntensity=J.envMapIntensity;if(J.reflectivity!==void 0)Q.reflectivity=J.reflectivity;if(J.refractionRatio!==void 0)Q.refractionRatio=J.refractionRatio;if(J.lightMap!==void 0)Q.lightMap=Z(J.lightMap);if(J.lightMapIntensity!==void 0)Q.lightMapIntensity=J.lightMapIntensity;if(J.aoMap!==void 0)Q.aoMap=Z(J.aoMap);if(J.aoMapIntensity!==void 0)Q.aoMapIntensity=J.aoMapIntensity;if(J.gradientMap!==void 0)Q.gradientMap=Z(J.gradientMap);if(J.clearcoatMap!==void 0)Q.clearcoatMap=Z(J.clearcoatMap);if(J.clearcoatRoughnessMap!==void 0)Q.clearcoatRoughnessMap=Z(J.clearcoatRoughnessMap);if(J.clearcoatNormalMap!==void 0)Q.clearcoatNormalMap=Z(J.clearcoatNormalMap);if(J.clearcoatNormalScale!==void 0)Q.clearcoatNormalScale=new l().fromArray(J.clearcoatNormalScale);if(J.iridescenceMap!==void 0)Q.iridescenceMap=Z(J.iridescenceMap);if(J.iridescenceThicknessMap!==void 0)Q.iridescenceThicknessMap=Z(J.iridescenceThicknessMap);if(J.transmissionMap!==void 0)Q.transmissionMap=Z(J.transmissionMap);if(J.thicknessMap!==void 0)Q.thicknessMap=Z(J.thicknessMap);if(J.anisotropyMap!==void 0)Q.anisotropyMap=Z(J.anisotropyMap);if(J.sheenColorMap!==void 0)Q.sheenColorMap=Z(J.sheenColorMap);if(J.sheenRoughnessMap!==void 0)Q.sheenRoughnessMap=Z(J.sheenRoughnessMap);return Q}setTextures(J){return this.textures=J,this}static createMaterialFromType(J){return new{ShadowMaterial:g5,SpriteMaterial:b9,RawShaderMaterial:I7,ShaderMaterial:_$,PointsMaterial:h9,MeshPhysicalMaterial:p5,MeshStandardMaterial:Q6,MeshPhongMaterial:m5,MeshToonMaterial:u5,MeshNormalMaterial:l5,MeshLambertMaterial:d5,MeshDepthMaterial:S9,MeshDistanceMaterial:f9,MeshBasicMaterial:J8,MeshMatcapMaterial:c5,LineDashedMaterial:n5,LineBasicMaterial:S$,Material:k$}[J]}}class w9{static decodeText(J){if(typeof TextDecoder<"u")return new TextDecoder().decode(J);let $="";for(let Z=0,Q=J.length;Z<Q;Z++)$+=String.fromCharCode(J[Z]);try{return decodeURIComponent(escape($))}catch(Z){return $}}static extractUrlBase(J){let $=J.lastIndexOf("/");if($===-1)return"./";return J.slice(0,$+1)}static resolveURL(J,$){if(typeof J!=="string"||J==="")return"";if(/^https?:\/\//i.test($)&&/^\//.test(J))$=$.replace(/(^https?:\/\/[^\/]+).*/i,"$1");if(/^(https?:)?\/\//i.test(J))return J;if(/^data:.*,.*$/i.test(J))return J;if(/^blob:.*$/i.test(J))return J;return $+J}}class XZ extends mJ{constructor(){super();this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(J){return super.copy(J),this.instanceCount=J.instanceCount,this}toJSON(){let J=super.toJSON();return J.instanceCount=this.instanceCount,J.isInstancedBufferGeometry=!0,J}}class YZ extends b${constructor(J){super(J)}load(J,$,Z,Q){let W=this,X=new X8(W.manager);X.setPath(W.path),X.setRequestHeader(W.requestHeader),X.setWithCredentials(W.withCredentials),X.load(J,function(Y){try{$(W.parse(JSON.parse(Y)))}catch(K){if(Q)Q(K);else console.error(K);W.manager.itemError(J)}},Z,Q)}parse(J){let $={},Z={};function Q(V,F){if($[F]!==void 0)return $[F];let D=V.interleavedBuffers[F],E=W(V,D.buffer),N=L0(D.type,E),R=new D7(N,D.stride);return R.uuid=D.uuid,$[F]=R,R}function W(V,F){if(Z[F]!==void 0)return Z[F];let D=V.arrayBuffers[F],E=new Uint32Array(D).buffer;return Z[F]=E,E}let X=J.isInstancedBufferGeometry?new XZ:new mJ,Y=J.data.index;if(Y!==void 0){let V=L0(Y.type,Y.array);X.setIndex(new $$(V,1))}let K=J.data.attributes;for(let V in K){let F=K[V],_;if(F.isInterleavedBufferAttribute){let D=Q(J.data,F.data);_=new r8(D,F.itemSize,F.offset,F.normalized)}else{let D=L0(F.type,F.array);_=new(F.isInstancedBufferAttribute?t8:$$)(D,F.itemSize,F.normalized)}if(F.name!==void 0)_.name=F.name;if(F.usage!==void 0)_.setUsage(F.usage);X.setAttribute(V,_)}let H=J.data.morphAttributes;if(H)for(let V in H){let F=H[V],_=[];for(let D=0,E=F.length;D<E;D++){let N=F[D],R;if(N.isInterleavedBufferAttribute){let O=Q(J.data,N.data);R=new r8(O,N.itemSize,N.offset,N.normalized)}else{let O=L0(N.type,N.array);R=new $$(O,N.itemSize,N.normalized)}if(N.name!==void 0)R.name=N.name;_.push(R)}X.morphAttributes[V]=_}if(J.data.morphTargetsRelative)X.morphTargetsRelative=!0;let q=J.data.groups||J.data.drawcalls||J.data.offsets;if(q!==void 0)for(let V=0,F=q.length;V!==F;++V){let _=q[V];X.addGroup(_.start,_.count,_.materialIndex)}let U=J.data.boundingSphere;if(U!==void 0){let V=new k;if(U.center!==void 0)V.fromArray(U.center);X.boundingSphere=new w$(V,U.radius)}if(J.name)X.name=J.name;if(J.userData)X.userData=J.userData;return X}}class cW extends b${constructor(J){super(J)}load(J,$,Z,Q){let W=this,X=this.path===""?w9.extractUrlBase(J):this.path;this.resourcePath=this.resourcePath||X;let Y=new X8(this.manager);Y.setPath(this.path),Y.setRequestHeader(this.requestHeader),Y.setWithCredentials(this.withCredentials),Y.load(J,function(K){let H=null;try{H=JSON.parse(K)}catch(q){if(Q!==void 0)Q(q);console.error("THREE:ObjectLoader: Can't parse "+J+".",q.message);return}let G=H.metadata;if(G===void 0||G.type===void 0||G.type.toLowerCase()==="geometry"){if(Q!==void 0)Q(Error("THREE.ObjectLoader: Can't load "+J));console.error("THREE.ObjectLoader: Can't load "+J);return}W.parse(H,$)},Z,Q)}async loadAsync(J,$){let Z=this,Q=this.path===""?w9.extractUrlBase(J):this.path;this.resourcePath=this.resourcePath||Q;let W=new X8(this.manager);W.setPath(this.path),W.setRequestHeader(this.requestHeader),W.setWithCredentials(this.withCredentials);let X=await W.loadAsync(J,$),Y=JSON.parse(X),K=Y.metadata;if(K===void 0||K.type===void 0||K.type.toLowerCase()==="geometry")throw Error("THREE.ObjectLoader: Can't load "+J);return await Z.parseAsync(Y)}parse(J,$){let Z=this.parseAnimations(J.animations),Q=this.parseShapes(J.shapes),W=this.parseGeometries(J.geometries,Q),X=this.parseImages(J.images,function(){if($!==void 0)$(H)}),Y=this.parseTextures(J.textures,X),K=this.parseMaterials(J.materials,Y),H=this.parseObject(J.object,W,K,Y,Z),G=this.parseSkeletons(J.skeletons,H);if(this.bindSkeletons(H,G),$!==void 0){let q=!1;for(let U in X)if(X[U].data instanceof HTMLImageElement){q=!0;break}if(q===!1)$(H)}return H}async parseAsync(J){let $=this.parseAnimations(J.animations),Z=this.parseShapes(J.shapes),Q=this.parseGeometries(J.geometries,Z),W=await this.parseImagesAsync(J.images),X=this.parseTextures(J.textures,W),Y=this.parseMaterials(J.materials,X),K=this.parseObject(J.object,Q,Y,X,$),H=this.parseSkeletons(J.skeletons,K);return this.bindSkeletons(K,H),K}parseShapes(J){let $={};if(J!==void 0)for(let Z=0,Q=J.length;Z<Q;Z++){let W=new A8().fromJSON(J[Z]);$[W.uuid]=W}return $}parseSkeletons(J,$){let Z={},Q={};if($.traverse(function(W){if(W.isBone)Q[W.uuid]=W}),J!==void 0)for(let W=0,X=J.length;W<X;W++){let Y=new v9().fromJSON(J[W],Q);Z[Y.uuid]=Y}return Z}parseGeometries(J,$){let Z={};if(J!==void 0){let Q=new YZ;for(let W=0,X=J.length;W<X;W++){let Y,K=J[W];switch(K.type){case"BufferGeometry":case"InstancedBufferGeometry":Y=Q.parse(K);break;default:if(K.type in TQ)Y=TQ[K.type].fromJSON(K,$);else console.warn(`THREE.ObjectLoader: Unsupported geometry type "${K.type}"`)}if(Y.uuid=K.uuid,K.name!==void 0)Y.name=K.name;if(K.userData!==void 0)Y.userData=K.userData;Z[K.uuid]=Y}}return Z}parseMaterials(J,$){let Z={},Q={};if(J!==void 0){let W=new H6;W.setTextures($);for(let X=0,Y=J.length;X<Y;X++){let K=J[X];if(Z[K.uuid]===void 0)Z[K.uuid]=W.parse(K);Q[K.uuid]=Z[K.uuid]}}return Q}parseAnimations(J){let $={};if(J!==void 0)for(let Z=0;Z<J.length;Z++){let Q=J[Z],W=x0.parse(Q);$[W.uuid]=W}return $}parseImages(J,$){let Z=this,Q={},W;function X(K){return Z.manager.itemStart(K),W.load(K,function(){Z.manager.itemEnd(K)},void 0,function(){Z.manager.itemError(K),Z.manager.itemEnd(K)})}function Y(K){if(typeof K==="string"){let H=K,G=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(H)?H:Z.resourcePath+H;return X(G)}else if(K.data)return{data:L0(K.type,K.data),width:K.width,height:K.height};else return null}if(J!==void 0&&J.length>0){let K=new Y6($);W=new v0(K),W.setCrossOrigin(this.crossOrigin);for(let H=0,G=J.length;H<G;H++){let q=J[H],U=q.url;if(Array.isArray(U)){let V=[];for(let F=0,_=U.length;F<_;F++){let D=U[F],E=Y(D);if(E!==null)if(E instanceof HTMLImageElement)V.push(E);else V.push(new C8(E.data,E.width,E.height))}Q[q.uuid]=new L8(V)}else{let V=Y(q.url);Q[q.uuid]=new L8(V)}}}return Q}async parseImagesAsync(J){let $=this,Z={},Q;async function W(X){if(typeof X==="string"){let Y=X,K=/^(\/\/)|([a-z]+:(\/\/)?)/i.test(Y)?Y:$.resourcePath+Y;return await Q.loadAsync(K)}else if(X.data)return{data:L0(X.type,X.data),width:X.width,height:X.height};else return null}if(J!==void 0&&J.length>0){Q=new v0(this.manager),Q.setCrossOrigin(this.crossOrigin);for(let X=0,Y=J.length;X<Y;X++){let K=J[X],H=K.url;if(Array.isArray(H)){let G=[];for(let q=0,U=H.length;q<U;q++){let V=H[q],F=await W(V);if(F!==null)if(F instanceof HTMLImageElement)G.push(F);else G.push(new C8(F.data,F.width,F.height))}Z[K.uuid]=new L8(G)}else{let G=await W(K.url);Z[K.uuid]=new L8(G)}}}return Z}parseTextures(J,$){function Z(W,X){if(typeof W==="number")return W;return console.warn("THREE.ObjectLoader.parseTexture: Constant should be in numeric form.",W),X[W]}let Q={};if(J!==void 0)for(let W=0,X=J.length;W<X;W++){let Y=J[W];if(Y.image===void 0)console.warn('THREE.ObjectLoader: No "image" specified for',Y.uuid);if($[Y.image]===void 0)console.warn("THREE.ObjectLoader: Undefined image",Y.image);let K=$[Y.image],H=K.data,G;if(Array.isArray(H)){if(G=new h0,H.length===6)G.needsUpdate=!0}else{if(H&&H.data)G=new C8;else G=new F$;if(H)G.needsUpdate=!0}if(G.source=K,G.uuid=Y.uuid,Y.name!==void 0)G.name=Y.name;if(Y.mapping!==void 0)G.mapping=Z(Y.mapping,YF);if(Y.channel!==void 0)G.channel=Y.channel;if(Y.offset!==void 0)G.offset.fromArray(Y.offset);if(Y.repeat!==void 0)G.repeat.fromArray(Y.repeat);if(Y.center!==void 0)G.center.fromArray(Y.center);if(Y.rotation!==void 0)G.rotation=Y.rotation;if(Y.wrap!==void 0)G.wrapS=Z(Y.wrap[0],jQ),G.wrapT=Z(Y.wrap[1],jQ);if(Y.format!==void 0)G.format=Y.format;if(Y.internalFormat!==void 0)G.internalFormat=Y.internalFormat;if(Y.type!==void 0)G.type=Y.type;if(Y.colorSpace!==void 0)G.colorSpace=Y.colorSpace;if(Y.encoding!==void 0)G.encoding=Y.encoding;if(Y.minFilter!==void 0)G.minFilter=Z(Y.minFilter,bQ);if(Y.magFilter!==void 0)G.magFilter=Z(Y.magFilter,bQ);if(Y.anisotropy!==void 0)G.anisotropy=Y.anisotropy;if(Y.flipY!==void 0)G.flipY=Y.flipY;if(Y.generateMipmaps!==void 0)G.generateMipmaps=Y.generateMipmaps;if(Y.premultiplyAlpha!==void 0)G.premultiplyAlpha=Y.premultiplyAlpha;if(Y.unpackAlignment!==void 0)G.unpackAlignment=Y.unpackAlignment;if(Y.compareFunction!==void 0)G.compareFunction=Y.compareFunction;if(Y.userData!==void 0)G.userData=Y.userData;Q[Y.uuid]=G}return Q}parseObject(J,$,Z,Q,W){let X;function Y(U){if($[U]===void 0)console.warn("THREE.ObjectLoader: Undefined geometry",U);return $[U]}function K(U){if(U===void 0)return;if(Array.isArray(U)){let V=[];for(let F=0,_=U.length;F<_;F++){let D=U[F];if(Z[D]===void 0)console.warn("THREE.ObjectLoader: Undefined material",D);V.push(Z[D])}return V}if(Z[U]===void 0)console.warn("THREE.ObjectLoader: Undefined material",U);return Z[U]}function H(U){if(Q[U]===void 0)console.warn("THREE.ObjectLoader: Undefined texture",U);return Q[U]}let G,q;switch(J.type){case"Scene":if(X=new I5,J.background!==void 0)if(Number.isInteger(J.background))X.background=new NJ(J.background);else X.background=H(J.background);if(J.environment!==void 0)X.environment=H(J.environment);if(J.fog!==void 0){if(J.fog.type==="Fog")X.fog=new j9(J.fog.color,J.fog.near,J.fog.far);else if(J.fog.type==="FogExp2")X.fog=new y9(J.fog.color,J.fog.density);if(J.fog.name!=="")X.fog.name=J.fog.name}if(J.backgroundBlurriness!==void 0)X.backgroundBlurriness=J.backgroundBlurriness;if(J.backgroundIntensity!==void 0)X.backgroundIntensity=J.backgroundIntensity;break;case"PerspectiveCamera":if(X=new z$(J.fov,J.aspect,J.near,J.far),J.focus!==void 0)X.focus=J.focus;if(J.zoom!==void 0)X.zoom=J.zoom;if(J.filmGauge!==void 0)X.filmGauge=J.filmGauge;if(J.filmOffset!==void 0)X.filmOffset=J.filmOffset;if(J.view!==void 0)X.view=Object.assign({},J.view);break;case"OrthographicCamera":if(X=new Z0(J.left,J.right,J.top,J.bottom,J.near,J.far),J.zoom!==void 0)X.zoom=J.zoom;if(J.view!==void 0)X.view=Object.assign({},J.view);break;case"AmbientLight":X=new $Z(J.color,J.intensity);break;case"DirectionalLight":X=new JZ(J.color,J.intensity);break;case"PointLight":X=new e5(J.color,J.intensity,J.distance,J.decay);break;case"RectAreaLight":X=new ZZ(J.color,J.intensity,J.width,J.height);break;case"SpotLight":X=new t5(J.color,J.intensity,J.distance,J.angle,J.penumbra,J.decay);break;case"HemisphereLight":X=new r5(J.color,J.groundColor,J.intensity);break;case"LightProbe":X=new WZ().fromJSON(J);break;case"SkinnedMesh":if(G=Y(J.geometry),q=K(J.material),X=new L5(G,q),J.bindMode!==void 0)X.bindMode=J.bindMode;if(J.bindMatrix!==void 0)X.bindMatrix.fromArray(J.bindMatrix);if(J.skeleton!==void 0)X.skeleton=J.skeleton;break;case"Mesh":G=Y(J.geometry),q=K(J.material),X=new q$(G,q);break;case"InstancedMesh":G=Y(J.geometry),q=K(J.material);let{count:U,instanceMatrix:V,instanceColor:F}=J;if(X=new C5(G,q,U),X.instanceMatrix=new t8(new Float32Array(V.array),16),F!==void 0)X.instanceColor=new t8(new Float32Array(F.array),F.itemSize);break;case"BatchedMesh":G=Y(J.geometry),q=K(J.material),X=new A5(J.maxGeometryCount,J.maxVertexCount,J.maxIndexCount,q),X.geometry=G,X.perObjectFrustumCulled=J.perObjectFrustumCulled,X.sortObjects=J.sortObjects,X._drawRanges=J.drawRanges,X._reservedRanges=J.reservedRanges,X._visibility=J.visibility,X._active=J.active,X._bounds=J.bounds.map((_)=>{let D=new T$;D.min.fromArray(_.boxMin),D.max.fromArray(_.boxMax);let E=new w$;return E.radius=_.sphereRadius,E.center.fromArray(_.sphereCenter),{boxInitialized:_.boxInitialized,box:D,sphereInitialized:_.sphereInitialized,sphere:E}}),X._maxGeometryCount=J.maxGeometryCount,X._maxVertexCount=J.maxVertexCount,X._maxIndexCount=J.maxIndexCount,X._geometryInitialized=J.geometryInitialized,X._geometryCount=J.geometryCount,X._matricesTexture=H(J.matricesTexture.uuid);break;case"LOD":X=new k5;break;case"Line":X=new E8(Y(J.geometry),K(J.material));break;case"LineLoop":X=new P5(Y(J.geometry),K(J.material));break;case"LineSegments":X=new $8(Y(J.geometry),K(J.material));break;case"PointCloud":case"Points":X=new T5(Y(J.geometry),K(J.material));break;case"Sprite":X=new w5(K(J.material));break;case"Group":X=new i8;break;case"Bone":X=new x9;break;default:X=new tJ}if(X.uuid=J.uuid,J.name!==void 0)X.name=J.name;if(J.matrix!==void 0){if(X.matrix.fromArray(J.matrix),J.matrixAutoUpdate!==void 0)X.matrixAutoUpdate=J.matrixAutoUpdate;if(X.matrixAutoUpdate)X.matrix.decompose(X.position,X.quaternion,X.scale)}else{if(J.position!==void 0)X.position.fromArray(J.position);if(J.rotation!==void 0)X.rotation.fromArray(J.rotation);if(J.quaternion!==void 0)X.quaternion.fromArray(J.quaternion);if(J.scale!==void 0)X.scale.fromArray(J.scale)}if(J.up!==void 0)X.up.fromArray(J.up);if(J.castShadow!==void 0)X.castShadow=J.castShadow;if(J.receiveShadow!==void 0)X.receiveShadow=J.receiveShadow;if(J.shadow){if(J.shadow.bias!==void 0)X.shadow.bias=J.shadow.bias;if(J.shadow.normalBias!==void 0)X.shadow.normalBias=J.shadow.normalBias;if(J.shadow.radius!==void 0)X.shadow.radius=J.shadow.radius;if(J.shadow.mapSize!==void 0)X.shadow.mapSize.fromArray(J.shadow.mapSize);if(J.shadow.camera!==void 0)X.shadow.camera=this.parseObject(J.shadow.camera)}if(J.visible!==void 0)X.visible=J.visible;if(J.frustumCulled!==void 0)X.frustumCulled=J.frustumCulled;if(J.renderOrder!==void 0)X.renderOrder=J.renderOrder;if(J.userData!==void 0)X.userData=J.userData;if(J.layers!==void 0)X.layers.mask=J.layers;if(J.children!==void 0){let U=J.children;for(let V=0;V<U.length;V++)X.add(this.parseObject(U[V],$,Z,Q,W))}if(J.animations!==void 0){let U=J.animations;for(let V=0;V<U.length;V++){let F=U[V];X.animations.push(W[F])}}if(J.type==="LOD"){if(J.autoUpdate!==void 0)X.autoUpdate=J.autoUpdate;let U=J.levels;for(let V=0;V<U.length;V++){let F=U[V],_=X.getObjectByProperty("uuid",F.object);if(_!==void 0)X.addLevel(_,F.distance,F.hysteresis)}}return X}bindSkeletons(J,$){if(Object.keys($).length===0)return;J.traverse(function(Z){if(Z.isSkinnedMesh===!0&&Z.skeleton!==void 0){let Q=$[Z.skeleton];if(Q===void 0)console.warn("THREE.ObjectLoader: No skeleton found with UUID:",Z.skeleton);else Z.bind(Q,Z.bindMatrix)}})}}var YF={UVMapping:300,CubeReflectionMapping:301,CubeRefractionMapping:302,EquirectangularReflectionMapping:303,EquirectangularRefractionMapping:304,CubeUVReflectionMapping:306},jQ={RepeatWrapping:1000,ClampToEdgeWrapping:1001,MirroredRepeatWrapping:1002},bQ={NearestFilter:1003,NearestMipmapNearestFilter:1004,NearestMipmapLinearFilter:1005,LinearFilter:1006,LinearMipmapNearestFilter:1007,LinearMipmapLinearFilter:1008};class nW extends b${constructor(J){super(J);if(this.isImageBitmapLoader=!0,typeof createImageBitmap>"u")console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported.");if(typeof fetch>"u")console.warn("THREE.ImageBitmapLoader: fetch() not supported.");this.options={premultiplyAlpha:"none"}}setOptions(J){return this.options=J,this}load(J,$,Z,Q){if(J===void 0)J="";if(this.path!==void 0)J=this.path+J;J=this.manager.resolveURL(J);let W=this,X=N8.get(J);if(X!==void 0){if(W.manager.itemStart(J),X.then){X.then((H)=>{if($)$(H);W.manager.itemEnd(J)}).catch((H)=>{if(Q)Q(H)});return}return setTimeout(function(){if($)$(X);W.manager.itemEnd(J)},0),X}let Y={};Y.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",Y.headers=this.requestHeader;let K=fetch(J,Y).then(function(H){return H.blob()}).then(function(H){return createImageBitmap(H,Object.assign(W.options,{colorSpaceConversion:"none"}))}).then(function(H){if(N8.add(J,H),$)$(H);return W.manager.itemEnd(J),H}).catch(function(H){if(Q)Q(H);N8.remove(J),W.manager.itemError(J),W.manager.itemEnd(J)});N8.add(J,K),W.manager.itemStart(J)}}var F9;class G6{static getContext(){if(F9===void 0)F9=new(window.AudioContext||window.webkitAudioContext);return F9}static setContext(J){F9=J}}class sW extends b${constructor(J){super(J)}load(J,$,Z,Q){let W=this,X=new X8(this.manager);X.setResponseType("arraybuffer"),X.setPath(this.path),X.setRequestHeader(this.requestHeader),X.setWithCredentials(this.withCredentials),X.load(J,function(K){try{let H=K.slice(0);G6.getContext().decodeAudioData(H,function(q){$(q)}).catch(Y)}catch(H){Y(H)}},Z,Q);function Y(K){if(Q)Q(K);else console.error(K);W.manager.itemError(J)}}}var xQ=new jJ,vQ=new jJ,m8=new jJ;class iW{constructor(){this.type="StereoCamera",this.aspect=1,this.eyeSep=0.064,this.cameraL=new z$,this.cameraL.layers.enable(1),this.cameraL.matrixAutoUpdate=!1,this.cameraR=new z$,this.cameraR.layers.enable(2),this.cameraR.matrixAutoUpdate=!1,this._cache={focus:null,fov:null,aspect:null,near:null,far:null,zoom:null,eyeSep:null}}update(J){let $=this._cache;if($.focus!==J.focus||$.fov!==J.fov||$.aspect!==J.aspect*this.aspect||$.near!==J.near||$.far!==J.far||$.zoom!==J.zoom||$.eyeSep!==this.eyeSep){$.focus=J.focus,$.fov=J.fov,$.aspect=J.aspect*this.aspect,$.near=J.near,$.far=J.far,$.zoom=J.zoom,$.eyeSep=this.eyeSep,m8.copy(J.projectionMatrix);let Q=$.eyeSep/2,W=Q*$.near/$.focus,X=$.near*Math.tan(a8*$.fov*0.5)/$.zoom,Y,K;vQ.elements[12]=-Q,xQ.elements[12]=Q,Y=-X*$.aspect+W,K=X*$.aspect+W,m8.elements[0]=2*$.near/(K-Y),m8.elements[8]=(K+Y)/(K-Y),this.cameraL.projectionMatrix.copy(m8),Y=-X*$.aspect-W,K=X*$.aspect-W,m8.elements[0]=2*$.near/(K-Y),m8.elements[8]=(K+Y)/(K-Y),this.cameraR.projectionMatrix.copy(m8)}this.cameraL.matrixWorld.copy(J.matrixWorld).multiply(vQ),this.cameraR.matrixWorld.copy(J.matrixWorld).multiply(xQ)}}class w7{constructor(J=!0){this.autoStart=J,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=hQ(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let J=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let $=hQ();J=($-this.oldTime)/1000,this.oldTime=$,this.elapsedTime+=J}return J}}function hQ(){return(typeof performance>"u"?Date:performance).now()}var u8=new k,gQ=new B$,KF=new k,l8=new k;class oW extends tJ{constructor(){super();this.type="AudioListener",this.context=G6.getContext(),this.gain=this.context.createGain(),this.gain.connect(this.context.destination),this.filter=null,this.timeDelta=0,this._clock=new w7}getInput(){return this.gain}removeFilter(){if(this.filter!==null)this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination),this.gain.connect(this.context.destination),this.filter=null;return this}getFilter(){return this.filter}setFilter(J){if(this.filter!==null)this.gain.disconnect(this.filter),this.filter.disconnect(this.context.destination);else this.gain.disconnect(this.context.destination);return this.filter=J,this.gain.connect(this.filter),this.filter.connect(this.context.destination),this}getMasterVolume(){return this.gain.gain.value}setMasterVolume(J){return this.gain.gain.setTargetAtTime(J,this.context.currentTime,0.01),this}updateMatrixWorld(J){super.updateMatrixWorld(J);let $=this.context.listener,Z=this.up;if(this.timeDelta=this._clock.getDelta(),this.matrixWorld.decompose(u8,gQ,KF),l8.set(0,0,-1).applyQuaternion(gQ),$.positionX){let Q=this.context.currentTime+this.timeDelta;$.positionX.linearRampToValueAtTime(u8.x,Q),$.positionY.linearRampToValueAtTime(u8.y,Q),$.positionZ.linearRampToValueAtTime(u8.z,Q),$.forwardX.linearRampToValueAtTime(l8.x,Q),$.forwardY.linearRampToValueAtTime(l8.y,Q),$.forwardZ.linearRampToValueAtTime(l8.z,Q),$.upX.linearRampToValueAtTime(Z.x,Q),$.upY.linearRampToValueAtTime(Z.y,Q),$.upZ.linearRampToValueAtTime(Z.z,Q)}else $.setPosition(u8.x,u8.y,u8.z),$.setOrientation(l8.x,l8.y,l8.z,Z.x,Z.y,Z.z)}}class KZ extends tJ{constructor(J){super();this.type="Audio",this.listener=J,this.context=J.context,this.gain=this.context.createGain(),this.gain.connect(J.getInput()),this.autoplay=!1,this.buffer=null,this.detune=0,this.loop=!1,this.loopStart=0,this.loopEnd=0,this.offset=0,this.duration=void 0,this.playbackRate=1,this.isPlaying=!1,this.hasPlaybackControl=!0,this.source=null,this.sourceType="empty",this._startedAt=0,this._progress=0,this._connected=!1,this.filters=[]}getOutput(){return this.gain}setNodeSource(J){return this.hasPlaybackControl=!1,this.sourceType="audioNode",this.source=J,this.connect(),this}setMediaElementSource(J){return this.hasPlaybackControl=!1,this.sourceType="mediaNode",this.source=this.context.createMediaElementSource(J),this.connect(),this}setMediaStreamSource(J){return this.hasPlaybackControl=!1,this.sourceType="mediaStreamNode",this.source=this.context.createMediaStreamSource(J),this.connect(),this}setBuffer(J){if(this.buffer=J,this.sourceType="buffer",this.autoplay)this.play();return this}play(J=0){if(this.isPlaying===!0){console.warn("THREE.Audio: Audio is already playing.");return}if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}this._startedAt=this.context.currentTime+J;let $=this.context.createBufferSource();return $.buffer=this.buffer,$.loop=this.loop,$.loopStart=this.loopStart,$.loopEnd=this.loopEnd,$.onended=this.onEnded.bind(this),$.start(this._startedAt,this._progress+this.offset,this.duration),this.isPlaying=!0,this.source=$,this.setDetune(this.detune),this.setPlaybackRate(this.playbackRate),this.connect()}pause(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}if(this.isPlaying===!0){if(this._progress+=Math.max(this.context.currentTime-this._startedAt,0)*this.playbackRate,this.loop===!0)this._progress=this._progress%(this.duration||this.buffer.duration);this.source.stop(),this.source.onended=null,this.isPlaying=!1}return this}stop(){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}if(this._progress=0,this.source!==null)this.source.stop(),this.source.onended=null;return this.isPlaying=!1,this}connect(){if(this.filters.length>0){this.source.connect(this.filters[0]);for(let J=1,$=this.filters.length;J<$;J++)this.filters[J-1].connect(this.filters[J]);this.filters[this.filters.length-1].connect(this.getOutput())}else this.source.connect(this.getOutput());return this._connected=!0,this}disconnect(){if(this._connected===!1)return;if(this.filters.length>0){this.source.disconnect(this.filters[0]);for(let J=1,$=this.filters.length;J<$;J++)this.filters[J-1].disconnect(this.filters[J]);this.filters[this.filters.length-1].disconnect(this.getOutput())}else this.source.disconnect(this.getOutput());return this._connected=!1,this}getFilters(){return this.filters}setFilters(J){if(!J)J=[];if(this._connected===!0)this.disconnect(),this.filters=J.slice(),this.connect();else this.filters=J.slice();return this}setDetune(J){if(this.detune=J,this.source.detune===void 0)return;if(this.isPlaying===!0)this.source.detune.setTargetAtTime(this.detune,this.context.currentTime,0.01);return this}getDetune(){return this.detune}getFilter(){return this.getFilters()[0]}setFilter(J){return this.setFilters(J?[J]:[])}setPlaybackRate(J){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}if(this.playbackRate=J,this.isPlaying===!0)this.source.playbackRate.setTargetAtTime(this.playbackRate,this.context.currentTime,0.01);return this}getPlaybackRate(){return this.playbackRate}onEnded(){this.isPlaying=!1}getLoop(){if(this.hasPlaybackControl===!1)return console.warn("THREE.Audio: this Audio has no playback control."),!1;return this.loop}setLoop(J){if(this.hasPlaybackControl===!1){console.warn("THREE.Audio: this Audio has no playback control.");return}if(this.loop=J,this.isPlaying===!0)this.source.loop=this.loop;return this}setLoopStart(J){return this.loopStart=J,this}setLoopEnd(J){return this.loopEnd=J,this}getVolume(){return this.gain.gain.value}setVolume(J){return this.gain.gain.setTargetAtTime(J,this.context.currentTime,0.01),this}}var d8=new k,pQ=new B$,HF=new k,c8=new k;class aW extends KZ{constructor(J){super(J);this.panner=this.context.createPanner(),this.panner.panningModel="HRTF",this.panner.connect(this.gain)}connect(){super.connect(),this.panner.connect(this.gain)}disconnect(){super.disconnect(),this.panner.disconnect(this.gain)}getOutput(){return this.panner}getRefDistance(){return this.panner.refDistance}setRefDistance(J){return this.panner.refDistance=J,this}getRolloffFactor(){return this.panner.rolloffFactor}setRolloffFactor(J){return this.panner.rolloffFactor=J,this}getDistanceModel(){return this.panner.distanceModel}setDistanceModel(J){return this.panner.distanceModel=J,this}getMaxDistance(){return this.panner.maxDistance}setMaxDistance(J){return this.panner.maxDistance=J,this}setDirectionalCone(J,$,Z){return this.panner.coneInnerAngle=J,this.panner.coneOuterAngle=$,this.panner.coneOuterGain=Z,this}updateMatrixWorld(J){if(super.updateMatrixWorld(J),this.hasPlaybackControl===!0&&this.isPlaying===!1)return;this.matrixWorld.decompose(d8,pQ,HF),c8.set(0,0,1).applyQuaternion(pQ);let $=this.panner;if($.positionX){let Z=this.context.currentTime+this.listener.timeDelta;$.positionX.linearRampToValueAtTime(d8.x,Z),$.positionY.linearRampToValueAtTime(d8.y,Z),$.positionZ.linearRampToValueAtTime(d8.z,Z),$.orientationX.linearRampToValueAtTime(c8.x,Z),$.orientationY.linearRampToValueAtTime(c8.y,Z),$.orientationZ.linearRampToValueAtTime(c8.z,Z)}else $.setPosition(d8.x,d8.y,d8.z),$.setOrientation(c8.x,c8.y,c8.z)}}class rW{constructor(J,$=2048){this.analyser=J.context.createAnalyser(),this.analyser.fftSize=$,this.data=new Uint8Array(this.analyser.frequencyBinCount),J.getOutput().connect(this.analyser)}getFrequencyData(){return this.analyser.getByteFrequencyData(this.data),this.data}getAverageFrequency(){let J=0,$=this.getFrequencyData();for(let Z=0;Z<$.length;Z++)J+=$[Z];return J/$.length}}class HZ{constructor(J,$,Z){this.binding=J,this.valueSize=Z;let Q,W,X;switch($){case"quaternion":Q=this._slerp,W=this._slerpAdditive,X=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(Z*6),this._workIndex=5;break;case"string":case"bool":Q=this._select,W=this._select,X=this._setAdditiveIdentityOther,this.buffer=Array(Z*5);break;default:Q=this._lerp,W=this._lerpAdditive,X=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(Z*5)}this._mixBufferRegion=Q,this._mixBufferRegionAdditive=W,this._setIdentity=X,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(J,$){let Z=this.buffer,Q=this.valueSize,W=J*Q+Q,X=this.cumulativeWeight;if(X===0){for(let Y=0;Y!==Q;++Y)Z[W+Y]=Z[Y];X=$}else{X+=$;let Y=$/X;this._mixBufferRegion(Z,W,0,Y,Q)}this.cumulativeWeight=X}accumulateAdditive(J){let $=this.buffer,Z=this.valueSize,Q=Z*this._addIndex;if(this.cumulativeWeightAdditive===0)this._setIdentity();this._mixBufferRegionAdditive($,Q,0,J,Z),this.cumulativeWeightAdditive+=J}apply(J){let $=this.valueSize,Z=this.buffer,Q=J*$+$,W=this.cumulativeWeight,X=this.cumulativeWeightAdditive,Y=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,W<1){let K=$*this._origIndex;this._mixBufferRegion(Z,Q,K,1-W,$)}if(X>0)this._mixBufferRegionAdditive(Z,Q,this._addIndex*$,1,$);for(let K=$,H=$+$;K!==H;++K)if(Z[K]!==Z[K+$]){Y.setValue(Z,Q);break}}saveOriginalState(){let J=this.binding,$=this.buffer,Z=this.valueSize,Q=Z*this._origIndex;J.getValue($,Q);for(let W=Z,X=Q;W!==X;++W)$[W]=$[Q+W%Z];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){let J=this.valueSize*3;this.binding.setValue(this.buffer,J)}_setAdditiveIdentityNumeric(){let J=this._addIndex*this.valueSize,$=J+this.valueSize;for(let Z=J;Z<$;Z++)this.buffer[Z]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){let J=this._origIndex*this.valueSize,$=this._addIndex*this.valueSize;for(let Z=0;Z<this.valueSize;Z++)this.buffer[$+Z]=this.buffer[J+Z]}_select(J,$,Z,Q,W){if(Q>=0.5)for(let X=0;X!==W;++X)J[$+X]=J[Z+X]}_slerp(J,$,Z,Q){B$.slerpFlat(J,$,J,$,J,Z,Q)}_slerpAdditive(J,$,Z,Q,W){let X=this._workIndex*W;B$.multiplyQuaternionsFlat(J,X,J,$,J,Z),B$.slerpFlat(J,$,J,$,J,X,Q)}_lerp(J,$,Z,Q,W){let X=1-Q;for(let Y=0;Y!==W;++Y){let K=$+Y;J[K]=J[K]*X+J[Z+Y]*Q}}_lerpAdditive(J,$,Z,Q,W){for(let X=0;X!==W;++X){let Y=$+X;J[Y]=J[Y]+J[Z+X]*Q}}}var GZ="\\[\\]\\.:\\/",GF=new RegExp("["+GZ+"]","g"),qZ="[^"+GZ+"]",qF="[^"+GZ.replace("\\.","")+"]",UF=/((?:WC+[\/:])*)/.source.replace("WC",qZ),VF=/(WCOD+)?/.source.replace("WCOD",qF),FF=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",qZ),NF=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",qZ),EF=new RegExp("^"+UF+VF+FF+NF+"$"),_F=["material","materials","bones","map"];class tW{constructor(J,$,Z){let Q=Z||aJ.parseTrackName($);this._targetGroup=J,this._bindings=J.subscribe_($,Q)}getValue(J,$){this.bind();let Z=this._targetGroup.nCachedObjects_,Q=this._bindings[Z];if(Q!==void 0)Q.getValue(J,$)}setValue(J,$){let Z=this._bindings;for(let Q=this._targetGroup.nCachedObjects_,W=Z.length;Q!==W;++Q)Z[Q].setValue(J,$)}bind(){let J=this._bindings;for(let $=this._targetGroup.nCachedObjects_,Z=J.length;$!==Z;++$)J[$].bind()}unbind(){let J=this._bindings;for(let $=this._targetGroup.nCachedObjects_,Z=J.length;$!==Z;++$)J[$].unbind()}}class aJ{constructor(J,$,Z){this.path=$,this.parsedPath=Z||aJ.parseTrackName($),this.node=aJ.findNode(J,this.parsedPath.nodeName),this.rootNode=J,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(J,$,Z){if(!(J&&J.isAnimationObjectGroup))return new aJ(J,$,Z);else return new aJ.Composite(J,$,Z)}static sanitizeNodeName(J){return J.replace(/\s/g,"_").replace(GF,"")}static parseTrackName(J){let $=EF.exec(J);if($===null)throw Error("PropertyBinding: Cannot parse trackName: "+J);let Z={nodeName:$[2],objectName:$[3],objectIndex:$[4],propertyName:$[5],propertyIndex:$[6]},Q=Z.nodeName&&Z.nodeName.lastIndexOf(".");if(Q!==void 0&&Q!==-1){let W=Z.nodeName.substring(Q+1);if(_F.indexOf(W)!==-1)Z.nodeName=Z.nodeName.substring(0,Q),Z.objectName=W}if(Z.propertyName===null||Z.propertyName.length===0)throw Error("PropertyBinding: can not parse propertyName from trackName: "+J);return Z}static findNode(J,$){if($===void 0||$===""||$==="."||$===-1||$===J.name||$===J.uuid)return J;if(J.skeleton){let Z=J.skeleton.getBoneByName($);if(Z!==void 0)return Z}if(J.children){let Z=function(W){for(let X=0;X<W.length;X++){let Y=W[X];if(Y.name===$||Y.uuid===$)return Y;let K=Z(Y.children);if(K)return K}return null},Q=Z(J.children);if(Q)return Q}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(J,$){J[$]=this.targetObject[this.propertyName]}_getValue_array(J,$){let Z=this.resolvedProperty;for(let Q=0,W=Z.length;Q!==W;++Q)J[$++]=Z[Q]}_getValue_arrayElement(J,$){J[$]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(J,$){this.resolvedProperty.toArray(J,$)}_setValue_direct(J,$){this.targetObject[this.propertyName]=J[$]}_setValue_direct_setNeedsUpdate(J,$){this.targetObject[this.propertyName]=J[$],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(J,$){this.targetObject[this.propertyName]=J[$],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(J,$){let Z=this.resolvedProperty;for(let Q=0,W=Z.length;Q!==W;++Q)Z[Q]=J[$++]}_setValue_array_setNeedsUpdate(J,$){let Z=this.resolvedProperty;for(let Q=0,W=Z.length;Q!==W;++Q)Z[Q]=J[$++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(J,$){let Z=this.resolvedProperty;for(let Q=0,W=Z.length;Q!==W;++Q)Z[Q]=J[$++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(J,$){this.resolvedProperty[this.propertyIndex]=J[$]}_setValue_arrayElement_setNeedsUpdate(J,$){this.resolvedProperty[this.propertyIndex]=J[$],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(J,$){this.resolvedProperty[this.propertyIndex]=J[$],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(J,$){this.resolvedProperty.fromArray(J,$)}_setValue_fromArray_setNeedsUpdate(J,$){this.resolvedProperty.fromArray(J,$),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(J,$){this.resolvedProperty.fromArray(J,$),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(J,$){this.bind(),this.getValue(J,$)}_setValue_unbound(J,$){this.bind(),this.setValue(J,$)}bind(){let J=this.node,$=this.parsedPath,Z=$.objectName,Q=$.propertyName,W=$.propertyIndex;if(!J)J=aJ.findNode(this.rootNode,$.nodeName),this.node=J;if(this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!J){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(Z){let H=$.objectIndex;switch(Z){case"materials":if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}J=J.material.materials;break;case"bones":if(!J.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}J=J.skeleton.bones;for(let G=0;G<J.length;G++)if(J[G].name===H){H=G;break}break;case"map":if("map"in J){J=J.map;break}if(!J.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!J.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}J=J.material.map;break;default:if(J[Z]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}J=J[Z]}if(H!==void 0){if(J[H]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,J);return}J=J[H]}}let X=J[Q];if(X===void 0){let H=$.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+H+"."+Q+" but it wasn't found.",J);return}let Y=this.Versioning.None;if(this.targetObject=J,J.needsUpdate!==void 0)Y=this.Versioning.NeedsUpdate;else if(J.matrixWorldNeedsUpdate!==void 0)Y=this.Versioning.MatrixWorldNeedsUpdate;let K=this.BindingType.Direct;if(W!==void 0){if(Q==="morphTargetInfluences"){if(!J.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!J.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}if(J.morphTargetDictionary[W]!==void 0)W=J.morphTargetDictionary[W]}K=this.BindingType.ArrayElement,this.resolvedProperty=X,this.propertyIndex=W}else if(X.fromArray!==void 0&&X.toArray!==void 0)K=this.BindingType.HasFromToArray,this.resolvedProperty=X;else if(Array.isArray(X))K=this.BindingType.EntireArray,this.resolvedProperty=X;else this.propertyName=Q;this.getValue=this.GetterByBindingType[K],this.setValue=this.SetterByBindingTypeAndVersioning[K][Y]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}aJ.Composite=tW;aJ.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};aJ.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};aJ.prototype.GetterByBindingType=[aJ.prototype._getValue_direct,aJ.prototype._getValue_array,aJ.prototype._getValue_arrayElement,aJ.prototype._getValue_toArray];aJ.prototype.SetterByBindingTypeAndVersioning=[[aJ.prototype._setValue_direct,aJ.prototype._setValue_direct_setNeedsUpdate,aJ.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[aJ.prototype._setValue_array,aJ.prototype._setValue_array_setNeedsUpdate,aJ.prototype._setValue_array_setMatrixWorldNeedsUpdate],[aJ.prototype._setValue_arrayElement,aJ.prototype._setValue_arrayElement_setNeedsUpdate,aJ.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[aJ.prototype._setValue_fromArray,aJ.prototype._setValue_fromArray_setNeedsUpdate,aJ.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class eW{constructor(){this.isAnimationObjectGroup=!0,this.uuid=u$(),this._objects=Array.prototype.slice.call(arguments),this.nCachedObjects_=0;let J={};this._indicesByUUID=J;for(let Z=0,Q=arguments.length;Z!==Q;++Z)J[arguments[Z].uuid]=Z;this._paths=[],this._parsedPaths=[],this._bindings=[],this._bindingsIndicesByPath={};let $=this;this.stats={objects:{get total(){return $._objects.length},get inUse(){return this.total-$.nCachedObjects_}},get bindingsPerObject(){return $._bindings.length}}}add(){let J=this._objects,$=this._indicesByUUID,Z=this._paths,Q=this._parsedPaths,W=this._bindings,X=W.length,Y=void 0,K=J.length,H=this.nCachedObjects_;for(let G=0,q=arguments.length;G!==q;++G){let U=arguments[G],V=U.uuid,F=$[V];if(F===void 0){F=K++,$[V]=F,J.push(U);for(let _=0,D=X;_!==D;++_)W[_].push(new aJ(U,Z[_],Q[_]))}else if(F<H){Y=J[F];let _=--H,D=J[_];$[D.uuid]=F,J[F]=D,$[V]=_,J[_]=U;for(let E=0,N=X;E!==N;++E){let R=W[E],O=R[_],I=R[F];if(R[F]=O,I===void 0)I=new aJ(U,Z[E],Q[E]);R[_]=I}}else if(J[F]!==Y)console.error("THREE.AnimationObjectGroup: Different objects with the same UUID detected. Clean the caches or recreate your infrastructure when reloading scenes.")}this.nCachedObjects_=H}remove(){let J=this._objects,$=this._indicesByUUID,Z=this._bindings,Q=Z.length,W=this.nCachedObjects_;for(let X=0,Y=arguments.length;X!==Y;++X){let K=arguments[X],H=K.uuid,G=$[H];if(G!==void 0&&G>=W){let q=W++,U=J[q];$[U.uuid]=G,J[G]=U,$[H]=q,J[q]=K;for(let V=0,F=Q;V!==F;++V){let _=Z[V],D=_[q],E=_[G];_[G]=D,_[q]=E}}}this.nCachedObjects_=W}uncache(){let J=this._objects,$=this._indicesByUUID,Z=this._bindings,Q=Z.length,W=this.nCachedObjects_,X=J.length;for(let Y=0,K=arguments.length;Y!==K;++Y){let H=arguments[Y],G=H.uuid,q=$[G];if(q!==void 0)if(delete $[G],q<W){let U=--W,V=J[U],F=--X,_=J[F];$[V.uuid]=q,J[q]=V,$[_.uuid]=U,J[U]=_,J.pop();for(let D=0,E=Q;D!==E;++D){let N=Z[D],R=N[U],O=N[F];N[q]=R,N[U]=O,N.pop()}}else{let U=--X,V=J[U];if(U>0)$[V.uuid]=q;J[q]=V,J.pop();for(let F=0,_=Q;F!==_;++F){let D=Z[F];D[q]=D[U],D.pop()}}}this.nCachedObjects_=W}subscribe_(J,$){let Z=this._bindingsIndicesByPath,Q=Z[J],W=this._bindings;if(Q!==void 0)return W[Q];let X=this._paths,Y=this._parsedPaths,K=this._objects,H=K.length,G=this.nCachedObjects_,q=Array(H);Q=W.length,Z[J]=Q,X.push(J),Y.push($),W.push(q);for(let U=G,V=K.length;U!==V;++U){let F=K[U];q[U]=new aJ(F,J,$)}return q}unsubscribe_(J){let $=this._bindingsIndicesByPath,Z=$[J];if(Z!==void 0){let Q=this._paths,W=this._parsedPaths,X=this._bindings,Y=X.length-1,K=X[Y],H=J[Y];$[H]=Z,X[Z]=K,X.pop(),W[Z]=W[Y],W.pop(),Q[Z]=Q[Y],Q.pop()}}}class UZ{constructor(J,$,Z=null,Q=$.blendMode){this._mixer=J,this._clip=$,this._localRoot=Z,this.blendMode=Q;let W=$.tracks,X=W.length,Y=Array(X),K={endingStart:2400,endingEnd:2400};for(let H=0;H!==X;++H){let G=W[H].createInterpolant(null);Y[H]=G,G.settings=K}this._interpolantSettings=K,this._interpolants=Y,this._propertyBindings=Array(X),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=2201,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(J){return this._startTime=J,this}setLoop(J,$){return this.loop=J,this.repetitions=$,this}setEffectiveWeight(J){return this.weight=J,this._effectiveWeight=this.enabled?J:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(J){return this._scheduleFading(J,0,1)}fadeOut(J){return this._scheduleFading(J,1,0)}crossFadeFrom(J,$,Z){if(J.fadeOut($),this.fadeIn($),Z){let Q=this._clip.duration,W=J._clip.duration,X=W/Q,Y=Q/W;J.warp(1,X,$),this.warp(Y,1,$)}return this}crossFadeTo(J,$,Z){return J.crossFadeFrom(this,$,Z)}stopFading(){let J=this._weightInterpolant;if(J!==null)this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(J);return this}setEffectiveTimeScale(J){return this.timeScale=J,this._effectiveTimeScale=this.paused?0:J,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(J){return this.timeScale=this._clip.duration/J,this.stopWarping()}syncWith(J){return this.time=J.time,this.timeScale=J.timeScale,this.stopWarping()}halt(J){return this.warp(this._effectiveTimeScale,0,J)}warp(J,$,Z){let Q=this._mixer,W=Q.time,X=this.timeScale,Y=this._timeScaleInterpolant;if(Y===null)Y=Q._lendControlInterpolant(),this._timeScaleInterpolant=Y;let{parameterPositions:K,sampleValues:H}=Y;return K[0]=W,K[1]=W+Z,H[0]=J/X,H[1]=$/X,this}stopWarping(){let J=this._timeScaleInterpolant;if(J!==null)this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(J);return this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(J,$,Z,Q){if(!this.enabled){this._updateWeight(J);return}let W=this._startTime;if(W!==null){let K=(J-W)*Z;if(K<0||Z===0)$=0;else this._startTime=null,$=Z*K}$*=this._updateTimeScale(J);let X=this._updateTime($),Y=this._updateWeight(J);if(Y>0){let K=this._interpolants,H=this._propertyBindings;switch(this.blendMode){case 2501:for(let G=0,q=K.length;G!==q;++G)K[G].evaluate(X),H[G].accumulateAdditive(Y);break;case 2500:default:for(let G=0,q=K.length;G!==q;++G)K[G].evaluate(X),H[G].accumulate(Q,Y)}}}_updateWeight(J){let $=0;if(this.enabled){$=this.weight;let Z=this._weightInterpolant;if(Z!==null){let Q=Z.evaluate(J)[0];if($*=Q,J>Z.parameterPositions[1]){if(this.stopFading(),Q===0)this.enabled=!1}}}return this._effectiveWeight=$,$}_updateTimeScale(J){let $=0;if(!this.paused){$=this.timeScale;let Z=this._timeScaleInterpolant;if(Z!==null){let Q=Z.evaluate(J)[0];if($*=Q,J>Z.parameterPositions[1])if(this.stopWarping(),$===0)this.paused=!0;else this.timeScale=$}}return this._effectiveTimeScale=$,$}_updateTime(J){let $=this._clip.duration,Z=this.loop,Q=this.time+J,W=this._loopCount,X=Z===2202;if(J===0){if(W===-1)return Q;return X&&(W&1)===1?$-Q:Q}if(Z===2200){if(W===-1)this._loopCount=0,this._setEndings(!0,!0,!1);J:{if(Q>=$)Q=$;else if(Q<0)Q=0;else{this.time=Q;break J}if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;this.time=Q,this._mixer.dispatchEvent({type:"finished",action:this,direction:J<0?-1:1})}}else{if(W===-1)if(J>=0)W=0,this._setEndings(!0,this.repetitions===0,X);else this._setEndings(this.repetitions===0,!0,X);if(Q>=$||Q<0){let Y=Math.floor(Q/$);Q-=$*Y,W+=Math.abs(Y);let K=this.repetitions-W;if(K<=0){if(this.clampWhenFinished)this.paused=!0;else this.enabled=!1;Q=J>0?$:0,this.time=Q,this._mixer.dispatchEvent({type:"finished",action:this,direction:J>0?1:-1})}else{if(K===1){let H=J<0;this._setEndings(H,!H,X)}else this._setEndings(!1,!1,X);this._loopCount=W,this.time=Q,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:Y})}}else this.time=Q;if(X&&(W&1)===1)return $-Q}return Q}_setEndings(J,$,Z){let Q=this._interpolantSettings;if(Z)Q.endingStart=2401,Q.endingEnd=2401;else{if(J)Q.endingStart=this.zeroSlopeAtStart?2401:2400;else Q.endingStart=2402;if($)Q.endingEnd=this.zeroSlopeAtEnd?2401:2400;else Q.endingEnd=2402}}_scheduleFading(J,$,Z){let Q=this._mixer,W=Q.time,X=this._weightInterpolant;if(X===null)X=Q._lendControlInterpolant(),this._weightInterpolant=X;let{parameterPositions:Y,sampleValues:K}=X;return Y[0]=W,K[0]=$,Y[1]=W+J,K[1]=Z,this}}var DF=new Float32Array(1);class JX extends c${constructor(J){super();this._root=J,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(J,$){let Z=J._localRoot||this._root,Q=J._clip.tracks,W=Q.length,X=J._propertyBindings,Y=J._interpolants,K=Z.uuid,H=this._bindingsByRootAndName,G=H[K];if(G===void 0)G={},H[K]=G;for(let q=0;q!==W;++q){let U=Q[q],V=U.name,F=G[V];if(F!==void 0)++F.referenceCount,X[q]=F;else{if(F=X[q],F!==void 0){if(F._cacheIndex===null)++F.referenceCount,this._addInactiveBinding(F,K,V);continue}let _=$&&$._propertyBindings[q].binding.parsedPath;F=new HZ(aJ.create(Z,V,_),U.ValueTypeName,U.getValueSize()),++F.referenceCount,this._addInactiveBinding(F,K,V),X[q]=F}Y[q].resultBuffer=F.buffer}}_activateAction(J){if(!this._isActiveAction(J)){if(J._cacheIndex===null){let Z=(J._localRoot||this._root).uuid,Q=J._clip.uuid,W=this._actionsByClip[Q];this._bindAction(J,W&&W.knownActions[0]),this._addInactiveAction(J,Q,Z)}let $=J._propertyBindings;for(let Z=0,Q=$.length;Z!==Q;++Z){let W=$[Z];if(W.useCount++===0)this._lendBinding(W),W.saveOriginalState()}this._lendAction(J)}}_deactivateAction(J){if(this._isActiveAction(J)){let $=J._propertyBindings;for(let Z=0,Q=$.length;Z!==Q;++Z){let W=$[Z];if(--W.useCount===0)W.restoreOriginalState(),this._takeBackBinding(W)}this._takeBackAction(J)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;let J=this;this.stats={actions:{get total(){return J._actions.length},get inUse(){return J._nActiveActions}},bindings:{get total(){return J._bindings.length},get inUse(){return J._nActiveBindings}},controlInterpolants:{get total(){return J._controlInterpolants.length},get inUse(){return J._nActiveControlInterpolants}}}}_isActiveAction(J){let $=J._cacheIndex;return $!==null&&$<this._nActiveActions}_addInactiveAction(J,$,Z){let Q=this._actions,W=this._actionsByClip,X=W[$];if(X===void 0)X={knownActions:[J],actionByRoot:{}},J._byClipCacheIndex=0,W[$]=X;else{let Y=X.knownActions;J._byClipCacheIndex=Y.length,Y.push(J)}J._cacheIndex=Q.length,Q.push(J),X.actionByRoot[Z]=J}_removeInactiveAction(J){let $=this._actions,Z=$[$.length-1],Q=J._cacheIndex;Z._cacheIndex=Q,$[Q]=Z,$.pop(),J._cacheIndex=null;let W=J._clip.uuid,X=this._actionsByClip,Y=X[W],K=Y.knownActions,H=K[K.length-1],G=J._byClipCacheIndex;H._byClipCacheIndex=G,K[G]=H,K.pop(),J._byClipCacheIndex=null;let q=Y.actionByRoot,U=(J._localRoot||this._root).uuid;if(delete q[U],K.length===0)delete X[W];this._removeInactiveBindingsForAction(J)}_removeInactiveBindingsForAction(J){let $=J._propertyBindings;for(let Z=0,Q=$.length;Z!==Q;++Z){let W=$[Z];if(--W.referenceCount===0)this._removeInactiveBinding(W)}}_lendAction(J){let $=this._actions,Z=J._cacheIndex,Q=this._nActiveActions++,W=$[Q];J._cacheIndex=Q,$[Q]=J,W._cacheIndex=Z,$[Z]=W}_takeBackAction(J){let $=this._actions,Z=J._cacheIndex,Q=--this._nActiveActions,W=$[Q];J._cacheIndex=Q,$[Q]=J,W._cacheIndex=Z,$[Z]=W}_addInactiveBinding(J,$,Z){let Q=this._bindingsByRootAndName,W=this._bindings,X=Q[$];if(X===void 0)X={},Q[$]=X;X[Z]=J,J._cacheIndex=W.length,W.push(J)}_removeInactiveBinding(J){let $=this._bindings,Z=J.binding,Q=Z.rootNode.uuid,W=Z.path,X=this._bindingsByRootAndName,Y=X[Q],K=$[$.length-1],H=J._cacheIndex;if(K._cacheIndex=H,$[H]=K,$.pop(),delete Y[W],Object.keys(Y).length===0)delete X[Q]}_lendBinding(J){let $=this._bindings,Z=J._cacheIndex,Q=this._nActiveBindings++,W=$[Q];J._cacheIndex=Q,$[Q]=J,W._cacheIndex=Z,$[Z]=W}_takeBackBinding(J){let $=this._bindings,Z=J._cacheIndex,Q=--this._nActiveBindings,W=$[Q];J._cacheIndex=Q,$[Q]=J,W._cacheIndex=Z,$[Z]=W}_lendControlInterpolant(){let J=this._controlInterpolants,$=this._nActiveControlInterpolants++,Z=J[$];if(Z===void 0)Z=new W6(new Float32Array(2),new Float32Array(2),1,DF),Z.__cacheIndex=$,J[$]=Z;return Z}_takeBackControlInterpolant(J){let $=this._controlInterpolants,Z=J.__cacheIndex,Q=--this._nActiveControlInterpolants,W=$[Q];J.__cacheIndex=Q,$[Q]=J,W.__cacheIndex=Z,$[Z]=W}clipAction(J,$,Z){let Q=$||this._root,W=Q.uuid,X=typeof J==="string"?x0.findByName(Q,J):J,Y=X!==null?X.uuid:J,K=this._actionsByClip[Y],H=null;if(Z===void 0)if(X!==null)Z=X.blendMode;else Z=2500;if(K!==void 0){let q=K.actionByRoot[W];if(q!==void 0&&q.blendMode===Z)return q;if(H=K.knownActions[0],X===null)X=H._clip}if(X===null)return null;let G=new UZ(this,X,$,Z);return this._bindAction(G,H),this._addInactiveAction(G,Y,W),G}existingAction(J,$){let Z=$||this._root,Q=Z.uuid,W=typeof J==="string"?x0.findByName(Z,J):J,X=W?W.uuid:J,Y=this._actionsByClip[X];if(Y!==void 0)return Y.actionByRoot[Q]||null;return null}stopAllAction(){let J=this._actions,$=this._nActiveActions;for(let Z=$-1;Z>=0;--Z)J[Z].stop();return this}update(J){J*=this.timeScale;let $=this._actions,Z=this._nActiveActions,Q=this.time+=J,W=Math.sign(J),X=this._accuIndex^=1;for(let H=0;H!==Z;++H)$[H]._update(Q,J,W,X);let Y=this._bindings,K=this._nActiveBindings;for(let H=0;H!==K;++H)Y[H].apply(X);return this}setTime(J){this.time=0;for(let $=0;$<this._actions.length;$++)this._actions[$].time=0;return this.update(J)}getRoot(){return this._root}uncacheClip(J){let $=this._actions,Z=J.uuid,Q=this._actionsByClip,W=Q[Z];if(W!==void 0){let X=W.knownActions;for(let Y=0,K=X.length;Y!==K;++Y){let H=X[Y];this._deactivateAction(H);let G=H._cacheIndex,q=$[$.length-1];H._cacheIndex=null,H._byClipCacheIndex=null,q._cacheIndex=G,$[G]=q,$.pop(),this._removeInactiveBindingsForAction(H)}delete Q[Z]}}uncacheRoot(J){let $=J.uuid,Z=this._actionsByClip;for(let X in Z){let Y=Z[X].actionByRoot,K=Y[$];if(K!==void 0)this._deactivateAction(K),this._removeInactiveAction(K)}let Q=this._bindingsByRootAndName,W=Q[$];if(W!==void 0)for(let X in W){let Y=W[X];Y.restoreOriginalState(),this._removeInactiveBinding(Y)}}uncacheAction(J,$){let Z=this.existingAction(J,$);if(Z!==null)this._deactivateAction(Z),this._removeInactiveAction(Z)}}class VZ{constructor(J){this.value=J}clone(){return new VZ(this.value.clone===void 0?this.value:this.value.clone())}}var RF=0;class $X extends c${constructor(){super();this.isUniformsGroup=!0,Object.defineProperty(this,"id",{value:RF++}),this.name="",this.usage=35044,this.uniforms=[]}add(J){return this.uniforms.push(J),this}remove(J){let $=this.uniforms.indexOf(J);if($!==-1)this.uniforms.splice($,1);return this}setName(J){return this.name=J,this}setUsage(J){return this.usage=J,this}dispose(){return this.dispatchEvent({type:"dispose"}),this}copy(J){this.name=J.name,this.usage=J.usage;let $=J.uniforms;this.uniforms.length=0;for(let Z=0,Q=$.length;Z<Q;Z++){let W=Array.isArray($[Z])?$[Z]:[$[Z]];for(let X=0;X<W.length;X++)this.uniforms.push(W[X].clone())}return this}clone(){return new this.constructor().copy(this)}}class ZX extends D7{constructor(J,$,Z=1){super(J,$);this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=Z}copy(J){return super.copy(J),this.meshPerAttribute=J.meshPerAttribute,this}clone(J){let $=super.clone(J);return $.meshPerAttribute=this.meshPerAttribute,$}toJSON(J){let $=super.toJSON(J);return $.isInstancedInterleavedBuffer=!0,$.meshPerAttribute=this.meshPerAttribute,$}}class QX{constructor(J,$,Z,Q,W){this.isGLBufferAttribute=!0,this.name="",this.buffer=J,this.type=$,this.itemSize=Z,this.elementSize=Q,this.count=W,this.version=0}set needsUpdate(J){if(J===!0)this.version++}setBuffer(J){return this.buffer=J,this}setType(J,$){return this.type=J,this.elementSize=$,this}setItemSize(J){return this.itemSize=J,this}setCount(J){return this.count=J,this}}class WX{constructor(J,$,Z=0,Q=1/0){this.ray=new _8(J,$),this.near=Z,this.far=Q,this.camera=null,this.layers=new N7,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(J,$){this.ray.set(J,$)}setFromCamera(J,$){if($.isPerspectiveCamera)this.ray.origin.setFromMatrixPosition($.matrixWorld),this.ray.direction.set(J.x,J.y,0.5).unproject($).sub(this.ray.origin).normalize(),this.camera=$;else if($.isOrthographicCamera)this.ray.origin.set(J.x,J.y,($.near+$.far)/($.near-$.far)).unproject($),this.ray.direction.set(0,0,-1).transformDirection($.matrixWorld),this.camera=$;else console.error("THREE.Raycaster: Unsupported camera type: "+$.type)}intersectObject(J,$=!0,Z=[]){return X5(J,this,Z,$),Z.sort(mQ),Z}intersectObjects(J,$=!0,Z=[]){for(let Q=0,W=J.length;Q<W;Q++)X5(J[Q],this,Z,$);return Z.sort(mQ),Z}}function mQ(J,$){return J.distance-$.distance}function X5(J,$,Z,Q){if(J.layers.test($.layers))J.raycast($,Z);if(Q===!0){let W=J.children;for(let X=0,Y=W.length;X<Y;X++)X5(W[X],$,Z,!0)}}class k7{constructor(J=1,$=0,Z=0){return this.radius=J,this.phi=$,this.theta=Z,this}set(J,$,Z){return this.radius=J,this.phi=$,this.theta=Z,this}copy(J){return this.radius=J.radius,this.phi=J.phi,this.theta=J.theta,this}makeSafe(){return this.phi=Math.max(0.000001,Math.min(Math.PI-0.000001,this.phi)),this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,$,Z){if(this.radius=Math.sqrt(J*J+$*$+Z*Z),this.radius===0)this.theta=0,this.phi=0;else this.theta=Math.atan2(J,Z),this.phi=Math.acos(G$($/this.radius,-1,1));return this}clone(){return new this.constructor().copy(this)}}class XX{constructor(J=1,$=0,Z=0){return this.radius=J,this.theta=$,this.y=Z,this}set(J,$,Z){return this.radius=J,this.theta=$,this.y=Z,this}copy(J){return this.radius=J.radius,this.theta=J.theta,this.y=J.y,this}setFromVector3(J){return this.setFromCartesianCoords(J.x,J.y,J.z)}setFromCartesianCoords(J,$,Z){return this.radius=Math.sqrt(J*J+Z*Z),this.theta=Math.atan2(J,Z),this.y=$,this}clone(){return new this.constructor().copy(this)}}var uQ=new l;class YX{constructor(J=new l(1/0,1/0),$=new l(-1/0,-1/0)){this.isBox2=!0,this.min=J,this.max=$}set(J,$){return this.min.copy(J),this.max.copy($),this}setFromPoints(J){this.makeEmpty();for(let $=0,Z=J.length;$<Z;$++)this.expandByPoint(J[$]);return this}setFromCenterAndSize(J,$){let Z=uQ.copy($).multiplyScalar(0.5);return this.min.copy(J).sub(Z),this.max.copy(J).add(Z),this}clone(){return new this.constructor().copy(this)}copy(J){return this.min.copy(J.min),this.max.copy(J.max),this}makeEmpty(){return this.min.x=this.min.y=1/0,this.max.x=this.max.y=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y}getCenter(J){return this.isEmpty()?J.set(0,0):J.addVectors(this.min,this.max).multiplyScalar(0.5)}getSize(J){return this.isEmpty()?J.set(0,0):J.subVectors(this.max,this.min)}expandByPoint(J){return this.min.min(J),this.max.max(J),this}expandByVector(J){return this.min.sub(J),this.max.add(J),this}expandByScalar(J){return this.min.addScalar(-J),this.max.addScalar(J),this}containsPoint(J){return J.x<this.min.x||J.x>this.max.x||J.y<this.min.y||J.y>this.max.y?!1:!0}containsBox(J){return this.min.x<=J.min.x&&J.max.x<=this.max.x&&this.min.y<=J.min.y&&J.max.y<=this.max.y}getParameter(J,$){return $.set((J.x-this.min.x)/(this.max.x-this.min.x),(J.y-this.min.y)/(this.max.y-this.min.y))}intersectsBox(J){return J.max.x<this.min.x||J.min.x>this.max.x||J.max.y<this.min.y||J.min.y>this.max.y?!1:!0}clampPoint(J,$){return $.copy(J).clamp(this.min,this.max)}distanceToPoint(J){return this.clampPoint(J,uQ).distanceTo(J)}intersect(J){if(this.min.max(J.min),this.max.min(J.max),this.isEmpty())this.makeEmpty();return this}union(J){return this.min.min(J.min),this.max.max(J.max),this}translate(J){return this.min.add(J),this.max.add(J),this}equals(J){return J.min.equals(this.min)&&J.max.equals(this.max)}}var lQ=new k,N9=new k;class KX{constructor(J=new k,$=new k){this.start=J,this.end=$}set(J,$){return this.start.copy(J),this.end.copy($),this}copy(J){return this.start.copy(J.start),this.end.copy(J.end),this}getCenter(J){return J.addVectors(this.start,this.end).multiplyScalar(0.5)}delta(J){return J.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(J,$){return this.delta($).multiplyScalar(J).add(this.start)}closestPointToPointParameter(J,$){lQ.subVectors(J,this.start),N9.subVectors(this.end,this.start);let Z=N9.dot(N9),W=N9.dot(lQ)/Z;if($)W=G$(W,0,1);return W}closestPointToPoint(J,$,Z){let Q=this.closestPointToPointParameter(J,$);return this.delta(Z).multiplyScalar(Q).add(this.start)}applyMatrix4(J){return this.start.applyMatrix4(J),this.end.applyMatrix4(J),this}equals(J){return J.start.equals(this.start)&&J.end.equals(this.end)}clone(){return new this.constructor().copy(this)}}var dQ=new k;class HX extends tJ{constructor(J,$){super();this.light=J,this.matrix=J.matrixWorld,this.matrixAutoUpdate=!1,this.color=$,this.type="SpotLightHelper";let Z=new mJ,Q=[0,0,0,0,0,1,0,0,0,1,0,1,0,0,0,-1,0,1,0,0,0,0,1,1,0,0,0,0,-1,1];for(let X=0,Y=1,K=32;X<K;X++,Y++){let H=X/K*Math.PI*2,G=Y/K*Math.PI*2;Q.push(Math.cos(H),Math.sin(H),1,Math.cos(G),Math.sin(G),1)}Z.setAttribute("position",new wJ(Q,3));let W=new S$({fog:!1,toneMapped:!1});this.cone=new $8(Z,W),this.add(this.cone),this.update()}dispose(){this.cone.geometry.dispose(),this.cone.material.dispose()}update(){this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1);let J=this.light.distance?this.light.distance:1000,$=J*Math.tan(this.light.angle);if(this.cone.scale.set($,$,J),dQ.setFromMatrixPosition(this.light.target.matrixWorld),this.cone.lookAt(dQ),this.color!==void 0)this.cone.material.color.set(this.color);else this.cone.material.color.copy(this.light.color)}}var k8=new k,E9=new jJ,r6=new jJ;class GX extends $8{constructor(J){let $=qX(J),Z=new mJ,Q=[],W=[],X=new NJ(0,0,1),Y=new NJ(0,1,0);for(let H=0;H<$.length;H++){let G=$[H];if(G.parent&&G.parent.isBone)Q.push(0,0,0),Q.push(0,0,0),W.push(X.r,X.g,X.b),W.push(Y.r,Y.g,Y.b)}Z.setAttribute("position",new wJ(Q,3)),Z.setAttribute("color",new wJ(W,3));let K=new S$({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(Z,K);this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=J,this.bones=$,this.matrix=J.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(J){let $=this.bones,Z=this.geometry,Q=Z.getAttribute("position");r6.copy(this.root.matrixWorld).invert();for(let W=0,X=0;W<$.length;W++){let Y=$[W];if(Y.parent&&Y.parent.isBone)E9.multiplyMatrices(r6,Y.matrixWorld),k8.setFromMatrixPosition(E9),Q.setXYZ(X,k8.x,k8.y,k8.z),E9.multiplyMatrices(r6,Y.parent.matrixWorld),k8.setFromMatrixPosition(E9),Q.setXYZ(X+1,k8.x,k8.y,k8.z),X+=2}Z.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(J)}dispose(){this.geometry.dispose(),this.material.dispose()}}function qX(J){let $=[];if(J.isBone===!0)$.push(J);for(let Z=0;Z<J.children.length;Z++)$.push.apply($,qX(J.children[Z]));return $}class UX extends q${constructor(J,$,Z){let Q=new B7($,4,2),W=new J8({wireframe:!0,fog:!1,toneMapped:!1});super(Q,W);this.light=J,this.color=Z,this.type="PointLightHelper",this.matrix=this.light.matrixWorld,this.matrixAutoUpdate=!1,this.update()}dispose(){this.geometry.dispose(),this.material.dispose()}update(){if(this.light.updateWorldMatrix(!0,!1),this.color!==void 0)this.material.color.set(this.color);else this.material.color.copy(this.light.color)}}var OF=new k,cQ=new NJ,nQ=new NJ;class VX extends tJ{constructor(J,$,Z){super();this.light=J,this.matrix=J.matrixWorld,this.matrixAutoUpdate=!1,this.color=Z,this.type="HemisphereLightHelper";let Q=new z7($);if(Q.rotateY(Math.PI*0.5),this.material=new J8({wireframe:!0,fog:!1,toneMapped:!1}),this.color===void 0)this.material.vertexColors=!0;let W=Q.getAttribute("position"),X=new Float32Array(W.count*3);Q.setAttribute("color",new $$(X,3)),this.add(new q$(Q,this.material)),this.update()}dispose(){this.children[0].geometry.dispose(),this.children[0].material.dispose()}update(){let J=this.children[0];if(this.color!==void 0)this.material.color.set(this.color);else{let $=J.geometry.getAttribute("color");cQ.copy(this.light.color),nQ.copy(this.light.groundColor);for(let Z=0,Q=$.count;Z<Q;Z++){let W=Z<Q/2?cQ:nQ;$.setXYZ(Z,W.r,W.g,W.b)}$.needsUpdate=!0}this.light.updateWorldMatrix(!0,!1),J.lookAt(OF.setFromMatrixPosition(this.light.matrixWorld).negate())}}class FX extends $8{constructor(J=10,$=10,Z=4473924,Q=8947848){Z=new NJ(Z),Q=new NJ(Q);let W=$/2,X=J/$,Y=J/2,K=[],H=[];for(let U=0,V=0,F=-Y;U<=$;U++,F+=X){K.push(-Y,0,F,Y,0,F),K.push(F,0,-Y,F,0,Y);let _=U===W?Z:Q;_.toArray(H,V),V+=3,_.toArray(H,V),V+=3,_.toArray(H,V),V+=3,_.toArray(H,V),V+=3}let G=new mJ;G.setAttribute("position",new wJ(K,3)),G.setAttribute("color",new wJ(H,3));let q=new S$({vertexColors:!0,toneMapped:!1});super(G,q);this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class NX extends $8{constructor(J=10,$=16,Z=8,Q=64,W=4473924,X=8947848){W=new NJ(W),X=new NJ(X);let Y=[],K=[];if($>1)for(let q=0;q<$;q++){let U=q/$*(Math.PI*2),V=Math.sin(U)*J,F=Math.cos(U)*J;Y.push(0,0,0),Y.push(V,0,F);let _=q&1?W:X;K.push(_.r,_.g,_.b),K.push(_.r,_.g,_.b)}for(let q=0;q<Z;q++){let U=q&1?W:X,V=J-J/Z*q;for(let F=0;F<Q;F++){let _=F/Q*(Math.PI*2),D=Math.sin(_)*V,E=Math.cos(_)*V;Y.push(D,0,E),K.push(U.r,U.g,U.b),_=(F+1)/Q*(Math.PI*2),D=Math.sin(_)*V,E=Math.cos(_)*V,Y.push(D,0,E),K.push(U.r,U.g,U.b)}}let H=new mJ;H.setAttribute("position",new wJ(Y,3)),H.setAttribute("color",new wJ(K,3));let G=new S$({vertexColors:!0,toneMapped:!1});super(H,G);this.type="PolarGridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}var sQ=new k,_9=new k,iQ=new k;class EX extends tJ{constructor(J,$,Z){super();if(this.light=J,this.matrix=J.matrixWorld,this.matrixAutoUpdate=!1,this.color=Z,this.type="DirectionalLightHelper",$===void 0)$=1;let Q=new mJ;Q.setAttribute("position",new wJ([-$,$,0,$,$,0,$,-$,0,-$,-$,0,-$,$,0],3));let W=new S$({fog:!1,toneMapped:!1});this.lightPlane=new E8(Q,W),this.add(this.lightPlane),Q=new mJ,Q.setAttribute("position",new wJ([0,0,0,0,0,1],3)),this.targetLine=new E8(Q,W),this.add(this.targetLine),this.update()}dispose(){this.lightPlane.geometry.dispose(),this.lightPlane.material.dispose(),this.targetLine.geometry.dispose(),this.targetLine.material.dispose()}update(){if(this.light.updateWorldMatrix(!0,!1),this.light.target.updateWorldMatrix(!0,!1),sQ.setFromMatrixPosition(this.light.matrixWorld),_9.setFromMatrixPosition(this.light.target.matrixWorld),iQ.subVectors(_9,sQ),this.lightPlane.lookAt(_9),this.color!==void 0)this.lightPlane.material.color.set(this.color),this.targetLine.material.color.set(this.color);else this.lightPlane.material.color.copy(this.light.color),this.targetLine.material.color.copy(this.light.color);this.targetLine.lookAt(_9),this.targetLine.scale.z=iQ.length()}}var D9=new k,H$=new E7;class _X extends $8{constructor(J){let $=new mJ,Z=new S$({color:16777215,vertexColors:!0,toneMapped:!1}),Q=[],W=[],X={};Y("n1","n2"),Y("n2","n4"),Y("n4","n3"),Y("n3","n1"),Y("f1","f2"),Y("f2","f4"),Y("f4","f3"),Y("f3","f1"),Y("n1","f1"),Y("n2","f2"),Y("n3","f3"),Y("n4","f4"),Y("p","n1"),Y("p","n2"),Y("p","n3"),Y("p","n4"),Y("u1","u2"),Y("u2","u3"),Y("u3","u1"),Y("c","t"),Y("p","c"),Y("cn1","cn2"),Y("cn3","cn4"),Y("cf1","cf2"),Y("cf3","cf4");function Y(F,_){K(F),K(_)}function K(F){if(Q.push(0,0,0),W.push(0,0,0),X[F]===void 0)X[F]=[];X[F].push(Q.length/3-1)}$.setAttribute("position",new wJ(Q,3)),$.setAttribute("color",new wJ(W,3));super($,Z);if(this.type="CameraHelper",this.camera=J,this.camera.updateProjectionMatrix)this.camera.updateProjectionMatrix();this.matrix=J.matrixWorld,this.matrixAutoUpdate=!1,this.pointMap=X,this.update();let H=new NJ(16755200),G=new NJ(16711680),q=new NJ(43775),U=new NJ(16777215),V=new NJ(3355443);this.setColors(H,G,q,U,V)}setColors(J,$,Z,Q,W){let Y=this.geometry.getAttribute("color");Y.setXYZ(0,J.r,J.g,J.b),Y.setXYZ(1,J.r,J.g,J.b),Y.setXYZ(2,J.r,J.g,J.b),Y.setXYZ(3,J.r,J.g,J.b),Y.setXYZ(4,J.r,J.g,J.b),Y.setXYZ(5,J.r,J.g,J.b),Y.setXYZ(6,J.r,J.g,J.b),Y.setXYZ(7,J.r,J.g,J.b),Y.setXYZ(8,J.r,J.g,J.b),Y.setXYZ(9,J.r,J.g,J.b),Y.setXYZ(10,J.r,J.g,J.b),Y.setXYZ(11,J.r,J.g,J.b),Y.setXYZ(12,J.r,J.g,J.b),Y.setXYZ(13,J.r,J.g,J.b),Y.setXYZ(14,J.r,J.g,J.b),Y.setXYZ(15,J.r,J.g,J.b),Y.setXYZ(16,J.r,J.g,J.b),Y.setXYZ(17,J.r,J.g,J.b),Y.setXYZ(18,J.r,J.g,J.b),Y.setXYZ(19,J.r,J.g,J.b),Y.setXYZ(20,J.r,J.g,J.b),Y.setXYZ(21,J.r,J.g,J.b),Y.setXYZ(22,J.r,J.g,J.b),Y.setXYZ(23,J.r,J.g,J.b),Y.setXYZ(24,$.r,$.g,$.b),Y.setXYZ(25,$.r,$.g,$.b),Y.setXYZ(26,$.r,$.g,$.b),Y.setXYZ(27,$.r,$.g,$.b),Y.setXYZ(28,$.r,$.g,$.b),Y.setXYZ(29,$.r,$.g,$.b),Y.setXYZ(30,$.r,$.g,$.b),Y.setXYZ(31,$.r,$.g,$.b),Y.setXYZ(32,Z.r,Z.g,Z.b),Y.setXYZ(33,Z.r,Z.g,Z.b),Y.setXYZ(34,Z.r,Z.g,Z.b),Y.setXYZ(35,Z.r,Z.g,Z.b),Y.setXYZ(36,Z.r,Z.g,Z.b),Y.setXYZ(37,Z.r,Z.g,Z.b),Y.setXYZ(38,Q.r,Q.g,Q.b),Y.setXYZ(39,Q.r,Q.g,Q.b),Y.setXYZ(40,W.r,W.g,W.b),Y.setXYZ(41,W.r,W.g,W.b),Y.setXYZ(42,W.r,W.g,W.b),Y.setXYZ(43,W.r,W.g,W.b),Y.setXYZ(44,W.r,W.g,W.b),Y.setXYZ(45,W.r,W.g,W.b),Y.setXYZ(46,W.r,W.g,W.b),Y.setXYZ(47,W.r,W.g,W.b),Y.setXYZ(48,W.r,W.g,W.b),Y.setXYZ(49,W.r,W.g,W.b),Y.needsUpdate=!0}update(){let J=this.geometry,$=this.pointMap,Z=1,Q=1;H$.projectionMatrixInverse.copy(this.camera.projectionMatrixInverse),V$("c",$,J,H$,0,0,-1),V$("t",$,J,H$,0,0,1),V$("n1",$,J,H$,-1,-1,-1),V$("n2",$,J,H$,1,-1,-1),V$("n3",$,J,H$,-1,1,-1),V$("n4",$,J,H$,1,1,-1),V$("f1",$,J,H$,-1,-1,1),V$("f2",$,J,H$,1,-1,1),V$("f3",$,J,H$,-1,1,1),V$("f4",$,J,H$,1,1,1),V$("u1",$,J,H$,0.7,1.1,-1),V$("u2",$,J,H$,-0.7,1.1,-1),V$("u3",$,J,H$,0,2,-1),V$("cf1",$,J,H$,-1,0,1),V$("cf2",$,J,H$,1,0,1),V$("cf3",$,J,H$,0,-1,1),V$("cf4",$,J,H$,0,1,1),V$("cn1",$,J,H$,-1,0,-1),V$("cn2",$,J,H$,1,0,-1),V$("cn3",$,J,H$,0,-1,-1),V$("cn4",$,J,H$,0,1,-1),J.getAttribute("position").needsUpdate=!0}dispose(){this.geometry.dispose(),this.material.dispose()}}function V$(J,$,Z,Q,W,X,Y){D9.set(W,X,Y).unproject(Q);let K=$[J];if(K!==void 0){let H=Z.getAttribute("position");for(let G=0,q=K.length;G<q;G++)H.setXYZ(K[G],D9.x,D9.y,D9.z)}}var R9=new T$;class DX extends $8{constructor(J,$=16776960){let Z=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),Q=new Float32Array(24),W=new mJ;W.setIndex(new $$(Z,1)),W.setAttribute("position",new $$(Q,3));super(W,new S$({color:$,toneMapped:!1}));this.object=J,this.type="BoxHelper",this.matrixAutoUpdate=!1,this.update()}update(J){if(J!==void 0)console.warn("THREE.BoxHelper: .update() has no longer arguments.");if(this.object!==void 0)R9.setFromObject(this.object);if(R9.isEmpty())return;let{min:$,max:Z}=R9,Q=this.geometry.attributes.position,W=Q.array;W[0]=Z.x,W[1]=Z.y,W[2]=Z.z,W[3]=$.x,W[4]=Z.y,W[5]=Z.z,W[6]=$.x,W[7]=$.y,W[8]=Z.z,W[9]=Z.x,W[10]=$.y,W[11]=Z.z,W[12]=Z.x,W[13]=Z.y,W[14]=$.z,W[15]=$.x,W[16]=Z.y,W[17]=$.z,W[18]=$.x,W[19]=$.y,W[20]=$.z,W[21]=Z.x,W[22]=$.y,W[23]=$.z,Q.needsUpdate=!0,this.geometry.computeBoundingSphere()}setFromObject(J){return this.object=J,this.update(),this}copy(J,$){return super.copy(J,$),this.object=J.object,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class RX extends $8{constructor(J,$=16776960){let Z=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),Q=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],W=new mJ;W.setIndex(new $$(Z,1)),W.setAttribute("position",new wJ(Q,3));super(W,new S$({color:$,toneMapped:!1}));this.box=J,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(J){let $=this.box;if($.isEmpty())return;$.getCenter(this.position),$.getSize(this.scale),this.scale.multiplyScalar(0.5),super.updateMatrixWorld(J)}dispose(){this.geometry.dispose(),this.material.dispose()}}class OX extends E8{constructor(J,$=1,Z=16776960){let Q=Z,W=[1,-1,0,-1,1,0,-1,-1,0,1,1,0,-1,1,0,-1,-1,0,1,-1,0,1,1,0],X=new mJ;X.setAttribute("position",new wJ(W,3)),X.computeBoundingSphere();super(X,new S$({color:Q,toneMapped:!1}));this.type="PlaneHelper",this.plane=J,this.size=$;let Y=[1,1,0,-1,1,0,-1,-1,0,1,1,0,-1,-1,0,1,-1,0],K=new mJ;K.setAttribute("position",new wJ(Y,3)),K.computeBoundingSphere(),this.add(new q$(K,new J8({color:Q,opacity:0.2,transparent:!0,depthWrite:!1,toneMapped:!1})))}updateMatrixWorld(J){this.position.set(0,0,0),this.scale.set(0.5*this.size,0.5*this.size,1),this.lookAt(this.plane.normal),this.translateZ(-this.plane.constant),super.updateMatrixWorld(J)}dispose(){this.geometry.dispose(),this.material.dispose(),this.children[0].geometry.dispose(),this.children[0].material.dispose()}}var oQ=new k,O9,t6;class MX extends tJ{constructor(J=new k(0,0,1),$=new k(0,0,0),Z=1,Q=16776960,W=Z*0.2,X=W*0.2){super();if(this.type="ArrowHelper",O9===void 0)O9=new mJ,O9.setAttribute("position",new wJ([0,0,0,0,1,0],3)),t6=new m0(0,0.5,1,5,1),t6.translate(0,-0.5,0);this.position.copy($),this.line=new E8(O9,new S$({color:Q,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new q$(t6,new J8({color:Q,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(J),this.setLength(Z,W,X)}setDirection(J){if(J.y>0.99999)this.quaternion.set(0,0,0,1);else if(J.y<-0.99999)this.quaternion.set(1,0,0,0);else{oQ.set(J.z,0,-J.x).normalize();let $=Math.acos(J.y);this.quaternion.setFromAxisAngle(oQ,$)}}setLength(J,$=J*0.2,Z=$*0.2){this.line.scale.set(1,Math.max(0.0001,J-$),1),this.line.updateMatrix(),this.cone.scale.set(Z,$,Z),this.cone.position.y=J,this.cone.updateMatrix()}setColor(J){this.line.material.color.set(J),this.cone.material.color.set(J)}copy(J){return super.copy(J,!1),this.line.copy(J.line),this.cone.copy(J.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}}class zX extends $8{constructor(J=1){let $=[0,0,0,J,0,0,0,0,0,0,J,0,0,0,0,0,0,J],Z=[1,0,0,1,0.6,0,0,1,0,0.6,1,0,0,0,1,0,0.6,1],Q=new mJ;Q.setAttribute("position",new wJ($,3)),Q.setAttribute("color",new wJ(Z,3));let W=new S$({vertexColors:!0,toneMapped:!1});super(Q,W);this.type="AxesHelper"}setColors(J,$,Z){let Q=new NJ,W=this.geometry.attributes.color.array;return Q.set(J),Q.toArray(W,0),Q.toArray(W,3),Q.set($),Q.toArray(W,6),Q.toArray(W,9),Q.set(Z),Q.toArray(W,12),Q.toArray(W,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}class BX{constructor(){this.type="ShapePath",this.color=new NJ,this.subPaths=[],this.currentPath=null}moveTo(J,$){return this.currentPath=new y0,this.subPaths.push(this.currentPath),this.currentPath.moveTo(J,$),this}lineTo(J,$){return this.currentPath.lineTo(J,$),this}quadraticCurveTo(J,$,Z,Q){return this.currentPath.quadraticCurveTo(J,$,Z,Q),this}bezierCurveTo(J,$,Z,Q,W,X){return this.currentPath.bezierCurveTo(J,$,Z,Q,W,X),this}splineThru(J){return this.currentPath.splineThru(J),this}toShapes(J){function $(E){let N=[];for(let R=0,O=E.length;R<O;R++){let I=E[R],A=new A8;A.curves=I.curves,N.push(A)}return N}function Z(E,N){let R=N.length,O=!1;for(let I=R-1,A=0;A<R;I=A++){let B=N[I],P=N[A],j=P.x-B.x,z=P.y-B.y;if(Math.abs(z)>Number.EPSILON){if(z<0)B=N[A],j=-j,P=N[I],z=-z;if(E.y<B.y||E.y>P.y)continue;if(E.y===B.y){if(E.x===B.x)return!0}else{let C=z*(E.x-B.x)-j*(E.y-B.y);if(C===0)return!0;if(C<0)continue;O=!O}}else{if(E.y!==B.y)continue;if(P.x<=E.x&&E.x<=B.x||B.x<=E.x&&E.x<=P.x)return!0}}return O}let Q=W8.isClockWise,W=this.subPaths;if(W.length===0)return[];let X,Y,K,H=[];if(W.length===1)return Y=W[0],K=new A8,K.curves=Y.curves,H.push(K),H;let G=!Q(W[0].getPoints());G=J?!G:G;let q=[],U=[],V=[],F=0,_;U[F]=void 0,V[F]=[];for(let E=0,N=W.length;E<N;E++)if(Y=W[E],_=Y.getPoints(),X=Q(_),X=J?!X:X,X){if(!G&&U[F])F++;if(U[F]={s:new A8,p:_},U[F].s.curves=Y.curves,G)F++;V[F]=[]}else V[F].push({h:Y,p:_[0]});if(!U[0])return $(W);if(U.length>1){let E=!1,N=0;for(let R=0,O=U.length;R<O;R++)q[R]=[];for(let R=0,O=U.length;R<O;R++){let I=V[R];for(let A=0;A<I.length;A++){let B=I[A],P=!0;for(let j=0;j<U.length;j++)if(Z(B.p,U[j].p)){if(R!==j)N++;if(P)P=!1,q[j].push(B);else E=!0}if(P)q[R].push(B)}}if(N>0&&E===!1)V=q}let D;for(let E=0,N=U.length;E<N;E++){K=U[E].s,H.push(K),D=V[E];for(let R=0,O=D.length;R<O;R++)K.holes.push(D[R].h)}return H}}if(typeof __THREE_DEVTOOLS__<"u")__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"160"}}));if(typeof window<"u")if(window.__THREE__)console.warn("WARNING: Multiple instances of Three.js being imported.");else window.__THREE__="160";var wX={type:"change"},FZ={type:"start"},kX={type:"end"},q6=new _8,LX=new t$,MF=Math.cos(70*E5.DEG2RAD);class CX extends c${constructor(J,$){super();this.object=J,this.domElement=$,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new k,this.cursor=new k,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=0.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:P8.ROTATE,MIDDLE:P8.DOLLY,RIGHT:P8.PAN},this.touches={ONE:T8.ROTATE,TWO:T8.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return Y.phi},this.getAzimuthalAngle=function(){return Y.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(S){S.addEventListener("keydown",s),this._domElementKeyEvents=S},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",s),this._domElementKeyEvents=null},this.saveState=function(){Z.target0.copy(Z.target),Z.position0.copy(Z.object.position),Z.zoom0=Z.object.zoom},this.reset=function(){Z.target.copy(Z.target0),Z.object.position.copy(Z.position0),Z.object.zoom=Z.zoom0,Z.object.updateProjectionMatrix(),Z.dispatchEvent(wX),Z.update(),W=Q.NONE},this.update=function(){let S=new k,WJ=new B$().setFromUnitVectors(J.up,new k(0,1,0)),OJ=WJ.clone().invert(),KJ=new k,_J=new B$,xJ=new k,cJ=2*Math.PI;return function(Z$=null){let qJ=Z.object.position;if(S.copy(qJ).sub(Z.target),S.applyQuaternion(WJ),Y.setFromVector3(S),Z.autoRotate&&W===Q.NONE)C(j(Z$));if(Z.enableDamping)Y.theta+=K.theta*Z.dampingFactor,Y.phi+=K.phi*Z.dampingFactor;else Y.theta+=K.theta,Y.phi+=K.phi;let{minAzimuthAngle:y,maxAzimuthAngle:GJ}=Z;if(isFinite(y)&&isFinite(GJ)){if(y<-Math.PI)y+=cJ;else if(y>Math.PI)y-=cJ;if(GJ<-Math.PI)GJ+=cJ;else if(GJ>Math.PI)GJ-=cJ;if(y<=GJ)Y.theta=Math.max(y,Math.min(GJ,Y.theta));else Y.theta=Y.theta>(y+GJ)/2?Math.max(y,Y.theta):Math.min(GJ,Y.theta)}if(Y.phi=Math.max(Z.minPolarAngle,Math.min(Z.maxPolarAngle,Y.phi)),Y.makeSafe(),Z.enableDamping===!0)Z.target.addScaledVector(G,Z.dampingFactor);else Z.target.add(G);if(Z.target.sub(Z.cursor),Z.target.clampLength(Z.minTargetRadius,Z.maxTargetRadius),Z.target.add(Z.cursor),Z.zoomToCursor&&A||Z.object.isOrthographicCamera)Y.radius=d(Y.radius);else Y.radius=d(Y.radius*H);if(S.setFromSpherical(Y),S.applyQuaternion(OJ),qJ.copy(Z.target).add(S),Z.object.lookAt(Z.target),Z.enableDamping===!0)K.theta*=1-Z.dampingFactor,K.phi*=1-Z.dampingFactor,G.multiplyScalar(1-Z.dampingFactor);else K.set(0,0,0),G.set(0,0,0);let FJ=!1;if(Z.zoomToCursor&&A){let fJ=null;if(Z.object.isPerspectiveCamera){let AJ=S.length();fJ=d(AJ*H);let rJ=AJ-fJ;Z.object.position.addScaledVector(O,rJ),Z.object.updateMatrixWorld()}else if(Z.object.isOrthographicCamera){let AJ=new k(I.x,I.y,0);AJ.unproject(Z.object),Z.object.zoom=Math.max(Z.minZoom,Math.min(Z.maxZoom,Z.object.zoom/H)),Z.object.updateProjectionMatrix(),FJ=!0;let rJ=new k(I.x,I.y,0);rJ.unproject(Z.object),Z.object.position.sub(rJ).add(AJ),Z.object.updateMatrixWorld(),fJ=S.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),Z.zoomToCursor=!1;if(fJ!==null)if(this.screenSpacePanning)Z.target.set(0,0,-1).transformDirection(Z.object.matrix).multiplyScalar(fJ).add(Z.object.position);else if(q6.origin.copy(Z.object.position),q6.direction.set(0,0,-1).transformDirection(Z.object.matrix),Math.abs(Z.object.up.dot(q6.direction))<MF)J.lookAt(Z.target);else LX.setFromNormalAndCoplanarPoint(Z.object.up,Z.target),q6.intersectPlane(LX,Z.target)}else if(Z.object.isOrthographicCamera)Z.object.zoom=Math.max(Z.minZoom,Math.min(Z.maxZoom,Z.object.zoom/H)),Z.object.updateProjectionMatrix(),FJ=!0;if(H=1,A=!1,FJ||KJ.distanceToSquared(Z.object.position)>X||8*(1-_J.dot(Z.object.quaternion))>X||xJ.distanceToSquared(Z.target)>0)return Z.dispatchEvent(wX),KJ.copy(Z.object.position),_J.copy(Z.object.quaternion),xJ.copy(Z.target),!0;return!1}}(),this.dispose=function(){if(Z.domElement.removeEventListener("contextmenu",VJ),Z.domElement.removeEventListener("pointerdown",MJ),Z.domElement.removeEventListener("pointercancel",L),Z.domElement.removeEventListener("wheel",ZJ),Z.domElement.removeEventListener("pointermove",BJ),Z.domElement.removeEventListener("pointerup",L),Z._domElementKeyEvents!==null)Z._domElementKeyEvents.removeEventListener("keydown",s),Z._domElementKeyEvents=null};let Z=this,Q={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},W=Q.NONE,X=0.000001,Y=new k7,K=new k7,H=1,G=new k,q=new l,U=new l,V=new l,F=new l,_=new l,D=new l,E=new l,N=new l,R=new l,O=new k,I=new l,A=!1,B=[],P={};function j(S){if(S!==null)return 2*Math.PI/60*Z.autoRotateSpeed*S;else return 2*Math.PI/60/60*Z.autoRotateSpeed}function z(S){let WJ=Math.abs(S)/(100*(window.devicePixelRatio|0));return Math.pow(0.95,Z.zoomSpeed*WJ)}function C(S){K.theta-=S}function b(S){K.phi-=S}let a=function(){let S=new k;return function(OJ,KJ){S.setFromMatrixColumn(KJ,0),S.multiplyScalar(-OJ),G.add(S)}}(),XJ=function(){let S=new k;return function(OJ,KJ){if(Z.screenSpacePanning===!0)S.setFromMatrixColumn(KJ,1);else S.setFromMatrixColumn(KJ,0),S.crossVectors(Z.object.up,S);S.multiplyScalar(OJ),G.add(S)}}(),f=function(){let S=new k;return function(OJ,KJ){let _J=Z.domElement;if(Z.object.isPerspectiveCamera){let xJ=Z.object.position;S.copy(xJ).sub(Z.target);let cJ=S.length();cJ*=Math.tan(Z.object.fov/2*Math.PI/180),a(2*OJ*cJ/_J.clientHeight,Z.object.matrix),XJ(2*KJ*cJ/_J.clientHeight,Z.object.matrix)}else if(Z.object.isOrthographicCamera)a(OJ*(Z.object.right-Z.object.left)/Z.object.zoom/_J.clientWidth,Z.object.matrix),XJ(KJ*(Z.object.top-Z.object.bottom)/Z.object.zoom/_J.clientHeight,Z.object.matrix);else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),Z.enablePan=!1}}();function g(S){if(Z.object.isPerspectiveCamera||Z.object.isOrthographicCamera)H/=S;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),Z.enableZoom=!1}function c(S){if(Z.object.isPerspectiveCamera||Z.object.isOrthographicCamera)H*=S;else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),Z.enableZoom=!1}function $J(S,WJ){if(!Z.zoomToCursor)return;A=!0;let OJ=Z.domElement.getBoundingClientRect(),KJ=S-OJ.left,_J=WJ-OJ.top,xJ=OJ.width,cJ=OJ.height;I.x=KJ/xJ*2-1,I.y=-(_J/cJ)*2+1,O.set(I.x,I.y,1).unproject(Z.object).sub(Z.object.position).normalize()}function d(S){return Math.max(Z.minDistance,Math.min(Z.maxDistance,S))}function n(S){q.set(S.clientX,S.clientY)}function e(S){$J(S.clientX,S.clientX),E.set(S.clientX,S.clientY)}function YJ(S){F.set(S.clientX,S.clientY)}function v(S){U.set(S.clientX,S.clientY),V.subVectors(U,q).multiplyScalar(Z.rotateSpeed);let WJ=Z.domElement;C(2*Math.PI*V.x/WJ.clientHeight),b(2*Math.PI*V.y/WJ.clientHeight),q.copy(U),Z.update()}function JJ(S){if(N.set(S.clientX,S.clientY),R.subVectors(N,E),R.y>0)g(z(R.y));else if(R.y<0)c(z(R.y));E.copy(N),Z.update()}function EJ(S){_.set(S.clientX,S.clientY),D.subVectors(_,F).multiplyScalar(Z.panSpeed),f(D.x,D.y),F.copy(_),Z.update()}function RJ(S){if($J(S.clientX,S.clientY),S.deltaY<0)c(z(S.deltaY));else if(S.deltaY>0)g(z(S.deltaY));Z.update()}function kJ(S){let WJ=!1;switch(S.code){case Z.keys.UP:if(S.ctrlKey||S.metaKey||S.shiftKey)b(2*Math.PI*Z.rotateSpeed/Z.domElement.clientHeight);else f(0,Z.keyPanSpeed);WJ=!0;break;case Z.keys.BOTTOM:if(S.ctrlKey||S.metaKey||S.shiftKey)b(-2*Math.PI*Z.rotateSpeed/Z.domElement.clientHeight);else f(0,-Z.keyPanSpeed);WJ=!0;break;case Z.keys.LEFT:if(S.ctrlKey||S.metaKey||S.shiftKey)C(2*Math.PI*Z.rotateSpeed/Z.domElement.clientHeight);else f(Z.keyPanSpeed,0);WJ=!0;break;case Z.keys.RIGHT:if(S.ctrlKey||S.metaKey||S.shiftKey)C(-2*Math.PI*Z.rotateSpeed/Z.domElement.clientHeight);else f(-Z.keyPanSpeed,0);WJ=!0;break}if(WJ)S.preventDefault(),Z.update()}function SJ(S){if(B.length===1)q.set(S.pageX,S.pageY);else{let WJ=o(S),OJ=0.5*(S.pageX+WJ.x),KJ=0.5*(S.pageY+WJ.y);q.set(OJ,KJ)}}function hJ(S){if(B.length===1)F.set(S.pageX,S.pageY);else{let WJ=o(S),OJ=0.5*(S.pageX+WJ.x),KJ=0.5*(S.pageY+WJ.y);F.set(OJ,KJ)}}function LJ(S){let WJ=o(S),OJ=S.pageX-WJ.x,KJ=S.pageY-WJ.y,_J=Math.sqrt(OJ*OJ+KJ*KJ);E.set(0,_J)}function gJ(S){if(Z.enableZoom)LJ(S);if(Z.enablePan)hJ(S)}function T(S){if(Z.enableZoom)LJ(S);if(Z.enableRotate)SJ(S)}function HJ(S){if(B.length==1)U.set(S.pageX,S.pageY);else{let OJ=o(S),KJ=0.5*(S.pageX+OJ.x),_J=0.5*(S.pageY+OJ.y);U.set(KJ,_J)}V.subVectors(U,q).multiplyScalar(Z.rotateSpeed);let WJ=Z.domElement;C(2*Math.PI*V.x/WJ.clientHeight),b(2*Math.PI*V.y/WJ.clientHeight),q.copy(U)}function r(S){if(B.length===1)_.set(S.pageX,S.pageY);else{let WJ=o(S),OJ=0.5*(S.pageX+WJ.x),KJ=0.5*(S.pageY+WJ.y);_.set(OJ,KJ)}D.subVectors(_,F).multiplyScalar(Z.panSpeed),f(D.x,D.y),F.copy(_)}function t(S){let WJ=o(S),OJ=S.pageX-WJ.x,KJ=S.pageY-WJ.y,_J=Math.sqrt(OJ*OJ+KJ*KJ);N.set(0,_J),R.set(0,Math.pow(N.y/E.y,Z.zoomSpeed)),g(R.y),E.copy(N);let xJ=(S.pageX+WJ.x)*0.5,cJ=(S.pageY+WJ.y)*0.5;$J(xJ,cJ)}function i(S){if(Z.enableZoom)t(S);if(Z.enablePan)r(S)}function DJ(S){if(Z.enableZoom)t(S);if(Z.enableRotate)HJ(S)}function MJ(S){if(Z.enabled===!1)return;if(B.length===0)Z.domElement.setPointerCapture(S.pointerId),Z.domElement.addEventListener("pointermove",BJ),Z.domElement.addEventListener("pointerup",L);if(IJ(S),S.pointerType==="touch")QJ(S);else M(S)}function BJ(S){if(Z.enabled===!1)return;if(S.pointerType==="touch")TJ(S);else h(S)}function L(S){if(CJ(S),B.length===0)Z.domElement.releasePointerCapture(S.pointerId),Z.domElement.removeEventListener("pointermove",BJ),Z.domElement.removeEventListener("pointerup",L);Z.dispatchEvent(kX),W=Q.NONE}function M(S){let WJ;switch(S.button){case 0:WJ=Z.mouseButtons.LEFT;break;case 1:WJ=Z.mouseButtons.MIDDLE;break;case 2:WJ=Z.mouseButtons.RIGHT;break;default:WJ=-1}switch(WJ){case P8.DOLLY:if(Z.enableZoom===!1)return;e(S),W=Q.DOLLY;break;case P8.ROTATE:if(S.ctrlKey||S.metaKey||S.shiftKey){if(Z.enablePan===!1)return;YJ(S),W=Q.PAN}else{if(Z.enableRotate===!1)return;n(S),W=Q.ROTATE}break;case P8.PAN:if(S.ctrlKey||S.metaKey||S.shiftKey){if(Z.enableRotate===!1)return;n(S),W=Q.ROTATE}else{if(Z.enablePan===!1)return;YJ(S),W=Q.PAN}break;default:W=Q.NONE}if(W!==Q.NONE)Z.dispatchEvent(FZ)}function h(S){switch(W){case Q.ROTATE:if(Z.enableRotate===!1)return;v(S);break;case Q.DOLLY:if(Z.enableZoom===!1)return;JJ(S);break;case Q.PAN:if(Z.enablePan===!1)return;EJ(S);break}}function ZJ(S){if(Z.enabled===!1||Z.enableZoom===!1||W!==Q.NONE)return;S.preventDefault(),Z.dispatchEvent(FZ),RJ(S),Z.dispatchEvent(kX)}function s(S){if(Z.enabled===!1||Z.enablePan===!1)return;kJ(S)}function QJ(S){switch(bJ(S),B.length){case 1:switch(Z.touches.ONE){case T8.ROTATE:if(Z.enableRotate===!1)return;SJ(S),W=Q.TOUCH_ROTATE;break;case T8.PAN:if(Z.enablePan===!1)return;hJ(S),W=Q.TOUCH_PAN;break;default:W=Q.NONE}break;case 2:switch(Z.touches.TWO){case T8.DOLLY_PAN:if(Z.enableZoom===!1&&Z.enablePan===!1)return;gJ(S),W=Q.TOUCH_DOLLY_PAN;break;case T8.DOLLY_ROTATE:if(Z.enableZoom===!1&&Z.enableRotate===!1)return;T(S),W=Q.TOUCH_DOLLY_ROTATE;break;default:W=Q.NONE}break;default:W=Q.NONE}if(W!==Q.NONE)Z.dispatchEvent(FZ)}function TJ(S){switch(bJ(S),W){case Q.TOUCH_ROTATE:if(Z.enableRotate===!1)return;HJ(S),Z.update();break;case Q.TOUCH_PAN:if(Z.enablePan===!1)return;r(S),Z.update();break;case Q.TOUCH_DOLLY_PAN:if(Z.enableZoom===!1&&Z.enablePan===!1)return;i(S),Z.update();break;case Q.TOUCH_DOLLY_ROTATE:if(Z.enableZoom===!1&&Z.enableRotate===!1)return;DJ(S),Z.update();break;default:W=Q.NONE}}function VJ(S){if(Z.enabled===!1)return;S.preventDefault()}function IJ(S){B.push(S.pointerId)}function CJ(S){delete P[S.pointerId];for(let WJ=0;WJ<B.length;WJ++)if(B[WJ]==S.pointerId){B.splice(WJ,1);return}}function bJ(S){let WJ=P[S.pointerId];if(WJ===void 0)WJ=new l,P[S.pointerId]=WJ;WJ.set(S.pageX,S.pageY)}function o(S){let WJ=S.pointerId===B[0]?B[1]:B[0];return P[WJ]}Z.domElement.addEventListener("contextmenu",VJ),Z.domElement.addEventListener("pointerdown",MJ),Z.domElement.addEventListener("pointercancel",L),Z.domElement.addEventListener("wheel",ZJ,{passive:!1}),this.update()}}var U6={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};class i${constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}var zF=new Z0(-1,1,1,-1,0,1);class AX extends mJ{constructor(){super();this.setAttribute("position",new wJ([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new wJ([0,2,0,0,2,0],2))}}var BF=new AX;class W0{constructor(J){this._mesh=new q$(BF,J)}dispose(){this._mesh.geometry.dispose()}render(J){J.render(this._mesh,zF)}get material(){return this._mesh.material}set material(J){this._mesh.material=J}}class NZ extends i${constructor(J,$){super();if(this.textureID=$!==void 0?$:"tDiffuse",J instanceof _$)this.uniforms=J.uniforms,this.material=J;else if(J)this.uniforms=D8.clone(J.uniforms),this.material=new _$({name:J.name!==void 0?J.name:"unspecified",defines:Object.assign({},J.defines),uniforms:this.uniforms,vertexShader:J.vertexShader,fragmentShader:J.fragmentShader});this.fsQuad=new W0(this.material)}render(J,$,Z){if(this.uniforms[this.textureID])this.uniforms[this.textureID].value=Z.texture;if(this.fsQuad.material=this.material,this.renderToScreen)J.setRenderTarget(null),this.fsQuad.render(J);else{if(J.setRenderTarget($),this.clear)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil);this.fsQuad.render(J)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}}class V6 extends i${constructor(J,$){super();this.scene=J,this.camera=$,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(J,$,Z){let Q=J.getContext(),W=J.state;W.buffers.color.setMask(!1),W.buffers.depth.setMask(!1),W.buffers.color.setLocked(!0),W.buffers.depth.setLocked(!0);let X,Y;if(this.inverse)X=0,Y=1;else X=1,Y=0;if(W.buffers.stencil.setTest(!0),W.buffers.stencil.setOp(Q.REPLACE,Q.REPLACE,Q.REPLACE),W.buffers.stencil.setFunc(Q.ALWAYS,X,4294967295),W.buffers.stencil.setClear(Y),W.buffers.stencil.setLocked(!0),J.setRenderTarget(Z),this.clear)J.clear();if(J.render(this.scene,this.camera),J.setRenderTarget($),this.clear)J.clear();J.render(this.scene,this.camera),W.buffers.color.setLocked(!1),W.buffers.depth.setLocked(!1),W.buffers.color.setMask(!0),W.buffers.depth.setMask(!0),W.buffers.stencil.setLocked(!1),W.buffers.stencil.setFunc(Q.EQUAL,1,4294967295),W.buffers.stencil.setOp(Q.KEEP,Q.KEEP,Q.KEEP),W.buffers.stencil.setLocked(!0)}}class EZ extends i${constructor(){super();this.needsSwap=!1}render(J){J.state.buffers.stencil.setLocked(!1),J.state.buffers.stencil.setTest(!1)}}class PX{constructor(J,$){if(this.renderer=J,this._pixelRatio=J.getPixelRatio(),$===void 0){let Z=J.getSize(new l);this._width=Z.width,this._height=Z.height,$=new I$(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:J0}),$.texture.name="EffectComposer.rt1"}else this._width=$.width,this._height=$.height;this.renderTarget1=$,this.renderTarget2=$.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new NZ(U6),this.copyPass.material.blending=Y5,this.clock=new w7}swapBuffers(){let J=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=J}addPass(J){this.passes.push(J),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(J,$){this.passes.splice($,0,J),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(J){let $=this.passes.indexOf(J);if($!==-1)this.passes.splice($,1)}isLastEnabledPass(J){for(let $=J+1;$<this.passes.length;$++)if(this.passes[$].enabled)return!1;return!0}render(J){if(J===void 0)J=this.clock.getDelta();let $=this.renderer.getRenderTarget(),Z=!1;for(let Q=0,W=this.passes.length;Q<W;Q++){let X=this.passes[Q];if(X.enabled===!1)continue;if(X.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(Q),X.render(this.renderer,this.writeBuffer,this.readBuffer,J,Z),X.needsSwap){if(Z){let Y=this.renderer.getContext(),K=this.renderer.state.buffers.stencil;K.setFunc(Y.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,J),K.setFunc(Y.EQUAL,1,4294967295)}this.swapBuffers()}if(V6!==void 0){if(X instanceof V6)Z=!0;else if(X instanceof EZ)Z=!1}}this.renderer.setRenderTarget($)}reset(J){if(J===void 0){let $=this.renderer.getSize(new l);this._pixelRatio=this.renderer.getPixelRatio(),this._width=$.width,this._height=$.height,J=this.renderTarget1.clone(),J.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=J,this.renderTarget2=J.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(J,$){this._width=J,this._height=$;let Z=this._width*this._pixelRatio,Q=this._height*this._pixelRatio;this.renderTarget1.setSize(Z,Q),this.renderTarget2.setSize(Z,Q);for(let W=0;W<this.passes.length;W++)this.passes[W].setSize(Z,Q)}setPixelRatio(J){this._pixelRatio=J,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}class TX extends i${constructor(J,$,Z=null,Q=null,W=null){super();this.scene=J,this.camera=$,this.overrideMaterial=Z,this.clearColor=Q,this.clearAlpha=W,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new NJ}render(J,$,Z){let Q=J.autoClear;J.autoClear=!1;let W,X;if(this.overrideMaterial!==null)X=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial;if(this.clearColor!==null)J.getClearColor(this._oldClearColor),J.setClearColor(this.clearColor);if(this.clearAlpha!==null)W=J.getClearAlpha(),J.setClearAlpha(this.clearAlpha);if(this.clearDepth==!0)J.clearDepth();if(J.setRenderTarget(this.renderToScreen?null:Z),this.clear===!0)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil);if(J.render(this.scene,this.camera),this.clearColor!==null)J.setClearColor(this._oldClearColor);if(this.clearAlpha!==null)J.setClearAlpha(W);if(this.overrideMaterial!==null)this.scene.overrideMaterial=X;J.autoClear=Q}}var SX={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new NJ(0)},defaultOpacity:{value:0}},vertexShader:`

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

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class l0 extends i${constructor(J,$,Z,Q){super();this.strength=$!==void 0?$:1,this.radius=Z,this.threshold=Q,this.resolution=J!==void 0?new l(J.x,J.y):new l(256,256),this.clearColor=new NJ(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let W=Math.round(this.resolution.x/2),X=Math.round(this.resolution.y/2);this.renderTargetBright=new I$(W,X,{type:J0}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let q=0;q<this.nMips;q++){let U=new I$(W,X,{type:J0});U.texture.name="UnrealBloomPass.h"+q,U.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(U);let V=new I$(W,X,{type:J0});V.texture.name="UnrealBloomPass.v"+q,V.texture.generateMipmaps=!1,this.renderTargetsVertical.push(V),W=Math.round(W/2),X=Math.round(X/2)}let Y=SX;this.highPassUniforms=D8.clone(Y.uniforms),this.highPassUniforms.luminosityThreshold.value=Q,this.highPassUniforms.smoothWidth.value=0.01,this.materialHighPassFilter=new _$({uniforms:this.highPassUniforms,vertexShader:Y.vertexShader,fragmentShader:Y.fragmentShader}),this.separableBlurMaterials=[];let K=[3,5,7,9,11];W=Math.round(this.resolution.x/2),X=Math.round(this.resolution.y/2);for(let q=0;q<this.nMips;q++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(K[q])),this.separableBlurMaterials[q].uniforms.invSize.value=new l(1/W,1/X),W=Math.round(W/2),X=Math.round(X/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=$,this.compositeMaterial.uniforms.bloomRadius.value=0.1;let H=[1,0.8,0.6,0.4,0.2];this.compositeMaterial.uniforms.bloomFactors.value=H,this.bloomTintColors=[new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1),new k(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let G=U6;this.copyUniforms=D8.clone(G.uniforms),this.blendMaterial=new _$({uniforms:this.copyUniforms,vertexShader:G.vertexShader,fragmentShader:G.fragmentShader,blending:K5,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new NJ,this.oldClearAlpha=1,this.basic=new J8,this.fsQuad=new W0(null)}dispose(){for(let J=0;J<this.renderTargetsHorizontal.length;J++)this.renderTargetsHorizontal[J].dispose();for(let J=0;J<this.renderTargetsVertical.length;J++)this.renderTargetsVertical[J].dispose();this.renderTargetBright.dispose();for(let J=0;J<this.separableBlurMaterials.length;J++)this.separableBlurMaterials[J].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(J,$){let Z=Math.round(J/2),Q=Math.round($/2);this.renderTargetBright.setSize(Z,Q);for(let W=0;W<this.nMips;W++)this.renderTargetsHorizontal[W].setSize(Z,Q),this.renderTargetsVertical[W].setSize(Z,Q),this.separableBlurMaterials[W].uniforms.invSize.value=new l(1/Z,1/Q),Z=Math.round(Z/2),Q=Math.round(Q/2)}render(J,$,Z,Q,W){J.getClearColor(this._oldClearColor),this.oldClearAlpha=J.getClearAlpha();let X=J.autoClear;if(J.autoClear=!1,J.setClearColor(this.clearColor,0),W)J.state.buffers.stencil.setTest(!1);if(this.renderToScreen)this.fsQuad.material=this.basic,this.basic.map=Z.texture,J.setRenderTarget(null),J.clear(),this.fsQuad.render(J);this.highPassUniforms.tDiffuse.value=Z.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,J.setRenderTarget(this.renderTargetBright),J.clear(),this.fsQuad.render(J);let Y=this.renderTargetBright;for(let K=0;K<this.nMips;K++)this.fsQuad.material=this.separableBlurMaterials[K],this.separableBlurMaterials[K].uniforms.colorTexture.value=Y.texture,this.separableBlurMaterials[K].uniforms.direction.value=l0.BlurDirectionX,J.setRenderTarget(this.renderTargetsHorizontal[K]),J.clear(),this.fsQuad.render(J),this.separableBlurMaterials[K].uniforms.colorTexture.value=this.renderTargetsHorizontal[K].texture,this.separableBlurMaterials[K].uniforms.direction.value=l0.BlurDirectionY,J.setRenderTarget(this.renderTargetsVertical[K]),J.clear(),this.fsQuad.render(J),Y=this.renderTargetsVertical[K];if(this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,J.setRenderTarget(this.renderTargetsHorizontal[0]),J.clear(),this.fsQuad.render(J),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,W)J.state.buffers.stencil.setTest(!0);if(this.renderToScreen)J.setRenderTarget(null),this.fsQuad.render(J);else J.setRenderTarget(Z),this.fsQuad.render(J);J.setClearColor(this._oldClearColor,this.oldClearAlpha),J.autoClear=X}getSeperableBlurMaterial(J){let $=[];for(let Z=0;Z<J;Z++)$.push(0.39894*Math.exp(-0.5*Z*Z/(J*J))/J);return new _$({defines:{KERNEL_RADIUS:J},uniforms:{colorTexture:{value:null},invSize:{value:new l(0.5,0.5)},direction:{value:new l(0.5,0.5)},gaussianCoefficients:{value:$}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(J){return new _$({defines:{NUM_MIPS:J},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}l0.BlurDirectionX=new l(1,0);l0.BlurDirectionY=new l(0,1);var fX={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class yX extends i${constructor(){super();let J=fX;this.uniforms=D8.clone(J.uniforms),this.material=new I7({name:J.name,uniforms:this.uniforms,vertexShader:J.vertexShader,fragmentShader:J.fragmentShader}),this.fsQuad=new W0(this.material),this._outputColorSpace=null,this._toneMapping=null}render(J,$,Z){if(this.uniforms.tDiffuse.value=Z.texture,this.uniforms.toneMappingExposure.value=J.toneMappingExposure,this._outputColorSpace!==J.outputColorSpace||this._toneMapping!==J.toneMapping){if(this._outputColorSpace=J.outputColorSpace,this._toneMapping=J.toneMapping,this.material.defines={},J$.getTransfer(this._outputColorSpace)===F5)this.material.defines.SRGB_TRANSFER="";if(this._toneMapping===H5)this.material.defines.LINEAR_TONE_MAPPING="";else if(this._toneMapping===G5)this.material.defines.REINHARD_TONE_MAPPING="";else if(this._toneMapping===q5)this.material.defines.CINEON_TONE_MAPPING="";else if(this._toneMapping===U5)this.material.defines.ACES_FILMIC_TONE_MAPPING="";else if(this._toneMapping===V5)this.material.defines.AGX_TONE_MAPPING="";this.material.needsUpdate=!0}if(this.renderToScreen===!0)J.setRenderTarget(null),this.fsQuad.render(J);else{if(J.setRenderTarget($),this.clear)J.clear(J.autoClearColor,J.autoClearDepth,J.autoClearStencil);this.fsQuad.render(J)}}dispose(){this.material.dispose(),this.fsQuad.dispose()}};return {UnrealBloomPass:l0,THREE:IX,RenderPass:TX,OutputPass:yX,OrbitControls:CX,EffectComposer:PX};})();