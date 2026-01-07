var wms_layers = [];


        var lyr_OSMStandard_0 = new ol.layer.Tile({
            'title': 'OSM Standard',
            'type':'base',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: '&nbsp;&middot; <a href="https://www.openstreetmap.org/copyright">© OpenStreetMap contributors, CC-BY-SA</a>',
                url: 'https://tile.openstreetmap.org/{z}/{x}/{y}.png'
            })
        });

        var lyr_GoogleSatelliteHybrid_1 = new ol.layer.Tile({
            'title': 'Google Satellite Hybrid',
            'opacity': 1.000000,
            
            
            source: new ol.source.XYZ({
            attributions: ' ',
                url: 'https://mt1.google.com/vt/lyrs=y&x={x}&y={y}&z={z}'
            })
        });
var format_Location_of_Participants_2 = new ol.format.GeoJSON();
var features_Location_of_Participants_2 = format_Location_of_Participants_2.readFeatures(json_Location_of_Participants_2, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_Location_of_Participants_2 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_Location_of_Participants_2.addFeatures(features_Location_of_Participants_2);
var lyr_Location_of_Participants_2 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_Location_of_Participants_2, 
                style: style_Location_of_Participants_2,
                popuplayertitle: 'Location_of_Participants',
                interactive: true,
                title: '<img src="styles/legend/Location_of_Participants_2.png" /> Location_of_Participants'
            });
var format_RouteWalked_3 = new ol.format.GeoJSON();
var features_RouteWalked_3 = format_RouteWalked_3.readFeatures(json_RouteWalked_3, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_RouteWalked_3 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_RouteWalked_3.addFeatures(features_RouteWalked_3);
var lyr_RouteWalked_3 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_RouteWalked_3, 
                style: style_RouteWalked_3,
                popuplayertitle: 'Route Walked',
                interactive: true,
                title: '<img src="styles/legend/RouteWalked_3.png" /> Route Walked'
            });
var format_StartingPoint_4 = new ol.format.GeoJSON();
var features_StartingPoint_4 = format_StartingPoint_4.readFeatures(json_StartingPoint_4, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_StartingPoint_4 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_StartingPoint_4.addFeatures(features_StartingPoint_4);
var lyr_StartingPoint_4 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_StartingPoint_4, 
                style: style_StartingPoint_4,
                popuplayertitle: 'Starting Point',
                interactive: true,
                title: '<img src="styles/legend/StartingPoint_4.png" /> Starting Point'
            });
var format_EndPoint_5 = new ol.format.GeoJSON();
var features_EndPoint_5 = format_EndPoint_5.readFeatures(json_EndPoint_5, 
            {dataProjection: 'EPSG:4326', featureProjection: 'EPSG:3857'});
var jsonSource_EndPoint_5 = new ol.source.Vector({
    attributions: ' ',
});
jsonSource_EndPoint_5.addFeatures(features_EndPoint_5);
var lyr_EndPoint_5 = new ol.layer.Vector({
                declutter: false,
                source:jsonSource_EndPoint_5, 
                style: style_EndPoint_5,
                popuplayertitle: 'End Point',
                interactive: true,
                title: '<img src="styles/legend/EndPoint_5.png" /> End Point'
            });

lyr_OSMStandard_0.setVisible(true);lyr_GoogleSatelliteHybrid_1.setVisible(true);lyr_Location_of_Participants_2.setVisible(true);lyr_RouteWalked_3.setVisible(true);lyr_StartingPoint_4.setVisible(true);lyr_EndPoint_5.setVisible(true);
var layersList = [lyr_OSMStandard_0,lyr_GoogleSatelliteHybrid_1,lyr_Location_of_Participants_2,lyr_RouteWalked_3,lyr_StartingPoint_4,lyr_EndPoint_5];
lyr_Location_of_Participants_2.set('fieldAliases', {'Name': 'Name', 'Country': 'Country', 'State': 'State', 'Region': 'Region', 'City': 'City', 'Photo': 'Photo', });
lyr_RouteWalked_3.set('fieldAliases', {'Name': 'Name', 'descriptio': 'descriptio', 'timestamp': 'timestamp', 'begin': 'begin', 'end': 'end', 'altitudeMo': 'altitudeMo', 'tessellate': 'tessellate', 'extrude': 'extrude', 'visibility': 'visibility', 'drawOrder': 'drawOrder', 'icon': 'icon', });
lyr_StartingPoint_4.set('fieldAliases', {'id': 'id', 'Desc.': 'Desc.', });
lyr_EndPoint_5.set('fieldAliases', {'id': 'id', 'Desc': 'Desc', });
lyr_Location_of_Participants_2.set('fieldImages', {'Name': 'TextEdit', 'Country': 'TextEdit', 'State': 'TextEdit', 'Region': 'TextEdit', 'City': 'TextEdit', 'Photo': 'ExternalResource', });
lyr_RouteWalked_3.set('fieldImages', {'Name': 'TextEdit', 'descriptio': 'TextEdit', 'timestamp': 'TextEdit', 'begin': 'TextEdit', 'end': 'TextEdit', 'altitudeMo': 'TextEdit', 'tessellate': 'TextEdit', 'extrude': 'TextEdit', 'visibility': 'TextEdit', 'drawOrder': 'TextEdit', 'icon': 'TextEdit', });
lyr_StartingPoint_4.set('fieldImages', {'id': 'TextEdit', 'Desc.': 'TextEdit', });
lyr_EndPoint_5.set('fieldImages', {'id': 'TextEdit', 'Desc': 'TextEdit', });
lyr_Location_of_Participants_2.set('fieldLabels', {'Name': 'inline label - always visible', 'Country': 'inline label - always visible', 'State': 'inline label - always visible', 'Region': 'inline label - always visible', 'City': 'inline label - always visible', 'Photo': 'inline label - visible with data', });
lyr_RouteWalked_3.set('fieldLabels', {'Name': 'no label', 'descriptio': 'no label', 'timestamp': 'no label', 'begin': 'no label', 'end': 'no label', 'altitudeMo': 'no label', 'tessellate': 'no label', 'extrude': 'no label', 'visibility': 'no label', 'drawOrder': 'no label', 'icon': 'no label', });
lyr_StartingPoint_4.set('fieldLabels', {'id': 'no label', 'Desc.': 'inline label - always visible', });
lyr_EndPoint_5.set('fieldLabels', {'id': 'no label', 'Desc': 'inline label - always visible', });
lyr_EndPoint_5.on('precompose', function(evt) {
    evt.context.globalCompositeOperation = 'normal';
});