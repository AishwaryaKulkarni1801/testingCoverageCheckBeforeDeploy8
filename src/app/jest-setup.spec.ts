// Simple test to verify Jest setup is working
describe('Jest Setup Verification', () => {
  it('should be able to use Jest matchers', () => {
    expect(true).toBe(true);
    expect([1, 2, 3]).toContain(2);
    expect({ name: 'Jest', version: '29' }).toHaveProperty('name', 'Jest');
  });

  it('should support async testing', async () => {
    const asyncValue = await Promise.resolve('Jest works!');
    expect(asyncValue).toBe('Jest works!');
  });

  it('should support mocking', () => {
    const mockFn = jest.fn();
    mockFn('test');
    expect(mockFn).toHaveBeenCalledWith('test');
  });
});