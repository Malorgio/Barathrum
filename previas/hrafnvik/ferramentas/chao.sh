# pré-calcula o terreno em partes; uso: chao.sh pasta-dados
S=@HV@;rm -f $S/c?_?.f32
for k in 0,0,2 0,1,2 1,0,1 2,0,1 3,0,1 4,0,1 5,0,1; do D="$1/" O=$S K=$k $S/no $S/chao.mjs & done; wait
cat $S/c0_0.f32 $S/c0_1.f32 $S/c1_0.f32 $S/c2_0.f32 $S/c3_0.f32 $S/c4_0.f32 $S/c5_0.f32 > "$1/chao.bin"
