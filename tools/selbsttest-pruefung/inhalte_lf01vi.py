# LF 1 – vietnamesische Übersetzung des Prüfungstrainings (Teil 4)
# M1–M6, M13: neue mehrsprachige Fassung (DE + VI); M7–M12: VI zusätzlich zu uk/pt/es/ru

def _vi(datei, liste):
    auf = DATEN[datei]["aufgaben"]
    assert len(auf) == len(liste), datei
    for q, t in zip(auf, liste):
        q.setdefault("tr", {})["vi"] = t

def _neu(n, liste):
    DATEN["LF1_M_%d_Selbsttest_mehrsprachig.html" % n] = mit_tr("LF1_M_%d_Selbsttest.html" % n, {"vi": liste})

_neu(1, [
 T(sit="Bà Ahmadi mua một máy pha cà phê ở Hafenhaus GmbH và trả 89 € tại quầy thu ngân.", f="Đây là dòng nào trong vòng tuần hoàn kinh tế?",
   o=["Dòng tiền từ hộ gia đình đến doanh nghiệp (chi tiêu tiêu dùng)", "Dòng hàng hóa từ hộ gia đình đến doanh nghiệp",
      "Dòng tiền từ doanh nghiệp đến hộ gia đình (thu nhập)", "Dòng hàng hóa từ nhà nước đến ngân hàng"],
   e="Hộ gia đình trả tiền mua hàng – tiền chảy đến doanh nghiệp dưới dạng chi tiêu tiêu dùng."),
 T(sit="Ông Lund làm trưởng bộ phận dệt may và nhận lương mỗi tháng.", f="Ông Lund cung cấp yếu tố sản xuất nào cho Hafenhaus GmbH?",
   o=["Lao động", "Đất đai", "Vốn", "Chi tiêu tiêu dùng"], e="Ai làm việc trong doanh nghiệp là cung cấp yếu tố lao động và nhận thu nhập."),
 T(f="Hai câu nào về vòng tuần hoàn kinh tế đơn giản là đúng?",
   o=["Dòng hàng hóa và dòng tiền chạy ngược chiều nhau.", "Hộ gia đình cung cấp sức lao động và nhận thu nhập.",
      "Nhà nước và ngân hàng là một phần của vòng tuần hoàn đơn giản.", "Doanh nghiệp đưa chi tiêu tiêu dùng cho hộ gia đình.",
      "Dòng hàng hóa và dòng tiền chạy cùng một hướng."],
   e="Trong vòng tuần hoàn đơn giản chỉ có hộ gia đình và doanh nghiệp."),
 T(f="Sắp xếp vòng tuần hoàn theo đúng thứ tự – bắt đầu từ Leonie.",
   schritte=["Leonie làm việc ở Hafenhaus GmbH (sức lao động).", "Leonie nhận lương (thu nhập).",
             "Leonie dùng tiền mua thực phẩm (chi tiêu tiêu dùng).", "Siêu thị nhận tiền và có thể trả tiền hàng mới."],
   e="Sức lao động → thu nhập → chi tiêu tiêu dùng → doanh thu của doanh nghiệp."),
])

