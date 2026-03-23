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

    var data = {"OkPercent": 61.18012422360248, "KoPercent": 38.81987577639752};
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
    createTable($("#apdexTable"), {"supportsControllersDiscrimination": true, "overall": {"data": [0.5037593984962406, 500, 1500, "Total"], "isController": false}, "titles": ["Apdex", "T (Toleration threshold)", "F (Frustration threshold)", "Label"], "items": [{"data": [0.4391891891891892, 500, 1500, "Update Contact (PUT)"], "isController": false}, {"data": [1.0, 500, 1500, "Log In User with Random Email (POST)"], "isController": false}, {"data": [1.0, 500, 1500, "Get User Profile (GET)"], "isController": false}, {"data": [0.4407894736842105, 500, 1500, "Add Contact (POST)"], "isController": false}, {"data": [0.22839506172839505, 500, 1500, "Log In User (POST)"], "isController": false}, {"data": [1.0, 500, 1500, "Delete Contact (DELETE)"], "isController": false}, {"data": [0.9130434782608695, 500, 1500, "Delete User (DELETE)"], "isController": false}, {"data": [0.23026315789473684, 500, 1500, "Get Contact List (GET)"], "isController": false}, {"data": [0.9642857142857143, 500, 1500, "Update User (PATCH)"], "isController": false}, {"data": [0.9833333333333333, 500, 1500, "Partially Update Contact (PATCH)"], "isController": false}, {"data": [1.0, 500, 1500, "Add User (POST)"], "isController": false}, {"data": [0.4473684210526316, 500, 1500, "Get Contact By ID (GET)"], "isController": false}, {"data": [0.018518518518518517, 500, 1500, "Transaction Controller"], "isController": true}]}, function(index, item){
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
    createTable($("#statisticsTable"), {"supportsControllersDiscrimination": true, "overall": {"data": ["Total", 644, 250, 38.81987577639752, 4450.77950310559, 258, 33198, 348.5, 30273.0, 32421.75, 32992.299999999996, 15.734180307842658, 52.36379183972636, 11.41447192615441], "isController": false}, "titles": ["Label", "#Samples", "FAIL", "Error %", "Average", "Min", "Max", "Median", "90th pct", "95th pct", "99th pct", "Transactions/s", "Received", "Sent"], "items": [{"data": ["Update Contact (PUT)", 74, 41, 55.4054054054054, 16546.135135135137, 277, 30980, 30262.5, 30294.5, 30430.75, 30980.0, 1.903585944332973, 2.2302874752405204, 1.4011614446673868], "isController": false}, {"data": ["Log In User with Random Email (POST)", 30, 0, 0.0, 329.40000000000003, 306, 384, 327.0, 356.90000000000003, 377.95, 384.0, 3.8314176245210727, 4.742875957854406, 1.70617816091954], "isController": false}, {"data": ["Get User Profile (GET)", 30, 0, 0.0, 329.0, 281, 459, 314.5, 412.50000000000006, 444.7, 459.0, 3.7608123354644603, 3.1337654350006265, 1.7996074652124858], "isController": false}, {"data": ["Add Contact (POST)", 76, 41, 53.94736842105263, 338.0657894736842, 262, 647, 304.5, 484.9, 541.9499999999999, 647.0, 8.759797141539881, 7.915378990894421, 6.148876930613186], "isController": false}, {"data": ["Log In User (POST)", 81, 43, 53.08641975308642, 1344.1111111111113, 1143, 1905, 1297.0, 1675.2, 1727.6999999999998, 1905.0, 6.591796875, 6.053686141967773, 1.7895698547363281], "isController": false}, {"data": ["Delete Contact (DELETE)", 30, 0, 0.0, 336.9666666666667, 281, 452, 325.0, 434.8000000000001, 447.6, 452.0, 3.7636432066240117, 2.7619652490277256, 2.4000576307866015], "isController": false}, {"data": ["Delete User (DELETE)", 23, 0, 0.0, 388.78260869565213, 272, 960, 315.0, 712.6, 910.5999999999992, 960.0, 3.1619466593346166, 2.0158215476354138, 1.9360747611355513], "isController": false}, {"data": ["Get Contact List (GET)", 76, 41, 53.94736842105263, 458.61842105263145, 263, 933, 413.5, 661.9999999999998, 879.2499999999997, 933.0, 8.313279369940933, 106.56335029944213, 2.6028135938525487], "isController": false}, {"data": ["Update User (PATCH)", 28, 0, 0.0, 343.74999999999994, 285, 563, 327.5, 399.4000000000002, 555.8, 563.0, 3.7258815701929473, 3.179838240186294, 2.693831087824351], "isController": false}, {"data": ["Partially Update Contact (PATCH)", 30, 0, 0.0, 348.9333333333333, 285, 704, 313.5, 435.0, 573.0999999999998, 704.0, 3.7897928246589188, 4.003955596260737, 2.4056302109651337], "isController": false}, {"data": ["Add User (POST)", 30, 0, 0.0, 335.56666666666666, 308, 429, 331.5, 362.6, 403.7, 429.0, 3.7893141341417205, 4.702844748642162, 2.51042061386889], "isController": false}, {"data": ["Get Contact By ID (GET)", 76, 41, 53.94736842105263, 341.51315789473665, 258, 898, 302.0, 475.7, 563.0, 898.0, 8.65110984632897, 7.79682608850313, 4.314216348890153], "isController": false}, {"data": ["Transaction Controller", 81, 44, 54.32098765432099, 18381.16049382716, 1196, 33198, 6000.0, 32943.4, 33085.4, 33198.0, 1.9788434759240712, 35.768125465700045, 7.612263294591161], "isController": true}]}, function(index, item){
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
    createTable($("#errorsTable"), {"supportsControllersDiscrimination": false, "titles": ["Type of error", "Number of errors", "% in errors", "% in all samples"], "items": [{"data": ["400/Bad Request", 1, 0.4, 0.15527950310559005], "isController": false}, {"data": ["503/Service Unavailable", 40, 16.0, 6.211180124223603], "isController": false}, {"data": ["401", 43, 17.2, 6.6770186335403725], "isController": false}, {"data": ["401/Unauthorized", 166, 66.4, 25.77639751552795], "isController": false}]}, function(index, item){
        switch(index){
            case 2:
            case 3:
                item = item.toFixed(2) + '%';
                break;
        }
        return item;
    }, [[1, 1]]);

        // Create top5 errors by sampler
    createTable($("#top5ErrorsBySamplerTable"), {"supportsControllersDiscrimination": false, "overall": {"data": ["Total", 644, 250, "401/Unauthorized", 166, "401", 43, "503/Service Unavailable", 40, "400/Bad Request", 1, "", ""], "isController": false}, "titles": ["Sample", "#Samples", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors", "Error", "#Errors"], "items": [{"data": ["Update Contact (PUT)", 74, 41, "503/Service Unavailable", 40, "400/Bad Request", 1, "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["Add Contact (POST)", 76, 41, "401/Unauthorized", 41, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Log In User (POST)", 81, 43, "401/Unauthorized", 43, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["Get Contact List (GET)", 76, 41, "401/Unauthorized", 41, "", "", "", "", "", "", "", ""], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": [], "isController": false}, {"data": ["Get Contact By ID (GET)", 76, 41, "401/Unauthorized", 41, "", "", "", "", "", "", "", ""], "isController": false}, {"data": ["Transaction Controller", 60, 43, "401", 43, "", "", "", "", "", "", "", ""], "isController": false}]}, function(index, item){
        return item;
    }, [[0, 0]], 0);

});
