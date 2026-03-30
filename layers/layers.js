var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' &nbsp &middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'http://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });
var format_DcoupageNational_1 = new ol.format.GeoJSON();
var features_DcoupageNational_1 = format_DcoupageNational_1.readFeatures(json_DcoupageNational_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_DcoupageNational_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_DcoupageNational_1.addFeatures(features_DcoupageNational_1);
var lyr_DcoupageNational_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_DcoupageNational_1, 
                style: style_DcoupageNational_1,
                popuplayertitle: 'Découpage National',
                interactive: true,
                title: '<img src="styles/legend/DcoupageNational_1.png" /> Découpage National'
            });
var format_Exutoire_SUEZ_ISDND_2 = new ol.format.GeoJSON();
var features_Exutoire_SUEZ_ISDND_2 = format_Exutoire_SUEZ_ISDND_2.readFeatures(json_Exutoire_SUEZ_ISDND_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Exutoire_SUEZ_ISDND_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Exutoire_SUEZ_ISDND_2.addFeatures(features_Exutoire_SUEZ_ISDND_2);
var lyr_Exutoire_SUEZ_ISDND_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Exutoire_SUEZ_ISDND_2, 
                style: style_Exutoire_SUEZ_ISDND_2,
                popuplayertitle: 'Exutoire_SUEZ_ISDND',
                interactive: true,
                title: '<img src="styles/legend/Exutoire_SUEZ_ISDND_2.png" /> Exutoire_SUEZ_ISDND'
            });
var format_Exutoire_SUEZ_CDT_3 = new ol.format.GeoJSON();
var features_Exutoire_SUEZ_CDT_3 = format_Exutoire_SUEZ_CDT_3.readFeatures(json_Exutoire_SUEZ_CDT_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Exutoire_SUEZ_CDT_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Exutoire_SUEZ_CDT_3.addFeatures(features_Exutoire_SUEZ_CDT_3);
var lyr_Exutoire_SUEZ_CDT_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Exutoire_SUEZ_CDT_3, 
                style: style_Exutoire_SUEZ_CDT_3,
                popuplayertitle: 'Exutoire_SUEZ_CDT',
                interactive: true,
                title: '<img src="styles/legend/Exutoire_SUEZ_CDT_3.png" /> Exutoire_SUEZ_CDT'
            });
var format_Exutoire_SUEZ_UVE_4 = new ol.format.GeoJSON();
var features_Exutoire_SUEZ_UVE_4 = format_Exutoire_SUEZ_UVE_4.readFeatures(json_Exutoire_SUEZ_UVE_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Exutoire_SUEZ_UVE_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Exutoire_SUEZ_UVE_4.addFeatures(features_Exutoire_SUEZ_UVE_4);
var lyr_Exutoire_SUEZ_UVE_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Exutoire_SUEZ_UVE_4, 
                style: style_Exutoire_SUEZ_UVE_4,
                popuplayertitle: 'Exutoire_SUEZ_UVE',
                interactive: true,
                title: '<img src="styles/legend/Exutoire_SUEZ_UVE_4.png" /> Exutoire_SUEZ_UVE'
            });
var group_DIB = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'DIB'});
var group_Carton = new ol.layer.Group({
                                layers: [],
                                fold: 'close',
                                title: 'Carton'});
var group_Bio = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Bio'});
var group_Isochrones10kmpartypeexutoire = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Isochrones 10km par type exutoire'});
var group_Isochrones20kmpartypeexutoire = new ol.layer.Group({
                                layers: [],
                                fold: 'open',
                                title: 'Isochrones 20km par type exutoire '});
var group_Exutoire = new ol.layer.Group({
                                layers: [lyr_Exutoire_SUEZ_ISDND_2,lyr_Exutoire_SUEZ_CDT_3,lyr_Exutoire_SUEZ_UVE_4,],
                                fold: 'open',
                                title: 'Exutoire'});