_neu(2, [
 T(f="Sắp xếp các chặng của một chiếc áo phông từ nguyên liệu đến khách hàng.",
   schritte=["Một nông dân thu hoạch bông (sản xuất sơ cấp).", "Một nhà máy may áo phông (chế biến).",
             "Một nhà bán buôn mua số lượng lớn và cung cấp cho cửa hàng.", "Hafenhaus GmbH bán áo cho khách (bán lẻ)."],
   e="Sản xuất sơ cấp → chế biến → bán buôn → bán lẻ → người tiêu dùng."),
 T(sit="Hafenhaus GmbH mua hàng và bán cho người tiêu dùng cuối cùng.", f="Hafenhaus GmbH thuộc khu vực kinh tế nào?",
   o=["Khu vực ba (dịch vụ và thương mại)", "Khu vực một (sản xuất sơ cấp)", "Khu vực hai (chế biến)", "Không thuộc khu vực nào"],
   e="Thương mại và dịch vụ là khu vực ba. Ở Đức phần lớn mọi người làm việc ở đây."),
 T(f="Đặc điểm của doanh nghiệp bán lẻ là gì?",
   o=["Bán hàng thường không thay đổi, với số lượng nhỏ cho người tiêu dùng.", "Tự sản xuất hàng hóa.", "Chỉ bán cho nhà buôn khác.", "Khai thác nguyên liệu."],
   e="Bán lẻ = bán cho người tiêu dùng cuối cùng. Bán buôn bán cho nhà buôn hoặc doanh nghiệp."),
 T(f="Hai doanh nghiệp nào thuộc khu vực hai?",
   o=["Nhà máy đồ gỗ", "Nhà máy bia", "Tiệm làm tóc", "Trang trại", "Siêu thị"],
   e="Khu vực hai = chế biến nguyên liệu. Tiệm tóc và siêu thị: khu vực ba. Trang trại: khu vực một."),
])

_neu(3, [
 T(f="Sắp xếp các khái niệm theo đúng thứ tự.",
   schritte=["Nhu cầu: Jana khát nước.", "Nhu cầu có khả năng thanh toán: Jana mang 2 € và có thể mua đồ uống.", "Cầu: Jana mua một chai nước ở quầy thu ngân."],
   e="Nhu cầu (mong muốn) → nhu cầu có khả năng thanh toán (mong muốn + tiền) → cầu (mua trên thị trường)."),
 T(sit="Hafenhaus GmbH mua một máy tính tiền quét mã mới cho khu thu ngân.", f="Máy tính tiền mới là loại hàng hóa nào đối với Hafenhaus GmbH?",
   o=["Tư liệu sản xuất và hàng dùng lâu", "Hàng tiêu dùng và hàng dùng một lần", "Hàng hóa tự do", "Dịch vụ"],
   e="Máy dùng cho hoạt động của doanh nghiệp (tư liệu sản xuất) và dùng lâu (hàng dùng lâu)."),
 T(f="Hai ví dụ nào là hàng dùng một lần trong gia đình?", o=["Sữa", "Kem đánh răng", "Máy giặt", "Ghế sofa", "Xe đạp"],
   e="Hàng dùng một lần hết sau khi dùng. Máy giặt, sofa, xe đạp là hàng dùng lâu."),
 T(sit="Một khách muốn mua đồng hồ hàng hiệu giá 2.500 €, dù đã có đồng hồ.", f="Đây là loại nhu cầu nào?",
   o=["Nhu cầu xa xỉ", "Nhu cầu sinh tồn", "Nhu cầu tập thể", "Không phải nhu cầu"], e="Đồng hồ hàng hiệu đắt tiền không cần để sống – đó là nhu cầu xa xỉ."),
])

_neu(4, [
 T(sit="Hafenhaus GmbH cần 500 túi giấy có logo. Công ty hỏi ba báo giá và chọn rẻ nhất.", f="Hafenhaus GmbH hành động theo nguyên tắc nào?",
   o=["Nguyên tắc tối thiểu", "Nguyên tắc tối đa", "Không phải nguyên tắc kinh tế", "Nguyên tắc lợi nhuận"],
   e="Mục tiêu (500 túi) cố định, chi phí bỏ ra phải nhỏ nhất → nguyên tắc tối thiểu."),
 T(sit="Tom có 60 € để mua đồ uống cho buổi tiệc tốt nghiệp. Bạn ấy muốn mua được càng nhiều càng tốt.", f="Tom hành động theo nguyên tắc nào?",
   o=["Nguyên tắc tối đa", "Nguyên tắc tối thiểu", "Không phải nguyên tắc kinh tế", "Nguyên tắc tiết kiệm"],
   e="Nguồn lực (60 €) cố định, lợi ích phải lớn nhất → nguyên tắc tối đa."),
 T(f="Câu nào vô lý và không phải nguyên tắc kinh tế?",
   o=["Dùng ít nhân viên nhất để đạt doanh thu cao nhất", "Với nhân viên hiện có đạt doanh thu cao nhất",
      "Đạt một doanh thu cố định với ít nhân viên nhất", "Với ngân sách quảng cáo cố định tiếp cận nhiều khách nhất"],
   e="Không thể tối ưu cả nguồn lực LẪN mục tiêu cùng lúc. Một trong hai phải cố định."),
 T(f="Vì sao con người và doanh nghiệp phải tính toán kinh tế?",
   o=["Vì nhu cầu lớn hơn nguồn lực sẵn có (khan hiếm)", "Vì luật quy định", "Vì mọi hàng hóa đều là hàng hóa tự do", "Vì tiền là vô hạn"],
   e="Khan hiếm: nguồn lực không đủ cho mọi mong muốn, nên phải lựa chọn hợp lý."),
])

