'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {".git/COMMIT_EDITMSG": "d900109814f63fd30bae93ef942d3486",
".git/config": "9998db79c3d87fcefe551655351ae0b8",
".git/description": "a0a7c3fff21f2aea3cfa1d0316dd816c",
".git/HEAD": "cf7dd3ce51958c5f13fece957cc417fb",
".git/hooks/applypatch-msg.sample": "ce562e08d8098926a3862fc6e7905199",
".git/hooks/commit-msg.sample": "e0b5b08e209fa15f48d796e8976bc42b",
".git/hooks/fsmonitor-watchman.sample": "5c90c1740b0cacecb469934e16fe8cb6",
".git/hooks/post-update.sample": "2b7ea5cee3c49ff53d41e00785eb974c",
".git/hooks/pre-applypatch.sample": "054f9ffb8bfe04a599751cc757226dda",
".git/hooks/pre-commit.sample": "5029bfab85b1c39281aa9697379ea444",
".git/hooks/pre-merge-commit.sample": "39cb268e2a85d436b9eb6f47614c3cbc",
".git/hooks/pre-push.sample": "2c642152299a94e05ea26eae11993b13",
".git/hooks/pre-rebase.sample": "56e45f2bcbc8226d2b4200f7c46371bf",
".git/hooks/pre-receive.sample": "2ad18ec82c20af7b5926ed9cea6aeedd",
".git/hooks/prepare-commit-msg.sample": "2b5c047bdb474555e1787db32b2d2fc5",
".git/hooks/push-to-checkout.sample": "c7ab00c7784efeadad3ae9b228d4b4db",
".git/hooks/sendemail-validate.sample": "4d67df3a8d5c98cb8565c07e42be0b04",
".git/hooks/update.sample": "647ae13c682f7827c22f5fc08a03674e",
".git/index": "33f8af527086ad7fdf600b2bf9997416",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "5290fe44feb10f1f0ba00b520c1e4ea0",
".git/logs/refs/heads/main": "5290fe44feb10f1f0ba00b520c1e4ea0",
".git/objects/00/c4d5492d56a4c4c0c99add47cccde2efd831bc": "5d4f7a6c922d916d5dcc1ce45b12f6cb",
".git/objects/01/078925b9548234620604f95f62892750d30a6b": "451a522ede982cf3f43c84778e3c4181",
".git/objects/03/317b141bf975110da617fa2540f4a891c98f43": "40481960e46fd5783d4e33e198f4bee5",
".git/objects/06/aaa0bf09e535928c7bdfc9b331d72120750a80": "7628adf9e5ff480307036d38b882e821",
".git/objects/08/27c17254fd3959af211aaf91a82d3b9a804c2f": "360dc8df65dabbf4e7f858711c46cc09",
".git/objects/09/ab4d63d2e1e1f3078d9758417b3f2e6d9ae692": "453f89aa0e49da2c90107b273ef4693c",
".git/objects/0e/c85827bd365d66b9bb71f78f24c5d2b8af0891": "57f6fe766a4f59ceeabbc7608a02a1f3",
".git/objects/0e/db85131eae29af019daa8346e3b4cc438647ce": "45bd01ad3ecf802b1271e91fe2328e8e",
".git/objects/11/d55fe592887b3b24f734fd5be4f5f72f099243": "9d33d5cdcd378312771ba5d81963e4f6",
".git/objects/17/a41cf1d7f41e8188d889189124d14f8caac816": "b8246e95229d5c210c3d5b80db130662",
".git/objects/19/ac724f78294086a507146cbbab398004e1a7ce": "f66a468cd10f4338f2a427c7278c98e1",
".git/objects/19/eda6ef89395723ee0b03a8edfef4dc2222c816": "f25c53d9b14aa4160fa0df5bb80c5192",
".git/objects/1b/083660d13a7c811b2f7233dbdf28f58ca74990": "c13b35ab85e974b3b1c9e54c56ad0f2b",
".git/objects/21/1ff62d8d1778bff69a1b3a906b2ad1686564bc": "47f24d3fcc836ddf9fd0d2b3fc37af89",
".git/objects/27/0c10af00b3e820100404437ce06ce27a7ead06": "c8050511a26ed753e99e9bfd880d4a45",
".git/objects/2a/efc1d80715b0bd5023dda0814e950361ac2e35": "186638bb72ab4b353d413d012ef18485",
".git/objects/2e/041b3185bef455592a7af72949deaff9f8722b": "e8fb316eddeb410b155f5584bf3069b2",
".git/objects/33/700287a788576fc8de85e36a1beb72866b4980": "52c0b65c32a3a120b4185b130b1f7bc4",
".git/objects/39/72bcbbca6e2e590f23a54a3cef1694e03e2043": "bb2ea6adbd7bf5c91d972a79715f8162",
".git/objects/3a/8cda5335b4b2a108123194b84df133bac91b23": "1636ee51263ed072c69e4e3b8d14f339",
".git/objects/3a/c138cef7295feb645aa2b6b7f195fc7ee7fe47": "8826daf74b6630d4a483ef7a070bc55d",
".git/objects/3a/e1af0ea07f0803148f51e200154998575c6eec": "45e8009408c1d0446720796dd6166ce9",
".git/objects/3b/5c8fd71eadfb9db55c3122cde5661ad5a8569a": "2414245a394301c07ae752cbeab0f412",
".git/objects/41/3582113f12f4d37727a52404342b8c21540a79": "51b7757dd0bea6c56bb45f168338e4fe",
".git/objects/43/e6b5cdce05487925faef8635c063e16ded5576": "2b548f19743b0cfc4b0e5e855c145f8a",
".git/objects/44/970a0dce054b66c0b43e70175a4db9c4af388f": "b35fbe9e4d8a6f889c3ee3297959c1da",
".git/objects/4a/83097dde0c786856e69ebb3762e0a5b2a16040": "4c1cdf78ba3b4c46553a6d04532e1bf4",
".git/objects/4c/90ecbef166dec1f6df1a25883ccefb8f14d1c7": "3686e5145f17f388448a5a5e4cd69ac7",
".git/objects/4f/26130eb7bffd3c2dddd48e7c738b3b4a319d24": "5a99f8c8678673c7bd7827c8cef32227",
".git/objects/51/03e757c71f2abfd2269054a790f775ec61ffa4": "d437b77e41df8fcc0c0e99f143adc093",
".git/objects/51/4f2edbb2a656d08817e1864f305d432eb68df0": "eb207efc757d6c6956552a6a779e7125",
".git/objects/53/28b8728814c6103415b02c66be2601c9e16cf0": "bd5fbff2723a1e7a0f589d70e9cb21c0",
".git/objects/55/3b1bb5a15c0395f11c1bfb631f5b37429d7848": "c7a1eead8dc80ee0a23d133cfc4962bf",
".git/objects/57/97aa2eea7c2e93d8794a14d6ba4496c0ed5bee": "52b708c845f2990ab9642d2f4c83e05f",
".git/objects/5a/0cdd13502535a456624831cae030bfca9b8892": "42a04a29a25596de99bbd1e8e9814312",
".git/objects/5c/0b05a2c4357db8d90241f9a10ad615f00256e8": "a0639cb0407406e53f9b753cdb5ca388",
".git/objects/5c/4f368a66bfaa29a4edb5e80bb23a6e3ae56045": "03ad67051bf4cc6e20e929f897e42364",
".git/objects/5e/0e455365469e0861042eaeab43e464fbf3efd4": "842cc94598b9d589725e59b12098f374",
".git/objects/63/78f1025b47a12a57cd62318451197cdf52e99e": "4eada8b8118612e9e0a471d398180476",
".git/objects/65/c6a1a345cf9af33a083aabe1274b4fc437f73a": "29f035c4edd0a5f535daaac48bbaabad",
".git/objects/67/edc2a0b44b61faea0a5996907b7219dc835fd0": "42ef837fb7c3ff9e42d358f09f650a1b",
".git/objects/68/43fddc6aef172d5576ecce56160b1c73bc0f85": "2a91c358adf65703ab820ee54e7aff37",
".git/objects/69/5ca8addf191b2db95ecaabf8fd7a89214bd037": "4202e6463aead16d129aa9964a84cc89",
".git/objects/6b/565af6062abffa929ad5c35d55b5e97718c566": "b83a2579f59750ffcfeca536cfb93aba",
".git/objects/6b/9862a1351012dc0f337c9ee5067ed3dbfbb439": "85896cd5fba127825eb58df13dfac82b",
".git/objects/6f/7661bc79baa113f478e9a717e0c4959a3f3d27": "985be3a6935e9d31febd5205a9e04c4e",
".git/objects/74/400546a584b08c4f081542530b1800d86113df": "1a9ae9f84398e87f4580d9fa2d165a05",
".git/objects/78/83ef270e73091aea87e895b4556a3f4da53fa0": "ec2ce0689d5a2671f1d544b003523f55",
".git/objects/78/be83bca3ea1763fbf04e2adffcf71ea7d725a9": "15e1c9215e4d0b25c3eb4ccfe76789fd",
".git/objects/78/ef028f157a584cbbb115332f1a25a155c6eb77": "cdec203644f3d44043309c0fa4b1bc33",
".git/objects/7a/aca4178af84e84139fe6c9681cc8dd7d587af5": "4dd0ad5af56ab32d6f1ff0d8714abfa1",
".git/objects/7b/2dd0a8284e93cf3e8aa55e8ec252e0d7186b2f": "f98c2ee016dd93a53c1ecd0abe474f6f",
".git/objects/7c/3463b788d022128d17b29072564326f1fd8819": "37fee507a59e935fc85169a822943ba2",
".git/objects/85/63aed2175379d2e75ec05ec0373a302730b6ad": "997f96db42b2dde7c208b10d023a5a8e",
".git/objects/8b/4354292d243c66c9398e75e7d4838b40cca0ac": "f388f68bbd299abee13f8ba9c3f11b0f",
".git/objects/8b/c2f49adcb1d29405fdfc35d4370214273e6d30": "ac5f8739779281407b7c9bc885e52fec",
".git/objects/8c/c41443aa527748e46b22f0384c2ca45589c71e": "4b2c4faff82ffe6a45bbbe8d839f0f9e",
".git/objects/8e/21753cdb204192a414b235db41da6a8446c8b4": "1e467e19cabb5d3d38b8fe200c37479e",
".git/objects/90/dc8955111cc9a73ad5dea932666128d964257f": "b29c25c9d878d50d677b0907fc9c8fd5",
".git/objects/93/b363f37b4951e6c5b9e1932ed169c9928b1e90": "c8d74fb3083c0dc39be8cff78a1d4dd5",
".git/objects/9a/9eb520a83239ade68e63768561e7587360aace": "6904168bd3e2b0fdd67551f5efcf57be",
".git/objects/9e/8f18bcb7a905f31b775307169e26e1de3c9e78": "47cecb151372da53e3530b275d523992",
".git/objects/a5/5766a8a37241d69db06b5fc6ab170b9f5b0057": "5a4378462c958b0d511b489bf52f7f5d",
".git/objects/a6/bea01dfe8545c77d99664d13890b72abbcc8f5": "7118e007743f65715d96bfc1831e988f",
".git/objects/a7/3f4b23dde68ce5a05ce4c658ccd690c7f707ec": "ee275830276a88bac752feff80ed6470",
".git/objects/a9/1ef2596b15b1f83ecd9aad531d1e8ca4f80d2d": "fac090571f14317c3189af6fe15459ae",
".git/objects/a9/75f74e98560e8fac3a08573e8f5b24847720eb": "abea19537f93ed8679235504a6c229a5",
".git/objects/aa/ab9d4687acaa7e58f8b71aa394d3b1b87fef85": "803c94acd5cd4d52148b8dde612cb514",
".git/objects/ac/282b276f653a53104125b0f8a8af56aa229062": "a9ab09f933801b7d43cfa95c24296c37",
".git/objects/ad/ced61befd6b9d30829511317b07b72e66918a1": "37e7fcca73f0b6930673b256fac467ae",
".git/objects/af/112f875aa6650ed3f0e47badb3aa314755be38": "1f129d2bb4a7e0a26e91a27f258d7098",
".git/objects/b3/bb52df5c31ecf7bab36d6a9da2faf2c509553a": "fff1c73e9c9aee2a04ca59a22214bb6c",
".git/objects/b9/3e39bd49dfaf9e225bb598cd9644f833badd9a": "666b0d595ebbcc37f0c7b61220c18864",
".git/objects/bb/0f66e10d4836a8040f81d30500a1e6e589612f": "1f3d98045dd86a875ae747806f858362",
".git/objects/bd/b90dbfbc12b220e715b711a192ae795df314c1": "258b543d3875de60aa34ec66a2d15b60",
".git/objects/c2/068ef0f8e9a66fef2423e22ec92b2dd96f91fa": "c00ae58e58c7ec325f772a35592dbc4a",
".git/objects/c7/70d965d7bc823100b6a28e8a7870bec22fc2da": "7dd1d256b6987139cb9360b72577dc1e",
".git/objects/c8/3af99da428c63c1f82efdcd11c8d5297bddb04": "144ef6d9a8ff9a753d6e3b9573d5242f",
".git/objects/cd/1e9fc9ba142e84b51f4ac10179b6c26df8f6a6": "be2ab7dfab461eb8191e088668290802",
".git/objects/d3/5a89a3673c00008149053e8371289d2be233e8": "788489cb93f3a8b7f1f444c0bf2ae109",
".git/objects/d4/06ca72f7c4ca84494bf6c9dcd909f29f8c9245": "492656ecffef0b369d22d8d888421a20",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d5/349a5fe4d4dddbcf18c9eb845a44f73a0823d7": "8aea2bff32a501bba5aab25e17d23d55",
".git/objects/d6/28e21bf5bc799e9b700d5c425d098cf856053c": "4cdc8c4ba91b133acd608dedbc902a80",
".git/objects/d8/bbb357ca8346213cd6feb2a6c0154115f17ab0": "ecf39cc8cc4bc651dad57b025f93870b",
".git/objects/d9/5b1d3499b3b3d3989fa2a461151ba2abd92a07": "a072a09ac2efe43c8d49b7356317e52e",
".git/objects/da/86b3b0a6680311c9c7ae3460f90d0b4064fdac": "e158a3626819583d6f9740ec209de922",
".git/objects/db/617b2ea747543f642fe4dcd12a211b14dff55b": "f24a1018ff817bfa9620c272f6b2855a",
".git/objects/de/a9e82623cd11f03d9cfe004de2cae28dc19170": "4d05d86cd23b10708578affa40b0f8de",
".git/objects/e0/8fd4f54028396244da109f9061d7574c2edaec": "c4dcb97122a76b5e2f90cd34f35f135d",
".git/objects/e0/ccd0742ff195b6185d6e4f95da285722955eb7": "ccde06c725be76ab35ca0aba76839fb8",
".git/objects/e6/9de29bb2d1d6434b8b29ae775ad8c2e48c5391": "c70c34cbeefd40e7c0149b7a0c2c64c2",
".git/objects/e7/79068718b9801b809605b2bf3067121cce524c": "91a422249bfbe4f7d37b2098d8c645b7",
".git/objects/e7/ec8afdf2062adc0d874aeb850b6e97257b1c7c": "4d4a0a2c3c0bb76735842fd59ec617c7",
".git/objects/e8/2313893b5b5b6af3e7429f5b798666f1e0b097": "6dbb7e19c1509405f81d61fa1eed3398",
".git/objects/e9/94225c71c957162e2dcc06abe8295e482f93a2": "2eed33506ed70a5848a0b06f5b754f2c",
".git/objects/ea/580dd3c986f476d2c28254a536f3e588e4bebe": "770dc3debe4e6e4574c5eaee6a8cb0ba",
".git/objects/ec/8d3a0cee01572c3e0f3595d3036f3ce5696136": "403efc6ddfb55e9c263a0972c47363e9",
".git/objects/ee/1ab504e42359b17fce4d0d55f5c5935d2b1699": "5c6b9bf6d675e815dd8b7d66b7a28e23",
".git/objects/ee/55fcf6f002f441afa403d64e242c1dd2fc289f": "c04167167bcdd30642f89b219528475d",
".git/objects/f1/450c1891c4c0bdfcec9d2ac279cbc5056d3617": "89fa5a1291ea9f27d8d0b68201250ac3",
".git/objects/f3/3e0726c3581f96c51f862cf61120af36599a32": "afcaefd94c5f13d3da610e0defa27e50",
".git/objects/f3/68f1f4dfe9518f840449ebfa77d893bef0404f": "357e0156a067d30edc29b7f6811ce804",
".git/objects/f3/826ff8797023ed4e6357416248e89dbaf05ba9": "0f51f3d1e7a028742c407d278ae94095",
".git/objects/f5/72b90ef57ee79b82dd846c6871359a7cb10404": "e68f5265f0bb82d792ff536dcb99d803",
".git/objects/f6/e6c75d6f1151eeb165a90f04b4d99effa41e83": "95ea83d65d44e4c524c6d51286406ac8",
".git/objects/f7/a7fc87747a9ddabb3557d4a3f4140a7a1460b0": "feff80d4fe4f758f2e36bd0fd98cb697",
".git/objects/f9/4d802b32fcf595e124a5e43c505ab651e68a9e": "7d89036d74d8a6fdbed9f095ac2513a0",
".git/objects/fd/05cfbc927a4fedcbe4d6d4b62e2c1ed8918f26": "5675c69555d005a1a244cc8ba90a402c",
".git/objects/ff/33aa971b4b3ba87983fd301b91b539866c3702": "2062df7730c721dd7b4dcb1bf6436e1f",
".git/objects/ff/abd4e4dc04b061def91e30ca360989481ca32f": "8a43f6e9456722062db3d660f18674db",
".git/refs/heads/main": "b8c42ece65ddbb00f4682379743fb168",
"assets/AssetManifest.bin": "3a8a2677cdb78dd2b0979cd1d09b3925",
"assets/AssetManifest.bin.json": "19c7fff5a2f97f0954b35a3f2778d80d",
"assets/assets/fonts/IBMPlexSansArabic-Bold.ttf": "2e56c2f3563a1cd2b4264ecfca7d4f5a",
"assets/assets/fonts/IBMPlexSansArabic-Medium.ttf": "8ec2dc1fde6b217025b23890422f1e70",
"assets/assets/fonts/IBMPlexSansArabic-Regular.ttf": "f36223390481fdcdd0f763436b39c63a",
"assets/assets/fonts/IBMPlexSansArabic-SemiBold.ttf": "ab61f0dde312b4f0b8b11ada99026373",
"assets/assets/icon/app_icon.png": "0bf34b01fbe4fd7e8d14fd6cadf17a85",
"assets/assets/images/about/gen1.jpg": "ac3a35644ba509fa94898acd72c0568a",
"assets/assets/images/about/gen2.jpg": "1a8cafce72dd1576af197af899274581",
"assets/assets/images/about/gen3.jpg": "f413c1fa55c3d397adca6aec8710c965",
"assets/assets/images/about/gen4.jpg": "818d9bcbf19482eaa5ceb1d21aed55a6",
"assets/assets/images/certs/README.txt": "bf2c941fa9d7625e75436ea5c2134e82",
"assets/assets/images/intro/intro_a.png": "5b57eefcd6a2bea070d54350c4e0178c",
"assets/assets/images/intro/intro_company.png": "f93c91f45c438dc058627f36fba86a97",
"assets/assets/images/intro/intro_g.png": "76ec30c7d4bbce9a54553cd32dd99ab7",
"assets/assets/images/intro/intro_i.png": "1435d94d288dd3552b8eccdbc160c906",
"assets/assets/images/intro/intro_z.png": "d027a54b42e6c7b3c27a8cdaf25918cd",
"assets/assets/images/logo_full_maroon.png": "76ba768a67efb749a0aa0cbd8870fca4",
"assets/assets/images/logo_full_white.png": "4df219e25a285b7995b7b72e5b986ee4",
"assets/assets/images/logo_mark.png": "8aacad955545d38eb231af406230b04f",
"assets/assets/images/report_logo.png": "4aebcea5523f3c39b55bb537cd8df204",
"assets/assets/images/rooms_logo.png": "e337290a6d783af6f44120a8edd2dc08",
"assets/assets/images/season_gift.png": "bfef9b8d962f680d4a0a892598e1497e",
"assets/assets/images/season_lantern.png": "cd230d56574a2c9c9017e1526ccf6280",
"assets/assets/images/season_moon.png": "205f39e528cc83a88118a17c1042c5ad",
"assets/assets/images/season_mosque.png": "ab45adc473865557b1dcc4b25ac004dc",
"assets/assets/images/season_sheep.png": "09fce9daff68bc623302b26acd11ae0d",
"assets/assets/images/season_snowman.png": "22b585e58f8d3f7dc80c992cb6b2f710",
"assets/assets/images/season_sparkles.png": "4d53e11e71383809e7458abcac4301f6",
"assets/assets/images/season_star.png": "ec32de88b84b7607618b2f6f9f06ac11",
"assets/assets/images/season_tree.png": "ee0ccd251c416023781c4e9f402d4262",
"assets/assets/images/shortcut_ballot.png": "33ae2f1f1b638e9863d39e6862d767ff",
"assets/assets/images/shortcut_chat.png": "59446e8bef9a1d0759458a46fb052edc",
"assets/assets/images/shortcut_medal.png": "43bf8e0fc8ffec06de5ff898cae90b37",
"assets/assets/images/shortcut_megaphone.png": "0e3c1790ef05d4127e143a08a07dab87",
"assets/assets/images/shortcut_phone.png": "7b1148f13191f62a688b7c4f3ccd6722",
"assets/assets/images/shortcut_picture.png": "346482caac09be942645e72ab1a1dc34",
"assets/assets/images/shortcut_receipt.png": "e9897e30634f659f8a098e7dbf89b422",
"assets/assets/images/shortcut_trophy.png": "9fbdefa3b1837f40a693e22153c158e6",
"assets/assets/images/shortcut_vest.png": "ad3be2e3219cd5233749d6de9900fe14",
"assets/assets/sounds/birthday_music.mp3": "2ddcff9388769756e91c80fe026fa5fa",
"assets/assets/sounds/newyear_fireworks.mp3": "56c42f269aa79f66ba8c827f7b8dd78f",
"assets/assets/sounds/room_approved.mp3": "04bf07815fd41ee1418dabd992900d16",
"assets/assets/sounds/room_declined.mp3": "38671e2c520e851da29c153af40d4a94",
"assets/assets/sounds/room_new.mp3": "c1e45d24ba3269fa046318ddb26e1754",
"assets/assets/sounds/room_sent.mp3": "16a3adcd30c708096fe3cbea395ac095",
"assets/assets/sounds/room_soon.mp3": "1a77e5d126e6a1da95b8a1ba6aea0d63",
"assets/FontManifest.json": "4fb5f289c2362872ecadb0cd59bfd2f9",
"assets/fonts/MaterialIcons-Regular.otf": "a0705ea4476dce9199cc2b1e35fd7584",
"assets/NOTICES": "61f8f42817462981892e9992ea712063",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/wakelock_plus/assets/no_sleep.js": "74499cf34f37daae14b51e3a23cd9f7a",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
"book.html": "24b73ee553f2ce7438600f2813c00034",
"book.webmanifest": "ed077ff2e51630d4788324a646544513",
"canvaskit/canvaskit.js": "8331fe38e66b3a898c4f37648aaf7ee2",
"canvaskit/canvaskit.js.symbols": "a3c9f77715b642d0437d9c275caba91e",
"canvaskit/canvaskit.wasm": "9b6a7830bf26959b200594729d73538e",
"canvaskit/chromium/canvaskit.js": "a80c765aaa8af8645c9fb1aae53f9abf",
"canvaskit/chromium/canvaskit.js.symbols": "e2d09f0e434bc118bf67dae526737d07",
"canvaskit/chromium/canvaskit.wasm": "a726e3f75a84fcdf495a15817c63a35d",
"canvaskit/skwasm.js": "8060d46e9a4901ca9991edd3a26be4f0",
"canvaskit/skwasm.js.symbols": "3a4aadf4e8141f284bd524976b1d6bdc",
"canvaskit/skwasm.wasm": "7e5f3afdd3b0747a1fd4517cea239898",
"canvaskit/skwasm_heavy.js": "740d43a6b8240ef9e23eed8c48840da4",
"canvaskit/skwasm_heavy.js.symbols": "0755b4fb399918388d71b59ad390b055",
"canvaskit/skwasm_heavy.wasm": "b0be7910760d205ea4e011458df6ee01",
"favicon.png": "8a3cf439ab5e6e9d681811872ab62d20",
"flutter.js": "24bc71911b75b5f8135c949e27a2984e",
"flutter_bootstrap.js": "6da6922dbc38009fbe71f845e1c16fff",
"icons/book-192.png": "25ae0b5538e82f2a7229b00d3562d6a6",
"icons/book-512.png": "6d0f6bcd935d540789c796f53f58fad7",
"icons/book-maskable-512.png": "1d3af569cb7888c57378d8c1940905b1",
"icons/Icon-192.png": "831eb1d447774dd7fae24f3e2044ad59",
"icons/Icon-512.png": "14162e44a386b4c0ed4012f06afe6e40",
"icons/Icon-maskable-192.png": "831eb1d447774dd7fae24f3e2044ad59",
"icons/Icon-maskable-512.png": "14162e44a386b4c0ed4012f06afe6e40",
"icons/rooms-192.png": "629185b93dd72b594b11d77d76d77f56",
"icons/rooms-512.png": "dd95b4b69604e7efad79b060a76ce596",
"icons/rooms-maskable-512.png": "b6c59160e1a91bf6647eed7208d08c7c",
"index.html": "fff777ac48befcfdb9d40f12be2f9db3",
"/": "fff777ac48befcfdb9d40f12be2f9db3",
"main.dart.js": "e762070f6934b4277582e0cbf800bc4d",
"manifest.json": "596fb7c83d4a70037e9e07d5ddb4c647",
"offline_sw.js": "8d40303e9de34cc14f9dba7d10159164",
"privacy.html": "ad75b7a2f4276f237ebec89dbb1880a2",
"rooms.html": "47a24fb776254e0a6e2ed9cba0649ff1",
"rooms.webmanifest": "72036b5a5bc3ffbdd1a79d1022f04395",
"rooms_backup.js": "4e700b161c90c5ebb3eaf3e40eec6f24",
"version.json": "feb0470a12b9871f6ddf07a357df39fc"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
