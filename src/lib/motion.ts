// Folgt zuerst der Systemeinstellung (prefers-reduced-motion), Besucher können sie umschalten.
// data-lite: schwache Geräte oder Datensparmodus bekommen weniger Effekte.
export const motionKey = "motion";
export const motionScript = `(function(d){try{var s=localStorage.getItem("${motionKey}");d.dataset.motion=s||(matchMedia("(prefers-reduced-motion: reduce)").matches?"off":"on")}catch(e){d.dataset.motion="off"}if((navigator.hardwareConcurrency||8)<=4||(navigator.connection&&navigator.connection.saveData))d.dataset.lite="1"})(document.documentElement)`;