_neu(5, [
 T(f="Điểm nào trên biểu đồ là giá cân bằng?", o=["B", "C", "D", "Không điểm nào"],
   e="Giá cân bằng nằm ở giao điểm của đường cung (A) và đường cầu (N)."),
 T(f="Điều gì xảy ra khi giá cao hơn giá cân bằng?",
   o=["Thừa cung – hàng tồn lại", "Thừa cầu – người mua không mua được", "Cân bằng", "Nhà nước định giá"],
   e="Giá quá cao → người bán muốn bán nhiều, người mua mua ít → thừa cung."),
 T(sit="Một máy chơi game mới bán hết sau mười phút trong ngày đầu tiên. Nhiều khách không mua được.", f="Đây là tình trạng thị trường nào?",
   o=["Thị trường người bán", "Thị trường người mua", "Cân bằng", "Thừa cung"], e="Cầu lớn hơn cung – người bán ở vị thế mạnh hơn."),
 T(sit="Tháng Một vẫn còn nhiều áo khoác mùa đông trong kho. Hầu như không ai mua.", f="Hafenhaus GmbH nên phản ứng thế nào là tốt nhất?",
   o=["Giảm giá để nhiều khách mua hơn.", "Tăng giá.", "Đặt ngay gấp đôi số áo khoác.", "Không làm gì."],
   e="Thừa cung: giá quá cao. Giảm giá làm tăng cầu."),
])

_neu(6, [
 T(sit="Hafenhaus GmbH mỗi năm đào tạo năm thanh niên học nghề và trả lương theo thỏa ước cho mọi nhân viên.", f="Biện pháp này thuộc khía cạnh nào của phát triển bền vững?",
   o=["Khía cạnh xã hội", "Khía cạnh sinh thái", "Khía cạnh kinh tế", "Không khía cạnh nào"],
   e="Lương công bằng, điều kiện làm việc tốt và chỗ học nghề thuộc khía cạnh xã hội."),
 T(f="Sắp xếp theo thứ bậc xử lý rác: điều gì tốt nhất, điều gì kém nhất?",
   schritte=["Tránh tạo rác (ví dụ túi lưới dùng lại thay túi nilon)", "Giảm rác (ví dụ màng mỏng hơn)",
             "Tái chế rác (ví dụ thùng carton vào thu gom giấy)", "Thải bỏ rác (rác thải còn lại)"],
   e="Tránh trước giảm, giảm trước tái chế, tái chế trước thải bỏ."),
 T(sit="Một khách mang pin cũ mua ở cửa hàng khác đến trả. Hafenhaus GmbH cũng bán pin.", f="Nhân viên bán hàng phải làm gì?",
   o=["Nhận pin miễn phí – ai bán pin thì phải nhận lại pin cũ.", "Từ chối vì pin mua ở nơi khác.", "Thu phí.", "Bảo khách mang đến bãi thu gom."],
   e="Cửa hàng bán pin phải nhận lại pin cũ miễn phí – bất kể mua ở đâu."),
 T(f="Hai biện pháp nào bền vững về sinh thái?",
   o=["Đèn LED thay đèn halogen", "Bán sữa chua trong lọ thủy tinh có cọc", "Phát thêm nhiều túi nilon miễn phí",
      "Để đèn sáng cả cửa hàng suốt đêm", "Bọc từng quả chuối trong màng nilon"],
   e="Tiết kiệm năng lượng và bao bì tái sử dụng bảo vệ môi trường."),
])