lyr_OSMStandard_0.setVisible(true);lyr_DcoupageNational_1.setVisible(true);lyr_Exutoire_SUEZ_ISDND_2.setVisible(true);lyr_Exutoire_SUEZ_CDT_3.setVisible(true);lyr_Exutoire_SUEZ_UVE_4.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_DcoupageNational_1,group_Exutoire];
lyr_DcoupageNational_1.set('fieldAliases', {'fid': 'fid', 'Territoire': 'Territoire', });
lyr_Exutoire_SUEZ_ISDND_2.set('fieldAliases', {'fid': 'fid', 'Magasins / site': 'Magasins / site', 'Centrale': 'Centrale', 'Hiéarchies': 'Hiéarchies', 'Siret / Siren': 'Siret / Siren', 'Adresse': 'Adresse', 'Complément d\'adresse': 'Complément d\'adresse', 'Code postal': 'Code postal', 'Ville': 'Ville', 'Département': 'Département', 'Territoire': 'Territoire', 'Pays': 'Pays', 'Volumétrie 2025 (T)': 'Volumétrie 2025 (T)', 'Position DIB_exutoire ': 'Position DIB_exutoire ', 'Legende ': 'Legende ', 'longitude': 'longitude', 'latitude': 'latitude', 'result_score': 'result_score', 'result_score_next': 'result_score_next', 'result_label': 'result_label', 'result_type': 'result_type', 'result_id': 'result_id', 'result_housenumber': 'result_housenumber', 'result_name': 'result_name', 'result_street': 'result_street', 'result_postcode': 'result_postcode', 'result_city': 'result_city', 'result_context': 'result_context', 'result_citycode': 'result_citycode', 'result_oldcitycode': 'result_oldcitycode', 'result_oldcity': 'result_oldcity', 'result_district': 'result_district', 'result_status': 'result_status', });
lyr_Exutoire_SUEZ_CDT_3.set('fieldAliases', {'fid': 'fid', 'Magasins / site': 'Magasins / site', 'Centrale': 'Centrale', 'Hiéarchies': 'Hiéarchies', 'Siret / Siren': 'Siret / Siren', 'Adresse': 'Adresse', 'Complément d\'adresse': 'Complément d\'adresse', 'Code postal': 'Code postal', 'Ville': 'Ville', 'Département': 'Département', 'Territoire': 'Territoire', 'Pays': 'Pays', 'Volumétrie 2025 (T)': 'Volumétrie 2025 (T)', 'Position DIB_exutoire ': 'Position DIB_exutoire ', 'Legende ': 'Legende ', 'longitude': 'longitude', 'latitude': 'latitude', 'result_score': 'result_score', 'result_score_next': 'result_score_next', 'result_label': 'result_label', 'result_type': 'result_type', 'result_id': 'result_id', 'result_housenumber': 'result_housenumber', 'result_name': 'result_name', 'result_street': 'result_street', 'result_postcode': 'result_postcode', 'result_city': 'result_city', 'result_context': 'result_context', 'result_citycode': 'result_citycode', 'result_oldcitycode': 'result_oldcitycode', 'result_oldcity': 'result_oldcity', 'result_district': 'result_district', 'result_status': 'result_status', });
lyr_Exutoire_SUEZ_UVE_4.set('fieldAliases', {'fid': 'fid', 'Magasins / site': 'Magasins / site', 'Centrale': 'Centrale', 'Hiéarchies': 'Hiéarchies', 'Siret / Siren': 'Siret / Siren', 'Adresse': 'Adresse', 'Complément d\'adresse': 'Complément d\'adresse', 'Code postal': 'Code postal', 'Ville': 'Ville', 'Département': 'Département', 'Territoire': 'Territoire', 'Pays': 'Pays', 'Volumétrie 2025 (T)': 'Volumétrie 2025 (T)', 'Position DIB_exutoire ': 'Position DIB_exutoire ', 'Legende ': 'Legende ', 'longitude': 'longitude', 'latitude': 'latitude', 'result_score': 'result_score', 'result_score_next': 'result_score_next', 'result_label': 'result_label', 'result_type': 'result_type', 'result_id': 'result_id', 'result_housenumber': 'result_housenumber', 'result_name': 'result_name', 'result_street': 'result_street', 'result_postcode': 'result_postcode', 'result_city': 'result_city', 'result_context': 'result_context', 'result_citycode': 'result_citycode', 'result_oldcitycode': 'result_oldcitycode', 'result_oldcity': 'result_oldcity', 'result_district': 'result_district', 'result_status': 'result_status', });
lyr_DcoupageNational_1.set('fieldImages', {'fid': 'TextEdit', 'Territoire': 'TextEdit', });
lyr_Exutoire_SUEZ_ISDND_2.set('fieldImages', {'fid': 'TextEdit', 'Magasins / site': 'TextEdit', 'Centrale': 'TextEdit', 'Hiéarchies': 'TextEdit', 'Siret / Siren': 'TextEdit', 'Adresse': 'TextEdit', 'Complément d\'adresse': 'TextEdit', 'Code postal': 'Range', 'Ville': 'TextEdit', 'Département': 'Range', 'Territoire': 'TextEdit', 'Pays': 'TextEdit', 'Volumétrie 2025 (T)': 'TextEdit', 'Position DIB_exutoire ': 'TextEdit', 'Legende ': 'TextEdit', 'longitude': 'TextEdit', 'latitude': 'TextEdit', 'result_score': 'TextEdit', 'result_score_next': 'TextEdit', 'result_label': 'TextEdit', 'result_type': 'TextEdit', 'result_id': 'TextEdit', 'result_housenumber': 'TextEdit', 'result_name': 'TextEdit', 'result_street': 'TextEdit', 'result_postcode': 'Range', 'result_city': 'TextEdit', 'result_context': 'TextEdit', 'result_citycode': 'TextEdit', 'result_oldcitycode': 'Range', 'result_oldcity': 'TextEdit', 'result_district': 'TextEdit', 'result_status': 'TextEdit', });
lyr_Exutoire_SUEZ_CDT_3.set('fieldImages', {'fid': 'TextEdit', 'Magasins / site': 'TextEdit', 'Centrale': 'TextEdit', 'Hiéarchies': 'TextEdit', 'Siret / Siren': 'TextEdit', 'Adresse': 'TextEdit', 'Complément d\'adresse': 'TextEdit', 'Code postal': 'Range', 'Ville': 'TextEdit', 'Département': 'Range', 'Territoire': 'TextEdit', 'Pays': 'TextEdit', 'Volumétrie 2025 (T)': 'TextEdit', 'Position DIB_exutoire ': 'TextEdit', 'Legende ': 'TextEdit', 'longitude': 'TextEdit', 'latitude': 'TextEdit', 'result_score': 'TextEdit', 'result_score_next': 'TextEdit', 'result_label': 'TextEdit', 'result_type': 'TextEdit', 'result_id': 'TextEdit', 'result_housenumber': 'TextEdit', 'result_name': 'TextEdit', 'result_street': 'TextEdit', 'result_postcode': 'Range', 'result_city': 'TextEdit', 'result_context': 'TextEdit', 'result_citycode': 'TextEdit', 'result_oldcitycode': 'Range', 'result_oldcity': 'TextEdit', 'result_district': 'TextEdit', 'result_status': 'TextEdit', });
lyr_Exutoire_SUEZ_UVE_4.set('fieldImages', {'fid': 'TextEdit', 'Magasins / site': 'TextEdit', 'Centrale': 'TextEdit', 'Hiéarchies': 'TextEdit', 'Siret / Siren': 'TextEdit', 'Adresse': 'TextEdit', 'Complément d\'adresse': 'TextEdit', 'Code postal': 'Range', 'Ville': 'TextEdit', 'Département': 'Range', 'Territoire': 'TextEdit', 'Pays': 'TextEdit', 'Volumétrie 2025 (T)': 'TextEdit', 'Position DIB_exutoire ': 'TextEdit', 'Legende ': 'TextEdit', 'longitude': 'TextEdit', 'latitude': 'TextEdit', 'result_score': 'TextEdit', 'result_score_next': 'TextEdit', 'result_label': 'TextEdit', 'result_type': 'TextEdit', 'result_id': 'TextEdit', 'result_housenumber': 'TextEdit', 'result_name': 'TextEdit', 'result_street': 'TextEdit', 'result_postcode': 'Range', 'result_city': 'TextEdit', 'result_context': 'TextEdit', 'result_citycode': 'TextEdit', 'result_oldcitycode': 'Range', 'result_oldcity': 'TextEdit', 'result_district': 'TextEdit', 'result_status': 'TextEdit', });
lyr_DcoupageNational_1.set('fieldLabels', {'fid': 'hidden field', 'Territoire': 'inline label - always visible', });
lyr_Exutoire_SUEZ_ISDND_2.set('fieldLabels', {'fid': 'hidden field', 'Magasins / site': 'no label', 'Centrale': 'no label', 'Hiéarchies': 'no label', 'Siret / Siren': 'hidden field', 'Adresse': 'hidden field', 'Complément d\'adresse': 'hidden field', 'Code postal': 'hidden field', 'Ville': 'no label', 'Département': 'hidden field', 'Territoire': 'hidden field', 'Pays': 'hidden field', 'Volumétrie 2025 (T)': 'hidden field', 'Position DIB_exutoire ': 'hidden field', 'Legende ': 'hidden field', 'longitude': 'hidden field', 'latitude': 'hidden field', 'result_score': 'hidden field', 'result_score_next': 'hidden field', 'result_label': 'hidden field', 'result_type': 'hidden field', 'result_id': 'hidden field', 'result_housenumber': 'hidden field', 'result_name': 'hidden field', 'result_street': 'hidden field', 'result_postcode': 'hidden field', 'result_city': 'hidden field', 'result_context': 'hidden field', 'result_citycode': 'hidden field', 'result_oldcitycode': 'hidden field', 'result_oldcity': 'hidden field', 'result_district': 'hidden field', 'result_status': 'hidden field', });
lyr_Exutoire_SUEZ_CDT_3.set('fieldLabels', {'fid': 'hidden field', 'Magasins / site': 'no label', 'Centrale': 'no label', 'Hiéarchies': 'no label', 'Siret / Siren': 'hidden field', 'Adresse': 'hidden field', 'Complément d\'adresse': 'hidden field', 'Code postal': 'hidden field', 'Ville': 'no label', 'Département': 'hidden field', 'Territoire': 'hidden field', 'Pays': 'hidden field', 'Volumétrie 2025 (T)': 'hidden field', 'Position DIB_exutoire ': 'hidden field', 'Legende ': 'hidden field', 'longitude': 'hidden field', 'latitude': 'hidden field', 'result_score': 'hidden field', 'result_score_next': 'hidden field', 'result_label': 'hidden field', 'result_type': 'hidden field', 'result_id': 'hidden field', 'result_housenumber': 'hidden field', 'result_name': 'hidden field', 'result_street': 'hidden field', 'result_postcode': 'hidden field', 'result_city': 'hidden field', 'result_context': 'hidden field', 'result_citycode': 'hidden field', 'result_oldcitycode': 'hidden field', 'result_oldcity': 'hidden field', 'result_district': 'hidden field', 'result_status': 'hidden field', });
lyr_Exutoire_SUEZ_UVE_4.set('fieldLabels', {'fid': 'hidden field', 'Magasins / site': 'no label', 'Centrale': 'no label', 'Hiéarchies': 'no label', 'Siret / Siren': 'hidden field', 'Adresse': 'hidden field', 'Complément d\'adresse': 'hidden field', 'Code postal': 'hidden field', 'Ville': 'no label', 'Département': 'hidden field', 'Territoire': 'hidden field', 'Pays': 'hidden field', 'Volumétrie 2025 (T)': 'hidden field', 'Position DIB_exutoire ': 'hidden field', 'Legende ': 'hidden field', 'longitude': 'hidden field', 'latitude': 'hidden field', 'result_score': 'hidden field', 'result_score_next': 'hidden field', 'result_label': 'hidden field', 'result_type': 'hidden field', 'result_id': 'hidden field', 'result_housenumber': 'hidden field', 'result_name': 'hidden field', 'result_street': 'hidden field', 'result_postcode': 'hidden field', 'result_city': 'hidden field', 'result_context': 'hidden field', 'result_citycode': 'hidden field', 'result_oldcitycode': 'hidden field', 'result_oldcity': 'hidden field', 'result_district': 'hidden field', 'result_status': 'hidden field', });
lyr_Exutoire_SUEZ_UVE_4.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});