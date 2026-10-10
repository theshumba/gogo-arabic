import Foundation
import AppKit
import CoreText
let base=URL(fileURLWithPath:FileManager.default.currentDirectoryPath).appendingPathComponent(".local/worldAccess")
let data=try Data(contentsOf:base.appendingPathComponent("typography-input.json"))
let input=try JSONSerialization.jsonObject(with:data) as! [String:Any]
let rows=input["selected"] as! [[String:Any]]
let text=rows.map{$0["text"] as! String}.joined(separator:"\n")
let url=base.appendingPathComponent("fonts/font.ttf")
var error:Unmanaged<CFError>?
guard CTFontManagerRegisterFontsForURL(url as CFURL,.process,&error) else {fatalError("Private process font registration failed")}
let descriptors=CTFontManagerCreateFontDescriptorsFromURL(url as CFURL) as! [CTFontDescriptor]
let descriptor=descriptors[0]
var receipts:[[String:Any]]=[]
for scale in [1.0,1.25,1.5] {
 let size=28.0*scale,width=336,height=Int(ceil(size*2.05*Double(rows.count)+64)),pad=16.0
 let font=CTFontCreateWithFontDescriptor(descriptor,size,nil)
 let paragraph=NSMutableParagraphStyle();paragraph.baseWritingDirection = .rightToLeft;paragraph.alignment = .right;paragraph.minimumLineHeight=size*2.05;paragraph.maximumLineHeight=size*2.05
 let attrs:[NSAttributedString.Key:Any]=[.font:font,.foregroundColor:NSColor.black,.paragraphStyle:paragraph]
 let attributed=NSAttributedString(string:text,attributes:attrs)
 let bitmap=NSBitmapImageRep(bitmapDataPlanes:nil,pixelsWide:width,pixelsHigh:height,bitsPerSample:8,samplesPerPixel:4,hasAlpha:true,isPlanar:false,colorSpaceName:.deviceRGB,bytesPerRow:0,bitsPerPixel:0)!
 let context=NSGraphicsContext(bitmapImageRep:bitmap)!.cgContext;context.setFillColor(CGColor(gray:1,alpha:1));context.fill(CGRect(x:0,y:0,width:width,height:height))
 let framesetter=CTFramesetterCreateWithAttributedString(attributed),path=CGPath(rect:CGRect(x:pad,y:pad,width:Double(width)-2*pad,height:Double(height)-2*pad),transform:nil)
 let frame=CTFramesetterCreateFrame(framesetter,CFRange(location:0,length:attributed.length),path,nil)
 guard CTFrameGetVisibleStringRange(frame).length==attributed.length else {fatalError("Text clipped")}
 let lines=CTFrameGetLines(frame) as! [CTLine];var origins=[CGPoint](repeating:.zero,count:lines.count);CTFrameGetLineOrigins(frame,CFRange(location:0,length:0),&origins)
 var ink=CGRect.null,glyphs=0,missing=0,fonts=Set<String>()
 for (i,line) in lines.enumerated(){let bounds=CTLineGetImageBounds(line,context);ink=ink.union(bounds.offsetBy(dx:origins[i].x+pad,dy:origins[i].y+pad));for run in CTLineGetGlyphRuns(line) as! [CTRun]{let n=CTRunGetGlyphCount(run);var gs=[CGGlyph](repeating:0,count:n);CTRunGetGlyphs(run,CFRange(location:0,length:0),&gs);glyphs+=n;missing+=gs.filter{$0==0}.count;let a=CTRunGetAttributes(run) as NSDictionary;let f=a[kCTFontAttributeName] as! CTFont;fonts.insert(CTFontCopyPostScriptName(f) as String)}}
 guard missing==0 && ink.minX>=0 && ink.minY>=0 && ink.maxX<=Double(width) && ink.maxY<=Double(height) else {fatalError("Glyph ink outside composition")}
 CTFrameDraw(frame,context)
 let file="typography-\(scale).png";try bitmap.representation(using:.png,properties:[:])!.write(to:base.appendingPathComponent(file))
 receipts.append(["scale":scale,"width":width,"height":height,"fontSize":size,"lineHeight":size*2.05,"glyphCount":glyphs,"missingGlyphs":missing,"lineCount":lines.count,"fonts":Array(fonts).sorted(),"ink":[ink.minX,ink.minY,ink.maxX,ink.maxY],"file":file,"text":text,"browserAcceptance":false,"humanAcceptance":false])
}
try JSONSerialization.data(withJSONObject:["renderer":"Apple CoreText, process-only local licensed font","fixturesOnly":true,"compositions":receipts],options:[.prettyPrinted,.sortedKeys]).write(to:base.appendingPathComponent("typography-result.json"))
print("Three private CoreText compositions, exact joined strings, no missing/clipped glyphs")