_neu(13, [
 T(f="Sắp xếp các phần trong bài thuyết trình về doanh nghiệp đào tạo của bạn theo đúng thứ tự.",
   schritte=["Chào hỏi và nêu chủ đề", "Giới thiệu bố cục", "Phần chính: giới thiệu doanh nghiệp, danh mục hàng và các bộ phận", "Tóm tắt", "Cảm ơn và dành thời gian cho câu hỏi"],
   e="Mở đầu (chào hỏi, chủ đề, tổng quan) → phần chính → kết thúc (tóm tắt, cảm ơn)."),
 T(sit="Kevin chiếu một trang có 15 dòng chữ cỡ 12. Cả lớp ngồi phía sau không đọc được.", f="Bạn khuyên Kevin điều gì?",
   o=["Chữ to hơn (ít nhất 24 pt) và ít chữ hơn trên mỗi trang", "Thêm nhiều chữ hơn cho đủ", "Nói nhanh hơn", "Đọc trang chiếu và nhìn vào tường"],
   e="Trang chiếu phải dễ đọc cả ở phía sau: chữ to, ghi ý chính thay vì cả câu."),
 T(f="Lời góp ý nào được diễn đạt đúng?",
   o=["„Mình thích phần mở đầu của bạn. Lần sau mình sẽ giữ giao tiếp bằng mắt nhiều hơn.“", "„Tệ lắm.“", "„Bạn chỉ nhìn vào tường, đúng kiểu.“", "„Không biết, cũng được.“"],
   e="Góp ý tốt: trước hết nói điều tích cực, dùng ngôi thứ nhất, kèm một lời khuyên cụ thể."),
 T(f="Hai lời khuyên nào về ngôn ngữ cơ thể là đúng?",
   o=["Giữ giao tiếp bằng mắt với khán giả", "Đứng thẳng và bình tĩnh", "Cho tay vào túi quần", "Nói quay lưng về phía khán giả", "Nhìn xuống sàn"],
   e="Giao tiếp bằng mắt và tư thế cởi mở, bình tĩnh tạo cảm giác tự tin và thân thiện."),
])

