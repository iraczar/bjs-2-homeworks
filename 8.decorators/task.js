// Задача № 1
function cachingDecoratorNew(func) {
	const MAX_CACHE_SIZE = 5; // кеш хранит не больше пяти значений
	const cache = []; // элементы вида { hash: "...", value: результат }

	function wrapper(...args) {
		// Хеш считаем от строки, чтобы разные аргументы не давали одинаковый хеш
		const hash = md5(JSON.stringify(args));
		const cachedItem = cache.find((item) => item.hash === hash);

		if (cachedItem !== undefined) {
			console.log("Из кеша: " + cachedItem.value);
			return "Из кеша: " + cachedItem.value;
		}

		const result = func(...args);
		cache.push({
			hash: hash,
			value: result
		});

		// Если элементов больше пяти, удаляем самый старый (первый в массиве)
		if (cache.length > MAX_CACHE_SIZE) {
			cache.shift();
		}

		console.log("Вычисляем: " + result);
		return "Вычисляем: " + result;
	}

	return wrapper;
}

// Задача № 2
function debounceDecoratorNew(func, delay) {
	let timeoutId = null; // null означает, что декоратор ещё ни разу не вызывался

	function wrapper(...args) {
		wrapper.allCount++; // считаем каждый вызов декорированной функции

		if (timeoutId === null) {
			// Самый первый вызов выполняем моментально
			func(...args);
			wrapper.count++;
		} else {
			// Не первый вызов: отменяем ранее запланированный запуск
			clearTimeout(timeoutId);
		}

		// Планируем отложенный запуск через delay миллисекунд
		timeoutId = setTimeout(() => {
			func(...args);
			wrapper.count++;
		}, delay);
	}

	wrapper.count = 0; // сколько раз реально выполнилась func
	wrapper.allCount = 0; // сколько раз вызвали декорированную функцию

	return wrapper;
}