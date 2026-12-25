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
".git/index": "458594a215845cbd0bb28131211841ba",
".git/info/exclude": "036208b4a1ab4a235d75c181e685e5a3",
".git/logs/HEAD": "9a382290ba039722beec0f362a96c787",
".git/logs/refs/heads/main": "9a382290ba039722beec0f362a96c787",
".git/objects/00/c4d5492d56a4c4c0c99add47cccde2efd831bc": "5d4f7a6c922d916d5dcc1ce45b12f6cb",
".git/objects/06/aaa0bf09e535928c7bdfc9b331d72120750a80": "7628adf9e5ff480307036d38b882e821",
".git/objects/08/27c17254fd3959af211aaf91a82d3b9a804c2f": "360dc8df65dabbf4e7f858711c46cc09",
".git/objects/0e/db85131eae29af019daa8346e3b4cc438647ce": "45bd01ad3ecf802b1271e91fe2328e8e",
".git/objects/19/eda6ef89395723ee0b03a8edfef4dc2222c816": "f25c53d9b14aa4160fa0df5bb80c5192",
".git/objects/21/1ff62d8d1778bff69a1b3a906b2ad1686564bc": "47f24d3fcc836ddf9fd0d2b3fc37af89",
".git/objects/32/80da43a57563dd03f64a5d7f798763186a17b6": "a84eb810d1eb402d792b33cbded66329",
".git/objects/33/700287a788576fc8de85e36a1beb72866b4980": "52c0b65c32a3a120b4185b130b1f7bc4",
".git/objects/3a/8cda5335b4b2a108123194b84df133bac91b23": "1636ee51263ed072c69e4e3b8d14f339",
".git/objects/3a/e1af0ea07f0803148f51e200154998575c6eec": "45e8009408c1d0446720796dd6166ce9",
".git/objects/41/056c82aa3db4341316e4b20ea71c39cac4e304": "3fd62f808c847ba9b54caf497144689e",
".git/objects/43/e6b5cdce05487925faef8635c063e16ded5576": "2b548f19743b0cfc4b0e5e855c145f8a",
".git/objects/46/a43e213f1cc0541914eb186f708b5d3c4cc7ae": "42c2095c5c42aeb4e3237def2dfdeb52",
".git/objects/4a/83097dde0c786856e69ebb3762e0a5b2a16040": "4c1cdf78ba3b4c46553a6d04532e1bf4",
".git/objects/4f/26130eb7bffd3c2dddd48e7c738b3b4a319d24": "5a99f8c8678673c7bd7827c8cef32227",
".git/objects/51/03e757c71f2abfd2269054a790f775ec61ffa4": "d437b77e41df8fcc0c0e99f143adc093",
".git/objects/51/4f2edbb2a656d08817e1864f305d432eb68df0": "eb207efc757d6c6956552a6a779e7125",
".git/objects/52/73e46deaf4a55c43043b4dd7c83d4ad6db9f83": "2dbbfe4b0eeebf68d5d5379242bcbd97",
".git/objects/53/28b8728814c6103415b02c66be2601c9e16cf0": "bd5fbff2723a1e7a0f589d70e9cb21c0",
".git/objects/55/2798248e28bd2864d1968d2a271b3fa53c8f2a": "8a50f2bb8fc75eddee91af53d04b3e30",
".git/objects/5a/0cdd13502535a456624831cae030bfca9b8892": "42a04a29a25596de99bbd1e8e9814312",
".git/objects/5d/cb8bae4451bc27d8857128c901f256eddb078b": "ca0e0caa44baff58b5816b4a37fb711f",
".git/objects/5e/0e455365469e0861042eaeab43e464fbf3efd4": "842cc94598b9d589725e59b12098f374",
".git/objects/67/8d3fae7e5e189687b52c5895a704097f8d41ac": "526cb54622b48e628faa47f5b8c0f48b",
".git/objects/67/edc2a0b44b61faea0a5996907b7219dc835fd0": "42ef837fb7c3ff9e42d358f09f650a1b",
".git/objects/68/43fddc6aef172d5576ecce56160b1c73bc0f85": "2a91c358adf65703ab820ee54e7aff37",
".git/objects/6a/2cdfaada4732aa92b04b21a6461333b6019052": "7106e6b931740781116ff968d0ccc56d",
".git/objects/6b/9862a1351012dc0f337c9ee5067ed3dbfbb439": "85896cd5fba127825eb58df13dfac82b",
".git/objects/6f/7661bc79baa113f478e9a717e0c4959a3f3d27": "985be3a6935e9d31febd5205a9e04c4e",
".git/objects/73/1e73e7a680b0d3c4f06ab92424c0675b552a8e": "fd1e1c6e4198af382e639d78ef9ccd66",
".git/objects/75/c70bf66ea9bb482307c5a6bdcca24bb21209ba": "718e6d2a35b7db7a6c0008fbac3aef58",
".git/objects/77/57f7093063270d95941f9a9e075a772daf7c8d": "0007f2bf1fe8eabdcb0b3ebcb2486bde",
".git/objects/78/ef028f157a584cbbb115332f1a25a155c6eb77": "cdec203644f3d44043309c0fa4b1bc33",
".git/objects/7a/aca4178af84e84139fe6c9681cc8dd7d587af5": "4dd0ad5af56ab32d6f1ff0d8714abfa1",
".git/objects/7b/3d6556b414c1aeadb45b4ffc6052b82d592103": "e171a477571b057c447943f78e2a3530",
".git/objects/7c/3463b788d022128d17b29072564326f1fd8819": "37fee507a59e935fc85169a822943ba2",
".git/objects/7d/9121dff4c96e14324edd4c237a41e16aef0b72": "1fd1311fa6e0bd7565a8b848dbbef8d4",
".git/objects/80/db0b50bd3bef717664e3051f5d1ed625283f88": "f7b9377150a09533b5375d85cc933fec",
".git/objects/85/63aed2175379d2e75ec05ec0373a302730b6ad": "997f96db42b2dde7c208b10d023a5a8e",
".git/objects/8c/c41443aa527748e46b22f0384c2ca45589c71e": "4b2c4faff82ffe6a45bbbe8d839f0f9e",
".git/objects/8e/21753cdb204192a414b235db41da6a8446c8b4": "1e467e19cabb5d3d38b8fe200c37479e",
".git/objects/90/dc8955111cc9a73ad5dea932666128d964257f": "b29c25c9d878d50d677b0907fc9c8fd5",
".git/objects/93/b363f37b4951e6c5b9e1932ed169c9928b1e90": "c8d74fb3083c0dc39be8cff78a1d4dd5",
".git/objects/9a/9eb520a83239ade68e63768561e7587360aace": "6904168bd3e2b0fdd67551f5efcf57be",
".git/objects/9e/8f18bcb7a905f31b775307169e26e1de3c9e78": "47cecb151372da53e3530b275d523992",
".git/objects/a6/bea01dfe8545c77d99664d13890b72abbcc8f5": "7118e007743f65715d96bfc1831e988f",
".git/objects/a7/3f4b23dde68ce5a05ce4c658ccd690c7f707ec": "ee275830276a88bac752feff80ed6470",
".git/objects/a9/1ef2596b15b1f83ecd9aad531d1e8ca4f80d2d": "fac090571f14317c3189af6fe15459ae",
".git/objects/ad/ced61befd6b9d30829511317b07b72e66918a1": "37e7fcca73f0b6930673b256fac467ae",
".git/objects/b9/3e39bd49dfaf9e225bb598cd9644f833badd9a": "666b0d595ebbcc37f0c7b61220c18864",
".git/objects/c0/7c705512551cc434c407a0cb69d4cf02db2d24": "41b1f9b8e351837b48f9853458cd3ad8",
".git/objects/c7/70d965d7bc823100b6a28e8a7870bec22fc2da": "7dd1d256b6987139cb9360b72577dc1e",
".git/objects/c8/3af99da428c63c1f82efdcd11c8d5297bddb04": "144ef6d9a8ff9a753d6e3b9573d5242f",
".git/objects/d4/3532a2348cc9c26053ddb5802f0e5d4b8abc05": "3dad9b209346b1723bb2cc68e7e42a44",
".git/objects/d9/5b1d3499b3b3d3989fa2a461151ba2abd92a07": "a072a09ac2efe43c8d49b7356317e52e",
".git/objects/e0/ccd0742ff195b6185d6e4f95da285722955eb7": "ccde06c725be76ab35ca0aba76839fb8",
".git/objects/e6/9de29bb2d1d6434b8b29ae775ad8c2e48c5391": "c70c34cbeefd40e7c0149b7a0c2c64c2",
".git/objects/e7/79068718b9801b809605b2bf3067121cce524c": "91a422249bfbe4f7d37b2098d8c645b7",
".git/objects/e8/2313893b5b5b6af3e7429f5b798666f1e0b097": "6dbb7e19c1509405f81d61fa1eed3398",
".git/objects/e9/94225c71c957162e2dcc06abe8295e482f93a2": "2eed33506ed70a5848a0b06f5b754f2c",
".git/objects/ec/74de8439f3b6cc36c1c0288df2008e06868caa": "bf8466bf6f5fa90313cbfe18fc00382f",
".git/objects/ec/8d3a0cee01572c3e0f3595d3036f3ce5696136": "403efc6ddfb55e9c263a0972c47363e9",
".git/objects/ee/1ab504e42359b17fce4d0d55f5c5935d2b1699": "5c6b9bf6d675e815dd8b7d66b7a28e23",
".git/objects/f1/450c1891c4c0bdfcec9d2ac279cbc5056d3617": "89fa5a1291ea9f27d8d0b68201250ac3",
".git/objects/f3/3e0726c3581f96c51f862cf61120af36599a32": "afcaefd94c5f13d3da610e0defa27e50",
".git/objects/f5/72b90ef57ee79b82dd846c6871359a7cb10404": "e68f5265f0bb82d792ff536dcb99d803",
".git/objects/f6/e6c75d6f1151eeb165a90f04b4d99effa41e83": "95ea83d65d44e4c524c6d51286406ac8",
".git/objects/f7/a7fc87747a9ddabb3557d4a3f4140a7a1460b0": "feff80d4fe4f758f2e36bd0fd98cb697",
".git/objects/f9/4d802b32fcf595e124a5e43c505ab651e68a9e": "7d89036d74d8a6fdbed9f095ac2513a0",
".git/objects/fd/05cfbc927a4fedcbe4d6d4b62e2c1ed8918f26": "5675c69555d005a1a244cc8ba90a402c",
".git/objects/ff/abd4e4dc04b061def91e30ca360989481ca32f": "8a43f6e9456722062db3d660f18674db",
".git/refs/heads/main": "bb6b7bdbac3724c2ea12c04094518986",
"assets/AssetManifest.bin": "8fd2dbedb88db52fb1407c55dc440c5d",
"assets/AssetManifest.bin.json": "23988b5a53d6679c38a0c50976a320df",
"assets/assets/fonts/IBMPlexSansArabic-Bold.ttf": "2e56c2f3563a1cd2b4264ecfca7d4f5a",
"assets/assets/fonts/IBMPlexSansArabic-Medium.ttf": "8ec2dc1fde6b217025b23890422f1e70",
"assets/assets/fonts/IBMPlexSansArabic-Regular.ttf": "f36223390481fdcdd0f763436b39c63a",
"assets/assets/fonts/IBMPlexSansArabic-SemiBold.ttf": "ab61f0dde312b4f0b8b11ada99026373",
"assets/assets/icon/app_icon.png": "0bf34b01fbe4fd7e8d14fd6cadf17a85",
"assets/assets/images/about/gen1.jpg": "ac3a35644ba509fa94898acd72c0568a",
"assets/assets/images/about/gen2.jpg": "1a8cafce72dd1576af197af899274581",
"assets/assets/images/about/gen3.jpg": "f413c1fa55c3d397adca6aec8710c965",
"assets/assets/images/about/gen4.jpg": "818d9bcbf19482eaa5ceb1d21aed55a6",
"assets/assets/images/intro/intro_a.png": "5b57eefcd6a2bea070d54350c4e0178c",
"assets/assets/images/intro/intro_company.png": "f93c91f45c438dc058627f36fba86a97",
"assets/assets/images/intro/intro_g.png": "76ec30c7d4bbce9a54553cd32dd99ab7",
"assets/assets/images/intro/intro_i.png": "1435d94d288dd3552b8eccdbc160c906",
"assets/assets/images/intro/intro_z.png": "d027a54b42e6c7b3c27a8cdaf25918cd",
"assets/assets/images/logo_full_maroon.png": "76ba768a67efb749a0aa0cbd8870fca4",
"assets/assets/images/logo_full_white.png": "4df219e25a285b7995b7b72e5b986ee4",
"assets/assets/images/logo_mark.png": "8aacad955545d38eb231af406230b04f",
"assets/assets/sounds/birthday_music.mp3": "2ddcff9388769756e91c80fe026fa5fa",
"assets/FontManifest.json": "4fb5f289c2362872ecadb0cd59bfd2f9",
"assets/fonts/MaterialIcons-Regular.otf": "36e581833dba8f2531eddf79805219a6",
"assets/NOTICES": "61f8f42817462981892e9992ea712063",
"assets/packages/cupertino_icons/assets/CupertinoIcons.ttf": "33b7d9392238c04c131b6ce224e13711",
"assets/packages/wakelock_plus/assets/no_sleep.js": "74499cf34f37daae14b51e3a23cd9f7a",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"assets/shaders/stretch_effect.frag": "40d68efbbf360632f614c731219e95f0",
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
"flutter_bootstrap.js": "325b919dcfc4a667c72c84301cbb7e6e",
"icons/Icon-192.png": "831eb1d447774dd7fae24f3e2044ad59",
"icons/Icon-512.png": "14162e44a386b4c0ed4012f06afe6e40",
"icons/Icon-maskable-192.png": "831eb1d447774dd7fae24f3e2044ad59",
"icons/Icon-maskable-512.png": "14162e44a386b4c0ed4012f06afe6e40",
"index.html": "a06a3908668419723d77355f6480d6f6",
"/": "a06a3908668419723d77355f6480d6f6",
"main.dart.js": "ebba5960e88e0b02d14cc349e4f71b4c",
"manifest.json": "596fb7c83d4a70037e9e07d5ddb4c647",
"version.json": "81516076df33fd2f417c4edb56b30b27"};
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
