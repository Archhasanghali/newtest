// Created with Motiva Layama v2.2 2201 LITE https://www.motivacg.com/layama
// Rendered with Layama for Unreal 5.3.2

function getLayamaCameras()
{
   var layamaCameras = [];
   layamaCameras.push({n: "Layama0002", a: "CameraActor", p: {x:-46.9334, y:113.99, z:-246.046}, l: {x:-46.93, y:113.99, z:-245.046},f: [1129.36,0,1,0],c: [1,1,1,1]});
   layamaCameras.push({n: "Layama0009", a: "CameraActor2", p: {x:-224.664, y:125.51, z:36.055}, l: {x:-224.664, y:125.51, z:37.055}, f: [1140.88,0,1,0], c: [1,1,1,1]});
   layamaCameras.push({n: "Layama0016", a: "CameraActor4", p: {x:72.3411, y:93.3769, z:-244.687}, l: {x:71.9027, y:93.3769, z:-243.788}, f: [1108.75,0,1,0], c: [1,1,1,1]});
   layamaCameras.push({n: "Layama0023", a: "CameraActor5", p: {x:-61.3395, y:136.327, z:431.515}, l: {x:-61.3395, y:136.327, z:430.515}, f: [1151.7,0,1,0], c: [1,1,1,1]});
   return layamaCameras;
}

function getLayamaResolutions()
{
   var layamaResolutions = [];
   layamaResolutions.push("1024");
   layamaResolutions.push("1024");
   return layamaResolutions;
}

function getLayamaControls()
{
   return {defMove: false, defRot: 1, altMove: true, altRot: 2};
}

