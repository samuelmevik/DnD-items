import { createServer } from "vite";

async function runAllTests() {
  console.log("🧪 Running unit test suite...");
  const server = await createServer({
    server: { middlewareMode: true },
    appType: "custom",
  });

  try {
    const urlStateTest = await server.ssrLoadModule("./src/lib/urlState.test.ts");
    urlStateTest.runUrlStateTests();
    console.log("  ✓ urlState tests passed");

    const nlpFilterParserTest = await server.ssrLoadModule("./src/lib/filters/nlpFilterParser.test.ts");
    nlpFilterParserTest.runNlpFilterParserTests();
    console.log("  ✓ nlpFilterParser tests passed");

    console.log("🎉 All unit tests passed successfully!");
  } finally {
    await server.close();
  }
}

runAllTests().catch((err) => {
  console.error("❌ Test failed:", err);
  process.exit(1);
});
