/*! Sarri Soft — intro animada (logotip d'entrada). Sense dependències.
 *
 *  SarriSoftIntro.play({
 *    container: document.body,   // on es dibuixa (per defecte, tota la pantalla)
 *    sound: true,                // música i efectes (cal un gest previ de l'usuari)
 *    skippable: true,            // tecla, clic o toc per saltar-la
 *    onEnd: ({ skipped }) => startGame()
 *  });  // retorna una Promise que es resol en acabar
 *
 *  Escena: la nit s'encén sobre el perfil de Barcelona (Collserola, el Tibidabo, Montjuïc i la
 *  Sagrada Família), la lluna plena surt de darrere Collserola i es posa com a punt de la «i», les lletres salten i
 *  deixen caure la seva ombra, les dues S s'encenen en vermell amb la melodia i
 *  s'escriu «Powered by imagination.».
 */
(function (global) {
  "use strict";
  var DATA = {"viewBox": [0, -834, 5126, 888], "parts": [{"id": "g0", "kind": "s", "ch": "S", "d": "M318 -460Q458 -419 513.0 -362.0Q568 -305 568 -210Q568 10 283 10Q192 10 118 -20Q95 -29 81.5 -52.0Q68 -75 68 -102V-153Q68 -172 84.0 -181.0Q100 -190 117 -182Q196 -145 273 -145Q363 -145 363 -205Q363 -233 349.0 -248.0Q335 -263 298 -275Q165 -316 106.5 -377.5Q48 -439 48 -530Q48 -628 118.5 -684.0Q189 -740 323 -740Q419 -740 494 -719Q518 -712 533.0 -690.5Q548 -669 548 -643V-594Q548 -574 531.5 -562.5Q515 -551 495 -558Q406 -587 333 -587Q251 -587 251 -530Q251 -480 318 -460Z"}, {"id": "g1", "kind": "l", "ch": "a", "d": "M950 -210V-216Q950 -225 941 -225H910Q810 -225 810 -165Q810 -120 860 -120Q899 -120 924.5 -144.5Q950 -169 950 -210ZM890 -530Q1022 -530 1081.0 -482.0Q1140 -434 1140 -330V-57Q1140 -34 1123.0 -17.0Q1106 0 1083 0H1020Q996 0 979.0 -16.5Q962 -33 961 -57V-65Q961 -66 960.0 -66.0Q959 -66 958 -65Q894 10 800 10Q730 10 685.0 -34.5Q640 -79 640 -150Q640 -330 910 -330H941Q950 -330 950 -339V-340Q950 -400 880 -400Q820 -400 725 -382Q704 -378 687.0 -391.5Q670 -405 670 -427V-443Q670 -468 685.5 -488.0Q701 -508 725 -512Q824 -530 890 -530Z"}, {"id": "g2", "kind": "l", "ch": "r", "d": "M1610 -518Q1633 -521 1650.0 -504.0Q1667 -487 1667 -463V-437Q1667 -414 1651.0 -397.5Q1635 -381 1611 -378Q1534 -368 1488.0 -320.5Q1442 -273 1442 -205V-57Q1442 -34 1425.0 -17.0Q1408 0 1385 0H1304Q1281 0 1264.0 -17.0Q1247 -34 1247 -57V-463Q1247 -486 1264.0 -503.0Q1281 -520 1304 -520H1380Q1403 -520 1420.0 -503.0Q1437 -486 1437 -463V-421Q1437 -420 1438.0 -420.0Q1439 -420 1440 -421Q1503 -504 1610 -518Z"}, {"id": "g3", "kind": "l", "ch": "r", "d": "M2122 -518Q2145 -521 2162.0 -504.0Q2179 -487 2179 -463V-437Q2179 -414 2163.0 -397.5Q2147 -381 2123 -378Q2046 -368 2000.0 -320.5Q1954 -273 1954 -205V-57Q1954 -34 1937.0 -17.0Q1920 0 1897 0H1816Q1793 0 1776.0 -17.0Q1759 -34 1759 -57V-463Q1759 -486 1776.0 -503.0Q1793 -520 1816 -520H1892Q1915 -520 1932.0 -503.0Q1949 -486 1949 -463V-421Q1949 -420 1950.0 -420.0Q1951 -420 1952 -421Q2015 -504 2122 -518Z"}, {"id": "g4", "kind": "l", "ch": "i", "d": "M2434 -520Q2457 -520 2474.0 -503.0Q2491 -486 2491 -463V-57Q2491 -34 2474.0 -17.0Q2457 0 2434 0H2348Q2325 0 2308.0 -17.0Q2291 -34 2291 -57V-463Q2291 -486 2308.0 -503.0Q2325 -520 2348 -520Z"}, {"id": "g6", "kind": "s", "ch": "S", "d": "M3162 -460Q3302 -419 3357.0 -362.0Q3412 -305 3412 -210Q3412 10 3127 10Q3036 10 2962 -20Q2939 -29 2925.5 -52.0Q2912 -75 2912 -102V-153Q2912 -172 2928.0 -181.0Q2944 -190 2961 -182Q3040 -145 3117 -145Q3207 -145 3207 -205Q3207 -233 3193.0 -248.0Q3179 -263 3142 -275Q3009 -316 2950.5 -377.5Q2892 -439 2892 -530Q2892 -628 2962.5 -684.0Q3033 -740 3167 -740Q3263 -740 3338 -719Q3362 -712 3377.0 -690.5Q3392 -669 3392 -643V-594Q3392 -574 3375.5 -562.5Q3359 -551 3339 -558Q3250 -587 3177 -587Q3095 -587 3095 -530Q3095 -480 3162 -460Z"}, {"id": "g7", "kind": "l", "ch": "o", "d": "M3683.0 -151.5Q3702 -120 3744.0 -120.0Q3786 -120 3805.0 -151.5Q3824 -183 3824.0 -260.0Q3824 -337 3805.0 -368.5Q3786 -400 3744.0 -400.0Q3702 -400 3683.0 -368.5Q3664 -337 3664.0 -260.0Q3664 -183 3683.0 -151.5ZM3545.0 -458.5Q3616 -530 3744.0 -530.0Q3872 -530 3943.0 -458.5Q4014 -387 4014.0 -260.0Q4014 -133 3943.0 -61.5Q3872 10 3744.0 10.0Q3616 10 3545.0 -61.5Q3474 -133 3474.0 -260.0Q3474 -387 3545.0 -458.5Z"}, {"id": "g8", "kind": "l", "ch": "f", "d": "M4476 -735Q4500 -732 4515.5 -712.5Q4531 -693 4531 -668V-647Q4531 -626 4514.5 -613.0Q4498 -600 4477 -603Q4459 -605 4451 -605Q4404 -605 4390.0 -589.5Q4376 -574 4376 -520V-509Q4376 -500 4385 -500H4464Q4487 -500 4504.0 -483.0Q4521 -466 4521 -443V-427Q4521 -404 4504.0 -387.0Q4487 -370 4464 -370H4385Q4376 -370 4376 -361V-57Q4376 -34 4359.0 -17.0Q4342 0 4319 0H4238Q4215 0 4198.0 -17.0Q4181 -34 4181 -57V-361Q4181 -370 4172 -370H4128Q4105 -370 4088.0 -387.0Q4071 -404 4071 -427V-443Q4071 -466 4088.0 -483.0Q4105 -500 4128 -500H4172Q4181 -500 4181 -509V-520Q4181 -634 4234.0 -687.0Q4287 -740 4401 -740Q4436 -740 4476 -735Z"}, {"id": "g9", "kind": "l", "ch": "t", "d": "M5006 -500Q5029 -500 5046.0 -483.0Q5063 -466 5063 -443V-427Q5063 -404 5046.0 -387.0Q5029 -370 5006 -370H4917Q4908 -370 4908 -361V-220Q4908 -160 4918.0 -145.0Q4928 -130 4963 -130Q4977 -130 4997 -133Q5018 -136 5035.5 -122.5Q5053 -109 5053 -88V-62Q5053 -37 5037.5 -17.5Q5022 2 4998 5Q4963 10 4913 10Q4806 10 4762.0 -36.0Q4718 -82 4718 -200V-361Q4718 -370 4709 -370H4670Q4647 -370 4630.0 -387.0Q4613 -404 4613 -427V-443Q4613 -466 4630.0 -483.0Q4647 -500 4670 -500H4709Q4718 -500 4718 -509V-633Q4718 -656 4735.0 -673.0Q4752 -690 4775 -690H4851Q4874 -690 4891.0 -673.0Q4908 -656 4908 -633V-509Q4908 -500 4917 -500Z"}, {"id": "moon", "kind": "moon", "ch": "moon", "d": "M2275.0 -698.0a116.0 116.0 0 1 0 232.0 0a116.0 116.0 0 1 0 -232.0 0Z", "craters": "M2320.2 -732.8a29.0 29.0 0 1 0 58.0 0a29.0 29.0 0 1 0 -58.0 0ZM2414.2 -693.4a20.9 20.9 0 1 0 41.8 0a20.9 20.9 0 1 0 -41.8 0ZM2367.8 -647.0a16.2 16.2 0 1 0 32.5 0a16.2 16.2 0 1 0 -32.5 0Z", "cx": 2391.0, "cy": -698, "r": 116}], "tagline": {"d": "M243 -596V-378Q243 -371 252 -369Q286 -365 306 -365Q378 -365 417.5 -398.5Q457 -432 457 -492Q457 -611 306 -611Q281 -611 251 -606Q243 -604 243 -596ZM133 0Q110 0 93.0 -17.0Q76 -34 76 -57V-668Q76 -692 92.0 -711.0Q108 -730 132 -732Q217 -740 296 -740Q616 -740 616 -502Q616 -373 541.5 -306.5Q467 -240 323 -240Q285 -240 252 -243Q243 -243 243 -235V-57Q243 -34 226.0 -17.0Q209 0 186 0ZM1019.5 -380.0Q995 -417 945.0 -417.0Q895 -417 870.5 -380.0Q846 -343 846.0 -260.0Q846 -177 870.5 -140.0Q895 -103 945.0 -103.0Q995 -103 1019.5 -140.0Q1044 -177 1044.0 -260.0Q1044 -343 1019.5 -380.0ZM1138.0 -61.0Q1069 10 945.0 10.0Q821 10 752.0 -61.0Q683 -132 683.0 -260.0Q683 -388 752.0 -459.0Q821 -530 945.0 -530.0Q1069 -530 1138.0 -459.0Q1207 -388 1207.0 -260.0Q1207 -132 1138.0 -61.0ZM1382 -55 1289 -465Q1285 -486 1298.0 -503.0Q1311 -520 1333 -520H1383Q1408 -520 1426.0 -504.0Q1444 -488 1448 -464L1498 -131Q1498 -130 1499.0 -130.0Q1500 -130 1500 -131L1555 -464Q1559 -488 1577.0 -504.0Q1595 -520 1620 -520H1694Q1719 -520 1737.5 -504.0Q1756 -488 1760 -464L1814 -131Q1814 -130 1815.0 -130.0Q1816 -130 1816 -131L1866 -464Q1870 -488 1888.0 -504.0Q1906 -520 1931 -520H1977Q1999 -520 2012.5 -503.0Q2026 -486 2021 -465L1928 -55Q1923 -31 1903.0 -15.5Q1883 0 1858 0H1780Q1755 0 1736.5 -16.0Q1718 -32 1713 -56L1656 -379Q1656 -380 1655.0 -380.0Q1654 -380 1654 -379L1597 -56Q1593 -32 1574.0 -16.0Q1555 0 1530 0H1452Q1427 0 1407.0 -15.5Q1387 -31 1382 -55ZM2353 -421Q2308 -421 2285.0 -397.5Q2262 -374 2256 -317Q2256 -309 2263 -309H2432Q2441 -309 2441 -318Q2437 -421 2353 -421ZM2378 10Q2242 10 2168.5 -59.0Q2095 -128 2095 -260Q2095 -391 2160.5 -460.5Q2226 -530 2350 -530Q2588 -530 2592 -270Q2592 -246 2573.5 -229.5Q2555 -213 2531 -213H2264Q2254 -213 2256 -204Q2264 -149 2298.5 -125.5Q2333 -102 2402 -102Q2447 -102 2499 -115Q2520 -120 2536.5 -107.0Q2553 -94 2553 -73V-71Q2553 -46 2537.5 -25.5Q2522 -5 2498 -1Q2440 10 2378 10ZM2760 0Q2737 0 2720.5 -17.0Q2704 -34 2704 -57V-463Q2704 -486 2720.5 -503.0Q2737 -520 2760 -520H2809Q2832 -520 2848.5 -503.0Q2865 -486 2865 -463V-421Q2865 -420 2866 -420Q2868 -420 2868 -421Q2930 -504 3041 -518Q3064 -521 3080.5 -504.0Q3097 -487 3097 -463V-455Q3097 -432 3080.5 -415.0Q3064 -398 3040 -396Q2959 -387 2914.5 -340.5Q2870 -294 2870 -220V-57Q2870 -34 2853.5 -17.0Q2837 0 2814 0ZM3442 -421Q3397 -421 3374.0 -397.5Q3351 -374 3345 -317Q3345 -309 3352 -309H3521Q3530 -309 3530 -318Q3526 -421 3442 -421ZM3467 10Q3331 10 3257.5 -59.0Q3184 -128 3184 -260Q3184 -391 3249.5 -460.5Q3315 -530 3439 -530Q3677 -530 3681 -270Q3681 -246 3662.5 -229.5Q3644 -213 3620 -213H3353Q3343 -213 3345 -204Q3353 -149 3387.5 -125.5Q3422 -102 3491 -102Q3536 -102 3588 -115Q3609 -120 3625.5 -107.0Q3642 -94 3642 -73V-71Q3642 -46 3626.5 -25.5Q3611 -5 3587 -1Q3529 10 3467 10ZM4021 -410Q3921 -410 3921 -260Q3921 -184 3948.0 -147.0Q3975 -110 4021 -110Q4061 -110 4091.0 -137.0Q4121 -164 4121 -198V-322Q4121 -356 4091.0 -383.0Q4061 -410 4021 -410ZM3966 10Q3877 10 3820.0 -61.5Q3763 -133 3763 -260Q3763 -390 3818.0 -460.0Q3873 -530 3966 -530Q4048 -530 4115 -469Q4116 -468 4117.0 -468.0Q4118 -468 4118 -469V-693Q4118 -716 4134.5 -733.0Q4151 -750 4174 -750H4223Q4246 -750 4262.5 -733.0Q4279 -716 4279 -693V-57Q4279 -34 4262.5 -17.0Q4246 0 4223 0H4185Q4161 0 4144.5 -16.5Q4128 -33 4127 -57V-65Q4127 -66 4126 -66L4124 -64Q4061 10 3966 10ZM4890 -322V-198Q4890 -164 4920.0 -137.0Q4950 -110 4990 -110Q5036 -110 5063.0 -147.0Q5090 -184 5090 -260Q5090 -410 4990 -410Q4950 -410 4920.0 -383.0Q4890 -356 4890 -322ZM4788 0Q4765 0 4748.5 -17.0Q4732 -34 4732 -57V-693Q4732 -716 4748.5 -733.0Q4765 -750 4788 -750H4837Q4860 -750 4876.5 -733.0Q4893 -716 4893 -693V-469Q4893 -468 4894.0 -468.0Q4895 -468 4896 -469Q4963 -530 5045 -530Q5138 -530 5193.0 -460.0Q5248 -390 5248 -260Q5248 -133 5191.0 -61.5Q5134 10 5045 10Q4950 10 4887 -64L4885 -66Q4884 -66 4884 -65V-57Q4883 -33 4866.5 -16.5Q4850 0 4826 0ZM5499 -8 5330 -467Q5322 -486 5334.0 -503.0Q5346 -520 5367 -520H5430Q5454 -520 5474.0 -504.5Q5494 -489 5500 -465L5576 -154Q5576 -153 5577.0 -153.0Q5578 -153 5578 -154L5669 -466Q5675 -490 5695.5 -505.0Q5716 -520 5742 -520H5797Q5817 -520 5829.0 -503.0Q5841 -486 5834 -467L5598 167Q5589 191 5568.0 205.5Q5547 220 5522 220H5467Q5446 220 5435.0 203.5Q5424 187 5432 168L5499 8Q5500 4 5500.0 0.0Q5500 -4 5499 -8ZM6314 0Q6291 0 6274.0 -17.0Q6257 -34 6257 -57V-463Q6257 -486 6274.0 -503.0Q6291 -520 6314 -520H6370Q6393 -520 6410.0 -503.0Q6427 -486 6427 -463V-57Q6427 -34 6410.0 -17.0Q6393 0 6370 0ZM6314 -620Q6291 -620 6274.0 -637.0Q6257 -654 6257 -677V-693Q6257 -716 6274.0 -733.0Q6291 -750 6314 -750H6370Q6393 -750 6410.0 -733.0Q6427 -716 6427 -693V-677Q6427 -654 6410.0 -637.0Q6393 -620 6370 -620ZM6651 0Q6628 0 6611.0 -17.0Q6594 -34 6594 -57V-463Q6594 -486 6611.0 -503.0Q6628 -520 6651 -520H6688Q6712 -520 6728.5 -503.5Q6745 -487 6747 -463L6748 -454Q6748 -453 6749 -453Q6751 -453 6751 -454Q6810 -530 6886 -530Q6932 -530 6959.0 -513.5Q6986 -497 7009 -455Q7009 -453 7011 -453L7013 -455Q7082 -530 7157 -530Q7242 -530 7280.0 -484.5Q7318 -439 7318 -330V-57Q7318 -34 7301.0 -17.0Q7284 0 7261 0H7217Q7194 0 7177.0 -17.0Q7160 -34 7160 -57V-320Q7160 -374 7148.0 -391.5Q7136 -409 7103 -409Q7080 -409 7058.5 -390.0Q7037 -371 7037 -353V-57Q7037 -34 7020.0 -17.0Q7003 0 6980 0H6936Q6913 0 6896.0 -17.0Q6879 -34 6879 -57V-320Q6879 -374 6867.5 -391.5Q6856 -409 6823 -409Q6800 -409 6778.0 -390.0Q6756 -371 6756 -353V-57Q6756 -34 6739.0 -17.0Q6722 0 6699 0ZM7700 -238Q7578 -238 7578 -163Q7578 -136 7594.0 -120.5Q7610 -105 7637 -105Q7685 -105 7715.0 -135.5Q7745 -166 7745 -217V-229Q7745 -238 7736 -238ZM7588 10Q7519 10 7474.5 -34.5Q7430 -79 7430 -150Q7430 -332 7700 -332H7736Q7745 -332 7745 -340V-345Q7745 -383 7725.5 -400.0Q7706 -417 7660 -417Q7599 -417 7514 -398Q7493 -394 7476.5 -407.0Q7460 -420 7460 -441V-443Q7460 -468 7475.5 -488.5Q7491 -509 7515 -513Q7603 -530 7667 -530Q7798 -530 7852.5 -483.0Q7907 -436 7907 -327V-57Q7907 -34 7890.0 -17.0Q7873 0 7850 0H7813Q7789 0 7772.0 -16.5Q7755 -33 7754 -57V-68Q7754 -69 7753 -69Q7751 -69 7751 -68Q7688 10 7588 10ZM8267 -410Q8172 -410 8172 -270Q8172 -200 8197.5 -165.0Q8223 -130 8267 -130Q8306 -130 8334.0 -156.5Q8362 -183 8362 -218V-315Q8362 -355 8334.0 -382.5Q8306 -410 8267 -410ZM8214 -10Q8127 -10 8070.5 -79.5Q8014 -149 8014 -270Q8014 -394 8068.0 -462.0Q8122 -530 8214 -530Q8302 -530 8365 -456L8367 -454Q8368 -454 8368 -455V-463Q8369 -487 8386.0 -503.5Q8403 -520 8427 -520H8464Q8487 -520 8504.0 -503.0Q8521 -486 8521 -463V-45Q8521 90 8446.5 160.0Q8372 230 8231 230Q8171 230 8123 222Q8099 218 8083.0 198.0Q8067 178 8067 153V133Q8067 113 8084.0 101.0Q8101 89 8121 94Q8175 107 8224 107Q8296 107 8329.0 72.5Q8362 38 8362 -43V-71Q8362 -72 8361.0 -72.0Q8360 -72 8359 -71Q8302 -10 8214 -10ZM8745 0Q8722 0 8705.0 -17.0Q8688 -34 8688 -57V-463Q8688 -486 8705.0 -503.0Q8722 -520 8745 -520H8801Q8824 -520 8841.0 -503.0Q8858 -486 8858 -463V-57Q8858 -34 8841.0 -17.0Q8824 0 8801 0ZM8745 -620Q8722 -620 8705.0 -637.0Q8688 -654 8688 -677V-693Q8688 -716 8705.0 -733.0Q8722 -750 8745 -750H8801Q8824 -750 8841.0 -733.0Q8858 -716 8858 -693V-677Q8858 -654 8841.0 -637.0Q8824 -620 8801 -620ZM9081 0Q9058 0 9041.5 -17.0Q9025 -34 9025 -57V-463Q9025 -486 9041.5 -503.0Q9058 -520 9081 -520H9122Q9146 -520 9162.5 -503.5Q9179 -487 9180 -463L9181 -455Q9181 -454 9182 -454L9184 -456Q9249 -530 9340.0 -530.0Q9431 -530 9471.0 -478.5Q9511 -427 9511 -303V-57Q9511 -34 9494.5 -17.0Q9478 0 9455 0H9411Q9388 0 9371.0 -17.0Q9354 -34 9354 -57V-298Q9354 -358 9338.0 -380.5Q9322 -403 9280 -403Q9245 -403 9215.5 -374.5Q9186 -346 9186 -313V-57Q9186 -34 9169.5 -17.0Q9153 0 9130 0ZM9893 -238Q9771 -238 9771 -163Q9771 -136 9787.0 -120.5Q9803 -105 9830 -105Q9878 -105 9908.0 -135.5Q9938 -166 9938 -217V-229Q9938 -238 9929 -238ZM9781 10Q9712 10 9667.5 -34.5Q9623 -79 9623 -150Q9623 -332 9893 -332H9929Q9938 -332 9938 -340V-345Q9938 -383 9918.5 -400.0Q9899 -417 9853 -417Q9792 -417 9707 -398Q9686 -394 9669.5 -407.0Q9653 -420 9653 -441V-443Q9653 -468 9668.5 -488.5Q9684 -509 9708 -513Q9796 -530 9860 -530Q9991 -530 10045.5 -483.0Q10100 -436 10100 -327V-57Q10100 -34 10083.0 -17.0Q10066 0 10043 0H10006Q9982 0 9965.0 -16.5Q9948 -33 9947 -57V-68Q9947 -69 9946 -69Q9944 -69 9944 -68Q9881 10 9781 10ZM10269 -387Q10246 -387 10229.0 -403.5Q10212 -420 10212.0 -443.0Q10212 -466 10229.0 -483.0Q10246 -500 10269 -500H10309Q10317 -500 10317 -509V-633Q10317 -656 10334.0 -673.0Q10351 -690 10374 -690H10422Q10445 -690 10462.0 -673.0Q10479 -656 10479 -633V-509Q10479 -500 10488 -500H10586Q10609 -500 10625.5 -483.0Q10642 -466 10642.0 -443.0Q10642 -420 10625.5 -403.5Q10609 -387 10586 -387H10488Q10479 -387 10479 -378V-207Q10479 -144 10490.5 -127.0Q10502 -110 10542 -110Q10563 -110 10575 -112Q10597 -115 10614.0 -102.0Q10631 -89 10631 -68V-60Q10631 -35 10615.0 -16.0Q10599 3 10574 6Q10543 10 10502 10Q10400 10 10358.5 -33.5Q10317 -77 10317 -190V-378Q10317 -387 10309 -387ZM10866 0Q10843 0 10826.0 -17.0Q10809 -34 10809 -57V-463Q10809 -486 10826.0 -503.0Q10843 -520 10866 -520H10922Q10945 -520 10962.0 -503.0Q10979 -486 10979 -463V-57Q10979 -34 10962.0 -17.0Q10945 0 10922 0ZM10866 -620Q10843 -620 10826.0 -637.0Q10809 -654 10809 -677V-693Q10809 -716 10826.0 -733.0Q10843 -750 10866 -750H10922Q10945 -750 10962.0 -733.0Q10979 -716 10979 -693V-677Q10979 -654 10962.0 -637.0Q10945 -620 10922 -620ZM11447.5 -380.0Q11423 -417 11373.0 -417.0Q11323 -417 11298.5 -380.0Q11274 -343 11274.0 -260.0Q11274 -177 11298.5 -140.0Q11323 -103 11373.0 -103.0Q11423 -103 11447.5 -140.0Q11472 -177 11472.0 -260.0Q11472 -343 11447.5 -380.0ZM11566.0 -61.0Q11497 10 11373.0 10.0Q11249 10 11180.0 -61.0Q11111 -132 11111.0 -260.0Q11111 -388 11180.0 -459.0Q11249 -530 11373.0 -530.0Q11497 -530 11566.0 -459.0Q11635 -388 11635.0 -260.0Q11635 -132 11566.0 -61.0ZM11798 0Q11775 0 11758.5 -17.0Q11742 -34 11742 -57V-463Q11742 -486 11758.5 -503.0Q11775 -520 11798 -520H11839Q11863 -520 11879.5 -503.5Q11896 -487 11897 -463L11898 -455Q11898 -454 11899 -454L11901 -456Q11966 -530 12057.0 -530.0Q12148 -530 12188.0 -478.5Q12228 -427 12228 -303V-57Q12228 -34 12211.5 -17.0Q12195 0 12172 0H12128Q12105 0 12088.0 -17.0Q12071 -34 12071 -57V-298Q12071 -358 12055.0 -380.5Q12039 -403 11997 -403Q11962 -403 11932.5 -374.5Q11903 -346 11903 -313V-57Q11903 -34 11886.5 -17.0Q11870 0 11847 0ZM12442 0Q12419 0 12402.0 -17.0Q12385 -34 12385 -57V-133Q12385 -156 12402.0 -173.0Q12419 -190 12442 -190H12518Q12541 -190 12558.0 -173.0Q12575 -156 12575 -133V-57Q12575 -34 12558.0 -17.0Q12541 0 12518 0Z", "width": 12661}, "shadow": 44};
  var C = {
    red: "#C62935", night: "#151629", moon: "#F3ECD6", moonShade: "#D9CDAA",
    deep: "#07070f", hillFar: "#1B1D40", hillMid: "#121328", hillNear: "#090A15", horizon: "#363B72",
    warm: "#F6D58E", warm2: "#E9A75B", winOff: "#161936", ledBlue: "#6F7BD8", tower: "#2A2E5E"
  };
  var NS = "http://www.w3.org/2000/svg";
  var uid = 0;

  // ---- cronologia (ms); la comparteixen la imatge i el so ----
  function timeline(reduce) {
    if (reduce) return { reduce: true, moonIn: 200, lettersAt: 250, stagger: 25, letterDur: 380,
      flash: 1100, tagAt: 1400, tagDur: 500, star: -1, fadeAt: 2600, total: 3100 };
    return { reduce: false, hillsDur: 1500, moonRise: 400, moonFly: 1700, moonLand: 2650,
      lettersAt: 1750, stagger: 75, letterDur: 540, flash: 3050, tagAt: 3550, tagDur: 900,
      star: 4550, fadeAt: 6000, total: 6600 };
  }

  // ---- so: tot programat d'entrada amb Web Audio ----
  function tone(ctx, out, type, freq, at, dur, vol, attack, freqEnd) {
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, at);
    if (freqEnd) o.frequency.exponentialRampToValueAtTime(freqEnd, at + dur);
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(vol, at + (attack || 0.008));
    g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
    o.connect(g); g.connect(out);
    o.start(at); o.stop(at + dur + 0.05);
  }

  function scheduleSound(ctx, out, T, t0) {
    var s = function (ms) { return t0 + ms / 1000; };
    if (!T.reduce) {
      // nit: un acord greu i suau (Sol–Re) que s'encén amb el cel
      [98, 146.83].forEach(function (f) { tone(ctx, out, "triangle", f, s(0), 2.6, 0.10, 0.9); });
      // sortida de la lluna: una brillantor que puja
      tone(ctx, out, "sine", 520, s(T.moonRise), 1.3, 0.035, 0.5, 1040);
      // la lluna es posa sobre la «i»: «ting»
      tone(ctx, out, "sine", 1567.98, s(T.moonLand), 0.6, 0.09);
      tone(ctx, out, "sine", 2093, s(T.moonLand + 10), 0.45, 0.04);
      // cada lletra que toca terra: un blip pentatònic que puja
      var penta = [261.63, 293.66, 329.63, 392, 440, 523.25, 587.33, 659.25, 783.99];
      for (var i = 0; i < 9; i++) {
        tone(ctx, out, "square", penta[i], s(T.lettersAt + i * T.stagger + T.letterDur * 0.7), 0.07, 0.03);
      }
      // estel fugaç
      tone(ctx, out, "sine", 2400, s(T.star + 80), 0.4, 0.02, 0.02, 900);
    }
    // la melodia de la marca: Sol–Do–Mi–Sol–Do, ona quadrada amb eco triangular
    var notes = [[392.0, -360, 0.11], [523.25, -240, 0.11], [659.25, -120, 0.11], [783.99, 0, 0.16], [1046.5, 140, 0.9]];
    notes.forEach(function (n) {
      tone(ctx, out, "square", n[0], s(T.flash + n[1]), n[2], 0.11);
      tone(ctx, out, "triangle", n[0] / 2, s(T.flash + n[1]), n[2] + 0.05, 0.08);
    });
    tone(ctx, out, "triangle", 130.81, s(T.flash + 140), 1.4, 0.16, 0.01);   // baix (Do)
    tone(ctx, out, "triangle", 196.0, s(T.flash + 140), 1.2, 0.07, 0.01);    // quinta (Sol)
  }

  function el(name, attrs, parent) {
    var n = document.createElementNS(NS, name);
    for (var k in attrs) n.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(n);
    return n;
  }

  // ===== Barcelona de nit, en píxels =====
  // Al fons, Collserola amb el Tibidabo (temple i sínia) i la Torre de Collserola. Al mig, Montjuïc
  // (castell, Palau Nacional amb els feixos de llum i pins), la ciutat, la Sagrada Família i la Torre
  // Glòries. Davant, les façanes de l'Eixample amb finestres enceses.
  var P = 12; // mida del «píxel» de l'escena, en unitats SVG
  function sn(v) { return Math.round(v / P) * P; }
  function gauss(x, c, w) { var t = (x - c) / w; return Math.exp(-t * t); }
  function Rf(x, y, w, h) { return "M" + x + " " + y + "h" + w + "v" + h + "h" + (-w) + "Z"; }
  function R(x, y, w, h) { return Rf(sn(x), sn(y), Math.max(P, sn(w)), Math.max(P, sn(h))); }
  function rng(seed) { var s = seed; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
  // files de píxels centrades, de baix a dalt; cada fila és una amplada senar en píxels
  function stack(cx, y0, rows, p) {
    p = p || P;
    cx = Math.round((cx - p / 2) / p) * p + p / 2; y0 = Math.round(y0 / p) * p;
    var d = "";
    for (var i = 0; i < rows.length; i++) {
      if (rows[i] > 0) d += Rf(cx - rows[i] * p / 2, y0 - (i + 1) * p, rows[i] * p, p + 0.5);
    }
    return d;
  }
  function rep(n, w) { var a = []; for (var i = 0; i < n; i++) a.push(w); return a; }
  function odd(units, p) { return Math.max(1, 2 * Math.round((units / (p || P) - 1) / 2) + 1); }
  // torre de Gaudí: fust recte, punta parabòlica i pinacle
  function gaudi(cx, base, h, w, straight, finial, minW, p) {
    p = p || P;
    var rows = [], n = Math.round(h / p), i, t;
    for (i = 0; i < n; i++) {
      t = i / n;
      rows.push(Math.max(minW || 1, odd(t < straight ? w : w * Math.sqrt((1 - t) / (1 - straight)), p)));
    }
    return stack(cx, base, rows.concat(finial || []), p);
  }
  // mur en talús: trapezi esglaonat
  function trap(cx, yb, wb, wt, h) {
    var rows = [], n = Math.round(h / P);
    for (var i = 0; i < n; i++) rows.push(odd(wb + (wt - wb) * i / Math.max(1, n - 1)));
    return stack(cx, yb, rows);
  }
  function profile(x0, x1, fn) {
    var d = "M" + sn(x0) + " 9000", x;
    for (x = sn(x0); x <= x1; x += 4 * P) d += "V" + sn(fn(x + 2 * P)) + "H" + (x + 4 * P);
    return d + "V9000Z";
  }

  function buildCity(svg, el, W, X0, X1, id, C) {
    // Posicions segons l'angle real vist des del mar, davant de la Barceloneta i mirant al NO (79 unitats per grau):
    // castell de Montjuïc 267,5°, MNAC 274,3°, Sant Pere Màrtir 287,5°, Torre de Collserola 304,6°,
    // Tibidabo 308,2°, Sagrada Família 321,7° i Torre Glòries 333,6°.
    var K = 79, az = function (deg) { return W * 0.02 + (deg - 267.5) * K; };
    var xm = az(267.5), xn = az(274.3), xp = az(287.5), xt = az(304.6), xb = az(308.2), xs = az(321.7), xg = az(333.6);
    var defs = svg.querySelector("defs");
    var up = el("linearGradient", { id: id + "up", x1: 0, y1: 1, x2: 0, y2: 0 }, defs);
    el("stop", { offset: "0", "stop-color": C.warm, "stop-opacity": 0.2 }, up);
    el("stop", { offset: "0.7", "stop-color": C.warm, "stop-opacity": 0 }, up);
    var bm = el("linearGradient", { id: id + "beam", x1: 0, y1: 1, x2: 0, y2: 0 }, defs);
    el("stop", { offset: "0", "stop-color": C.moon, "stop-opacity": 0.2 }, bm);
    el("stop", { offset: "1", "stop-color": C.moon, "stop-opacity": 0 }, bm);
    var glowF = el("filter", { id: id + "lamp", x: "-300%", y: "-300%", width: "700%", height: "700%" }, defs);
    el("feGaussianBlur", { stdDeviation: "10", result: "b" }, glowF);
    var gm = el("feMerge", {}, glowF);
    el("feMergeNode", { in: "b" }, gm); el("feMergeNode", { in: "SourceGraphic" }, gm);

    var beacons = [], blinkers = [], glows = [];
    function beacon(parent, x, y) {
      beacons.push(el("rect", { x: x - 7, y: y - 7, width: 14, height: 14, fill: C.red, opacity: 0, filter: "url(#" + id + "lamp)" }, parent));
    }

    // ---------- fons: Collserola, el Tibidabo i la Torre de Collserola ----------
    var farG = el("g", {}, svg);
    // Collserola com a la silueta de referència: un arc llarg i suau que puja fins al cim del Tibidabo. La
    // Torre de Collserola, al vessant de l'esquerra, a unes 2,5 vegades la seva alçada del temple (vist des
    // del mar, el vector torre-temple és gairebé perpendicular a la visual).
    xt = xb - 1050;
    var ridge = function (x) {
      var d = (x - xb) / (x < xb ? 1650 : 1900);
      return 1235 - 250 * Math.exp(-d * d * 1.2) - 16 * gauss(x, xt, 220);
    };
    var dFar = profile(X0, X1, ridge), f6 = 6;
    var pb = sn(ridge(xb)) + P;
    // Temple del Sagrat Cor (píxel fi): cripta amb torretes, església amb pinacles, torre i estàtua
    var dTemple = stack(xb, pb, rep(8, 33), f6) + stack(xb - 90, pb - 48, [5, 5, 5, 5, 3, 1], f6) + stack(xb + 90, pb - 48, [5, 5, 5, 5, 3, 1], f6) +
      stack(xb, pb - 48, rep(12, 21), f6) + stack(xb - 54, pb - 120, [3, 1, 1, 1], f6) + stack(xb + 54, pb - 120, [3, 1, 1, 1], f6) +
      stack(xb - 30, pb - 120, [1, 1], f6) + stack(xb + 30, pb - 120, [1, 1], f6) +
      stack(xb, pb - 120, rep(14, 7).concat([5, 5, 5, 3, 3, 3, 1, 1, 1, 1, 1, 1, 1]), f6);
    dFar += dTemple;
    // al cim, a la dreta: la torre de comunicacions i l'Observatori Fabra, més avall
    var pr = sn(ridge(xb + 230)) + P, po = sn(ridge(xb + 640)) + P;
    dFar += Rf(xb + 224, pr - 230, 12, 240) + stack(xb + 230, pr - 230, [3, 3, 1, 1], f6) +
      stack(xb + 640, po, rep(7, 17), f6) + stack(xb + 664, po - 42, [9, 9, 7, 5, 3], f6);
    el("path", { d: dFar, fill: C.hillFar }, farG);
    el("path", { d: dTemple, fill: "url(#" + id + "up)" }, farG); // el temple, il·luminat de nit
    // Torre de Collserola: agulla, plataformes il·luminades, antena i llums d'abalisament
    // (més alta que el temple: la punta és a ~733 m d'altitud; l'estàtua del Tibidabo, a ~575 m)
    var pt = sn(ridge(xt)) + P, dT = "", dTL = "";
    dT += Rf(xt - 10, pt - 360, 20, 370) + Rf(xt - 4, pt - 470, 8, 112);
    for (var k = 0; k < 9; k++) {
      var pw = (k === 0 || k === 8) ? 72 : 92;
      dT += Rf(xt - pw / 2, pt - 300 + k * 12, pw, 8);
      if (k % 2 === 1) for (var lx = xt - pw / 2 + 7; lx < xt + pw / 2 - 4; lx += 18) dTL += Rf(lx, pt - 300 + k * 12 + 2, 5, 4);
    }
    el("path", { d: dT, fill: C.tower }, farG);
    var towerLights = el("path", { d: dTL, fill: C.moon, opacity: 0, "data-o": 0.8 }, farG);
    glows.push(towerLights);
    beacon(farG, xt, pt - 476); beacon(farG, xt, pt - 330); beacon(farG, xt, pt - 150);
    // la sínia del parc d'atraccions, a l'esquerra del temple
    var wh = { cx: xb - 200, cy: sn(ridge(xb - 200)) - 62, r: 54 };
    var wheel = el("g", { fill: "none", stroke: C.hillFar, "stroke-width": 9 }, farG);
    el("path", { d: "M" + (wh.cx - 36) + " " + (wh.cy + wh.r + 70) + "L" + wh.cx + " " + wh.cy + "L" + (wh.cx + 36) + " " + (wh.cy + wh.r + 70) }, wheel);
    var spin = el("g", {}, wheel);
    el("circle", { cx: wh.cx, cy: wh.cy, r: wh.r }, spin);
    for (var s = 0; s < 4; s++) {
      var an = s * Math.PI / 4;
      el("path", { d: "M" + (wh.cx - Math.cos(an) * wh.r) + " " + (wh.cy - Math.sin(an) * wh.r) + "L" +
        (wh.cx + Math.cos(an) * wh.r) + " " + (wh.cy + Math.sin(an) * wh.r), "stroke-width": 4 }, spin);
    }
    for (s = 0; s < 8; s++) {
      var a2 = s * Math.PI / 4;
      el("rect", { x: wh.cx + Math.cos(a2) * wh.r - 7, y: wh.cy + Math.sin(a2) * wh.r - 7, width: 14, height: 14, fill: C.hillFar, stroke: "none" }, spin);
    }
    spin.style.transformBox = "fill-box"; spin.style.transformOrigin = "50% 50%";

    // ---------- mig: Montjuïc, la ciutat, la Sagrada Família i la Torre Glòries ----------
    var midG = el("g", {}, svg);
    var mont = function (x) { return 1440 - 360 * gauss(x, xm, x < xm ? 430 : 1000); };
    var pm = sn(mont(xm)) + P, yn = sn(mont(xn)) + P;
    // feixos de llum de darrere el Palau Nacional
    var beamsG = el("g", { opacity: 0 }, midG), beams = [];
    var cxn = sn(xn - P / 2) + P / 2; // el centre exacte de la cúpula
    [-24, -12, 0, 12, 24].forEach(function (deg) {
      var g = el("g", { transform: "translate(" + cxn + " " + (yn - 120) + ")" }, beamsG);
      var b = el("path", { d: "M-5 0L5 0L36 -950L-36 -950Z", fill: "url(#" + id + "beam)", transform: "rotate(" + deg + ")" }, g);
      beams.push({ el: b, deg: deg });
    });
    var dMont = profile(X0, X1, mont);
    // Castell de Montjuïc, assegut sobre el seu turó de roca (terraplè fins al vessant)
    dMont += trap(xm, 1620, 900, 600, 1620 - pm + P) +
      trap(xm, pm, 552, 468, 96) + stack(xm, pm - 96, [41]) +
      stack(xm - 228, pm - 108, [3, 3, 1]) + stack(xm + 228, pm - 108, [3, 3, 1]) +
      stack(xm - 84, pm - 108, rep(3, 17)) + stack(xm + 60, pm - 108, rep(8, 5).concat([7]));
    var wx0 = sn(xm + 60 - P / 2) + P / 2;
    [-42, -18, 6, 30].forEach(function (dx) { dMont += Rf(wx0 + dx, sn(pm) - 228, P, P); });
    // Palau Nacional sobre les seves terrasses esglaonades (fins al peu de la muntanya)
    dMont += trap(xn, 1620, 780, 600, 1620 - (yn + 72) + P) + trap(xn, yn + 72, 552, 516, 36) + trap(xn, yn + 36, 516, 480, 36) +
      trap(xn, yn, 468, 444, 36) + stack(xn, yn - 36, rep(5, 35)) + stack(xn, yn - 96, rep(3, 23)) +
      stack(xn, yn - 132, [11, 11, 11, 11, 9, 9, 7, 5, 3, 1, 1, 1]) +
      stack(xn - 144, yn - 96, rep(9, 3).concat([1, 1])) + stack(xn + 144, yn - 96, rep(9, 3).concat([1, 1])) +
      stack(xn - 96, yn - 132, rep(5, 3).concat([1])) + stack(xn + 96, yn - 132, rep(5, 3).concat([1])) +
      stack(xn - 216, yn - 96, [5, 3, 1]) + stack(xn + 216, yn - 96, [5, 3, 1]);
    // pins pinyers
    [[-380, 1], [-250, 0], [300, 1], [860, 0], [960, 1], [1060, 0], [1300, 1], [1500, 0]].forEach(function (p) {
      var px = xm + p[0], py = sn(mont(px)) + 3 * P;
      dMont += stack(px, py, p[1] ? [1, 1, 1, 1, 1, 5, 9, 9, 7, 3] : [1, 1, 1, 1, 3, 7, 7, 5]);
    });
    el("path", { d: dMont, fill: C.hillMid }, midG);

    // la ciutat llunyana, amb finestretes
    var r = rng(17), dBand = "", dDots = "", x, h, bw;
    for (x = sn(xm + 420); x < X1; x += bw) {
      bw = (4 + Math.floor(r() * 10)) * P; h = (6 + Math.floor(r() * 9)) * P;
      dBand += Rf(x, 1452 - h, bw, h + 9000);
      if (x > -2800 && x < W + 2800) {
        for (var yy = 1452 - h + P; yy < 1452; yy += 2 * P) {
          for (var xx = x + P; xx < x + bw - P; xx += 2 * P) if (r() < 0.16) dDots += Rf(xx, yy, P, P);
        }
      }
    }
    el("path", { d: dBand, fill: C.hillMid }, midG);
    el("path", { d: dDots, fill: C.warm, opacity: 0.38 }, midG);

    // Sagrada Família (façana de la Passió a l'esquerra, del Naixement a la dreta): campanars fusiformes
    // gairebé tocant-se, les torres dels evangelistes, la de Maria i la de Jesús, la més alta
    var yb = 1452, q = 6, bell = [5, 5, 3, 1], hs = 0.82; // vista des del mar, més baixa que Montjuïc i el Tibidabo
    var dS = stack(xs, yb, rep(5, 35)) + stack(xs, yb - 60, [31, 25]);
    [-174, -126, 126, 174].forEach(function (dx) { dS += stack(xs + dx, yb - 84, [3, 3, 1, 1, 3, 1], q); });
    [[-288, 384], [-234, 432], [-180, 432], [-126, 384], [126, 372], [180, 420], [234, 420], [288, 372]].forEach(function (t) {
      dS += gaudi(xs + t[0], yb - 60, t[1] * hs, 42, 0.32, bell, 3, q);
    });
    dS += gaudi(xs - 78, yb - 84, 516 * hs, 66, 0.35, [7, 7, 5, 3], 5, q) + gaudi(xs + 78, yb - 84, 504 * hs, 66, 0.35, [7, 7, 5, 3], 5, q) +
      gaudi(xs - 42, yb - 84, 528 * hs, 54, 0.35, [3, 1], 3, q) + gaudi(xs, yb - 84, 664 * hs, 96, 0.35, [1, 1, 1, 1, 1], 3, q);
    el("path", { d: dS, fill: C.hillMid }, midG);
    el("path", { d: dS, fill: "url(#" + id + "up)" }, midG);
    // l'estrella de la torre de Maria i el llum de la torre de Jesús
    [[xs - 42 + 6, yb - 84 - 528 * hs - 24, 1], [xs + 6, yb - 84 - 664 * hs - 42, 0.7]].forEach(function (g) {
      glows.push(el("rect", { x: sn(g[0] - P), y: sn(g[1]), width: P, height: P, fill: C.moon, opacity: 0,
        filter: "url(#" + id + "lamp)", "data-o": g[2] }, midG));
    });
    // Torre Glòries, amb els seus llums de colors
    var dG = gaudi(xg, yb, 468, 136, 0.6, [1]), dL = [[], [], []];
    var gr = rng(5);
    for (var gy = yb - 432; gy < yb - 24; gy += 2 * P) {
      for (var gx = xg - 48; gx <= xg + 48; gx += 2 * P) {
        var v = gr(); if (v < 0.42) dL[v < 0.14 ? 0 : v < 0.3 ? 1 : 2].push(Rf(sn(gx - P / 2) + P / 2 - 6, gy, P, P));
      }
    }
    el("path", { d: dG, fill: C.hillMid }, midG);
    var ledG = el("g", { opacity: 0 }, midG);
    [C.red, C.ledBlue, C.moon].forEach(function (col, i) { el("path", { d: dL[i].join(""), fill: col, opacity: 0.7 }, ledG); });

    // ---------- davant: les façanes de l'Eixample ----------
    var nearG = el("g", {}, svg);
    var G = 1884, dF = "", dOff = "", lit = ["", "", ""], dShop = "", rb = rng(29), prevStreet = true;
    for (x = sn(-2700); x < W + 2700;) {
      var f = 5 + Math.floor(rb() * 3), c = 4 + Math.floor(rb() * 4), w = c * 36 + 24;
      var tp = G - 72 - f * 48 - 12;
      var street = rb() < 0.3;
      dF += Rf(x, tp + 12, w, G - tp + 400) + Rf(x - 12, tp, w + 24, 12);
      // terrat: casetó, dipòsit, xemeneies, antena i barana
      if (rb() < 0.55) dF += Rf(x + sn(rb() * (w - 60)), tp - 36, 48, 36);
      if (rb() < 0.35) { var tx = x + sn(rb() * (w - 48)); dF += Rf(tx, tp - 48, 36, 24) + Rf(tx + 2, tp - 24, 4, 24) + Rf(tx + 30, tp - 24, 4, 24); }
      for (var ch = 0, nch = Math.floor(rb() * 3); ch < nch; ch++) dF += Rf(x + sn(rb() * (w - 24)) + 6, tp - 24, 12, 24);
      if (rb() < 0.3) { var ax = x + sn(rb() * (w - 40)) + 4; dF += Rf(ax, tp - 96, 4, 96) + Rf(ax, tp - 84, 34, 3) + Rf(ax, tp - 66, 26, 3) + Rf(ax, tp - 50, 18, 3); }
      if (rb() < 0.4) { dF += Rf(x, tp - 15, w, 3); for (var bx = x; bx <= x + w - 4; bx += 12) dF += Rf(bx, tp - 15, 4, 15); }
      // torreta modernista al xamfrà
      if ((street || prevStreet) && rb() < 0.6) {
        var cx2 = street ? x + w - 36 : x + 36, th = (2 + Math.floor(rb() * 2)) * 48, cap = Math.floor(rb() * 3);
        dF += Rf(cx2 - 30, tp - th, 60, th + 12) + stack(cx2, tp - th, cap === 0 ? [5, 5, 3, 1, 1] : cap === 1 ? [5, 3, 3, 1, 1, 1, 1] : [7, 5, 7, 5, 3, 1]);
        for (var tf = 0; tf < th / 48; tf++) {
          var twy = tp - th + 18 + tf * 48;
          if (rb() < 0.5) lit[0] += Rf(cx2 - 6, twy, 12, 24); else dOff += Rf(cx2 - 6, twy, 12, 24);
        }
      }
      // finestres i balcons
      for (var fl = 0; fl < f; fl++) {
        for (var col = 0; col < c; col++) {
          var wx = x + 18 + col * 36, wy = tp + 24 + fl * 48, rv = rb();
          if (rv < 0.26) {
            if (rv < 0.012) blinkers.push(el("rect", { x: wx, y: wy, width: 12, height: 24, fill: C.warm, opacity: 0 }, nearG));
            else lit[rv < 0.15 ? 0 : rv < 0.22 ? 1 : 2] += Rf(wx, wy, 12, 24);
          } else dOff += Rf(wx, wy, 12, 24);
          dOff += Rf(wx - 4, wy + 24, 20, 3);
        }
      }
      // botigues de la planta baixa
      for (col = 0; col < c; col += 2) if (rb() < 0.45) dShop += Rf(x + 12 + col * 36, G - 60, 60, 36);
      prevStreet = street;
      x += w + (street ? 72 : 0);
    }
    dF += Rf(X0, G - 12, X1 - X0, 9000);
    var faces = el("path", { d: dF, fill: C.hillNear }, nearG);
    nearG.insertBefore(faces, nearG.firstChild);
    el("path", { d: dOff, fill: C.winOff }, nearG);
    var litEls = [[lit[0], C.warm, 0.85], [lit[1], C.moon, 0.7], [lit[2], C.warm2, 0.8], [dShop, C.warm, 0.5]].map(function (L) {
      var p = el("path", { d: L[0], fill: L[1], opacity: 0, "data-o": L[2] }, nearG);
      return p;
    });
    blinkers.forEach(function (b) { nearG.appendChild(b); });

    return {
      animate: function (A, T, reduce) {
        var E = "cubic-bezier(.2,.7,.2,1)";
        if (!reduce) {
          A(farG, [{ transform: "translateY(500px)" }, { transform: "translateY(0)" }], { duration: T.hillsDur, easing: E });
          A(midG, [{ transform: "translateY(600px)" }, { transform: "translateY(0)" }], { duration: T.hillsDur + 100, easing: E });
          A(nearG, [{ transform: "translateY(760px)" }, { transform: "translateY(0)" }], { duration: T.hillsDur + 200, easing: E });
          A(spin, [{ transform: "rotate(0deg)" }, { transform: "rotate(360deg)" }], { duration: 9000, easing: "linear", iterations: Infinity });
          // el ventall s'obre i es tanca en mirall: el feix central no es mou
          beams.forEach(function (b) {
            A(b.el, [{ transform: "rotate(" + (b.deg * 0.8) + "deg)" }, { transform: "rotate(" + (b.deg * 1.15) + "deg)" }],
              { duration: 3000, easing: "ease-in-out", iterations: Infinity, direction: "alternate" });
          });
        }
        var t0 = reduce ? 0 : 1300;
        A(beamsG, [{ opacity: 0 }, { opacity: 1 }], { duration: 900, delay: t0 + 300 });
        A(ledG, [{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: t0 + 200, easing: "steps(3)" });
        litEls.forEach(function (p, i) {
          A(p, [{ opacity: 0 }, { opacity: +p.getAttribute("data-o") }], { duration: 700, delay: t0 + i * 120, easing: "steps(4)" });
        });
        glows.forEach(function (g, i) {
          A(g, [{ opacity: 0 }, { opacity: +g.getAttribute("data-o") }], { duration: 300, delay: t0 + 500 + i * 300, easing: "steps(2)" });
        });
        beacons.forEach(function (b, i) {
          A(b, [{ opacity: 0, easing: "step-end" }, { opacity: 1, offset: 0.5, easing: "step-end" }, { opacity: 0 }],
            { duration: 1200 + i * 170, delay: (reduce ? 0 : 900) + i * 230, iterations: reduce ? 1 : Infinity });
        });
        blinkers.forEach(function (b, i) {
          A(b, [{ opacity: 0, easing: "step-end" }, { opacity: 0.9, offset: 0.35, easing: "step-end" }, { opacity: 0.9 }],
            { duration: 900, delay: t0 + 900 + (i * 397) % 3800, fill: "both" });
        });
      }
    };
  }

  function play(opts) {
    opts = opts || {};
    var reduce = opts.reducedMotion != null ? opts.reducedMotion :
      !!(global.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches);
    var T = timeline(reduce);
    var id = "ss" + (++uid);
    var host = opts.container || document.body;
    var root = document.createElement("div");
    root.setAttribute("role", "img");
    root.setAttribute("aria-label", "Sarri Soft. Powered by imagination.");
    root.style.cssText = "position:" + (host === document.body ? "fixed" : "absolute") +
      ";inset:0;z-index:9999;background:" + C.deep + ";overflow:hidden;cursor:default;" +
      "display:flex;align-items:center;justify-content:center";
    host.appendChild(root);

    var vb = DATA.viewBox, W = vb[2], H = vb[3], SH = DATA.shadow || 44;
    var box = (host === document.body ? { width: innerWidth, height: innerHeight } : host.getBoundingClientRect());
    var portrait = box.width < box.height;
    var padX = portrait ? 260 : 950, padTop = 900, padBot = 1650;
    var svg = el("svg", {
      viewBox: (vb[0] - padX) + " " + (vb[1] - padTop) + " " + (W + 2 * padX) + " " + (H + padTop + padBot),
      preserveAspectRatio: "xMidYMid meet",
      style: "position:absolute;inset:0;width:100%;height:100%;overflow:visible"
    }, root);

    // capa de pantalla CRT molt subtil (línies i vinyeta)
    var crt = document.createElement("div");
    crt.style.cssText = "position:absolute;inset:0;pointer-events:none;" +
      "background:repeating-linear-gradient(0deg,rgba(0,0,0,.07) 0 1px,transparent 1px 3px)," +
      "radial-gradient(ellipse at center,transparent 55%,rgba(0,0,0,.45) 100%)";
    root.appendChild(crt);

    var defs = el("defs", {}, svg);
    var glow = el("filter", { id: id + "glow", x: "-150%", y: "-150%", width: "400%", height: "400%" }, defs);
    el("feGaussianBlur", { stdDeviation: "30", result: "b" }, glow);
    var merge = el("feMerge", {}, glow);
    el("feMergeNode", { in: "b" }, merge); el("feMergeNode", { in: "SourceGraphic" }, merge);
    var soft = el("filter", { id: id + "soft", x: "-100%", y: "-100%", width: "300%", height: "300%" }, defs);
    el("feGaussianBlur", { stdDeviation: "90" }, soft);
    var hz = el("linearGradient", { id: id + "hz", x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
    el("stop", { offset: "0", "stop-color": C.horizon, "stop-opacity": 0 }, hz);
    el("stop", { offset: "1", "stop-color": C.horizon, "stop-opacity": 0.9 }, hz);
    var tail = el("linearGradient", { id: id + "tail", x1: 0, y1: 0, x2: 1, y2: 0 }, defs);
    el("stop", { offset: "0", "stop-color": C.moon, "stop-opacity": 0 }, tail);
    el("stop", { offset: "1", "stop-color": C.moon, "stop-opacity": 1 }, tail);

    var X0 = vb[0] - 6000, X1 = W + 6000;
    var bg = el("rect", { x: X0, y: vb[1] - 6000, width: X1 - X0, height: H + 15000, fill: C.night, opacity: 0 }, svg);
    var horizon = el("rect", { x: X0, y: 300, width: X1 - X0, height: 1000, fill: "url(#" + id + "hz)", opacity: 0 }, svg);

    // estrelles de píxel
    var stars = [], seed = 11;
    function rnd() { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; }
    for (var i = 0; i < 52; i++) {
      var sz = rnd() < 0.18 ? 26 : 14;
      stars.push(el("rect", {
        x: Math.round(vb[0] - padX * 1.8 + rnd() * (W + padX * 3.6)),
        y: Math.round(vb[1] - padTop * 1.2 + rnd() * (padTop + H + 700)),
        width: sz, height: sz, fill: C.moon, opacity: 0
      }, svg));
    }

    // estel fugaç
    var shoot = el("g", { opacity: 0 }, svg);
    el("rect", { x: -520, y: -6, width: 520, height: 12, rx: 6, fill: "url(#" + id + "tail)" }, shoot);
    el("rect", { x: -18, y: -12, width: 24, height: 24, fill: C.moon }, shoot);

    // la lluna (va darrere les muntanyes mentre surt)
    var M = DATA.parts.filter(function (p) { return p.kind === "moon"; })[0];
    var moonG = el("g", {}, svg);
    var halo = el("circle", { cx: M.cx, cy: M.cy, r: M.r * 2.6, fill: C.moon, opacity: 0, filter: "url(#" + id + "soft)" }, moonG);
    var moonShadow = el("path", { d: M.d, fill: C.deep, transform: "translate(" + SH + " " + SH + ")", opacity: 0 }, moonG);
    var moonBody = el("g", { filter: "url(#" + id + "glow)" }, moonG);
    el("path", { d: M.d, fill: C.moon }, moonBody);
    el("path", { d: M.craters, fill: C.moonShade }, moonBody);
    moonG.style.transformBox = "fill-box";
    moonG.style.transformOrigin = "50% 50%";
    moonG.style.opacity = 0;
    var ring = el("circle", { cx: M.cx, cy: M.cy, r: M.r, fill: "none", stroke: C.moon, "stroke-width": 9, opacity: 0 }, svg);
    ring.style.transformBox = "fill-box"; ring.style.transformOrigin = "50% 50%";

    // Barcelona de nit (vegeu intro/city.js)
    var city = buildCity(svg, el, W, X0, X1, id, C);

    // wordmark: cada lletra amb la seva ombra dura
    var word = el("g", {}, svg);
    var letters = [], esses = [];
    DATA.parts.forEach(function (p) {
      if (p.kind === "moon") return;
      var g = el("g", {}, word);
      var sh = el("path", { d: p.d, fill: C.deep, transform: "translate(" + SH + " " + SH + ")", opacity: 0 }, g);
      var face = el("path", { d: p.d, fill: C.moon }, g);
      g.style.transformBox = "fill-box";
      g.style.transformOrigin = "50% 100%";
      g.style.opacity = 0;
      var item = { g: g, sh: sh, face: face };
      letters.push(item);
      if (p.kind === "s") esses.push(item);
    });

    var tagScale = 0.24, tw = DATA.tagline.width * tagScale;
    var tag = el("g", {
      transform: "translate(" + (vb[0] + (W - tw) / 2) + " " + (vb[1] + H + 200 + 560 * tagScale) + ") scale(" + tagScale + ")"
    }, svg);
    var tagPath = el("path", { d: DATA.tagline.d, fill: C.moon }, tag);
    tagPath.style.clipPath = "inset(0 100% 0 0)";

    var sparkLayer = el("g", {}, svg);

    // ---- animacions (totes creades d'entrada: la intro és una sola línia de temps) ----
    var anims = [], timers = [], done = false, resolveP;
    var finished = new Promise(function (r) { resolveP = r; });
    function A(node, kf, o) {
      var a = node.animate(kf, Object.assign({ fill: "both", easing: "ease-out" }, o));
      anims.push(a); return a;
    }

    A(bg, [{ opacity: 0 }, { opacity: 1 }], { duration: 800 });
    A(horizon, [{ opacity: 0 }, { opacity: 1 }], { duration: 1600, delay: 200 });
    city.animate(A, T, reduce);
    stars.forEach(function (s, i) {
      A(s, [{ opacity: 0 }, { opacity: 0.9 }, { opacity: 0.3 }, { opacity: 0.8 }],
        { duration: 1400 + (i % 5) * 300, delay: 250 + (i % 13) * 80, easing: "steps(4)",
          iterations: reduce ? 1 : Infinity, direction: "alternate" });
    });

    if (reduce) {
      A(moonG, [{ opacity: 0 }, { opacity: 1 }], { duration: 400, delay: T.moonIn });
      A(moonShadow, [{ opacity: 0 }, { opacity: 1 }], { duration: 300, delay: T.moonIn + 200 });
    } else {
      // la lluna surt de darrere les serres, travessa el cel i es posa sobre la «i»
      // recorregut suau: una corba de Bézier cúbica des de darrere Collserola, en arc per sobre del
      // logotip, fins a la «i»; mostrejada en 60 punts amb una sola acceleració (sinus d'entrada i sortida)
      var total = T.moonLand - T.moonRise, N = 60, kf = [];
      var p0 = [W * 0.22, 1330], p1 = [W * 0.15, -950], p2 = [M.cx - 760, -1820], p3 = [M.cx, M.cy];
      for (var n = 0; n <= N; n++) {
        var u = 0.5 - 0.5 * Math.cos(Math.PI * n / N), v = 1 - u;
        var bx = v * v * v * p0[0] + 3 * v * v * u * p1[0] + 3 * v * u * u * p2[0] + u * u * u * p3[0];
        var by = v * v * v * p0[1] + 3 * v * v * u * p1[1] + 3 * v * u * u * p2[1] + u * u * u * p3[1];
        kf.push({ opacity: 1, offset: n / N,
          transform: "translate(" + (bx - M.cx).toFixed(1) + "px," + (by - M.cy).toFixed(1) + "px) scale(" + (1 + 1.6 * Math.pow(v, 1.4)).toFixed(3) + ")" });
      }
      A(moonG, kf, { duration: total, delay: T.moonRise, easing: "linear" });
      // en tocar la «i»: s'aixafa una mica, rebota i projecta l'ombra
      A(moonBody, [
        { transform: "scale(1,1)" }, { transform: "scale(1.14,.84)", offset: 0.3 },
        { transform: "scale(.94,1.06)", offset: 0.65 }, { transform: "scale(1,1)" }
      ], { duration: 320, delay: T.moonLand, easing: "ease-in-out", fill: "none" });
      moonBody.style.transformBox = "fill-box"; moonBody.style.transformOrigin = "50% 100%";
      A(halo, [{ opacity: 0 }, { opacity: 0.32, offset: 0.4 }, { opacity: 0.12 }],
        { duration: T.moonLand - T.moonRise + 400, delay: T.moonRise });
      A(moonShadow, [{ opacity: 0 }, { opacity: 1 }], { duration: 120, delay: T.moonLand + 60, easing: "steps(2)" });
      A(ring, [{ opacity: 0.85, transform: "scale(1)" }, { opacity: 0, transform: "scale(3.2)" }],
        { duration: 700, delay: T.moonLand, easing: "cubic-bezier(.1,.6,.3,1)", fill: "none" });
      ring.style.opacity = 0;
    }

    // les lletres salten una a una i, en tocar terra, deixen caure l'ombra
    letters.forEach(function (L, i) {
      var d = T.lettersAt + i * T.stagger;
      if (reduce) {
        A(L.g, [{ opacity: 0 }, { opacity: 1 }], { duration: T.letterDur, delay: d });
        A(L.sh, [{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: d + T.letterDur });
        return;
      }
      A(L.g, [
        { opacity: 0, transform: "translateY(340px) scale(.6,1.3)" },
        { opacity: 1, transform: "translateY(-100px) scale(1.05,.95)", offset: 0.45 },
        { opacity: 1, transform: "translateY(0) scale(1.14,.84)", offset: 0.7 },
        { opacity: 1, transform: "translateY(0) scale(1,1)" }
      ], { duration: T.letterDur, delay: d, easing: "cubic-bezier(.2,.8,.3,1)" });
      A(L.sh, [{ opacity: 0 }, { opacity: 1 }], { duration: 90, delay: d + T.letterDur * 0.7, easing: "steps(2)" });
    });

    // les dues S s'encenen en vermell amb la melodia, i esclata una pluja de píxels
    esses.forEach(function (L, i) {
      var at = T.flash + i * 140;
      A(L.face, [{ fill: C.moon }, { fill: "#ffffff", offset: 0.3 }, { fill: C.red }],
        { duration: 420, delay: at, easing: "steps(5)" });
      if (reduce) return;
      var bb = L.face.getBBox(), cx = bb.x + bb.width / 2, cy = bb.y + bb.height / 2;
      for (var k = 0; k < 10; k++) {
        var ang = (k / 10) * Math.PI * 2 + i * 0.3, dist = 560 + (k % 3) * 90;
        var px = el("rect", { x: cx - 18, y: cy - 18, width: 36, height: 36, fill: k % 2 ? C.red : C.moon, opacity: 0 }, sparkLayer);
        A(px, [
          { opacity: 1, transform: "translate(0,0) scale(1)" },
          { opacity: 0, transform: "translate(" + Math.cos(ang) * dist + "px," + Math.sin(ang) * dist + "px) scale(.4)" }
        ], { duration: 650, delay: at, easing: "steps(7)", fill: "forwards" });
      }
    });
    if (!reduce) {
      A(word, [{ transform: "translateY(0)" }, { transform: "translateY(-22px)" }, { transform: "translateY(0)" }],
        { duration: 260, delay: T.flash + 140, easing: "ease-in-out", fill: "none" });
      A(moonG, [{ transform: "translate(0,0)" }, { transform: "translate(0,-22px)" }, { transform: "translate(0,0)" }],
        { duration: 260, delay: T.flash + 140, easing: "ease-in-out", fill: "none", composite: "add" });
    }

    // l'eslògan s'escriu d'esquerra a dreta
    A(tagPath, [{ clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)" }],
      { duration: T.tagDur, delay: T.tagAt, easing: reduce ? "ease-out" : "steps(23)" });

    // estel fugaç
    if (T.star > 0) {
      var a0x = W * 0.92, a0y = vb[1] - 760, a1x = W * 0.48, a1y = vb[1] - 420;
      var rot = Math.atan2(a1y - a0y, a1x - a0x) * 180 / Math.PI + 180;
      A(shoot, [
        { opacity: 0, transform: "translate(" + a0x + "px," + a0y + "px) rotate(" + rot + "deg) scaleX(.3)" },
        { opacity: 1, offset: 0.2 },
        { opacity: 0, transform: "translate(" + a1x + "px," + a1y + "px) rotate(" + rot + "deg) scaleX(1)" }
      ], { duration: 650, delay: T.star, easing: "ease-in" });
    }

    // fosa a negre
    var fade = A(root, [{ opacity: 1 }, { opacity: 0 }], { duration: T.total - T.fadeAt, delay: T.fadeAt, easing: "ease-in" });

    // ---- so ----
    var audio = null, master = null;
    if (opts.sound !== false) {
      try {
        var AC = global.AudioContext || global.webkitAudioContext;
        if (AC) {
          audio = opts.audioContext || new AC();
          if (audio.state === "suspended") audio.resume();
          master = audio.createGain();
          master.gain.value = opts.volume != null ? opts.volume : 0.9;
          master.connect(audio.destination);
          scheduleSound(audio, master, T, audio.currentTime + 0.03);
        }
      } catch (e) { audio = null; }
    }

    function end(skipped) {
      anims.forEach(function (a) { try { a.cancel(); } catch (e) {} });
      root.remove();
      removeEventListener("keydown", skip);
      if (master) { try { master.disconnect(); } catch (e) {} }
      if (audio && !opts.audioContext) { try { audio.close(); } catch (e) {} }
      if (opts.onEnd) opts.onEnd({ skipped: !!skipped });
      resolveP({ skipped: !!skipped });
    }
    function finish(skipped) {
      if (done) return;
      done = true;
      timers.forEach(clearTimeout);
      if (!skipped) return end(false);
      if (master) master.gain.setTargetAtTime(0.0001, audio.currentTime, 0.04);
      anims.forEach(function (a) { if (a !== fade) a.pause(); });
      fade.cancel();
      root.animate([{ opacity: getComputedStyle(root).opacity }, { opacity: 0 }], { duration: 200, fill: "forwards" })
        .onfinish = function () { end(true); };
    }
    function skip(e) { if (e && e.repeat) return; finish(true); }

    if (!opts._capture) {
      fade.onfinish = function () { finish(false); };
      if (opts.skippable !== false) {
        timers.push(setTimeout(function () {
          addEventListener("keydown", skip);
          root.addEventListener("pointerdown", skip);
        }, 250));
      }
    }
    finished.skip = skip;
    finished.duration = T.total;
    return finished;
  }

  // Renderitza el so de la intro a un AudioBuffer (per exportar el vídeo amb so).
  function renderAudio(sampleRate, reduce) {
    var T = timeline(!!reduce), rate = sampleRate || 48000;
    var ctx = new OfflineAudioContext(2, Math.ceil(rate * (T.total / 1000 + 0.3)), rate);
    var out = ctx.createGain(); out.gain.value = 0.9; out.connect(ctx.destination);
    scheduleSound(ctx, out, T, 0.03);
    return ctx.startRendering();
  }

  global.SarriSoftIntro = { play: play, renderAudio: renderAudio, colors: C };
})(typeof window !== "undefined" ? window : this);
