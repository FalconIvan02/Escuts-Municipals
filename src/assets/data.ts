export interface Municipality {
  name: string;
  comarca: string;
  file: string;
}

export interface Municipality {
  name: string
  comarca: string
  file: string
  lat: number
  lng: number
  wikipedia: string  // slug en Wikipedia español
}
export const MUNICIPALITIES: Municipality[] = [
  { name: 'Barcelona',               comarca: 'Barcelonès',         file: 'Coat_of_Arms_of_Barcelona.svg',                            lat: 41.3851, lng: 2.1734,  wikipedia: 'Barcelona' },
  { name: 'Badalona',                comarca: 'Barcelonès',         file: 'Escut_de_Badalona.svg',                                     lat: 41.4469, lng: 2.2450,  wikipedia: 'Badalona' },
  { name: "L'Hospitalet de Llobregat", comarca: 'Barcelonès',       file: 'Escut_de_L%27Hospitalet_de_Llobregat.svg',                 lat: 41.3598, lng: 2.1000,  wikipedia: "L%27Hospitalet_de_Llobregat" },
  { name: 'Santa Coloma de Gramenet', comarca: 'Barcelonès',        file: 'Escut_de_Santa_Coloma_de_Gramenet.svg',                    lat: 41.4511, lng: 2.2086,  wikipedia: 'Santa_Coloma_de_Gramenet' },
  { name: 'Sant Adrià de Besòs',     comarca: 'Barcelonès',         file: 'Escut_de_Sant_Adri%C3%A0_de_Bes%C3%B2s.svg',              lat: 41.4206, lng: 2.2283,  wikipedia: 'Sant_Adrià_de_Besòs' },

  { name: 'Sabadell',                comarca: 'Vallès Occidental',  file: 'Escut_de_Sabadell.svg',                                     lat: 41.5432, lng: 2.1094,  wikipedia: 'Sabadell' },
  { name: 'Terrassa',                comarca: 'Vallès Occidental',  file: 'Escut_de_Terrassa.svg',                                     lat: 41.5632, lng: 2.0089,  wikipedia: 'Terrassa' },
  { name: 'Rubí',                    comarca: 'Vallès Occidental',  file: 'Escut_de_Rub%C3%AD.svg',                                    lat: 41.4928, lng: 2.0326,  wikipedia: 'Rubí' },
  { name: 'Cerdanyola del Vallès',   comarca: 'Vallès Occidental',  file: 'Escut_de_Cerdanyola_del_Vall%C3%A8s.svg',                  lat: 41.4907, lng: 2.1400,  wikipedia: 'Cerdanyola_del_Vallès' },
  { name: 'Sant Cugat del Vallès',   comarca: 'Vallès Occidental',  file: 'Escut_de_Sant_Cugat_del_Vall%C3%A8s.svg',                  lat: 41.4728, lng: 2.0836,  wikipedia: 'Sant_Cugat_del_Vallès' },
  { name: 'Montcada i Reixac',       comarca: 'Vallès Occidental',  file: 'Escut_de_Montcada_i_Reixac.svg',                           lat: 41.4833, lng: 2.1833,  wikipedia: 'Montcada_y_Reixac' },
  { name: 'Ripollet',                comarca: 'Vallès Occidental',  file: 'COA_of_Ripollet.svg',                                       lat: 41.4944, lng: 2.1569,  wikipedia: 'Ripollet' },
  { name: "Barberà del Vallès",      comarca: 'Vallès Occidental',  file: 'Escut_de_Barber%C3%A0_del_Vall%C3%A8s.svg',               lat: 41.5167, lng: 2.1333,  wikipedia: 'Barberà_del_Vallès' },

  { name: 'Granollers',              comarca: 'Vallès Oriental',    file: 'Escut_de_Granollers.svg',                                   lat: 41.6079, lng: 2.2868,  wikipedia: 'Granollers' },
  { name: 'Mollet del Vallès',       comarca: 'Vallès Oriental',    file: 'Escut_de_Mollet_del_Vall%C3%A8s.svg',                      lat: 41.5381, lng: 2.2117,  wikipedia: 'Mollet_del_Vallès' },
  { name: 'Cardedeu',                comarca: 'Vallès Oriental',    file: 'Escut_de_Cardedeu.svg',                                     lat: 41.6378, lng: 2.3564,  wikipedia: 'Cardedeu' },
  { name: 'Parets del Vallès',       comarca: 'Vallès Oriental',    file: 'Escut_de_Parets_del_Vall%C3%A8s.svg',                      lat: 41.5678, lng: 2.2333,  wikipedia: 'Parets_del_Vallès' },
  { name: 'Caldes de Montbui',       comarca: 'Vallès Oriental',    file: 'Escut_de_Caldes_de_Montbui.svg',                           lat: 41.6294, lng: 2.1664,  wikipedia: 'Caldes_de_Montbui' },

  { name: 'Cornellà de Llobregat',   comarca: 'Baix Llobregat',     file: 'Escut_de_Cornell%C3%A0_de_Llobregat.svg',                  lat: 41.3536, lng: 2.0742,  wikipedia: 'Cornellà_de_Llobregat' },
  { name: 'El Prat de Llobregat',    comarca: 'Baix Llobregat',     file: 'Escut_del_Prat_de_Llobregat.svg',                          lat: 41.3253, lng: 2.0931,  wikipedia: 'El_Prat_de_Llobregat' },
  { name: 'Esplugues de Llobregat',  comarca: 'Baix Llobregat',     file: 'Spain.Esplugues.de.Llobregat.Escudo.Oficial.svg',          lat: 41.3769, lng: 2.0875,  wikipedia: 'Esplugues_de_Llobregat' },
  { name: 'Gavà',                    comarca: 'Baix Llobregat',     file: 'Escut_de_Gav%C3%A0.svg',                                    lat: 41.3022, lng: 2.0022,  wikipedia: 'Gavà' },
  { name: 'Viladecans',              comarca: 'Baix Llobregat',     file: 'Escut_de_Viladecans.svg',                                   lat: 41.3147, lng: 2.0353,  wikipedia: 'Viladecans' },
  { name: 'Sant Boi de Llobregat',   comarca: 'Baix Llobregat',     file: 'Escut_de_Sant_Boi_de_Llobregat.svg',                       lat: 41.3436, lng: 2.0408,  wikipedia: 'Sant_Boi_de_Llobregat' },
  { name: 'Castelldefels',           comarca: 'Baix Llobregat',     file: 'Escut_de_Castelldefels.svg',                               lat: 41.2797, lng: 1.9761,  wikipedia: 'Castelldefels' },
  { name: 'Molins de Rei',           comarca: 'Baix Llobregat',     file: 'Escut_de_Molins_de_Rei.svg',                               lat: 41.4117, lng: 2.0156,  wikipedia: 'Molins_de_Rei' },
  { name: 'Martorell',               comarca: 'Baix Llobregat',     file: 'Escut_de_Martorell.svg',                                   lat: 41.4733, lng: 1.9314,  wikipedia: 'Martorell' },
  { name: 'Olesa de Montserrat',     comarca: 'Baix Llobregat',     file: 'Escut_d%27Olesa_de_Montserrat.svg',                        lat: 41.5261, lng: 1.8958,  wikipedia: 'Olesa_de_Montserrat' },
  { name: 'Abrera',                  comarca: 'Baix Llobregat',     file: 'Escudo_de_Abrera_(Barcelona).svg',                         lat: 41.5178, lng: 1.9019,  wikipedia: 'Abrera' },
  { name: 'Sant Vicenç dels Horts',  comarca: 'Baix Llobregat',     file: 'Escut_de_Sant_Vicen%C3%A7_dels_Horts.svg',                 lat: 41.3947, lng: 2.0083,  wikipedia: 'Sant_Vicenç_dels_Horts' },

  { name: 'Mataró',                  comarca: 'Maresme',            file: 'Escut_de_Matar%C3%B3.svg',                                 lat: 41.5381, lng: 2.4453,  wikipedia: 'Mataró' },
  { name: 'Vilassar de Mar',         comarca: 'Maresme',            file: 'Escut_de_Vilassar_de_Mar.svg',                             lat: 41.5019, lng: 2.3864,  wikipedia: 'Vilassar_de_Mar' },
  { name: 'El Masnou',               comarca: 'Maresme',            file: 'Escut_del_Masnou.svg',                                     lat: 41.4742, lng: 2.3178,  wikipedia: 'El_Masnou' },
  { name: 'Arenys de Mar',           comarca: 'Maresme',            file: 'Escut_d%27Arenys_de_Mar.svg',                              lat: 41.5814, lng: 2.5494,  wikipedia: 'Arenys_de_Mar' },
  { name: 'Calella',                 comarca: 'Maresme',            file: 'Escut_de_Calella.svg',                                     lat: 41.6144, lng: 2.6578,  wikipedia: 'Calella' },

  { name: 'Manresa',                 comarca: 'Bages',              file: 'Escut_de_Manresa.svg',                                     lat: 41.7283, lng: 1.8261,  wikipedia: 'Manresa' },
  { name: 'Igualada',                comarca: 'Anoia',              file: 'Escut_igualada_no_oficial.svg',                            lat: 41.5794, lng: 1.6194,  wikipedia: 'Igualada' },

  { name: 'Vic',                     comarca: 'Osona',              file: 'Escut_de_Vic.svg',                                         lat: 41.9306, lng: 2.2544,  wikipedia: 'Vic' },

  { name: 'Torelló',                 comarca: 'Osona',              file: 'Escut_de_Torrelameu.svg',                               lat: 42.0483, lng: 2.2639,  wikipedia: 'Torelló' },

  { name: 'Perafita',                comarca: 'Osona',              file: 'Escudo_de_Perafita_(Barcelona).svg',                       lat: 41.9842, lng: 2.1553,  wikipedia: 'Perafita_(Barcelona)' },

  { name: 'Berga',                   comarca: 'Berguedà',           file: 'Escut_de_Berga.svg',                                       lat: 42.0994, lng: 1.8444,  wikipedia: 'Berga' },

  { name: 'Sitges',                  comarca: 'Garraf',             file: 'Escut_de_Sitges.svg',                                      lat: 41.2369, lng: 1.8050,  wikipedia: 'Sitges' },
  { name: 'Vilanova i la Geltrú',    comarca: 'Garraf',             file: 'Escut_de_Vilanova_i_la_Geltr%C3%BA.svg',                   lat: 41.2244, lng: 1.7258,  wikipedia: 'Vilanova_y_la_Geltrú' },

  { name: 'Vilafranca del Penedès',  comarca: 'Alt Penedès',        file: 'Escut_de_Vilafranca_del_Pened%C3%A8s.svg',                 lat: 41.3456, lng: 1.7003,  wikipedia: 'Vilafranca_del_Penedès' },

  { name: 'Solsona',                 comarca: 'Solsonès',           file: 'Escut_de_Solsona.svg',                                     lat: 41.9994, lng: 1.5200,  wikipedia: 'Solsona' },

  // Agregados porque aparecen en tu nueva lista
  { name: 'La Llagosta',             comarca: 'Vallès Oriental',    file: 'Escut_de_la_Llagosta.svg',                                 lat: 41.5136, lng: 2.1928,  wikipedia: 'La_Llagosta' },
  { name: 'Polinyà',                 comarca: 'Vallès Occidental',  file: 'Escut_de_Poliny%C3%A0.svg',                                lat: 41.5572, lng: 2.1561,  wikipedia: 'Polinyà' },
  { name: 'Sant Pere de Torelló',    comarca: 'Osona',              file: 'Escut_de_Sant_Pere_de_Torell%C3%B3.svg',                   lat: 42.0758, lng: 2.2964,  wikipedia: 'Sant_Pere_de_Torelló' },
];