_vi("LF1_M_7_Selbsttest_mehrsprachig.html", [
 T(sit="Hafenhaus GmbH bán chuối từ Ecuador ở Bremerhaven.", f="Đây là nhiệm vụ nào của ngành bán lẻ?",
   o=["Khắc phục khoảng cách không gian", "Khắc phục khoảng cách thời gian", "Điều chỉnh số lượng", "Tư vấn"], e="Hàng từ nơi xa đến với khách."),
 T(sit="Hafenhaus GmbH mua 2.000 thanh sô-cô-la từ nhà sản xuất. Khách mua một hoặc hai thanh.", f="Đây là nhiệm vụ nào của ngành bán lẻ?",
   o=["Điều chỉnh số lượng", "Tạo danh mục hàng", "Khắc phục khoảng cách không gian", "Dịch vụ"], e="Mua lớn, bán số lượng nhỏ."),
 T(f="Hai hoạt động nào là dịch vụ khách hàng?", o=["Giao hàng tận nhà", "Lắp tủ", "Sản xuất hàng hóa", "Khai thác nguyên liệu", "Tăng giá"],
   e="Dịch vụ: giao hàng, lắp đặt, chỗ đậu xe, sửa chữa."),
])
_vi("LF1_M_8_Selbsttest_mehrsprachig.html", [
 T(sit="Hafenhaus GmbH có 45 loại cà phê của 12 thương hiệu.", f="Danh mục cà phê như thế nào?", o=["Sâu", "Nông", "Hẹp", "Rộng"],
   e="Sâu = nhiều lựa chọn trong một nhóm hàng."),
 T(sit="Ở khu nội thất của Hafenhaus GmbH cũng có chăn ga gối.", f="Chăn ga gối thuộc phần nào của danh mục hàng?",
   o=["Hàng bổ sung", "Hàng cốt lõi", "Hàng theo mùa", "Hàng thời thượng"], e="Hàng bổ sung làm tròn đầy hàng cốt lõi."),
 T(f="Hàng „Me-too“ là gì?", o=["Hàng bắt chước một sản phẩm nổi tiếng", "Hàng có thương hiệu", "Hàng không bao bì", "Hàng theo mùa"],
   e="Hàng Me-too bắt chước hàng thương hiệu thành công, thường rẻ hơn."),
])
_vi("LF1_M_9_Selbsttest_mehrsprachig.html", [
 T(sit="Một cửa hàng ở trung tâm chỉ bán trà – với 300 loại.", f="Đây là loại hình kinh doanh nào?",
   o=["Cửa hàng chuyên biệt", "Cửa hàng bách hóa", "Cửa hàng giá rẻ", "Đại siêu thị"], e="Chỉ một phần nhỏ của một ngành hàng nhưng rất sâu."),
 T(sit="Một cửa hàng thực phẩm có khoảng 1.500 mặt hàng, kệ đơn giản, hầu như không trang trí và giá rất rẻ.", f="Đây là loại hình kinh doanh nào?",
   o=["Cửa hàng giá rẻ", "Cửa hàng chuyên doanh", "Cửa hàng bách hóa", "Cửa hàng chuyên biệt"], e="Danh mục hẹp, nông, tự phục vụ, giá thấp."),
 T(f="Ưu điểm của địa điểm ở ven thành phố là gì?", o=["Nhiều chỗ đậu xe miễn phí", "Nhiều khách vãng lai", "Tiền thuê cao", "Đường đi bộ ngắn"],
   e="Ở ven thành phố có chỗ rộng và chỗ đậu xe, tiền thuê thấp hơn."),
])
_vi("LF1_M_10_Selbsttest_mehrsprachig.html", [
 T(sit="Một khách nữ muốn mua nhẫn vàng.", f="Hình thức bán hàng nào phù hợp?", o=["Phục vụ tận nơi", "Tự phục vụ", "Tự chọn trước", "Máy bán hàng tự động"],
   e="Hàng giá trị cao, cần giải thích được bán có người phục vụ."),
 T(f="Vì sao phô mai không đóng gói được bán có người phục vụ?", o=["Vì vệ sinh", "Vì phô mai đắt", "Vì khách không đọc được", "Vì vui"],
   e="Khách không được tự chạm vào thực phẩm không đóng gói."),
 T(f="Điều gì trái với hình thức tự chọn trước?", o=["Bắt chuyện ngay khi khách vừa bước vào", "Để khách tự xem thoải mái", "Tư vấn khi cần", "Chú ý tín hiệu của khách"],
   e="Khi tự chọn trước, khách tự chọn trước – chỉ tư vấn khi khách muốn."),
])
_vi("LF1_M_11_Selbsttest_mehrsprachig.html", [
 T(sit="Hafenhaus GmbH chỉ bán chai tái sử dụng ở cửa hàng đồ uống.", f="Đây là mục tiêu doanh nghiệp nào?",
   o=["Mục tiêu sinh thái", "Mục tiêu xã hội", "Mục tiêu kinh tế", "Không phải mục tiêu"], e="Bảo vệ môi trường = sinh thái."),
 T(sit="Hafenhaus GmbH muốn trả thêm tiền thưởng nghỉ phép. Vì thế chi phí tăng và lợi nhuận giảm.", f="Ở đây có điều gì?",
   o=["Một xung đột mục tiêu", "Các mục tiêu hài hòa", "Một mục tiêu sinh thái", "Không có vấn đề"], e="Mục tiêu xã hội (thêm tiền thưởng) cản trở mục tiêu kinh tế (lợi nhuận)."),
 T(f="Khi nào doanh nghiệp hoạt động hiệu quả?", o=["Khi kết quả : chi phí lớn hơn 1", "Khi chi phí lớn hơn kết quả", "Khi không có khách", "Luôn luôn"],
   e="Hiệu quả = kết quả : chi phí. Lớn hơn 1 nghĩa là làm ra nhiều hơn tiêu hao."),
])
_vi("LF1_M_12_Selbsttest_mehrsprachig.html", [
 T(sit="Bạn là học viên học nghề ở Hafenhaus GmbH. Sơ đồ tổ chức cho thấy cơ cấu của doanh nghiệp.", f="Vị trí nào sau đây KHÔNG phải là cấp quản lý (Instanz)?",
   o=["Nhân viên bán hàng Mia", "Bà Petersen (trưởng bộ phận thực phẩm)", "Bà Yilmaz (trưởng bộ phận bán hàng)", "Bà Hansen (ban giám đốc)"],
   e="Cấp quản lý là vị trí có quyền ra chỉ thị. Mia thực hiện công việc, không quản lý ai."),
 T(f="Mua hàng, bán hàng và hành chính trong sơ đồ được phân chia theo tiêu chí nào?", o=["Theo chức năng", "Theo đối tượng (nhóm hàng)", "Theo nhóm khách hàng", "Theo khu vực"],
   e="Mua hàng, bán hàng, hành chính là các lĩnh vực nhiệm vụ, tức là chức năng."),
 T(f="Các bộ phận thực phẩm, dệt may và đồ gia dụng được lập theo tiêu chí nào?", o=["Theo đối tượng (nhóm hàng)", "Theo chức năng", "Theo nhóm khách hàng", "Theo khu vực"],
   e="Thực phẩm, dệt may, đồ gia dụng là nhóm hàng, tức là đối tượng."),
 T(sit="Ở Hafenhaus GmbH có treo danh sách kiểm tra: „Làm trống máy thu vỏ chai: 1. Tắt máy, 2. Thay thùng chứa, 3. Lau bên trong, 4. Bật máy và kiểm tra.“",
   f="Danh sách này thuộc lĩnh vực nào của tổ chức?", o=["Tổ chức quy trình", "Tổ chức cơ cấu", "Sơ đồ tổ chức", "Bản mô tả vị trí"],
   e="Danh sách quy định làm việc NHƯ THẾ NÀO. Đó là tổ chức quy trình (hướng dẫn công việc)."),
 T(f="Hai ví dụ nào thuộc tổ chức cơ cấu?",
   o=["Từ tháng Ba bà Petersen phụ trách bộ phận thực phẩm.", "Trong sơ đồ, bộ phận hành chính nằm ngay dưới ban giám đốc.",
      "Buổi tối quầy thu ngân được kết toán theo danh sách cố định.", "Hàng mới được đếm trước, rồi kiểm tra, rồi xếp lên kệ.",
      "Trước giờ mở cửa, tủ lạnh được kiểm tra theo kế hoạch."],
   e="Cơ cấu = AI chịu trách nhiệm việc gì? Quy trình = làm việc NHƯ THẾ NÀO?"),
 T(f="Hai bước nào giúp phân chia thời gian tốt?",
   o=["Sắp xếp công việc theo mức quan trọng và khẩn cấp", "Tuân theo lịch làm việc", "Luôn trì hoãn việc khó chịu",
      "Bắt đầu ngay mọi việc mới, dù có việc khác quan trọng hơn", "Bắt đầu thật nhiều việc cùng lúc"],
   e="Việc quan trọng làm trước – và lịch làm việc giúp mọi người yên tâm."),
 T(sit="Đây là lịch làm việc của nhân viên Mia cho tuần tới.", f="Tuần này Mia làm việc bao nhiêu giờ? (Giờ nghỉ không tính vào giờ làm.)"),
 T(sit="Hướng dẫn công việc „Hàng mới“ quy định thứ tự.", f="Sắp xếp các bước theo đúng thứ tự.",
   schritte=["Đếm hàng", "Kiểm tra hàng", "Xếp hàng lên kệ"],
   e="Hướng dẫn công việc giúp mọi người làm như nhau – đó là tổ chức quy trình."),
])
