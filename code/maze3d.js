
  var bufferView;
  var base64ReverseLookup = new Uint8Array(123/*'z'+1*/);
  for (var i = 25; i >= 0; --i) {
    base64ReverseLookup[48+i] = 52+i; // '0-9'
    base64ReverseLookup[65+i] = i; // 'A-Z'
    base64ReverseLookup[97+i] = 26+i; // 'a-z'
  }
  base64ReverseLookup[43] = 62; // '+'
  base64ReverseLookup[47] = 63; // '/'
  /** @noinline Inlining this function would mean expanding the base64 string 4x times in the source code, which Closure seems to be happy to do. */
  function base64DecodeToExistingUint8Array(uint8Array, offset, b64) {
    var b1, b2, i = 0, j = offset, bLength = b64.length, end = offset + (bLength*3>>2) - (b64[bLength-2] == '=') - (b64[bLength-1] == '=');
    for (; i < bLength; i += 4) {
      b1 = base64ReverseLookup[b64.charCodeAt(i+1)];
      b2 = base64ReverseLookup[b64.charCodeAt(i+2)];
      uint8Array[j++] = base64ReverseLookup[b64.charCodeAt(i)] << 2 | b1 >> 4;
      if (j < end) uint8Array[j++] = b1 << 4 | b2 >> 2;
      if (j < end) uint8Array[j++] = b2 << 6 | base64ReverseLookup[b64.charCodeAt(i+3)];
    }
  }
