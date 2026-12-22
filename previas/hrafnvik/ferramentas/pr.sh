S=@HV@
for f in kit cidade planta; do [ -f $f.js ] && sed "s#'../../../three.module.js'#'./three.mjs'#;s#'./kit.js'#'./kit.mjs'#;s#'./planta.js'#'./planta.mjs'#" $f.js > $S/$f.mjs; done
