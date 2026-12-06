@import "tailwindcss";

@layer base {
  body {
    background-color: #F1F5F9;
    color: #0F172A;
    font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
    overflow-x: hidden;
  }
}

/* Prevent Text Overlap Globally */
h1, h2, h3, h4 {
  line-height: 1.3 !important;
}

.pro-card {
  background: #FFFFFF;
  border: 1px solid #CBD5E1;
  box-shadow: 0 4px 25px -4px rgba(15, 23, 42, 0.08);
}

/* Print Specific Styling */
@media print {
  body * {
    visibility: hidden;
  }
  #printable-bill, #printable-bill * {
    visibility: visible;
  }
  #printable-bill {
    position: absolute;
    left: 0;
    top: 0;
    width: 100%;
    margin: 0;
    padding: 15px;
    background: #FFFFFF !important;
    color: #000000 !important;
    border: none !important;
    box-shadow: none !important;
  }
  .no-print {
    display: none !important;
  }
}

::-webkit-scrollbar {
  width: 6px;
}
::-webkit-scrollbar-track {
  background: #E2E8F0;
}
::-webkit-scrollbar-thumb {
  background: #94A3B8;
  border-radius: 10px;
}