const questions = [
  {
    id: 1,
    question: "AI là viết tắt của từ gì?",
    answers: [
      "Artificial Intelligence",
      "Auto Input",
      "Advanced Internet",
      "None"
    ],
    correct: 0
  },
  {
    id: 2,
    question: "AI trong tiếng Việt có nghĩa là gì?",
    answers: [
      "Trí tuệ nhân tạo",
      "Hệ điều hành",
      "Mạng máy tính",
      "Phần mềm tự động"
    ],
    correct: 0
  },
  {
    id: 3,
    question: "Machine Learning thuộc lĩnh vực nào?",
    answers: [
      "Trí tuệ nhân tạo",
      "Thiết kế đồ họa",
      "Marketing",
      "Kế toán"
    ],
    correct: 0
  },
  {
    id: 4,
    question: "AI thường được ứng dụng trong việc nào?",
    answers: [
      "Phân tích dữ liệu",
      "Trồng lúa thủ công",
      "Sơn tường",
      "Đóng gạch"
    ],
    correct: 0
  },
  {
    id: 5,
    question: "Chatbot là ứng dụng của AI dùng để làm gì?",
    answers: [
      "Trò chuyện tự động với người dùng",
      "Chơi game offline",
      "Lưu trữ file",
      "Cài đặt hệ điều hành"
    ],
    correct: 0
  },
  {
    id: 6,
    question: "Tết Nguyên Đán còn gọi là gì?",
    answers: [
      "Tết Âm lịch",
      "Tết Trung Thu",
      "Tết Dương lịch",
      "Lễ Giáng Sinh"
    ],
    correct: 0
  },
  {
    id: 7,
    question: "Món bánh truyền thống miền Bắc vào dịp Tết là gì?",
    answers: [
      "Bánh chưng",
      "Bánh tét",
      "Bánh mì",
      "Bánh bông lan"
    ],
    correct: 0
  },
  {
    id: 8,
    question: "Hoa nào thường được chưng vào dịp Tết ở miền Nam?",
    answers: [
      "Hoa mai",
      "Hoa đào",
      "Hoa hồng",
      "Hoa cúc"
    ],
    correct: 0
  },
  {
    id: 9,
    question: "Phong tục lì xì mang ý nghĩa gì?",
    answers: [
      "Chúc may mắn và tài lộc",
      "Trả nợ đầu năm",
      "Thanh toán học phí",
      "Mua quà sinh nhật"
    ],
    correct: 0
  },
  {
    id: 10,
    question: "Đêm giao thừa là thời điểm nào?",
    answers: [
      "Chuyển giao giữa năm cũ và năm mới",
      "Giữa buổi sáng mùng 1",
      "Chiều 30 Tết",
      "Mùng 3 Tết"
    ],
    correct: 0
  },
  {
    id: 11,
    question: "Cao đẳng Viễn Đông là cơ sở giáo dục thuộc bậc nào?",
    answers: [
      "Cao đẳng",
      "Tiểu học",
      "THCS",
      "THPT"
    ],
    correct: 0
  },
  {
    id: 12,
    question: "Sinh viên Cao đẳng Viễn Đông thường học theo hệ nào?",
    answers: [
      "Chính quy",
      "Mẫu giáo",
      "Tiểu học nâng cao",
      "Trung cấp nghề ngắn hạn"
    ],
    correct: 0
  },
  {
    id: 13,
    question: "Ngành Công nghệ thông tin thuộc nhóm ngành nào?",
    answers: [
      "Công nghệ",
      "Y tế",
      "Du lịch",
      "Nông nghiệp"
    ],
    correct: 0
  },
  {
    id: 14,
    question: "AI có thể nhận diện hình ảnh nhờ công nghệ nào?",
    answers: [
      "Deep Learning",
      "In ấn 3D",
      "Cơ khí chế tạo",
      "Thủ công mỹ nghệ"
    ],
    correct: 0
  },
  {
    id: 15,
    question: "Dữ liệu là yếu tố gì trong AI?",
    answers: [
      "Rất quan trọng",
      "Không cần thiết",
      "Chỉ để trang trí",
      "Không liên quan"
    ],
    correct: 0
  },
  {
    id: 16,
    question: "Mùng 1 Tết thường làm gì?",
    answers: [
      "Chúc Tết người thân",
      "Thi học kỳ",
      "Đi làm bình thường",
      "Họp lớp bắt buộc"
    ],
    correct: 0
  },
  {
    id: 17,
    question: "Sinh viên cần làm gì để đạt kết quả tốt?",
    answers: [
      "Chăm chỉ học tập",
      "Nghỉ học thường xuyên",
      "Không làm bài tập",
      "Bỏ tiết"
    ],
    correct: 0
  },
  {
    id: 18,
    question: "AI có thể hỗ trợ trong lĩnh vực nào sau đây?",
    answers: [
      "Y tế",
      "Giáo dục",
      "Tài chính",
      "Tất cả các đáp án trên"
    ],
    correct: 3
  },
  {
    id: 19,
    question: "Ngày Tết thường kéo dài bao nhiêu ngày chính?",
    answers: [
      "3 ngày",
      "1 ngày",
      "7 ngày",
      "10 ngày"
    ],
    correct: 0
  },
  {
    id: 20,
    question: "Sinh viên Cao đẳng cần rèn luyện kỹ năng gì?",
    answers: [
      "Kỹ năng mềm",
      "Chơi game",
      "Ngủ nhiều",
      "Lướt mạng cả ngày"
    ],
    correct: 0
  },
  {
    id: 21,
    question: "AI hoạt động dựa trên điều gì?",
    answers: [
      "Thuật toán và dữ liệu",
      "Phép thuật",
      "Cảm xúc",
      "May mắn"
    ],
    correct: 0
  },
  {
    id: 22,
    question: "Bánh tét phổ biến ở vùng nào?",
    answers: [
      "Miền Nam",
      "Miền Bắc",
      "Miền Trung",
      "Miền núi phía Bắc"
    ],
    correct: 0
  },
  {
    id: 23,
    question: "Ngành quản trị kinh doanh thuộc lĩnh vực nào?",
    answers: [
      "Kinh tế",
      "Y khoa",
      "Công nghệ sinh học",
      "Thiết kế nội thất"
    ],
    correct: 0
  },
  {
    id: 24,
    question: "AI có thể giúp dự đoán điều gì?",
    answers: [
      "Xu hướng thị trường",
      "Số đề trúng chắc chắn",
      "Kết quả tương lai chính xác tuyệt đối",
      "Thay đổi lịch sử"
    ],
    correct: 0
  },
  {
    id: 25,
    question: "Tục xông đất đầu năm mang ý nghĩa gì?",
    answers: [
      "Mang lại may mắn",
      "Trả nợ",
      "Kiểm tra nhà cửa",
      "Sửa điện"
    ],
    correct: 0
  },
  {
    id: 26,
    question: "Sinh viên nên tham gia hoạt động gì để phát triển bản thân?",
    answers: [
      "Câu lạc bộ",
      "Nghỉ học dài hạn",
      "Bỏ bài tập",
      "Trốn học"
    ],
    correct: 0
  },
  {
    id: 27,
    question: "AI có thể thay thế hoàn toàn con người không?",
    answers: [
      "Không hoàn toàn",
      "Có 100%",
      "Chắc chắn rồi",
      "Luôn luôn"
    ],
    correct: 0
  },
  {
    id: 28,
    question: "Tết là dịp để làm gì?",
    answers: [
      "Đoàn tụ gia đình",
      "Thi giữa kỳ",
      "Họp công ty bắt buộc",
      "Nộp bài tập lớn"
    ],
    correct: 0
  },
  {
    id: 29,
    question: "Ngành công nghệ thông tin học về gì?",
    answers: [
      "Lập trình và hệ thống máy tính",
      "Nấu ăn",
      "Trồng cây",
      "Chăn nuôi"
    ],
    correct: 0
  },
  {
    id: 30,
    question: "AI ngày càng phát triển nhờ điều gì?",
    answers: [
      "Dữ liệu lớn và công nghệ mạnh hơn",
      "May mắn",
      "Truyền miệng",
      "Thử vận may"
    ],
    correct: 0
  },
  {
    id: 31,
    question: "AI có thể dùng trong nhận diện giọng nói không?",
    answers: ["Có", "Không", "Chỉ dùng cho hình ảnh", "Chỉ dùng cho game"],
    correct: 0
  },
  {
    id: 32,
    question: "Big Data nghĩa là gì?",
    answers: ["Dữ liệu lớn", "Máy tính lớn", "Màn hình lớn", "Tòa nhà lớn"],
    correct: 0
  },
  {
    id: 33,
    question: "Robot thông minh hoạt động nhờ gì?",
    answers: ["Cảm biến và thuật toán", "Pin mặt trời", "Nước", "Gió"],
    correct: 0
  },
  {
    id: 34,
    question: "Deep Learning là một phần của?",
    answers: ["Machine Learning", "Thiết kế web", "Marketing", "Kế toán"],
    correct: 0
  },
  {
    id: 35,
    question: "Ngôn ngữ phổ biến trong AI là?",
    answers: ["Python", "HTML", "CSS", "Photoshop"],
    correct: 0
  },
  {
    id: 36,
    question: "Tết thường bắt đầu vào tháng mấy âm lịch?",
    answers: ["Tháng 1", "Tháng 5", "Tháng 7", "Tháng 12"],
    correct: 0
  },
  {
    id: 37,
    question: "Hoa đào phổ biến ở miền nào?",
    answers: ["Miền Bắc", "Miền Nam", "Miền Tây", "Miền Trung"],
    correct: 0
  },
  {
    id: 38,
    question: "Phong tục chúc Tết thể hiện điều gì?",
    answers: ["Lời chúc tốt đẹp", "Tranh luận", "Phê bình", "Thi cử"],
    correct: 0
  },
  {
    id: 39,
    question: "AI có thể giúp tự động hóa điều gì?",
    answers: ["Quy trình làm việc", "Ăn uống", "Ngủ nghỉ", "Du lịch"],
    correct: 0
  },
  {
    id: 40,
    question: "Sinh viên cần kỹ năng nào để làm việc nhóm?",
    answers: ["Giao tiếp", "Im lặng", "Tránh mặt", "Ngủ gật"],
    correct: 0
  },
  {
    id: 41,
    question: "AI trong y tế giúp gì?",
    answers: ["Hỗ trợ chẩn đoán", "Thay bác sĩ hoàn toàn", "Bán thuốc", "Trang trí bệnh viện"],
    correct: 0
  },
  {
    id: 42,
    question: "Công nghệ 4.0 liên quan đến?",
    answers: ["Chuyển đổi số", "Trồng trọt thủ công", "Đánh bắt cá", "Nghề mộc"],
    correct: 0
  },
  {
    id: 43,
    question: "Tết có ý nghĩa gì với người Việt?",
    answers: ["Khởi đầu mới", "Kết thúc học kỳ", "Thi tuyển", "Nộp thuế"],
    correct: 0
  },
  {
    id: 44,
    question: "AI học từ đâu?",
    answers: ["Dữ liệu", "Giấc mơ", "Sách giấy", "Cảm xúc"],
    correct: 0
  },
  {
    id: 45,
    question: "Sinh viên nên thực tập để làm gì?",
    answers: ["Tích lũy kinh nghiệm", "Trốn học", "Nghỉ ngơi", "Đi du lịch"],
    correct: 0
  },
  {
    id: 46,
    question: "AI có thể phân tích hình ảnh không?",
    answers: ["Có", "Không", "Chỉ âm thanh", "Chỉ văn bản"],
    correct: 0
  },
  {
    id: 47,
    question: "Chuyển đổi số giúp gì cho doanh nghiệp?",
    answers: ["Tăng hiệu quả", "Giảm uy tín", "Mất dữ liệu", "Ngừng hoạt động"],
    correct: 0
  },
  {
    id: 48,
    question: "Bánh chưng có hình gì?",
    answers: ["Vuông", "Tròn", "Tam giác", "Ngôi sao"],
    correct: 0
  },
  {
    id: 49,
    question: "AI có thể dịch ngôn ngữ không?",
    answers: ["Có", "Không", "Chỉ tiếng Anh", "Chỉ tiếng Việt"],
    correct: 0
  },
  {
    id: 50,
    question: "Dữ liệu sai sẽ làm gì?",
    answers: ["Kết quả sai lệch", "Đẹp hơn", "Nhanh hơn", "Chính xác hơn"],
    correct: 0
  },
  {
    id: 51,
    question: "AI có thể giúp tối ưu hóa điều gì trong doanh nghiệp?",
    answers: [
      "Quy trình làm việc",
      "Giảm năng suất",
      "Ngừng hoạt động",
      "Xóa dữ liệu"
    ],
    correct: 0
  },
  {
    id: 52,
    question: "Machine Learning hoạt động dựa trên gì?",
    answers: [
      "Dữ liệu và mô hình học",
      "Cảm xúc con người",
      "May mắn",
      "Phép thuật"
    ],
    correct: 0
  },
  {
    id: 53,
    question: "AI có thể nhận diện khuôn mặt nhờ công nghệ nào?",
    answers: [
      "Computer Vision",
      "In ấn 3D",
      "Gia công cơ khí",
      "Sơn phủ"
    ],
    correct: 0
  },
  {
    id: 54,
    question: "Sinh viên nên làm gì để cải thiện kỹ năng mềm?",
    answers: [
      "Tham gia hoạt động ngoại khóa",
      "Chỉ học lý thuyết",
      "Ở nhà suốt",
      "Không giao tiếp"
    ],
    correct: 0
  },
  {
    id: 55,
    question: "AI có thể được sử dụng trong lĩnh vực nào?",
    answers: [
      "Giao thông",
      "Y tế",
      "Giáo dục",
      "Tất cả các đáp án trên"
    ],
    correct: 3
  },
  {
    id: 56,
    question: "Tết Nguyên Đán thường rơi vào tháng nào dương lịch?",
    answers: [
      "Tháng 1 hoặc 2",
      "Tháng 4",
      "Tháng 7",
      "Tháng 10"
    ],
    correct: 0
  },
  {
    id: 57,
    question: "AI có thể giúp phân tích hành vi khách hàng để làm gì?",
    answers: [
      "Cá nhân hóa dịch vụ",
      "Ngừng bán hàng",
      "Đóng cửa hàng",
      "Xóa sản phẩm"
    ],
    correct: 0
  },
  {
    id: 58,
    question: "Sinh viên ngành CNTT thường học về gì?",
    answers: [
      "Lập trình",
      "Chăn nuôi",
      "Nấu ăn",
      "May mặc"
    ],
    correct: 0
  },
  {
    id: 59,
    question: "AI có thể hỗ trợ dự đoán tài chính bằng cách nào?",
    answers: [
      "Phân tích dữ liệu lịch sử",
      "Đoán ngẫu nhiên",
      "Xem bói",
      "May rủi"
    ],
    correct: 0
  },
  {
    id: 60,
    question: "Phong tục nào thể hiện sự hiếu kính trong dịp Tết?",
    answers: [
      "Thăm mộ tổ tiên",
      "Thi đấu thể thao",
      "Mua sắm online",
      "Đi du lịch nước ngoài"
    ],
    correct: 0
  },
  {
    id: 61,
    question: "AI có thể hỗ trợ chăm sóc khách hàng bằng gì?",
    answers: [
      "Chatbot tự động",
      "Ngừng phản hồi",
      "Đóng tổng đài",
      "Xóa tài khoản"
    ],
    correct: 0
  },
  {
    id: 62,
    question: "Sinh viên cần chuẩn bị gì trước khi thuyết trình?",
    answers: [
      "Nội dung kỹ lưỡng",
      "Không chuẩn bị",
      "Bỏ buổi",
      "Đọc qua loa"
    ],
    correct: 0
  },
  {
    id: 63,
    question: "AI trong game thường dùng để làm gì?",
    answers: [
      "Điều khiển nhân vật máy",
      "Trang trí màn hình",
      "Giảm đồ họa",
      "Xóa nhân vật"
    ],
    correct: 0
  },
  {
    id: 64,
    question: "Tết là dịp để làm gì?",
    answers: [
      "Sum họp gia đình",
      "Thi giữa kỳ",
      "Nộp bài tập lớn",
      "Họp kiểm tra"
    ],
    correct: 0
  },
  {
    id: 65,
    question: "AI có thể phân loại email rác bằng cách nào?",
    answers: [
      "Học từ dữ liệu email trước đó",
      "Đoán ngẫu nhiên",
      "Xóa tất cả email",
      "Ngừng nhận thư"
    ],
    correct: 0
  },
  {
    id: 66,
    question: "Sinh viên nên rèn luyện kỹ năng gì để xin việc tốt?",
    answers: [
      "Kỹ năng giao tiếp",
      "Lười biếng",
      "Trốn học",
      "Không hợp tác"
    ],
    correct: 0
  },
  {
    id: 67,
    question: "AI có thể hỗ trợ sản xuất bằng cách nào?",
    answers: [
      "Tự động hóa quy trình",
      "Ngừng sản xuất",
      "Phá máy móc",
      "Đóng nhà máy"
    ],
    correct: 0
  },
  {
    id: 68,
    question: "Hoa mai tượng trưng cho điều gì dịp Tết?",
    answers: [
      "May mắn và tài lộc",
      "Thất bại",
      "Buồn bã",
      "Chia ly"
    ],
    correct: 0
  },
  {
    id: 69,
    question: "AI có thể hỗ trợ tìm kiếm thông tin bằng cách nào?",
    answers: [
      "Phân tích và xếp hạng dữ liệu",
      "Ngừng hiển thị kết quả",
      "Xóa thông tin",
      "Đóng internet"
    ],
    correct: 0
  },
  {
    id: 70,
    question: "Sinh viên cần thái độ như thế nào khi học tập?",
    answers: [
      "Chủ động và tích cực",
      "Thụ động",
      "Lười học",
      "Bỏ bê"
    ],
    correct: 0
  },
  {
    id: 71,
    question: "AI có thể được dùng trong xe tự lái để làm gì?",
    answers: [
      "Nhận diện vật cản và điều hướng",
      "Trang trí nội thất",
      "Phát nhạc",
      "Rửa xe tự động"
    ],
    correct: 0
  },
  {
    id: 72,
    question: "Thuật toán là gì?",
    answers: [
      "Tập hợp các bước giải quyết vấn đề",
      "Một loại phần cứng",
      "Tên của robot",
      "Ứng dụng chat"
    ],
    correct: 0
  },
  {
    id: 73,
    question: "AI có thể hỗ trợ dịch ngôn ngữ nhờ công nghệ nào?",
    answers: [
      "Xử lý ngôn ngữ tự nhiên",
      "Cơ khí chính xác",
      "In 3D",
      "Cắt laser"
    ],
    correct: 0
  },
  {
    id: 74,
    question: "Sinh viên nên làm gì khi gặp bài khó?",
    answers: [
      "Hỏi giảng viên hoặc bạn bè",
      "Bỏ qua",
      "Chép bài",
      "Nghỉ học"
    ],
    correct: 0
  },
  {
    id: 75,
    question: "AI có thể phân tích dữ liệu nhanh hơn con người nhờ đâu?",
    answers: [
      "Khả năng xử lý tính toán cao",
      "Cảm xúc mạnh",
      "Trực giác",
      "May mắn"
    ],
    correct: 0
  },
  {
    id: 76,
    question: "Ngày mùng 2 Tết thường làm gì?",
    answers: [
      "Chúc Tết họ hàng",
      "Thi cuối kỳ",
      "Đi học chính thức",
      "Họp kiểm tra"
    ],
    correct: 0
  },
  {
    id: 77,
    question: "Dữ liệu lớn còn gọi là gì?",
    answers: [
      "Big Data",
      "Mega File",
      "Ultra Net",
      "Data Mini"
    ],
    correct: 0
  },
  {
    id: 78,
    question: "AI có thể hỗ trợ bác sĩ trong việc gì?",
    answers: [
      "Chẩn đoán bệnh",
      "Sơn tường",
      "Đóng bàn ghế",
      "Làm vườn"
    ],
    correct: 0
  },
  {
    id: 79,
    question: "Sinh viên cần rèn luyện kỹ năng nào để làm việc nhóm tốt?",
    answers: [
      "Giao tiếp",
      "Im lặng hoàn toàn",
      "Làm việc một mình",
      "Tranh cãi"
    ],
    correct: 0
  },
  {
    id: 80,
    question: "AI có thể nhận diện giọng nói nhờ công nghệ nào?",
    answers: [
      "Speech Recognition",
      "Cơ khí tự động",
      "Sơn phủ nano",
      "In màu"
    ],
    correct: 0
  },
  {
    id: 81,
    question: "Machine Learning cần yếu tố nào để học tốt?",
    answers: [
      "Dữ liệu chất lượng",
      "May mắn",
      "Truyền miệng",
      "Ngẫu nhiên"
    ],
    correct: 0
  },
  {
    id: 82,
    question: "Hoa đào thường xuất hiện ở miền nào dịp Tết?",
    answers: [
      "Miền Bắc",
      "Miền Nam",
      "Miền Tây",
      "Miền núi"
    ],
    correct: 0
  },
  {
    id: 83,
    question: "AI có thể hỗ trợ trong thương mại điện tử bằng cách nào?",
    answers: [
      "Gợi ý sản phẩm",
      "Đóng cửa hàng",
      "Ngừng bán hàng",
      "Xóa tài khoản"
    ],
    correct: 0
  },
  {
    id: 84,
    question: "Sinh viên nên quản lý thời gian bằng cách nào?",
    answers: [
      "Lập kế hoạch học tập",
      "Thức khuya chơi game",
      "Nghỉ học dài ngày",
      "Không làm gì"
    ],
    correct: 0
  },
  {
    id: 85,
    question: "AI có thể giúp doanh nghiệp trong việc gì?",
    answers: [
      "Phân tích khách hàng",
      "Phá sản",
      "Ngừng hoạt động",
      "Đóng cửa"
    ],
    correct: 0
  },
  {
    id: 86,
    question: "Ngày Tết thường có hoạt động nào?",
    answers: [
      "Đi chùa cầu may",
      "Thi giữa kỳ",
      "Họp lớp bắt buộc",
      "Làm kiểm tra"
    ],
    correct: 0
  },
  {
    id: 87,
    question: "AI có thể được dùng trong ngân hàng để làm gì?",
    answers: [
      "Phát hiện gian lận",
      "Trang trí quầy",
      "Rửa sàn",
      "In tờ rơi"
    ],
    correct: 0
  },
  {
    id: 88,
    question: "Sinh viên nên tham gia thực tập để làm gì?",
    answers: [
      "Tích lũy kinh nghiệm",
      "Trốn học",
      "Nghỉ dài hạn",
      "Không làm gì"
    ],
    correct: 0
  },
  {
    id: 89,
    question: "AI có thể hỗ trợ trong giáo dục bằng cách nào?",
    answers: [
      "Cá nhân hóa việc học",
      "Xóa bài học",
      "Ngừng giảng dạy",
      "Đóng trường"
    ],
    correct: 0
  },
  {
    id: 90,
    question: "AI ngày càng phổ biến nhờ yếu tố nào?",
    answers: [
      "Công nghệ phát triển",
      "Tin đồn",
      "May mắn",
      "Truyền miệng"
    ],
    correct: 0
  },
  {
    id: 91,
    question: "Sinh viên nên làm gì trước kỳ thi?",
    answers: [
      "Ôn tập kỹ",
      "Ngủ cả ngày",
      "Không học",
      "Bỏ thi"
    ],
    correct: 0
  },
  {
    id: 92,
    question: "AI có thể được ứng dụng trong nông nghiệp để làm gì?",
    answers: [
      "Dự đoán mùa vụ",
      "Phá hoại cây trồng",
      "Ngừng canh tác",
      "Đóng ruộng"
    ],
    correct: 0
  },
  {
    id: 93,
    question: "Deep Learning là một nhánh của gì?",
    answers: [
      "Machine Learning",
      "Thiết kế thời trang",
      "Kế toán",
      "Marketing"
    ],
    correct: 0
  },
  {
    id: 94,
    question: "AI có thể hỗ trợ phân tích hình ảnh y tế như thế nào?",
    answers: [
      "Phát hiện bất thường",
      "Tô màu ảnh",
      "In ảnh",
      "Xóa ảnh"
    ],
    correct: 0
  },
  {
    id: 95,
    question: "Sinh viên nên đọc tài liệu trước buổi học để làm gì?",
    answers: [
      "Hiểu bài tốt hơn",
      "Ngủ gật",
      "Không chú ý",
      "Bỏ tiết"
    ],
    correct: 0
  },
  {
    id: 96,
    question: "AI có thể hỗ trợ dự báo thời tiết nhờ đâu?",
    answers: [
      "Phân tích dữ liệu khí tượng",
      "May mắn",
      "Đoán mò",
      "Cảm xúc"
    ],
    correct: 0
  },
  {
    id: 97,
    question: "Tết thường là dịp để làm gì?",
    answers: [
      "Thăm hỏi người thân",
      "Thi tốt nghiệp",
      "Họp kiểm tra",
      "Nộp bài tập"
    ],
    correct: 0
  },
  {
    id: 98,
    question: "AI có thể giúp cải thiện dịch vụ khách hàng bằng cách nào?",
    answers: [
      "Chatbot tự động",
      "Ngừng trả lời",
      "Đóng tổng đài",
      "Xóa dữ liệu"
    ],
    correct: 0
  },
  {
    id: 99,
    question: "Sinh viên cần thái độ như thế nào khi học tập?",
    answers: [
      "Tích cực và chủ động",
      "Thụ động",
      "Lười biếng",
      "Bỏ bê"
    ],
    correct: 0
  },
  {
    id: 100,
    question: "AI được xem là xu hướng của thời đại nào?",
    answers: [
      "Cách mạng công nghiệp 4.0",
      "Thời đồ đá",
      "Thời trung cổ",
      "Thế kỷ 18"
    ],
    correct: 0
  },
    {
    id: 101,
    question: "AI có thể hỗ trợ tuyển dụng bằng cách nào?",
    answers: [
      "Sàng lọc hồ sơ tự động",
      "Phỏng vấn thay người",
      "Xóa ứng viên",
      "Đóng công ty"
    ],
    correct: 0
  },
  {
    id: 102,
    question: "Sinh viên nên làm gì để cải thiện kỹ năng lập trình?",
    answers: [
      "Thực hành thường xuyên",
      "Không viết code",
      "Chỉ xem lý thuyết",
      "Bỏ môn"
    ],
    correct: 0
  },
  {
    id: 103,
    question: "AI có thể hỗ trợ phát hiện gian lận trong lĩnh vực nào?",
    answers: [
      "Ngân hàng",
      "Nấu ăn",
      "Trang trí",
      "May mặc"
    ],
    correct: 0
  },
  {
    id: 104,
    question: "Tết thường là dịp để làm gì?",
    answers: [
      "Gắn kết gia đình",
      "Thi học kỳ",
      "Họp kiểm tra",
      "Làm báo cáo"
    ],
    correct: 0
  },
  {
    id: 105,
    question: "AI trong thương mại điện tử thường dùng để?",
    answers: [
      "Gợi ý sản phẩm phù hợp",
      "Đóng website",
      "Xóa giỏ hàng",
      "Ngừng bán"
    ],
    correct: 0
  },
  {
    id: 106,
    question: "Deep Learning sử dụng mô hình nào?",
    answers: [
      "Mạng nơ-ron nhân tạo",
      "Máy cơ khí",
      "Bảng tính tay",
      "Sổ sách giấy"
    ],
    correct: 0
  },
  {
    id: 107,
    question: "Sinh viên nên tham gia CLB để?",
    answers: [
      "Phát triển kỹ năng",
      "Nghỉ học",
      "Trốn bài",
      "Bỏ tiết"
    ],
    correct: 0
  },
  {
    id: 108,
    question: "AI có thể hỗ trợ giao thông thông minh bằng cách?",
    answers: [
      "Phân tích lưu lượng xe",
      "Tắt đèn tín hiệu",
      "Ngừng điều khiển",
      "Đóng đường"
    ],
    correct: 0
  },
  {
    id: 109,
    question: "Ngày Tết thường có phong tục nào?",
    answers: [
      "Lì xì",
      "Thi giữa kỳ",
      "Nộp bài tập",
      "Họp lớp bắt buộc"
    ],
    correct: 0
  },
  {
    id: 110,
    question: "AI có thể dự đoán xu hướng nhờ?",
    answers: [
      "Phân tích dữ liệu lớn",
      "Đoán ngẫu nhiên",
      "May rủi",
      "Cảm xúc"
    ],
    correct: 0
  },
  {
    id: 111,
    question: "Machine Learning cần quá trình gì?",
    answers: [
      "Huấn luyện mô hình",
      "Sơn máy",
      "Đóng hộp",
      "In giấy"
    ],
    correct: 0
  },
  {
    id: 112,
    question: "Sinh viên nên làm gì khi làm việc nhóm?",
    answers: [
      "Hợp tác và chia sẻ",
      "Làm một mình",
      "Tranh cãi",
      "Bỏ nhóm"
    ],
    correct: 0
  },
  {
    id: 113,
    question: "AI có thể nhận diện chữ viết nhờ?",
    answers: [
      "OCR",
      "Sơn phủ",
      "In lụa",
      "Cơ khí"
    ],
    correct: 0
  },
  {
    id: 114,
    question: "Tết là dịp để?",
    answers: [
      "Thăm hỏi ông bà",
      "Thi tốt nghiệp",
      "Họp kiểm tra",
      "Nộp đồ án"
    ],
    correct: 0
  },
  {
    id: 115,
    question: "AI có thể hỗ trợ marketing bằng cách?",
    answers: [
      "Phân tích hành vi khách hàng",
      "Đóng quảng cáo",
      "Ngừng bán",
      "Xóa sản phẩm"
    ],
    correct: 0
  },
  {
    id: 116,
    question: "Sinh viên nên quản lý tài chính cá nhân bằng cách?",
    answers: [
      "Lập kế hoạch chi tiêu",
      "Tiêu xài không kiểm soát",
      "Vay nợ vô tội vạ",
      "Không quan tâm"
    ],
    correct: 0
  },
  {
    id: 117,
    question: "AI có thể hỗ trợ y tế trong việc?",
    answers: [
      "Phân tích hình ảnh X-quang",
      "Tắt thiết bị",
      "Đóng bệnh viện",
      "Xóa hồ sơ"
    ],
    correct: 0
  },
  {
    id: 118,
    question: "Sinh viên cần kỹ năng gì để thuyết trình tốt?",
    answers: [
      "Tự tin",
      "Sợ hãi",
      "Im lặng",
      "Không chuẩn bị"
    ],
    correct: 0
  },
  {
    id: 119,
    question: "AI có thể giúp tối ưu quảng cáo bằng cách?",
    answers: [
      "Nhắm mục tiêu chính xác",
      "Ngừng quảng cáo",
      "Xóa dữ liệu",
      "Đóng hệ thống"
    ],
    correct: 0
  },
  {
    id: 120,
    question: "Ngày đầu năm mới thường làm gì?",
    answers: [
      "Chúc Tết",
      "Thi giữa kỳ",
      "Nộp bài tập",
      "Họp lớp"
    ],
    correct: 0
  },
    {
    id: 121,
    question: "AI có thể hỗ trợ phân tích dữ liệu mạng xã hội để làm gì?",
    answers: [
      "Hiểu xu hướng người dùng",
      "Xóa tài khoản",
      "Ngừng kết nối",
      "Tắt internet"
    ],
    correct: 0
  },
  {
    id: 122,
    question: "Sinh viên nên làm gì để tăng cơ hội việc làm?",
    answers: [
      "Tham gia thực tập",
      "Không tích lũy kinh nghiệm",
      "Bỏ học giữa chừng",
      "Trốn học"
    ],
    correct: 0
  },
  {
    id: 123,
    question: "AI trong ngân hàng có thể dùng để?",
    answers: [
      "Phát hiện giao dịch bất thường",
      "Ngừng giao dịch",
      "Đóng tài khoản",
      "Xóa khách hàng"
    ],
    correct: 0
  },
  {
    id: 124,
    question: "Phong tục chúc Tết thể hiện điều gì?",
    answers: [
      "Lời chúc may mắn",
      "Sự cạnh tranh",
      "Tranh cãi",
      "So bì"
    ],
    correct: 0
  },
  {
    id: 125,
    question: "AI có thể giúp cải thiện trải nghiệm người dùng bằng cách?",
    answers: [
      "Cá nhân hóa nội dung",
      "Xóa thông tin",
      "Ngừng hiển thị",
      "Đóng ứng dụng"
    ],
    correct: 0
  },
  {
    id: 126,
    question: "Sinh viên ngành CNTT cần học thêm gì ngoài lập trình?",
    answers: [
      "Kỹ năng mềm",
      "Không cần gì",
      "Trốn học",
      "Chơi game"
    ],
    correct: 0
  },
  {
    id: 127,
    question: "AI có thể hỗ trợ sản xuất công nghiệp bằng cách?",
    answers: [
      "Giám sát tự động",
      "Tắt dây chuyền",
      "Phá máy móc",
      "Ngừng sản xuất"
    ],
    correct: 0
  },
  {
    id: 128,
    question: "Mùng 3 Tết thường làm gì?",
    answers: [
      "Du xuân",
      "Thi cuối kỳ",
      "Nộp bài tập",
      "Họp kiểm tra"
    ],
    correct: 0
  },
  {
    id: 129,
    question: "AI có thể hỗ trợ phân tích văn bản nhờ?",
    answers: [
      "Xử lý ngôn ngữ tự nhiên",
      "In lụa",
      "Cơ khí",
      "Sơn phủ"
    ],
    correct: 0
  },
  {
    id: 130,
    question: "Sinh viên cần rèn luyện thói quen nào?",
    answers: [
      "Tự học",
      "Lười biếng",
      "Trì hoãn",
      "Bỏ bài"
    ],
    correct: 0
  },
  {
    id: 131,
    question: "AI có thể giúp dự báo doanh thu bằng cách?",
    answers: [
      "Phân tích dữ liệu bán hàng",
      "Đoán ngẫu nhiên",
      "May rủi",
      "Cảm xúc"
    ],
    correct: 0
  },
  {
    id: 132,
    question: "Hoa mai thường có màu gì?",
    answers: [
      "Vàng",
      "Đỏ",
      "Xanh",
      "Tím"
    ],
    correct: 0
  },
  {
    id: 133,
    question: "AI có thể hỗ trợ chatbot bằng cách?",
    answers: [
      "Hiểu và phản hồi câu hỏi",
      "Ngừng trả lời",
      "Tắt máy",
      "Xóa dữ liệu"
    ],
    correct: 0
  },
  {
    id: 134,
    question: "Sinh viên nên làm gì khi gặp khó khăn trong học tập?",
    answers: [
      "Tìm sự hỗ trợ",
      "Bỏ học",
      "Trốn tiết",
      "Không quan tâm"
    ],
    correct: 0
  },
  {
    id: 135,
    question: "AI có thể hỗ trợ bảo mật bằng cách?",
    answers: [
      "Phát hiện xâm nhập",
      "Tắt hệ thống",
      "Xóa dữ liệu",
      "Ngừng bảo vệ"
    ],
    correct: 0
  },
  {
    id: 136,
    question: "Ngày Tết thường trang trí nhà bằng gì?",
    answers: [
      "Câu đối đỏ",
      "Giấy thi",
      "Sách giáo khoa",
      "Bài kiểm tra"
    ],
    correct: 0
  },
  {
    id: 137,
    question: "AI có thể hỗ trợ logistics bằng cách?",
    answers: [
      "Tối ưu tuyến đường",
      "Ngừng giao hàng",
      "Xóa đơn",
      "Đóng kho"
    ],
    correct: 0
  },
  {
    id: 138,
    question: "Sinh viên nên xây dựng điều gì sớm?",
    answers: [
      "Mục tiêu nghề nghiệp",
      "Thói quen lười",
      "Sự trì hoãn",
      "Bỏ cuộc"
    ],
    correct: 0
  },
  {
    id: 139,
    question: "AI có thể giúp phân tích dữ liệu khách hàng để?",
    answers: [
      "Cải thiện dịch vụ",
      "Ngừng phục vụ",
      "Xóa khách hàng",
      "Đóng hệ thống"
    ],
    correct: 0
  },
  {
    id: 140,
    question: "Tết là dịp để?",
    answers: [
      "Đoàn viên",
      "Thi học kỳ",
      "Họp kiểm tra",
      "Nộp bài"
    ],
    correct: 0
  },
  {
    id: 141,
    question: "AI có thể hỗ trợ trong giáo dục bằng cách?",
    answers: [
      "Tạo bài học cá nhân hóa",
      "Xóa chương trình",
      "Đóng trường",
      "Ngừng dạy"
    ],
    correct: 0
  },
  {
    id: 142,
    question: "Sinh viên nên cải thiện kỹ năng nào để làm việc hiệu quả?",
    answers: [
      "Quản lý thời gian",
      "Trì hoãn",
      "Lười biếng",
      "Không lập kế hoạch"
    ],
    correct: 0
  },
  {
    id: 143,
    question: "AI có thể hỗ trợ dự báo thời tiết bằng cách?",
    answers: [
      "Phân tích dữ liệu khí tượng",
      "Đoán ngẫu nhiên",
      "May rủi",
      "Cảm xúc"
    ],
    correct: 0
  },
  {
    id: 144,
    question: "Món ăn truyền thống dịp Tết miền Bắc là?",
    answers: [
      "Bánh chưng",
      "Bánh mì",
      "Pizza",
      "Hamburger"
    ],
    correct: 0
  },
  {
    id: 145,
    question: "AI có thể hỗ trợ thương mại điện tử bằng cách?",
    answers: [
      "Phân tích hành vi mua sắm",
      "Ngừng bán",
      "Đóng website",
      "Xóa sản phẩm"
    ],
    correct: 0
  },
  {
    id: 146,
    question: "Sinh viên nên xây dựng điều gì để thành công?",
    answers: [
      "Tinh thần kỷ luật",
      "Lười biếng",
      "Trì hoãn",
      "Bỏ cuộc"
    ],
    correct: 0
  },
  {
    id: 147,
    question: "AI có thể hỗ trợ y tế bằng cách?",
    answers: [
      "Phân tích hồ sơ bệnh án",
      "Xóa hồ sơ",
      "Đóng bệnh viện",
      "Ngừng khám"
    ],
    correct: 0
  },
  {
    id: 148,
    question: "Ngày đầu năm thường chúc nhau điều gì?",
    answers: [
      "An khang thịnh vượng",
      "Thất bại",
      "Buồn bã",
      "Chia ly"
    ],
    correct: 0
  },
  {
    id: 149,
    question: "AI có thể hỗ trợ sản xuất bằng cách?",
    answers: [
      "Dự đoán bảo trì máy móc",
      "Phá máy",
      "Tắt hệ thống",
      "Ngừng sản xuất"
    ],
    correct: 0
  },
  {
    id: 150,
    question: "Sinh viên nên duy trì điều gì?",
    answers: [
      "Tinh thần học hỏi",
      "Lười biếng",
      "Trốn học",
      "Bỏ bài"
    ],
    correct: 0
  },
  {
    id: 151,
    question: "AI có thể hỗ trợ phân tích dữ liệu tài chính để?",
    answers: [
      "Dự báo rủi ro",
      "Xóa tiền",
      "Ngừng giao dịch",
      "Đóng ngân hàng"
    ],
    correct: 0
  },
  {
    id: 152,
    question: "Hoa đào tượng trưng cho?",
    answers: [
      "Mùa xuân",
      "Mùa đông",
      "Mùa hè",
      "Mùa thu"
    ],
    correct: 0
  },
  {
    id: 153,
    question: "AI có thể hỗ trợ tìm kiếm bằng cách?",
    answers: [
      "Xếp hạng kết quả",
      "Xóa internet",
      "Ngừng hiển thị",
      "Đóng hệ thống"
    ],
    correct: 0
  },
  {
    id: 154,
    question: "Sinh viên nên chuẩn bị gì cho tương lai?",
    answers: [
      "Kiến thức và kỹ năng",
      "Sự trì hoãn",
      "Lười biếng",
      "Bỏ cuộc"
    ],
    correct: 0
  },
  {
    id: 155,
    question: "AI có thể hỗ trợ chăm sóc khách hàng bằng?",
    answers: [
      "Trợ lý ảo",
      "Ngừng phản hồi",
      "Đóng tổng đài",
      "Xóa dữ liệu"
    ],
    correct: 0
  },
  {
    id: 156,
    question: "Tết thường kéo dài bao lâu?",
    answers: [
      "Khoảng 3 ngày chính",
      "1 ngày",
      "10 ngày",
      "1 tháng"
    ],
    correct: 0
  },
  {
    id: 157,
    question: "AI có thể hỗ trợ phân tích hình ảnh nhờ?",
    answers: [
      "Computer Vision",
      "Cơ khí",
      "In lụa",
      "Sơn phủ"
    ],
    correct: 0
  },
  {
    id: 158,
    question: "Sinh viên cần duy trì điều gì trong học tập?",
    answers: [
      "Sự kiên trì",
      "Bỏ cuộc",
      "Lười biếng",
      "Trì hoãn"
    ],
    correct: 0
  },
  {
    id: 159,
    question: "AI có thể hỗ trợ quản lý kho bằng cách?",
    answers: [
      "Theo dõi tồn kho tự động",
      "Xóa hàng",
      "Đóng kho",
      "Ngừng nhập"
    ],
    correct: 0
  },
  {
    id: 160,
    question: "Ngày Tết mang ý nghĩa gì?",
    answers: [
      "Khởi đầu mới",
      "Kết thúc hoàn toàn",
      "Thất bại",
      "Chia ly"
    ],
    correct: 0
  },
    {
    id: 161,
    question: "AI có thể hỗ trợ phân tích dữ liệu bán hàng để?",
    answers: [
      "Tăng doanh thu",
      "Ngừng kinh doanh",
      "Đóng cửa hàng",
      "Xóa dữ liệu"
    ],
    correct: 0
  },
  {
    id: 162,
    question: "Sinh viên nên làm gì để nâng cao ngoại ngữ?",
    answers: [
      "Luyện tập thường xuyên",
      "Không học",
      "Trốn tiết",
      "Bỏ giữa chừng"
    ],
    correct: 0
  },
  {
    id: 163,
    question: "AI có thể hỗ trợ phát hiện thư rác bằng cách?",
    answers: [
      "Phân tích nội dung email",
      "Xóa tất cả email",
      "Ngừng gửi thư",
      "Tắt mạng"
    ],
    correct: 0
  },
  {
    id: 164,
    question: "Phong tục xông đất đầu năm mang ý nghĩa?",
    answers: [
      "Mang lại may mắn",
      "Trả nợ",
      "Kiểm tra nhà",
      "Sửa điện"
    ],
    correct: 0
  },
  {
    id: 165,
    question: "AI có thể hỗ trợ tối ưu chi phí bằng cách?",
    answers: [
      "Phân tích và đề xuất cải thiện",
      "Tăng chi phí",
      "Ngừng hoạt động",
      "Xóa dữ liệu"
    ],
    correct: 0
  },
  {
    id: 166,
    question: "Sinh viên nên xây dựng điều gì khi còn đi học?",
    answers: [
      "Mạng lưới quan hệ",
      "Thói quen lười",
      "Sự trì hoãn",
      "Bỏ cuộc"
    ],
    correct: 0
  },
  {
    id: 167,
    question: "AI có thể hỗ trợ quản lý nhân sự bằng cách?",
    answers: [
      "Phân tích hiệu suất làm việc",
      "Xóa nhân viên",
      "Đóng công ty",
      "Ngừng trả lương"
    ],
    correct: 0
  },
  {
    id: 168,
    question: "Ngày mùng 1 Tết thường kiêng điều gì?",
    answers: [
      "Cãi vã",
      "Chúc Tết",
      "Lì xì",
      "Du xuân"
    ],
    correct: 0
  },
  {
    id: 169,
    question: "AI có thể hỗ trợ dự đoán nhu cầu thị trường bằng?",
    answers: [
      "Phân tích dữ liệu tiêu dùng",
      "Đoán mò",
      "May rủi",
      "Cảm xúc"
    ],
    correct: 0
  },
  {
    id: 170,
    question: "Sinh viên nên rèn luyện kỹ năng nào để lãnh đạo tốt?",
    answers: [
      "Tư duy chiến lược",
      "Trì hoãn",
      "Lười biếng",
      "Thiếu trách nhiệm"
    ],
    correct: 0
  },
  {
    id: 171,
    question: "AI có thể hỗ trợ trong lĩnh vực bảo hiểm bằng cách?",
    answers: [
      "Đánh giá rủi ro tự động",
      "Xóa hợp đồng",
      "Ngừng chi trả",
      "Đóng công ty"
    ],
    correct: 0
  },
  {
    id: 172,
    question: "Hoa mai thường được chưng ở miền nào?",
    answers: [
      "Miền Nam",
      "Miền Bắc",
      "Miền núi",
      "Miền Trung"
    ],
    correct: 0
  },
  {
    id: 173,
    question: "AI có thể hỗ trợ xe tự lái bằng cách?",
    answers: [
      "Nhận diện làn đường",
      "Tắt động cơ",
      "Ngừng di chuyển",
      "Đóng cửa xe"
    ],
    correct: 0
  },
  {
    id: 174,
    question: "Sinh viên nên đặt mục tiêu học tập để?",
    answers: [
      "Có định hướng rõ ràng",
      "Bỏ cuộc",
      "Không học",
      "Trì hoãn"
    ],
    correct: 0
  },
  {
    id: 175,
    question: "AI có thể hỗ trợ phân tích video bằng?",
    answers: [
      "Computer Vision",
      "In lụa",
      "Sơn phủ",
      "Cơ khí"
    ],
    correct: 0
  },
  {
    id: 176,
    question: "Tết là dịp để thể hiện điều gì?",
    answers: [
      "Lòng biết ơn",
      "Tranh cãi",
      "Cạnh tranh",
      "So bì"
    ],
    correct: 0
  },
  {
    id: 177,
    question: "AI có thể hỗ trợ quản lý năng lượng bằng cách?",
    answers: [
      "Tối ưu tiêu thụ điện",
      "Tắt toàn bộ hệ thống",
      "Ngừng sản xuất",
      "Đóng nhà máy"
    ],
    correct: 0
  },
  {
    id: 178,
    question: "Sinh viên nên cải thiện kỹ năng gì để làm việc hiệu quả?",
    answers: [
      "Giải quyết vấn đề",
      "Trì hoãn",
      "Lười biếng",
      "Bỏ việc"
    ],
    correct: 0
  },
  {
    id: 179,
    question: "AI có thể hỗ trợ thương mại quốc tế bằng cách?",
    answers: [
      "Phân tích xu hướng xuất nhập khẩu",
      "Ngừng giao dịch",
      "Đóng cảng",
      "Xóa dữ liệu"
    ],
    correct: 0
  },
  {
    id: 180,
    question: "Phong tục lì xì mang ý nghĩa?",
    answers: [
      "Chúc may mắn đầu năm",
      "Thanh toán nợ",
      "Trả lương",
      "Nộp học phí"
    ],
    correct: 0
  },
  {
    id: 181,
    question: "AI có thể hỗ trợ phân tích dữ liệu học tập để?",
    answers: [
      "Cải thiện kết quả",
      "Xóa điểm",
      "Ngừng học",
      "Đóng trường"
    ],
    correct: 0
  },
  {
    id: 182,
    question: "Sinh viên nên duy trì điều gì khi làm việc nhóm?",
    answers: [
      "Tinh thần hợp tác",
      "Cãi vã",
      "Bỏ nhóm",
      "Lười biếng"
    ],
    correct: 0
  },
  {
    id: 183,
    question: "AI có thể hỗ trợ ngành du lịch bằng cách?",
    answers: [
      "Gợi ý điểm đến phù hợp",
      "Đóng khách sạn",
      "Ngừng phục vụ",
      "Xóa đặt phòng"
    ],
    correct: 0
  },
  {
    id: 184,
    question: "Ngày Tết thường sum họp ở đâu?",
    answers: [
      "Gia đình",
      "Phòng thi",
      "Công ty",
      "Lớp học"
    ],
    correct: 0
  },
  {
    id: 185,
    question: "AI có thể hỗ trợ ngành vận tải bằng cách?",
    answers: [
      "Tối ưu tuyến đường",
      "Ngừng giao hàng",
      "Đóng kho",
      "Xóa đơn"
    ],
    correct: 0
  },
  {
    id: 186,
    question: "Sinh viên cần thái độ nào khi đối mặt thử thách?",
    answers: [
      "Kiên trì",
      "Bỏ cuộc",
      "Lười biếng",
      "Trốn tránh"
    ],
    correct: 0
  },
  {
    id: 187,
    question: "AI có thể hỗ trợ phân tích hình ảnh vệ tinh để?",
    answers: [
      "Dự báo thời tiết",
      "Xóa ảnh",
      "Ngừng quan sát",
      "Đóng hệ thống"
    ],
    correct: 0
  },
  {
    id: 188,
    question: "Hoa đào thường được chưng ở miền nào?",
    answers: [
      "Miền Bắc",
      "Miền Nam",
      "Miền Tây",
      "Miền núi"
    ],
    correct: 0
  },
  {
    id: 189,
    question: "AI có thể hỗ trợ phát triển ứng dụng bằng cách?",
    answers: [
      "Tự động gợi ý code",
      "Xóa chương trình",
      "Ngừng phát triển",
      "Đóng hệ thống"
    ],
    correct: 0
  },
  {
    id: 190,
    question: "Sinh viên nên học hỏi điều gì từ thất bại?",
    answers: [
      "Kinh nghiệm",
      "Bỏ cuộc",
      "Trốn tránh",
      "Đổ lỗi"
    ],
    correct: 0
  },
  {
    id: 191,
    question: "AI có thể hỗ trợ chăm sóc sức khỏe bằng cách?",
    answers: [
      "Theo dõi chỉ số sức khỏe",
      "Xóa hồ sơ",
      "Ngừng khám",
      "Đóng bệnh viện"
    ],
    correct: 0
  },
  {
    id: 192,
    question: "Tết là dịp để khởi đầu?",
    answers: [
      "Năm mới",
      "Thất bại",
      "Chia ly",
      "Kết thúc hoàn toàn"
    ],
    correct: 0
  },
  {
    id: 193,
    question: "AI có thể hỗ trợ phân tích dữ liệu giao thông để?",
    answers: [
      "Giảm ùn tắc",
      "Tăng kẹt xe",
      "Ngừng di chuyển",
      "Đóng đường"
    ],
    correct: 0
  },
  {
    id: 194,
    question: "Sinh viên nên cải thiện điều gì mỗi ngày?",
    answers: [
      "Kiến thức bản thân",
      "Sự lười biếng",
      "Trì hoãn",
      "Bỏ cuộc"
    ],
    correct: 0
  },
  {
    id: 195,
    question: "AI có thể hỗ trợ doanh nghiệp ra quyết định bằng?",
    answers: [
      "Phân tích dữ liệu chuyên sâu",
      "Đoán ngẫu nhiên",
      "May rủi",
      "Cảm xúc"
    ],
    correct: 0
  },
  {
    id: 196,
    question: "Ngày đầu năm thường đi đâu?",
    answers: [
      "Chúc Tết họ hàng",
      "Thi học kỳ",
      "Nộp bài",
      "Họp kiểm tra"
    ],
    correct: 0
  },
  {
    id: 197,
    question: "AI có thể hỗ trợ phát hiện lỗi sản phẩm bằng?",
    answers: [
      "Phân tích hình ảnh tự động",
      "Tắt dây chuyền",
      "Ngừng sản xuất",
      "Đóng nhà máy"
    ],
    correct: 0
  },
  {
    id: 198,
    question: "Sinh viên nên duy trì điều gì để thành công lâu dài?",
    answers: [
      "Tinh thần học hỏi",
      "Bỏ cuộc",
      "Lười biếng",
      "Trốn tránh"
    ],
    correct: 0
  },
  {
    id: 199,
    question: "AI có thể hỗ trợ quản lý dự án bằng cách?",
    answers: [
      "Phân tích tiến độ và rủi ro",
      "Ngừng theo dõi",
      "Xóa kế hoạch",
      "Đóng hệ thống"
    ],
    correct: 0
  },
  {
    id: 200,
    question: "AI được xem là công nghệ trọng tâm của?",
    answers: [
      "Cách mạng công nghiệp 4.0",
      "Thời đồ đá",
      "Thời trung cổ",
      "Thế kỷ 18"
    ],
    correct: 0
  }
];

export default questions;