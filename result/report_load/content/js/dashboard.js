/*
   Licensed to the Apache Software Foundation (ASF) under one or more
   contributor license agreements.  See the NOTICE file distributed with
   this work for additional information regarding copyright ownership.
   The ASF licenses this file to You under the Apache License, Version 2.0
   (the "License"); you may not use this file except in compliance with
   the License.  You may obtain a copy of the License at

       http://www.apache.org/licenses/LICENSE-2.0

   Unless required by applicable law or agreed to in writing, software
   distributed under the License is distributed on an "AS IS" BASIS,
   WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   See the License for the specific language governing permissions and
   limitations under the License.
*/
var showControllersOnly = false;
var seriesFilter = "";
var filtersOnlySampleSeries = true;

/*
 * Add header in statistics table to group metrics by category
 * format
 *
 */
function summaryTableHeader(header) {
    var newRow = header.insertRow(-1);
    newRow.className = "tablesorter-no-sort";
    var cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Requests";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 3;
    cell.innerHTML = "Executions";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 7;
    cell.innerHTML = "Response Times (ms)";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 1;
    cell.innerHTML = "Throughput";
    newRow.appendChild(cell);

    cell = document.createElement('th');
    cell.setAttribute("data-sorter", false);
    cell.colSpan = 2;
    cell.innerHTML = "Network (KB/sec)";
    newRow.appendChild(cell);
}

/*
 * Populates the table identified by id parameter with the specified data and
 * format
 *
 */
function createTable(table, info, formatter, defaultSorts, seriesIndex, headerCreator) {
    var tableRef = table[0];

    // Create header and populate it with data.titles array
    var header = tableRef.createTHead();

    // Call callback is available
    if(headerCreator) {
        headerCreator(header);
    }

    var newRow = header.insertRow(-1);
    for (var index = 0; index < info.titles.length; index++) {
        var cell = document.createElement('th');
        cell.innerHTML = info.titles[index];
        newRow.appendChild(cell);
    }

    var tBody;

    // Create overall body if defined
    if(info.overall){
        tBody = document.createElement('tbody');
        tBody.className = "tablesorter-no-sort";
        tableRef.appendChild(tBody);
        var newRow = tBody.insertRow(-1);
        var data = info.overall.data;
        for(var index=0;index < data.length; index++){
            var cell = newRow.insertCell(-1);
            cell.innerHTML = formatter ? formatter(index, data[index]): data[index];
        }
    }

    // Create regular body
    tBody = document.createElement('tbody');
    tableRef.appendChild(tBody);

    var regexp;
    if(seriesFilter) {
        regexp = new RegExp(seriesFilter, 'i');
    }
    // Populate body with data.items array
    for(var index=0; index < info.items.length; index++){
        var item = info.items[index];
        if((!regexp || filtersOnlySampleSeries && !info.supportsControllersDiscrimination || regexp.test(item.data[seriesIndex]))
                &&
                (!showControllersOnly || !info.supportsControllersDiscrimination || item.isController)){
            if(item.data.length > 0) {
                var newRow = tBody.insertRow(-1);
                for(var col=0; col < item.data.length; col++){
                    var cell = newRow.insertCell(-1);
                    cell.innerHTML = formatter ? formatter(col, item.data[col]) : item.data[col];
                }
            }
        }
    }

    // Add support of columns sort
    table.tablesorter({sortList : defaultSorts});
}

