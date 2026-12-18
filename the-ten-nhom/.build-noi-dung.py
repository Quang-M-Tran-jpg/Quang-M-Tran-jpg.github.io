import json,sys
sys.path.insert(0,'/home/user/gen')
A="Đề xuất vấn đề và câu hỏi từ thực tiễn chuyên môn"
B="Tìm kiếm và quản lý tài liệu khoa học"
C="Trích xuất và tóm tắt thông tin từ tài liệu khoa học"
D="Thiết kế nghiên cứu và xây dựng phương pháp cho đề cương"
E="Xây dựng công cụ và hướng dẫn thu thập dữ liệu"
F="Kết nối với cơ sở hoặc đầu mối nghiên cứu"
G="Tuyển người tham gia và thu thập dữ liệu theo quy trình"
H="Thực hiện xét nghiệm hoặc thí nghiệm nghiên cứu"
I="Quản lý và làm sạch dữ liệu nghiên cứu"
J="Phân tích dữ liệu"
K="Viết và chỉnh sửa nội dung khoa học của bản thảo"
L="Hiệu đính và biên tập tiếng Anh học thuật của bản thảo"
M="Viết bài báo tiếng Anh và nộp bài"
ALL="Hỗ trợ ở tất cả các khâu nghiên cứu"
CRIT=[A,B,C,D,E,F,G,H,I,J,K,L]
NT="Nội tiết – chuyển hoá"; SH="Sinh học tế bào và phân tử"; AI="Y tế số và AI trong y tế"; GD="Giáo dục khối ngành sức khoẻ"; YTCC="Y tế công cộng / Y học dự phòng"; DT="Di truyền và hệ gen"
PAIN="đau cấp, đau mạn và quá trình chuyển từ đau cấp sang đau mạn; đau ung thư; đau hỗn hợp, đau thần kinh; đau trong bệnh khớp viêm; sử dụng thuốc giảm đau an toàn; rối loạn sử dụng chất ở nhân viên gây mê hồi sức; trí tuệ nhân tạo (AI) trong nghiên cứu y học"
# rows: (fields, specific topic, needs)
R={
1:[(["Hô hấp",DT,"Miễn dịch học"],"",[D,F,K,L]),
   (["Nhi khoa","Dinh dưỡng"],"",[K,L]),
   (["Thần kinh","Lão khoa","Gây mê hồi sức"],"neuroscience, polypharmacy, pain science",[E,F,H,I,K,L]),
   (["Tiêu hoá",NT],"",[K,L]),
   (["Tim mạch",AI],"",[F,I,K,L]),
   (["Ung thư","Thần kinh",GD,"Miễn dịch học","Thuốc và sử dụng thuốc",AI,"Y học đau và Gây mê hồi sức"],PAIN,[C,D,E,J,K,L]),
   ([NT,"Nhi khoa","Dinh dưỡng",SH,"Miễn dịch học",AI],"",[]),
   (["Tiêu hoá","Bệnh truyền nhiễm","Nhi khoa","Dinh dưỡng","Hệ thống và dịch vụ y tế"],"Nhi khoa tổng quát",[ALL])],
2:[(["Ung thư","Sức khoẻ sinh sản",AI],"Ung thư cổ tử cung, di truyền và hỗ trợ sinh sản",[E,J]),
   (["Tiêu hoá",GD,"Giải phẫu"],"",[A,D]),
   (["Ung thư","Thần kinh"],"",[B,C,D,E,F,G,H,I,J,K,L]),
   (["Hệ thống và dịch vụ y tế",AI],"",[]),
   (["Ung thư","Tim mạch","Hô hấp","Tiêu hoá","Giải phẫu","Tạo hình","Chẩn đoán hình ảnh"],"Nghiên cứu mạch máu, thần kinh, nhân trắc",[L]),
   ([AI,"Y học hạt nhân"],"",[])],
3:[(["Tim mạch","Sức khoẻ tâm thần",YTCC,GD,AI,"Năng lực sức khoẻ"],"",[A,B,C,D,E,F,H,I,J,K,L]),
   (["Sức khoẻ tâm thần","Nhi khoa",AI,"Quản lý y tế"],"",[]),
   (["Nhi khoa","Dinh dưỡng"],"",[D,F])],
4:[([SH,DT],"",[]),
   (["Ung thư","Thần kinh",SH,DT,"Miễn dịch học"],"",[])],
5:[(["Ung thư","Tiêu hoá","Sức khoẻ tâm thần","Dinh dưỡng",YTCC,GD,"Y học cổ truyền",AI],"",[B,D,J])],
6:[(["Thần kinh","Sức khoẻ tâm thần",SH,AI],"Khoa học thần kinh, sức khoẻ tâm thần, AI trong tâm thần",[]),
   ([DT,AI],"",[A,D,E,H,I]),
   ([DT,"Nhãn khoa"],"",[])],
7:[(["Ung thư","Tiêu hoá",YTCC,GD,SH,DT,"Miễn dịch học","Thuốc và sử dụng thuốc",AI],"",[]),
   (["Ung thư","Hô hấp",NT,"Bệnh truyền nhiễm","Hệ thống và dịch vụ y tế",SH,DT,"Miễn dịch học","Thiết bị y tế"],"",[A,B,C,D,E,F,H,I,J,K,L])],
8:[(["Bệnh truyền nhiễm","Y học dự phòng","Hệ thống và dịch vụ y tế",AI],"Suy hô hấp, sốc sốt xuất huyết",[J,L,M]),
   (["Bệnh truyền nhiễm","Nhi khoa",AI,"Thiết bị y tế"],"",[]),
   (["Bệnh truyền nhiễm",YTCC,GD,AI],"",[F,H])],
}
plans=[]
for g in range(1,9):
    order=[]
    for row in R[g]:
        for x in row[0]:
            if x not in order: order.append(x)
    items=[]
    for name in order:
        rows=[r for r in R[g] if name in r[0]]
        c=[]
        for r in rows:
            for x in r[2]:
                if x not in c: c.append(x)
        if ALL in c: c=[ALL]
        c=[x for x in CRIT if x in c]+[x for x in c if x not in CRIT]
        sp=[]
        for r in rows:
            if r[1]==PAIN: x=PAIN if name=="Y học đau và Gây mê hồi sức" else ", ".join(r[0])
            elif r[1] and r[1].startswith("neuroscience"): x=", ".join(r[0])+", "+r[1]
            elif r[1]: x=r[1]
            else: x=", ".join(r[0])
            if x not in sp: sp.append(x)
        d="Chủ đề đăng ký: "+" | ".join(sp)+"."
        if len(d)>400: d=d[:397].rsplit(" ",1)[0]+"…"
        items.append({"t":name,"c":c,"d":d})
    plans.append({"need":"","items":items})
