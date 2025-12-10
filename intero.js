class CameraA {
  constructor(location) {
    this.location = location;
  }
  detect() {
    return `Une activité a été détécté, lieu : ${this.location}`;
  }
}

class TemperatureSensorA {
  constructor(location, threshold) {
    this.location = location;
    this.threshold = threshold;
  }
  detect() {
    return `Température inhabiituelle, lieu : ${this.location}`;
  }
}

class MotionSensorA {
  constructor(location) {
    this.location = location;
  }
  detect() {
    return `Mouvement detecté, lieu : ${this.location}`;
  }
}

class ThermalSensorB {
  constructor(position) {
    this.position = position;
  }
  scanHeatSignature() {
    return {
      sensor: `Thermal-${this.position}`,
      detection: "thermal",
      date: new Date().toISOString(),
    };
  }
}

class ThermalSensorBAdapter {
  constructor(thermalSensorBInstance) {
    this.thermalSensor = thermalSensorBInstance;
  }
  detect() {
    const data = this.thermalSensor.scanHeatSignature();
    return `${data.sensor} a detecté l'activité suivante : ${data.detection} à ${this.thermalSensor.position} le ${data.date}`;
  }
}

class EmailNotification {
  constructor(address) {
    this.address = address;
  }
  notify(message) {
    console.log(`email envoyé à : ${this.address} ${message}`);
  }
}

class LogNotification {
  constructor(target) {
    this.target = target;
  }
  notify(message) {
    console.log(`${this.target} ${message}`);
  }
}

class DiscordNotification {
  constructor(channel) {
    this.channel = channel;
  }
  notify(message) {
    console.log(`message discord envoyé à : ${this.channel} ${message}`);
  }
}

class Salle {
  constructor(name) {
    this.name = name;
    this.sensors = [];
    this.notifications = [];
  }
  addSensor(sensor) {
    this.sensors.push(sensor);
  }
  addNotification(notification) {
    this.notifications.push(notification);
  }
  checkSensors() {
    this.sensors.forEach((sensor) => {
      const alert = sensor.detect();
      this.notifications.forEach((notification) => {
        notification.notify(`${this.name}: ${alert}`);
      });
    });
  }
}

const cameraSalle1 = new CameraA("Salle1");
const tempSalle2 = new TemperatureSensorA("Salle2", 28);
const motionSalle3 = new MotionSensorA("Salle3");
const thermalSalle4 = new ThermalSensorB("Salle4");
const thermalAdapter = new ThermalSensorBAdapter(thermalSalle4);
const emailNotification = new EmailNotification("security@example.com");
const logNotification = new LogNotification("security.log");
const discordNotification = new DiscordNotification("#alerts");

const Salle1 = new Salle("Salle1");
Salle1.addSensor(cameraSalle1);
Salle1.addSensor(motionSalle3);
Salle1.addNotification(emailNotification);
Salle1.addNotification(logNotification);

const Salle4 = new Salle("Salle4");
Salle4.addSensor(thermalAdapter);
Salle4.addNotification(logNotification);
Salle4.addNotification(discordNotification);

const Salle2 = new Salle("Salle2");
Salle2.addSensor(tempSalle2);
Salle2.addNotification(emailNotification);
Salle2.addNotification(discordNotification);
Salle1.checkSensors();
Salle4.checkSensors();
Salle2.checkSensors();
