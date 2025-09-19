import React, { Component } from 'react';
import {View, Text, StyleSheet} from 'react-native';
import ajax from '../ajax';
import Team from './Team';
import Ratings from './Ratings';

class Board extends Component {
    state = {
        teams : [],
        ratingRequested: 0,
        ratingData : {},
    }
    async componentDidMount() {
        const teams = await ajax.fetchTeams();
        this.setState(() => (teams));
    }

    handleRatingRequested = (teamRatings) => {
        teamRatingsDictionary = {},
        teamRatings.forEach((rating, index) => {
            teamRatingsDictionary[index] = rating;
        });
        
        this.setState(() => ({
            ratingRequested: 1,
            ratingData: teamRatingsDictionary,
        }),() => {
        });
    }

    handleGameRequested = () => {
        this.setState(() => ({ratingRequested: 0}), );
    }

    render() {
        if(this.state.ratingRequested == 1){
            return (
                <View style = {styles.container}>
                    <Ratings teamRatings= {this.state.ratingData}/>
                </View>
            )
        }
            return (
                <View style= {styles.container}>
                    {
                        this.state.teams.length > 0
                         ?
                            <Team teamInfo = {this.state.teams} styles = {styles.teams} handleRatingPress = {this.handleRatingRequested}/>
                        : <Text>Rate NHL Team</Text>
                    }
                </View>
            );
        }
    }
    
    const styles = StyleSheet.create({
        container:{
            flex: 1,
            paddingTop: 50,
            backgroundColor:'#dddf',
        },
        teams:{
            flex:1,
            flexDirection: 'row',
            justifyContent: 'space-around',
            flexWrap: 'wrap',
            width: '100%',
            height: '100%',
            backgroundColor:'#ffff'
        },
    })

export default Board;