import React, { useState, useEffect } from "react";
import { Input, Button, List, Card, Modal, Typography } from "antd";
import styles from "./Production.module.css";
const { Title, Text } = Typography;

export default function Index() {
  const boshlangichTaomlar = [
    { nomi: "Osh", narxi: 20000 },
    { nomi: "Shashlik", narxi: 25000 },
    { nomi: "Lag'mon", narxi: 18000 },
    { nomi: "Manti", narxi: 22000 },
    { nomi: "Dimlama", narxi: 24000 },
    { nomi: "Somsa", narxi: 15000 },
    { nomi: "Chuchvara", narxi: 17000 },
    { nomi: "Shorva", narxi: 16000 },
    { nomi: "Kabab", narxi: 30000 },
    { nomi: "Plov", narxi: 21000 },
    { nomi: "Qovurma", narxi: 23000 },
    { nomi: "Mastava", narxi: 19000 },
    { nomi: "Lag'mon sho'rva", narxi: 18000 },
    { nomi: "Norin", narxi: 25000 },
    { nomi: "Tandir go'sht", narxi: 32000 },
    { nomi: "Shivitli somsa", narxi: 16000 },
    { nomi: "Qiyma", narxi: 20000 },
    { nomi: "Baliq", narxi: 27000 },
    { nomi: "Tuxum", narxi: 15000 },
    { nomi: "Qovurilgan kartoshka", narxi: 18000 },
    { nomi: "Kuurdak", narxi: 22000 },
    { nomi: "Solyanka", narxi: 20000 },
    { nomi: "Kotlet", narxi: 21000 },
    { nomi: "Borshch", narxi: 19000 },
    { nomi: "Shirinlik", narxi: 15000 },
    { nomi: "Halva", narxi: 12000 },
    { nomi: "Choy", narxi: 5000 },
    { nomi: "Qahva", narxi: 8000 },
    { nomi: "Kompot", narxi: 7000 },
    { nomi: "Salat", narxi: 14000 },
    { nomi: "Achchiq sabzi", narxi: 16000 },
    { nomi: "Kurut", narxi: 10000 },
    { nomi: "Non", narxi: 6000 },
    { nomi: "Pirog", narxi: 18000 },
    { nomi: "Bulochka", narxi: 12000 },
    { nomi: "Kebab sosiskalar", narxi: 20000 },
    { nomi: "Grechka", narxi: 15000 },
    { nomi: "Makaron", narxi: 13000 },
    { nomi: "Tovuq", narxi: 23000 },
    { nomi: "Qovurilgan baliq", narxi: 28000 },
    { nomi: "Kartoshka pyuresi", narxi: 16000 },
    { nomi: "Pomidorli salat", narxi: 14000 },
    { nomi: "Bodringli salat", narxi: 13000 },
    { nomi: "Qatiq", narxi: 12000 },
    { nomi: "Limonad", narxi: 7000 },
    { nomi: "Muzqaymoq", narxi: 15000 },
    { nomi: "Pancake", narxi: 16000 },
    { nomi: "Shokolad", narxi: 12000 },
    { nomi: "Murabbo", narxi: 10000 },
    { nomi: "Gazak", narxi: 8000 },
    { nomi: "Tandir non", narxi: 10000 },
    { nomi: "Shirin osh", narxi: 25000 },
  ];

  const [taomlar, setTaomlar] = useState(() => {
    const saqlangan = localStorage.getItem("taomlar");
    if (saqlangan) {
      try {
        const parsed = JSON.parse(saqlangan);
        return parsed.map((t) =>
          typeof t === "string" ? { nomi: t, narxi: 0 } : t
        );
      } catch {
        return boshlangichTaomlar;
      }
    }
    return boshlangichTaomlar;
  });

  const [yangiTaom, setYangiTaom] = useState("");
  const [yangiNarx, setYangiNarx] = useState("");

  useEffect(() => {
    localStorage.setItem("taomlar", JSON.stringify(taomlar));
  }, [taomlar]);

  const taomQoshish = () => {
    if (yangiTaom.trim() !== "" && yangiNarx.trim() !== "") {
      setTaomlar([
        { nomi: yangiTaom.trim(), narxi: parseInt(yangiNarx) },
        ...taomlar,
      ]);
      setYangiTaom("");
      setYangiNarx("");
    }
  };

  const taomOchirish = (taom) => {
    setTaomlar(taomlar.filter((t) => t !== taom));
  };

  const [ochiriladiganTaom, setOchiriladiganTaom] = useState(null);

  return (
    <div
      style={{
        padding: 20,
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
      }}
    >
      <Title level={3}>Taomlar ro'yhati</Title>

      <div style={{ marginTop: 20, display: "flex", gap: 10 }}>
        <Input
          className={styles.input}
          value={yangiTaom}
          onChange={(e) => setYangiTaom(e.target.value)}
          placeholder="Yangi taom nomi"
          style={{ width: 473 }}
        />
        <Input
          className={styles.input}
          value={yangiNarx}
          onChange={(e) => setYangiNarx(e.target.value)}
          placeholder="Narxi (so‘m)"
          style={{ width: 300 }}
          type="number"
        />
        <Button
          className={styles.inputBtn}
          type="primary"
          onClick={taomQoshish}
        >
          Qo‘shish
        </Button>
      </div>

      <div
        style={{
          marginTop: 20,
          display: "grid",
          gridTemplateColumns: "repeat(4, minmax(250px, 1fr))",
          gap: 12,

          maxHeight: "550px",
          overflowY: "auto",
          paddingRight: 6,
        }}
      >
        {taomlar.map((taom) => (
          <Card
            key={taom.id}
            className={styles.card}
            size="small"
            style={{
              borderRadius: 10,
              backgroundColor: "hsla(93, 44%, 55%, 0.442)",
            }}
            bodyStyle={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Text>
              {taom.nomi} – <b>{(taom.narxi || 0).toLocaleString()} so‘m</b>
            </Text>

            <Button
              className={styles.buttonDelete}
              onClick={() => setOchiriladiganTaom(taom)}
              style={{
                backgroundColor: "hsl(93, 44%, 55%)",
                color: "#fff",
                borderColor: "hsl(93, 44%, 55%)",
              }}
            >
              O‘chirish
            </Button>
          </Card>
        ))}
      </div>

      <Modal
        title="Ishonching komilmi?"
        open={!!ochiriladiganTaom}
        onCancel={() => setOchiriladiganTaom(null)}
        onOk={() => {
          taomOchirish(ochiriladiganTaom);
          setOchiriladiganTaom(null);
        }}
        okText="O‘chirish"
        cancelText="Bekor"
        okButtonProps={{ danger: true }}
      >
        <Text>
          <b>{ochiriladiganTaom?.nomi}</b> o‘chirilsinmi?
        </Text>
      </Modal>
    </div>
  );
}
