export function capitalize(string) {
	return string[0].toUpperCase() + string.slice(1);
}

export function reverseString(string) {
	return string.split("").reverse().join("");
}

export const calculator = {
	add(a, b) {
		return a + b;
	},

	subtract(a, b) {
		return a - b;
	},

	divide(a, b) {
		return a / b;
	},

	multiply(a, b) {
		return a * b;
	},
};

export function caesarCipher(string, key) {
	const letters = string.split("");
	const charCodes = letters.map((letter) => {
		return isLetter(letter) ? letter.charCodeAt(0) : letter;
	});
	const cipherCodes = charCodes.map((code) => {
		let newCode;
		isNumber(code) ? (newCode = code + +key) : (newCode = code);
		return newCode < 65 && isNumber(newCode)
			? newCode + 58
			: newCode > 90 && newCode < 97 && isNumber(newCode) && newCode > code
				? newCode + 6
				: newCode > 90 && newCode < 97 && isNumber(newCode) && newCode < code
					? newCode - 6
					: newCode > 122 && isNumber(newCode)
						? newCode - 58
						: newCode;
	});
	const cipherText = cipherCodes
		.map((code) => {
			return isNumber(code) ? String.fromCharCode(code) : code;
		})
		.join("");
	return cipherText;
}

function isLetter(string) {
	return /^\p{L}$/u.test(string);
}

function isNumber(string) {
	return typeof string === "number";
}

export function analyzeArray(array) {
	return {
		average: array.reduce((prev, curr) => prev + curr, 0) / array.length,
		min: Math.min(...array),
		max: Math.max(...array),
		length: array.length,
	};
}
