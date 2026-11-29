// ============================================================
// MODULE JS 03 · sheet-data-tap3-5.js — Khoi tao sheetCollections (gom the Tap 2) va du lieu sheet Tap 3, 4, 5 day vao EXTRA_COLLECTIONS.
// ============================================================
// ---------- Ba bộ sheet mới: Tập 3 (Slow · nhịp 2/4), Tập 4 (Boston · nhịp 3/4), Tập 5 (Slow Rock · nhịp 6/8) ----------
// Thẻ dựng giống hệt Tập 2 ở trên. Tên bài, tác giả và giọng lấy từ các file PDF
// người dùng gửi; video Tập 4 lấy đúng các video đã đối chiếu trong playlist Tập 4
// (đổi giọng thì đổi video; giọng chưa có video đệm hát thì báo rõ, không gắn sai giọng).
// Video Tập 3 lấy từ playlist “Tập 3 - Nhịp 2/4 và 4/4 - Cách Đệm Móc Đơn” (121 video) và
// Tập 5 từ playlist “Tập 5 - Nhịp 6/8 - điệu SLOW ROCK” (94 video) trên kênh, đối chiếu
// đúng bài + đúng giọng như Tập 4. Mỗi tập còn 3 bài chưa có video xác minh được
// (Tập 3: A Lover's Concerto, Nếu Như, Song From Secret Garden; Tập 5: Somewhere My Love,
// The House Of The Rising Sun, Đóa Hoa Vô Thường) — các bài đó giữ link chung về kênh.
var sheetCollections = [];
if (sheetGrid) {
  sheetCollections.push({
    grid: sheetGrid,
    head: sheetGrid.previousElementSibling,
    count: document.getElementById("shopCount"),
    cards: sheetCards,
    def: sheetCards.length + " bài · mỗi bài 2–3 giọng"
  });
}

var EXTRA_COLLECTIONS = [];

