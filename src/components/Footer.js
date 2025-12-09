import React from 'react';
import '../styles.css'


export default function Footer(){
    const current_year=new Date().getFullYear();


    return (
      <div class="footer">
        <p class="footer-text">©{current_year} Movie All Right</p>
      </div>
    );
}