import * as userService from "../../src/service/user.service";
import User from "../../src/models/User";

// Mock the User model to prevent actual database connections
jest.mock("../../src/models/User");

describe("User Service Unit Tests", () => {
  
  afterEach(() => {
    jest.clearAllMocks(); 
  });

  it("should be defined", () => {
    expect(userService.getUsers).toBeDefined();
  });

  it("should call User.find() without arguments when no ID is provided", async () => {
    // Arrange
    const mockUsers = [{ name: "Test User" }];
    User.find.mockResolvedValue(mockUsers);

    // Act
    const result = await userService.getUsers();

    // Assert
    expect(User.find).toHaveBeenCalledWith();
    expect(result).toEqual(mockUsers);
  });

  it("should call User.find() with a specific ID when one is provided", async () => {
    // Arrange
    const mockId = "abc-123";
    const mockUser = [{ id: mockId, name: "Specific User" }];
    User.find.mockResolvedValue(mockUser);

    // Act
    const result = await userService.getUsers(mockId);

    // Assert
    expect(User.find).toHaveBeenCalledWith({ id: mockId });
    expect(result).toEqual(mockUser);
  });
});