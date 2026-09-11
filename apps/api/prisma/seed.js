/**
 * Seed entry point. Wilaya/commune reference data will be loaded in a later task.
 */
async function main() {
  // Intentionally empty for the foundation phase.
}

main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error(error);
    process.exit(1);
  });
