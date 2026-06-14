var wms_layers = [];


        var lyr_GoogleSatellite_0 = new ol.layer.Tile({
            'title': 'Google Satellite',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=s&x={x}&y={y}&z={z}'
            })
        });
var format_InventarioForestal2Inventarioforestal_1 = new ol.format.GeoJSON();
var features_InventarioForestal2Inventarioforestal_1 = format_InventarioForestal2Inventarioforestal_1.readFeatures(json_InventarioForestal2Inventarioforestal_1, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_InventarioForestal2Inventarioforestal_1 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_InventarioForestal2Inventarioforestal_1.addFeatures(features_InventarioForestal2Inventarioforestal_1);
var lyr_InventarioForestal2Inventarioforestal_1 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_InventarioForestal2Inventarioforestal_1, 
                style: style_InventarioForestal2Inventarioforestal_1,
                popuplayertitle: 'InventarioForestal (2) — Inventario forestal',
                interactive: true,
    title: 'InventarioForestal (2) — Inventario forestal<br />\
    <img src="styles/legend/InventarioForestal2Inventarioforestal_1_0.png" /> 0.001 - 0.018<br />\
    <img src="styles/legend/InventarioForestal2Inventarioforestal_1_1.png" /> 0.018 - 0.042<br />\
    <img src="styles/legend/InventarioForestal2Inventarioforestal_1_2.png" /> 0.042 - 0.091<br />\
    <img src="styles/legend/InventarioForestal2Inventarioforestal_1_3.png" /> 0.091 - 0.661<br />\
    <img src="styles/legend/InventarioForestal2Inventarioforestal_1_4.png" /> 0.661 - 10.98<br />' });

lyr_GoogleSatellite_0.setVisible(true);lyr_InventarioForestal2Inventarioforestal_1.setVisible(true);
var layersList = [lyr_GoogleSatellite_0,lyr_InventarioForestal2Inventarioforestal_1];
lyr_InventarioForestal2Inventarioforestal_1.set('fieldAliases', {'fid': 'fid', 'ID': 'ID', 'ESPECIE': 'ESPECIE', 'DN_cm': 'DN_cm', 'DB_cm': 'DB_cm', 'H': 'H', 'SF': 'SF', 'DN_m': 'DN_m', 'AB': 'AB', 'V': 'V', 'layer': 'layer', 'path': 'path', });
lyr_InventarioForestal2Inventarioforestal_1.set('fieldImages', {'fid': '', 'ID': '', 'ESPECIE': '', 'DN_cm': '', 'DB_cm': '', 'H': '', 'SF': '', 'DN_m': '', 'AB': '', 'V': '', 'layer': '', 'path': '', });
lyr_InventarioForestal2Inventarioforestal_1.set('fieldLabels', {'fid': 'no label', 'ID': 'no label', 'ESPECIE': 'no label', 'DN_cm': 'no label', 'DB_cm': 'no label', 'H': 'no label', 'SF': 'no label', 'DN_m': 'no label', 'AB': 'no label', 'V': 'no label', 'layer': 'no label', 'path': 'no label', });
lyr_InventarioForestal2Inventarioforestal_1.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});