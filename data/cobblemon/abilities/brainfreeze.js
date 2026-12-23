({
	onModifyMovePriority: -1,
	onModifyMove(move, pokemon, target) {
		if (move.category !== "Status" && move.type === 'Ice') {
			this.debug('Adding Brain Freeze Spa drop');
			if (!move.secondaries) move.secondaries = [];
			move.secondaries.push({
				chance: 30,
				boosts: {
					spa: -1,
				},
			});
		}

		if (!target || move.category === 'Status' || move.type !== 'Ice' || !target.hasType('Psychic')) return;
		move.onEffectiveness = function(typeMod, target, type, move) {
   			return typeMod + 1;
  		};
	},
	flags: {},
	name: "Brain Freeze",
	rating: 3.5
})