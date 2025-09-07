class Hero
{
	constructor(name,sex,exp){
		this.name = name;
		this.sex = sex;
		this.xp = exp;
	};
	addExperience(exp){
		if( exp >= 0 )
			this.xp += exp;
	}
	getHeroClass(){
		console.log(`O Heroi de nome **{${this.name}}** está no nível de **{${classifica(this.xp)}}**`);
	}
};
function classifica(exp){
	if(exp<1001)
		return "Ferro"
	if(exp<2001)
		return "Bronze"
	if(exp<5001)
		return "Prata"
	if(exp<7001)
		return "Ouro"
	if(exp<8001)
		return "Platina"
	if(exp<9001)
		return "Ascendente"
	if(exp<10000)
		return "Imortal"
	return "Radiante"
}
let iniciante = new Hero("Newbie","M",20);
iniciante.getHeroClass();
iniciante.addExperience(1000);
iniciante.getHeroClass();
iniciante.addExperience(1000);
iniciante.getHeroClass();
iniciante.addExperience(3000);
iniciante.getHeroClass();
iniciante.addExperience(2000);
iniciante.getHeroClass();
iniciante.addExperience(1000);
iniciante.getHeroClass();
iniciante.addExperience(1000);
iniciante.getHeroClass();
iniciante.addExperience(1000);
iniciante.getHeroClass();
