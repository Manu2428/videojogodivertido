const C3 = self.C3;
self.C3_GetObjectRefTable = function () {
	return [
		C3.Plugins.Sprite,
		C3.Behaviors.Platform,
		C3.Behaviors.solid,
		C3.Behaviors.Sin,
		C3.Plugins.Text,
		C3.Behaviors.Anchor,
		C3.Plugins.Sprite.Cnds.OnCollision,
		C3.Plugins.Sprite.Acts.Destroy,
		C3.Plugins.System.Acts.AddVar,
		C3.Plugins.Text.Acts.SetText,
		C3.Plugins.Text.Acts.SetVisible,
		C3.Plugins.System.Acts.Wait,
		C3.Plugins.System.Acts.ResetGlobals,
		C3.Plugins.System.Acts.RestartLayout,
		C3.Plugins.System.Cnds.CompareVar
	];
};
self.C3_JsPropNameTable = [
	{Plataforma: 0},
	{Sprite2: 0},
	{limbo: 0},
	{Sólido: 0},
	{plataformafixa1: 0},
	{Senóide: 0},
	{plataforma_movel: 0},
	{Âncora: 0},
	{parabens: 0},
	{Derrota: 0},
	{bobao: 0},
	{martelo: 0},
	{pontos: 0},
	{contagemdepontos: 0}
];

self.InstanceType = {
	Sprite2: class extends self.ISpriteInstance {},
	limbo: class extends self.ISpriteInstance {},
	plataformafixa1: class extends self.ISpriteInstance {},
	plataforma_movel: class extends self.ISpriteInstance {},
	parabens: class extends self.ITextInstance {},
	Derrota: class extends self.ITextInstance {},
	bobao: class extends self.ISpriteInstance {},
	martelo: class extends self.ISpriteInstance {},
	pontos: class extends self.ITextInstance {}
}