const NodeHelper = require("node_helper");

module.exports = NodeHelper.create({
  start() {
    console.log("🩺 [MMM-VitalSigns] Backend iniciado");
  },

  socketNotificationReceived(notification, payload) {
    if (notification === "GET_VITAL_SIGNS") {
      // Datos simulados (se sustituirán por sensores reales)
      const fakeTemp = (36 + Math.random()).toFixed(2);
      const fakeHeart = Math.floor(60 + Math.random() * 40);

      this.sendSocketNotification("VITAL_SIGNS_DATA", {
        temperature: fakeTemp,
        heartRate: fakeHeart
      });
    }
  }
});
