ObjC.import('AppKit');
function run(a){const out=a[0],W=+a[1],C=+a[2],F=a.slice(3),im=F.map(f=>$.NSImage.alloc.initWithContentsOfFile(f)),H=Math.round(W*9/16),R=Math.ceil(F.length/C);
const rep=$.NSBitmapImageRep.alloc.initWithBitmapDataPlanesPixelsWidePixelsHighBitsPerSampleSamplesPerPixelHasAlphaIsPlanarColorSpaceNameBytesPerRowBitsPerPixel(null,W*C,H*R,8,4,true,false,$.NSDeviceRGBColorSpace,0,0);
const g=$.NSGraphicsContext.graphicsContextWithBitmapImageRep(rep);$.NSGraphicsContext.setCurrentContext(g);im.forEach((m,i)=>m.drawInRectFromRectOperationFraction($.NSMakeRect((i%C)*W,(R-1-Math.floor(i/C))*H,W,H),$.NSZeroRect,2,1));g.flushGraphics;
rep.representationUsingTypeProperties(3,$({})).writeToFileAtomically(out,true);return 'ok'}
