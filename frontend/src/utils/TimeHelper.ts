let taskRunOnceTimestamp: { [key: string]: any } = {};

class TimeHelper {
	lastCalled = 0;
	state = {
		runOnceInTimestamp: 0,
	}

	waitDelay = (miliseconds: number) => new Promise((resolve) => {
		setTimeout(() => {
			resolve(true);
		}, miliseconds);
	});

	runOnceIn = (id = 'null', miliseconds: number) => (func: any) => {
		let newTimestamp = new Date().getTime();
		if (!taskRunOnceTimestamp[id] || newTimestamp - taskRunOnceTimestamp[id] > miliseconds) {
			taskRunOnceTimestamp[id] = newTimestamp;
			if (typeof func === 'function') return func();
		}
	}

	throttle = (func, time = 2000) => {
		return () => {
			const now = Date.now();
			if (now - this.lastCalled > time) {
				func();
				this.lastCalled = now;
			}
		}
	}
}

export default new TimeHelper();
