({
    onModifyTypePriority: -1,
    onModifyType(move, pokemon) {
      if (move.flags["sound"] && !pokemon.volatiles["dynamax"]) {
        move.type = "Rock";
      }
    },
    flags: {},
    name: "Lithophonic",
    rating: 1.5
})