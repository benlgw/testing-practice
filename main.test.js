import {
	analyzeArray,
	caesarCipher,
	calculator,
	capitalize,
	reverseString,
} from "./main.js";

test("Capitalize string 'test'", () => {
	expect(capitalize("test")).toBe("Test");
});

test("Does not capitalize both strings 'test test'", () => {
	expect(capitalize("test test")).toBe("Test test");
});

test("Reverse string 'test'", () => {
	expect(reverseString("test")).toBe("tset");
});

test("Reverse multiple strings correctly", () => {
	expect(reverseString("test test")).toBe("tset tset");
});

test("Has add function", () => {
	expect(calculator.add()).toBeDefined();
});

test("Adds 1 + 1 to equal 2", () => {
	expect(calculator.add(1, 1)).toBe(2);
});

test("Adds 987654321 + 123456789", () => {
	expect(calculator.add(987654321, 123456789)).toBe(1111111110);
});

test("Has subtract function", () => {
	expect(calculator.subtract()).toBeDefined();
});

test("Subtracts 1 from 1", () => {
	expect(calculator.subtract(1, 1)).toBe(0);
});

test("Has divide function", () => {
	expect(calculator.divide()).toBeDefined();
});

test("Divides 4 by 2", () => {
	expect(calculator.divide(4, 2)).toBe(2);
});

test("Has multiply function", () => {
	expect(calculator.multiply()).toBeDefined();
});

test("Multiplies 2 and 10", () => {
	expect(calculator.multiply(2, 10)).toBe(20);
});

test("Cipher returns same value on key 0", () => {
	expect(caesarCipher("abc", 0)).toBe("abc");
});

test("Cipher keeps capitalization", () => {
	expect(caesarCipher("ABC", 0)).toBe("ABC");
});

test("Cipher shifts 3 with key 3", () => {
	expect(caesarCipher("abc", 3)).toBe("def");
});

test("Cipher shifts capitals", () => {
	expect(caesarCipher("ABC", 3)).toBe("DEF");
});

test("Cipher wraps at end of alphabet", () => {
	expect(caesarCipher("xyz", 3)).toBe("ABC");
});

test("Cipher wraps backwards", () => {
	expect(caesarCipher("abc", -3)).toBe("XYZ");
});

test("Preserves punction", () => {
	expect(caesarCipher("a,b,c", 3)).toBe("d,e,f");
});

test("Has average property", () => {
	expect(analyzeArray([])).toHaveProperty("average");
});

test("test average of 1 returns average of 1", () => {
	expect(analyzeArray([1, 1, 1, 1]).average).toBe(1);
});

test("test decimal average", () => {
	expect(analyzeArray([1, 2]).average).toBe(1.5);
});

test("Has min property", () => {
	expect(analyzeArray([])).toHaveProperty("min");
});

test("Test min value of 1 return 1", () => {
	expect(analyzeArray([1, 2, 3, 4, 5]).min).toBe(1);
});

test("Test negative min value", () => {
	expect(analyzeArray([1, 2, -3]).min).toBe(-3);
});

test("Has max property", () => {
	expect(analyzeArray([])).toHaveProperty("max");
});

test("Test max value of 1 return 1", () => {
	expect(analyzeArray([0, 0, 0, 1]).max).toBe(1);
});

test("Test negative max value", () => {
	expect(analyzeArray([-1, -2, -3]).max).toBe(-1);
});

test("Has length property", () => {
	expect(analyzeArray([])).toHaveProperty("length");
});

test("length returns 1 on length 1", () => {
	expect(analyzeArray([0]).length).toBe(1);
});

test("length 10 on length 10", () => {
	expect(analyzeArray([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]).length).toBe(10);
});

test("length returns 0 on no length", () => {
	expect(analyzeArray([]).length).toBe(0);
});
