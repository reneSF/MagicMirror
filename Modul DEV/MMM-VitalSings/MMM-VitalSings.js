Module.register("MMM-VitalSigns", {
  defaults: {
    updateInterval: 5000 // 5 segundos
  },

  start() {
    this.temperature = "--";
    this.heartRate = "--";

    // Pedir datos al backend
    this.sendSocketNotification("GET_VITAL_SIGNS");

    // Repetir cada X segundos
    setInterval(() => {
      this.sendSocketNotification("GET_VITAL_SIGNS");
    }, this.config.updateInterval);
  },

  // Recibe datos del backend
  socketNotificationReceived(notification, payload) {
    if (notification === "VITAL_SIGNS_DATA") {
      this.temperature = payload.temperature;
      this.heartRate = payload.heartRate;
      this.updateDom();
    }
  },

  getDom() {
    const wrapper = document.createElement("div");
    wrapper.className = "vitals-container";

    wrapper.innerHTML = `
      <div class="vital-item">
        <span class="label">Temperatura:</span>
        <span class="value">${this.temperature} °C</span>
      </div>

      <div class="vital-item">
        <span class="label">Frecuencia cardíaca:</span>
        <span class="value">${this.heartRate} BPM</span>
      </div>
    `;

    return wrapper;
  },

  getStyles() {
    return ["MMM-VitalSigns.css"];
  }
});
