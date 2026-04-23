import React, { useState, useEffect } from "react";
import mqtt from "mqtt";

const Kontrol: React.FC = () => {
  const [mqttClient, setMqttClient] = useState<mqtt.MqttClient | null>(null);
  const [burungSensors, setBurungSensors] = useState<boolean[]>(() => {
    const savedBurung = localStorage.getItem("burungSensors");
    return savedBurung ? JSON.parse(savedBurung) : [true, true, true];
  });
  const [tikusSensors, setTikusSensors] = useState<boolean[]>(() => {
    const savedTikus = localStorage.getItem("tikusSensors");
    return savedTikus ? JSON.parse(savedTikus) : [true, true, true];
  });

  const mqttBrokerUrl = "ws://broker.emqx.io:8083/mqtt";

  useEffect(() => {
    // Inisialisasi koneksi MQTT
    const client = mqtt.connect(mqttBrokerUrl);

    client.on("connect", () => {
      console.log("Connected to MQTT broker");
      setMqttClient(client);
    });

    client.on("error", (err) => {
      console.error("MQTT connection error:", err);
    });

    return () => {
      if (client) client.end();
    };
  }, []);

  useEffect(() => {
    // Simpan status sensor ke localStorage setiap kali berubah
    localStorage.setItem("burungSensors", JSON.stringify(burungSensors));
    localStorage.setItem("tikusSensors", JSON.stringify(tikusSensors));
  }, [burungSensors, tikusSensors]);

  const sendCommand = (topic: string, message: string) => {
    if (mqttClient && mqttClient.connected) {
      mqttClient.publish(topic, message, { qos: 2 }, (err) => {
        if (err) {
          console.error(`Failed to send message to ${topic}:`, err);
          alert("Gagal mengirim pesan, cek koneksi MQTT!");
        } else {
          console.log(`Message \"${message}\" sent to topic \"${topic}\"`);
          alert(`Pesan terkirim: ${message} ke topik ${topic}`);
        }
      });
    } else {
      alert("MQTT client not connected!");
    }
  };

  const toggleSensor = (
    sensorType: "burung" | "tikus",
    index: number,
    status: boolean
  ) => {
    const topic = `kontrol/${sensorType}/${index + 1}`;
    const message = status ? "ON" : "OFF";

    if (sensorType === "burung") {
      const updatedBurungSensors = [...burungSensors];
      updatedBurungSensors[index] = status;
      setBurungSensors(updatedBurungSensors);
    } else if (sensorType === "tikus") {
      const updatedTikusSensors = [...tikusSensors];
      updatedTikusSensors[index] = status;
      setTikusSensors(updatedTikusSensors);
    }

    sendCommand(topic, message);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Kontrol Sensor Burung dan Tikus</h1>

      <div style={{ marginBottom: "20px" }}>
        <h2>Sensor Burung</h2>
        {burungSensors.map((status, index) => (
          <div key={index} style={{ marginBottom: "10px" }}>
            <span>Sensor Burung {index + 1}</span>
            <button
              onClick={() => toggleSensor("burung", index, !status)}
              style={{
                marginLeft: "10px",
                padding: "5px 10px",
                backgroundColor: status ? "green" : "red",
                color: "white",
                border: "none",
                cursor: "pointer",
              }}
            >
              {status ? "Matikan" : "Hidupkan"}
            </button>
          </div>
        ))}
      </div>

      <div>
        <h2>Sensor Tikus</h2>
        {tikusSensors.map((status, index) => (
          <div key={index} style={{ marginBottom: "10px" }}>
            <span>Sensor Tikus {index + 1}</span>
            <button
              onClick={() => toggleSensor("tikus", index, !status)}
              style={{
                marginLeft: "10px",
                padding: "5px 10px",
                backgroundColor: status ? "green" : "red",
                color: "white",
                border: "none",
                cursor: "pointer",
              }}
            >
              {status ? "Matikan" : "Hidupkan"}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Kontrol;
