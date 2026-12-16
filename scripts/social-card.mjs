import { deflateSync } from "node:zlib";

// Deterministic raster OG card. No external fonts, network or image dependencies.
// The pixel lettering deliberately reflects the site's compiler/terminal identity.
const glyphs = {
 A:["01110","10001","10001","11111","10001","10001","10001"],
 B:["11110","10001","10001","11110","10001","10001","11110"],
 C:["01111","10000","10000","10000","10000","10000","01111"],
 D:["11110","10001","10001","10001","10001","10001","11110"],
 E:["11111","10000","10000","11110","10000","10000","11111"],
 F:["11111","10000","10000","11110","10000","10000","10000"],
 G:["01111","10000","10000","10111","10001","10001","01111"],
 H:["10001","10001","10001","11111","10001","10001","10001"],
 I:["11111","00100","00100","00100","00100","00100","11111"],
 J:["00111","00010","00010","00010","00010","10010","01100"],
 K:["10001","10010","10100","11000","10100","10010","10001"],
 L:["10000","10000","10000","10000","10000","10000","11111"],
 M:["10001","11011","10101","10101","10001","10001","10001"],
 N:["10001","11001","10101","10011","10001","10001","10001"],
 O:["01110","10001","10001","10001","10001","10001","01110"],
 P:["11110","10001","10001","11110","10000","10000","10000"],
 Q:["01110","10001","10001","10001","10101","10010","01101"],
 R:["11110","10001","10001","11110","10100","10010","10001"],
 S:["01111","10000","10000","01110","00001","00001","11110"],
 T:["11111","00100","00100","00100","00100","00100","00100"],
 U:["10001","10001","10001","10001","10001","10001","01110"],
 V:["10001","10001","10001","10001","10001","01010","00100"],
 W:["10001","10001","10001","10101","10101","10101","01010"],
 X:["10001","10001","01010","00100","01010","10001","10001"],
 Y:["10001","10001","01010","00100","00100","00100","00100"],
 Z:["11111","00001","00010","00100","01000","10000","11111"],
 "-":["00000","00000","00000","11111","00000","00000","00000"],
 ".":["00000","00000","00000","00000","00000","00110","00110"],
 "/":["00001","00010","00010","00100","01000","01000","10000"],
 " ":["00000","00000","00000","00000","00000","00000","00000"]
};
const W = 1200, H = 630;
const palette = Buffer.from([25,26,35,185,255,102,255,255,255,81,83,99,209,213,219]);
function crc32(data) {
  let crc = 0xffffffff;
  for (const byte of data) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ ((crc & 1) ? 0xedb88320 : 0);
  }
  return (crc ^ 0xffffffff) >>> 0;
}
function chunk(type, data) {
  const name = Buffer.from(type, "ascii");
  const length = Buffer.alloc(4); length.writeUInt32BE(data.length);
  const checksum = Buffer.alloc(4); checksum.writeUInt32BE(crc32(Buffer.concat([name,data])));
  return Buffer.concat([length,name,data,checksum]);
}
export function generateSocialCard() {
  const pixels = Buffer.alloc(W * H, 0);
  const rect = (x,y,w,h,color) => {
    for(let row=y;row<y+h;row++) pixels.fill(color,row*W+x,row*W+x+w);
  };
  const text = (value,x,y,scale,color) => {
    for(const char of value.toUpperCase()) {
      const glyph = glyphs[char] || glyphs[" "];
      glyph.forEach((row,dy) => [...row].forEach((bit,dx) => {
        if(bit==="1") rect(x+dx*scale,y+dy*scale,scale,scale,color);
      }));
      x+=6*scale;
    }
  };
  rect(36,36,1128,2,3); rect(36,592,1128,2,3); rect(36,36,2,558,3); rect(1162,36,2,558,3);
  rect(86,84,68,68,1);
  for(let y=-25;y<=25;y++) for(let x=-25;x<=25;x++) {
    if(Math.abs(x)+Math.abs(y)<=25 && (Math.abs(x)<=5 || Math.abs(y)<=5 || Math.abs(x)+Math.abs(y)<=12)) pixels[(118+y)*W+120+x]=0;
  }
  text("ZAAKIYJS",178,96,7,2);
  text("BUILD WITH INTELLIGENCE.",86,215,7,2);
  text("RENDER WITH PRECISION.",86,311,7,1);
  text("COMPILER-FIRST TYPESCRIPT / NATIVE DOM / SIGNALS",86,465,3,4);
  text("OPEN SOURCE - MIT",86,523,3,1);
  const scanlines = Buffer.alloc((W+1)*H);
  for(let y=0;y<H;y++) pixels.copy(scanlines,y*(W+1)+1,y*W,(y+1)*W);
  const header=Buffer.alloc(13);header.writeUInt32BE(W,0);header.writeUInt32BE(H,4);header[8]=8;header[9]=3;
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk("IHDR",header),chunk("PLTE",palette),chunk("IDAT",deflateSync(scanlines,{level:9})),chunk("IEND",Buffer.alloc(0))]);
}
