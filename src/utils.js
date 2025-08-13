export function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

let stepResolve = null;

export async function waitForStep(isAuto) {
    const delayTime = parseInt(document.getElementById('speed-slider').value);
    if (isAuto) {
        return delay(delayTime);
    } else {
        return new Promise(resolve => {
            stepResolve = resolve;
        });
    }
}

export function triggerNextStep() {
    if (stepResolve) {
        const resolve = stepResolve;
        stepResolve = null;
        resolve();
    }
}

export function updateExplanation(message) {
    document.getElementById('step-explanation').innerText = `Step: ${message}`;
}

export function showError(message) {
    alert(`Error: ${message}`);
    document.getElementById('results').innerText = `Error: ${message}`;
}