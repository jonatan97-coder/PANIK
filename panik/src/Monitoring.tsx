import React, { useState, useEffect } from 'react';
import mqtt from 'mqtt';

const Monitoring: React.FC = () => {
  const [burungStatus, setBurungStatus] = useState<string>('Memuat...');
  const [tikusStatus, setTikusStatus] = useState<string>('Memuat...');
  const [isConnected, setIsConnected] = useState<boolean>(false);

  const client = mqtt.connect('wss://broker.emqx.io:8084/mqtt');

  useEffect(() => {
    const saveToDB = async (type: string, status: string) => {
      try {
        await fetch('http://localhost:5000/api/sensor', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ type, status }),
        });
        console.log(`${type} data saved to MySQL`);
      } catch (error) {
        console.error('Error saving to MySQL:', error);
      }
    };

    client.on('connect', () => {
      setIsConnected(true);
      client.subscribe('sensor/burung', { qos: 0 });
      client.subscribe('sensor/tikus', { qos: 0 });
    });

    client.on('message', (topic, message) => {
      const payload = message.toString();
      if (topic === 'sensor/burung') {
        setBurungStatus(payload);
        saveToDB('burung', payload);
      } else if (topic === 'sensor/tikus') {
        setTikusStatus(payload);
        saveToDB('tikus', payload);
      }
    });

    return () => {
      client.end();
    };
  }, [client]);

  return (
    <div>
      <h2>Monitoring PANIK</h2>
      <p>Burung: {burungStatus}</p>
      <p>Tikus: {tikusStatus}</p>
      {!isConnected && <p>Menghubungkan ke broker MQTT...</p>}
      {isConnected && <p>Tersambung ke broker MQTT</p>}
    </div>
  );
};

export default Monitoring;
