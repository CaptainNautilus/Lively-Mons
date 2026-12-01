({
    onAllyBasePowerPriority: 22,
    onAllyBasePower(basePower, attacker, defender, move) {
      if (move.flags['sound']) {
        this.debug("Harmonic Backing boost");
        return this.chainModify(1.5);
      }
    },
    flags: {},
    name: "Harmonic Backing",
    rating: 3.5
})