const passageBase = "#v1/edition:eng-webbe/snapshot:83460d2f4114bde7d37211ef88b25d9df17c4f973880f6b40929bafa0494a5d4/";
const passages = {
  "Psalm 1:1-3": "r/segment:5f49274c218746a9a0ea249c8d809dfe/segment:20fb9ac72f8d4534a72f3b143496d6a2",
  "Psalm 3:3-6": "r/segment:5e40ba1d16ca45c58b3ca48ffc8ce4ec/segment:94d865bf1d514c5487c82509ce5fd4d1",
  "Psalm 4:3-8": "r/segment:41081efaad68499588aad6c1aa756074/segment:e30cd97bed6a4e53af9533386ebd4c69",
  "Psalm 5:1-3": "r/segment:9160598381054c50b640207e4ccd2f26/segment:86eda15512fd488f9b9c02fd1724ae6d",
  "Psalm 8:1-4": "r/segment:89262e12ad4e43dcac6c7402ff78de38/segment:e90755843cbc4818bef824e529b450e5",
  "Psalm 9:9-11": "r/segment:603a2761b0184580a1e71147ad5b0d1b/segment:f0d75537ab6e432c8cbe2eca8accee93",
  "Psalm 13:5-6": "r/segment:9f24f4c2fa8f4f41a184e12284ce4fc4/segment:d465f7a13ad545b28ddecae569a6025f",
  "Psalm 16:5-11": "r/segment:8a5bcab727aa432d8724f0175d38c4a9/segment:fb1967b0adac4a709e381215cd0f1a7d",
  "Psalm 18:1-3": "r/segment:0e592a6335d34d5186e6c38244aab7a3/segment:37cc71a1deb245c4801052b9057714d4",
  "Psalm 18:28-36": "r/segment:7f878413650a447ca02d72f81cadc65e/segment:cb3f9ce387b8453b8d7697ee5c0cb690",
  "Psalm 19:7-10": "r/segment:9f6bbebf975942e7806c1af30c129211/segment:4f4624a756254bd38e8ca2ca8dea822f",
  "Psalm 20:1-5": "r/segment:d501697fde3042739d3055e2f2c35576/segment:b27fba60018c404b93ebe5dca37c4494",
  "Psalm 23:1-6": "r/segment:c5b1626b8ff74c88b1af2821ec3123ee/segment:420b1c1ec55142728b9f18a3d8ce429e",
  "Psalm 25:4-10": "r/segment:0b73e61fa08c43bcb45ebb7436338223/segment:9047189ca4ff453c8de544537363a203",
  "Psalm 27:1-6": "r/segment:3fd4fe66d21044b398b178132834a454/segment:9f1ac36bef554fc7975436a8493be81c",
  "Psalm 28:6-9": "r/segment:40e984852b7d44ae91b95a71e0419be2/segment:c8e429dc3812417f8afd6bfa9389781f",
  "Psalm 29:10-11": "r/segment:109a934bab874dc69b0fecc790e62744/segment:732e0038b73348a99d30b4969e889f1c",
  "Psalm 30:1-5": "r/segment:60cda8486caf45babaac85b24cc0127d/segment:4d7e6266ce524ece9843b50cc4d8d1d9",
  "Psalm 31:19-24": "r/segment:c7145f8870a34db5b8cd704e40dc5823/segment:bb040c48389748ee921b50ca8e65feaa",
  "Psalm 32:1-7": "r/segment:a25e05e17e4c4cf397b2022f3da25149/segment:2f00aafd87f14e82afe173ee13b75179",
  "Psalm 33:18-22": "r/segment:6d4eca78b02a4fd3a11bd9f9af2500a8/segment:2886c2466262405eb6607d3cb06b5e5b",
  "Psalm 34:1-10": "r/segment:970acfe4710d49c0b879b482bfebb408/segment:350ba3d673ad4912bf446bb9ef0c946a",
  "Psalm 34:17-22": "r/segment:04a3a5e425be4e07aa764b965ed9a2bc/segment:2e7b8e17f847421f97320aa7af6e3253",
  "Psalm 36:5-9": "r/segment:44dfb71fe46a4eb894a3fb8df4094e6c/segment:59f636e444974ef68943e5d6bdeca511",
  "Psalm 37:3-7": "r/segment:6df0fd67d3ea475bbf0cfa308948e081/segment:5181d308830e470ba0f99513f5d36593",
  "Psalm 40:1-5": "r/segment:e000bcebc5714972bf5b15f16d2f6ffe/segment:cd6294bca4084aa4919057cbdd92300a",
  "Psalm 42:1-5": "r/segment:fc17b560a18a4f9b8123bf3530b6b453/segment:11ec3720f68b4a83b3015a3703bebe41",
  "Psalm 42:8-11": "r/segment:29840c0f81dd40aeb396958efb065e4f/segment:aa725aed694a47028914127b0a590e60",
  "Psalm 43:3-5": "r/segment:78e98b031ae34f189eed5640775011b1/segment:970324028ac34de384594a5139f80c4d",
  "Psalm 46:1-7": "r/segment:4073bcac1545466682046e1afc66e7ad/segment:f83a434b75f04c86839022967a042e72",
  "Psalm 46:8-11": "r/segment:7885f59ad0484a3c89a0dd8a6812606c/segment:3fac40231f354f83ac09b05b2f521c86",
  "Psalm 48:9-14": "r/segment:682d5b2922754860a7b17e4b82b88897/segment:d81b064326df42a1b4faecdc03caef77",
  "Psalm 51:10-13": "r/segment:af6dcc14b62842d4871b0074c9f9c3a7/segment:12ffb4b07a6b4680b3cb498f3bd42a7c",
  "Psalm 55:16-22": "r/segment:9498477a97c14347bb1b823063aeb659/segment:8630e04c6db44bee9a4667a8d4ea1ec1",
  "Psalm 56:3-4": "r/segment:f67ee12ba0a04dc78cb5569d8fbc7879/segment:be04a5ec75a346bdb44c2824711e4a1e",
  "Psalm 57:7-11": "r/segment:cbd0025be71544369f124b06676acea6/segment:dce75f0d472746e8a91ddcb22823d433",
  "Psalm 61:1-4": "r/segment:4ec1cb14e76144269ec01e7eb49adacc/segment:eb2ff75234f94465b3f9e82f81b3a099",
  "Psalm 62:1-8": "r/segment:1cdc9a63e7c3455093c1ccbe444b1995/segment:0603f39a3b7a45b583801d0a37b02d38",
  "Psalm 63:1-8": "r/segment:971b673108024759afb3597664c380fe/segment:7907b25b17834748ae5ddac2f6ae390f",
  "Psalm 65:9-13": "r/segment:202d867952fc4ac8aa239ce793b04fc2/segment:cb44f42f07a0497085c0d3890e46772c",
  "Psalm 66:16-20": "r/segment:35e0fb3f9c9944f6b4f42f78e8266dce/segment:7741273db6f743f8ba02fdcb9f7aaaa1",
  "Psalm 68:4-10": "r/segment:d06432ce2ab84a1d95d6bff8a56623c0/segment:4b5894e127b440c5a04187fab645474e",
  "Psalm 71:1-8": "r/segment:4dd7bd36e51140fb81a4dd96b7598a5a/segment:637288d080724aaca2aa67bf7e355a39",
  "Psalm 71:17-21": "r/segment:b851318278004f0996a502bb06db84a3/segment:02455ee5c8ce4a93970470b2d73ef4ef",
  "Psalm 73:23-28": "r/segment:5ec603f8222c458abbc5f5e5570958fd/segment:f7597839180649b787b9ba0483f989fc",
  "Psalm 77:11-15": "r/segment:c24094943aed4d859e46b78ee690702d/segment:9448d59a439249c9b1354aa62ce468fc",
  "Psalm 80:1-3": "r/segment:074069cba3124ccd8265639f0e51c1ab/segment:6fe9e34a66d84853b2562f4791d6cc06",
  "Psalm 84:1-7": "r/segment:7f38d944e5c942ea9d08ec36a692db95/segment:9505cd8e848b4c6e9cf03991f88f7903",
  "Psalm 85:7-13": "r/segment:0e4af2cf6a8248e49c8fe5aa78f97e4a/segment:31ca83aeccfa459492e517ec89d36f3d",
  "Psalm 86:11-13": "r/segment:63e27e3fde4443fa8eb4b26db4a0fe73/segment:865fc8e6588742c89ab068665518d332",
  "Psalm 90:1-2": "r/segment:33d664446d9a4fc2b1f432fff1c8e953/segment:867eac73330a438a9f1f6b81d5aded25",
  "Psalm 90:12-17": "r/segment:837318d60d1641718cc3683dcfd92536/segment:f0e9b98f4ebd4c5288dcf93333b8899d",
  "Psalm 91:1-6": "r/segment:43d4aaf3eb964ff99716a4f57309a26b/segment:3e25a900f0b54f73bb84a12aa1648651",
  "Psalm 91:9-16": "r/segment:d4077650b28347cbbf81defbb2e62e64/segment:3423b27b46bb42f08b46ca8f8d96a2fb",
  "Psalm 92:1-5": "r/segment:fe98950a48494066bfcd789bfa9f2a74/segment:b1168c9a9c3347b08cb10ac34999db58",
  "Psalm 94:17-19": "r/segment:c9270a121eff4bfdb588732d09a987a5/segment:9e170b5d33e84475b5c04bc8fdd66bfd",
  "Psalm 95:1-7": "r/segment:308caf7e1f3a49de8522ddd822b0b06b/segment:5970100dc5b54bc9bbc17561ab2bc397",
  "Psalm 96:1-6": "r/segment:619e9cf0f4a34e64ac768a744d090fa7/segment:8571d201d11e4354b08a5e3aa50e3854",
  "Psalm 97:10-12": "r/segment:5ce68082fe09474b8224efa8e309664a/segment:ad36afd415fd43b4b89cef9c85af24b7",
  "Psalm 98:1-3": "r/segment:84621cc2bc3e42669b155429951346a6/segment:a73e356fe57e4568adf65c9eb83ab894",
  "Psalm 100:1-5": "r/segment:d25b40e6736f4dc89dcebe3c970f9d50/segment:e45684db4650463eb1576d0e68ddcfa1",
  "Psalm 101:1-3": "r/segment:9ca2511cf513460dad829535a9443310/segment:1df3f6dfb3094881aae7a176b4a039ae",
  "Psalm 103:1-5": "r/segment:c5ed363be7c8465b852c2f3258719352/segment:4870b004dacb48d9a3de626259c4c38b",
  "Psalm 103:8-14": "r/segment:ee6cee4304d24187b9d608121d43d715/segment:d9452524b5514ce78643e33661c5bbfa",
  "Psalm 103:17-22": "r/segment:9c105744227247d58d522bd95f5ca323/segment:b4cbed4aa28c42cabe96b90d5cac354e",
  "Psalm 104:1-4": "r/segment:7415c3d167734513a7b3f6e8d98357b8/segment:da4d3d7fc9a542e1b8c720c344d91813",
  "Psalm 104:24-30": "r/segment:f3d6e7498b8c4795a159c5190c91e2a9/segment:29c90f1f9c954dbeb535f144012beb7d",
  "Psalm 105:1-5": "r/segment:c0bfbd010abb44db90e6e414ce84975f/segment:cd1444c91515474f9c524fe1f0877b6a",
  "Psalm 107:1-9": "r/segment:def3bfbd2bf84b569a73ee4a352bf9f2/segment:8edeaf7c440a4103914edc9d1458cd5c",
  "Psalm 108:1-6": "r/segment:254c5e8739a44226b409194c123ba31f/segment:e7745a8838d84b03ae5ab25f749f5a92",
  "Psalm 111:1-5": "r/segment:5d681f6a73db40cbbbf30978fb1a973a/segment:58ebd30ef2464c93bc7e714eb88a9a7a",
  "Psalm 112:1-9": "r/segment:3977c7fe8f6f43c5995d69cc1a8d379e/segment:a4ae37d9989744ee9adbb15ed572d8ec",
  "Psalm 113:1-9": "r/segment:8ebcfff583704b20a67db7c57da2b58c/segment:d42386197ff749929df05aea9ceeaa88",
  "Psalm 115:9-15": "r/segment:c12f55aec20d4357b136977070969fe4/segment:44c972812ac741cdaa56c28944546928",
  "Psalm 116:1-9": "r/segment:feb97f6e965c4d3e9c5cfab4f3bbf03b/segment:92303cd3ae58460bb33d5af7b09fcffb",
  "Psalm 116:12-19": "r/segment:48205acac7c14fe3af75cb4910675d84/segment:1a72b29306a84f89a755a5c07ae1f9c8",
  "Psalm 117:1-2": "r/segment:299042681f8c47f5bb0496fd4e742824/segment:8cf19e5bef2149d695861dec830c7755",
  "Psalm 118:14-24": "r/segment:37a5ad1c37d744dfaff967db95277866/segment:2031f2f0f7e34361ae6787ec0edf9ccc",
  "Psalm 119:9-16": "r/segment:ffc7829791d04fa0a5d9c93ec074f4c3/segment:a018153428614542b1ec22df86c76cd1",
  "Psalm 119:33-40": "r/segment:cfa86d5e54674e36a52d2a5290c2d147/segment:346efce901d54f1e82bbc948d22f739d",
  "Psalm 119:49-56": "r/segment:ffd9d64f2df44121ba16c05373c37dc9/segment:69dd5c9e4ffb435ab966caadefc939fa",
  "Psalm 119:57-64": "r/segment:5b990bffd88c42338367255872a9d9ea/segment:498d62bc908748bea9ae56487cbb944a",
  "Psalm 119:89-96": "r/segment:1e2ab395c0114bf1b558ae0dc609f77c/segment:89b666e884bf45f0a9a7fcf96dad8fdd",
  "Psalm 119:97-105": "r/segment:9446d883e2174124a3e93a2340ba1a19/segment:ea78d917dddb4e48beb0fa935b2d311f",
  "Psalm 121:1-8": "r/segment:1a0624ac9685440397da608eebd3cea0/segment:f4b5f97442224f7ca48cb67d3b4397a9",
  "Psalm 122:6-9": "r/segment:a07fae7e792946c48eba4895ab142d08/segment:fabac7d99aef4267a8476a5c03d88e88",
  "Psalm 124:6-8": "r/segment:d8c86c0d01214fa799a92f7c4e51b775/segment:2b30cbcb550145dcaf5174e9aa7f7a4f",
  "Psalm 125:1-5": "r/segment:496967ffad824f3b8a30331c4dd27318/segment:97fe3f75bd91483db125abc06076ac1e",
  "Psalm 126:1-6": "r/segment:cf836ce470f04bca9aee043425bdf807/segment:6d637b6354144edd94ba5c76e7d665eb",
  "Psalm 130:1-8": "r/segment:ad605f7a1e3a4eafbe0a536537b586de/segment:3bd5e540392242ce9580b5563b7a9b97",
  "Psalm 131:1-3": "r/segment:08f6ef23fa12490cbedd6efd6eeab699/segment:6e4e9c3cf5e24afa8021c1005a6fa7df",
  "Psalm 132:13-18": "r/segment:d94eb95fdd3449b7a594b1171b76c63e/segment:dacb64c3684d4d2c858157f01c84c24e",
  "Psalm 133:1-3": "r/segment:4e4f7e120ada440d8abb1fc6450c76e2/segment:ce3273efdf48410099296cd3ae59df30",
  "Psalm 134:1-3": "r/segment:e414eaa78a3e449aaee02977c17ac404/segment:243155e8908140d58b8f708fa921d568",
  "Psalm 138:1-8": "r/segment:6a9ab93a9f674f2a89bd9b1b8fe34be0/segment:be275c262b904727968d740c95745141",
  "Psalm 139:1-10": "r/segment:34219cd190064683b428d29a2d89053d/segment:a57b6fadc5e54c09929fdddf4b3e13bc",
  "Psalm 139:13-18": "r/segment:34f43d88a4af41e49ecff9712babb1a4/segment:51b1a3543574446094c8ad594e8af063",
  "Psalm 143:5-12": "r/segment:770138f06da94a85a8d5c190fbcafa2d/segment:dfd871d018bd421ea2ba2d4a50061b4e",
  "Psalm 145:8-13": "r/segment:3992e2677e304b128f852e9b146f5f43/segment:d8b8f4e26da149278beb597dd43f496e",
  "Psalm 146:5-10": "r/segment:4034dda5a60c4cc4891a48d0d5de770f/segment:fb81dcc96da4435ca866de93afc54f95",
  "Isaiah 9:2-7": "r/segment:0cbb8af33d86410b87ffc71378fffd64/segment:fb6cb446e97644e88f0f2078ac5e31db",
  "Isaiah 11:1-9": "r/segment:af26584595184f7d8bc656e7e0d59e65/segment:c915034d73a14fc88ab09c3790cc5594",
  "Isaiah 12:1-6": "r/segment:1f634c6a93fe4fb6816745aa5ccc3d2b/segment:dc2a0c848a7345d19ad2806e2ac9a6cc",
  "Isaiah 25:1-9": "r/segment:b1de05f11f4145f1a3b448c3379feaee/segment:7e2e89584cf044f7ac76f7238c1e8f4a",
  "Isaiah 26:3-9": "r/segment:7547c2be55334a298761e955849bf83a/segment:65e60718f9154e4db3fc14927c7bb39f",
  "Isaiah 30:18-21": "r/segment:cd4eaeb2e02d4f658d2a0837dba855c5/segment:06cdceb511aa4b4c84e378f95f0fca37",
  "Isaiah 32:1-2": "r/segment:74287a4fa2d646aca855cefa41b9ba74/segment:66f90dc1244e40deb8b083052f6244bc",
  "Isaiah 33:17-22": "r/segment:5ed506d3fc7d4538b1dbdbc80b437ef0/segment:ed94d266651547f8a9a62139a1b4952b",
  "Isaiah 35:1-10": "r/segment:850546e2e1be4ef48650edf4a9de16fd/segment:5c72a546a5554f02865fd1f5805830d9",
  "Isaiah 40:1-5": "r/segment:321a2de6f3174bb1b4df179949fabad1/segment:41af31cceb01454fbbb4eecfef22267b",
  "Isaiah 40:9-11": "r/segment:5b0132a80e2a4affaac1f6ed2aeeb8bc/segment:c613b2ac04914a04b26cf2fbae712a2f",
  "Isaiah 40:28-31": "r/segment:ac483ef914da4a8e862e8f10ac373ea2/segment:96f4e7c1c60748ba9848f4c32395d372",
  "Isaiah 41:8-13": "r/segment:7c5b9735f22648e793e645b4b1be0994/segment:61a2d4673f3144ab9b3aa2e6eeb3d20e",
  "Isaiah 41:17-20": "r/segment:b9b383353374414e883f56efec145818/segment:39f1e9bcb2284f0797a29fe12d9f98eb",
  "Isaiah 42:5-9": "r/segment:196ee3d0b0e34a0d8349bdd70e923048/segment:4ad3fd79501444c692c574b163e4ab10",
  "Isaiah 43:1-7": "r/segment:4341ea5b95374f69b1efe965890bf013/segment:a5b6e68e3f04433280893085b2e0c781",
  "Isaiah 43:16-21": "r/segment:a8645b1312b5441e8b45c04f7791a7da/segment:4ce8d94fa39c4d4ca2413dd1f2f419ac",
  "Isaiah 44:1-5": "r/segment:3f98c96b50a749cb9706d58386e0da9f/segment:9f76214dea124d1aa05b8ee76520d0f0",
  "Isaiah 44:21-23": "r/segment:7ea2d2ee1388419ca9007e5e00fede10/segment:ba316c3dd9fe4d66a5c6ec5abd795321",
  "Isaiah 45:22-25": "r/segment:6ff1d132315b4ba08ba4accf54099376/segment:c8037ac7547944c9aa212e11bd88c9b3",
  "Isaiah 49:13-16": "r/segment:09275267718e4352bc13f894839182b4/segment:ffcb3366f6f646f4954fb92c1ed58e30",
  "Isaiah 51:3-6": "r/segment:411845a64e1d4eeea3a8be2e06e5c1ec/segment:422adb8798aa47b5a98ab15a808959a3",
  "Isaiah 51:11-16": "r/segment:27ce913b623e4706bb51705434f13ea9/segment:c06b7e150ede4b46bd2263909ad3769c",
  "Isaiah 52:7-10": "r/segment:90658b286eb8447aa289d0a9aa3409ac/segment:37bd7c51bcd64fbba706bafd2bb83d3d",
  "Isaiah 54:4-10": "r/segment:e8166d01293c4d6c8faee52c66af0411/segment:93c98b14517f42bc8708fcb0ef348e62",
  "Isaiah 55:1-7": "r/segment:cf4ffc08aeaf41ec9b0064963921cf79/segment:c281e722f8f647fc9beba311999eadae",
  "Isaiah 55:8-13": "r/segment:12b6c9740f5142908d08783cdec8e6ac/segment:0cb19a34a51d4191a632874c5c428e13",
  "Isaiah 57:14-19": "r/segment:f80d3fef750c4e0faf12ed4985b0b159/segment:ca8b5f84e8d44816abb1f45fb9150352",
  "Isaiah 58:6-12": "r/segment:00fd289921824cd7a177e8ecac363983/segment:cbc0a0d20b314bdc9c727c4a17c491d1",
  "Isaiah 60:1-5": "r/segment:cce0c885fae840e681490917476f08c0/segment:82a4648303944634aa997f6aa14cea58",
  "Isaiah 60:18-22": "r/segment:60b334debd954bc7bc1037cd5f7f8b1c/segment:21a839a79d3d49ad944fe386a018d9c9",
  "Isaiah 61:1-4": "r/segment:e57e2190f50240bb83c1b0508e15350b/segment:eb61d45762ac467aaa0c3e4d53390ac9",
  "Isaiah 61:10-11": "r/segment:0188cbfc412d4c04b2900d1519d4e2ec/segment:69652a8c03e94145862f2ee77f14ec07",
  "Isaiah 62:1-5": "r/segment:906de3460c50451a88c730dd4f2d5088/segment:ad89e8f2dd734e01a5fc88f018c70be9",
  "Isaiah 63:7-9": "r/segment:d71d19e087e741278ec187ee6cbfd2eb/segment:669a58b40baf4f7cbe3e4937a1ca6753",
  "Isaiah 65:17-19": "r/segment:da9b4ffcfa204ab7b189b2789add90fb/segment:e4fd4b3010164f9b80a86f1eab8cbdcd",
  "Isaiah 65:20-25": "r/segment:eaac26bd5a1644588f96310ed4fee806/segment:aa674583ca9947958b3103d702b1a02e",
  "Isaiah 66:12-14": "r/segment:e4d8ae7339a74335a5f3c9a727c3aedb/segment:c553cd93712a4a5aa9fced803728866e",
  "Isaiah 66:18-23": "r/segment:fb361b0a4f9245ec92ec92e0d6b8808e/segment:c5650dfb3e884eaf9a4d40bebde6d684",
  "Matthew 4:23-25": "r/segment:02e6c94bb33c4a24bace87936a3c37b6/segment:eabacdceeae543a7abe79e4c9cfef176",
  "Matthew 5:1-12": "r/segment:2392d00991c34a2b98aa9ce653622af3/segment:00dd412754244c1c94c5481c08c561e2",
  "Matthew 5:13-16": "r/segment:fef97f579e444869a6718b601955b417/segment:d25b6709c6544b5ba1f68f2474c0c825",
  "Matthew 5:38-48": "r/segment:fec341438f96427d8b176f2be2a61302/segment:941c3b3c4ef54467a27f46bdc296925e",
  "Matthew 6:5-13": "r/segment:23c3fa26a3244d6b8ac978a732b01ae6/segment:988cd2d276074495b7d1004be3eb2861",
  "Matthew 6:19-24": "r/segment:c87dca39b76a430ca9794d9f8b76bb9c/segment:7327b72ed0f146c3819500f1079f15af",
  "Matthew 6:25-34": "r/segment:531382ba542646b6a89e5de4f4dc8561/segment:4477a31752e14788a09cc57cb662e830",
  "Matthew 7:7-11": "r/segment:f4cc168304d0415ebe1a7b4e0c5b32cf/segment:e41217925f1a4efa9d2344d0a70b5810",
  "Matthew 7:24-29": "r/segment:069b583a923a482e880fc5c0b0796555/segment:fc6da80a98154fdd802419a1df00d379",
  "Matthew 8:1-4": "r/segment:609603125a684848a69556464761f7de/segment:fe773b33277f4513b946d47b9d87ec60",
  "Matthew 8:5-13": "r/segment:862094799e6d4992ba9837250afd96e0/segment:50e8aae9b03543eb847aef0c5cdcf96a",
  "Matthew 8:23-27": "r/segment:d81e2436903d4efbb5af202841fd8ed4/segment:68e173e8fbba4b44beccacd4f4f233bf",
  "Matthew 9:9-13": "r/segment:7aee74d2bf99488981b4c3af52fbccda/segment:6a666bbfa6db445aa19f972a20858c57",
  "Matthew 9:18-26": "r/segment:057d85b18c9d43b4ae8cc74a4d9f8e9f/segment:3a7a8fbb28a047239a33185dc9d5f786",
  "Matthew 9:35-38": "r/segment:566adc78c1d84e9d9900bbfd7ced94fe/segment:c1d2a86104334832b45ea965796fe9a7",
  "Matthew 11:25-30": "r/segment:612d5de017194ef1b755c90b57ccd2f1/segment:df2ed559b1a9484caee45a7d7a863a84",
  "Matthew 12:15-21": "r/segment:42a556c867fc4367a9109e12129c2580/segment:ddb2bacbc6594620aafbcba1fa331340",
  "Matthew 13:1-9": "r/segment:23dfb09903fe4a80af874e0a0314f79f/segment:7d39dd6aebff41bdbeb0f6fd2946d7a1",
  "Matthew 13:18-23": "r/segment:2265fac7d1ec4a13b1e1d429bef7bb4e/segment:07e7b4736c5c40c3be74218ea3ad55f0",
  "Matthew 13:31-33": "r/segment:2614ea16b5c34763aeba5239b821c227/segment:a7b1e92e3364492fb255125140b08a67",
  "Matthew 14:13-21": "r/segment:475bada01fce484bbfb9805a60b6b1db/segment:2d521b050ccf48d59d6c008428154f3e",
  "Matthew 14:22-33": "r/segment:8a0271d237254292914cc1fc92506ce0/segment:61a4fa983071434e91eaa51276ed4ac5",
  "Matthew 15:29-31": "r/segment:c4f8218da30e4044a73e445c1e260377/segment:b6f15359260947f7af6f5bf4010700cc",
  "Matthew 16:13-20": "r/segment:c3235e92d10749b8960cbf96e877a1d4/segment:d1e0da116076400bab76699f96f587ed",
  "Matthew 17:1-9": "r/segment:ddc6b31e69ce4c4da38c3e8bdfcefc8f/segment:af573d66fee64509b7def3239b6e9213",
  "Matthew 18:1-5": "r/segment:f88f0b4a4b3244b3a3860781304a5e53/segment:bdc2c7848c5b41f49a8baa692c909968",
  "Matthew 18:12-20": "r/segment:180e1171f9784172b2a12d1b28ebfb81/segment:0725b19ccead467c9dfda635c92f78f8",
  "Matthew 19:13-15": "r/segment:25a41bea24a34b25a26226e396cbc97f/segment:1cf5a3e3f83b4c838b249d89229306e9",
  "Matthew 20:29-34": "r/segment:821bc30139cf44e388154ade842b95d3/segment:6f97e8e629374815a08a660080e34987",
  "Matthew 21:1-9": "r/segment:3fa140b8cb824f02947c2fc7f9b7e17f/segment:48e6e879321a4e3e9f9d05f220c06f3d",
  "Matthew 22:34-40": "r/segment:186c96ac20574b869652a11860799275/segment:ba8d8a39b30b44d8a715ded22f4900a5",
  "Matthew 23:37-39": "r/segment:747d76dbbff44f7d98b08e0edc0c42e0/segment:e640015195554ba5a5b45e59bae27883",
  "Matthew 25:31-40": "r/segment:318ed858019149b6b56be31c5f12e321/segment:a07e68baa8d64f4592cc0e388fb27a9c",
  "Matthew 26:26-29": "r/segment:43fae029d1f148ac93f0869dd442ddb0/segment:399aae31040b4a76928daa0a9b57db3d",
  "Matthew 28:1-10": "r/segment:6aa5e8a5aa8d400c93d585ae985b211d/segment:53f893d5ecf44b8d9e4c0a2e46ddad35",
  "Matthew 28:16-20": "r/segment:a3cee740c9bd42a19eb0bd5bd7155236/segment:41267124de4242dd92933d4957ab0694",
  "Mark 1:14-20": "r/segment:06ac4496027a4e48b0a6faef27005003/segment:304338f0c1294f92b3f510afd7dfd47a",
  "Mark 1:29-34": "r/segment:1457d037b3c54e7aa20160f0f025cee1/segment:c4a367099cfc4e7cb83a51a0914ccfe1",
  "Mark 1:35-39": "r/segment:16b10f2127b64ae695fcc0c115520077/segment:1e034de7551241a89f6aa171b4f728f3",
  "Mark 2:1-12": "r/segment:551946535a3e4730a603cb2c92eca8fe/segment:24e90d78bb8f43c6905a0db53b755647",
  "Mark 2:13-17": "r/segment:5fa7b1029e3c443eb4e4685bce154341/segment:32131e6c2e0e44a2b4c7c95db4828e18",
  "Mark 4:1-9": "r/segment:4ff921efe52f4c2885cba0f408e6e78d/segment:aa1f0becdeac41828fe02a1be752692e",
  "Mark 4:26-32": "r/segment:0b4e0439aaf648de94e8f47557606482/segment:1e0cafb743f048d28b9bf24341c8c51c",
  "Mark 4:35-41": "r/segment:fce1b9d725b5431b80d1ab1f2a14a693/segment:0645e523d7cf467db1b4aabef7643e6c",
  "Mark 5:21-34": "r/segment:8624c9b458f34f85b984a595d47bb8f6/segment:7f255f62e28a4178984d4c28e8c004c2",
  "Mark 5:35-43": "r/segment:b42376b0f5454af598f24896130e2329/segment:b2390ee94a4143128319185cdeb51f35",
  "Mark 6:30-44": "r/segment:f8716a98255c49e3bf10cf9289f4abc1/segment:737d0ab67ead41b6bf0eee1137f05c6c",
  "Mark 6:45-52": "r/segment:774f7a6720804a18ae871a4a8e0bcced/segment:e7b68271dbcc4fee8d6cfc15fa74bfd2",
  "Mark 7:31-37": "r/segment:f01638dec3544c9392118ab1ee1d0765/segment:d02ae3a45dec4b9a9156376a7649dc02",
  "Mark 8:1-9": "r/segment:30cb0b833179432899bd03dfc2741820/segment:ebead8ad9af741e9bf5980767a3eb7ac",
  "Mark 9:2-8": "r/segment:1e9d24922cb4401abe19354d853735ed/segment:33d76483237a40d29697e1b3e3542946",
  "Mark 9:33-37": "r/segment:e6dba62b742246469d61068de9d36ce5/segment:5d522bd2991f4fb688be7fbde6f2b3a4",
  "Mark 10:13-16": "r/segment:34d907a0cd7d48478cb41121a6c9e131/segment:b0cba49c1e7f45ee8a57ba3a536307d6",
  "Mark 10:35-45": "r/segment:175343a3eb2e4975ac98e075eec013a7/segment:f12909bd96d3449fbff8991dfb292bf3",
  "Mark 10:46-52": "r/segment:b2fba9a7979c4eab804222d7dd307552/segment:39b3ff378e51434791f42e331add84d8",
  "Mark 12:28-34": "r/segment:f5f53a3d253a4b598a8fb4372fc05152/segment:75c8ba2090c945d8b527a71097c58b09",
  "Luke 1:46-55": "r/segment:0531ee6203fe462ea72cde3b0fd4a0cf/segment:4c81727ac09a4dd8ad76556e09cb7cc5",
  "Luke 1:68-79": "r/segment:78f4902c9ffb4f6a902b554903adbe11/segment:488ee76ea9bc469994e8dd96856a0748",
  "Luke 2:8-14": "r/segment:f8ce8818eaa04b3aad44b076e19f30c5/segment:c6f9ea59668143948c29f7c36bfad32e",
  "Luke 2:25-32": "r/segment:a6ef981baf66425489ff6b51113f64ef/segment:5d63f801f71d43bdbdcdf02e6eea6d4b",
  "Luke 3:21-22": "r/segment:75937a9579b14cb1a827e5810b7ab267/segment:26c0900d8b6042b28932832e206ddafa",
  "Luke 4:16-21": "r/segment:5d8efe000e7a4b1e9449de33376a4707/segment:179937bde5cf4cba890cfba4319de63e",
  "Luke 4:38-44": "r/segment:cc0c24255c63454ba18ca17912c1b43e/segment:f05d0d6bb6b34efdaf62824e3f1900b0",
  "Luke 5:1-11": "r/segment:0e85aa10528942a785213b7e23b0e8b7/segment:63f3931d53b54ec286690f8632a0921f",
  "Luke 5:12-16": "r/segment:f73e452b741040498e9840573808004a/segment:aad0f0ce602148d0ad168a99488400c7",
  "Luke 6:20-26": "r/segment:32fa9b8d15dc4528b843d60f7c80a56a/segment:4186ede51583470e88b68f80819cf443",
  "Luke 6:27-36": "r/segment:14559d21c13b490b9a548db71eba3631/segment:6432aa218f5c4c108e56904a07fc81f2",
  "Luke 6:37-42": "r/segment:0a6937995bb44090b817f416569b31a0/segment:5f78fac3f3784702a1bec08cfcbbcc5c",
  "Luke 7:11-17": "r/segment:7d3a97e360c74a62abd3000a07190481/segment:d7784ce25bbe4cb1860387e37d560055",
  "Luke 7:36-50": "r/segment:60f067d6ec854f4d9b3f6e363592c14c/segment:79880ae5ab3d4932aa61872f19861f28",
  "Luke 8:1-3": "r/segment:02e6b131390e4c50bf622e1d8b6acdd4/segment:29277e8e0ba84964ac49de7294aa882e",
  "Luke 8:22-25": "r/segment:39af668ca90d47699ef06df53f6d6bfe/segment:f716e5d03fdf4967b48cce569f887b1c",
  "Luke 8:40-48": "r/segment:d22d0048c8b94927a4acc712f4f9490a/segment:9e192338fb764d84829fea7a592b885c",
  "Luke 9:10-17": "r/segment:fe91c4754e974b019e1494697fda2e47/segment:eaf074519d514fdab0f57aa56d145d6c",
  "Luke 9:28-36": "r/segment:834ca6c85918471a87d0b220f9bfcbb1/segment:72743986692d4cd7b7a55ff0dc3cb687",
  "Luke 10:1-9": "r/segment:771581d6070540c28b8b8c26c0682b70/segment:48c556a08bbe4d60a00b85bf538e204a",
  "Luke 10:17-24": "r/segment:94d69113d0d04166aa44ab7774d07c11/segment:d58395e80a8d4768b7c435938956cdee",
  "Luke 10:25-37": "r/segment:63191ebeb1ad456d8157e5a1358dcc36/segment:570f9eecd6b2452d8738e6e54be5d2c8",
  "Luke 11:9-13": "r/segment:856b81e520e74ae99e420c22da76d4f0/segment:5d94dbb669eb4a09bed3a2d10d4bb3a1",
  "Luke 12:22-32": "r/segment:30cdf6f01abb4acd930d65e30fce4bbc/segment:7e060180215d47fb97ff74e136006aaa",
  "Luke 13:10-17": "r/segment:de72d3ba76be4ceb85e5589266a54e6c/segment:ea035f22dfaf4fc5b3bc1c19969cb273",
  "Luke 15:1-7": "r/segment:10a2ca73d84240a7a52641fd911e9755/segment:f2a9f5bd63514beeb79601474a759e4e",
  "Luke 15:8-10": "r/segment:1731bc2ce12e4d288ee6ff0c612901bf/segment:140bc0fa368c4bf48d1591bc6eea9600",
  "Luke 15:11-24": "r/segment:b6eedb201c6a4dd7bc1165d0010e495c/segment:40c2502a4d5142829845be550f8874af",
  "Luke 18:1-8": "r/segment:7449278ae7eb4517bcda8cd89b52d4a4/segment:291d2129c624416ca945e3e3ff951107",
  "Luke 19:1-10": "r/segment:0d5f069278df41c4a717f681b171a2f1/segment:5cf9ab04f4d74b2585915eaa58039ff6",
  "John 1:1-5": "r/segment:1bd33157ddd94edf9fb05fd3eadf35c5/segment:1de6c47579664d128cd1fdcc4ddec135",
  "John 1:14-18": "r/segment:b6a368cb3f8b4e95b0271cb7631a7e6a/segment:dbbf8415d41c47748e173df33d458318",
  "John 2:1-11": "r/segment:feb536ed8bd34502ae0e48db245b0aa4/segment:82188efa7d0744c1be410787f1ea8abb",
  "John 3:1-8": "r/segment:d1747754e4a6403b968a756992da6654/segment:53ec748e393d44fd94fb2c2a6d98f2a6",
  "John 3:16-21": "r/segment:9f0549b7d31a45ebbb27894b5969e9e7/segment:fe912340025b444caf260557563aaa5f",
  "John 4:5-14": "r/segment:3d735c5b831245b8995e6a625cde08c7/segment:37dc48cbb1774fc9ba314debeba2de92",
  "John 4:27-42": "r/segment:06dc189728ec4f70aa10ec6e31896cd5/segment:da2bd5347f114e70bb6be7d46ff3b5b3",
  "John 5:1-9": "r/segment:883f8c38007b4d76a404b360b96b00d1/segment:2b708469e294448f93e092fa3aab4710",
  "John 6:35-40": "r/segment:438bbaf977634476a83e169d608c59c9/segment:f2ce246bd8954fbfa60897802fc6a500",
  "John 6:47-58": "r/segment:3bd510599808480985d203fac5f6b3cd/segment:63e6920b1c854d5080d6bb6c12d17dc4",
  "John 7:37-39": "r/segment:7abf8e6690204b5d81bb19175eac290c/segment:10bdfec89ce54b20a4468b827935c48f",
  "John 8:12-20": "r/segment:291e1660dd8f4f9886c485c38803089a/segment:a569bab337ad46468689de5e6c09d560",
  "John 8:31-36": "r/segment:880a8c31313e4e2bbe71f5986c686cf4/segment:a0cf33a648b142cb9ad926533b229fba",
  "John 9:1-7": "r/segment:0cb7b1133d1d43fcb3528e38ddd02f88/segment:b3380f8e2e6341c6b200856df93698fe",
  "John 10:7-16": "r/segment:03e4df9ff73849e8a9d3e8a1624f3309/segment:82a7a526220c4c08be3d5a75cb5e5a9e",
  "John 10:27-30": "r/segment:8d01fc8fe6de488e9834a91b82a6da72/segment:552ddd63773a4789a5fbeec52fb35ce7",
  "John 11:17-27": "r/segment:230bb45945a24028bd367d022ac66ca2/segment:e6bccabf528645a0a3c83e066f07eb3b",
  "John 11:32-44": "r/segment:a1d20de4a7f44a7c9db5d3e45380f59a/segment:31a2e75456004a1994f805056bca3c43",
  "John 12:20-26": "r/segment:9f265d11ecbf4a08b8cc1da75922d18a/segment:800bb70a4fde45e28116c936edd2e568",
  "John 13:1-15": "r/segment:32dcfa7d3c2c41158d6b4bdc41b1a477/segment:9a8acd62e7584f5b9a45d8b95d574497",
  "John 13:34-35": "r/segment:6a04689661534e2bb4bb77bb5d878805/segment:4fe37fde0928479fa3b049d7ed87a3b9",
  "John 14:1-7": "r/segment:85585392f667473eb4614966feba0503/segment:b7e6fcdc2dc04830932eb43514f85c1f",
  "John 14:15-21": "r/segment:658cd1e4297342e3863ce66e206ced1f/segment:0a5cfc15b83248b387326e8fcd521d4b",
  "John 14:25-27": "r/segment:4eae30c8a3b5422ba41a388e71712fd8/segment:0ab580be4d744cecaae2e9a54d41ffa9",
  "Acts 2:42-47": "r/segment:fa10f2816d89442a9073dacfe05ade7e/segment:609aa310a07f4ac0912c4b52efb47fb6",
  "Acts 3:1-10": "r/segment:3f48ae640817404cb2599fa9b2e6c09b/segment:ff48412ae94b4197a07a2fe6eed4b37d",
  "Acts 4:23-31": "r/segment:dfe92b942a084718a4ca65e7bc0f1f74/segment:0fdb41476df647b681c5314560af64d5",
  "Acts 9:1-9": "r/segment:4d5416627f3544a9a8a0c86a530cc80e/segment:7099233c8dab47d7acfbe6d7cea8933f",
  "Acts 9:10-19": "r/segment:f090c78342624421bdf919a840023b78/segment:69b33298f5024eb38a7842ef50e279f9",
  "Acts 10:34-43": "r/segment:731dbecf8eda4176b0215c234ae5c20f/segment:b30db2ed0e59454b90e6031e0c4b268a",
  "Acts 11:19-24": "r/segment:e0cfa53be9c94e59965f93815e4c7701/segment:a3384f2218f04dc8841d2282f4f4c2f3",
  "Acts 12:5-17": "r/segment:a72940d717834f31867492c5b2659f91/segment:4cd034fa54504c97933ba354df6e9941",
  "Acts 16:6-10": "r/segment:1d8a71d9afdd46a9bab276d90abd05fe/segment:4efd61349c2747b6a7b64baa017c2c70",
  "Acts 16:25-34": "r/segment:966208c95cb34d15883c6be04eb04da8/segment:e5acf2ec7d7848028548e41e69bdffb7",
  "Acts 20:32-35": "r/segment:ce0b769873fa44928d53eaf08e852674/segment:bf3763fd07e74fdc856732aed4c9fe72",
  "Acts 27:21-26": "r/segment:304aeb097e0d4207b6b16d70990d80b5/segment:b2b12a27484b4d759a130c774d1f75f7",
  "Acts 28:1-10": "r/segment:d36ace2e5dad436e850b41424447b4bc/segment:3ccaadc04b7345eba25eb4b9b524be2f",
  "Romans 5:1-5": "r/segment:7665ae75375143589421bbe38e16148f/segment:1bf87fc41eff4d238d2eb761c3ffd38e",
  "Romans 5:6-11": "r/segment:96b86919994b43439253ef095960dd84/segment:839602e4615d4ae586157edc61353a2d",
  "Romans 8:1-4": "r/segment:102cd02fc98a476da9329deb7572e6b8/segment:e7444566f28c4ef5bd093fe192f3af11",
  "Romans 8:14-17": "r/segment:4e6226571fc94f19afd999e5ccd180cb/segment:56031f322f7f452a90dc6faa73775f89",
  "Romans 8:18-25": "r/segment:a708b06046d14ff4a87ba93a2460d152/segment:b277029b0ac94a439a622b8e3236484d",
  "Romans 8:26-30": "r/segment:6887930ca2ff40e88c05930f7fb700c4/segment:81a7e1731eb44c5bbaba7118f0be24d6",
  "Romans 8:31-39": "r/segment:f7f783b9e4f347fe9c67a48c34f0803f/segment:0ad8e07c633b40edbdceabbc955f54d7",
  "Romans 12:9-13": "r/segment:dd4d337d7cec4210b08bcbc61517d780/segment:3d94b3d17be04461ab0c5173564e0e8a",
  "Romans 12:14-21": "r/segment:84ed6741ea6d4003be719c17d9d9dca2/segment:d26e88bbed8849079502e11b7a08fa66",
  "Romans 13:11-14": "r/segment:c631e1566696425e9f51f9ce6d3fb30b/segment:b9ac8c6fecb640dfa8fe616f81b59718",
  "Romans 15:1-6": "r/segment:c440b142cd3e4eaface74ad3283af176/segment:9097f5825903471291ceba87651e7e79",
  "Romans 15:13": "v/segment:4c5925205d0c49928f9d09daed83a93d",
  "1 Corinthians 1:3-9": "r/segment:9d568dafa31a4ab094463cac90e7ce15/segment:c065edb38c064a2c8396ace78a5171e3",
  "1 Corinthians 2:9-12": "r/segment:f34c4cad931b44d6a3c2333f448f0417/segment:eab614281f0c43fb8ce9408265b828b8",
  "1 Corinthians 3:16-17": "r/segment:c0d2214eeaa44a2cb4203024a2364b7b/segment:1f997d898c9e419cb079b2d0576ad979",
  "1 Corinthians 13:1-13": "r/segment:923fffe986e445a0b1f0c84a2d25e817/segment:7e66de86634047aabacb045161cd9ef4",
  "1 Corinthians 15:20-26": "r/segment:0658f79c4e5e4dcdb58818de7cc27972/segment:6da31612610148799bf44a41fbc0b844",
  "1 Corinthians 15:50-58": "r/segment:35c24fdadee0440a8b71f61ceb197ae7/segment:1a73ade9a3594416a3df6a74b39dd792",
  "2 Corinthians 1:3-7": "r/segment:3545c7362c28458fa2446af25a6d4017/segment:cd62fdc3c10142b58e83cc2e3f559de7",
  "2 Corinthians 3:16-18": "r/segment:ee06440362c647ba8ca811ca8df8a3a2/segment:fdb62ab76a2d442dbc7164a63901c4cf",
  "2 Corinthians 4:6-10": "r/segment:386bdb7a654f42dda0adf7cf2b448154/segment:1a2b55bdbc3446e6aca92111d3220f77",
  "2 Corinthians 4:16-18": "r/segment:eb6b165269c6455a815e264cca9788d2/segment:bc0fb011434248829750ce8410f63a5d",
  "2 Corinthians 5:14-21": "r/segment:93b1d5bee9924b63b5947730eca09a91/segment:16a6bc03229b4ae390cd29d649858a7a",
  "2 Corinthians 6:16-18": "r/segment:09353d11e65f46fb9cfa221bbfd9cce2/segment:dea3d8fe78bf48a2847417f12f609d3e",
  "2 Corinthians 12:7-10": "r/segment:856cb445735249b2b55ab9cb5f897ee3/segment:95507ca3df8f41358b3b35d95c574202",
  "Galatians 2:19-21": "r/segment:69e867b7b1f44199ae3b938703adc110/segment:30f4e6fd8779487491ccc68418ecd759",
  "Galatians 5:22-26": "r/segment:386f3d5183c44c088e2cdc0d705ed478/segment:8d19d360710a4f3b993aee637a8487b7",
  "Ephesians 1:3-10": "r/segment:0c26c0b3c55f4ac495fe961b1b11afd2/segment:65ec6f7e11704daabd58d8bc8fb68972",
  "Ephesians 1:17-23": "r/segment:9230599a84f44819a72c81d902153b99/segment:06023aa885ef431ea24e2a481db79613",
  "Ephesians 2:1-7": "r/segment:c05f70d7cc494942a7ca50977506b460/segment:ee318e7aefdb4324ba7e5c0b56dbd4e0",
  "Ephesians 2:13-18": "r/segment:8e3f4ebc9c1d4c7594466eb0e454b27b/segment:e90a7fe440b74334a24654afea3906af",
  "Ephesians 3:14-21": "r/segment:9f1949ae5e8c4587833ae087b352a7ed/segment:4764116e1a7344ecb2b24f93db579b1a",
  "Ephesians 4:1-6": "r/segment:e4c29ef9b9d349daae3ef2021591da8b/segment:aac1d9bf320a4ed69335ff5c7d8ef392",
  "Ephesians 4:31-32": "r/segment:0309855617714bafab499055bfdeeab7/segment:009b79ca333441eaab75cd632f5012d1",
  "Ephesians 5:1-2": "r/segment:8bac2956c3c84f16afc5803651e98cf9/segment:21f1a097194f47b1b8cbf531fe851766",
  "Ephesians 6:10-18": "r/segment:d1600514ef7a469e863b293f675d5a61/segment:ee108ce782634484a66186088ff710be",
  "Philippians 1:3-11": "r/segment:920f87e20c9e4910a339109f32850809/segment:c26a98d31e5341e7a5923d87fbfdbdc3",
  "Philippians 1:20-26": "r/segment:c5bf34d4017e446cad9986d8a0f2c954/segment:c32dd3e8d77e4102ae782a093198e6b8",
  "Philippians 2:1-11": "r/segment:df36bd97508648ef8aebf28ac1f55ca3/segment:f1b0e37af5404444a21dc1682c731101",
  "Philippians 2:12-18": "r/segment:dddba9f7155745e09ff687296e58489a/segment:99cd62d8191a439584086323ae507e4a",
  "Philippians 3:7-14": "r/segment:a00b3100b1ff4cb7bd8a39cf741649e8/segment:2d8cc2fc9ef24a5cbfd2fc498cc5a970",
  "Philippians 4:4-9": "r/segment:b7f067ebe0874f7c92691bf798ffb22e/segment:fe023829394a4f22b1fcefdbd6a8b7de",
  "Philippians 4:10-13": "r/segment:1d52e2c95a744831b9ff2e6bec447d1e/segment:1507f793d87e44ec9b23990fb4123f7e",
  "Colossians 1:9-14": "r/segment:cadcf1bf0b214a97b9145cceabc136c6/segment:eab9e100f6d34a4892fa19411e312146",
  "Colossians 1:15-20": "r/segment:db378f2568a94129b2ed87e1f3efc9fb/segment:06195833f2f34b8192097cdac502d7c9",
  "Colossians 2:6-10": "r/segment:7aed34b727424e179d6a7ca5f4157be8/segment:dfe7ad3e9d9c43d199b40c27404a8f24",
  "Colossians 3:1-4": "r/segment:6329dfbe8af9443c9e21bb7d26f8ceb8/segment:9af07d037e7a4e07ba2199e83cbb52d1",
  "Colossians 3:12-17": "r/segment:d040412a81a444d09f63f7f83de41762/segment:3f21a1a04361450598a230b84c289707",
  "1 Thessalonians 3:9-13": "r/segment:d6d8097eb8a744978fd2f9cc259a0c5d/segment:4d4fe8dbc6cf44938758143632981092",
  "1 Thessalonians 4:13-18": "r/segment:07cf795968814ea89873034a79fc8d1f/segment:39d54a7c57d74790987671e61763919c",
  "1 Thessalonians 5:4-11": "r/segment:7c237ad24aec48428b19c434815c187b/segment:77111cde908041609640df22e1ea0c6e",
  "1 Thessalonians 5:12-24": "r/segment:f8d43b7c10614fdeb9813bd45628f513/segment:86f837d8ded847579b0e192a7fd3c082",
  "2 Thessalonians 2:13-17": "r/segment:583220dacf874d53bb0347b6d4971c08/segment:efb39c028b954ed3828b7097d00e6012",
  "2 Thessalonians 3:3-5": "r/segment:a29c1b0b13df4431944203551a9d148a/segment:155e2610199349e8831898420d8b3020",
  "1 Timothy 1:12-17": "r/segment:c4fd7a69ae164c4498c1ce4b6ac08c91/segment:f4c803c3aae04c8a8d3861f27038250d",
  "1 Timothy 4:12-16": "r/segment:55305fb68af443a89fdcde8825f8b7ef/segment:2558b5e73e244707a3ee0760ad1aad3b",
  "1 Timothy 6:11-16": "r/segment:ed03f5c3c9c94674bd7fcc5706d7b0b0/segment:52da54c943064806b4945b89c271fcc8",
  "2 Timothy 1:6-14": "r/segment:cdc515ac2bec4ceeb91e1843f291aa06/segment:ec5cb9a098474b81b34f2437efdcc7c2",
  "2 Timothy 2:1-7": "r/segment:46e96e41d8e842adb516b86b88f9b15f/segment:0089c64f81cf4bc1b05378e5b6795cc8",
  "2 Timothy 3:14-17": "r/segment:40398ab9c99f49d3a793b58aa9dcac53/segment:6a00106797534a07939038920a692dad",
  "Titus 2:11-14": "r/segment:d3b82c42284a424db76d6054f032ac24/segment:d9189f0018c6415e9412f8c6ff065327",
  "Titus 3:4-7": "r/segment:138121ffc43b40c3bbc7e6fb213f11a5/segment:c42e4d2c54094b81b6c8c9b403701a07",
  "Philemon 4-7": "r/segment:19eb475490f242dd8d587ae1a3dd7b61/segment:50b403f1caa34b9abd63048f490da8e1",
  "Hebrews 2:9-15": "r/segment:e0e97d10ff46492cb38cd5fd2deda5b1/segment:db6ba5035f294933a2c2972bea838160",
  "Hebrews 4:14-16": "r/segment:3f6c2efe93d74e41859a4d6200aae8a9/segment:318e989335554ecf92823a34bf45e652",
  "Hebrews 6:17-20": "r/segment:0315511d8cbc441d9ac6e9e2a0ffc9d3/segment:8297af77884542c795e8ea511375e9f6",
  "Hebrews 10:19-25": "r/segment:300c15e83e3c49e1ba695b155a70a8d8/segment:4ecbf224b523416491c9efe056f22ef5",
  "Hebrews 11:1-3": "r/segment:9ed5de17073e428a8c7599e342bfb51b/segment:a69d3c6ba94a42f284ce61a7a456c585",
  "Hebrews 11:8-16": "r/segment:7a8a821a2be34b62954d35c0c23c9469/segment:487a2068c4e8426f964bfbe40d24f585",
  "Hebrews 11:32-40": "r/segment:379f84b4340040efa9981262ed3a44d9/segment:857ea868e5fe4e44830afedf231e3922",
  "Hebrews 12:1-3": "r/segment:933d032cd091498d9c54b911d1facd6f/segment:10d02f93212a46329c7b7af4a1070e00",
  "Hebrews 12:12-15": "r/segment:822e92e13a3e43d09dbcdf53658e655f/segment:bc18ca8e3d3b4fbab0d2c67ed8486770",
  "Hebrews 13:1-6": "r/segment:cabebe64c3a2424b95b541dd42459bab/segment:d0e6bee57b1947d8a91756bf0eb0f89d",
  "James 1:2-5": "r/segment:68661e8cc5ca4e97bb8f001fd3da535a/segment:1cb21430469d45f9b2fcd60ece480c18",
  "James 1:16-18": "r/segment:72f149b8cff5415f9a0b886fb20ff851/segment:e0bd314ca47345b79049543bb609e189",
  "James 3:13-18": "r/segment:f8dc3404631441a39a4a3a9f6e261d63/segment:2b89142cb80545379dd4657eb15225bc",
  "James 5:13-16": "r/segment:963cbe0b6ddf45d4b419980a773423c9/segment:dfdde75b515c442c8a5ca21c6cd9b6ee",
  "1 Peter 1:3-9": "r/segment:f3cbe4c0fd8a486b9de358f7f676e1f9/segment:936e821683814f3d920ff93fb87f4857",
  "1 Peter 2:4-10": "r/segment:18540d709a384f3b959e6c07c11f294e/segment:331d6a69533a403aa9d7f7d05ee59eea",
  "1 Peter 3:8-12": "r/segment:033bf505873e4ed585c5f5f97ad69503/segment:882ef0a56a784ed4901a10254f2b15e0",
  "1 Peter 4:8-11": "r/segment:1e9d4f6def2949d2bf053245b94e546e/segment:a7103e49c254436ab7ba25882b46ef5b",
  "1 Peter 5:6-11": "r/segment:63624471aa52474c91d22b22269da15a/segment:852f44369d9a4b30ae56c709bc92f302",
  "2 Peter 1:3-8": "r/segment:cba2bc10a4a54bcba32e7291733d65eb/segment:38b7bb08efa442a7a8cfe4e4e59fad14",
  "2 Peter 1:16-21": "r/segment:0fc213dafb9448209ff9fb18219c638c/segment:47e0f35b929747d694b4b0d9cdd84c40",
  "1 John 1:5-9": "r/segment:db36ff63242945abb58caa018a10257a/segment:dcb1997227054d4fa9e3b070c8c3141d",
  "1 John 3:1-3": "r/segment:796333874b8144cc98fbc94dceac5d14/segment:66483666c871420c90a3b556d6e5b2f0",
  "1 John 3:16-20": "r/segment:4db626b44f8d4f048a3c32c55006244f/segment:9e08dd26b73d408dab3228b5d9b2cb6c",
  "1 John 4:7-12": "r/segment:41dcd138ed2c422c925d963e5dc1323a/segment:f09b2e7b00f344ec9d089c27f1b8d19c",
  "1 John 4:16-19": "r/segment:dc7fa240420548d291285f04fe6a9b88/segment:b705bb904f2343cb9d9b54d50200d97c",
  "1 John 5:1-5": "r/segment:f6015ef897134d139b6892d89cf70409/segment:c1c8c010d78e44bf8362c2f105edb772",
  "2 John 5-8": "r/segment:a1acebc3560d490b92b561dcc08d28ff/segment:d360bcf3f1c040ba88ce5f8cfd044425",
  "3 John 2-6": "r/segment:e8420c64aaa54b4a8e80e85f7937a4c0/segment:743cdbcf89f649bd8f1dc8378cc13d55",
  "Jude 20-25": "r/segment:680acac79c7642a2a79170bf25a8df2e/segment:3353e0fb2ada482ea9058b96da5e6cdc",
  "Revelation 1:12-18": "r/segment:7254785a5d674ca08b4074965edf2224/segment:16c45a63a54a4ad28d05f8df664b306c",
  "Revelation 4:1-6": "r/segment:372d38e31d2a49698f568e03fc2203d3/segment:15f8d0a489b34478b20b7cf5f0ebb5c5",
  "Revelation 5:8-14": "r/segment:751ae9a305a24e708bbdc262b3cad56b/segment:fa57bf20e07d454493d7de319761bdd6",
  "Revelation 7:9-17": "r/segment:b948536f9b964df6b0f150047af8c3c6/segment:b1c45a255e044b7a93dddf033f243c0c",
  "Revelation 12:10-12": "r/segment:ebb9cdd6e5a64a45a1cc210dcefa9290/segment:334c81a8408943cc959a38f688b7befa",
  "Revelation 19:1-9": "r/segment:f0ebef9666d8400f9c1443f8923513fe/segment:6aeab948ee8c4628837b70ecdbab8421",
  "Revelation 21:1-5": "r/segment:6b14ff851e5f42d5b7ace9dee08652be/segment:98d1d7c3c93b4d6697db3f9892d1540b",
  "Revelation 21:22-27": "r/segment:13d4d6ac758244e9940029cd3f4e9ad1/segment:e64c39deae4b4d96bb6d949dab71d984",
  "Revelation 22:1-5": "r/segment:77cf70a56986427c970de0dce3a91922/segment:dd7e1ed3f0074e11883d1c26e53b3fce",
  "Revelation 22:16-21": "r/segment:242e404e8a9b45529361fa5729fa3712/segment:a0ff38ed9a4f495c88bf6929df5a20b1"
};
function pickRandomEntry(list) {
  if (!Array.isArray(list) || !list.length) return null;
  const index = Math.floor(Math.random() * list.length);
  return list[index];
}
let chimeAudioContext = null;
async function playChime() {
  if (typeof window === "undefined") return;
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!chimeAudioContext) {
      chimeAudioContext = new AudioCtx();
    }
    if (chimeAudioContext.state === "suspended") {
      await chimeAudioContext.resume();
    }
    const ctx = chimeAudioContext;
    const now = ctx.currentTime;
    const oscillator = ctx.createOscillator();
    const gain = ctx.createGain();
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(660, now);
    oscillator.connect(gain);
    gain.connect(ctx.destination);
    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.12, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
    oscillator.start(now);
    oscillator.stop(now + 1.4);
  } catch (error) {}
}
const MARIAN_CONSECRATION_URL = "https://militiaoftheimmaculata.com/act-of-consecration-to-mary/";
const companions = {
  angelus: "https://angelus.live/",
  consecration: "https://consecration.live/",
  psalter: "https://mbaldwinsmith.github.io/kathisma_psalter/",
  scripture: "https://www.empyreum.live/",
  catechesis: "https://mbaldwinsmith.github.io/core/",
  rosary: "https://mbaldwinsmith.github.io/rosary/"
};
const BENEDICTUS_PRAYER_URL = "https://biblia.com/bible/esv/luke/1/68-79";
const MAGNIFICAT_PRAYER_URL = "https://biblia.com/bible/esv/luke/1/46-55";
const ACT_OF_CONTRITION_URL = "https://www.vaticannews.va/en/prayers/act-of-contrition.html";
const BODY_BLESSING_TOOLTIP = "A gentle practice of tracing blessings over your body, inviting Christ's healing and peace.";
const BREATHE_MEDITATION_TOOLTIP = "Sit upright in silence for a few deep breaths.";
const JESUS_PRAYER_TOOLTIP = "(In breath) Lord Jesus Christ, Son of God, (out breath) have mercy on me, a sinner.";
const STILLNESS_PAUSE_TOOLTIP = "Wherever you are, take three slow breaths. Rest in stillness, imagining Christ sitting with you.";
const GRATITUDE_PRAYER_TOOLTIP = "Give thanks to God for one person, event, or challenge from today.";
const ROSARY_DAY_NAMES = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const ROSARY_MYSTERIES = {
  joyful: {
    chant: companions.rosary + "#s0",
    title: "Joyful Mysteries",
    meditation: "Rejoice in Christ's Incarnation and the quiet yes of Mary.",
    decades: ["The Annunciation", "The Visitation", "The Nativity", "The Presentation", "Finding Jesus in the Temple"]
  },
  sorrowful: {
    chant: companions.rosary + "#s2",
    title: "Sorrowful Mysteries",
    meditation: "Abide with Jesus in His Passion and offer compassion to all who suffer.",
    decades: ["The Agony in the Garden", "The Scourging at the Pillar", "The Crowning with Thorns", "The Carrying of the Cross", "The Crucifixion"]
  },
  glorious: {
    chant: companions.rosary + "#s3",
    title: "Glorious Mysteries",
    meditation: "Celebrate the victory of the Resurrection and the hope of glory.",
    decades: ["The Resurrection", "The Ascension", "The Descent of the Holy Spirit", "The Assumption of Mary", "The Coronation of Mary"]
  },
  luminous: {
    chant: companions.rosary + "#s1",
    title: "Luminous Mysteries",
    meditation: "Contemplate Christ's public ministry shining light for the world.",
    decades: ["The Baptism in the Jordan", "The Wedding at Cana", "The Proclamation of the Kingdom", "The Transfiguration", "The Institution of the Eucharist"]
  }
};
const ROSARY_SCHEDULE = {
  0: "glorious",
  1: "joyful",
  2: "sorrowful",
  3: "glorious",
  4: "luminous",
  5: "sorrowful",
  6: "joyful"
};
const SCRIPTURE_FOCUS_ROTATION = ["Rest in God's steady presence today.", "Welcome the gentle light of Christ.", "Let the Spirit breathe healing within.", "Receive the Father's compassionate mercy.", "Stand firm in God's faithful promises.", "Find hope in the risen Lord.", "Rejoice in grace that renews.", "Draw near with gratitude and trust.", "Open your heart to loving kindness.", "Wait on the Lord with courage.", "Walk in the freedom of forgiveness.", "Savor the peace Jesus gives.", "Lift your voice in thankful praise.", "Lean on God's everlasting arms.", "Embrace the joy of salvation.", "Let God's word steady your steps.", "Remember you are held in love.", "Invite the Spirit to guide you.", "Rest under God's protective wings.", "Let hope anchor your soul.", "Celebrate the light that overcomes darkness.", "Trust the Shepherd to lead you.", "Drink deeply from God's living water.", "Carry Christ's compassion into the day."];
const SCRIPTURE_SEED_REFERENCES = ["Psalm 1:1-3", "Psalm 3:3-6", "Psalm 4:3-8", "Psalm 5:1-3", "Psalm 8:1-4", "Psalm 9:9-11", "Psalm 13:5-6", "Psalm 16:5-11", "Psalm 18:1-3", "Psalm 18:28-36", "Psalm 19:7-10", "Psalm 20:1-5", "Psalm 23:1-6", "Psalm 25:4-10", "Psalm 27:1-6", "Psalm 28:6-9", "Psalm 29:10-11", "Psalm 30:1-5", "Psalm 31:19-24", "Psalm 32:1-7", "Psalm 33:18-22", "Psalm 34:1-10", "Psalm 34:17-22", "Psalm 36:5-9", "Psalm 37:3-7", "Psalm 40:1-5", "Psalm 42:1-5", "Psalm 42:8-11", "Psalm 43:3-5", "Psalm 46:1-7", "Psalm 46:8-11", "Psalm 48:9-14", "Psalm 51:10-13", "Psalm 55:16-22", "Psalm 56:3-4", "Psalm 57:7-11", "Psalm 61:1-4", "Psalm 62:1-8", "Psalm 63:1-8", "Psalm 65:9-13", "Psalm 66:16-20", "Psalm 68:4-10", "Psalm 71:1-8", "Psalm 71:17-21", "Psalm 73:23-28", "Psalm 77:11-15", "Psalm 80:1-3", "Psalm 84:1-7", "Psalm 85:7-13", "Psalm 86:11-13", "Psalm 90:1-2", "Psalm 90:12-17", "Psalm 91:1-6", "Psalm 91:9-16", "Psalm 92:1-5", "Psalm 94:17-19", "Psalm 95:1-7", "Psalm 96:1-6", "Psalm 97:10-12", "Psalm 98:1-3", "Psalm 100:1-5", "Psalm 101:1-3", "Psalm 103:1-5", "Psalm 103:8-14", "Psalm 103:17-22", "Psalm 104:1-4", "Psalm 104:24-30", "Psalm 105:1-5", "Psalm 107:1-9", "Psalm 108:1-6", "Psalm 111:1-5", "Psalm 112:1-9", "Psalm 113:1-9", "Psalm 115:9-15", "Psalm 116:1-9", "Psalm 116:12-19", "Psalm 117:1-2", "Psalm 118:14-24", "Psalm 119:9-16", "Psalm 119:33-40", "Psalm 119:49-56", "Psalm 119:57-64", "Psalm 119:89-96", "Psalm 119:97-105", "Psalm 121:1-8", "Psalm 122:6-9", "Psalm 124:6-8", "Psalm 125:1-5", "Psalm 126:1-6", "Psalm 130:1-8", "Psalm 131:1-3", "Psalm 132:13-18", "Psalm 133:1-3", "Psalm 134:1-3", "Psalm 138:1-8", "Psalm 139:1-10", "Psalm 139:13-18", "Psalm 143:5-12", "Psalm 145:8-13", "Psalm 146:5-10", "Isaiah 9:2-7", "Isaiah 11:1-9", "Isaiah 12:1-6", "Isaiah 25:1-9", "Isaiah 26:3-9", "Isaiah 30:18-21", "Isaiah 32:1-2", "Isaiah 33:17-22", "Isaiah 35:1-10", "Isaiah 40:1-5", "Isaiah 40:9-11", "Isaiah 40:28-31", "Isaiah 41:8-13", "Isaiah 41:17-20", "Isaiah 42:5-9", "Isaiah 43:1-7", "Isaiah 43:16-21", "Isaiah 44:1-5", "Isaiah 44:21-23", "Isaiah 45:22-25", "Isaiah 49:13-16", "Isaiah 51:3-6", "Isaiah 51:11-16", "Isaiah 52:7-10", "Isaiah 54:4-10", "Isaiah 55:1-7", "Isaiah 55:8-13", "Isaiah 57:14-19", "Isaiah 58:6-12", "Isaiah 60:1-5", "Isaiah 60:18-22", "Isaiah 61:1-4", "Isaiah 61:10-11", "Isaiah 62:1-5", "Isaiah 63:7-9", "Isaiah 65:17-19", "Isaiah 65:20-25", "Isaiah 66:12-14", "Isaiah 66:18-23", "Matthew 4:23-25", "Matthew 5:1-12", "Matthew 5:13-16", "Matthew 5:38-48", "Matthew 6:5-13", "Matthew 6:19-24", "Matthew 6:25-34", "Matthew 7:7-11", "Matthew 7:24-29", "Matthew 8:1-4", "Matthew 8:5-13", "Matthew 8:23-27", "Matthew 9:9-13", "Matthew 9:18-26", "Matthew 9:35-38", "Matthew 11:25-30", "Matthew 12:15-21", "Matthew 13:1-9", "Matthew 13:18-23", "Matthew 13:31-33", "Matthew 14:13-21", "Matthew 14:22-33", "Matthew 15:29-31", "Matthew 16:13-20", "Matthew 17:1-9", "Matthew 18:1-5", "Matthew 18:12-20", "Matthew 19:13-15", "Matthew 20:29-34", "Matthew 21:1-9", "Matthew 22:34-40", "Matthew 23:37-39", "Matthew 25:31-40", "Matthew 26:26-29", "Matthew 28:1-10", "Matthew 28:16-20", "Mark 1:14-20", "Mark 1:29-34", "Mark 1:35-39", "Mark 2:1-12", "Mark 2:13-17", "Mark 4:1-9", "Mark 4:26-32", "Mark 4:35-41", "Mark 5:21-34", "Mark 5:35-43", "Mark 6:30-44", "Mark 6:45-52", "Mark 7:31-37", "Mark 8:1-9", "Mark 9:2-8", "Mark 9:33-37", "Mark 10:13-16", "Mark 10:35-45", "Mark 10:46-52", "Mark 12:28-34", "Luke 1:46-55", "Luke 1:68-79", "Luke 2:8-14", "Luke 2:25-32", "Luke 3:21-22", "Luke 4:16-21", "Luke 4:38-44", "Luke 5:1-11", "Luke 5:12-16", "Luke 6:20-26", "Luke 6:27-36", "Luke 6:37-42", "Luke 7:11-17", "Luke 7:36-50", "Luke 8:1-3", "Luke 8:22-25", "Luke 8:40-48", "Luke 9:10-17", "Luke 9:28-36", "Luke 10:1-9", "Luke 10:17-24", "Luke 10:25-37", "Luke 11:9-13", "Luke 12:22-32", "Luke 13:10-17", "Luke 15:1-7", "Luke 15:8-10", "Luke 15:11-24", "Luke 18:1-8", "Luke 19:1-10", "John 1:1-5", "John 1:14-18", "John 2:1-11", "John 3:1-8", "John 3:16-21", "John 4:5-14", "John 4:27-42", "John 5:1-9", "John 6:35-40", "John 6:47-58", "John 7:37-39", "John 8:12-20", "John 8:31-36", "John 9:1-7", "John 10:7-16", "John 10:27-30", "John 11:17-27", "John 11:32-44", "John 12:20-26", "John 13:1-15", "John 13:34-35", "John 14:1-7", "John 14:15-21", "John 14:25-27", "Acts 2:42-47", "Acts 3:1-10", "Acts 4:23-31", "Acts 9:1-9", "Acts 9:10-19", "Acts 10:34-43", "Acts 11:19-24", "Acts 12:5-17", "Acts 16:6-10", "Acts 16:25-34", "Acts 20:32-35", "Acts 27:21-26", "Acts 28:1-10", "Romans 5:1-5", "Romans 5:6-11", "Romans 8:1-4", "Romans 8:14-17", "Romans 8:18-25", "Romans 8:26-30", "Romans 8:31-39", "Romans 12:9-13", "Romans 12:14-21", "Romans 13:11-14", "Romans 15:1-6", "Romans 15:13", "1 Corinthians 1:3-9", "1 Corinthians 2:9-12", "1 Corinthians 3:16-17", "1 Corinthians 13:1-13", "1 Corinthians 15:20-26", "1 Corinthians 15:50-58", "2 Corinthians 1:3-7", "2 Corinthians 3:16-18", "2 Corinthians 4:6-10", "2 Corinthians 4:16-18", "2 Corinthians 5:14-21", "2 Corinthians 6:16-18", "2 Corinthians 12:7-10", "Galatians 2:19-21", "Galatians 5:22-26", "Ephesians 1:3-10", "Ephesians 1:17-23", "Ephesians 2:1-7", "Ephesians 2:13-18", "Ephesians 3:14-21", "Ephesians 4:1-6", "Ephesians 4:31-32", "Ephesians 5:1-2", "Ephesians 6:10-18", "Philippians 1:3-11", "Philippians 1:20-26", "Philippians 2:1-11", "Philippians 2:12-18", "Philippians 3:7-14", "Philippians 4:4-9", "Philippians 4:10-13", "Colossians 1:9-14", "Colossians 1:15-20", "Colossians 2:6-10", "Colossians 3:1-4", "Colossians 3:12-17", "1 Thessalonians 3:9-13", "1 Thessalonians 4:13-18", "1 Thessalonians 5:4-11", "1 Thessalonians 5:12-24", "2 Thessalonians 2:13-17", "2 Thessalonians 3:3-5", "1 Timothy 1:12-17", "1 Timothy 4:12-16", "1 Timothy 6:11-16", "2 Timothy 1:6-14", "2 Timothy 2:1-7", "2 Timothy 3:14-17", "Titus 2:11-14", "Titus 3:4-7", "Philemon 4-7", "Hebrews 2:9-15", "Hebrews 4:14-16", "Hebrews 6:17-20", "Hebrews 10:19-25", "Hebrews 11:1-3", "Hebrews 11:8-16", "Hebrews 11:32-40", "Hebrews 12:1-3", "Hebrews 12:12-15", "Hebrews 13:1-6", "James 1:2-5", "James 1:16-18", "James 3:13-18", "James 5:13-16", "1 Peter 1:3-9", "1 Peter 2:4-10", "1 Peter 3:8-12", "1 Peter 4:8-11", "1 Peter 5:6-11", "2 Peter 1:3-8", "2 Peter 1:16-21", "1 John 1:5-9", "1 John 3:1-3", "1 John 3:16-20", "1 John 4:7-12", "1 John 4:16-19", "1 John 5:1-5", "2 John 5-8", "3 John 2-6", "Jude 20-25", "Revelation 1:12-18", "Revelation 4:1-6", "Revelation 5:8-14", "Revelation 7:9-17", "Revelation 12:10-12", "Revelation 19:1-9", "Revelation 21:1-5", "Revelation 21:22-27", "Revelation 22:1-5", "Revelation 22:16-21"];
function buildBibliaUrl(reference) {
  if (!reference) return null;
  const cleaned = reference.replace(/\s*\(ESV\)\s*$/i, "").trim();
  if (!cleaned) return null;
  const parts = cleaned.split(/\s+/);
  if (parts.length < 2) return null;
  let referencePart = parts.pop();
  const book = parts.join(" ");
  if (!book) return null;
  const colonIndex = referencePart.indexOf(":");
  let chapter = "";
  let verse = "";
  if (colonIndex >= 0) {
    chapter = referencePart.slice(0, colonIndex);
    verse = referencePart.slice(colonIndex + 1);
  } else if (/^\d+$/.test(referencePart)) {
    chapter = referencePart;
  } else {
    chapter = "1";
    verse = referencePart;
  }
  const normalizedBook = book.replace(/[^A-Za-z0-9]/g, "");
  if (!normalizedBook || !chapter) return null;
  const verseSegment = verse.replace(/\s+/g, "");
  const path = `${normalizedBook}${chapter}${verseSegment ? `.${verseSegment}` : ""}`;
  return `https://biblia.com/bible/esv/${path}`;
}
const CATECHISM_READINGS = [{
  slug: "p1s1c1a1",
  section: "Part One · Section One · Chapter One · Article 1",
  title: "The Desire for God",
  summary: "Our longing for truth and happiness is already a response to God's invitation."
}, {
  slug: "p1s1c1a2",
  section: "Part One · Section One · Chapter One · Article 2",
  title: "Ways of Coming to Know God",
  summary: "Creation and the human person point toward the Creator in whom all things hold together."
}, {
  slug: "p1s1c1a3",
  section: "Part One · Section One · Chapter One · Article 3",
  title: "The Knowledge of God According to the Church",
  summary: "Faith and reason together welcome God's self-revelation through history and Scripture."
}, {
  slug: "p1s1c2a1",
  section: "Part One · Section One · Chapter Two · Article 1",
  title: "The Revelation of God",
  summary: "God freely makes Himself known and invites humanity into covenant friendship."
}, {
  slug: "p1s1c2a2",
  section: "Part One · Section One · Chapter Two · Article 2",
  title: "The Transmission of Divine Revelation",
  summary: "Apostolic Tradition and Scripture faithfully hand on the Gospel from age to age."
}, {
  slug: "p1s1c2a3",
  section: "Part One · Section One · Chapter Two · Article 3",
  title: "Sacred Scripture",
  summary: "The inspired Word of God teaches truth for our salvation and nourishes the Church."
}, {
  slug: "p1s1c3a1",
  section: "Part One · Section One · Chapter Three · Article 1",
  title: "I Believe",
  summary: "Faith is a personal adherence to God and a free assent to all He has revealed."
}, {
  slug: "p1s1c3a2",
  section: "Part One · Section One · Chapter Three · Article 2",
  title: "We Believe",
  summary: "The Church, as the Body of Christ, professes a shared faith handed on from the apostles."
}, {
  slug: "p2s1c1a1",
  section: "Part Two · Section One · Chapter One · Article 1",
  title: "The Liturgy – Work of the Holy Trinity",
  summary: "Father, Son, and Spirit draw us into the saving mystery through the Church's worship."
}, {
  slug: "p2s1c1a2",
  section: "Part Two · Section One · Chapter One · Article 2",
  title: "The Paschal Mystery in the Church's Sacraments",
  summary: "Christ's death and resurrection are made present so that grace may bear fruit in us."
}, {
  slug: "p2s1c2a1",
  section: "Part Two · Section One · Chapter Two · Article 1",
  title: "Celebrating the Church's Liturgy",
  summary: "Earthly liturgy joins the heavenly worship as the whole Church participates in Christ's prayer."
}, {
  slug: "p2s1c2a2",
  section: "Part Two · Section One · Chapter Two · Article 2",
  title: "Liturgical Diversity and the Unity of the Mystery",
  summary: "Various rites express the same faith while safeguarding the unity of the sacramental life."
}, {
  slug: "p2s2c1a1",
  section: "Part Two · Section Two · Chapter One · Article 1",
  title: "The Sacrament of Baptism",
  summary: "Through water and the Spirit we are freed from sin and reborn as children of God."
}, {
  slug: "p2s2c1a2",
  section: "Part Two · Section Two · Chapter One · Article 2",
  title: "The Sacrament of Confirmation",
  summary: "The anointing with chrism seals us with the Spirit and strengthens us for mission."
}, {
  slug: "p2s2c1a3",
  section: "Part Two · Section Two · Chapter One · Article 3",
  title: "The Most Holy Eucharist",
  summary: "Christ's Body and Blood nourish the Church and unite us in thanksgiving and communion."
}, {
  slug: "p2s2c2a4",
  section: "Part Two · Section Two · Chapter Two · Article 4",
  title: "The Sacrament of Penance and Reconciliation",
  summary: "In mercy Christ heals our sins and restores us to communion with God and neighbor."
}, {
  slug: "p2s2c2a5",
  section: "Part Two · Section Two · Chapter Two · Article 5",
  title: "The Anointing of the Sick",
  summary: "Christ sustains the suffering with grace, union to His Passion, and hope of healing."
}, {
  slug: "p2s2c3a6",
  section: "Part Two · Section Two · Chapter Three · Article 6",
  title: "The Sacrament of Holy Orders",
  summary: "Through ordination Christ's mission continues in bishops, priests, and deacons."
}, {
  slug: "p2s2c3a7",
  section: "Part Two · Section Two · Chapter Three · Article 7",
  title: "The Sacrament of Matrimony",
  summary: "Marriage images Christ's faithful love and becomes a path of holiness for spouses."
}, {
  slug: "p2s2c4a1",
  section: "Part Two · Section Two · Chapter Four · Article 1",
  title: "Sacramentals",
  summary: "Blessings and sacred signs dispose us to receive grace and sanctify daily life."
}, {
  slug: "p3s1c1a1",
  section: "Part Three · Section One · Chapter One · Article 1",
  title: "Man: The Image of God",
  summary: "Every person shares God's dignity and is called to reflect His love in freedom."
}, {
  slug: "p3s1c1a2",
  section: "Part Three · Section One · Chapter One · Article 2",
  title: "Our Vocation to Beatitude",
  summary: "God invites us into divine happiness through the Beatitudes and life in the Spirit."
}, {
  slug: "p3s1c1a3",
  section: "Part Three · Section One · Chapter One · Article 3",
  title: "Man's Freedom",
  summary: "Freedom flourishes in choosing the good and grows with grace and virtue."
}, {
  slug: "p3s1c1a4",
  section: "Part Three · Section One · Chapter One · Article 4",
  title: "The Moral Act",
  summary: "Human acts are shaped by their object, intention, and circumstances in light of truth."
}, {
  slug: "p3s1c1a5",
  section: "Part Three · Section One · Chapter One · Article 5",
  title: "The Morality of the Passions",
  summary: "Emotions are ordered toward the good when guided by reason and charity."
}, {
  slug: "p3s1c1a6",
  section: "Part Three · Section One · Chapter One · Article 6",
  title: "Moral Conscience",
  summary: "Conscience is the inner sanctuary where we discern God's voice and choose the good."
}, {
  slug: "p3s1c1a7",
  section: "Part Three · Section One · Chapter One · Article 7",
  title: "The Virtues",
  summary: "Theological and moral virtues steady us on the path of holiness and love."
}, {
  slug: "p3s1c1a8",
  section: "Part Three · Section One · Chapter One · Article 8",
  title: "Sin",
  summary: "Sin wounds our communion with God, yet grace offers repentance and new life."
}, {
  slug: "p4s1c1a1",
  section: "Part Four · Section One · Chapter One · Article 1",
  title: "Prayer in the Christian Life",
  summary: "Prayer springs from God's thirst for us and our response of love in faith."
}, {
  slug: "p4s1c2a1",
  section: "Part Four · Section One · Chapter Two · Article 1",
  title: "The Revelation of Prayer",
  summary: "Scripture unveils how God's people learned to pray throughout salvation history."
}, {
  slug: "p4s1c3a1",
  section: "Part Four · Section One · Chapter Three · Article 1",
  title: "Expressions of Prayer",
  summary: "Vocal, meditative, and contemplative prayer draw us into the mystery of God's presence."
}, {
  slug: "p4s1c3a2",
  section: "Part Four · Section One · Chapter Three · Article 2",
  title: "The Battle of Prayer",
  summary: "Perseverance, humility, and trust sustain us amid distractions and spiritual struggle."
}];
const SCRIPTURE_SEED_PLAN = SCRIPTURE_SEED_REFERENCES.map((reference, index) => ({
  reference,
  empyreum: companions.scripture + passageBase + passages[reference],
  focus: SCRIPTURE_FOCUS_ROTATION[index % SCRIPTURE_FOCUS_ROTATION.length],
  url: buildBibliaUrl(reference)
}));
function getDayOfYearIndex(dateISO) {
  if (!dateISO) return 0;
  const parts = dateISO.split("-").map(part => Number(part));
  if (parts.length !== 3 || parts.some(part => Number.isNaN(part))) return 0;
  const [year, month, day] = parts;
  const target = Date.UTC(year, month - 1, day);
  const start = Date.UTC(year, 0, 1);
  return Math.floor((target - start) / 86400000);
}
function getRosaryMysteryForDate(dateISO) {
  if (!dateISO) return null;
  const target = new Date(`${dateISO}T00:00:00`);
  if (Number.isNaN(target.getTime())) return null;
  const dayOfWeek = target.getDay();
  const key = ROSARY_SCHEDULE[dayOfWeek];
  if (!key) return null;
  const base = ROSARY_MYSTERIES[key];
  if (!base) return null;
  return {
    ...base,
    dayName: ROSARY_DAY_NAMES[dayOfWeek]
  };
}
function getScriptureSeedSuggestion(dateISO) {
  if (!dateISO) return null;
  const index = getDayOfYearIndex(dateISO);
  if (Number.isNaN(index)) return null;
  return SCRIPTURE_SEED_PLAN[index % SCRIPTURE_SEED_PLAN.length];
}
function getCatechismSuggestion(dateISO) {
  if (!dateISO) return null;
  const index = getDayOfYearIndex(dateISO);
  if (Number.isNaN(index)) return null;
  return CATECHISM_READINGS[index % CATECHISM_READINGS.length];
}
const LECTIO_PROMPTS = ["Read slowly and notice a word or phrase that shimmers.", "Listen for Christ speaking the passage directly to you.", "How does this scripture invite you to act in love today?", "Rest in silence after reading—receive the gift rather than striving."];
const JOURNAL_PROMPTS = ["Where did you sense consolation or desolation today?", "Name a person you want to hold in prayer right now.", "What invitation from God feels most alive this evening?", "What resistance or distraction surfaced, and how might grace meet it?", "Celebrate one small victory of faithfulness from today."];
const EXAMEN_PROMPTS = ["Review the day with gratitude and note any gentle surprises.", "Ask the Spirit to show a moment you wish had gone differently.", "Is there someone to forgive—or to ask forgiveness from?", "Offer tomorrow to God, trusting grace for what you cannot control."];
const PRACTICE_SPOTLIGHTS = [{
  title: "Breath Prayer Reset",
  body: "Pause for four slow breaths. On the inhale pray ‘Jesus, Son of God’; on the exhale ‘have mercy on me.’"
}, {
  title: "Lectio Anchor",
  body: "Try reading the day’s scripture aloud three times, listening for a word that stays with you through the day."
}, {
  title: "Embodied Blessing",
  body: "Place a hand over your heart and bless your body for carrying you. Offer kindness to any tense place."
}, {
  title: "Nightly Surrender",
  body: "Before sleep, picture placing the day into God’s hands. Notice what feels hard to release and breathe out gently."
}, {
  title: "Community Check-In",
  body: "Send a short note to a spiritual friend sharing one gratitude and one need for prayer."
}];
const {
  useCallback,
  useEffect,
  useRef,
  useState
} = React;
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));
const STORE_KEY = "zc_tracker_v1";
const THEME_KEY = "zc_theme";
const PREFS_KEY = "zc_preferences_v1";
const REMINDER_STATE_KEY = "zc_reminder_state_v1";
const DATE_KEY_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const randomId = () => Math.random().toString(36).slice(2, 10);
const blankDay = date => ({
  date,
  scripture: "",
  notes: "",
  morning: {
    consecration: false,
    angelus: false,
    benedictus: false,
    breathMinutes: 0,
    jesusPrayerCount: 0
  },
  midday: {
    stillness: false,
    bodyBlessing: false,
    angelus: false
  },
  evening: {
    examen: false,
    angelus: false,
    magnificat: false,
    rosaryDecades: 0,
    actOfContrition: false,
    gratitudePrayer: false
  },
  temptations: {
    urgesNoted: 0,
    lapses: 0,
    victories: 0
  },
  weekly: {
    mass: false,
    adoration: false,
    confession: false,
    fasting: false,
    accountability: false,
    sabbath: false,
    service: false,
    direction: false
  },
  mood: "",
  contextTags: [],
  customMetrics: {}
});
const WEEKLY_ANCHORS = [{
  key: "mass",
  label: "Sunday Mass"
}, {
  key: "adoration",
  label: "Eucharistic adoration"
}, {
  key: "confession",
  label: "Confession"
}, {
  key: "fasting",
  label: "Fasting / abstinence"
}, {
  key: "accountability",
  label: "Accountability check-in"
}, {
  key: "sabbath",
  label: "Sabbath rest"
}, {
  key: "service",
  label: "Service / mercy outreach"
}, {
  key: "direction",
  label: "Spiritual direction check-in"
}];
const WEEKLY_ANCHOR_LABELS = WEEKLY_ANCHORS.reduce((acc, anchor) => {
  acc[anchor.key] = anchor.label;
  return acc;
}, {});
const MOOD_OPTIONS = [{
  value: "joyful",
  label: "Joyful",
  emoji: "😊"
}, {
  value: "grateful",
  label: "Grateful",
  emoji: "🙏"
}, {
  value: "peaceful",
  label: "Peaceful",
  emoji: "🕊️"
}, {
  value: "tender",
  label: "Tender",
  emoji: "💗"
}, {
  value: "wrestling",
  label: "Wrestling",
  emoji: "😔"
}, {
  value: "weary",
  label: "Weary",
  emoji: "😴"
}, {
  value: "hopeful",
  label: "Hopeful",
  emoji: "🌅"
}];
const TAG_SUGGESTIONS = ["gratitude", "lament", "discernment", "family", "stillness", "healing", "mercy", "service", "intercession", "rest"];
const DEFAULT_REMINDERS = {
  morning: {
    enabled: false,
    time: "07:00",
    label: "Morning consecration"
  },
  midday: {
    enabled: false,
    time: "12:30",
    label: "Midday stillness"
  },
  evening: {
    enabled: false,
    time: "21:30",
    label: "Evening examen"
  }
};
const DEFAULT_PREFERENCES = {
  onboardingComplete: false,
  showGuidedPrompts: true,
  customMetrics: [],
  reminders: DEFAULT_REMINDERS,
  allowNotifications: false,
  spotlightIndex: 0,
  tomorrowPlan: ""
};
const normalizeDay = (input = {}) => ({
  date: input.date || todayISO(),
  scripture: input.scripture ?? "",
  notes: input.notes ?? "",
  morning: {
    consecration: input.morning?.consecration ?? false,
    angelus: input.morning?.angelus ?? false,
    benedictus: input.morning?.benedictus ?? false,
    breathMinutes: input.morning?.breathMinutes ?? 0,
    jesusPrayerCount: input.morning?.jesusPrayerCount ?? 0
  },
  midday: {
    stillness: input.midday?.stillness ?? false,
    bodyBlessing: input.midday?.bodyBlessing ?? false,
    angelus: input.midday?.angelus ?? false
  },
  evening: {
    examen: input.evening?.examen ?? false,
    angelus: input.evening?.angelus ?? false,
    magnificat: input.evening?.magnificat ?? false,
    rosaryDecades: input.evening?.rosaryDecades ?? 0,
    actOfContrition: input.evening?.actOfContrition ?? false,
    gratitudePrayer: input.evening?.gratitudePrayer ?? false
  },
  temptations: {
    urgesNoted: input.temptations?.urgesNoted ?? 0,
    lapses: input.temptations?.lapses ?? 0,
    victories: input.temptations?.victories ?? 0
  },
  weekly: {
    mass: input.weekly?.mass ?? false,
    adoration: input.weekly?.adoration ?? false,
    confession: input.weekly?.confession ?? false,
    fasting: input.weekly?.fasting ?? false,
    accountability: input.weekly?.accountability ?? false,
    sabbath: input.weekly?.sabbath ?? false,
    service: input.weekly?.service ?? false,
    direction: input.weekly?.direction ?? false
  },
  mood: input.mood ?? "",
  contextTags: Array.isArray(input.contextTags) ? input.contextTags : [],
  customMetrics: input.customMetrics ?? {}
});
function sanitizeReminder(reminder, fallback) {
  const base = fallback || {
    enabled: false,
    time: "00:00",
    label: ""
  };
  if (!reminder || typeof reminder !== "object") {
    return {
      ...base
    };
  }
  return {
    enabled: Boolean(reminder.enabled),
    time: typeof reminder.time === "string" ? reminder.time : base.time,
    label: typeof reminder.label === "string" ? reminder.label : base.label
  };
}
function sanitizeReminders(reminders) {
  return {
    morning: sanitizeReminder(reminders?.morning, DEFAULT_REMINDERS.morning),
    midday: sanitizeReminder(reminders?.midday, DEFAULT_REMINDERS.midday),
    evening: sanitizeReminder(reminders?.evening, DEFAULT_REMINDERS.evening)
  };
}
function loadReminderState() {
  try {
    const raw = localStorage.getItem(REMINDER_STATE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === "object" ? parsed : {};
  } catch {
    return {};
  }
}
function saveReminderState(state) {
  try {
    localStorage.setItem(REMINDER_STATE_KEY, JSON.stringify(state));
  } catch (e) {
    console.warn("Unable to persist reminder state", e);
  }
}
function parseReminderTime(timeStr) {
  if (!timeStr || typeof timeStr !== "string") return null;
  const parts = timeStr.split(":");
  if (parts.length < 2) return null;
  const hours = Number(parts[0]);
  const minutes = Number(parts[1]);
  if (!Number.isFinite(hours) || !Number.isFinite(minutes)) return null;
  const d = new Date();
  d.setHours(hours, minutes, 0, 0);
  return d;
}
function useReminders(reminders, allowNotifications) {
  const [activeReminder, setActiveReminder] = useState(null);
  useEffect(() => {
    if (!reminders) return undefined;
    let mounted = true;
    const checkReminders = async () => {
      const now = new Date();
      const state = loadReminderState();
      const entries = Object.entries(reminders);
      for (const [id, reminder] of entries) {
        if (!reminder?.enabled) continue;
        const scheduled = parseReminderTime(reminder.time);
        if (!scheduled) continue;
        if (now.getTime() < scheduled.getTime()) continue;
        const diff = now.getTime() - scheduled.getTime();
        if (diff > 45 * 60 * 1000) continue;
        const dayKey = todayISO();
        const record = state[id] || {};
        if (record.done === dayKey) continue;
        if (record.snoozedUntil && now.getTime() < record.snoozedUntil) continue;
        if (allowNotifications && typeof Notification !== "undefined") {
          if (Notification.permission === "granted") {
            if (record.notified !== dayKey) {
              try {
                new Notification("Regula", {
                  body: "Prayer reminder"
                });
                saveReminderState({
                  ...state,
                  [id]: {
                    ...record,
                    notified: dayKey
                  }
                });
              } catch {}
            }
          }
        }
        if (mounted) {
          setActiveReminder({
            id,
            ...reminder,
            scheduled
          });
        }
        break;
      }
    };
    checkReminders();
    const interval = window.setInterval(checkReminders, 60 * 1000);
    return () => {
      mounted = false;
      window.clearInterval(interval);
    };
  }, [reminders, allowNotifications]);
  const markReminderDone = useCallback(id => {
    const state = loadReminderState();
    state[id] = {
      ...(state[id] || {}),
      done: todayISO(),
      snoozedUntil: null
    };
    saveReminderState(state);
    setActiveReminder(prev => prev?.id === id ? null : prev);
  }, []);
  const snoozeReminder = useCallback((id, minutes = 10) => {
    const state = loadReminderState();
    const until = Date.now() + minutes * 60 * 1000;
    state[id] = {
      ...(state[id] || {}),
      snoozedUntil: until
    };
    saveReminderState(state);
    setActiveReminder(prev => prev?.id === id ? null : prev);
  }, []);
  const requestNotifications = useCallback(async () => {
    if (typeof Notification === "undefined") return false;
    if (Notification.permission === "granted") return true;
    const permission = await Notification.requestPermission();
    return permission === "granted";
  }, []);
  return {
    activeReminder,
    markReminderDone,
    snoozeReminder,
    requestNotifications
  };
}
const pad = n => String(n).padStart(2, "0");
const ymd = d => [d.getFullYear(), pad(d.getMonth() + 1), pad(d.getDate())].join("-");
const todayISO = () => ymd(new Date());
const local = d => new Date(d + "T12:00:00");
const validDate = d => DATE_KEY_REGEX.test(d) && ymd(local(d)) === d && d >= "1000-01-01";
const shift = (d, n) => {
  const x = local(d);
  x.setDate(x.getDate() + n);
  return ymd(x);
};
const week = d => shift(d, -local(d).getDay());
const fmt = (d, opts = {
  day: "numeric",
  month: "short",
  year: "numeric"
}) => local(d).toLocaleDateString("en-GB", opts);
const periods = ["morning", "midday", "evening"];
const seasonNames = ["Ordinary", "Busy", "Rest", "Retreat", "Penitential", "Festal"];
const frequencies = ["Daily", "Weekly", "Monthly", "Occasional", "Seasonal"];
const practices = {
  morning: {
    consecration: "Morning consecration",
    angelus: "Angelus",
    benedictus: "Benedictus",
    breathMinutes: "Breath meditation (min)",
    jesusPrayerCount: "Jesus Prayer"
  },
  midday: {
    stillness: "Stillness pause",
    angelus: "Angelus",
    bodyBlessing: "Body blessing"
  },
  evening: {
    examen: "Examen",
    angelus: "Angelus",
    magnificat: "Magnificat",
    rosaryDecades: "Rosary decades",
    actOfContrition: "Act of Contrition",
    gratitudePrayer: "Gratitude prayer"
  },
  weekly: WEEKLY_ANCHOR_LABELS,
  temptations: {
    urgesNoted: "Urges noted",
    lapses: "Lapses",
    victories: "Victories"
  }
};
const defaults = {
  ...DEFAULT_PREFERENCES,
  gentle: true,
  sensitive: false,
  hidden: [],
  season: "Ordinary",
  theme: "system",
  compact: false,
  precepts: false,
  chime: false,
  wake: false,
  hideTime: false
};
const hasPractice = d => periods.some(k => Object.values(d[k]).some(Boolean));
const isEntry = d => hasPractice(d) || !!(d.notes.trim() || d.scripture.trim() || d.contextTags.length || d.mood || Object.keys(d.customMetrics).length || Object.values(d.temptations).some(Boolean));
const record = o => o !== null && typeof o === "object" && !Array.isArray(o);
function check(ok, why = "Invalid backup format") {
  if (!ok) throw Error(why);
}
function parseDays(raw) {
  check(record(raw));
  const out = {};
  for (const [date, value] of Object.entries(raw)) {
    check(validDate(date) && record(value) && (!value.date || date === value.date), "Invalid date or record");
    const shape = blankDay(date);
    check(Object.keys(value).some(k => k !== "date" && Object.hasOwn(shape, k)), "Empty record");
    for (const [k, x] of Object.entries(value)) {
      check(Object.hasOwn(shape, k), "Unknown daily field");
      if (k === "contextTags") check(Array.isArray(x) && x.every(t => typeof t === "string"));else if (record(shape[k])) {
        check(record(x));
        for (const [field, n] of Object.entries(x)) {
          if (k === "customMetrics") check(Number.isFinite(n) && !(field in Object.prototype));else check(Object.hasOwn(shape[k], field) && typeof n === typeof shape[k][field] && (typeof n === "boolean" || Number.isFinite(n) && n >= 0));
        }
      } else check(typeof x === "string");
    }
    out[date] = normalizeDay({
      ...value,
      date
    });
  }
  return out;
}
function parsePrefs(raw) {
  check(record(raw));
  const p = {
    ...defaults,
    ...raw
  };
  for (const g of periods) if (p.reminders?.[g]?.time === "") p.reminders[g] = {
    ...DEFAULT_REMINDERS[g],
    enabled: false
  };
  for (const k of Object.keys(defaults)) check(typeof p[k] === typeof defaults[k]);
  check(Array.isArray(p.hidden) && p.hidden.every(x => typeof x === "string") && Array.isArray(p.customMetrics) && seasonNames.includes(p.season) && ["system", "dark", "light"].includes(p.theme));
  check(typeof p.spotlightIndex === "number" && Number.isInteger(p.spotlightIndex) && p.spotlightIndex >= 0);
  check(record(p.reminders));
  for (const r of Object.values(p.reminders)) check(record(r) && typeof r.enabled === "boolean" && /^([01]\d|2[0-3]):[0-5]\d$/.test(r.time) && (!r.label || typeof r.label === "string"));
  const ids = new Set();
  for (const m of p.customMetrics) {
    check(record(m) && typeof m.id === "string" && m.id && !(m.id in Object.prototype) && !ids.has(m.id) && typeof m.name === "string" && (!m.unit || typeof m.unit === "string") && (!m.frequency || frequencies.includes(m.frequency)) && (!m.season || seasonNames.includes(m.season)));
    ids.add(m.id);
  }
  return {
    ...p,
    reminders: sanitizeReminders(p.reminders)
  };
}
function readBackup(raw) {
  check(record(raw));
  const wrapped = Object.hasOwn(raw, "data");
  if (wrapped) check([undefined, 1, 2, 3].includes(raw.version), "Unsupported version");
  const data = parseDays(wrapped ? raw.data : raw);
  check(Object.keys(data).length || wrapped && raw.preferences, "No records");
  return {
    data,
    prefs: wrapped && raw.preferences ? parsePrefs(raw.preferences) : null
  };
}
function download(value, ext = "json") {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([ext === "json" ? JSON.stringify(value) : value], {
    type: ext === "csv" ? "text/csv" : ext === "txt" ? "text/plain" : "application/json"
  }));
  a.download = "regula-" + todayISO() + "." + ext;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
}
function csv(data, metrics) {
  const groups = Object.keys(practices);
  const rows = [["Date", "Notes", "Scripture", "Mood", "Tags", ...groups.flatMap(g => Object.keys(practices[g]).map(k => g + "." + k)), ...metrics.map(m => m.name)]];
  for (const d of Object.values(data).sort((a, b) => a.date.localeCompare(b.date))) rows.push([d.date, d.notes, d.scripture, d.mood, d.contextTags.join(", "), ...groups.flatMap(g => Object.keys(practices[g]).map(k => d[g][k])), ...metrics.map(m => d.customMetrics[m.id] ?? "")]);
  return rows.map(row => row.map(v => '"' + (typeof v === "string" && /^\s*[=+@-]/.test(v) ? "'" : "") + String(v).replaceAll('"', '""') + '"').join(",")).join("\r\n");
}
function initial() {
  let raw, settings;
  try {
    raw = localStorage.getItem(STORE_KEY);
    settings = localStorage.getItem(PREFS_KEY);
    const parsed = JSON.parse(settings ?? "{}");
    check(record(parsed));
    const theme = localStorage.getItem(THEME_KEY) || "system";
    return {
      raw,
      settings,
      data: parseDays(JSON.parse(raw ?? "{}")),
      prefs: parsePrefs({
        theme,
        ...parsed
      })
    };
  } catch {
    return {
      failed: true,
      raw,
      settings
    };
  }
}
function useStore(start) {
  const [state, set] = useState(start);
  const [error, warn] = useState("");
  useEffect(() => {
    function stale(event) {
      if ([null, STORE_KEY, PREFS_KEY].includes(event.key)) warn("Storage changed in another tab. Reload to see the latest version. Export any edits you need to keep first.");
    }
    window.addEventListener("storage", stale);
    return () => window.removeEventListener("storage", stale);
  }, []);
  const previous = useRef(start);
  const saved = useRef([start.raw, start.settings]);
  const backup = () => download({
    version: 3,
    exportedAt: new Date().toISOString(),
    data: state.data,
    preferences: state.prefs
  });
  function commit(data, prefs) {
    const keys = [STORE_KEY, PREFS_KEY];
    const next = [!error && data === state.data ? saved.current[0] : JSON.stringify(data), !error && prefs === state.prefs ? saved.current[1] : JSON.stringify(prefs)];
    previous.current = state;
    set({
      data,
      prefs
    });
    try {
      check(keys.every((k, i) => localStorage.getItem(k) === saved.current[i]));
      let wrote = false;
      try {
        if (next[0] !== saved.current[0]) {
          localStorage.setItem(keys[0], next[0]);
          wrote = true;
        }
        if (next[1] !== saved.current[1]) localStorage.setItem(keys[1], next[1]);
      } catch (e) {
        if (wrote) {
          if (saved.current[0] === null) localStorage.removeItem(keys[0]);else localStorage.setItem(keys[0], saved.current[0]);
        }
        throw e;
      }
      saved.current = next;
      warn("");
      return true;
    } catch {
      warn("Changes are only in this tab. Storage may be full or another tab has changed Regula. Download a rescue copy before reloading.");
    }
  }
  useEffect(() => {
    if (!error) return;
    function stop(e) {
      e.preventDefault();
      e.returnValue = true;
    }
    window.addEventListener("beforeunload", stop);
    return () => window.removeEventListener("beforeunload", stop);
  }, [error]);
  return {
    ...state,
    error,
    backup,
    commit,
    change: patch => commit(state.data, {
      ...state.prefs,
      ...patch
    }),
    write: data => commit(data, state.prefs),
    undo: () => commit(previous.current.data, previous.current.prefs),
    canUndo: state !== start
  };
}
const TIMER_KEY = "regula_session";
const secondsAt = (s, now) => Math.floor(Math.max(0, s.elapsed + (s.start ? now - s.start : 0)) / 1000);
function usePrayer(prefs) {
  const [session, setSession] = useState(() => {
    try {
      return JSON.parse(sessionStorage.getItem(TIMER_KEY));
    } catch {
      return null;
    }
  });
  const [now, tick] = useState(Date.now);
  const [awake, setAwake] = useState(false);
  const [failed, fail] = useState(false);
  const running = !!session?.start;
  const seconds = session ? secondsAt(session, now) : 0;
  const ended = !!session?.target && seconds >= session.target;
  function save(s) {
    tick(Date.now());
    setSession(s);
    try {
      if (s) sessionStorage.setItem(TIMER_KEY, JSON.stringify(s));else sessionStorage.removeItem(TIMER_KEY);
      fail(false);
    } catch {
      fail(true);
    }
  }
  useEffect(() => {
    if (!running) return;
    const update = () => tick(Date.now());
    const id = setInterval(update, 500);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(id);
      document.removeEventListener("visibilitychange", update);
    };
  }, [running]);
  useEffect(() => {
    if (!running || !prefs.wake) return;
    let disposed = false,
      lock;
    async function request() {
      if (document.hidden) return;
      try {
        const result = await navigator.wakeLock.request("screen");
        if (disposed) {
          result.release();
          return;
        }
        lock = result;
        setAwake(true);
        result.addEventListener("release", () => {
          if (!disposed) setAwake(false);
        });
      } catch {
        setAwake(false);
      }
    }
    request();
    document.addEventListener("visibilitychange", request);
    return () => {
      disposed = true;
      lock?.release();
      setAwake(false);
      document.removeEventListener("visibilitychange", request);
    };
  }, [running, prefs.wake]);
  useEffect(() => {
    if (ended && running) {
      save({
        ...session,
        start: 0,
        elapsed: session.target * 1000
      });
      if (prefs.chime) playChime();
    }
  }, [ended, running]);
  return {
    session,
    running,
    ended,
    seconds,
    awake,
    failed,
    save
  };
}
function Companion({
  href,
  children
}) {
  return React.createElement("a", {
    className: "companion",
    href: href,
    target: "_blank",
    rel: "noopener noreferrer"
  }, children, React.createElement("span", {
    "aria-hidden": "true"
  }, " \u2197\uFE0E"), React.createElement("span", {
    className: "visuallyHidden"
  }, " (opens in a new tab)"));
}
function PassageLink({
  seed
}) {
  return React.createElement(Companion, {
    href: seed.empyreum
  }, "Read ", seed.reference, " in Empyreum (WEB British)");
}
function Prayer({
  ctx,
  timer
}) {
  const {
    date,
    prefs: p,
    change,
    day,
    field,
    data,
    write
  } = ctx;
  const {
    session: s,
    running,
    ended,
    seconds,
    awake,
    save
  } = timer;
  const [minutes, setMinutes] = useState(0);
  const [note, setNote] = useState("");
  const [focus, focusOn] = useState(!!s);
  const [guide, setGuide] = useState(0);
  const [silent, setSilent] = useState(!!s?.silent);
  const mystery = getRosaryMysteryForDate(date);
  const seed = getScriptureSeedSuggestion(date);
  const cat = getCatechismSuggestion(date);
  const spot = PRACTICE_SPOTLIGHTS[p.spotlightIndex % PRACTICE_SPOTLIGHTS.length];
  const remaining = s?.target ? Math.max(0, s.target - seconds) : seconds;
  const elapsed = s?.target ? Math.min(seconds, s.target) : seconds;
  const logging = Math.floor(elapsed / 60);
  const heading = useRef();
  function start() {
    if (p.chime) playChime();
    setNote("");
    save({
      date,
      start: Date.now(),
      elapsed: 0,
      target: 60 * minutes,
      silent
    });
    focusOn(true);
    heading.current?.focus();
  }
  function finish(log) {
    if (log) {
      const d = data[s.date] || blankDay(s.date);
      write({
        ...data,
        [s.date]: {
          ...d,
          morning: {
            ...d.morning,
            breathMinutes: d.morning.breathMinutes + logging
          }
        }
      });
    }
    if (p.chime && !ended) playChime();
    save(null);
    focusOn(false);
    setNote(log ? "Added " + logging + " min to " + fmt(s.date) + "." : "Session closed without recording.");
    heading.current?.focus();
  }
  const tips = [JESUS_PRAYER_TOOLTIP, BREATHE_MEDITATION_TOOLTIP, STILLNESS_PAUSE_TOOLTIP, BODY_BLESSING_TOOLTIP, GRATITUDE_PRAYER_TOOLTIP];
  return React.createElement("div", {
    className: "columns"
  }, React.createElement("section", {
    className: "panel timer " + (s && focus ? "still" : "")
  }, React.createElement("h2", {
    tabIndex: "-1",
    ref: heading
  }, "Quiet prayer"), React.createElement("p", {
    role: "status"
  }, s ? (ended ? "Time complete" : running ? "In prayer" : "Paused") + " · " + fmt(s.date) : note), !s ? React.createElement(React.Fragment, null, React.createElement("p", null, "Rest in silence with Christ."), React.createElement("label", null, "Duration", React.createElement("select", {
    value: minutes,
    onChange: e => setMinutes(+e.target.value)
  }, React.createElement("option", {
    value: "0"
  }, "Open ended"), [1, 3, 5, 10, 15, 20, 30, 45, 60].map(n => React.createElement("option", {
    key: n,
    value: n
  }, n, " minutes")))), React.createElement(Toggle, {
    label: "Pray without a record",
    value: silent,
    set: setSilent
  }), React.createElement(Toggle, {
    label: "Opening and closing chimes",
    value: p.chime,
    set: chime => change({
      chime
    })
  }), React.createElement(Toggle, {
    label: "Keep screen awake",
    value: p.wake,
    set: wake => change({
      wake
    })
  })) : null, React.createElement(Toggle, {
    label: "Hide clock",
    value: p.hideTime,
    set: hideTime => change({
      hideTime
    })
  }), !s ? React.createElement("button", {
    className: "primary wide",
    onClick: start
  }, "Begin prayer") : React.createElement(React.Fragment, null, React.createElement("div", {
    className: "clock",
    "aria-live": "off"
  }, p.hideTime ? React.createElement("img", {
    src: "assets/mark.svg",
    alt: ""
  }) : pad(Math.floor(remaining / 60)) + ":" + pad(remaining % 60)), timer.failed && React.createElement("p", {
    role: "alert"
  }, "Session will be lost on reload."), p.wake && running && React.createElement("small", null, awake ? "Screen awake" : "Screen may lock"), React.createElement("div", {
    className: "actions"
  }, !ended && React.createElement("button", {
    className: "primary",
    onClick: () => save(running ? {
      ...s,
      elapsed: s.elapsed + Date.now() - s.start,
      start: 0
    } : {
      ...s,
      start: Date.now()
    })
  }, running ? "Pause" : "Resume"), React.createElement("button", {
    onClick: () => finish(false)
  }, s.silent ? "Finish" : "Finish without logging"), !s.silent && logging > 0 && React.createElement("button", {
    className: "primary",
    onClick: () => finish(true)
  }, "Log ", logging, " min & finish"), React.createElement("button", {
    onClick: () => focusOn(!focus)
  }, focus ? "Show prayer aids" : "Quiet view")), !s.silent && !logging && React.createElement("small", null, "Logging is available after one full minute."))), (!s || !focus) && React.createElement(React.Fragment, null, React.createElement("section", {
    className: "panel"
  }, React.createElement("h2", null, "Prayer aids"), React.createElement("p", null, tips[guide]), React.createElement("button", {
    onClick: () => setGuide((guide + 1) % tips.length)
  }, "Next prayer aid"), React.createElement(Counter, {
    label: "Jesus Prayer",
    value: day.morning.jesusPrayerCount,
    set: v => field("morning", "jesusPrayerCount", v)
  }), React.createElement("h2", null, mystery.title), React.createElement("p", null, mystery.meditation), React.createElement("ol", null, mystery.decades.map(x => React.createElement("li", {
    key: x
  }, x))), React.createElement(Companion, {
    href: mystery.chant
  }, "Chanted Rosary \xB7 ", mystery.title), React.createElement(Counter, {
    label: "Rosary decades",
    value: day.evening.rosaryDecades,
    set: v => field("evening", "rosaryDecades", v)
  })), React.createElement("section", {
    className: "panel"
  }, React.createElement("h2", null, "Scripture seed"), React.createElement("a", {
    href: seed.url,
    target: "_blank",
    rel: "noreferrer"
  }, seed.reference, " (ESV) \u2197\uFE0E"), React.createElement("p", null, "Reflection \xB7 ", seed.focus), React.createElement("details", null, React.createElement("summary", null, "Lectio divina"), LECTIO_PROMPTS.map(x => React.createElement("p", {
    key: x
  }, x))), React.createElement(PassageLink, {
    seed: seed
  }), React.createElement(Companion, {
    href: companions.psalter
  }, "Pray the Kathisma Psalter"), React.createElement("h3", null, "Catechism \xB7 editorial reflection"), React.createElement("strong", null, cat.title), React.createElement("p", null, cat.summary), React.createElement(Companion, {
    href: companions.catechesis
  }, "Explore the faith with CORE"), React.createElement("small", null, "Personal reading suggestions. External readings require a connection.")), React.createElement("section", {
    className: "panel"
  }, React.createElement("h2", null, spot.title), React.createElement("p", null, spot.body), React.createElement("button", {
    onClick: () => change({
      spotlightIndex: (p.spotlightIndex + 1) % PRACTICE_SPOTLIGHTS.length
    })
  }, "Another practice"), React.createElement("h3", null, "Prayer links"), Object.entries({
    Angelus: companions.angelus,
    "Consecration · 33-day preparation": companions.consecration,
    "Act of Marian consecration": MARIAN_CONSECRATION_URL,
    Benedictus: BENEDICTUS_PRAYER_URL,
    Magnificat: MAGNIFICAT_PRAYER_URL,
    "Act of Contrition": ACT_OF_CONTRITION_URL
  }).map(([name, url]) => React.createElement(Companion, {
    key: name,
    href: url
  }, name)))));
}
const precepts = [{
  name: "Attention",
  question: "Where was I truly present today?"
}, {
  name: "Non-attachment",
  question: "What was I willing to release?"
}, {
  name: "Discipline",
  question: "What small act of faithfulness did I undertake?"
}, {
  name: "Humility",
  question: "Where did I allow myself to receive?"
}, {
  name: "Hospitality",
  question: "Whom did I make room for?"
}, {
  name: "Joy",
  question: "Where did I encounter unexpected delight?"
}, {
  name: "Love",
  question: "How did I give myself for another?"
}];
function visibleEntry(d, p) {
  return isEntry(p.sensitive ? d : {
    ...d,
    temptations: {}
  });
}
function Journal({
  ctx
}) {
  const {
    data,
    date,
    day,
    patch,
    prefs: p,
    field,
    pick
  } = ctx;
  const [query, search] = useState("");
  const [limit, more] = useState(8);
  const [tag, setTag] = useState("");
  const [prompt, next] = useState(0);
  const [anniversary, only] = useState(false);
  const tags = day.contextTags;
  const precept = precepts[local(date).getDay()];
  function toggle(t) {
    if (t) patch({
      contextTags: tags.includes(t) ? tags.filter(x => x !== t) : [...tags, t]
    });
  }
  const matches = Object.values(data).filter(d => visibleEntry(d, p) && (!anniversary || d.date.slice(5) === date.slice(5)) && [d.date, d.notes, d.scripture, d.mood, ...d.contextTags].join(" ").toLowerCase().includes(query.trim().toLowerCase())).sort((a, b) => b.date.localeCompare(a.date));
  return React.createElement("div", {
    className: "columns"
  }, React.createElement("section", {
    className: "panel"
  }, React.createElement("h2", null, "Reflection"), p.precepts && (!p.showGuidedPrompts || prompt === 0) && React.createElement("div", {
    "aria-live": "polite"
  }, React.createElement("p", {
    className: "eyebrow"
  }, "Via Felicitatis \xB7 ", precept.name), React.createElement("p", {
    className: "reading"
  }, precept.question)), p.showGuidedPrompts && React.createElement(React.Fragment, null, p.precepts && prompt === 0 ? null : React.createElement("p", {
    className: "reading"
  }, JOURNAL_PROMPTS[p.precepts ? prompt - 1 : prompt]), React.createElement("button", {
    onClick: () => next((prompt + 1) % (JOURNAL_PROMPTS.length + Number(p.precepts)))
  }, "Another prompt"), React.createElement("details", null, React.createElement("summary", null, "Examen"), EXAMEN_PROMPTS.map(t => React.createElement("p", {
    key: t
  }, t)))), React.createElement("label", null, "Journal entry", React.createElement("textarea", {
    rows: "6",
    value: day.notes,
    onChange: e => patch({
      notes: e.target.value
    })
  })), React.createElement("label", null, "Scripture notes", React.createElement("textarea", {
    rows: "2",
    value: day.scripture,
    onChange: e => patch({
      scripture: e.target.value
    })
  })), React.createElement("small", null, ctx.error ? "Unsaved. Use Rescue JSON above." : "Autosaved in this browser, unencrypted. Anyone with access to this profile may read it."), React.createElement("label", null, "Mood", React.createElement("select", {
    value: day.mood,
    onChange: e => patch({
      mood: e.target.value
    })
  }, React.createElement("option", {
    value: ""
  }, "Unrecorded"), MOOD_OPTIONS.map(m => React.createElement("option", {
    key: m.value,
    value: m.value
  }, m.label)))), React.createElement("h3", null, "Tags"), React.createElement("div", {
    className: "actions"
  }, [...new Set([...tags, ...TAG_SUGGESTIONS])].map(t => React.createElement("button", {
    key: t,
    "aria-pressed": tags.includes(t),
    onClick: () => toggle(t)
  }, t))), React.createElement("form", {
    onSubmit: e => {
      e.preventDefault();
      if (!tags.includes(tag.trim())) toggle(tag.trim());
      setTag("");
    }
  }, React.createElement("label", null, "New tag", React.createElement("input", {
    value: tag,
    onChange: e => setTag(e.target.value)
  })), React.createElement("button", null, "Add tag")), React.createElement("details", null, React.createElement("summary", null, "Prepare for spiritual direction"), React.createElement("p", null, "Save a private text copy of this date\u2019s journal and Scripture notes only. The file is unencrypted."), React.createElement("button", {
    disabled: !day.notes && !day.scripture,
    onClick: () => download([fmt(date), day.notes, day.scripture].join("\n\n"), "txt")
  }, "Save selected notes")), p.sensitive && React.createElement("details", null, React.createElement("summary", null, "Temptation tracker"), Object.entries(practices.temptations).map(([k, name]) => React.createElement(Counter, {
    key: k,
    label: name,
    value: day.temptations[k],
    set: n => field("temptations", k, n)
  })))), React.createElement("section", {
    className: "panel"
  }, React.createElement("h2", null, "Earlier entries"), React.createElement("label", null, "Search dates, words, tags or moods", React.createElement("input", {
    type: "search",
    value: query,
    onChange: e => {
      search(e.target.value);
      more(8);
    }
  })), React.createElement(Toggle, {
    label: "On this day across years",
    value: anniversary,
    set: only
  }), React.createElement("p", {
    role: "status"
  }, matches.length, " ", matches.length === 1 ? "entry" : "entries"), matches.slice(0, limit).map(d => React.createElement("button", {
    className: "entry",
    key: d.date,
    onClick: () => pick(d.date, "Journal")
  }, React.createElement("strong", null, fmt(d.date), " \xB7 ", d.date === date ? "Selected" : "Open"), React.createElement("span", null, (d.notes || d.scripture || d.mood || d.contextTags.join(", ") || "Practice record").slice(0, 100)))), matches.length > limit && React.createElement("button", {
    onClick: () => more(limit + 12)
  }, "Show more")));
}
function Calendar({
  ctx
}) {
  const {
    date,
    data,
    pick,
    prefs
  } = ctx;
  const [month, set] = useState(date.slice(0, 7) + "-01");
  useEffect(() => set(date.slice(0, 7) + "-01"), [date]);
  const offset = local(month).getDay(),
    end = local(month);
  end.setMonth(end.getMonth() + 1);
  end.setDate(0);
  return React.createElement("section", {
    className: "panel"
  }, React.createElement("div", {
    className: "between"
  }, React.createElement("button", {
    "aria-label": "Previous month",
    disabled: month === "1000-01-01",
    onClick: () => set(shift(month, -1).slice(0, 7) + "-01")
  }, "\u2039"), React.createElement("h2", {
    "aria-live": "polite"
  }, fmt(month, {
    month: "long",
    year: "numeric"
  })), React.createElement("button", {
    "aria-label": "Next month",
    disabled: month === "9999-12-01",
    onClick: () => set(shift(ymd(end), 1))
  }, "\u203A")), React.createElement("div", {
    className: "calendar"
  }, Array.from("SMTWTFS").map((l, i) => React.createElement("span", {
    key: i
  }, l)), Array.from({
    length: end.getDate()
  }, (_, i) => {
    const d = shift(month, i),
      logged = data[d] && visibleEntry(data[d], prefs);
    return React.createElement("button", {
      key: d,
      style: i ? {} : {
        gridColumnStart: offset + 1
      },
      "aria-label": fmt(d) + (logged ? ", entry" : ", unrecorded"),
      "aria-pressed": d === date,
      className: logged ? "dot" : "",
      onClick: () => pick(d, "Today")
    }, i + 1);
  })), React.createElement("small", null, "Dots mark daily entries. Choose a date to open its practices. Weekly anchors are shown separately."));
}
function Trends({
  ctx
}) {
  const {
    date,
    data,
    prefs: p
  } = ctx;
  const [metric, select] = useState("morning.breathMinutes");
  const [weekly, set] = useState(false);
  const options = [...periods, "customMetrics"].flatMap(g => Object.entries(g === "customMetrics" ? Object.fromEntries(p.customMetrics.map(m => [m.id, m.name + (m.unit ? " (" + m.unit + ")" : "")])) : practices[g]).map(([k, label]) => ({
    id: g + "." + k,
    label: (g === "customMetrics" ? "Personal" : g) + " · " + label,
    get: d => d[g][k]
  })));
  const active = options.find(m => m.id === metric) || options[0];
  const records = Object.values(data);
  const total = records.reduce((n, d) => n + Number(active.get(d) || 0), 0);
  const points = Array.from({
    length: 7
  }, (_, i) => {
    const start = shift(weekly ? week(date) : date, (i - 6) * (weekly ? 7 : 1));
    const values = Array.from({
      length: weekly ? 7 : 1
    }, (_, j) => data[shift(start, j)]).filter(d => d && hasPracticeOrMetric(d, active));
    return {
      start,
      value: values.length ? values.reduce((sum, d) => sum + Number(active.get(d)), 0) : null
    };
  });
  function hasPracticeOrMetric(d, m) {
    return m.get(d) !== undefined && m.get(d) !== false && m.get(d) !== 0 || m.id.startsWith("customMetrics.") && m.get(d) === 0;
  }
  const max = Math.max(1, ...points.map(x => Math.abs(x.value)));
  const mood = MOOD_OPTIONS.map(m => [m.label, records.filter(d => d.mood === m.value).length]).filter(x => x[1]);
  const tagCounts = new Map();
  for (const d of records) for (const t of d.contextTags) tagCounts.set(t, (tagCounts.get(t) || 0) + 1);
  const anchors = WEEKLY_ANCHORS.map(a => [a.label, new Set(records.filter(d => d.weekly[a.key]).map(d => week(d.date))).size]).filter(x => x[1]);
  return React.createElement("section", {
    className: "panel"
  }, React.createElement("h2", null, "Practice history"), React.createElement("label", null, "Practice", React.createElement("select", {
    value: active.id,
    onChange: e => select(e.target.value)
  }, options.map(m => React.createElement("option", {
    value: m.id,
    key: m.id
  }, m.label)))), React.createElement(Toggle, {
    label: "Group by week from Sunday",
    value: weekly,
    set: set
  }), React.createElement("p", null, "Seven ", weekly ? "weeks" : "days", " through the selected", " ", weekly ? "week" : "day", ". A dash means unrecorded."), points.map(x => React.createElement("div", {
    className: "bar",
    key: x.start
  }, React.createElement("span", null, fmt(x.start, {
    day: "numeric",
    month: "short"
  })), React.createElement("i", {
    style: {
      width: 100 * Math.abs(x.value) / max + "%"
    }
  }), React.createElement("strong", null, x.value === null ? "—" : +x.value.toFixed(3)))), React.createElement("p", null, "All dates \xB7 ", +total.toFixed(3), " recorded"), [[anchors, "Weekly anchors · distinct weeks"], [mood, "Moods · all dates"], [[...tagCounts].sort((a, b) => b[1] - a[1]).slice(0, 10), "Frequent tags"]].map(([list, title]) => list.length ? React.createElement("details", {
    key: title
  }, React.createElement("summary", null, title), list.map(([label, n]) => React.createElement("p", {
    key: label
  }, label, " \xB7 ", n))) : null));
}
function Rhythms({
  ctx
}) {
  return React.createElement("div", {
    className: "columns"
  }, React.createElement(Calendar, {
    ctx: ctx
  }), ctx.prefs.gentle ? React.createElement("section", {
    className: "panel"
  }, React.createElement("h2", null, "Gentle mode"), React.createElement("p", null, "Comparisons are hidden. Your entries are still here."), React.createElement("button", {
    onClick: () => ctx.change({
      gentle: false
    })
  }, "Show practice history")) : React.createElement(Trends, {
    ctx: ctx
  }));
}
function Backup({
  ctx
}) {
  const {
    prefs,
    data,
    backup,
    commit,
    error
  } = ctx;
  const [file, preview] = useState(null),
    [message, say] = useState("");
  const [replace, overwrite] = useState(false),
    [settings, restore] = useState(false);
  async function load(e) {
    const f = e.target.files[0];
    e.target.value = "";
    preview(null);
    say("");
    overwrite(false);
    restore(false);
    if (!f) return;
    try {
      check(f.size <= 32 * 1024 * 1024);
      const contents = readBackup(JSON.parse(await f.text()));
      preview(contents);
    } catch {
      say("Cannot read this Regula backup. Check its format, dates, fields and size (32 MB maximum). Nothing imported.");
    }
  }
  const conflicts = file ? Object.keys(file.data).filter(d => data[d]) : [];
  function apply() {
    const incoming = {
      ...file.data
    };
    if (!replace) for (const d of conflicts) delete incoming[d];
    const count = Object.keys(incoming).length;
    const persisted = commit({
      ...data,
      ...incoming
    }, settings ? file.prefs : prefs);
    say(!persisted ? "Import is only in memory. Download a rescue copy before reloading." : count + " dates imported. Undo is available until the next edit.");
    preview(null);
  }
  function clear() {
    if (!confirm("Remove all Regula records, settings and the current prayer session from this browser? Save a private JSON backup first.")) return;
    if (prompt("Type ERASE to confirm permanent removal.") !== "ERASE") return;
    try {
      for (const k of [STORE_KEY, PREFS_KEY, THEME_KEY, REMINDER_STATE_KEY]) localStorage.removeItem(k);
      sessionStorage.removeItem(TIMER_KEY);
      location.reload();
    } catch {
      say("Removal incomplete. Check browser storage.");
    }
  }
  return React.createElement("section", {
    className: "panel",
    id: "backup"
  }, React.createElement("h2", null, "Privacy & backups"), React.createElement("p", null, "Records stay in this browser. They are unencrypted and accessible to anyone using this profile and to scripts sharing this site origin. Clearing browser data can erase them."), React.createElement("p", null, "Keep downloads private. Both include sensitive entries even when hidden. JSON restores records and settings. CSV is a spreadsheet copy only."), React.createElement("div", {
    className: "actions"
  }, React.createElement("button", {
    className: "primary",
    onClick: backup
  }, "Export JSON"), React.createElement("button", {
    onClick: () => download(csv(data, prefs.customMetrics), "csv")
  }, "Export CSV")), React.createElement("label", null, "Import JSON", React.createElement("input", {
    type: "file",
    accept: ".json,application/json",
    onChange: load
  })), file && React.createElement("div", null, React.createElement("h3", null, "Review import"), React.createElement("p", null, Object.keys(file.data).length, " dates \xB7 ", conflicts.length, " already here."), conflicts.length > 0 && React.createElement(React.Fragment, null, React.createElement("details", null, React.createElement("summary", null, "Matching dates"), conflicts.join(", ")), React.createElement(Toggle, {
    label: "Replace entire matching days, including notes",
    value: replace,
    set: overwrite
  })), file.prefs && React.createElement(Toggle, {
    label: "Restore settings and personal practice names (replaces current list)",
    value: settings,
    set: restore
  }), React.createElement("p", null, "Export a copy first. Keep existing days by leaving replacement off. Custom records need their matching practice names to appear."), React.createElement("div", {
    className: "actions"
  }, React.createElement("button", {
    onClick: () => preview(null)
  }, "Cancel"), React.createElement("button", {
    className: "primary",
    disabled: !!error,
    onClick: apply
  }, "Confirm import"))), React.createElement("p", {
    role: "status"
  }, message), React.createElement("details", null, React.createElement("summary", null, "Remove local data"), React.createElement("p", null, "This removes Regula records on this origin. Backups and other open tabs may retain copies."), React.createElement("button", {
    onClick: clear
  }, "Erase Regula data")));
}
function Personal({
  ctx
}) {
  const {
    prefs: p,
    change
  } = ctx;
  const [name, set] = useState(""),
    [unit, units] = useState(""),
    [freq, frequency] = useState("Daily");
  const [season, choose] = useState(p.season);
  function add(e) {
    e.preventDefault();
    if (!name.trim()) return;
    change({
      customMetrics: [...p.customMetrics, {
        name: name.trim(),
        id: randomId(),
        unit: unit.trim(),
        frequency: freq,
        season
      }]
    });
    set("");
    units("");
  }
  return React.createElement("section", {
    className: "panel"
  }, React.createElement("h2", null, "Personal practices"), React.createElement("p", null, "Weekly and monthly practices stay visible until you log them. Occasional practices stay folded. Pausing or archiving keeps past records."), p.customMetrics.map(m => {
    const edit = patch => change({
      customMetrics: p.customMetrics.map(x => x.id === m.id ? {
        ...x,
        ...patch
      } : x)
    });
    return React.createElement("details", {
      key: m.id
    }, React.createElement("summary", null, m.name, " \xB7", " ", m.archived ? "Archived" : m.paused ? "Paused" : m.frequency || "Daily"), React.createElement("label", null, "Name", React.createElement("input", {
      value: m.name,
      onChange: e => edit({
        name: e.target.value
      })
    })), React.createElement("label", null, "Unit", React.createElement("input", {
      value: m.unit || "",
      onChange: e => edit({
        unit: e.target.value
      })
    })), React.createElement(Select, {
      label: "Schedule",
      list: frequencies,
      value: m.frequency || "Daily",
      set: frequency => edit({
        frequency,
        season: m.season || p.season
      })
    }), m.frequency === "Seasonal" && React.createElement(Select, {
      label: "Show during",
      list: seasonNames,
      value: m.season || p.season,
      set: season => edit({
        season
      })
    }), React.createElement(Toggle, {
      label: "Pause",
      value: !!m.paused,
      set: paused => edit({
        paused
      })
    }), React.createElement(Toggle, {
      label: "Archive",
      value: !!m.archived,
      set: archived => edit({
        archived
      })
    }));
  }), React.createElement("form", {
    onSubmit: add
  }, React.createElement("label", null, "Practice or resolution", React.createElement("input", {
    required: true,
    maxLength: 80,
    value: name,
    onChange: e => set(e.target.value)
  })), React.createElement("label", null, "Unit (optional)", React.createElement("input", {
    maxLength: 30,
    value: unit,
    onChange: e => units(e.target.value)
  })), React.createElement(Select, {
    label: "Frequency",
    list: frequencies,
    value: freq,
    set: frequency
  }), freq === "Seasonal" && React.createElement(Select, {
    label: "Show during",
    list: seasonNames,
    value: season,
    set: choose
  }), React.createElement("button", {
    className: "primary"
  }, "Add practice")));
}
function Rule({
  ctx,
  reminders
}) {
  const {
    prefs: p,
    change
  } = ctx;
  const [notice, say] = useState("");
  return React.createElement("div", {
    className: "columns"
  }, React.createElement("section", {
    className: "panel"
  }, React.createElement("h2", null, "My rule of life"), React.createElement("p", null, "Choose what helps you today. You can change any of these choices without losing past entries."), React.createElement(Select, {
    label: "Season of life",
    list: seasonNames,
    value: p.season,
    set: season => change({
      season
    })
  }), React.createElement("p", null, "Seasons bring your matching personal practices into view."), React.createElement(Select, {
    label: "Appearance",
    list: ["system", "light", "dark"],
    value: p.theme,
    set: theme => change({
      theme
    })
  }), React.createElement(Toggle, {
    label: "Gentle mode \xB7 hide comparisons",
    value: p.gentle,
    set: gentle => change({
      gentle
    })
  }), React.createElement(Toggle, {
    label: "Lighter day \xB7 show one practice",
    value: p.compact,
    set: compact => change({
      compact
    })
  }), React.createElement(Toggle, {
    label: "Guided journal prompts",
    value: p.showGuidedPrompts,
    set: showGuidedPrompts => change({
      showGuidedPrompts
    })
  }), React.createElement(Toggle, {
    label: "Via Felicitatis \xB7 daily precept and reflection",
    value: p.precepts,
    set: precepts => change({
      precepts
    })
  }), React.createElement(Toggle, {
    label: "Temptation tracker in Journal",
    value: p.sensitive,
    set: sensitive => change({
      sensitive
    })
  }), React.createElement("h3", null, "Visible practices"), [...periods, "weekly"].map(g => React.createElement("details", {
    key: g
  }, React.createElement("summary", null, cap(g)), Object.entries(practices[g]).map(([k, label]) => {
    const id = g + "." + k;
    return React.createElement(Toggle, {
      key: k,
      label: label,
      value: !p.hidden.includes(id),
      set: v => change({
        hidden: v ? p.hidden.filter(x => x !== id) : [...p.hidden, id]
      })
    });
  })))), React.createElement(Backup, {
    ctx: ctx
  }), React.createElement(Personal, {
    ctx: ctx
  }), React.createElement("section", {
    className: "panel"
  }, React.createElement("h2", null, "Reminders"), React.createElement("p", null, "Local reminders work while Regula is open and active. They may be delayed in the background."), periods.map(g => {
    const r = p.reminders[g],
      edit = x => change({
        reminders: {
          ...p.reminders,
          [g]: {
            ...r,
            ...x
          }
        }
      });
    return React.createElement("div", {
      key: g
    }, React.createElement(Toggle, {
      label: r.label || cap(g),
      value: r.enabled,
      set: enabled => edit({
        enabled
      })
    }), r.enabled && React.createElement("label", null, cap(g), " time", React.createElement("input", {
      type: "time",
      required: true,
      value: r.time,
      onChange: e => e.target.value && edit({
        time: e.target.value
      })
    })));
  }), React.createElement("button", {
    onClick: async () => {
      if (p.allowNotifications) {
        change({
          allowNotifications: false
        });
        say("");
        return;
      }
      try {
        if (await reminders.requestNotifications()) {
          change({
            allowNotifications: true
          });
          say("");
          return;
        }
      } catch {}
      say("Browser alerts unavailable. In-app reminders still work.");
    }
  }, p.allowNotifications ? "Disable" : "Enable", " device alerts"), React.createElement("p", {
    role: "status"
  }, notice), React.createElement("label", null, "Plan for tomorrow", React.createElement("textarea", {
    value: p.tomorrowPlan,
    onChange: e => change({
      tomorrowPlan: e.target.value
    })
  }))));
}
const cap = s => s[0].toUpperCase() + s.slice(1);
const paths = {
  Today: "M3 20h18M5 15a7 7 0 0 1 14 0M2 15h20M12 2v2M3 6l2 2M21 6l-2 2",
  Pray: "M5 21V10Q5 5 12 2Q19 5 19 10V21ZM12 8v9M9 11h6",
  Journal: "M12 6Q7 3 2 5V20Q7 18 12 21Q17 18 22 20V5Q17 3 12 6V21",
  Rhythms: "M3 6h18v15H3ZM7 3v5M17 3v5M3 11h18M8 16h1M14 16h1",
  Rule: "M3 6h6M13 6h8M3 12h11M18 12h3M3 18h3M10 18h11M9 4v4h4V4ZM14 10v4h4v-4ZM6 16v4h4v-4Z"
};
function Icon({
  name
}) {
  return React.createElement("svg", {
    width: "23",
    height: "23",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.65",
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": "true"
  }, React.createElement("path", {
    d: paths[name]
  }));
}
function Toggle({
  label,
  value,
  set
}) {
  return React.createElement("label", {
    className: "toggle"
  }, React.createElement("span", null, label), React.createElement("input", {
    type: "checkbox",
    checked: value,
    onChange: e => set(e.target.checked)
  }));
}
function Select({
  label,
  value,
  set,
  list
}) {
  return React.createElement("label", null, label, React.createElement("select", {
    value: value,
    onChange: e => set(e.target.value)
  }, list.map(x => React.createElement("option", {
    key: x,
    value: x
  }, cap(x)))));
}
function Counter({
  label,
  value,
  set
}) {
  return React.createElement("div", {
    className: "counter"
  }, React.createElement("span", null, label), React.createElement("div", null, React.createElement("button", {
    disabled: !value,
    "aria-label": "Decrease " + label,
    onClick: () => set(Math.max(0, value - 1))
  }, "\u2212"), React.createElement("input", {
    type: "number",
    inputMode: "numeric",
    "aria-label": label,
    min: "0",
    max: "9999999",
    value: value,
    onFocus: e => e.target.select(),
    onChange: e => set(clamp(Math.floor(+e.target.value), 0, 9999999))
  }), React.createElement("button", {
    "aria-label": "Increase " + label,
    disabled: value >= 9999999,
    onClick: () => set(value + 1)
  }, "+")));
}
const subtitles = ["Awakening in Christ", "Re-centring on Christ", "Resting in Christ"];
function Today({
  ctx,
  period,
  setPeriod
}) {
  const {
    day,
    date,
    field,
    write,
    prefs: p,
    change,
    data,
    pick
  } = ctx;
  const start = week(date);
  const end = shift(start, 6);
  const weekly = Object.values(data).filter(d => d.date >= start && d.date <= end);
  function toggleWeekly(k, v) {
    if (v) return field("weekly", k, true);
    const next = {
      ...data
    };
    for (const d of weekly) if (d.weekly[k]) next[d.date] = {
      ...d,
      weekly: {
        ...d.weekly,
        [k]: false
      }
    };
    write(next);
  }
  const visible = g => Object.entries(practices[g]).filter(([k]) => !p.hidden.includes(g + "." + k));
  const rows = visible(period);
  const metrics = p.customMetrics.filter(m => !m.archived && !m.paused && (m.frequency !== "Seasonal" || m.season === p.season));
  const seed = getScriptureSeedSuggestion(date);
  return React.createElement("div", {
    className: "columns home"
  }, React.createElement("div", {
    className: "stack"
  }, React.createElement("section", {
    className: "panel daily"
  }, React.createElement("div", {
    className: "segments"
  }, periods.map(g => React.createElement("button", {
    key: g,
    "aria-pressed": period === g,
    onClick: () => setPeriod(g)
  }, cap(g)))), React.createElement("div", {
    className: "between periodHeading"
  }, React.createElement("h2", null, subtitles[periods.indexOf(period)]), React.createElement("button", {
    onClick: () => change({
      compact: !p.compact
    })
  }, p.compact ? "Show full day" : "Lighter day")), !rows.length && React.createElement("p", null, "All practices paused here.", " ", React.createElement("button", {
    onClick: () => pick(date, "Rule")
  }, "Edit rule")), rows.slice(0, p.compact ? 1 : undefined).map(([key, label]) => {
    const Component = typeof day[period][key] === "boolean" ? Toggle : Counter;
    return React.createElement(Component, {
      key: key,
      label: label,
      value: day[period][key],
      set: v => field(period, key, v)
    });
  }), React.createElement("div", {
    className: "actions"
  }, React.createElement("button", {
    className: "primary",
    onClick: () => pick(date, "Pray")
  }, React.createElement(Icon, {
    name: "Pray"
  }), " Begin prayer"), React.createElement("small", null, "Tracking is optional.")), !p.compact && React.createElement("div", {
    className: "companions"
  }, rows.some(([k]) => k === "consecration") && React.createElement(Companion, {
    href: companions.consecration
  }, "33-day Consecration"), rows.some(([k]) => k === "angelus") && React.createElement(Companion, {
    href: companions.angelus
  }, "Pray the Angelus"), rows.some(([k]) => k === "rosaryDecades") && React.createElement(Companion, {
    href: getRosaryMysteryForDate(date).chant
  }, "Chanted Rosary"))), !p.compact && metrics.length > 0 && React.createElement("section", {
    className: "panel"
  }, React.createElement("h2", null, "Personal practices"), metrics.map(m => {
    const folded = m.frequency === "Occasional" || (m.frequency === "Weekly" ? weekly : m.frequency === "Monthly" ? Object.values(data).filter(d => d.date.slice(0, 7) === date.slice(0, 7)) : []).some(d => d.customMetrics[m.id] > 0);
    const row = React.createElement("label", {
      key: m.id
    }, m.name, " ", m.unit && "(" + m.unit + ")", React.createElement("input", {
      type: "number",
      step: "any",
      value: day.customMetrics[m.id] ?? "",
      onChange: e => {
        const copy = {
          ...day.customMetrics
        };
        if (e.target.value === "") delete copy[m.id];else copy[m.id] = Number(e.target.value);
        ctx.patch({
          customMetrics: copy
        });
      }
    }));
    return folded ? React.createElement("details", {
      key: m.id
    }, React.createElement("summary", null, m.name, " \xB7 ", m.frequency), row) : row;
  }))), React.createElement("div", {
    className: "stack"
  }, React.createElement("section", {
    className: "panel seed"
  }, React.createElement("div", {
    className: "eyebrow"
  }, "Scripture seed"), React.createElement("h2", null, seed.reference), React.createElement("p", {
    className: "reading"
  }, "Reflection \xB7 ", seed.focus), !p.compact && React.createElement(PassageLink, {
    seed: seed
  }), React.createElement("button", {
    onClick: () => pick(date, "Journal")
  }, React.createElement(Icon, {
    name: "Journal"
  }), " Write a reflection")), !p.compact && visible("weekly").length > 0 && React.createElement("section", {
    className: "panel"
  }, React.createElement("details", null, React.createElement("summary", null, "Weekly anchors"), React.createElement("p", null, fmt(start), " \u2013 ", fmt(shift(start, 6)), " \xB7 one record per week"), visible("weekly").map(([k, label]) => React.createElement(Toggle, {
    key: k,
    label: label,
    value: weekly.some(d => d.weekly[k]),
    set: v => toggleWeekly(k, v)
  })))), React.createElement("small", null, "Choose what fits today. Tracking and reminders are optional. Personalise them in Rule.")));
}
function DatePicker({
  date,
  pick
}) {
  return React.createElement("div", {
    className: "datebar"
  }, React.createElement("button", {
    "aria-label": "Previous day",
    disabled: date === "1000-01-01",
    onClick: () => pick(shift(date, -1))
  }, "\u2039"), React.createElement("input", {
    type: "date",
    min: "1000-01-01",
    max: "9999-12-31",
    "aria-label": "Selected date",
    value: date,
    onChange: e => validDate(e.target.value) && pick(e.target.value)
  }), React.createElement("button", {
    "aria-label": "Next day",
    disabled: date === "9999-12-31",
    onClick: () => pick(shift(date, 1))
  }, "\u203A"), React.createElement("button", {
    onClick: () => pick(todayISO())
  }, "Today"));
}
function currentPeriod() {
  const h = new Date().getHours();
  return h < 4 || h >= 17 ? "evening" : h < 12 ? "morning" : "midday";
}
function App({
  start
}) {
  const store = useStore(start);
  const {
    data,
    prefs: p,
    write,
    undo,
    backup,
    error
  } = store;
  const [page, go] = useState("Today"),
    [date, setDate] = useState(todayISO),
    [period, setPeriod] = useState(currentPeriod);
  const [now, refresh] = useState(todayISO);
  const heading = useRef();
  const timer = usePrayer(p);
  const reminders = useReminders(p.reminders, p.allowNotifications);
  const active = reminders.activeReminder;
  useEffect(() => {
    const update = () => refresh(todayISO());
    function reveal(e) {
      if (e.target.tagName !== "TEXTAREA") return;
      const box = e.target.getBoundingClientRect();
      if (box.top < 80 || box.bottom > window.innerHeight - 94) e.target.scrollIntoView({
        block: "center"
      });
    }
    document.addEventListener("focusin", reveal);
    const id = setInterval(update, 30000);
    document.addEventListener("visibilitychange", update);
    return () => {
      clearInterval(id);
      document.removeEventListener("focusin", reveal);
      document.removeEventListener("visibilitychange", update);
    };
  }, []);
  useEffect(() => {
    document.documentElement.dataset.theme = p.theme;
  }, [p.theme]);
  function pick(d, where) {
    setDate(d);
    if (where) {
      go(where);
      window.scrollTo(0, 0);
      requestAnimationFrame(() => heading.current?.focus({
        preventScroll: true
      }));
    }
  }
  const day = data[date] || blankDay(date);
  function patch(x) {
    write({
      ...data,
      [date]: {
        ...day,
        ...x
      }
    });
  }
  const ctx = {
    ...store,
    date,
    day,
    pick,
    patch,
    field: (g, k, v) => patch({
      [g]: {
        ...day[g],
        [k]: v
      }
    })
  };
  const title = page === "Today" ? fmt(date, {
    weekday: "long",
    month: "long",
    day: "numeric"
  }) : page;
  return React.createElement(React.Fragment, null, React.createElement("a", {
    href: "#main",
    className: "skip"
  }, "Skip to content"), React.createElement("header", null, React.createElement("div", {
    className: "brand"
  }, React.createElement("img", {
    alt: "",
    src: "assets/mark.svg"
  }), "Regula"), React.createElement("nav", {
    "aria-label": "Main"
  }, Object.keys(paths).map(name => React.createElement("button", {
    key: name,
    "aria-current": name === page ? "page" : undefined,
    onClick: () => pick(date, name)
  }, React.createElement(Icon, {
    name: name
  }), name === "Today" && date !== now ? "Daily" : name, name === "Pray" && timer.session && React.createElement("span", {
    className: "onair",
    "aria-hidden": "true"
  })))), React.createElement("div", {
    className: "save"
  }, React.createElement("small", {
    role: "status"
  }, error ? "Unsaved" : store.canUndo ? "Saved locally" : "On device"), React.createElement("button", {
    disabled: !store.canUndo,
    onClick: undo
  }, "Undo"))), React.createElement("main", {
    id: "main",
    tabIndex: "-1"
  }, error && React.createElement("div", {
    className: "notice failure",
    role: "alert"
  }, error, " ", React.createElement("button", {
    onClick: backup
  }, "Rescue JSON")), active && p.reminders[active.id].enabled && !timer.running && React.createElement("aside", {
    className: "notice"
  }, active.label, " ", React.createElement("button", {
    onClick: () => reminders.snoozeReminder(active.id)
  }, "Snooze 10 min"), " ", React.createElement("button", {
    onClick: () => reminders.markReminderDone(active.id)
  }, "Dismiss")), React.createElement("div", {
    className: "hero"
  }, React.createElement("div", {
    className: "eyebrow"
  }, "My rule · " + p.season), React.createElement("h1", {
    tabIndex: "-1",
    ref: heading
  }, title)), page !== "Rule" && React.createElement("div", {
    className: "dateLine"
  }, React.createElement(DatePicker, {
    date: date,
    pick: pick
  }), date !== now && React.createElement("strong", {
    role: "status"
  }, "Editing ", fmt(date), " \xB7", " ", React.createElement("button", {
    onClick: () => pick(now)
  }, "Return to today")), timer.session && page !== "Pray" && React.createElement("button", {
    onClick: () => pick(timer.session.date, "Pray")
  }, "Return to prayer")), page === "Today" ? React.createElement(Today, {
    ctx,
    period,
    setPeriod
  }) : page === "Pray" ? React.createElement(Prayer, {
    ctx,
    timer
  }) : page === "Journal" ? React.createElement(Journal, {
    key: date,
    ctx: ctx
  }) : page === "Rule" ? React.createElement(Rule, {
    ctx,
    reminders
  }) : React.createElement(Rhythms, {
    ctx: ctx
  }), React.createElement("footer", null, "Regula ", React.createElement("span", null, "\u2727"), " The Cloister Edition")));
}
const start = initial();
ReactDOM.createRoot(document.getElementById("root")).render(start.failed ? React.createElement("main", null, React.createElement("h1", null, "Storage unavailable"), React.createElement("p", null, "Regula could not read your local records. No changes were made. Save any available raw data privately before trying another browser or restoring a backup."), React.createElement("button", {
  onClick: () => download(start)
}, "Download raw recovery copy")) : React.createElement(App, {
  start: start
}));
if ("serviceWorker" in navigator) navigator.serviceWorker.register("./sw.js").catch(() => console.warn("Offline installation unavailable"));
