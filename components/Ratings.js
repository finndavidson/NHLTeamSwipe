import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { View, Text, FlatList } from 'react-native';

class Ratings extends Component {
    static propTypes = {
        teamRatings: PropTypes.object.isRequired
    }

    render() {
        return (
            <View>
                <FlatList
                data = {this.props.teamRatings}
                renderItem= {(rating) => <Text>{rating.value}</Text>}
                />
            </View>
        );
    }
}

export default Ratings;