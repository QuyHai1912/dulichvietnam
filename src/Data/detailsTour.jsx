const tourDetailData = {
  id: 1,
  code: "MB802.05",
  slug: "tour-mien-bac-hanh-trinh-di-san-viet",
  region: "Miền Bắc",
  title: "TOUR MIỀN BẮC: HÀNH TRÌNH DI SẢN VIỆT",
  times: "5 ngày 4 đêm",
  loactionStrart: "TP.Hồ Chí Minh",

  images: {
    banner: "/images/tours/mien-bac/banner-ha-long.jpg",
    thumbnail: "/images/tours/mien-bac/thumb.jpg",
    gallery: [
      "/images/tours/mien-bac/sapa.jpg",
      "/images/tours/mien-bac/fansipan.jpg",
      "/images/tours/mien-bac/ban-cat-cat.jpg",
      "/images/tours/mien-bac/trang-an.jpg",
      "/images/tours/mien-bac/ha-long.jpg",
    ],
  },

  priceInfo: [
    {
      label: "Người lớn",
      age: "từ 12 tuổi trở lên",
      price: 93000000,
    },
    {
      label: "Trẻ em",
      age: "từ 11 đến dưới 12 tuổi",
      price: 93000000,
    },
    {
      label: "Trẻ nhỏ",
      age: "từ 5 đến dưới 11 tuổi",
      price: 79050000,
    },
    {
      label: "Em bé",
      age: "dưới 5 tuổi",
      price: 79050000,
    },
    {
      label: "Sơ sinh",
      age: "dưới 2 tuổi",
      price: 27900000,
    },
    {
      label: "Phụ thu phòng đơn",
      age: "",
      price: 13500000,
    },
  ],

  description:
    "Chuyến du ngoạn trọn vẹn đưa bạn khám phá những điểm đến đặc sắc bậc nhất miền Bắc, nơi mỗi chặng dừng chân đều mang trong mình câu chuyện văn hóa và vẻ đẹp riêng biệt.Hành trình bắt đầu tại Sapa - vùng đất mờ sương quyến rũ với bản sắc văn hóa độc đáo của các dân tộc vùng cao. Tiếp đến là Hà Nội - trái tim của cả nước, nơi lưu giữ dấu ấn nghìn năm lịch sử với những con phố cổ kính, hồ nước yên bình và nhịp sống vừa truyền thống vừa hiện đại. Tiếp tục hành trình đến với Ninh Bình - viên ngọc xanh của miền Bắc, nổi tiếng với quần thể danh thắng Tràng An nơi núi non, sông nước hòa quyện tạo nên bức tranh thiên nhiên thơ mộng. Điểm nhấn cuối cùng của hành trình là Vịnh Hạ Long - di sản thiên nhiên thế giới được UNESCO công nhận, với hàng nghìn đảo đá vôi kỳ vĩ, hang động huyền bí và làn nước xanh biếc mang đến những trải nghiệm khó quên.",

  highlights: [
    "Thưởng thức ẩm thực đặc sắc: Cơm cháy - Dê núi Ninh Bình, cơm lam, gà nướng, thắng cố,...",
    "Khám phá nét đẹp văn hóa tại Bản Cát Cát - Sín Chải của người H’mông",
    "Chinh phục đỉnh Fansipan - Nóc nhà của Đông Dương",
    "Khám phá thủ đô Hà Nội: Chùa Trấn Quốc, cụm di tích lịch sử Phủ Chủ Tịch, hồ Hoàn Kiếm...",
    "Tham quan Quần thể Danh thắng Tràng An",
    "Thưởng ngoạn khung cảnh thiên nhiên ngoạn mục tại Hạ Long",
  ],

  tripInfo: [
    {
      id: 1,
      icon: "location",
      title: "Điểm tham quan",
      content: "Hà Nội - Sapa - Lào Cai - Ninh Bình - Hạ Long",
    },
    {
      id: 2,
      icon: "plane",
      title: "Phương tiện",
      content: "VIETJET AIR",
    },
  ],

  itinerary: [
    {
      day: 1,
      title: "HỒ CHÍ MINH - HÀ NỘI - SAPA",
      meals: ["Ăn trưa", "Ăn tối"],
      isDefaultOpen: false,
      content: [
        {
          time: "Sáng",
          details: [
            "Nhân viên công ty đón đoàn tại sân bay Tân Sơn Nhất làm thủ tục bay đi Hà Nội trên chuyến bay dự kiến lúc 06h00.",
            "08h00: Đến sân bay Nội Bài, xe di chuyển khởi hành đưa đoàn đi Sapa.",
            "12h00: Đoàn dùng cơm trưa tại Phú Thọ.",
          ],
        },
        {
          time: "Chiều",
          details: [
            "Quý khách tự do tham quan và chụp hình tại Cột mốc Hữu Nghị Việt Nam - Trung Quốc. Đây là một cột mốc mang ý nghĩa vô cùng đặc biệt về mặt lịch sử, được khởi công năm 2001 và khánh thành năm 2002.",
            "17h00: Đoàn khởi hành đi Sapa, nhận phòng nghỉ ngơi.",
          ],
        },
        {
          time: "Tối",
          details: [
            "Quý khách dùng bữa tối tại nhà hàng. Sau bữa tối, du khách có thể dạo bước chân dọc các con phố nhỏ, với hàng thông cổ thụ, những nếp nhà lợp gỗ Pơ mu.",
            "Đoàn nghỉ đêm tại Sapa.",
          ],
        },
      ],
    },

    {
      day: 2,
      title: "SAPA - FANSIPAN - BẢN CÁT CÁT",
      meals: ["Ăn sáng", "Ăn trưa"],
      isDefaultOpen: false,
      content: [
        {
          time: "Sáng",
          details: [
            "Đoàn dùng điểm tâm sáng tại khách sạn. Sau đó khởi hành chinh phục đỉnh Fansipan - Nóc nhà của Đông Dương ở độ cao 3.143m so với mực nước biển.",
            "Quý khách đi cáp treo lên đỉnh Fansipan và chiêm ngưỡng khung cảnh núi rừng Tây Bắc hùng vĩ. Cáp treo Fansipan là một trong những tuyến cáp treo nổi bật với độ chênh lệch lớn giữa ga đến và ga đi.",
            "Đoàn bách bộ lên Thanh Vân Đắc Lộ và Bích Vân Thiền Tự làm lễ dâng hương ở độ cao hơn 3000m.",
          ],
        },
        {
          time: "Trưa",
          details: [
            "Đoàn di chuyển xuống ga cáp treo, xe và hướng dẫn viên đưa đoàn đến nhà hàng dùng cơm trưa.",
          ],
        },
        {
          time: "Chiều",
          details: [
            "Xe và hướng dẫn viên đưa Quý khách đến Bản Cát Cát, bắt đầu hành trình khám phá bản làng của người H’mông.",
            "Tham quan Bản Cát Cát - Sín Chải của người H’mông. Bản Cát Cát không chỉ hấp dẫn du khách bởi phong cảnh thiên nhiên hoang sơ, trữ tình mà còn bởi những nét văn hóa truyền thống đặc sắc.",
            "Tham quan Thác Cát Cát và Nhà Máy Thủy Điện, vui chơi và chụp hình lưu niệm.",
            "Tham quan Nhà Thờ Đá - dấu ấn kiến trúc của người Pháp còn lại vẹn toàn nhất tại Sapa.",
          ],
        },
        {
          time: "Tối",
          details: [
            "Đoàn tự do ăn tối, thưởng thức ẩm thực vùng cao như Cơm Lam, Gà nướng, Thắng Cố, Rượu Ngô,... tại chợ đêm Sapa.",
            "Đoàn nghỉ đêm tại Sapa.",
          ],
        },
      ],
    },

    {
      day: 3,
      title: "SAPA - HÀ NỘI - PHỦ CHỦ TỊCH",
      meals: ["Ăn sáng", "Ăn trưa", "Ăn tối"],
      isDefaultOpen: false,
      content: [
        {
          time: "Sáng",
          details: [
            "Quý khách dùng điểm tâm và trả phòng khách sạn, sau đó xe đưa đoàn khởi hành về Hà Nội.",
          ],
        },
        {
          time: "Trưa",
          details: ["Đoàn dùng cơm trưa tại Phú Thọ."],
        },
        {
          time: "Chiều",
          details: [
            "Xe đưa đoàn về đến Hà Nội, Quý khách tham quan Chùa Trấn Quốc - ngôi chùa cổ kính nhất Việt Nam với lịch sử hơn 1.500 năm.",
            "Tham quan Đền Ngọc Sơn, Cầu Thê Húc, Hồ Hoàn Kiếm.",
            "Tiếp tục tham quan Cụm di tích lịch sử Phủ Chủ Tịch với các quần thể kiến trúc nổi bật.",
            "Tham quan Quảng Trường Ba Đình - nơi Chủ tịch Hồ Chí Minh đã đọc bản Tuyên ngôn độc lập khai sinh ra nước Việt Nam.",
            "Tham quan Bảo tàng Hồ Chí Minh, Nhà Sàn Bác Hồ và Chùa Một Cột.",
          ],
        },
        {
          time: "Tối",
          details: [
            "Quý khách dùng cơm tối, thưởng thức ẩm thực Hà Nội.",
            "Nghỉ đêm tại Hà Nội.",
          ],
        },
      ],
    },

    {
      day: 4,
      title: "HÀ NỘI - TRÀNG AN NINH BÌNH - HẠ LONG",
      meals: ["Ăn sáng", "Ăn trưa", "Ăn tối"],
      isDefaultOpen: false,
      content: [
        {
          time: "Sáng",
          details: [
            "Quý khách dùng điểm tâm sáng và trả phòng khách sạn. Xe và hướng dẫn viên đưa đoàn viếng Lăng Chủ Tịch.",
            "Tiếp tục hành trình, đoàn khởi hành đi Ninh Bình.",
            "Đến Ninh Bình, Quý khách cầu lễ phật tại Chùa Bái Đính, ngôi chùa lớn nhất Việt Nam với nhiều pho tượng La Hán và tượng Phật lớn.",
          ],
        },
        {
          time: "Trưa",
          details: ["Dùng cơm trưa với đặc sản Cơm Cháy - Dê núi Ninh Bình."],
        },
        {
          time: "Chiều",
          details: [
            "Quý khách tham quan Quần thể Danh thắng Tràng An - di sản văn hóa và thiên nhiên thế giới được UNESCO công nhận.",
            "Lên thuyền xuôi dòng Sào Khê uốn lượn giữa cánh đồng lúa, tham quan các hang động như Hang Sáng, Hang Tối, Hang Nấu Rượu.",
            "16h00: Quý khách rời Ninh Bình, theo Quốc lộ 10 đi Hạ Long. Trên đường đi, Quý khách có thể cảm nhận khung cảnh đồng bằng Bắc Bộ qua các tỉnh Nam Định, Thái Bình, Hải Phòng.",
          ],
        },
        {
          time: "Tối",
          details: [
            "Quý khách tự do dạo chơi Công viên Hoàng Gia dọc biển Bãi Cháy, đi mua sắm hàng hóa tại khu Chợ Đêm Hạ Long lên cầu Bãi Cháy.",
            "Nghỉ đêm tại Hạ Long.",
          ],
        },
      ],
    },

    {
      day: 5,
      title: "HẠ LONG - SÂN BAY NỘI BÀI - HỒ CHÍ MINH",
      meals: ["Ăn sáng", "Ăn trưa"],
      isDefaultOpen: false,
      content: [
        {
          time: "Sáng",
          details: [
            "Quý khách ăn sáng và trả phòng khách sạn.",
            "Đoàn đến bến thuyền Tuần Châu bắt đầu hành trình tham quan Di sản thiên nhiên thế giới tại Việt Nam.",
            "Tham quan Động Thiên Cung nằm trên đảo Đầu Gỗ, chiêm ngưỡng vẻ đẹp kỳ ảo của hệ thống nhũ đá và cảnh quan trong hang.",
            "Ngắm cảnh Làng Chài với những ghe thuyền, mủng tre và những ngôi nhà nổi trên vịnh.",
          ],
        },
        {
          time: "Trưa",
          details: [
            "Đoàn ăn trưa trên du thuyền, sau đó tiếp tục tham quan Hòn Đỉnh Hương, Hòn Rùa, Hòn Chó Đá, Hòn Gà Chọi.",
          ],
        },
        {
          time: "Chiều",
          details: [
            "Tàu về cập bến, xe đưa đoàn khởi hành về lại Hà Nội.",
            "Về tới Nội Bài, hướng dẫn viên làm thủ tục cho đoàn về lại TP. HCM trên chuyến bay dự kiến lúc 20h.",
            "Chia tay đoàn và kết thúc chương trình tham quan miền Bắc.",
          ],
        },
      ],
      note: "Thứ tự tham quan có thể thay đổi nhưng vẫn bảo đảm đầy đủ điểm tham quan có trong chương trình.",
    },
  ],

  departureSchedule: [
    {
      month: "06/2026",
      departures: [
        { id: 601, start: "5-6-2026", end: "9-6-2026" },
        { id: 602, start: "10-6-2026", end: "14-6-2026" },
        { id: 603, start: "17-6-2026", end: "21-6-2026" },
      ],
    },
    {
      month: "07/2026",
      departures: [
        { id: 701, start: "3-7-2026", end: "7-7-2026" },
        { id: 702, start: "9-7-2026", end: "13-7-2026" },
        { id: 703, start: "15-7-2026", end: "19-7-2026" },
        { id: 704, start: "22-7-2026", end: "26-7-2026" },
        { id: 705, start: "28-7-2026", end: "1-8-2026" },
      ],
    },
    {
      month: "08/2026",
      departures: [
        { id: 801, start: "4-8-2026", end: "8-8-2026" },
        { id: 802, start: "11-8-2026", end: "15-8-2026" },
        { id: 803, start: "18-8-2026", end: "22-8-2026" },
        { id: 804, start: "25-8-2026", end: "29-8-2026" },
      ],
    },
    {
      month: "09/2026",
      departures: [
        { id: 901, start: "2-9-2026", end: "6-9-2026" },
        { id: 902, start: "8-9-2026", end: "12-9-2026" },
        { id: 903, start: "15-9-2026", end: "19-9-2026" },
        { id: 904, start: "22-9-2026", end: "26-9-2026" },
      ],
    },
  ],

  actions: {
    chooseDateLabel: "CHỌN NGÀY KHỞI HÀNH",
    shareLabel: "Share",
    downloadLabel: "Download lịch trình",
  },
};

export default tourDetailData;