EXTRA_COLLECTIONS.push(
  {
    "gridId": "sheetGrid3",
    "countId": "shopCount3",
    "style": "Slow",
    "nhip": "2/4",
    "token": "tap3",
    "def": "34 bài · mỗi bài 1–3 giọng",
    "vol": 3,
    "sheets": [
      {
        "slug": "t3-a-little-love",
        "title": "A Little Love",
        "sub": "",
        "author": "Trần Quang Vinh (Chan Kwong-wing)",
        "keys": [
          "C",
          "G"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "rh3kcjHDbHQ",
            "A Little Love - C - đệm hát"
          ]
        },
        "links": [
          [
            "3cqNWWHuVM8",
            "A Little Love - C - hát nốt"
          ]
        ]
      },
      {
        "slug": "t3-a-lovers-concerto",
        "title": "A Lover's Concerto",
        "sub": "",
        "author": "J.S. Bach",
        "keys": [
          "C",
          "G"
        ],
        "pages": 1
      },
      {
        "slug": "t3-alphabet-song",
        "title": "Alphabet Song",
        "sub": "",
        "author": "Mozart",
        "keys": [],
        "pages": 1,
        "links": [
          [
            "u454K6Edfr0",
            "Alphabet - C - hát nốt"
          ]
        ],
        "video": "m80pzXGu800",
        "videoTitle": "Alphabet Song - C - đệm hát"
      },
      {
        "slug": "t3-beautiful-in-white",
        "title": "Beautiful In White",
        "sub": "",
        "author": "Savan Kotecha & Arnthor Birgisson",
        "keys": [
          "C",
          "G"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "0EpqrQTd5Qw",
            "Beautiful In White - C - đệm hát"
          ],
          "G": [
            "RTi-GBDDvFs",
            "Beautiful In White - G - đệm hát"
          ]
        },
        "links": [
          [
            "Qr_hha-wLMw",
            "Beautiful In White - C - hát nốt"
          ],
          [
            "mHNyRW4E-uU",
            "Beautiful In White - G - hát nốt"
          ]
        ]
      },
      {
        "slug": "t3-biet-dau-nguon-coi",
        "title": "Biết Đâu Nguồn Cội",
        "sub": "",
        "author": "Trịnh Công Sơn",
        "keys": [
          "C",
          "G"
        ],
        "pages": 1,
        "videos": {
          "G": [
            "7I0JOL1Vexw",
            "Biết Đâu Nguồn Cội - G - đệm hát"
          ]
        },
        "links": [
          [
            "NTD0heTdydc",
            "Biết Đâu Nguồn Cội - C - hát nốt"
          ],
          [
            "WQDrqFgduzI",
            "Biết Đâu Nguồn Cội - G - hát nốt"
          ],
          [
            "s16lKPgQgD8",
            "Biết Đâu Nguồn Cội - hướng dẫn đệm hát"
          ]
        ]
      },
      {
        "slug": "t3-chim-vanh-khuyen",
        "title": "Chim Vành Khuyên",
        "sub": "",
        "author": "Hoàng Vân",
        "keys": [
          "C",
          "G"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "_F-b8ugqqqs",
            "Chim Vành Khuyên - C - đệm hát"
          ],
          "G": [
            "fVg63c8Y8h4",
            "Chim Vành Khuyên - G - đệm hát"
          ]
        },
        "links": [
          [
            "gF3rylIYPPk",
            "Chim Vành Khuyên - C - hát nốt"
          ],
          [
            "n-t7J-tlnjE",
            "Chim Vành Khuyên - G - hát nốt"
          ]
        ]
      },
      {
        "slug": "t3-chieu-moskva",
        "title": "Chiều Moskva",
        "sub": "",
        "author": "Vasily Solovyov Sedoi",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "ALH_IjbAIss",
            "Chiều Moskva - Am - đệm hát"
          ],
          "Em": [
            "rKK3MyhBMVA",
            "Chiều Moskva - Em - đệm hát"
          ]
        },
        "links": [
          [
            "XjBO582klyE",
            "Chiều Moskva - Am - hát nốt"
          ],
          [
            "p2_EZRWUefM",
            "Chiều Moskva - Em - hát nốt"
          ]
        ]
      },
      {
        "slug": "t3-chu-voi-con",
        "title": "Chú Voi Con",
        "sub": "Ở Bản Đôn",
        "author": "Phạm Tuyên",
        "keys": [
          "C",
          "G"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "hYtEXS1W-2g",
            "Chú Voi Con - C - đệm hát"
          ],
          "G": [
            "HxdwGYThOyA",
            "Chú Voi Con - G - đệm hát"
          ]
        },
        "links": [
          [
            "HVvtkUI97Mg",
            "Chú Voi Con - C - hát nốt"
          ],
          [
            "SoRTxRT9zIk",
            "Chú Voi Con - G - hát nốt"
          ]
        ]
      },
      {
        "slug": "t3-chu-ech-con",
        "title": "Chú Ếch Con",
        "sub": "",
        "author": "Phan Nhân",
        "keys": [
          "C",
          "G"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "yo19fi3i1CQ",
            "Chú Ếch Con - C - đệm hát"
          ],
          "G": [
            "CGD2JKMkDQ4",
            "Chú Ếch Con - G - đệm hát"
          ]
        },
        "links": [
          [
            "-_loNQs97D0",
            "Chú Ếch Con - C - hát nốt"
          ],
          [
            "prDiIu26Xzc",
            "Chú Ếch Con - G - hát nốt"
          ]
        ]
      },
      {
        "slug": "t3-chi-toi",
        "title": "Chị Tôi",
        "sub": "",
        "author": "Trần Tiến",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {},
        "links": [
          [
            "FjfJ3neYUV0",
            "Chị Tôi - Am - hát nốt"
          ],
          [
            "pFJnVpoM0xI",
            "Chị Tôi - Trần Tiến (không ghi giọng và dạng)"
          ]
        ]
      },
      {
        "slug": "t3-dona-dona",
        "title": "Dona Dona",
        "sub": "",
        "author": "Sholom Secunda",
        "keys": [
          "Am",
          "Dm"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "r5BODfdqLWY",
            "Dona Dona - Am - đệm hát"
          ],
          "Dm": [
            "7bnBCv_xfuM",
            "Dona Dona - Dm - đệm hát"
          ]
        },
        "links": [
          [
            "R1D8dJdq59c",
            "Dona Dona - Am - hát nốt"
          ],
          [
            "tSMKSWJPnN0",
            "Dona Dona - Dm - hát nốt"
          ]
        ]
      },
      {
        "slug": "t3-em-la-hoa-hong-nho",
        "title": "Em Là Hoa Hồng Nhỏ",
        "sub": "",
        "author": "Trịnh Công Sơn",
        "keys": [
          "C",
          "G"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "3pzN8j-WhLI",
            "Em Là Hoa Hồng Nhỏ - C - đệm hát"
          ],
          "G": [
            "K2lMfm0U5jM",
            "Em Là Hoa Hồng Nhỏ - G - đệm hát"
          ]
        },
        "links": [
          [
            "NI1wY7vrbW0",
            "Em Là Hoa Hồng Nhỏ - C - hát nốt"
          ],
          [
            "O_KnB3kjinc",
            "Em Là Hoa Hồng Nhỏ - G - hát nốt"
          ]
        ]
      },
      {
        "slug": "t3-forever",
        "title": "Forever",
        "sub": "",
        "author": "Stratovarius",
        "keys": [
          "Am",
          "Dm",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Dm": [
            "yZvHD34XcgY",
            "Forever - Dm - đệm hát"
          ],
          "Em": [
            "Tz5xnYqiV8w",
            "Forever - Em - đệm hát"
          ]
        },
        "links": [
          [
            "rFGKmqaDzCo",
            "Forever - Dm - hát nốt"
          ],
          [
            "jcWR1aL5fWE",
            "Forever - Em - hát nốt"
          ]
        ]
      },
      {
        "slug": "t3-hoa-bang-lang",
        "title": "Hoa Bằng Lăng",
        "sub": "",
        "author": "Chu Thế Huy",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "lQ3i2rj5soU",
            "Hoa Bằng Lăng - Am - đệm hát"
          ],
          "Em": [
            "XO4AeySNRrk",
            "Hoa Bằng Lăng - Em - đệm hát"
          ]
        },
        "links": [
          [
            "wNH1Ds4QtrA",
            "Hoa Bằng Lăng - Am - hát nốt"
          ],
          [
            "Gd4IRQMYFMY",
            "Hoa Bằng Lăng - Em - hát nốt"
          ],
          [
            "3kv5gSFGEIU",
            "Hoa Bằng Lăng - hướng dẫn đệm hát"
          ]
        ]
      },
      {
        "slug": "t3-huyen-thoai-me",
        "title": "Huyền Thoại Mẹ",
        "sub": "",
        "author": "Trịnh Công Sơn",
        "keys": [
          "Am",
          "Dm"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "13YLcezUOsw",
            "Huyền Thoại Mẹ - Am - đệm hát"
          ],
          "Dm": [
            "vorFZZVhOaM",
            "Huyền Thoại Mẹ - Dm - đệm hát"
          ]
        },
        "links": [
          [
            "BPG9d83MZtE",
            "Huyền Thoại Mẹ - Am - hát nốt"
          ],
          [
            "mRj_Wddbb64",
            "Huyền Thoại Mẹ - Dm - hát nốt"
          ]
        ]
      },
      {
        "slug": "t3-kachiusa",
        "title": "Kachiusa",
        "sub": "",
        "author": "Matvei Blanter",
        "keys": [
          "Am",
          "Dm"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "8mlK9X8gdmM",
            "Kachiusa - Am - đệm hát"
          ],
          "Dm": [
            "g3tlp9BFmvU",
            "Kachiusa - Dm",
            "Video trong playlist Tập 3 — chưa rõ dạng đệm hát hay hát nốt"
          ]
        },
        "links": [
          [
            "EzMC7sIG2QU",
            "Kachiusa - Am - hát nốt"
          ],
          [
            "S7xXvWvpufg",
            "Kachiusa - Dm - hát nốt"
          ]
        ]
      },
      {
        "slug": "t3-kiep-do-den",
        "title": "Kiếp Đỏ Đen",
        "sub": "",
        "author": "Duy Mạnh",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Em": [
            "IQadfKIGmrc",
            "Kiếp Đỏ Đen - Em - đệm hát"
          ]
        },
        "links": [
          [
            "bgz6XW0VZNo",
            "Kiếp Đỏ Đen - Am - hát nốt"
          ],
          [
            "6RhFqm8tnNQ",
            "Kiếp Đỏ Đen - Em - hát nốt"
          ],
          [
            "OQ1-p4BGtWw",
            "Kiếp Đỏ Đen - hướng dẫn đệm hát"
          ]
        ]
      },
      {
        "slug": "t3-love-me-tender",
        "title": "Love Me Tender",
        "sub": "",
        "author": "Elvis Presley",
        "keys": [
          "C",
          "G"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "xVVHLUgUiK8",
            "Love Me Tender - C - đệm hát"
          ],
          "G": [
            "d3pWoo-kZw4",
            "Love Me Tender - G - đệm hát"
          ]
        },
        "links": [
          [
            "ssBxyogzaH4",
            "Love Me Tender - C - hát nốt"
          ],
          [
            "LtYN2Y3lzm4",
            "Love Me Tender - G - hát nốt"
          ]
        ]
      },
      {
        "slug": "t3-love-paradise",
        "title": "Love Paradise",
        "sub": "",
        "author": "Kelly Chen",
        "keys": [
          "C",
          "F"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "BtC1gLRpVjE",
            "Love Paradise - C - đệm hát"
          ]
        },
        "links": [
          [
            "3n6tSmZOcwg",
            "Love Paradise - C - hát nốt"
          ]
        ]
      },
      {
        "slug": "t3-long-me",
        "title": "Lòng Mẹ",
        "sub": "",
        "author": "Y Vân",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Em": [
            "Tiy2Z2kPa3o",
            "Lòng Mẹ - Em - đệm hát"
          ]
        },
        "links": [
          [
            "9uEOt059O0Q",
            "Lòng Mẹ - Am - hát nốt"
          ],
          [
            "ozdc2mn2vzg",
            "Lòng Mẹ - Em - hát nốt"
          ],
          [
            "rhd37xjdQz0",
            "Lòng Mẹ - hướng dẫn đệm hát"
          ]
        ]
      },
      {
        "slug": "t3-loi-nguoi-ra-di",
        "title": "Lời Người Ra Đi",
        "sub": "",
        "author": "Trần Hoàn (lời: Hoàng Thi Thơ)",
        "keys": [
          "Am",
          "Dm"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "kwORZ58Kg7E",
            "Lời Người Ra Đi - Am - đệm hát"
          ],
          "Dm": [
            "8OaPoIJgfik",
            "Lời Người Ra Đi - Dm - đệm hát"
          ]
        },
        "links": [
          [
            "QbfscOFLQzY",
            "Lời Người Ra Đi - Am - hát nốt"
          ],
          [
            "ibrhd0ThUF0",
            "Lời Người Ra Đi - Dm - hát nốt"
          ]
        ]
      },
      {
        "slug": "t3-mai-truong-men-yeu",
        "title": "Mái Trường Mến Yêu",
        "sub": "",
        "author": "Lê Quốc Thắng",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "2he8ChSmC7E",
            "Mái Trường Mến Yêu - Am - đệm hát"
          ],
          "Em": [
            "FvwpSn7Y_4c",
            "Mái Trường Mến Yêu - Em - đệm hát"
          ]
        },
        "links": [
          [
            "LMzUWjy5E-A",
            "Mái Trường Mến Yêu - Am - hát nốt"
          ],
          [
            "_5tDFFAO2TQ",
            "Mái Trường Mến Yêu - Em - hát nốt"
          ]
        ]
      },
      {
        "slug": "t3-ngau-nhien",
        "title": "Ngẫu Nhiên",
        "sub": "",
        "author": "Trịnh Công Sơn",
        "keys": [
          "C",
          "G"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "Kw386QGnulw",
            "Ngẫu Nhiên - C - đệm hát"
          ],
          "G": [
            "NhxiRCTd9Vw",
            "Ngẫu Nhiên - G - đệm hát"
          ]
        },
        "links": [
          [
            "C8LVuHFd1fQ",
            "Ngẫu Nhiên - C - hát nốt"
          ],
          [
            "dhWvltzH1jk",
            "Ngẫu Nhiên - G - hát nốt"
          ]
        ]
      },
      {
        "slug": "t3-neu-nhu",
        "title": "Nếu Như",
        "sub": "",
        "author": "Đức Trí",
        "keys": [
          "Am",
          "Dm",
          "Em"
        ],
        "pages": 1
      },
      {
        "slug": "t3-proud-of-you",
        "title": "Proud Of You",
        "sub": "",
        "author": "Chan Kwong-wing",
        "keys": [
          "C",
          "G"
        ],
        "pages": 2,
        "videos": {
          "G": [
            "8mCR3RLiiCc",
            "Proud Of You - G - đệm hát"
          ]
        },
        "links": [
          [
            "BWVWS3njTQg",
            "Proud Of You - G - hát nốt"
          ]
        ]
      },
      {
        "slug": "t3-ruoc-den-trung-thu",
        "title": "Rước Đèn Trung Thu",
        "sub": "Tên trên sheet: Rước Đèn Tháng Tám",
        "author": "Vân Thanh",
        "keys": [
          "C",
          "G"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "VY-7tmZTBtQ",
            "Rước Đèn Trung Thu - C - đệm hát"
          ],
          "G": [
            "AlXrC7LOZWs",
            "Rước Đèn Tháng Tám - G - đệm hát"
          ]
        },
        "links": [
          [
            "X43_DPOFnBU",
            "Rước Đèn Trung Thu - C - hát nốt"
          ],
          [
            "UF6bqre3Has",
            "Rước Đèn Tháng Tám - G - hát nốt"
          ]
        ]
      },
      {
        "slug": "t3-song-from-secret-garden",
        "title": "Song From Secret Garden",
        "sub": "",
        "author": "Rolf Lovland",
        "keys": [
          "Am",
          "Cm",
          "Em"
        ],
        "pages": 1
      },
      {
        "slug": "t3-than-thoai",
        "title": "Thần Thoại",
        "sub": "",
        "author": "Choi Joon Yuong",
        "keys": [
          "Am",
          "Dm",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "xMrivpQw0uM",
            "Thần Thoại - Am - đệm hát"
          ]
        },
        "links": [
          [
            "Nj486aKBdqA",
            "Thần Thoại - Am - hát nốt"
          ],
          [
            "3Xny9rYmPSI",
            "Thần Thoại - Em - hát nốt"
          ],
          [
            "YpKMJ1pi1P4",
            "Thần Thoại - hướng dẫn đệm hát"
          ]
        ]
      },
      {
        "slug": "t3-tuoi-doi-menh-mong",
        "title": "Tuổi Đời Mênh Mông",
        "sub": "",
        "author": "Trịnh Công Sơn",
        "keys": [
          "C",
          "G"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "XqUHhaNKqL4",
            "Tuổi Đời Mênh Mông - C - đệm hát"
          ],
          "G": [
            "uddYR-9b9vY",
            "Tuổi Đời Mênh Mông - G - đệm hát"
          ]
        },
        "links": [
          [
            "78bbnzMVVmQ",
            "Tuổi Đời Mênh Mông - C - hát nốt"
          ],
          [
            "Z31eCEucHIw",
            "Tuổi Đời Mênh Mông - G - hát nốt"
          ]
        ]
      },
      {
        "slug": "t3-tinh-lo-cach-xa",
        "title": "Tình Lỡ Cách Xa",
        "sub": "",
        "author": "Nhạc Hoa; lời Việt: Trung Nghĩa",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Em": [
            "r0lWtCnlcs8",
            "Tình Lỡ Cách Xa - Em - đệm hát"
          ]
        },
        "links": [
          [
            "cfD9kdik9N4",
            "Tình Lỡ Cách Xa - Am - hát nốt"
          ],
          [
            "Dyv8SWpZcFI",
            "Tình Lỡ Cách Xa - Em - hát nốt"
          ],
          [
            "JX4U0TAjBBU",
            "Tình Lỡ Cách Xa - hướng dẫn đệm hát"
          ]
        ]
      },
      {
        "slug": "t3-toi-thay-hoa-vang-tren-co-xanh",
        "title": "Tôi Thấy Hoa Vàng Trên Cỏ Xanh",
        "sub": "",
        "author": "",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "IvWuQ3mBluQ",
            "Tôi Thấy Hoa Vàng Trên Cỏ Xanh - Am - đệm hát"
          ],
          "Em": [
            "91Dk2J_T2SA",
            "Tôi Thấy Hoa Vàng Trên Cỏ Xanh - Em",
            "Video trong playlist Tập 3 — chưa rõ dạng đệm hát hay hát nốt"
          ]
        },
        "links": [
          [
            "hQiIt1owK0Q",
            "Tôi Thấy Hoa Vàng Trên Cỏ Xanh - Am - hát nốt"
          ],
          [
            "Z5xUqkpPj20",
            "Tôi Thấy Hoa Vàng Trên Cỏ Xanh - Em - hát nốt"
          ],
          [
            "od3kgN-nSY8",
            "Tôi Thấy Hoa Vàng Trên Cỏ Xanh - video biểu diễn (không ghi giọng)"
          ]
        ]
      },
      {
        "slug": "t3-toi-van-nho",
        "title": "Tôi Vẫn Nhớ",
        "sub": "",
        "author": "Ngân Giang",
        "keys": [
          "Am",
          "Dm",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "qkp18i19mDA",
            "Tôi Vẫn Nhớ - Am - đệm"
          ],
          "Dm": [
            "OX3KVZxiBXI",
            "Tôi Vẫn Nhớ - Dm - đệm hát"
          ],
          "Em": [
            "4KZwORKI1ww",
            "Tôi Vẫn Nhớ - Em - đệm"
          ]
        },
        "links": [
          [
            "c0xCTu-dxPk",
            "Tôi Vẫn Nhớ - Am - hát nốt"
          ],
          [
            "WhS7k9NaZF0",
            "Tôi Vẫn Nhớ - Dm - hát nốt"
          ],
          [
            "y32epCvRl1A",
            "Tôi Vẫn Nhớ - Em - hát nốt"
          ]
        ]
      },
      {
        "slug": "t3-you-raise-me-up",
        "title": "You Raise Me Up",
        "sub": "",
        "author": "Rolf Løvland (Secret Garden)",
        "keys": [
          "C",
          "G"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "7N904zJBUTE",
            "You Raise Me Up - C - đệm hát"
          ],
          "G": [
            "KUeGnVFx3xc",
            "You Raise Me Up - G - đệm hát"
          ]
        }
      },
      {
        "slug": "t3-doi-bo",
        "title": "Đôi Bờ",
        "sub": "",
        "author": "Andrey Eshpai",
        "keys": [
          "Am",
          "Dm",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "pjsbCybjikU",
            "Đôi Bờ - Am - đệm hát"
          ],
          "Dm": [
            "aEmc464kvwU",
            "Đôi Bờ - Dm - đệm hát"
          ]
        },
        "links": [
          [
            "K9GPC87LEAo",
            "Đôi Bờ - Am - hát nốt"
          ],
          [
            "QpFMrMj3UyQ",
            "Đôi Bờ - Dm - hát nốt"
          ]
        ]
      }
    ]
  }
);

