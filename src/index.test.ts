
import { expect, test } from 'vitest';
import { concatNames } from './index';

test('should combine first and last name', () => {
    const result = concatNames("Arshia", "Eskandarian");

    // We expect the function to return the full string
    expect(result).toBe("Arshia Eskandarian");
});

test('should return only first name if last name is missing', () => {
    const result = concatNames("Arshia");

    // We expect just the first name
    expect(result).toBe("Arshia");
});