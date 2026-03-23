# Contact List API Performance Test

Performance testing project for Contact List API using **Apache JMeter** to evaluate system behavior under load and stress conditions.

---

## 📌 Overview

This project focuses on measuring API performance, stability, and scalability through:

- Load Testing (normal expected traffic)
- Stress Testing (beyond normal capacity)

**Base API:**
- https://thinking-tester-contact-list.herokuapp.com

---

## 🛠️ Tools & Setup

- **Tool**: Apache JMeter 5.6.3  
- **Protocol**: HTTPS  
- **Environment**: Public staging API  
- **Test Type**: Load & Stress Test  

---

## 📊 Key Metrics

- **Average Response Time**  
  The average time the API takes to respond to a request. Lower values indicate better performance.

- **Throughput (req/sec)**  
  The number of requests the system can handle per second. Indicates system capacity.

- **Error Rate**  
  The percentage of failed requests.

---

## 🔍 Test Coverage

### Contact API
- Login user  
- Create contact  
- Get contact (single & list)  
- Update contact (PUT / PATCH)  
- Delete contact  

### User API
- Create user  
- Login user  
- Get profile  
- Update user  
- Delete user  

---

## 🚀 How to Run

1. Open **Apache JMeter**
2. Load the test plan (`.jmx` file) from this repository
3. Run the test
4. View results in:
   - Summary Report
   - View Results Tree
   - HTML Report