EXTRA_COLLECTIONS.push(
  {
    "gridId": "sheetGrid4",
    "countId": "shopCount4",
    "style": "Boston",
    "nhip": "3/4",
    "token": "tap4",
    "def": "28 bài · mỗi bài 1–3 giọng",
    "vol": 4,
    "sheets": [
      {
        "slug": "t4-tinh-khuc-chieu-mua-bai-dem-mau",
        "title": "Tình Khúc Chiều Mưa - Bài Đệm Mẫu (trích)",
        "sub": "Dùng chung video của bài Tình Khúc Chiều Mưa",
        "author": "Nguyễn Ánh 9",
        "keys": [],
        "pages": 1,
        "links": [
          [
            "vPjhXEnYyz0",
            "Tình Khúc Chiều Mưa - Em - đệm hát"
          ],
          [
            "sv9HLEXhkw4",
            "Tình Khúc Chiều Mưa - Am - hát nốt"
          ],
          [
            "_xSNMlOndKc",
            "Tình Khúc Chiều Mưa - Em - hát nốt"
          ]
        ],
        "video": "HIpAIGEiexs",
        "videoTitle": "Tình Khúc Chiều Mưa - Am - đệm hát"
      },
      {
        "slug": "t4-bao-gio-biet-tuong-tu",
        "title": "Bao Giờ Biết Tương Tư",
        "sub": "",
        "author": "Ngọc Chánh - Phạm Duy",
        "keys": [
          "Am",
          "Cm",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "YbGezPHV7t4",
            "Bao Giờ Biết Tương Tư - Am - đệm hát & hát nốt"
          ],
          "Em": [
            "qa2T0G_H-jU",
            "Bao Giờ Biết Tương Tư - Em - đệm hát"
          ]
        },
        "links": [
          [
            "1I3lug2lP1E",
            "Bao Giờ Biết Tương Tư - Em - hát nốt"
          ]
        ]
      },
      {
        "slug": "t4-bai-khong-ten-cuoi-cung",
        "title": "Bài Không Tên Cuối Cùng",
        "sub": "",
        "author": "Vũ Thành An",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "SK-CdYuX30E",
            "Bài Không Tên Cuối Cùng - Am - đệm hát"
          ],
          "Em": [
            "AKadumSAFhM",
            "Bài Không Tên Cuối Cùng - Em - đệm hát"
          ]
        },
        "links": [
          [
            "ALir2LEJgYc",
            "Bài Không Tên Cuối Cùng - Am - hát nốt"
          ],
          [
            "NYtbjSIULNQ",
            "Bài Không Tên Cuối Cùng - Em - hát nốt"
          ]
        ]
      },
      {
        "slug": "t4-bon-mua-thay-la",
        "title": "Bốn Mùa Thay Lá",
        "sub": "",
        "author": "Trịnh Công Sơn",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "sD0wJr7exdo",
            "Bốn Mùa Thay Lá - Am - đệm hát"
          ],
          "Em": [
            "irkI0JfIfuM",
            "Bốn Mùa Thay Lá - Em - đệm hát"
          ]
        },
        "links": [
          [
            "CWWQhDe_u_k",
            "Bốn Mùa Thay Lá - Am - hát nốt"
          ],
          [
            "-LFnht7eyXA",
            "Bốn Mùa Thay Lá - Em - hát nốt"
          ]
        ]
      },
      {
        "slug": "t4-co-xot-xa-dua",
        "title": "Cỏ Xót Xa Đưa",
        "sub": "",
        "author": "Trịnh Công Sơn",
        "keys": [
          "Am",
          "Dm"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "M_5GDb7aUoU",
            "Cỏ Xót Xa Đưa - Am - đệm hát"
          ],
          "Dm": [
            "h9Hj_ycNlHQ",
            "Cỏ Xót Xa Đưa - Dm - đệm hát"
          ]
        },
        "links": [
          [
            "74q0Vnd8cU8",
            "Cỏ Xót Xa Đưa - Am - hát nốt"
          ],
          [
            "TrXhA7uryrc",
            "Cỏ Xót Xa Đưa - Dm - hát nốt"
          ],
          [
            "-1GDhumVb-U",
            "Cỏ Xót Xa Đưa - Dm - đệm hát (bản khác)"
          ]
        ]
      },
      {
        "slug": "t4-duong-nhu-ta-da",
        "title": "Dường Như Ta Đã",
        "sub": "",
        "author": "Mỹ Tâm",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 2,
        "videos": {
          "Am": [
            "4XmTKrfMfA0",
            "Dường Như Ta Đã - Am - đệm hát"
          ],
          "Em": [
            "NwUqktpRYhY",
            "Dường Như Ta Đã - Em - đệm hát"
          ]
        },
        "links": [
          [
            "kRCm30HDiGw",
            "Dường Như Ta Đã - Am - hát nốt"
          ],
          [
            "Zfdemn9xD5o",
            "Dường Như Ta Đã - Em - hát nốt"
          ],
          [
            "xEbnWOMtmwA",
            "Dường Như Ta Đã - Em - đệm hát (bản khác)"
          ]
        ]
      },
      {
        "slug": "t4-hoa-vang-may-do",
        "title": "Hoa Vàng Mấy Độ",
        "sub": "",
        "author": "Trịnh Công Sơn",
        "keys": [
          "Am",
          "Dm"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "x--XZLwDX60",
            "Hoa Vàng Mấy Độ - Am - đệm hát"
          ],
          "Dm": [
            "FyB1mL-vsxY",
            "Hoa Vàng Mấy Độ - Dm - đệm hát"
          ]
        },
        "links": [
          [
            "mPa_zPG8j10",
            "Hoa Vàng Mấy Độ - Am - hát nốt"
          ],
          [
            "Za0NuwnHjj4",
            "Hoa Vàng Mấy Độ - Dm - hát nốt"
          ]
        ]
      },
      {
        "slug": "t4-hoai-cam",
        "title": "Hoài Cảm",
        "sub": "",
        "author": "Cung Tiến",
        "keys": [
          "Am",
          "Dm"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "80pEmZfIolM",
            "Hoài Cảm - Am - đệm hát"
          ],
          "Dm": [
            "g94eMPYxhQ0",
            "Hoài Cảm - Dm - đệm hát"
          ]
        },
        "links": [
          [
            "d0JH-MIGUhY",
            "Hoài Cảm - Am - hát nốt"
          ],
          [
            "-6yCD_jLYw0",
            "Hoài Cảm - Dm - hát nốt"
          ]
        ]
      },
      {
        "slug": "t4-khong-con-mua-thu",
        "title": "Không Còn Mùa Thu",
        "sub": "",
        "author": "Việt Anh",
        "keys": [
          "C",
          "F",
          "G"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "fgOX0-V-1jw",
            "Không Còn Mùa Thu - C - đệm hát"
          ],
          "G": [
            "Y52A-Apq7xk",
            "Không Còn Mùa Thu - G - đệm hát"
          ]
        },
        "links": [
          [
            "Ti9YXggej9E",
            "Không Còn Mùa Thu - C - hát nốt"
          ]
        ]
      },
      {
        "slug": "t4-lang-le-noi-nay",
        "title": "Lặng Lẽ Nơi Này",
        "sub": "",
        "author": "Trịnh Công Sơn",
        "keys": [
          "Am",
          "Dm",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "OsG-8ukGXxI",
            "Lặng Lẽ Nơi Này - Am - đệm hát"
          ],
          "Dm": [
            "_TW7-bc5uyg",
            "Lặng Lẽ Nơi Này - Dm - đệm hát"
          ]
        },
        "links": [
          [
            "HvEpRbyxTxY",
            "Lặng Lẽ Nơi Này - Am - hát nốt"
          ],
          [
            "SkcajBZpRME",
            "Lặng Lẽ Nơi Này - Dm - hát nốt"
          ]
        ]
      },
      {
        "slug": "t4-mat-biec",
        "title": "Mắt Biếc",
        "sub": "",
        "author": "Ngô Thụy Miên",
        "keys": [
          "A",
          "C",
          "D"
        ],
        "pages": 1,
        "videos": {
          "A": [
            "vGnadMq_XuA",
            "Mắt Biếc - A - đệm hát"
          ],
          "D": [
            "HQUUuj62L3s",
            "Mắt Biếc - D - đệm hát"
          ]
        },
        "links": [
          [
            "ozlgpIWPBkI",
            "Mắt Biếc - A - hát nốt"
          ],
          [
            "5Wn9GbY5Cjs",
            "Mắt Biếc - D - hát nốt"
          ]
        ]
      },
      {
        "slug": "t4-nghe-tieng-muon-trung",
        "title": "Nghe Tiếng Muôn Trùng",
        "sub": "",
        "author": "Trịnh Công Sơn",
        "keys": [
          "Am",
          "Dm"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "d4siX81Hcu0",
            "Nghe Tiếng Muôn Trùng - Am - đệm hát"
          ],
          "Dm": [
            "pQmq3E0aCiM",
            "Nghe Tiếng Muôn Trùng - Dm - đệm hát"
          ]
        },
        "links": [
          [
            "BTzAuGhMnK4",
            "Nghe Tiếng Muôn Trùng - Am - hát nốt"
          ],
          [
            "Ttl9OAIyjRw",
            "Nghe Tiếng Muôn Trùng - Dm - hát nốt"
          ]
        ]
      },
      {
        "slug": "t4-nhat-ky-cua-me",
        "title": "Nhật Ký Của Mẹ",
        "sub": "",
        "author": "Nguyễn Văn Chung",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "6B-4OeGgiQ8",
            "Nhật Ký Của Mẹ - Am - đệm hát"
          ],
          "Em": [
            "3lNCU4AWF3E",
            "Nhật Ký Của Mẹ - Em - đệm hát"
          ]
        },
        "links": [
          [
            "vR0u41GUItc",
            "Nhật Ký Của Mẹ - Am - hát nốt"
          ],
          [
            "YxhOgaSmaEc",
            "Nhật Ký Của Mẹ - Em - hát nốt"
          ]
        ]
      },
      {
        "slug": "t4-niem-khuc-cuoi",
        "title": "Niệm Khúc Cuối",
        "sub": "",
        "author": "Ngô Thụy Miên",
        "keys": [
          "C",
          "G"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "xePgWn7rtjs",
            "Niệm Khúc Cuối - C",
            "Video trong playlist Tập 4 — chưa rõ dạng đệm hát hay hát nốt"
          ],
          "G": [
            "eXmn-Rz950A",
            "Niệm Khúc Cuối - G - đệm hát"
          ]
        },
        "links": [
          [
            "ATXy43Hpebs",
            "Niệm Khúc Cuối - G - hát nốt"
          ]
        ]
      },
      {
        "slug": "t4-nocturne",
        "title": "Nocturne",
        "sub": "",
        "author": "Secret Garden",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1
      },
      {
        "slug": "t4-nay-em-co-nho",
        "title": "Này Em Có Nhớ",
        "sub": "",
        "author": "Trịnh Công Sơn",
        "keys": [
          "C",
          "G"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "BsqdN9GPyYY",
            "Này Em Có Nhớ - C - đệm hát"
          ],
          "G": [
            "Ygm9voC-oHw",
            "Này Em Có Nhớ - G - đệm hát"
          ]
        },
        "links": [
          [
            "6pJqsMz9d7I",
            "Này Em Có Nhớ - C - hát nốt"
          ],
          [
            "Nps7Ghiz8CY",
            "Này Em Có Nhớ - G - hát nốt"
          ]
        ]
      },
      {
        "slug": "t4-phoi-pha",
        "title": "Phôi Pha",
        "sub": "",
        "author": "Trịnh Công Sơn",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "ihkBrCqmuGk",
            "Phôi Pha - Am - đệm hát"
          ],
          "Em": [
            "GRVXZJ4vgHg",
            "Phôi Pha - Em - đệm hát"
          ]
        },
        "links": [
          [
            "5ZWgv9DjFdw",
            "Phôi Pha - Am - hát nốt"
          ],
          [
            "jcjW-2xhocw",
            "Phôi Pha - Em - hát nốt"
          ]
        ]
      },
      {
        "slug": "t4-rieng-mot-goc-troi",
        "title": "Riêng Một Góc Trời",
        "sub": "",
        "author": "Ngô Thụy Miên",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "uSAugGHSjfQ",
            "Riêng Một Góc Trời - Am - đệm hát"
          ],
          "Em": [
            "nuLpbAf2COk",
            "Riêng Một Góc Trời - Em - đệm hát"
          ]
        },
        "links": [
          [
            "QQ2oURgJcH8",
            "Riêng Một Góc Trời - Am - hát nốt"
          ],
          [
            "kwjAGB8ICes",
            "Riêng Một Góc Trời - Em - hát nốt"
          ]
        ]
      },
      {
        "slug": "t4-romeo-and-juliet",
        "title": "Romeo And Juliet",
        "sub": "A Time For Us",
        "author": "Nino Rota",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Em": [
            "qTgG9cCkadI",
            "Romeo And Juliet - Em - đệm hát"
          ]
        },
        "links": [
          [
            "RJY_rKqCJCI",
            "Romeo And Juliet - Em - hát nốt"
          ]
        ]
      },
      {
        "slug": "t4-ru-em-tung-ngon-xuan-nong",
        "title": "Ru Em Từng Ngón Xuân Nồng",
        "sub": "",
        "author": "Trịnh Công Sơn",
        "keys": [
          "Am",
          "Dm"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "wwQ3RI2KwTg",
            "Ru Em Từng Ngón Xuân Nồng - Am - đệm hát"
          ],
          "Dm": [
            "3UJTyfJyW0E",
            "Ru Em Từng Ngón Xuân Nồng - Dm - đệm hát"
          ]
        },
        "links": [
          [
            "RdqNeD5p6bw",
            "Ru Em Từng Ngón Xuân Nồng - Am - hát nốt"
          ],
          [
            "SRphhzoZmkY",
            "Ru Em Từng Ngón Xuân Nồng - Dm - hát nốt"
          ],
          [
            "r-qd1N75ThM",
            "Ru Em Từng Ngón Xuân Nồng - Em - đệm hát"
          ]
        ]
      },
      {
        "slug": "t4-ru-ta-ngam-ngui",
        "title": "Ru Ta Ngậm Ngùi",
        "sub": "",
        "author": "Trịnh Công Sơn",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "m2Ue15mmQ5Y",
            "Ru Ta Ngậm Ngùi - Am - đệm hát"
          ]
        },
        "links": [
          [
            "GbpYh4AceNk",
            "Ru Ta Ngậm Ngùi - Am - hát nốt"
          ],
          [
            "jv8OZVhWeV4",
            "Ru Ta Ngậm Ngùi - Am - đệm hát (bản khác)"
          ]
        ]
      },
      {
        "slug": "t4-thuyen-vien-xu",
        "title": "Thuyền Viễn Xứ",
        "sub": "",
        "author": "Phạm Duy",
        "keys": [
          "Am",
          "Cm"
        ],
        "pages": 1,
        "videos": {
          "Cm": [
            "EnoiKJwE4Mc",
            "Thuyền Viễn Xứ - Cm - đệm hát"
          ]
        },
        "links": [
          [
            "OXb6LknAiVs",
            "Thuyền Viễn Xứ - Cm - hát nốt"
          ]
        ]
      },
      {
        "slug": "t4-thuong-mot-nguoi",
        "title": "Thương Một Người",
        "sub": "Full Score",
        "author": "Trịnh Công Sơn",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Em": [
            "JxKOjrp7d6U",
            "Thương Một Người - Em - đệm hát"
          ]
        },
        "links": [
          [
            "yMUHu-qlyz4",
            "Thương Một Người - Em - hát nốt"
          ]
        ]
      },
      {
        "slug": "t4-tinh-khuc-chieu-mua",
        "title": "Tình Khúc Chiều Mưa",
        "sub": "",
        "author": "Nguyễn Ánh 9",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "HIpAIGEiexs",
            "Tình Khúc Chiều Mưa - Am - đệm hát"
          ],
          "Em": [
            "vPjhXEnYyz0",
            "Tình Khúc Chiều Mưa - Em - đệm hát"
          ]
        },
        "links": [
          [
            "sv9HLEXhkw4",
            "Tình Khúc Chiều Mưa - Am - hát nốt"
          ],
          [
            "_xSNMlOndKc",
            "Tình Khúc Chiều Mưa - Em - hát nốt"
          ]
        ]
      },
      {
        "slug": "t4-tinh-nho",
        "title": "Tình Nhớ",
        "sub": "",
        "author": "Trịnh Công Sơn",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "k3wNaQBR5Lk",
            "Tình Nhớ - Am - đệm hát"
          ],
          "Em": [
            "eRfOrNSFo9k",
            "Tình Nhớ - Em - đệm hát"
          ]
        },
        "links": [
          [
            "dswZFBLgmAQ",
            "Tình Nhớ - Am - hát nốt"
          ],
          [
            "Foh9FngWecg",
            "Tình Nhớ - Em - hát nốt"
          ]
        ]
      },
      {
        "slug": "t4-dem-thanh-vo-cung",
        "title": "Đêm Thánh Vô Cùng",
        "sub": "Silent Night",
        "author": "Franz Xaver Gruber",
        "keys": [
          "C",
          "G"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "LXn0G8IqLVQ",
            "Đêm Thánh Vô Cùng - C - đệm hát"
          ],
          "G": [
            "oaRL7L4DUCg",
            "Đêm Thánh Vô Cùng - G - đệm hát"
          ]
        },
        "links": [
          [
            "z3E1asIUXas",
            "Đêm Thánh Vô Cùng - C - hát nốt"
          ],
          [
            "A1yL7GUsiic",
            "Đêm Thánh Vô Cùng - G - hát nốt"
          ]
        ]
      },
      {
        "slug": "t4-doi-da-vang",
        "title": "Đời Đá Vàng",
        "sub": "",
        "author": "Vũ Thành An",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "wcwQDcBlT1M",
            "Đời Đá Vàng - Am - đệm hát"
          ],
          "Em": [
            "OwRYwZP3zBQ",
            "Đời Đá Vàng - Em - đệm hát"
          ]
        },
        "links": [
          [
            "eOOZjUV5-ks",
            "Đời Đá Vàng - Am - hát nốt"
          ],
          [
            "f9psjZYPrd8",
            "Đời Đá Vàng - Em - hát nốt"
          ]
        ]
      },
      {
        "slug": "t4-uot-mi",
        "title": "Ướt Mi",
        "sub": "",
        "author": "Trịnh Công Sơn",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "CRpDx7fNAFA",
            "Ướt Mi - Am - đệm hát"
          ]
        },
        "links": [
          [
            "fsKgepfQ8JU",
            "Ướt Mi - Am - hát nốt"
          ],
          [
            "1IXuE4m_2Zc",
            "Ướt Mi - Em - hát nốt"
          ]
        ]
      }
    ]
  }
);

