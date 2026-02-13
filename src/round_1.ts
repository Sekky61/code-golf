function fibonacci(n: number) {
  return n;
}

if (import.meta.vitest) {
  const { describe, expect, it } = import.meta.vitest;

  describe("fibonacci", () => {
    it("Returns one", () => {
      expect(fibonacci(0)).to.equal(0)
    });

    it("Returns two", () => {
      expect(fibonacci(1)).to.equal(1)
    });
  });
}