$(document).ready(function() {

    // Customize table sorter default options
    $.extend( $.tablesorter.defaults, {
        theme: 'blue',
        cssInfoBlock: "tablesorter-no-sort",
        widthFixed: true,
        widgets: ['zebra']
    });

    var data = {"OkPercent": 93.6658749010293, "KoPercent": 6.334125098970705};
    var dataset = [
        {
            "label" : "FAIL",
            "data" : data.KoPercent,
            "color" : "#FF6347"
        },
        {
            "label" : "PASS",
            "data" : data.OkPercent,
            "color" : "#9ACD32"
        }];
    $.plot($("#flot-requests-summary"), dataset, {
        series : {
            pie : {
                show : true,
                radius : 1,
                label : {
                    show : true,
                    radius : 3 / 4,
                    formatter : function(label, series) {
                        return '<div style="font-size:8pt;text-align:center;padding:2px;color:white;">'
                            + label
                            + '<br/>'
                            + Math.round10(series.percent, -2)
                            + '%</div>';
                    },
                    background : {
                        opacity : 0.5,
                        color : '#000'
                    }
                }
            }
        },
        legend : {
            show : true
        }
    });

    // Creates APDEX table
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.7566371681415929, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.8454545454545455, 500, 1500, "Update Contact (PUT)"], "isController": false}, {"data": [0.9536082474226805, 500, 1500, "Log In User with Random Email (POST)"], "isController": false}, {"data": [0.9846938775510204, 500, 1500, "Get User Profile (GET)"], "isController": false}, {"data": [0.8772727272727273, 500, 1500, "Add Contact (POST)"], "isController": false}, {"data": [0.30973451327433627, 500, 1500, "Log In User (POST)"], "isController": false}, {"data": [0.98989898989899, 500, 1500, "Delete Contact (DELETE)"], "isController": false}, {"data": [0.9842105263157894, 500, 1500, "Delete User (DELETE)"], "isController": false}, {"data": [0.33181818181818185, 500, 1500, "Get Contact List (GET)"], "isController": false}, {"data": [0.9842105263157894, 500, 1500, "Update User (PATCH)"], "isController": false}, {"data": [0.8888888888888888, 500, 1500, "Partially Update Contact (PATCH)"], "isController": false}, {"data": [0.9744897959183674, 500, 1500, "Add User (POST)"], "isController": false}, {"data": [0.8954545454545455, 500, 1500, "Get Contact By ID (GET)"], "isController": false}, {"data": [0.008849557522123894, 500, 1500, "Transaction Controller"], "isController": true}]}, function(index, item){
        switch(index){
            case 0:
                item = item.toFixed(3);
                break;
            case 1:
            case 2:
                item = formatDuration(item);
                break;
        }
        return item;
    }, [[0, 0]], 3);

    // Create statistics table
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 1263, 80, 6.334125098970705, 1547.4228028503558, 261, 63399, 323.0, 1289.6000000000001, 2478.3999999999996, 30900.92, 10.679496719204492, 30.932648565920314, 6.882583999040283], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Update Contact (PUT)", 110, 15, 13.636363636363637, 3345.2272727272725, 270, 30915, 316.0, 27362.400000000165, 30307.9, 30912.58, 1.093428494746573, 1.1972576067832328, 0.9893955297412551], "isController": false}, {"data": ["Log In User with Random Email (POST)", 97, 0, 0.0, 390.4536082474228, 291, 1242, 330.0, 478.80000000000086, 890.1999999999985, 1242.0, 0.965971897188723, 1.1981190778204887, 0.4301593604668532], "isController": false}, {"data": ["Get User Profile (GET)", 98, 0, 0.0, 341.7551020408161, 293, 889, 318.5, 369.20000000000005, 417.9499999999999, 889.0, 0.974155069582505, 0.8129154758946322, 0.4661484219681909], "isController": false}, {"data": ["Add Contact (POST)", 110, 11, 10.0, 355.48181818181826, 261, 1057, 316.0, 341.40000000000003, 1034.45, 1057.0, 1.093276350444765, 1.1339927415146847, 0.9151821764895891], "isController": false}, {"data": ["Log In User (POST)", 113, 11, 9.734513274336283, 1770.8761061946902, 1174, 5441, 1291.0, 3334.0, 3991.499999999999, 5360.08, 1.0865071199869234, 1.269917168855706, 0.2949697064026999], "isController": false}, {"data": ["Delete Contact (DELETE)", 99, 0, 0.0, 330.89898989898995, 280, 1254, 314.0, 355.0, 369.0, 1254.0, 0.9843302577155584, 0.7222655317869074, 0.6277027912971286], "isController": false}, {"data": ["Delete User (DELETE)", 95, 0, 0.0, 325.43157894736834, 268, 850, 307.0, 342.20000000000005, 413.59999999999974, 850.0, 0.95993533067246, 0.6137251016773606, 0.5877729026676097], "isController": false}, {"data": ["Get Contact List (GET)", 110, 11, 10.0, 1131.0363636363638, 277, 6785, 622.0, 2467.9000000000005, 3129.549999999997, 6561.040000000001, 1.090112678010445, 22.490174275570574, 0.4882086661480373], "isController": false}, {"data": ["Update User (PATCH)", 95, 0, 0.0, 340.0631578947369, 289, 848, 324.0, 351.20000000000005, 419.7999999999995, 848.0, 0.9544093712953846, 0.8164183370923668, 0.6904653404981013], "isController": false}, {"data": ["Partially Update Contact (PATCH)", 108, 9, 8.333333333333334, 2851.509259259259, 277, 30313, 318.5, 943.1000000000001, 30298.4, 30312.46, 0.9411600669269381, 1.0130797693068532, 0.5675452552025237], "isController": false}, {"data": ["Add User (POST)", 98, 0, 0.0, 362.32653061224494, 291, 1202, 328.0, 403.50000000000006, 702.4999999999997, 1202.0, 0.975376714373868, 1.2127865480124211, 0.6465836310886398], "isController": false}, {"data": ["Get Contact By ID (GET)", 110, 11, 10.0, 325.22727272727275, 268, 977, 311.5, 378.5, 404.39999999999986, 917.0500000000003, 1.0934176258921293, 1.1294895354963121, 0.7038875966680582], "isController": false}, {"data": ["Transaction Controller", 113, 15, 13.274336283185841, 11312.194690265485, 1251, 63399, 5795.0, 25041.60000000018, 62820.0, 63394.94, 0.9554732552043698, 28.786835660713983, 6.363444282908866], "isController": true}]}, function(index, item){
        switch(index){
            // Errors pct
            case 3:
                item = item.toFixed(2) + '%';
                break;
            // Mean
            case 4:
            // Mean
            case 7:
            // Median
            case 8:
            // Percentile 1
            case 9:
            // Percentile 2
            case 10:
            // Percentile 3
            case 11:
            // Throughput
            case 12:
            // Kbytes/s
            case 13:
            // Sent Kbytes/s
                item = item.toFixed(2);
                break;
        }
        return item;
    }, [[0, 0]], 0, summaryTableHeader);

    // Create error table
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["400/Bad Request", 4, 5.0, 0.3167062549485352], "isController": false}, {"data": ["503/Service Unavailable", 20, 25.0, 1.5835312747426762], "isController": false}, {"data": ["400", 1, 1.25, 0.0791765637371338], "isController": false}, {"data": ["401", 11, 13.75, 0.8709422011084719], "isController": false}, {"data": ["401/Unauthorized", 44, 55.0, 3.4837688044338875], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 1263, 80, "401/Unauthorized", 44, "503/Service Unavailable", 20, "401", 11, "400/Bad Request", 4, "400", 1], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": ["Update Contact (PUT)", 110, 15, "503/Service Unavailable", 11, "400/Bad Request", 4, "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["Add Contact (POST)", 110, 11, "401/Unauthorized", 11, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Log In User (POST)", 113, 11, "401/Unauthorized", 11, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["Get Contact List (GET)", 110, 11, "401/Unauthorized", 11, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": ["Partially Update Contact (PATCH)", 108, 9, "503/Service Unavailable", 9, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": ["Get Contact By ID (GET)", 110, 11, "401/Unauthorized", 11, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Transaction Controller", 20, 12, "401", 11, "400", 1, "", "", "", "", "", ""], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