function initActiveSegments(imports) {
  base64DecodeToExistingUint8Array(bufferView, 1048576, "AQAAAAAAAAD/////AAAAAAAAAAABAAAAAAAAAP////8=");
}
function asmFunc(imports) {
 var buffer = new ArrayBuffer(6815744);
 var HEAP8 = new Int8Array(buffer);
 var HEAP16 = new Int16Array(buffer);
 var HEAP32 = new Int32Array(buffer);
 var HEAPU8 = new Uint8Array(buffer);
 var HEAPU16 = new Uint16Array(buffer);
 var HEAPU32 = new Uint32Array(buffer);
 var HEAPF32 = new Float32Array(buffer);
 var HEAPF64 = new Float64Array(buffer);
 var Math_imul = Math.imul;
 var Math_fround = Math.fround;
 var Math_abs = Math.abs;
 var Math_clz32 = Math.clz32;
 var Math_min = Math.min;
 var Math_max = Math.max;
 var Math_floor = Math.floor;
 var Math_ceil = Math.ceil;
 var Math_trunc = Math.trunc;
 var Math_sqrt = Math.sqrt;
 var __stack_pointer = 1048576;
 function map_ptr() {
  return 1048608;
 }
 
 function dist_ptr() {
  return 1048960;
 }
 
 function path_ptr() {
  return 1049664;
 }
 
 function px_ptr() {
  return 1050368;
 }
 
 function render($0, $1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, $13, $14, $15, $16, $17, $18, $19) {
  $0 = $0 | 0;
  $1 = $1 | 0;
  $2 = Math_fround($2);
  $3 = Math_fround($3);
  $4 = Math_fround($4);
  $5 = Math_fround($5);
  $6 = Math_fround($6);
  $7 = Math_fround($7);
  $8 = Math_fround($8);
  $9 = Math_fround($9);
  $10 = Math_fround($10);
  $11 = Math_fround($11);
  $12 = Math_fround($12);
  $13 = Math_fround($13);
  $14 = Math_fround($14);
  $15 = Math_fround($15);
  $16 = Math_fround($16);
  $17 = Math_fround($17);
  $18 = Math_fround($18);
  $19 = Math_fround($19);
  var $20 = 0, $21 = Math_fround(0), $22 = Math_fround(0), $23 = Math_fround(0), $24 = Math_fround(0), $25 = Math_fround(0), $26 = 0, $27 = Math_fround(0), $28 = 0, $29 = 0, $30 = 0, $31 = 0, $32 = 0, $33 = Math_fround(0), $34 = Math_fround(0), $35 = Math_fround(0), $36 = 0, $37 = 0, $38 = Math_fround(0), $39 = 0, $40 = Math_fround(0), $41 = Math_fround(0), $42 = 0, $43 = Math_fround(0), $44 = Math_fround(0), $45 = Math_fround(0), $46 = 0, $47 = Math_fround(0), $48 = Math_fround(0), $49 = Math_fround(0);
  $20 = __stack_pointer - 128 | 0;
  __stack_pointer = $20;
  HEAPF32[$20 + 124 >> 2] = $19;
  HEAPF32[$20 + 120 >> 2] = $18;
  HEAPF32[$20 + 116 >> 2] = $17;
  HEAPF32[$20 + 112 >> 2] = $16;
  HEAPF32[$20 + 108 >> 2] = $15;
  HEAPF32[$20 + 104 >> 2] = $14;
  if (($1 | 0) > 0) {
   $33 = Math_fround($17 - $2);
   $34 = Math_fround(Math_fround(.46000000834465027) - $4);
   $35 = Math_fround($18 - $3);
   $41 = Math_fround(Math_fround(Math_fround($33 * $33) + Math_fround($34 * $34)) + Math_fround($35 * $35));
   $42 = $0 << 2;
   $43 = Math_fround(Math_fround(1.0) / Math_fround($0 | 0));
   $44 = Math_fround(Math_fround(1.0) / Math_fround($1 >>> 0));
   $45 = Math_fround(Math_fround($14 * Math_fround(-1.6666666269302368)) + Math_fround(1.0));
   $36 = 1050368;
   $46 = ($0 | 0) <= 0;
   while (1) {
    if (!$46) {
     $16 = Math_fround($37 >>> 0);
     $16 = Math_fround(Math_fround(1.0) - Math_fround(Math_fround(Math_fround($16 + $16) + Math_fround(1.0)) * $44));
     $47 = Math_fround(Math_fround($16 * $13) + $7);
     $48 = Math_fround(Math_fround($16 * $12) + $6);
     $49 = Math_fround(Math_fround($16 * $11) + $5);
     $32 = 0;
     $26 = $36;
     while (1) {
      $16 = Math_fround($32 >>> 0);
      $16 = Math_fround(Math_fround(Math_fround(Math_fround($16 + $16) + Math_fround(1.0)) * $43) + Math_fround(-1.0));
      $15 = Math_fround($49 + Math_fround($16 * $8));
      $23 = Math_fround($48 + Math_fround($16 * $9));
      $21 = Math_fround($47 + Math_fround($16 * $10));
      $22 = Math_fround(Math_fround(1.0) / Math_fround(Math_sqrt(Math_fround(Math_fround(Math_fround($15 * $15) + Math_fround($23 * $23)) + Math_fround($21 * $21)))));
      $16 = Math_fround($22 * $15);
      $15 = Math_fround($22 * $23);
      $23 = Math_fround($22 * $21);
      cast($20 - -64 | 0, $2, $3, $4, $16, $15, $23, Math_fround(60.0));
      surf($20 + 52 | 0, $20 - -64 | 0, $16, $15, $23, $20 + 104 | 0);
      $39 = HEAP32[$20 + 100 >> 2];
      block2 : {
       if (($39 | 0) != 2) {
        break block2
       }
       if ($14 >= Math_fround(.6000000238418579)) {
        break block2
       }
       $25 = HEAPF32[$20 + 72 >> 2];
       $21 = Math_fround($25 * Math_fround(23.0));
       $24 = Math_fround(Math_floor($21));
       $21 = Math_fround($21 - $24);
       $27 = Math_fround(Math_fround($21 * $21) * Math_fround(Math_fround(3.0) - Math_fround($21 + $21)));
       $22 = HEAPF32[$20 + 68 >> 2];
       $21 = Math_fround($22 * Math_fround(23.0));
       $40 = Math_fround(Math_floor($21));
       $38 = $27;
       $21 = Math_fround($21 - $40);
       $21 = Math_fround(Math_fround($21 * $21) * Math_fround(Math_fround(3.0) - Math_fround($21 + $21)));
       $27 = Math_fround(Math_fround(1.0) - $21);
       $28 = Math_imul(~~$24, 19349663);
       $30 = $28 + 19349663 | 0;
       $29 = Math_imul(~~$40, 73856093);
       $31 = $30 ^ $29;
       $24 = Math_fround($27 * Math_fround((Math_imul($31 >>> 13 ^ $31, 66166625) >>> 16 & 1023) >>> 0));
       $31 = $29 + 73856093 | 0;
       $30 = $31 ^ $30;
       $24 = Math_fround(Math_fround($24 + Math_fround($21 * Math_fround((Math_imul($30 >>> 13 ^ $30, 66166625) >>> 16 & 1023) >>> 0))) * Math_fround(9.775171056389809e-04));
       $29 = $28 ^ $29;
       $28 = $28 ^ $31;
       $21 = Math_fround(Math_fround(Math_fround($27 * Math_fround((Math_imul($29 >>> 13 ^ $29, 66166625) >>> 16 & 1023) >>> 0)) + Math_fround($21 * Math_fround((Math_imul($28 >>> 13 ^ $28, 66166625) >>> 16 & 1023) >>> 0))) * Math_fround(9.775171056389809e-04));
       $21 = Math_fround(Math_fround(Math_fround(Math_fround($38 * Math_fround($24 - $21)) + $21) * Math_fround(.009999999776482582)) + Math_fround(-.004999999888241291));
       $27 = Math_fround($21 + $16);
       $38 = Math_fround($21 + $15);
       $21 = Math_fround(-$23);
       cast($20 + 12 | 0, $22, $25, Math_fround(2.0000000949949026e-03), $27, $38, $21, Math_fround(20.0));
       surf($20, $20 + 12 | 0, $16, $15, $21, $20 + 104 | 0);
       $21 = Math_fround($23 + Math_fround(1.0));
       $21 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround($21 * $21) * Math_fround(.6200000047683716)) * $21) + Math_fround(.10000000149011612)) * $45);
       block3 : {
        if ($19 <= Math_fround(.009999999776482582)) {
         break block3
        }
        $24 = Math_fround($17 - $22);
        $25 = Math_fround($18 - $25);
        $22 = Math_fround(Math_fround(Math_fround($24 * $16) + Math_fround($23 * Math_fround(-.4580000042915344))) + Math_fround($25 * $15));
        if ($22 <= Math_fround(0.0)) {
         break block3
        }
        if (HEAP32[$20 + 48 >> 2] != 0 & Math_fround(HEAPF32[$20 + 12 >> 2] + Math_fround(.15000000596046448)) < $22) {
         break block3
        }
        $22 = Math_fround(Math_max(Math_fround(Math_fround(Math_fround(Math_fround($24 * $24) + Math_fround(.2097640037536621)) + Math_fround($25 * $25)) - Math_fround($22 * $22)), Math_fround(0.0)));
        $25 = Math_fround(Math_fround(Math_fround(Math_fround(.30000001192092896) / Math_fround(Math_fround($22 * Math_fround(70.0)) + Math_fround(1.0))) + Math_fround(Math_fround(.07999999821186066) / Math_fround(Math_fround($22 * Math_fround(6.0)) + Math_fround(1.0)))) * $19);
        $22 = Math_fround(Math_fround(Math_max(Math_fround(Math_min(Math_fround(Math_fround(Math_fround(Math_sqrt($22)) * Math_fround(-100.0)) + Math_fround(9.5)), Math_fround(1.0))), Math_fround(0.0))) * $19);
        $24 = Math_fround(Math_fround(1.0) - $22);
        HEAPF32[$20 + 8 >> 2] = Math_fround(Math_fround(HEAPF32[$20 + 8 >> 2] + Math_fround($25 * Math_fround(.09000000357627869))) * $24) + Math_fround($22 * Math_fround(1.350000023841858));
        HEAPF32[$20 + 4 >> 2] = Math_fround(Math_fround(HEAPF32[$20 + 4 >> 2] + Math_fround($25 * Math_fround(.25999999046325684))) * $24) + Math_fround($22 * Math_fround(1.899999976158142));
        HEAPF32[$20 >> 2] = Math_fround(Math_fround(HEAPF32[$20 >> 2] + $25) * $24) + Math_fround($22 * Math_fround(2.5999999046325684));
       }
       HEAPF32[$20 + 52 >> 2] = HEAPF32[$20 + 52 >> 2] + Math_fround(HEAPF32[$20 >> 2] * $21);
       HEAPF32[$20 + 56 >> 2] = HEAPF32[$20 + 56 >> 2] + Math_fround(HEAPF32[$20 + 4 >> 2] * $21);
       HEAPF32[$20 + 60 >> 2] = HEAPF32[$20 + 60 >> 2] + Math_fround(HEAPF32[$20 + 8 >> 2] * $21);
      }
      block5 : {
       if ($19 <= Math_fround(.009999999776482582)) {
        break block5
       }
       $16 = Math_fround(Math_fround(Math_fround($16 * $33) + Math_fround($23 * $34)) + Math_fround($15 * $35));
       if ($16 <= Math_fround(0.0)) {
        break block5
       }
       if (($39 | 0) != 0 & Math_fround(HEAPF32[$20 + 64 >> 2] + Math_fround(.15000000596046448)) < $16) {
        break block5
       }
       $16 = Math_fround(Math_max(Math_fround($41 - Math_fround($16 * $16)), Math_fround(0.0)));
       $15 = Math_fround(Math_fround(Math_fround(Math_fround(.30000001192092896) / Math_fround(Math_fround($16 * Math_fround(70.0)) + Math_fround(1.0))) + Math_fround(Math_fround(.07999999821186066) / Math_fround(Math_fround($16 * Math_fround(6.0)) + Math_fround(1.0)))) * $19);
       $16 = Math_fround(Math_fround(Math_max(Math_fround(Math_min(Math_fround(Math_fround(Math_fround(Math_sqrt($16)) * Math_fround(-100.0)) + Math_fround(9.5)), Math_fround(1.0))), Math_fround(0.0))) * $19);
       $23 = Math_fround(Math_fround(1.0) - $16);
       HEAPF32[$20 + 60 >> 2] = Math_fround(Math_fround(HEAPF32[$20 + 60 >> 2] + Math_fround($15 * Math_fround(.09000000357627869))) * $23) + Math_fround($16 * Math_fround(1.350000023841858));
       HEAPF32[$20 + 56 >> 2] = Math_fround(Math_fround(HEAPF32[$20 + 56 >> 2] + Math_fround($15 * Math_fround(.25999999046325684))) * $23) + Math_fround($16 * Math_fround(1.899999976158142));
       HEAPF32[$20 + 52 >> 2] = Math_fround(Math_fround(HEAPF32[$20 + 52 >> 2] + $15) * $23) + Math_fround($16 * Math_fround(2.5999999046325684));
      }
      $16 = Math_fround(1.0);
      $23 = HEAPF32[$20 + 52 >> 2];
      $21 = HEAPF32[$20 + 56 >> 2];
      $22 = HEAPF32[$20 + 60 >> 2];
      $15 = Math_fround(Math_max($23, Math_fround(Math_max($21, $22))));
      if (!($15 <= Math_fround(.699999988079071))) {
       $16 = Math_fround($15 + Math_fround(-.699999988079071));
       $16 = Math_fround(Math_fround(Math_fround($16 / Math_fround(Math_fround($16 * Math_fround(2.4000000953674316)) + Math_fround(1.0))) + Math_fround(.699999988079071)) / $15);
      }
      HEAP8[$26 + 3 | 0] = 255;
      $15 = Math_fround(Math_fround(Math_max(Math_fround($15 + Math_fround(-1.2000000476837158)), Math_fround(0.0))) * Math_fround(.10000000149011612));
      HEAP8[$26 + 2 | 0] = ~~Math_fround(Math_min(Math_fround(Math_fround(Math_fround(Math_fround($16 * $22) + $15) * Math_fround(255.0)) + Math_fround(8.0)), Math_fround(255.0))) >>> 0;
      HEAP8[$26 + 1 | 0] = ~~Math_fround(Math_min(Math_fround(Math_fround(Math_fround(Math_fround($16 * $21) + $15) * Math_fround(255.0)) + Math_fround(5.0)), Math_fround(255.0))) >>> 0;
      HEAP8[$26 | 0] = ~~Math_fround(Math_min(Math_fround(Math_fround(Math_fround(Math_fround($16 * $23) + $15) * Math_fround(255.0)) + Math_fround(4.0)), Math_fround(255.0))) >>> 0;
      $26 = $26 + 4 | 0;
      $32 = $32 + 1 | 0;
      if (($32 | 0) != ($0 | 0)) {
       continue
      }
      break;
     };
    }
    $36 = $36 + $42 | 0;
    $37 = $37 + 1 | 0;
    if (($1 | 0) != ($37 | 0)) {
     continue
    }
    break;
   };
  }
  __stack_pointer = $20 + 128 | 0;
 }
 
 function cast($0, $1, $2, $3, $4, $5, $6, $7) {
  var $8 = Math_fround(0), $9 = Math_fround(0), $10 = Math_fround(0), $11 = Math_fround(0), $12 = 0, $13 = 0, $14 = Math_fround(0), $15 = Math_fround(0), $16 = Math_fround(0), $17 = 0, $18 = 0, $19 = 0, $20 = 0, $21 = 0, $22 = Math_fround(0), $23 = 0, $24 = 0;
  block1 : {
   if (!($3 <= Math_fround(.800000011920929))) {
    if ($6 >= Math_fround(0.0)) {
     break block1
    }
    $9 = Math_fround(Math_fround(Math_fround(.800000011920929) - $3) / $6);
   }
   $8 = Math_fround($9 * $5);
   $10 = Math_fround(Math_fround($9 * $4) + $1);
   $14 = Math_fround(1.0e9);
   $15 = Math_fround(1.0e9);
   if (!(Math_fround(Math_abs($4)) < Math_fround(9.999999974752427e-07))) {
    $15 = Math_fround(Math_abs(Math_fround(Math_fround(1.0) / $4)))
   }
   $8 = Math_fround($8 + $2);
   $16 = Math_fround(Math_floor($10));
   if (!(Math_fround(Math_abs($5)) < Math_fround(9.999999974752427e-07))) {
    $14 = Math_fround(Math_abs(Math_fround(Math_fround(1.0) / $5)))
   }
   $12 = ~~$16;
   $13 = ~~Math_fround(Math_floor($8));
   $17 = $5 > Math_fround(0.0);
   $18 = $4 > Math_fround(0.0);
   if ($4 <= Math_fround(0.0)) {
    $11 = Math_fround($10 - Math_fround($12 | 0))
   } else {
    $11 = Math_fround(Math_fround($12 + 1 | 0) - $10)
   }
   $10 = Math_fround($11 * $15);
   if ($5 <= Math_fround(0.0)) {
    $11 = Math_fround($8 - Math_fround($13 | 0))
   } else {
    $11 = Math_fround(Math_fround($13 + 1 | 0) - $8)
   }
   $8 = Math_fround($11 * $14);
   $11 = Math_fround(1.0e9);
   $11 = $6 >= Math_fround(0.0) ? $11 : Math_fround(Math_fround(-$3) / $6);
   $23 = $17 ? 1 : -1;
   $24 = $18 ? 1 : -1;
   $10 = Math_fround($10 + $9);
   $8 = Math_fround($8 + $9);
   $19 = 2;
   $17 = 90;
   block13 : {
    block16 : {
     while (1) {
      block9 : {
       if ($12 + 1 >>> 0 > 28) {
        break block9
       }
       if ($13 + 1 >>> 0 > 14) {
        break block9
       }
       block10 : {
        if (($13 | 0) > 12) {
         break block10
        }
        if (($12 | 0) > 26) {
         break block10
        }
        if (($12 | $13) < 0) {
         break block10
        }
        if (!HEAPU8[($12 + Math_imul($13, 27) | 0) + 1048608 | 0]) {
         break block9
        }
       }
       $16 = Math_fround(Math_fround($9 * $6) + $3);
       if ($16 > Math_fround(.8001000285148621)) {
        break block9
       }
       $20 = ($19 | 0) == 2 ? 3 : 1;
       $14 = Math_fround(1.0);
       $10 = Math_fround(0.0);
       $8 = Math_fround(0.0);
       block14 : {
        block12 : {
         switch ($19 | 0) {
         case 0:
          $10 = $4 > Math_fround(0.0) ? Math_fround(-1.0) : Math_fround(1.0);
          $8 = Math_fround(0.0);
          break block14;
         case 1:
          break block12;
         default:
          break block13;
         };
        }
        $8 = $5 > Math_fround(0.0) ? Math_fround(-1.0) : Math_fround(1.0);
       }
       $14 = Math_fround(0.0);
       break block13;
      }
      $9 = Math_fround(Math_min($8, $10));
      if ($11 < $9) {
       $20 = 2;
       $14 = Math_fround(1.0);
       $9 = $11;
       break block16;
      }
      $16 = Math_fround(0.0);
      block21 : {
       block22 : {
        block17 : {
         if ($7 < $9) {
          break block17
         }
         block19 : {
          if (!($8 <= $10)) {
           $10 = Math_fround($10 + $15);
           $12 = $12 + $24 | 0;
           $19 = 0;
           break block19;
          }
          $8 = Math_fround($8 + $14);
          $13 = $13 + $23 | 0;
          $19 = 1;
         }
         $18 = $4 > Math_fround(0.0);
         block20 : {
          if (!($18 | ($12 | 0) > -2)) {
           break block20
          }
          $21 = $5 > Math_fround(0.0);
          if (!($21 | ($13 | 0) > -2)) {
           break block20
          }
          if ($18 & ($12 | 0) > 27) {
           break block20
          }
          if (!($21 & ($13 | 0) > 13)) {
           break block21
          }
         }
         if ($11 >= Math_fround(1.0e8)) {
          break block17
         }
         $22 = Math_fround(Math_fround($11 * $5) + $2);
         $15 = Math_fround(Math_fround($11 * $4) + $1);
         $20 = 4;
         $14 = Math_fround(1.0);
         $10 = Math_fround(0.0);
         $8 = Math_fround(0.0);
         $9 = $11;
         break block22;
        }
        $15 = Math_fround(0.0);
        $10 = Math_fround(0.0);
        $8 = Math_fround(0.0);
        $14 = Math_fround(0.0);
        $9 = Math_fround(0.0);
       }
       $12 = 0;
       $13 = 0;
       break block1;
      }
      $17 = $17 - 1 | 0;
      if ($17) {
       continue
      }
      break;
     };
     $12 = 0;
     $14 = Math_fround(0.0);
     $13 = 0;
     $9 = Math_fround(0.0);
    }
    $16 = Math_fround(Math_fround($9 * $6) + $3);
    $10 = Math_fround(0.0);
    $8 = Math_fround(0.0);
   }
   $22 = Math_fround(Math_fround($9 * $5) + $2);
   $15 = Math_fround(Math_fround($9 * $4) + $1);
  }
  HEAP32[$0 + 36 >> 2] = $20;
  HEAP32[$0 + 32 >> 2] = $13;
  HEAP32[$0 + 28 >> 2] = $12;
  HEAPF32[$0 + 24 >> 2] = $14;
  HEAPF32[$0 + 20 >> 2] = $8;
  HEAPF32[$0 + 16 >> 2] = $10;
  HEAPF32[$0 + 12 >> 2] = $16;
  HEAPF32[$0 + 8 >> 2] = $22;
  HEAPF32[$0 + 4 >> 2] = $15;
  HEAPF32[$0 >> 2] = $9;
 }
 
 function surf($0, $1, $2, $3, $4, $5) {
  var $6 = Math_fround(0), $7 = Math_fround(0), $8 = Math_fround(0), $9 = 0, $10 = Math_fround(0), $11 = 0, $12 = 0, $13 = Math_fround(0), $14 = Math_fround(0), $15 = Math_fround(0), $16 = 0, $17 = Math_fround(0), $18 = Math_fround(0), $19 = Math_fround(0), $20 = Math_fround(0), $21 = Math_fround(0), $22 = 0, $23 = 0, $24 = 0, $25 = Math_fround(0), $26 = Math_fround(0), $27 = Math_fround(0), $28 = Math_fround(0), $29 = Math_fround(0), $30 = Math_fround(0), $31 = 0, $32 = 0, $33 = 0, $34 = Math_fround(0);
  $24 = __stack_pointer - 48 | 0;
  __stack_pointer = $24;
  HEAP32[$0 + 8 >> 2] = 0;
  HEAP32[$0 >> 2] = 0;
  HEAP32[$0 + 4 >> 2] = 0;
  block : {
   block1 : {
    $9 = HEAP32[$1 + 36 >> 2];
    switch ($9 | 0) {
    case 0:
    case 4:
     break block;
    default:
     break block1;
    };
   }
   $23 = HEAP32[$1 + 28 >> 2];
   if (($23 | 0) >= 0) {
    $11 = $23 >>> 0 < 27 & HEAPU32[$1 + 32 >> 2] < 13
   }
   $8 = HEAPF32[$1 + 24 >> 2];
   $10 = HEAPF32[$1 + 20 >> 2];
   $6 = HEAPF32[$1 + 16 >> 2];
   $19 = HEAPF32[$5 >> 2];
   $17 = HEAPF32[$1 + 12 >> 2];
   $7 = HEAPF32[$1 + 8 >> 2];
   $13 = HEAPF32[$1 + 4 >> 2];
   if (!$11 & ($9 | 0) == 2) {
    break block
   }
   $14 = Math_fround(Math_fround($8 * Math_fround(.004000000189989805)) + $17);
   $20 = Math_fround(Math_fround($10 * Math_fround(.004000000189989805)) + $7);
   $21 = Math_fround(Math_fround($6 * Math_fround(.004000000189989805)) + $13);
   $29 = Math_fround(Math_fround(1.0) - $19);
   $2 = Math_fround(Math_fround($29 * Math_fround(.5)) * Math_fround(Math_fround(Math_fround(Math_max(Math_fround(-Math_fround(Math_fround(Math_fround($10 * $3) + Math_fround($6 * $2)) + Math_fround($8 * $4))), Math_fround(0.0))) * Math_fround(.699999988079071)) + Math_fround(.30000001192092896)));
   $4 = HEAPF32[$1 >> 2];
   $30 = Math_fround($4 * $4);
   $2 = Math_fround($2 / Math_fround(Math_fround($30 * Math_fround(.44999998807907104)) + Math_fround(1.0)));
   $4 = Math_fround($2 * Math_fround(1.0199999809265137));
   $3 = Math_fround($2 * Math_fround(.9800000190734863));
   $2 = Math_fround($2 * Math_fround(.8999999761581421));
   $27 = HEAPF32[$5 + 20 >> 2];
   block4 : {
    if ($27 <= Math_fround(0.0)) {
     break block4
    }
    $18 = Math_fround(HEAPF32[$5 + 12 >> 2] - $21);
    $25 = Math_fround(Math_fround(.46000000834465027) - $14);
    $26 = Math_fround(HEAPF32[$5 + 16 >> 2] - $20);
    $28 = Math_fround(Math_fround(Math_fround($18 * $18) + Math_fround($25 * $25)) + Math_fround($26 * $26));
    $15 = Math_fround(Math_sqrt($28));
    if ($15 >= Math_fround(16.0)) {
     break block4
    }
    cast($24 + 8 | 0, $21, $20, $14, Math_fround($18 / $15), Math_fround($26 / $15), Math_fround($25 / $15), $15);
    if ((HEAP32[$24 + 44 >> 2] & -3) != 0 & HEAPF32[$24 + 8 >> 2] < Math_fround($15 + Math_fround(-.019999999552965164))) {
     break block4
    }
    $15 = Math_fround(Math_fround(Math_fround($27 * Math_fround(2.5)) * Math_fround(Math_fround(Math_fround(Math_max(Math_fround(Math_fround(Math_fround(Math_fround($18 * $6) + Math_fround($25 * $8)) + Math_fround($26 * $10)) / $15), Math_fround(0.0))) * Math_fround(.8799999952316284)) + Math_fround(.11999999731779099))) / Math_fround(Math_fround($28 * Math_fround(.6200000047683716)) + Math_fround(.41999998688697815)));
    $2 = Math_fround($15 + $2);
    $4 = Math_fround(Math_fround($15 * Math_fround(.09000000357627869)) + $4);
    $3 = Math_fround(Math_fround($15 * Math_fround(.27000001072883606)) + $3);
   }
   if (!($19 <= Math_fround(0.0))) {
    $8 = Math_fround(Math_max(Math_fround(Math_fround(Math_fround($10 * Math_fround(-.4399999976158142)) + Math_fround($6 * Math_fround(-.4000000059604645))) + Math_fround($8 * Math_fround(.800000011920929))), Math_fround(0.0)));
    block7 : {
     if (($9 | 0) == 3) {
      break block7
     }
     if ($8 <= Math_fround(0.0)) {
      break block7
     }
     cast($24 + 8 | 0, $21, $20, $14, Math_fround(-.4000000059604645), Math_fround(-.4399999976158142), Math_fround(.800000011920929), Math_fround(3.0));
     $8 = (HEAP32[$24 + 44 >> 2] & -3) == 1 ? Math_fround($8 * Math_fround(.3499999940395355)) : $8;
    }
    $8 = Math_fround(Math_fround($8 + Math_fround(.20000000298023224)) * $19);
    $3 = Math_fround($8 + $3);
    $4 = Math_fround(Math_fround($8 * Math_fround(1.0199999809265137)) + $4);
    $2 = Math_fround(Math_fround($8 * Math_fround(.949999988079071)) + $2);
   }
   $8 = Math_fround(.23499999940395355);
   $14 = Math_fround(.26499998569488525);
   $20 = Math_fround(.3050000071525574);
   $21 = Math_fround(0.0);
   $15 = Math_fround(0.0);
   $18 = Math_fround(0.0);
   block10 : {
    block11 : {
     block9 : {
      switch ($9 - 1 | 0) {
      case 0:
       $8 = HEAPF32[($6 != Math_fround(0.0) ? 8 : 4) + $1 >> 2];
       $7 = Math_fround($8 - Math_fround(Math_floor($8)));
       $7 = Math_fround(Math_min($7, Math_fround(Math_fround(1.0) - $7)));
       $14 = $7 < Math_fround(.009999999776482582) ? Math_fround(Math_fround($7 * Math_fround(55.0)) + Math_fround(.44999998807907104)) : Math_fround(1.0);
       $7 = Math_fround($17 * Math_fround(2.5));
       $7 = Math_fround($7 - Math_fround(Math_floor($7)));
       $7 = Math_fround(Math_min($7, Math_fround(Math_fround(1.0) - $7)));
       $15 = Math_fround($14 * ($7 < Math_fround(.017999999225139618) ? Math_fround(Math_fround($7 * Math_fround(30.555557250976562)) + Math_fround(.44999998807907104)) : Math_fround(1.0)));
       $7 = Math_fround($17 * Math_fround(19.0));
       $13 = Math_fround(Math_floor($7));
       $7 = Math_fround($7 - $13);
       $20 = Math_fround(Math_fround($7 * $7) * Math_fround(Math_fround(3.0) - Math_fround($7 + $7)));
       $7 = Math_fround($8 * Math_fround(19.0));
       $14 = Math_fround(Math_floor($7));
       $9 = Math_imul(~~$14, 73856093);
       $12 = $9 + 73856093 | 0;
       $11 = Math_imul(~~$13, 19349663);
       $16 = $11 + 19349663 | 0;
       $22 = $12 ^ $16;
       $7 = Math_fround($7 - $14);
       $7 = Math_fround(Math_fround($7 * $7) * Math_fround(Math_fround(3.0) - Math_fround($7 + $7)));
       $13 = Math_fround(Math_fround(1.0) - $7);
       $16 = $9 ^ $16;
       $14 = Math_fround(Math_fround(Math_fround($7 * Math_fround((Math_imul($22 ^ $22 >>> 13, 66166625) >>> 16 & 1023) >>> 0)) + Math_fround($13 * Math_fround((Math_imul($16 >>> 13 ^ $16, 66166625) >>> 16 & 1023) >>> 0))) * Math_fround(9.775171056389809e-04));
       $12 = $11 ^ $12;
       $9 = $9 ^ $11;
       $7 = Math_fround(Math_fround(Math_fround($7 * Math_fround((Math_imul($12 >>> 13 ^ $12, 66166625) >>> 16 & 1023) >>> 0)) + Math_fround($13 * Math_fround((Math_imul($9 >>> 13 ^ $9, 66166625) >>> 16 & 1023) >>> 0))) * Math_fround(9.775171056389809e-04));
       $14 = Math_fround(Math_fround(Math_fround(Math_fround($20 * Math_fround($14 - $7)) + $7) * Math_fround(.10000000149011612)) + Math_fround(.800000011920929));
       $16 = HEAP32[$1 + 32 >> 2];
       $7 = Math_fround(Math_fround(Math_fround($16 | 0) * Math_fround(1.7000000476837158)) + Math_fround($17 * Math_fround(7.0)));
       $13 = Math_fround(Math_floor($7));
       $7 = Math_fround($7 - $13);
       $20 = Math_fround(Math_fround($7 * $7) * Math_fround(Math_fround(3.0) - Math_fround($7 + $7)));
       $8 = Math_fround(Math_fround($8 * Math_fround(7.0)) + Math_fround(Math_fround($23 | 0) * Math_fround(3.0999999046325684)));
       $7 = Math_fround(Math_floor($8));
       $18 = $14;
       $8 = Math_fround($8 - $7);
       $8 = Math_fround(Math_fround($8 * $8) * Math_fround(Math_fround(3.0) - Math_fround($8 + $8)));
       $14 = Math_fround(Math_fround(1.0) - $8);
       $1 = Math_imul(~~$13, 19349663);
       $11 = $1 + 19349663 | 0;
       $9 = Math_imul(~~$7, 73856093);
       $12 = $11 ^ $9;
       $7 = Math_fround($14 * Math_fround((Math_imul($12 >>> 13 ^ $12, 66166625) >>> 16 & 1023) >>> 0));
       $12 = $9 + 73856093 | 0;
       $11 = $12 ^ $11;
       $7 = Math_fround(Math_fround($7 + Math_fround($8 * Math_fround((Math_imul($11 >>> 13 ^ $11, 66166625) >>> 16 & 1023) >>> 0))) * Math_fround(9.775171056389809e-04));
       $9 = $1 ^ $9;
       $1 = $1 ^ $12;
       $8 = Math_fround(Math_fround(Math_fround($14 * Math_fround((Math_imul($9 >>> 13 ^ $9, 66166625) >>> 16 & 1023) >>> 0)) + Math_fround($8 * Math_fround((Math_imul($1 >>> 13 ^ $1, 66166625) >>> 16 & 1023) >>> 0))) * Math_fround(9.775171056389809e-04));
       $7 = Math_fround($15 * Math_fround($18 + Math_fround(Math_fround(Math_fround($20 * Math_fround($7 - $8)) + $8) * Math_fround(.24000000953674316))));
       $1 = $19 > Math_fround(.5);
       $8 = Math_fround($7 * ($1 ? Math_fround(.22499999403953552) : Math_fround(.5)));
       $14 = Math_fround($7 * ($1 ? Math_fround(.2475000023841858) : Math_fround(.550000011920929)));
       $20 = Math_fround($7 * ($1 ? Math_fround(.2789999842643738) : Math_fround(.6200000047683716)));
       $13 = Math_fround(Math_fround(Math_fround(Math_min(Math_fround($17 * Math_fround(5.0)), Math_fround(1.0))) * Math_fround(.4000000059604645)) + Math_fround(.6000000238418579));
       $4 = Math_fround($4 * $13);
       $3 = Math_fround($3 * $13);
       $2 = Math_fround($2 * $13);
       $13 = HEAPF32[$5 + 8 >> 2];
       if ($13 < Math_fround(0.0)) {
        break block11
       }
       $1 = ~~$6 + $23 | 0;
       if ($1 >>> 0 > 26) {
        break block11
       }
       $5 = ~~$10 + $16 | 0;
       if ($5 >>> 0 > 12) {
        break block11
       }
       $1 = HEAP16[(Math_imul($5, 54) + ($1 << 1) | 0) + 1049664 >> 1];
       if (($1 | 0) < 0) {
        break block11
       }
       if (Math_fround(($1 & 65535) >>> 0) > Math_fround($13 + Math_fround(.5))) {
        break block11
       }
       $6 = Math_fround(Math_fround($17 * Math_fround(-1.25)) + Math_fround(1.0));
       $10 = Math_fround($6 * $6);
       $1 = $19 > Math_fround(.5);
       $6 = Math_fround(Math_fround(Math_fround(Math_fround($10 * ($1 ? Math_fround(.7124999761581421) : $10)) * ($1 ? $6 : Math_fround(.800000011920929))) + ($1 ? Math_fround(.07500000298023224) : Math_fround(.029999999329447746))) * $7);
       $21 = Math_fround($6 * Math_fround(.09000000357627869));
       $15 = Math_fround($6 * Math_fround(.23999999463558197));
       $18 = Math_fround($6 * Math_fround(.949999988079071));
       break block10;
      case 2:
       break block10;
      default:
       break block9;
      };
     }
     $6 = Math_fround($7 - Math_fround(Math_floor($7)));
     $6 = Math_fround(Math_min($6, Math_fround(Math_fround(1.0) - $6)));
     $8 = $6 < Math_fround(.009999999776482582) ? Math_fround(Math_fround($6 * Math_fround(55.0)) + Math_fround(.44999998807907104)) : Math_fround(1.0);
     $6 = Math_fround($13 - Math_fround(Math_floor($13)));
     $6 = Math_fround(Math_min($6, Math_fround(Math_fround(1.0) - $6)));
     $15 = Math_fround($8 * ($6 < Math_fround(.009999999776482582) ? Math_fround(Math_fround($6 * Math_fround(55.0)) + Math_fround(.44999998807907104)) : Math_fround(1.0)));
     $6 = Math_fround($7 * Math_fround(9.0));
     $10 = Math_fround(Math_floor($6));
     $6 = Math_fround($6 - $10);
     $8 = Math_fround(Math_fround($6 * $6) * Math_fround(Math_fround(3.0) - Math_fround($6 + $6)));
     $6 = Math_fround($13 * Math_fround(9.0));
     $17 = Math_fround(Math_floor($6));
     $14 = $8;
     $6 = Math_fround($6 - $17);
     $6 = Math_fround(Math_fround($6 * $6) * Math_fround(Math_fround(3.0) - Math_fround($6 + $6)));
     $8 = Math_fround(Math_fround(1.0) - $6);
     $9 = Math_imul(~~$10, 19349663);
     $12 = $9 + 19349663 | 0;
     $11 = Math_imul(~~$17, 73856093);
     $16 = $12 ^ $11;
     $18 = Math_fround($8 * Math_fround((Math_imul($16 >>> 13 ^ $16, 66166625) >>> 16 & 1023) >>> 0));
     $16 = $11 + 73856093 | 0;
     $12 = $16 ^ $12;
     $18 = Math_fround(Math_fround($18 + Math_fround($6 * Math_fround((Math_imul($12 >>> 13 ^ $12, 66166625) >>> 16 & 1023) >>> 0))) * Math_fround(9.775171056389809e-04));
     $11 = $9 ^ $11;
     $9 = $9 ^ $16;
     $6 = Math_fround(Math_fround(Math_fround($8 * Math_fround((Math_imul($11 >>> 13 ^ $11, 66166625) >>> 16 & 1023) >>> 0)) + Math_fround($6 * Math_fround((Math_imul($9 >>> 13 ^ $9, 66166625) >>> 16 & 1023) >>> 0))) * Math_fround(9.775171056389809e-04));
     $8 = Math_fround(Math_fround(Math_fround(Math_fround($14 * Math_fround($18 - $6)) + $6) * Math_fround(.30000001192092896)) + Math_fround(.75));
     $6 = Math_fround($7 * Math_fround(37.0));
     $10 = Math_fround(Math_floor($6));
     $6 = Math_fround($6 - $10);
     $14 = Math_fround(Math_fround($6 * $6) * Math_fround(Math_fround(3.0) - Math_fround($6 + $6)));
     $6 = Math_fround($13 * Math_fround(37.0));
     $17 = Math_fround(Math_floor($6));
     $18 = $8;
     $6 = Math_fround($6 - $17);
     $6 = Math_fround(Math_fround($6 * $6) * Math_fround(Math_fround(3.0) - Math_fround($6 + $6)));
     $8 = Math_fround(Math_fround(1.0) - $6);
     $9 = Math_imul(~~$10, 19349663);
     $12 = $9 + 19349663 | 0;
     $11 = Math_imul(~~$17, 73856093);
     $16 = $12 ^ $11;
     $10 = Math_fround($8 * Math_fround((Math_imul($16 >>> 13 ^ $16, 66166625) >>> 16 & 1023) >>> 0));
     $16 = $11 + 73856093 | 0;
     $12 = $16 ^ $12;
     $10 = Math_fround(Math_fround($10 + Math_fround($6 * Math_fround((Math_imul($12 >>> 13 ^ $12, 66166625) >>> 16 & 1023) >>> 0))) * Math_fround(9.775171056389809e-04));
     $11 = $9 ^ $11;
     $9 = $9 ^ $16;
     $6 = Math_fround(Math_fround(Math_fround($8 * Math_fround((Math_imul($11 >>> 13 ^ $11, 66166625) >>> 16 & 1023) >>> 0)) + Math_fround($6 * Math_fround((Math_imul($9 >>> 13 ^ $9, 66166625) >>> 16 & 1023) >>> 0))) * Math_fround(9.775171056389809e-04));
     $6 = Math_fround($15 * Math_fround($18 + Math_fround(Math_fround(Math_fround($14 * Math_fround($10 - $6)) + $6) * Math_fround(.15000000596046448))));
     $20 = Math_fround($6 * Math_fround(.3799999952316284));
     $14 = Math_fround($6 * Math_fround(.33000001311302185));
     $8 = Math_fround($6 * Math_fround(.30000001192092896));
     $12 = HEAP32[$1 + 32 >> 2];
     $6 = HEAPF32[$5 + 4 >> 2];
     block12 : {
      if ($6 < Math_fround(0.0)) {
       break block12
      }
      $1 = HEAP16[(Math_imul($12, 54) + ($23 << 1) | 0) + 1048960 >> 1];
      if (($1 | 0) < 0) {
       break block12
      }
      $10 = Math_fround($1 | 0);
      if ($10 > $6) {
       break block12
      }
      $6 = Math_fround($6 - $10) < Math_fround(2.5) ? Math_fround(.20000000298023224) : Math_fround(0.0);
      $20 = Math_fround($6 + Math_fround(.7699999809265137));
      $14 = Math_fround($6 + Math_fround(.699999988079071));
      $8 = Math_fround($6 + Math_fround(.6200000047683716));
     }
     $6 = HEAPF32[$5 + 8 >> 2];
     if ($6 < Math_fround(0.0)) {
      break block11
     }
     $22 = HEAP16[(Math_imul($12, 54) + ($23 << 1) | 0) + 1049664 >> 1];
     if (($22 | 0) < 0) {
      break block11
     }
     $21 = Math_fround(Math_fround($7 - Math_fround($12 | 0)) + Math_fround(-.5));
     $13 = Math_fround(Math_fround($13 - Math_fround($23 | 0)) + Math_fround(-.5));
     $10 = Math_fround(($22 & 65535) >>> 0);
     $17 = $10 > $6 ? Math_fround(9.0) : Math_fround(Math_sqrt(Math_fround(Math_fround($21 * $21) + Math_fround($13 * $13))));
     $31 = Math_fround($10 + Math_fround(-.5)) <= $6;
     $27 = $31 ? Math_fround(.5) : Math_fround(0.0);
     $32 = $22 - 1 | 0;
     $33 = $22 + 1 | 0;
     $34 = Math_fround($10 - $6);
     $28 = Math_fround(Math_min(Math_fround($6 - $10), Math_fround(.5)));
     $1 = -32;
     while (1) {
      $11 = HEAP32[$1 + 1048608 >> 2];
      $5 = $23 + $11 | 0;
      block13 : {
       if ($5 >>> 0 > 26) {
        break block13
       }
       $16 = HEAP32[$1 + 1048612 >> 2];
       $9 = $12 + $16 | 0;
       if ($9 >>> 0 > 12) {
        break block13
       }
       $5 = HEAP16[(Math_imul($9, 54) + ($5 << 1) | 0) + 1049664 >> 1];
       if (($5 | 0) < 0) {
        break block13
       }
       if (($5 | 0) != ($33 | 0) & ($5 | 0) != ($32 | 0)) {
        break block13
       }
       $9 = ($5 | 0) >= ($22 | 0) | $6 >= $10;
       if (!($9 | $31)) {
        break block13
       }
       $15 = ($5 | 0) > ($22 | 0) ? $28 : $27;
       if ($15 <= Math_fround(0.0)) {
        break block13
       }
       $18 = Math_fround($16 | 0);
       $25 = Math_fround($11 | 0);
       $7 = Math_fround(Math_fround($21 * $18) + Math_fround($13 * $25));
       $26 = $9 & 1 ? Math_fround(0.0) : $34;
       $7 = Math_fround($7 - ($7 < $26 ? $26 : Math_fround(Math_min($7, $15))));
       $15 = Math_fround($7 * $7);
       $7 = Math_fround(Math_fround($13 * $18) + Math_fround($21 * $25));
       $17 = Math_fround(Math_min(Math_fround(Math_sqrt(Math_fround($15 + Math_fround($7 * $7)))), $17));
      }
      $1 = $1 + 8 | 0;
      if ($1) {
       continue
      }
      break;
     };
     if ($17 >= Math_fround(8.0)) {
      $21 = Math_fround(0.0);
      break block11;
     }
     $6 = Math_fround(1.0);
     $1 = $19 > Math_fround(.5);
     $19 = $1 ? Math_fround(.25999999046325684) : Math_fround(.054999999701976776);
     if (!($19 > $17)) {
      $6 = Math_fround(Math_max(Math_fround(Math_fround(Math_fround($19 - $17) / ($1 ? Math_fround(.03999999910593033) : Math_fround(.012000000104308128))) + Math_fround(1.0)), Math_fround(0.0)))
     }
     $19 = Math_fround(Math_fround(1.0) - $6);
     $10 = Math_fround(Math_fround(($1 ? Math_fround(.30000001192092896) : Math_fround(.3400000035762787)) * $19) / Math_fround(Math_fround(Math_fround($17 * $17) * ($1 ? Math_fround(26.0) : Math_fround(60.0))) + Math_fround(1.0)));
     $18 = Math_fround($10 + Math_fround($6 * Math_fround(1.350000023841858)));
     $21 = Math_fround(Math_fround($10 * Math_fround(.07999999821186066)) + Math_fround(($1 ? Math_fround(.17000000178813934) : Math_fround(.25999999046325684)) * $6));
     $15 = Math_fround(Math_fround($10 * Math_fround(.23999999463558197)) + Math_fround(($1 ? Math_fround(.36000001430511475) : Math_fround(.5)) * $6));
     $20 = Math_fround($19 * $20);
     $14 = Math_fround($19 * $14);
     $8 = Math_fround($19 * $8);
     break block10;
    }
    $15 = Math_fround(0.0);
    $18 = Math_fround(0.0);
   }
   $6 = Math_fround(Math_fround($4 * $20) + $21);
   $4 = Math_fround(Math_fround(Math_fround(Math_fround(Math_fround(1.0) / Math_fround(Math_fround($30 * Math_fround(.019999999552965164)) + Math_fround(1.0))) + Math_fround(-1.0)) * $29) + Math_fround(1.0));
   HEAPF32[$0 + 8 >> 2] = $6 * $4;
   HEAPF32[$0 + 4 >> 2] = Math_fround(Math_fround($3 * $14) + $15) * $4;
   HEAPF32[$0 >> 2] = Math_fround(Math_fround($2 * $8) + $18) * $4;
  }
  __stack_pointer = $24 + 48 | 0;
 }
 
 bufferView = HEAPU8;
 initActiveSegments(imports);
 function __wasm_memory_size() {
  return buffer.byteLength >> 16;
 }
 
 function __wasm_memory_grow(pagesToAdd) {
  pagesToAdd = pagesToAdd | 0;
  var oldPages = __wasm_memory_size() | 0;
  var newPages = oldPages + pagesToAdd | 0;
  if ((oldPages <= newPages) && (newPages < 65536)) {
   if (oldPages < newPages) {
    var newBuffer = new ArrayBuffer(newPages << 16);
    var newHEAP8 = new Int8Array(newBuffer);
    newHEAP8.set(HEAP8);
    HEAP8 = new Int8Array(newBuffer);
    HEAP16 = new Int16Array(newBuffer);
    HEAP32 = new Int32Array(newBuffer);
    HEAPU8 = new Uint8Array(newBuffer);
    HEAPU16 = new Uint16Array(newBuffer);
    HEAPU32 = new Uint32Array(newBuffer);
    HEAPF32 = new Float32Array(newBuffer);
    HEAPF64 = new Float64Array(newBuffer);
    buffer = newBuffer;
    bufferView = HEAPU8;
   }
   return oldPages;
  }
  return -1;
 }
 
 return {
  "memory": Object.create(Object.prototype, {
   "grow": {
    "value": __wasm_memory_grow
   }, 
   "buffer": {
    "get": function () {
     return buffer;
    }
    
   }
  }), 
  "map_ptr": map_ptr, 
  "dist_ptr": dist_ptr, 
  "path_ptr": path_ptr, 
  "px_ptr": px_ptr, 
  "render": render
 };
}

var retasmFunc = asmFunc({
});
export var memory = retasmFunc.memory;
export var map_ptr = retasmFunc.map_ptr;
export var dist_ptr = retasmFunc.dist_ptr;
export var path_ptr = retasmFunc.path_ptr;
export var px_ptr = retasmFunc.px_ptr;
export var render = retasmFunc.render;
