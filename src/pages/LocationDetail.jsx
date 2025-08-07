import React from "react";
import { useParams, useNavigate } from "react-router-dom";

const LocationDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const cardData = [
    {
      id: 1,
      title: "เกาะหลีเป๊ะ",
      description:
        "สตูล Koh Lipe กาะหลีเป๊ะ ตั้งอยู่ในจังหวัดสตูล เกาะสวยยอดนิยมในฝั่งทะเลอันดามัน มีน้ำทะเลสีฟ้าเขียวใส เวิ้งอ่าวที่สวยงาม หาดทรายละเอียดขาวเหมือนแป้ง ความเป็นธรรมชาติของปะการังรายล้อมรอบเกาะ รวมทั้งยังมีจุดท่องเที่ยว จุดดำน้ำ ตามเกาะต่างๆ เป็นเกาะที่เดินทางสะดวก อยากมาเที่ยวเกาะหลีเป๊ะจะเริ่มต้นอย่างไร เพลนทริปแบบไหน ใช้เวลากี่วัน เดินทางอย่างไร พักที่ไหน บนเกาะมีจุดไหนน่าเที่ยวบ้าง รับรองรีวิวนี้มีคำตอบครบ ตอบโจทย์ของการท่องเที่ยวสำหรับผู้ชื่นชอบและรักธรรมชาติของท้องทะเลไทย ",
      imageUrl: "https://www.tripgether.com/wp-content/uploads/2024/01/1.jpg",
      category: "attraction",
    },
    {
      id: 2,
      title: "เกาะตะปู",
      description:
        "พังงา Koh Tapu ป็นเกาะโขดหินขนาดเล็ก ตั้งอยู่ทางด้านเหนือในเวิ้งอ่าวของเกาะเขาพิงกัน ทางทิศตะวันตกเฉียงใต้ของอุทยานแห่งชาติอ่าวพังงาในท้องที่ตำบลกะไหล อำเภอตะกั่วทุ่ง จังหวัดพังงา ห่างจากที่ทำการอุทยานฯ ไปตามลำคลองเกาะปันหยีเป็นระยะทางประมาณ 15 กิโลเมตร เกาะตาปูมีลักษณะเป็นเกาะเดี่ยว ส่วนบนโปนออกและคอดกิ่วลงที่บริเวณฐานเหมือนกับตาของปู (เกาะในลักษณะนี้มีศัพท์ทางธรณีวิทยาเรียกว่า เกาะหินโด่ง) การชมเกาะตาปูต้องชมในระยะไกลจากเรือ หรือจากสันดอนของเกาะเขาพิงกัน ไม่สามารถขึ้นไปบนเกาะได้",
      imageUrl: "https://www.tripgether.com/wp-content/uploads/2024/01/2.jpg",
      category: "attraction",
    },
    {
      id: 3,
      title: "เกาะเฮ",
      description:
        "ภูเก็ต Coral Island ซึ่งเกาะเฮเป็นเกาะเล็กๆที่ตั้งอยู่ทางใต้สุดของจังหวัดภูเก็ต ห่างจากชายฝั่งภูเก็ตประมาณ 10 ก.ม. และเป็นเกาะยอดนิยมของจังหวัดภูเก็ต ที่สามารถเดินทางท่องเที่ยวได้โดยง่าย โดยนั่งเรือเร็ว หรือ เรือสปีดโบ๊ทเพียง 10-15 นาที เกาะเฮเป็นเกาะที่มีหาดทรายขาวละเอียด มีปะการังน้ำตื้นที่อุดมสมบูรณ์ น้ำทะเลใส มองเห็นฝูงปลาแหวกว่ายมากมาย มีปะการังสมอง ปะการังผักกาด ปะการังเขากวางปะการังจาน เป็น แนวยาว และเหล่าปลาน้อยใหญ่ หลากสีสันสวยงาม เช่น ปลาผีเสื้อ ปลาโนรี ปลานกแก้ว ปลาสินสมุทร สามารถ ดำน้ำแบบสนอร์เกิลใช้หน้ากากดำน้ำและท่อหายใจก็สามารถเห็นโลกใต้ทะเลที่สวยงาม อีกทั้งยังมีด้านหลังของเกาะ มีชายหาดทรายสวย ขาวสะอาด น้ำทะเลใส ก็เหมาะแก่ผู้ที่ต้องการความเป็นส่วนตัว เกาะเฮ มีกิจกรรมทางน้ำต่างๆ อาทิ เล่นเจ็ตสกี บานาน่า โบ๊ท เรือลากร่ม หรือดำน้ำชมปลา ชมปะการัง พาราเซล ซีวอคเกอร์",
      imageUrl: "https://www.tripgether.com/wp-content/uploads/2024/01/3.jpg",
      category: "attraction",
    },
    {
      id: 6,
      title: "มุมอร่อย ชลบุรี (พัทยา)",
      description:
        "ร้านอาหารยอดนิยมที่มีหลายสาขาในชลบุรี ขึ้นชื่อเรื่องบรรยากาศริมทะเลสวยงามและอาหารรสชาติดี",
      imageUrl:
        "https://img.wongnai.com/p/1920x0/2025/07/16/3fadf3ee275540019b27752fa50e7464.jpg",
      category: "restaurant",
    },
    {
      id: 7,
      title: "มุขมณี ซีฟู้ด (ภูเก็ต)",
      description:
        "ร้านอาหารยอดนิยมที่หาดราไวย์ มีอาหารทะเลสดๆ และสามารถเลือกวัตถุดิบจากตลาดใกล้เคียงแล้วให้ร้านปรุงได้",
      imageUrl:
        "https://img.wongnai.com/p/1920x0/2020/12/30/592d458b610d4ade99d967aa945e5df9.jpg",
      category: "restaurant",
    },
    {
      id: 8,
      title: "ร้านโอฬารอาหารทะเล (สมุทรสงคราม)",
      description:
        "ร้านเก่าแก่ที่โดดเด่นเรื่องขนาดจานที่ใหญ่คุ้มค่า และวัตถุดิบคุณภาพดี",
      imageUrl:
        "https://img.wongnai.com/p/1920x0/2023/10/12/a013b5f343fd41828c761efe49ed4838.jpg",
      category: "restaurant",
    },
  ];

  const data = cardData.find((item) => item.id === parseInt(id));

  if (!data) {
    return (
      <div className="p-10 text-center text-red-500 text-xl font-bold">
        ไม่พบข้อมูลสำหรับ LocationID: {id}{" "}
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-xl overflow-hidden">
        <img
          src={data.imageUrl}
          alt={data.title}
          className="w-full h-80 object-cover"
        />

        <div className="p-6 md:p-10">
          <h1 className="text-3xl md:text-4xl font-bold text-sky-800 mb-4">
            {" "}
            {data.title}{" "}
          </h1>
          <p className="text-gray-700 text-lg leading-relaxed">
            {" "}
            {data.description}{" "}
          </p>

          <div className="mt-8 text-center">
            <button
              onClick={() => navigate(-1)}
              className="px-6 py-3 bg-sky-500 hover:bg-sky-600 text-white font-semibold rounded-full shadow-md transition duration-300 "
            >
              {" "}
              BACK{" "}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LocationDetail;
