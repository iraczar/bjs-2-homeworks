class AlarmClock {
	constructor() {
		// Коллекция звонков: каждый звонок это объект { callback, time, canCall }
		this.alarmCollection = [];
		// Id таймера, пока будильник не запущен, значения нет (null)
		this.intervalId = null;
	}

	// Добавляет новый звонок: time в формате "HH:MM", callback это функция
	addClock(time, callback) {
		if (!time || !callback) {
			throw new Error('Отсутствуют обязательные аргументы');
		}

		// Проверка: уже есть звонок на это же время?
		const hasSameTime = this.alarmCollection.some((clock) => clock.time === time);
		if (hasSameTime) {
			console.warn('Уже присутствует звонок на это же время');
		}

		// Звонок добавляется в любом случае, canCall=true значит "может сработать"
		this.alarmCollection.push({
			callback: callback,
			time: time,
			canCall: true
		});
	}

	// Удаляет все звонки с указанным временем
	removeClock(time) {
		this.alarmCollection = this.alarmCollection.filter((clock) => clock.time !== time);
	}

	// Возвращает текущее время в формате "HH:MM" (с ведущими нулями)
	getCurrentFormattedTime() {
		const now = new Date();
		const hours = String(now.getHours()).padStart(2, '0');
		const minutes = String(now.getMinutes()).padStart(2, '0');
		return `${hours}:${minutes}`;
	}

	// Запускает будильник: раз в секунду проверяет все звонки
	start() {
		// Если интервал уже создан, второй не создаём
		if (this.intervalId !== null && this.intervalId !== undefined) {
			return;
		}

		this.intervalId = setInterval(() => {
			const currentTime = this.getCurrentFormattedTime();

			this.alarmCollection.forEach((clock) => {
				if (clock.time === currentTime && clock.canCall === true) {
					clock.canCall = false; // чтобы звонок не повторялся каждую секунду этой минуты
					clock.callback();
				}
			});
		}, 1000);
	}

	// Останавливает будильник
	stop() {
		clearInterval(this.intervalId);
		this.intervalId = null;
	}

	// Снова разрешает срабатывание всех звонков
	resetAllCalls() {
		this.alarmCollection.forEach((clock) => {
			clock.canCall = true;
		});
	}

	// Останавливает будильник и удаляет все звонки
	clearAlarms() {
		this.stop();
		this.alarmCollection = [];
	}
}