js="""// Nội dung chủ đề nghiên cứu mặc định của 8 nhóm, lấy từ bảng chia nhóm của BTC.
// t: tên lĩnh vực đúng như mẫu khảo sát (hiện trên ô vuông màn chiếu)
// d: chủ đề cụ thể người đăng ký ghi trong khảo sát (chỉ hiện trên điện thoại)
// c: "Cần thành viên có khả năng", mỗi dòng một tiêu chí (gộp các dòng trong bảng thuộc chủ đề này).
// Người chủ trì sửa bằng nút ✎ trên màn chiếu thì bản sửa được ưu tiên hơn file này.
window.APP_CONFIG = window.APP_CONFIG || {};
window.APP_CONFIG.title = "Sơ đồ khu vực";
window.APP_CONFIG.titleAccent = "khu vực";
window.APP_CONFIG.criteria = """+json.dumps(CRIT,ensure_ascii=False,indent=2)+""";
window.APP_CONFIG.plans = """+json.dumps(plans,ensure_ascii=False,indent=2)+""";
"""
open('/mnt/project-files/the-ten-nhom/noi-dung.js','w').write(js)
for i,p in enumerate(plans):
    q={"need":p["need"],"items":[{"t":x["t"],"c":[CRIT.index(y) if y in CRIT else y for y in x["c"]],"d":x["d"]} for x in p["items"]]}
    print(i+1,len(p["items"]),len(json.dumps(q,ensure_ascii=False)), max(len(x["d"]) for x in p["items"]))