EXTRA_COLLECTIONS.push(
  {
    "gridId": "sheetGrid5",
    "countId": "shopCount5",
    "style": "Slow Rock",
    "nhip": "6/8",
    "token": "tap5",
    "def": "34 bài · mỗi bài 1–3 giọng",
    "vol": 5,
    "sheets": [
      {
        "slug": "t5-tinh-khuc-vang-bai-dem-mau",
        "title": "Tình Khúc Vàng - Bài đệm mẫu",
        "sub": "Dùng chung video của bài Tình Khúc Vàng",
        "author": "",
        "keys": [],
        "pages": 1,
        "links": [
          [
            "g2MvevOUKHQ",
            "Tình Khúc Vàng - Dm - đệm hát"
          ],
          [
            "SYFRWo4MlFM",
            "Tình Khúc Vàng - Am - hát nốt"
          ],
          [
            "5A8ZJhzaMRM",
            "Tình Khúc Vàng - Dm - hát nốt"
          ]
        ],
        "video": "TtKwQ9ECJGw",
        "videoTitle": "Tình Khúc Vàng - Am - đệm hát"
      },
      {
        "slug": "t5-ai-dua-em-ve",
        "title": "Ai Đưa Em Về",
        "sub": "",
        "author": "Nguyễn Ánh 9",
        "keys": [
          "C",
          "G"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "V0pPhc_9TtY",
            "Ai Đưa Em Về - C - đệm hát"
          ],
          "G": [
            "d_nge-q0Ym8",
            "Ai Đưa Em Về - G - đệm hát"
          ]
        },
        "links": [
          [
            "1ZmvZZRHeJA",
            "Ai Đưa Em Về - C - hát nốt"
          ],
          [
            "d4fGdULehpw",
            "Ai Đưa Em Về - G - hát nốt"
          ]
        ]
      },
      {
        "slug": "t5-ban-tinh-cuoi",
        "title": "Bản Tình Cuối",
        "sub": "",
        "author": "Ngô Thụy Miên",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "8KsFj3gcEA8",
            "Bản Tình Cuối - Am - đệm hát"
          ]
        },
        "links": [
          [
            "MeM7r3q6tlM",
            "Bản Tình Cuối - Am - hát nốt"
          ],
          [
            "ERkVsV-0-H8",
            "Bản Tình Cuối - hướng dẫn đệm hát"
          ]
        ]
      },
      {
        "slug": "t5-cant-help-falling-in-love",
        "title": "Can't Help Falling In Love",
        "sub": "",
        "author": "Hugo Peretti & David Weiss",
        "keys": [
          "C",
          "G"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "ZloMaSXSTfs",
            "Can't Help Falling In Love - C - đệm hát"
          ],
          "G": [
            "VRIqsvo4VeI",
            "Can't Help Falling In Love - G - đệm hát"
          ]
        },
        "links": [
          [
            "h6Gj0s3E6Xs",
            "Can't Help Falling In Love - C - hát nốt"
          ],
          [
            "xkXyFXgZPv8",
            "Can't Help Falling In Love - G - hát nốt"
          ]
        ]
      },
      {
        "slug": "t5-chieu-mot-minh-qua-pho",
        "title": "Chiều Một Mình Qua Phố",
        "sub": "",
        "author": "Trịnh Công Sơn",
        "keys": [
          "Am",
          "Dm",
          "Em"
        ],
        "pages": 2,
        "videos": {
          "Am": [
            "WLz4XerTCys",
            "Chiều Một Mình Qua Phố - Am - đệm hát"
          ],
          "Em": [
            "EgpyYgfOyqQ",
            "Chiều Một Mình Qua Phố - Em - đệm hát"
          ]
        },
        "links": [
          [
            "kdmzJ46RJ4E",
            "Chiều Một Mình Qua Phố - Am - hát nốt"
          ],
          [
            "MM7xanZQ0zw",
            "Chiều Một Mình Qua Phố - Em - hát nốt"
          ]
        ]
      },
      {
        "slug": "t5-cat-bui",
        "title": "Cát Bụi",
        "sub": "",
        "author": "Trịnh Công Sơn",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "iGO1BvCOhMk",
            "Cát Bụi - Am - đệm hát"
          ]
        },
        "links": [
          [
            "O9lkApQcKBk",
            "Cát Bụi - Am - hát nốt"
          ],
          [
            "J6eJByfJvxk",
            "Cát Bụi - Em - hát nốt"
          ],
          [
            "5-8EUW7PvBU",
            "Cát Bụi - hướng dẫn đệm hát"
          ]
        ]
      },
      {
        "slug": "t5-con-tuoi-nao-cho-em",
        "title": "Còn Tuổi Nào Cho Em",
        "sub": "",
        "author": "Trịnh Công Sơn",
        "keys": [
          "Am",
          "Dm"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "xd8L4kRHfQw",
            "Còn Tuổi Nào Cho Em - Am - đệm hát"
          ],
          "Dm": [
            "_Hd2xs2QdTc",
            "Còn Tuổi Nào Cho Em - Dm - đệm hát"
          ]
        },
        "links": [
          [
            "TukgbBOBl0Q",
            "Còn Tuổi Nào Cho Em - Am - hát nốt"
          ],
          [
            "30Q9T2EHNlk",
            "Còn Tuổi Nào Cho Em - Dm - hát nốt"
          ]
        ]
      },
      {
        "slug": "t5-diem-xua",
        "title": "Diễm Xưa",
        "sub": "",
        "author": "Trịnh Công Sơn",
        "keys": [
          "Am",
          "Dm",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "j_9q5GS3dW0",
            "Diễm Xưa - Am - đệm hát"
          ],
          "Em": [
            "dKo1aIjytxI",
            "Diễm Xưa - Em - đệm hát"
          ]
        },
        "links": [
          [
            "lk7-zxOVKx8",
            "Diễm Xưa - Am - hát nốt"
          ],
          [
            "M0TLH7P5xnQ",
            "Diễm Xưa - Em - hát nốt"
          ],
          [
            "Q3DaRtH1OEs",
            "Diễm Xưa - hướng dẫn đệm hát"
          ]
        ]
      },
      {
        "slug": "t5-greenfields",
        "title": "GreenFields",
        "sub": "Đồng Xanh",
        "author": "Terry Gilkyson, Richard Dehr & Frank Miller",
        "keys": [
          "Am",
          "Bm",
          "Dm"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "lPDuIIwrMJg",
            "GreenFields - Am - đệm hát"
          ],
          "Dm": [
            "Ani-OuuH0qo",
            "Đồng Xanh guitar đệm hát Dm"
          ]
        },
        "links": [
          [
            "wecLOQnKXgw",
            "GreenFields - Am - hát nốt"
          ],
          [
            "uU0u94huXIw",
            "Đồng Xanh - Am - đệm hát [GUITAR ĐỆM HÁT]"
          ]
        ]
      },
      {
        "slug": "t5-hai-mua-noel",
        "title": "Hai Mùa Noel",
        "sub": "",
        "author": "Đài Phương Trang",
        "keys": [
          "C",
          "G"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "GJopD_jFvGM",
            "Hai Mùa Noel - C - đệm hát"
          ]
        },
        "links": [
          [
            "deIwNvVHiUw",
            "Hai Mùa Noel - C - hát nốt"
          ],
          [
            "TOvScNihHjY",
            "Hai Mùa Noel - hướng dẫn đệm hát"
          ]
        ]
      },
      {
        "slug": "t5-ha-trang",
        "title": "Hạ Trắng",
        "sub": "",
        "author": "Trịnh Công Sơn",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Em": [
            "nmTtasWnspc",
            "Hạ Trắng - Em - đệm hát"
          ]
        },
        "links": [
          [
            "a57_yae-W1E",
            "Hạ Trắng - Am - hát nốt"
          ],
          [
            "-FYyzo7I2Eo",
            "Hạ Trắng - Em - hát nốt"
          ],
          [
            "PkGKz-UG52o",
            "Hạ Trắng - hướng dẫn đệm hát"
          ]
        ]
      },
      {
        "slug": "t5-khac-khoai",
        "title": "Khắc Khoải",
        "sub": "",
        "author": "Diệu Hương",
        "keys": [
          "Am",
          "Dm",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "U5dbOkyi4_M",
            "Khắc Khoải - Am - đệm hát"
          ]
        },
        "links": [
          [
            "bj_BveVC-mU",
            "Khắc Khoải - Am - hát nốt"
          ]
        ]
      },
      {
        "slug": "t5-ky-niem-bo-quen",
        "title": "Kỷ Niệm Bỏ Quên",
        "sub": "",
        "author": "Đình Văn",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "_f21c9jr2_4",
            "Kỷ Niệm Bỏ Quên - Am - đệm"
          ]
        },
        "links": [
          [
            "3NWItrq-JOE",
            "Kỷ Niệm Bỏ Quên - Am - hát nốt"
          ]
        ]
      },
      {
        "slug": "t5-love-me-with-all-your-heart",
        "title": "Love Me With All Your Heart",
        "sub": "Cuando calienta el sol",
        "author": "Rafael Gaston Perez",
        "keys": [
          "C",
          "F"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "e9Pzptlgp6A",
            "Love Me With All Of Your Heart - C - đệm hát"
          ]
        },
        "links": [
          [
            "NvIQX7nhoy0",
            "Love Me With All Of Your Heart - C - hát nốt"
          ]
        ]
      },
      {
        "slug": "t5-mua-hong",
        "title": "Mưa Hồng",
        "sub": "",
        "author": "Trịnh Công Sơn",
        "keys": [
          "C",
          "G"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "ck8oCrzpJUI",
            "Mưa Hồng - C - đệm hát"
          ]
        },
        "links": [
          [
            "doW2z7TqQiY",
            "Mưa Hồng - C - hát nốt"
          ]
        ]
      },
      {
        "slug": "t5-mot-coi-di-ve",
        "title": "Một Cõi Đi Về",
        "sub": "",
        "author": "Trịnh Công Sơn",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Em": [
            "_xp-yGR1Z_A",
            "Một Cõi Đi Về - Em - đệm hát"
          ]
        },
        "links": [
          [
            "Tj5lxx2ETWQ",
            "Một Cõi Đi Về - Em - hát nốt"
          ]
        ]
      },
      {
        "slug": "t5-rong-reu",
        "title": "Rong Rêu",
        "sub": "",
        "author": "Nguyễn Tâm",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "8VOq4ENmr90",
            "Rong Rêu - Am - đệm hát"
          ]
        },
        "links": [
          [
            "8pouAei15iQ",
            "Rong Rêu - Am - hát nốt"
          ]
        ]
      },
      {
        "slug": "t5-roi-mai-toi-dua-em",
        "title": "Rồi Mai Tôi Đưa Em",
        "sub": "",
        "author": "Trường Sa",
        "keys": [
          "C",
          "G"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "O2bMqzK6DV4",
            "Rồi Mai Tôi Đưa Em - C - đệm hát"
          ]
        },
        "links": [
          [
            "ndUfdFJMHSc",
            "Rồi Mai Tôi Đưa Em - C - hát nốt"
          ],
          [
            "XoQavukjRZQ",
            "Rồi Mai Tôi Đưa Em - hướng dẫn đệm hát"
          ]
        ]
      },
      {
        "slug": "t5-somewhere-my-love",
        "title": "Somewhere My Love",
        "sub": "",
        "author": "Maurice Jarre",
        "keys": [
          "C",
          "G"
        ],
        "pages": 1
      },
      {
        "slug": "t5-the-end-of-the-world",
        "title": "The End Of The World",
        "sub": "",
        "author": "Arthur Kent",
        "keys": [
          "C",
          "G"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "28a8AesxWwA",
            "The End Of The World - C - đệm hát"
          ]
        },
        "links": [
          [
            "PfksTO4TEww",
            "The End Of The World - C - hát nốt"
          ]
        ]
      },
      {
        "slug": "t5-the-house-of-the-rising-sun",
        "title": "The House Of The Rising Sun",
        "sub": "",
        "author": "Alan Price",
        "keys": [],
        "pages": 1
      },
      {
        "slug": "t5-the-wedding",
        "title": "The Wedding",
        "sub": "La Novia",
        "author": "Joaquín Prieto",
        "keys": [
          "C",
          "F"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "5Lh2x51L3yo",
            "The Wedding - C - đệm hát"
          ]
        },
        "links": [
          [
            "i6Fmk3CBSqs",
            "The Wedding - C - hát nốt"
          ]
        ]
      },
      {
        "slug": "t5-thuong-hoai-ngan-nam",
        "title": "Thương Hoài Ngàn Năm",
        "sub": "",
        "author": "Phạm Mạnh Cương",
        "keys": [
          "Am",
          "Dm",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Em": [
            "3LiH2nZ4Bj8",
            "Thương Hoài Ngàn Năm - Em - đệm hát"
          ]
        },
        "links": [
          [
            "VZRo5AwYlFA",
            "Thương Hoài Ngàn Năm - Em - hát nốt"
          ],
          [
            "GwXlhuv8-50",
            "Thương Hoài Ngàn Năm - Am - hướng dẫn đệm hát"
          ]
        ]
      },
      {
        "slug": "t5-tinh-em-con-mai",
        "title": "Tình Em Còn Mãi",
        "sub": "",
        "author": "Ân Văn Kỳ",
        "keys": [
          "C",
          "F",
          "G"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "Y1oP3wWc1aI",
            "Tình Em Còn Mãi - C - đệm hát"
          ]
        },
        "links": [
          [
            "esxJAhKbKYU",
            "Tình Em Còn Mãi - C - hát nốt"
          ]
        ]
      },
      {
        "slug": "t5-tinh-han",
        "title": "Tình Hận",
        "sub": "Delilah",
        "author": "Leslie David Reed",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Em": [
            "zQNd4glE33E",
            "Tình Hận (Delilah) - Em - đệm hát"
          ]
        },
        "links": [
          [
            "s3e8Q-M1lt8",
            "Tình Hận (Delilah) - Em - hát nốt"
          ]
        ]
      },
      {
        "slug": "t5-tinh-khuc-cho-em",
        "title": "Tình Khúc Cho Em",
        "sub": "",
        "author": "Lê Uyên Phương",
        "keys": [
          "A",
          "C"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "kv6Hxd83M_A",
            "Tình Khúc Cho Em - C - đệm hát"
          ]
        },
        "links": [
          [
            "VvarJ1Lwwz0",
            "Tình Khúc Cho Em - C - hát nốt"
          ]
        ]
      },
      {
        "slug": "t5-tinh-khuc-vang",
        "title": "Tình Khúc Vàng",
        "sub": "",
        "author": "Võ Hoài An",
        "keys": [
          "Am",
          "Dm",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "TtKwQ9ECJGw",
            "Tình Khúc Vàng - Am - đệm hát"
          ],
          "Dm": [
            "g2MvevOUKHQ",
            "Tình Khúc Vàng - Dm - đệm hát"
          ]
        },
        "links": [
          [
            "SYFRWo4MlFM",
            "Tình Khúc Vàng - Am - hát nốt"
          ],
          [
            "5A8ZJhzaMRM",
            "Tình Khúc Vàng - Dm - hát nốt"
          ]
        ]
      },
      {
        "slug": "t5-tinh-yeu",
        "title": "Tình Yêu",
        "sub": "",
        "author": "Trúc Hồ",
        "keys": [
          "Am",
          "Dm"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "Vuk8SG8J7lo",
            "Tình Yêu - Am - đệm hát"
          ],
          "Dm": [
            "2dT4v0F9cGc",
            "Tình Yêu - Dm - đệm hát"
          ]
        },
        "links": [
          [
            "CDskJB6uIf0",
            "Tình Yêu - Am - hát nốt"
          ],
          [
            "M9W2ZlsJZ9Y",
            "Tình Yêu - Dm - hát nốt"
          ]
        ]
      },
      {
        "slug": "t5-vi-do-la-em",
        "title": "Vì Đó Là Em",
        "sub": "",
        "author": "Diệu Hương",
        "keys": [
          "Am",
          "Dm"
        ],
        "pages": 2,
        "videos": {
          "Am": [
            "_BtboLgsIlo",
            "Vì Đó Là Em - Am - đệm hát"
          ],
          "Dm": [
            "Q0Zt0HM6XaM",
            "Vì Đó Là Em - Dm - đệm hát"
          ]
        },
        "links": [
          [
            "hGre8tv5h0Y",
            "Vì Đó Là Em - Am - hát nốt"
          ],
          [
            "cc7SUVpxE2U",
            "Vì Đó Là Em - Dm - hát nốt"
          ]
        ]
      },
      {
        "slug": "t5-vet-mua",
        "title": "Vết Mưa",
        "sub": "",
        "author": "Vũ Cát Tường",
        "keys": [
          "Bb",
          "G"
        ],
        "pages": 2,
        "videos": {
          "G": [
            "kah8lMa9RPM",
            "Vết Mưa - G - đệm hát"
          ]
        },
        "links": [
          [
            "_hREnve4U5A",
            "Vết Mưa - G - hát nốt"
          ]
        ]
      },
      {
        "slug": "t5-dem-thay-ta-la-thac-do",
        "title": "Đêm Thấy Ta Là Thác Đổ",
        "sub": "",
        "author": "Trịnh Công Sơn",
        "keys": [
          "Am",
          "Dm",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Am": [
            "Hs_vfVcBRgI",
            "Đêm Thấy Ta Là Thác Đổ - Am - đệm hát"
          ],
          "Em": [
            "7Kq6iiAC0PI",
            "Đêm Thấy Ta Là Thác Đổ - Em - đệm hát"
          ]
        },
        "links": [
          [
            "UF3HXYTTItg",
            "Đêm Thấy Ta Là Thác Đổ - Am - hát nốt"
          ],
          [
            "UwJw89mMYD4",
            "Đêm Thấy Ta Là Thác Đổ - Em - hát nốt"
          ],
          [
            "vj-uEIHIhX0",
            "Đêm Thấy Ta Là Thác Đổ - hướng dẫn đệm hát"
          ]
        ]
      },
      {
        "slug": "t5-doa-hoa-vo-thuong",
        "title": "Đóa Hoa Vô Thường",
        "sub": "Trích",
        "author": "Trịnh Công Sơn",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1
      },
      {
        "slug": "t5-duong-xa-uot-mua",
        "title": "Đường Xa Ướt Mưa",
        "sub": "",
        "author": "Đức Huy",
        "keys": [
          "C",
          "G"
        ],
        "pages": 1,
        "videos": {
          "C": [
            "cgCYG-txkGM",
            "Đường Xa Ướt Mưa - C - đệm hát"
          ]
        },
        "links": [
          [
            "dIy-naZWpe4",
            "Đường Xa Ướt Mưa - C - hát nốt"
          ]
        ]
      },
      {
        "slug": "t5-dai-bac-ru-dem",
        "title": "Đại Bác Ru Đêm",
        "sub": "",
        "author": "Trịnh Công Sơn",
        "keys": [
          "Am",
          "Em"
        ],
        "pages": 1,
        "videos": {
          "Em": [
            "mbzDc-58bo4",
            "Đại Bác Ru Đêm - Em - đệm hát"
          ]
        },
        "links": [
          [
            "KMMHw9ndq-U",
            "Đại Bác Ru Đêm - Em - hát nốt"
          ]
        ]
      }
    ]
  }
);
