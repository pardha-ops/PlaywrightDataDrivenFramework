import { faker } from "@faker-js/faker";
import { LoginTestData } from "../types";

/**
 * Creates a single login test data object.
 * Defaults to valid admin credentials.
 * Pass overrides to change specific fields only.
 */
export function createLoginData(
  overrides?: Partial<LoginTestData>,
): LoginTestData {
  return {
    scenario: "valid admin credentials",
    username: "Admin",
    password: "admin123",
    expectSuccess: true,
    ...overrides,
  };
}

/**
 * Creates the standard login test dataset covering
 * valid, invalid username, invalid password, and empty username scenarios.
 */
export function createLoginDataSet(): LoginTestData[] {
  return [
    createLoginData({
      scenario: "valid admin credentials",
      username: "Admin",
      password: "admin123",
      expectSuccess: true,
    }),
    createLoginData({
      scenario: "invalid username",
      username: faker.internet.username(),
      expectSuccess: false,
      errorMessage: "Invalid credentials",
    }),
    createLoginData({
      scenario: "invalid password",
      password: faker.internet.password(),
      expectSuccess: false,
      errorMessage: "Invalid credentials",
    }),
    createLoginData({
      scenario: "empty username",
      username: "",
      expectSuccess: false,
      errorMessage: "Invalid credentials",
    }),
  ];
}
